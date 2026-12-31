import {
	CloudWatchLogs,
	type CloudWatchLogsClientConfig,
	type CreateLogStreamRequest,
	type InputLogEvent,
	ResourceAlreadyExistsException,
	ResourceNotFoundException,
	UnrecognizedClientException,
} from "@aws-sdk/client-cloudwatch-logs";
import { layout as jsonLayout } from "log4js-layout-json";

import type log4js from "log4js";

export interface Config extends CreateLogStreamRequest, Pick<CloudWatchLogsClientConfig, "region"> {
	accessKeyId: string;
	secretAccessKey: string;
	sessionToken?: string;
	/**
	 * defaults to http://npm.im/log4js-layout-json
	 */
	layout?: log4js.Layout;
	/**
	 * Maximum number of log events to include in a single batch when sending.
	 * A batch is sent earlier when it reaches the CloudWatch limit of 10,000
	 * events or 1,048,576 bytes.
	 */
	batchSize: number;
	/**
	 * Maximum time (in milliseconds) to wait before sending a batch of logs,
	 * regardless of the batch size. If the timeout is reached before the batch
	 * size is met, the logs will be sent.
	 */
	bufferTimeout: number;
	/**
	 * required policy:
	 * - logs:CreateLogGroup
	 * - logs:CreateLogStream
	 */
	createResources?: boolean;
}

/**
 * Declared here because `Config` inside the log4js module is its own type, an alias of `any`
 */
interface CloudwatchAppenderConfig extends Config {
	type: "log4js-appender-cloudwatch";
}

declare module "log4js" {
	interface Appenders {
		CloudwatchAppender: CloudwatchAppenderConfig;
	}
}

// https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html
const MAX_LOG_EVENTS_PER_BATCH = 10_000;
const MAX_BYTES_PER_BATCH = 1_048_576;
const OVERHEAD_BYTES_PER_LOG_EVENT = 26;

export class LogBuffer {
	private _timer: NodeJS.Timeout | null;
	private _logs: Array<InputLogEvent>;
	private _logsBytes: number;

	constructor(
		private _config: Config,
		private _onReleaseCallback: (logs: Array<InputLogEvent>) => void,
	) {
		this._timer = null;
		this._logs = [];
		this._logsBytes = 0;
	}

	/**
	 * Pushes a log message to the internal log buffer.
	 *
	 * @param message - The log message to be pushed. If it's an
	 *     object, it will be converted to a JSON string.
	 * f
	 * @param timestamp - The timestamp of the log
	 *     message. If not provided, the current timestamp will be used.
	 */
	public push(message: string, timestamp?: number): void {
		if (typeof message === "object") {
			message = JSON.stringify(message);
		}
		if (timestamp === undefined) {
			timestamp = Date.now();
		}

		const eventBytes = Buffer.byteLength(message) + OVERHEAD_BYTES_PER_LOG_EVENT;
		if (this._logs.length > 0 && this._logsBytes + eventBytes > MAX_BYTES_PER_BATCH) {
			this.release();
		}

		this._logs.push({
			message: message,
			timestamp: timestamp,
		});
		this._logsBytes += eventBytes;

		if (
			this._logs.length >= this._config.batchSize
			|| this._logs.length >= MAX_LOG_EVENTS_PER_BATCH
		) {
			this.release();
			return;
		}

		if (this._timer === null) {
			this._timer = globalThis.setTimeout(() => {
				this.release();
			}, this._config.bufferTimeout);
			return;
		}
	}

	/**
	 * Releases the logs and clears the timer.
	 */
	public release(): void {
		if (this._timer) {
			globalThis.clearTimeout(this._timer);
			this._timer = null;
		}
		this._onReleaseCallback([...this._logs]);
		this._logs = [];
		this._logsBytes = 0;
	}
}

export class CloudwatchAppender {
	constructor(
		private _config: Config,
		private _layout: log4js.LayoutFunction,
		private _logEventBuffer: LogBuffer,
		private _cloudwatchClient: CloudWatchLogs,
	) {
		if (this._config.createResources) {
			this.createLogGroups();
		} else {
			this.initializeLogGroups();
		}
	}

	/**
	 * Creates log groups and streams in CloudWatch if they don't exist.
	 * If resources already exist, the creation requests are silently ignored,
	 * any other error is reported with `console.error`.
	 */
	private createLogGroups(): void {
		this._cloudwatchClient
			.createLogGroup({
				logGroupName: this._config.logGroupName,
			})
			.catch((error) => {
				if (error instanceof ResourceAlreadyExistsException) {
					return;
				}

				console.error(
					"log4js-appender-cloudwatch - failed to create the log group",
					error,
				);
			})
			.finally(() => {
				this._cloudwatchClient
					.createLogStream({
						logGroupName: this._config.logGroupName,
						logStreamName: this._config.logStreamName,
					})
					.catch((error) => {
						if (error instanceof ResourceAlreadyExistsException) {
							return;
						}

						console.error(
							"log4js-appender-cloudwatch - failed to create the log stream",
							error,
						);
					});
			});
	}

	/**
	 * Verifies that the configured log groups and streams exist in CloudWatch.
	 * A failed stream check is reported with `console.error`, it doesn't stop the application.
	 */
	private initializeLogGroups(): void {
		this._cloudwatchClient
			.describeLogGroups({
				logGroupNamePrefix: this._config.logGroupName,
			})
			.then((group) => {
				if (group.logGroups?.length === 0) {
					throw new ConfigError("Log group doesn't exist");
				}
			})
			.catch((error) => {
				if (error instanceof ResourceNotFoundException) {
					// TODO: handle error
				}
			});

		this._cloudwatchClient
			.describeLogStreams({
				logGroupName: this._config.logGroupName,
				logStreamNamePrefix: this._config.logStreamName,
			})
			.then((streams) => {
				const streamExists = streams
					.logStreams
					?.some((s) => s.logStreamName === this._config.logStreamName);

				if (!streamExists) {
					throw new ConfigError("Stream name doesn't exist");
				}
			})
			.catch((error) => {
				if (error instanceof UnrecognizedClientException) {
					error = new ConfigError("Invalid credentials", error);
				}

				// NOTE: nothing can await this check, rethrowing would be an unhandled
				// rejection and terminate the application
				console.error(
					"log4js-appender-cloudwatch - failed to verify the log stream",
					error,
				);
			});
	}

	/**
	 * Returns the appender function that will be used by log4js.
	 *
	 * The function processes logging events by formatting them using the configured layout
	 * and buffering them for batch processing.
	 *
	 * @returns {log4js.AppenderFunction} The function that will handle logging events
	 */
	public appenderFunction(): log4js.AppenderFunction {
		return (loggingEvent: log4js.LoggingEvent): void => {
			const message = this._layout(loggingEvent);
			const time = loggingEvent.startTime.getTime();

			this._logEventBuffer.push(message, time);
		};
	}
}

export class ConfigError extends Error {
	constructor(msg: string, cause?: unknown) {
		super(msg);
		this.cause = cause;
		this.name = this.constructor.name;
	}
}

export function createLogEventHandler(
	cloudwatchClient: CloudWatchLogs,
	config: Config,
): LogBuffer["_onReleaseCallback"] {
	return function handleLogRelease(logEventBatch: InputLogEvent[]): void {
		cloudwatchClient
			.putLogEvents({
				logEvents: logEventBatch,
				logGroupName: config.logGroupName,
				logStreamName: config.logStreamName,
			})
			.catch((error) => {
				// NOTE: an unhandled rejection would terminate the application, and
				// logging through log4js would feed the error back to this appender
				console.error(
					`log4js-appender-cloudwatch - failed to send ${logEventBatch.length} log events`,
					error,
				);
			});
	};
}

/**
 * The parameters after `config` are optional only for the type of `type: { configure }`
 * in log4js, which always passes them
 */
export function configure(
	config: Config,
	layouts?: log4js.LayoutsParam,
	_findAppender?: () => log4js.AppenderFunction,
	_levels?: log4js.Levels,
): log4js.AppenderFunction {
	const cloudwatchClient = new CloudWatchLogs({
		region: config.region,
		credentials: {
			accessKeyId: config.accessKeyId,
			secretAccessKey: config.secretAccessKey,
			sessionToken: config.sessionToken,
		},
	});

	const buffer = new LogBuffer(
		config,
		createLogEventHandler(cloudwatchClient, config),
	);

	let layout: log4js.LayoutFunction | undefined;
	if (config.layout) {
		// @ts-ignore: bad typings "config: PatternToken"
		layout = layouts!.layout(config.layout.type, config.layout);
	} else {
		layout = jsonLayout();
	}

	const appender = new CloudwatchAppender(
		config,
		layout,
		buffer,
		cloudwatchClient,
	);

	return appender.appenderFunction();
}

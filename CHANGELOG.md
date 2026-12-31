# Changelog

## [0.6.3](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.6.2...v0.6.3) (2026-12-31)


### Bug Fixes

* don't crash the application when the startup check fails ([#29](https://github.com/xseman/log4js-appender-cloudwatch/issues/29)) ([f02e37d](https://github.com/xseman/log4js-appender-cloudwatch/commit/f02e37dc38a5e0bda804e84a74233aa7d367b414)), refs [#11](https://github.com/xseman/log4js-appender-cloudwatch/issues/11)
* report a missing log stream and failed resource creation ([#31](https://github.com/xseman/log4js-appender-cloudwatch/issues/31)) ([29e742a](https://github.com/xseman/log4js-appender-cloudwatch/commit/29e742a694134b7a0a3c1d4af26d61d57322102e))

## [0.6.2](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.6.1...v0.6.2) (2026-12-27)


### Bug Fixes

* type check the appender config ([2bc545e](https://github.com/xseman/log4js-appender-cloudwatch/commit/2bc545e588f88aadd1061932a2d3b21f0e6c2d67))


### Maintenance

* publish via npm trusted publishing ([#27](https://github.com/xseman/log4js-appender-cloudwatch/issues/27)) ([4bb9ce8](https://github.com/xseman/log4js-appender-cloudwatch/commit/4bb9ce80c3128805ae889e550493f3ea7030f63e))

## [0.6.1](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.6.0...v0.6.1) (2026-12-27)


### Bug Fixes

* cap CloudWatch batches at 10,000 log events ([#25](https://github.com/xseman/log4js-appender-cloudwatch/issues/25)) ([c72d691](https://github.com/xseman/log4js-appender-cloudwatch/commit/c72d691caa85ce87708a1579b675f2335a9cee11))
* keep batches within the CloudWatch size limit, report rejected requests ([#26](https://github.com/xseman/log4js-appender-cloudwatch/issues/26)) ([b85dfa4](https://github.com/xseman/log4js-appender-cloudwatch/commit/b85dfa4fca7346034c4c43d9cf24c35f70a50e84))
* ship types that resolve without dev dependencies ([#24](https://github.com/xseman/log4js-appender-cloudwatch/issues/24)) ([97de406](https://github.com/xseman/log4js-appender-cloudwatch/commit/97de4066246c0ea41056e6f23b2f8b224760ba68))


### Maintenance

* bump xseman/coverage to v0.4.1 ([#23](https://github.com/xseman/log4js-appender-cloudwatch/issues/23)) ([7fe8a9c](https://github.com/xseman/log4js-appender-cloudwatch/commit/7fe8a9c290c6fb38f084e250a7cf124e9d892fbf))
* install and run scripts with bun ([3746a29](https://github.com/xseman/log4js-appender-cloudwatch/commit/3746a299bbb20a236b65ac3fcd0b828c51f1201b))
* move to Bun 1.5 and TypeScript 7.1.2 ([#21](https://github.com/xseman/log4js-appender-cloudwatch/issues/21)) ([3d3685f](https://github.com/xseman/log4js-appender-cloudwatch/commit/3d3685fec87d621142df63467bf0c58b6f77e1ed))
* run quality checks on pull_request, upgrade actions ([#22](https://github.com/xseman/log4js-appender-cloudwatch/issues/22)) ([ce4d2a0](https://github.com/xseman/log4js-appender-cloudwatch/commit/ce4d2a0ed8afa5450852382238b639065f95e8fa))


### Tests

* run tests with bun ([#19](https://github.com/xseman/log4js-appender-cloudwatch/issues/19)) ([b6fa8a3](https://github.com/xseman/log4js-appender-cloudwatch/commit/b6fa8a3fad1255ff1f3bdae96b1304603537f877))

## [0.6.0](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.5.0...v0.6.0) (2024-12-22)


### Documentation

* update diagram ([#14](https://github.com/xseman/log4js-appender-cloudwatch/issues/14)) ([60df376](https://github.com/xseman/log4js-appender-cloudwatch/commit/60df37635ffaec80af84c3878b1983ff1be03f7e))
* update README to include features section ([b0b58ab](https://github.com/xseman/log4js-appender-cloudwatch/commit/b0b58ab839c7fa1ca2c5357b8ba5e1ef3d592bbf))


### Maintenance

* update quality checks & deps ([10c3d97](https://github.com/xseman/log4js-appender-cloudwatch/commit/10c3d970ccb555602850546df06da7888e47537d))


### Refactors

* decouple initialization modules ([d6f52da](https://github.com/xseman/log4js-appender-cloudwatch/commit/d6f52dab292ed1a4c8e00696b95e71098287c75e))


### Tests

* add LogBuffer ([c6df67b](https://github.com/xseman/log4js-appender-cloudwatch/commit/c6df67b6a0dbfeaf3c7a051e1918acff76a27bbe))

## [0.5.0](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.4.3...v0.5.0) (2024-11-09)


### Features

* add aws sessionToken support ([#12](https://github.com/xseman/log4js-appender-cloudwatch/issues/12)) ([77ad176](https://github.com/xseman/log4js-appender-cloudwatch/commit/77ad176866635f0c0fa27e42c5104998aff73944))


### Maintenance

* update configs, nvmrc & test reporter ([13ac03f](https://github.com/xseman/log4js-appender-cloudwatch/commit/13ac03f9bd88b03f050cf268818a12805c486319))
* update workflow ([f76331e](https://github.com/xseman/log4js-appender-cloudwatch/commit/f76331e42a670504cabf8bf2bd635bb775690812))

## [0.4.3](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.4.1...v0.4.3) (2024-10-23)


### Maintenance

* bump dependencies ([025cc41](https://github.com/xseman/log4js-appender-cloudwatch/commit/025cc4132ffc55c21f21fb5b533283e42e1db1fe))
* bump packages, workflows & configs ([b9968ae](https://github.com/xseman/log4js-appender-cloudwatch/commit/b9968ae886ec02630bba775f647a3aeadc02524d))


### Tests

* add context data, run fmt ([09525f4](https://github.com/xseman/log4js-appender-cloudwatch/commit/09525f4b3f95a4e96e7c1b69871d4159fc55485f))
* enable AWS test with secrets ([#10](https://github.com/xseman/log4js-appender-cloudwatch/issues/10)) ([0a12da2](https://github.com/xseman/log4js-appender-cloudwatch/commit/0a12da27a26efa46161bb8786e14f205facce297))

## [0.4.2](https://github.com/arch-group/log4js-appender-cloudwatch/compare/v0.4.1...v0.4.2) (2024-05-17)


### Maintenance

* bump dependencies ([025cc41](https://github.com/arch-group/log4js-appender-cloudwatch/commit/025cc4132ffc55c21f21fb5b533283e42e1db1fe))

## [0.4.1](https://github.com/arch-group/log4js-appender-cloudwatch/compare/v0.4.0...v0.4.1) (2024-05-17)


### Documentation

* update repo origin ([f418653](https://github.com/arch-group/log4js-appender-cloudwatch/commit/f418653ae7288c9ca367c4de4b88cc298248477d))


### Maintenance

* bump dependencies & refactor ([2fc6f8a](https://github.com/arch-group/log4js-appender-cloudwatch/commit/2fc6f8a22d0d2ec43251c29d010ff18af41211eb))
* **chore:** update job source name ([7c8fa0c](https://github.com/arch-group/log4js-appender-cloudwatch/commit/7c8fa0c38782a6fa3bbdfc53247ea0ceaba18d28))

## [0.4.0](https://github.com/arch-group/log4js-appender-cloudwatch/compare/v0.3.0...v0.4.0) (2024-05-12)


### Features

* add default json layout & othe improvements ([418b5f9](https://github.com/arch-group/log4js-appender-cloudwatch/commit/418b5f912c7408186f8bd83d920ac4ad8ae822b9))


### Documentation

* add diagram ([b71fb35](https://github.com/arch-group/log4js-appender-cloudwatch/commit/b71fb350931baf78f3f2fcb190d7f8487f7e4335))


### Maintenance

* unused dev types ([5e7f9d1](https://github.com/arch-group/log4js-appender-cloudwatch/commit/5e7f9d1d8618c09e94c8ae6eedfde79450cb97c1))


### Styles

* formatting ([47baf01](https://github.com/arch-group/log4js-appender-cloudwatch/commit/47baf0192d3b3a8d54fe95df6a9d8629716e79d3))

## [0.3.0](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.2.0...v0.3.0) (2024-02-24)


### Features

* add typescript & resource creation ([3f4abd0](https://github.com/xseman/log4js-appender-cloudwatch/commit/3f4abd0f78a744a84ec7f0415a9da761305d97df))


### Maintenance

* add package keywords ([e13dd8e](https://github.com/xseman/log4js-appender-cloudwatch/commit/e13dd8e345311b72d76c56d8594bd44afd6411da))
* **release:** update changelog sections ([de665c8](https://github.com/xseman/log4js-appender-cloudwatch/commit/de665c8d0859758f9d5f63812c1ce5831f88b390))

## [0.2.0](https://github.com/xseman/log4js-appender-cloudwatch/compare/v0.1.0...v0.2.0) (2024-01-09)


### feat

* initial implementation ([c19b768](https://github.com/xseman/log4js-appender-cloudwatch/commit/c19b768bb183c477fbc939643ce699c83f14ffda))
* set timestamp from logging event ([ff3bf1d](https://github.com/xseman/log4js-appender-cloudwatch/commit/ff3bf1da26e67d641b810a76853711a82e4a0334))


### Maintenance

* **release:** update configs ([a8511d4](https://github.com/xseman/log4js-appender-cloudwatch/commit/a8511d40c3d3403f98c8172b96ea733b0c466c2c))


### Documentation

* add testing ([c5764d0](https://github.com/xseman/log4js-appender-cloudwatch/commit/c5764d0663c2434bd539babf778ad025e16f8251))
* update configuration ([1eb561b](https://github.com/xseman/log4js-appender-cloudwatch/commit/1eb561b0bc1edc460592d98e9d428455daa86c9f))
* update example ([f4107ec](https://github.com/xseman/log4js-appender-cloudwatch/commit/f4107ec7be48679446dab7f578b61bae0d2fcebc))

## 0.1.0 (2024-01-08)


### feat

* initial implementation ([8ecfc0b](https://github.com/xseman/log4js-appender-cloudwatch/commit/8ecfc0bb9548de1d5595317f19d695dcf06a8272))

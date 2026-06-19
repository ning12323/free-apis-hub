# Free APIs Hub

**语言**: [English](../README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

面向开发者的高质量免费 API 索引，含中文说明、结构化元数据与可用性标注。

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-目录)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#字段说明)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> 免责声明：本仓库仅供学习参考。使用前请阅读各 API 官方服务条款，并自行评估合规与可用性。

## 特性

- 结构化 JSON 数据，支持 CI 校验与自动导出
- 中英文名称与说明
- 标注认证方式、定价、HTTPS、CORS、大陆可用性
- 社区可通过 Pull Request 贡献新 API

## 快速开始

```bash
npm install
npm run validate   # 校验所有 API 条目
npm run export     # 重新生成 README 文档
npm run health-check
```

## 贡献

欢迎通过 Pull Request 或 Issue 添加/更新 API。请先阅读 [CONTRIBUTING.md](../CONTRIBUTING.md)。

每条 API 是一个 JSON 文件，放在 `apis/<category>/<id>.json`，并通过 [schema/api.schema.json](../schema/api.schema.json) 校验。

## 字段说明

| 字段 | 说明 |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | 维护者是否人工核实文档与可用性 |
| `china_accessible` | 大陆网络环境下是否通常可访问（仅供参考） |
| `status` | `active` / `deprecated` / `dead` |

## 统计

- 总条目: **23**
- 已核实: **23**
- 无需认证: **13**
- 最后生成: **2026-06-19**

## API 目录

<!-- AUTO-GENERATED:START -->
## 人工智能

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq 云推理](https://console.groq.com/docs) | API Key | 免费增值 | 是 | 是 | 否 | 高速大模型推理 API，开发者免费层额度较为慷慨。 | [文档](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | 免费增值 | 是 | 是 | 否 | 统一接入多家大模型提供商的 API 网关，提供免费额度。 | [文档](https://openrouter.ai/docs) |

## 开发工具

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | 免费 | 是 | 是 | 否 | GitHub 官方 REST API，可访问仓库、Issue、用户等数据。 | [文档](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | 无 | 免费 | 是 | 是 | 是 | 用于测试 HTTP 方法、请求头与认证的 Echo 服务。 | [文档](https://postman-echo.com) |

## 娱乐

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [开放 trivia 题库](https://opentdb.com/api_config.php) | 无 | 免费 | 是 | 是 | 是 | 免费 trivia 题库 API，支持多分类随机出题。 | [文档](https://opentdb.com/api_config.php) |
| [PokéAPI 宝可梦](https://pokeapi.co/docs/v2) | 无 | 免费 | 是 | 是 | 是 | 免费的宝可梦数据 REST API，数据全面。 | [文档](https://pokeapi.co/docs/v2) |

## 金融

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | 免费增值 | 是 | 是 | 是 | 货币换算 API，注册后可使用免费层。 | [文档](https://www.exchangerate-api.com/docs) |
| [Frankfurter 汇率](https://www.frankfurter.app/docs) | 无 | 免费 | 是 | 是 | 是 | 免费开源的汇率数据 API，无需 API Key，无使用限制。 | [文档](https://www.frankfurter.app/docs) |

## 地理编码与地图

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries 国家信息](https://restcountries.com) | 无 | 免费 | 是 | 是 | 是 | 通过 REST API 获取全球国家与地区信息。 | [文档](https://restcountries.com) |

## 图片

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO 狗狗图](https://dog.ceo/dog-api/documentation/) | 无 | 免费 | 是 | 是 | 是 | 随机狗狗图片与品种信息，无需认证。 | [文档](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum 占位图](https://picsum.photos) | 无 | 免费 | 是 | 是 | 是 | 可自定义尺寸、模糊与灰度的占位图片服务。 | [文档](https://picsum.photos) |
| [Unsplash 图库](https://unsplash.com/developers) | API Key | 免费增值 | 是 | 是 | 否 | 访问 Unsplash 高质量照片，提供免费开发者层。 | [文档](https://unsplash.com/developers) |

## 新闻

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews 新闻](https://gnews.io/docs/v4) | API Key | 免费增值 | 是 | 否 | 否 | 搜索全球新闻文章，提供免费 API 层。 | [文档](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | 免费增值 | 是 | 否 | 否 | 覆盖全球来源的实时新闻 API，提供开发者免费计划。 | [文档](https://newsdata.io/documentation) |
| [航天新闻 API](https://spaceflightnewsapi.net) | 无 | 免费 | 是 | 是 | 是 | 聚合多家来源的航天相关新闻文章。 | [文档](https://spaceflightnewsapi.net) |

## 翻译

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL 免费 API](https://www.deepl.com/pro-api) | API Key | 免费增值 | 是 | 否 | 否 | 高质量神经网络翻译，提供开发者免费 API 计划。 | [文档](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | 免费增值 | 是 | 是 | 否 | 免费开源的机器翻译 API，也支持自行部署。 | [文档](https://docs.libretranslate.com) |
| [MyMemory 翻译](https://mymemory.translated.net/doc/spec.php) | 无 | 免费 | 是 | 是 | 是 | 基于翻译记忆库的免费翻译 API，匿名可用。 | [文档](https://mymemory.translated.net/doc/spec.php) |

## 实用工具

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | 无 | 免费 | 是 | 是 | 是 | 用于前端原型与测试的假数据 REST API。 | [文档](https://jsonplaceholder.typicode.com) |
| [随机用户生成](https://randomuser.me/documentation) | 无 | 免费 | 是 | 是 | 是 | 生成随机用户资料，用于占位与测试场景。 | [文档](https://randomuser.me/documentation) |

## 天气

| 名称 | 认证 | 定价 | HTTPS | CORS | 大陆 | 说明 | 文档 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo 天气](https://open-meteo.com/en/docs) | 无 | 免费 | 是 | 是 | 是 | 无需 API Key 的免费天气预报服务，支持全球预报与历史数据。 | [文档](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | 免费增值 | 是 | 是 | 否 | 全球天气数据服务，免费层需注册并申请 API Key。 | [文档](https://openweathermap.org/api) |
| [wttr.in 终端天气](https://github.com/chubin/wttr.in) | 无 | 免费 | 是 | 否 | 否 | 面向终端的天气服务，支持纯文本与 JSON 格式输出。 | [文档](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## License

[MIT](../LICENSE)

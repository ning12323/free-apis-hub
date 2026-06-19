# Free APIs Hub

**語言**: [English](../README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

面向開發者的高品質免費 API 索引，含中文說明、結構化元資料與可用性標註。

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-目錄)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#欄位說明)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> 免責聲明：本倉庫僅供學習參考。使用前請閱讀各 API 官方服務條款，並自行評估合規與可用性。

## 特性

- 結構化 JSON 資料，支援 CI 校驗與自動匯出
- 中英文名稱與說明
- 標註認證方式、定價、HTTPS、CORS、大陸可用性
- 社群可透過 Pull Request 貢獻新 API

## 快速開始

```bash
npm install
npm run validate   # 校驗所有 API 條目
npm run export     # 重新產生 README 文件
npm run health-check
```

## 貢獻

歡迎透過 Pull Request 或 Issue 新增/更新 API。請先閱讀 [CONTRIBUTING.md](../CONTRIBUTING.md)。

每條 API 是一個 JSON 檔案，放在 `apis/<category>/<id>.json`，並通過 [schema/api.schema.json](../schema/api.schema.json) 校驗。

## 欄位說明

| 欄位 | 說明 |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | 維護者是否人工核實文件與可用性 |
| `china_accessible` | 大陸網路環境下是否通常可存取（僅供參考） |
| `status` | `active` / `deprecated` / `dead` |

## 統計

- 總條目: **23**
- 已核實: **23**
- 無需認證: **13**
- 最後產生: **2026-06-19**

## API 目錄

<!-- AUTO-GENERATED:START -->
## 人工智慧

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq 云推理](https://console.groq.com/docs) | API Key | 免費增值 | 是 | 是 | 否 | 高速大模型推理 API，开发者免费层额度较为慷慨。 | [文件](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | 免費增值 | 是 | 是 | 否 | 统一接入多家大模型提供商的 API 网关，提供免费额度。 | [文件](https://openrouter.ai/docs) |

## 開發工具

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | 免費 | 是 | 是 | 否 | GitHub 官方 REST API，可访问仓库、Issue、用户等数据。 | [文件](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | 無 | 免費 | 是 | 是 | 是 | 用于测试 HTTP 方法、请求头与认证的 Echo 服务。 | [文件](https://postman-echo.com) |

## 娛樂

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [开放 trivia 题库](https://opentdb.com/api_config.php) | 無 | 免費 | 是 | 是 | 是 | 免费 trivia 题库 API，支持多分类随机出题。 | [文件](https://opentdb.com/api_config.php) |
| [PokéAPI 宝可梦](https://pokeapi.co/docs/v2) | 無 | 免費 | 是 | 是 | 是 | 免费的宝可梦数据 REST API，数据全面。 | [文件](https://pokeapi.co/docs/v2) |

## 金融

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | 免費增值 | 是 | 是 | 是 | 货币换算 API，注册后可使用免费层。 | [文件](https://www.exchangerate-api.com/docs) |
| [Frankfurter 汇率](https://www.frankfurter.app/docs) | 無 | 免費 | 是 | 是 | 是 | 免费开源的汇率数据 API，无需 API Key，无使用限制。 | [文件](https://www.frankfurter.app/docs) |

## 地理編碼與地圖

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries 国家信息](https://restcountries.com) | 無 | 免費 | 是 | 是 | 是 | 通过 REST API 获取全球国家与地区信息。 | [文件](https://restcountries.com) |

## 圖片

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO 狗狗图](https://dog.ceo/dog-api/documentation/) | 無 | 免費 | 是 | 是 | 是 | 随机狗狗图片与品种信息，无需认证。 | [文件](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum 占位图](https://picsum.photos) | 無 | 免費 | 是 | 是 | 是 | 可自定义尺寸、模糊与灰度的占位图片服务。 | [文件](https://picsum.photos) |
| [Unsplash 图库](https://unsplash.com/developers) | API Key | 免費增值 | 是 | 是 | 否 | 访问 Unsplash 高质量照片，提供免费开发者层。 | [文件](https://unsplash.com/developers) |

## 新聞

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews 新闻](https://gnews.io/docs/v4) | API Key | 免費增值 | 是 | 否 | 否 | 搜索全球新闻文章，提供免费 API 层。 | [文件](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | 免費增值 | 是 | 否 | 否 | 覆盖全球来源的实时新闻 API，提供开发者免费计划。 | [文件](https://newsdata.io/documentation) |
| [航天新闻 API](https://spaceflightnewsapi.net) | 無 | 免費 | 是 | 是 | 是 | 聚合多家来源的航天相关新闻文章。 | [文件](https://spaceflightnewsapi.net) |

## 翻譯

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL 免费 API](https://www.deepl.com/pro-api) | API Key | 免費增值 | 是 | 否 | 否 | 高质量神经网络翻译，提供开发者免费 API 计划。 | [文件](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | 免費增值 | 是 | 是 | 否 | 免费开源的机器翻译 API，也支持自行部署。 | [文件](https://docs.libretranslate.com) |
| [MyMemory 翻译](https://mymemory.translated.net/doc/spec.php) | 無 | 免費 | 是 | 是 | 是 | 基于翻译记忆库的免费翻译 API，匿名可用。 | [文件](https://mymemory.translated.net/doc/spec.php) |

## 實用工具

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | 無 | 免費 | 是 | 是 | 是 | 用于前端原型与测试的假数据 REST API。 | [文件](https://jsonplaceholder.typicode.com) |
| [随机用户生成](https://randomuser.me/documentation) | 無 | 免費 | 是 | 是 | 是 | 生成随机用户资料，用于占位与测试场景。 | [文件](https://randomuser.me/documentation) |

## 天氣

| 名稱 | 認證 | 定價 | HTTPS | CORS | 大陸 | 說明 | 文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo 天气](https://open-meteo.com/en/docs) | 無 | 免費 | 是 | 是 | 是 | 无需 API Key 的免费天气预报服务，支持全球预报与历史数据。 | [文件](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | 免費增值 | 是 | 是 | 否 | 全球天气数据服务，免费层需注册并申请 API Key。 | [文件](https://openweathermap.org/api) |
| [wttr.in 终端天气](https://github.com/chubin/wttr.in) | 無 | 免費 | 是 | 否 | 否 | 面向终端的天气服务，支持纯文本与 JSON 格式输出。 | [文件](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## License

[MIT](../LICENSE)

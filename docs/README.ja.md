# Free APIs Hub

**言語**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

構造化メタデータと可用性情報付きの、無料公開 API キュレーション索引です。

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-カタログ)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#フィールド説明)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> 免責事項：本リポジトリは学習・参考目的です。利用前に各 API の利用規約を確認し、コンプライアンスと可用性を自己判断してください。

## 特徴

- CI 検証と自動エクスポートに対応した JSON データ
- 英語・中国語の API 名称と説明
- 認証、料金、HTTPS、CORS、中国本土からのアクセス可否
- Pull Request によるコミュニティ貢献

## クイックスタート

```bash
npm install
npm run validate   # すべての API エントリを検証
npm run export     # README を再生成
npm run health-check
```

## 貢献

Pull Request と Issue を歓迎します。まず [CONTRIBUTING.md](../CONTRIBUTING.md) をお読みください。

各 API は `apis/<category>/<id>.json` に配置され、[schema/api.schema.json](../schema/api.schema.json) で検証されます。

## フィールド説明

| フィールド | 説明 |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | メンテナーがドキュメントと可用性を手動確認したか |
| `china_accessible` | 中国本土から通常アクセス可能か（参考） |
| `status` | `active` / `deprecated` / `dead` |

## 統計

- 総エントリ: **23**
- 確認済み: **23**
- 認証不要: **13**
- 最終生成: **2026-06-19**

## API カタログ

<!-- AUTO-GENERATED:START -->
## AI・機械学習

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | 無料+有料 | はい | はい | いいえ | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | 無料+有料 | はい | はい | いいえ | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## 開発ツール

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | 無料 | はい | はい | いいえ | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | なし | 無料 | はい | はい | はい | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## エンタメ

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | なし | 無料 | はい | はい | はい | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | なし | 無料 | はい | はい | はい | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## 金融

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | 無料+有料 | はい | はい | はい | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | なし | 無料 | はい | はい | はい | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## ジオコーディング・地図

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | なし | 無料 | はい | はい | はい | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## 画像

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | なし | 無料 | はい | はい | はい | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | なし | 無料 | はい | はい | はい | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | 無料+有料 | はい | はい | いいえ | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## ニュース

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | 無料+有料 | はい | いいえ | いいえ | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | 無料+有料 | はい | いいえ | いいえ | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | なし | 無料 | はい | はい | はい | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## 翻訳

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | 無料+有料 | はい | いいえ | いいえ | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | 無料+有料 | はい | はい | いいえ | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | なし | 無料 | はい | はい | はい | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## ユーティリティ

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | なし | 無料 | はい | はい | はい | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | なし | 無料 | はい | はい | はい | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## 天気

| 名称 | 認証 | 料金 | HTTPS | CORS | CN | 説明 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | なし | 無料 | はい | はい | はい | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | 無料+有料 | はい | はい | いいえ | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | なし | 無料 | はい | いいえ | いいえ | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## ライセンス

[MIT](../LICENSE)

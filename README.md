# Free APIs Hub

**Languages**: **English** · [简体中文](docs/README.zh-CN.md) · [繁體中文](docs/README.zh-TW.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Español](docs/README.es.md) · [Français](docs/README.fr.md) · [Deutsch](docs/README.de.md) · [Português](docs/README.pt.md) · [Русский](docs/README.ru.md) · [العربية](docs/README.ar.md)

A curated index of free public APIs with structured metadata and availability notes.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-catalog)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#field-reference)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

> Disclaimer: This repository is for learning and reference only. Read each provider's terms of service and assess compliance and availability yourself.

## Features

- Structured JSON data with CI validation and auto-export
- Bilingual API names and descriptions (English + Chinese)
- Auth, pricing, HTTPS, CORS, and China accessibility labels
- Community contributions via Pull Requests

## Quick Start

```bash
npm install
npm run validate   # Validate all API entries
npm run export     # Regenerate README files
npm run health-check
```

## Contributing

Pull Requests and Issues are welcome. Please read [CONTRIBUTING.md](../CONTRIBUTING.md) first.

Each API is a JSON file at `apis/<category>/<id>.json`, validated by [schema/api.schema.json](../schema/api.schema.json).

## Field Reference

| Field | Description |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Whether maintainers manually verified docs and availability |
| `china_accessible` | Usually reachable from mainland China (reference only) |
| `status` | `active` / `deprecated` / `dead` |

## Statistics

- Total entries: **23**
- Verified: **23**
- No authentication: **13**
- Last generated: **2026-06-19**

## API Catalog

<!-- AUTO-GENERATED:START -->
## AI & Machine Learning

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Yes | Yes | No | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Yes | Yes | No | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Development

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Free | Yes | Yes | No | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | No | Free | Yes | Yes | Yes | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Entertainment

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | No | Free | Yes | Yes | Yes | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | No | Free | Yes | Yes | Yes | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Finance

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Yes | Yes | Yes | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | No | Free | Yes | Yes | Yes | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Geocoding & Maps

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | No | Free | Yes | Yes | Yes | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Images & Photos

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | No | Free | Yes | Yes | Yes | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | No | Free | Yes | Yes | Yes | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Yes | Yes | No | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## News

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Yes | No | No | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Yes | No | No | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | No | Free | Yes | Yes | Yes | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Translation

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Yes | No | No | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Yes | Yes | No | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | No | Free | Yes | Yes | Yes | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Utilities

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | No | Free | Yes | Yes | Yes | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | No | Free | Yes | Yes | Yes | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Weather

| Name | Auth | Pricing | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | No | Free | Yes | Yes | Yes | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Yes | Yes | No | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | No | Free | Yes | No | No | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## License

[MIT](LICENSE)

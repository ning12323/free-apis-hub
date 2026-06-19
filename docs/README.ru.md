# Free APIs Hub

**Языки**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский** · [العربية](README.ar.md)

Курируемый каталог бесплатных публичных API со структурированными метаданными и отметками доступности.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#каталог-api)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#поля)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> Отказ от ответственности: репозиторий только для обучения и справки. Читайте условия каждого провайдера и сами оценивайте соответствие и доступность.

## Возможности

- Структурированные JSON-данные с CI-проверкой и автоэкспортом
- Двуязычные названия и описания API (английский + китайский)
- Auth, тарифы, HTTPS, CORS и доступность из материкового Китая
- Вклад сообщества через Pull Requests

## Быстрый старт

```bash
npm install
npm run validate   # Проверить все записи API
npm run export     # Перегенерировать README
npm run health-check
```

## Участие

Pull Requests и Issues приветствуются. Сначала прочитайте [CONTRIBUTING.md](../CONTRIBUTING.md).

Каждый API — JSON в `apis/<category>/<id>.json`, проверяется [schema/api.schema.json](../schema/api.schema.json).

## Поля

| Поле | Описание |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Проверяли ли maintainers документацию и доступность вручную |
| `china_accessible` | Обычно доступен из материкового Китая (справочно) |
| `status` | `active` / `deprecated` / `dead` |

## Статистика

- Всего записей: **23**
- Проверено: **23**
- Без аутентификации: **13**
- Последняя генерация: **2026-06-19**

## Каталог API

<!-- AUTO-GENERATED:START -->
## ИИ и машинное обучение

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Да | Да | Нет | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Да | Да | Нет | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Разработка

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Бесплатно | Да | Да | Нет | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | Нет | Бесплатно | Да | Да | Да | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Развлечения

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | Нет | Бесплатно | Да | Да | Да | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | Нет | Бесплатно | Да | Да | Да | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Финансы

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Да | Да | Да | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | Нет | Бесплатно | Да | Да | Да | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Геокодирование и карты

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | Нет | Бесплатно | Да | Да | Да | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Изображения

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | Нет | Бесплатно | Да | Да | Да | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | Нет | Бесплатно | Да | Да | Да | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Да | Да | Нет | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## Новости

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Да | Нет | Нет | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Да | Нет | Нет | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | Нет | Бесплатно | Да | Да | Да | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Перевод

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Да | Нет | Нет | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Да | Да | Нет | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | Нет | Бесплатно | Да | Да | Да | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Утилиты

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Нет | Бесплатно | Да | Да | Да | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | Нет | Бесплатно | Да | Да | Да | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Погода

| Название | Auth | Тариф | HTTPS | CORS | CN | Описание | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | Нет | Бесплатно | Да | Да | Да | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Да | Да | Нет | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | Нет | Бесплатно | Да | Нет | Нет | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## Лицензия

[MIT](../LICENSE)

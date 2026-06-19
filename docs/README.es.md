# Free APIs Hub

**Idiomas**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Índice curado de APIs públicas gratuitas con metadatos estructurados y notas de disponibilidad.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#catlogo-de-apis)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#referencia-de-campos)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> Aviso: este repositorio es solo para aprendizaje y referencia. Lee los términos de cada proveedor y evalúa cumplimiento y disponibilidad por tu cuenta.

## Características

- Datos JSON estructurados con validación CI y exportación automática
- Nombres y descripciones bilingües (inglés + chino)
- Etiquetas de auth, precios, HTTPS, CORS y accesibilidad desde China
- Contribuciones comunitarias mediante Pull Requests

## Inicio rápido

```bash
npm install
npm run validate   # Validar todas las entradas API
npm run export     # Regenerar archivos README
npm run health-check
```

## Contribuir

Se aceptan Pull Requests e Issues. Lee primero [CONTRIBUTING.md](../CONTRIBUTING.md).

Cada API es un JSON en `apis/<category>/<id>.json`, validado por [schema/api.schema.json](../schema/api.schema.json).

## Referencia de campos

| Campo | Descripción |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Si los maintainers verificaron manualmente docs y disponibilidad |
| `china_accessible` | Normalmente accesible desde China continental (referencia) |
| `status` | `active` / `deprecated` / `dead` |

## Estadísticas

- Entradas totales: **23**
- Verificadas: **23**
- Sin autenticación: **13**
- Última generación: **2026-06-19**

## Catálogo de APIs

<!-- AUTO-GENERATED:START -->
## IA y aprendizaje automático

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Sí | Sí | No | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Sí | Sí | No | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Desarrollo

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Gratis | Sí | Sí | No | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | No | Gratis | Sí | Sí | Sí | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Entretenimiento

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | No | Gratis | Sí | Sí | Sí | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | No | Gratis | Sí | Sí | Sí | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Finanzas

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Sí | Sí | Sí | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | No | Gratis | Sí | Sí | Sí | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Geocodificación y mapas

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | No | Gratis | Sí | Sí | Sí | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Imágenes

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | No | Gratis | Sí | Sí | Sí | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | No | Gratis | Sí | Sí | Sí | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Sí | Sí | No | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## Noticias

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Sí | No | No | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Sí | No | No | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | No | Gratis | Sí | Sí | Sí | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Traducción

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Sí | No | No | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Sí | Sí | No | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | No | Gratis | Sí | Sí | Sí | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Utilidades

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | No | Gratis | Sí | Sí | Sí | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | No | Gratis | Sí | Sí | Sí | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Clima

| Nombre | Auth | Precio | HTTPS | CORS | CN | Descripción | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | No | Gratis | Sí | Sí | Sí | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Sí | Sí | No | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | No | Gratis | Sí | No | No | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## Licencia

[MIT](../LICENSE)

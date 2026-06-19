# Free APIs Hub

**Langues**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Index curaté d'API publiques gratuites avec métadonnées structurées et notes de disponibilité.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#catalogue-api)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#rfrence-des-champs)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> Avertissement : ce dépôt est à titre informatif. Lisez les conditions de chaque fournisseur et évaluez vous-même conformité et disponibilité.

## Fonctionnalités

- Données JSON structurées avec validation CI et export automatique
- Noms et descriptions bilingues (anglais + chinois)
- Auth, tarification, HTTPS, CORS et accessibilité depuis la Chine
- Contributions communautaires via Pull Requests

## Démarrage rapide

```bash
npm install
npm run validate   # Valider toutes les entrées API
npm run export     # Régénérer les README
npm run health-check
```

## Contribuer

Les Pull Requests et Issues sont les bienvenues. Lisez d'abord [CONTRIBUTING.md](../CONTRIBUTING.md).

Chaque API est un JSON dans `apis/<category>/<id>.json`, validé par [schema/api.schema.json](../schema/api.schema.json).

## Référence des champs

| Champ | Description |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Les maintainers ont-ils vérifié manuellement docs et disponibilité |
| `china_accessible` | Généralement accessible depuis la Chine continentale (référence) |
| `status` | `active` / `deprecated` / `dead` |

## Statistiques

- Entrées totales: **23**
- Vérifiées: **23**
- Sans authentification: **13**
- Dernière génération: **2026-06-19**

## Catalogue API

<!-- AUTO-GENERATED:START -->
## IA et machine learning

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Oui | Oui | Non | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Oui | Oui | Non | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Développement

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Gratuit | Oui | Oui | Non | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | Non | Gratuit | Oui | Oui | Oui | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Divertissement

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | Non | Gratuit | Oui | Oui | Oui | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | Non | Gratuit | Oui | Oui | Oui | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Finance

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Oui | Oui | Oui | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | Non | Gratuit | Oui | Oui | Oui | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Géocodage et cartes

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | Non | Gratuit | Oui | Oui | Oui | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Images

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | Non | Gratuit | Oui | Oui | Oui | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | Non | Gratuit | Oui | Oui | Oui | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Oui | Oui | Non | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## Actualités

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Oui | Non | Non | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Oui | Non | Non | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | Non | Gratuit | Oui | Oui | Oui | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Traduction

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Oui | Non | Non | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Oui | Oui | Non | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | Non | Gratuit | Oui | Oui | Oui | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Utilitaires

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Non | Gratuit | Oui | Oui | Oui | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | Non | Gratuit | Oui | Oui | Oui | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Météo

| Nom | Auth | Tarif | HTTPS | CORS | CN | Description | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | Non | Gratuit | Oui | Oui | Oui | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Oui | Oui | Non | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | Non | Gratuit | Oui | Non | Non | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## Licence

[MIT](../LICENSE)

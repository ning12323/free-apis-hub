# Free APIs Hub

**Sprachen**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Kuratiertes Verzeichnis kostenloser öffentlicher APIs mit strukturierten Metadaten und Verfügbarkeitshinweisen.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-katalog)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#felder)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> Hinweis: Dieses Repository dient nur zu Lern- und Referenzzwecken. Lies die Nutzungsbedingungen jedes Anbieters und prüfe Compliance und Verfügbarkeit selbst.

## Funktionen

- Strukturierte JSON-Daten mit CI-Validierung und Auto-Export
- Zweisprachige API-Namen und -Beschreibungen (Englisch + Chinesisch)
- Auth, Preise, HTTPS, CORS und Erreichbarkeit aus China
- Community-Beiträge via Pull Requests

## Schnellstart

```bash
npm install
npm run validate   # Alle API-Einträge validieren
npm run export     # README-Dateien neu generieren
npm run health-check
```

## Mitwirken

Pull Requests und Issues sind willkommen. Bitte zuerst [CONTRIBUTING.md](../CONTRIBUTING.md) lesen.

Jede API ist eine JSON-Datei unter `apis/<category>/<id>.json`, validiert durch [schema/api.schema.json](../schema/api.schema.json).

## Felder

| Feld | Beschreibung |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Ob Maintainer Docs und Verfügbarkeit manuell geprüft haben |
| `china_accessible` | In der Regel aus Festlandchina erreichbar (Referenz) |
| `status` | `active` / `deprecated` / `dead` |

## Statistik

- Einträge gesamt: **23**
- Verifiziert: **23**
- Ohne Authentifizierung: **13**
- Zuletzt generiert: **2026-06-19**

## API-Katalog

<!-- AUTO-GENERATED:START -->
## KI & Machine Learning

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Ja | Ja | Nein | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Ja | Ja | Nein | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Entwicklung

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Kostenlos | Ja | Ja | Nein | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | Nein | Kostenlos | Ja | Ja | Ja | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Unterhaltung

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | Nein | Kostenlos | Ja | Ja | Ja | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | Nein | Kostenlos | Ja | Ja | Ja | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Finanzen

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Ja | Ja | Ja | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | Nein | Kostenlos | Ja | Ja | Ja | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Geokodierung & Karten

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | Nein | Kostenlos | Ja | Ja | Ja | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Bilder

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | Nein | Kostenlos | Ja | Ja | Ja | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | Nein | Kostenlos | Ja | Ja | Ja | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Ja | Ja | Nein | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## Nachrichten

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Ja | Nein | Nein | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Ja | Nein | Nein | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | Nein | Kostenlos | Ja | Ja | Ja | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Übersetzung

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Ja | Nein | Nein | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Ja | Ja | Nein | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | Nein | Kostenlos | Ja | Ja | Ja | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Werkzeuge

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Nein | Kostenlos | Ja | Ja | Ja | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | Nein | Kostenlos | Ja | Ja | Ja | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Wetter

| Name | Auth | Preis | HTTPS | CORS | CN | Beschreibung | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | Nein | Kostenlos | Ja | Ja | Ja | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Ja | Ja | Nein | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | Nein | Kostenlos | Ja | Nein | Nein | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## Lizenz

[MIT](../LICENSE)

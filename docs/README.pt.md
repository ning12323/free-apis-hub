# Free APIs Hub

**Idiomas**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md) · [العربية](README.ar.md)

Índice curado de APIs públicas gratuitas com metadados estruturados e notas de disponibilidade.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#catlogo-de-apis)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#referncia-de-campos)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> Aviso: este repositório é apenas para aprendizado e referência. Leia os termos de cada provedor e avalie conformidade e disponibilidade por conta própria.

## Recursos

- Dados JSON estruturados com validação CI e exportação automática
- Nomes e descrições bilíngues (inglês + chinês)
- Auth, preços, HTTPS, CORS e acessibilidade a partir da China
- Contribuições da comunidade via Pull Requests

## Início rápido

```bash
npm install
npm run validate   # Validar todas as entradas de API
npm run export     # Regenerar arquivos README
npm run health-check
```

## Contribuir

Pull Requests e Issues são bem-vindos. Leia primeiro [CONTRIBUTING.md](../CONTRIBUTING.md).

Cada API é um JSON em `apis/<category>/<id>.json`, validado por [schema/api.schema.json](../schema/api.schema.json).

## Referência de campos

| Campo | Descrição |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | Se os maintainers verificaram manualmente docs e disponibilidade |
| `china_accessible` | Normalmente acessível da China continental (referência) |
| `status` | `active` / `deprecated` / `dead` |

## Estatísticas

- Total de entradas: **23**
- Verificadas: **23**
- Sem autenticação: **13**
- Última geração: **2026-06-19**

## Catálogo de APIs

<!-- AUTO-GENERATED:START -->
## IA e aprendizado de máquina

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | Freemium | Sim | Sim | Não | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | Freemium | Sim | Sim | Não | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## Desenvolvimento

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | Grátis | Sim | Sim | Não | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | Não | Grátis | Sim | Sim | Sim | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## Entretenimento

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | Não | Grátis | Sim | Sim | Sim | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | Não | Grátis | Sim | Sim | Sim | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## Finanças

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | Freemium | Sim | Sim | Sim | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | Não | Grátis | Sim | Sim | Sim | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## Geocodificação e mapas

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | Não | Grátis | Sim | Sim | Sim | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## Imagens

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | Não | Grátis | Sim | Sim | Sim | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | Não | Grátis | Sim | Sim | Sim | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | Freemium | Sim | Sim | Não | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## Notícias

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | Freemium | Sim | Não | Não | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | Freemium | Sim | Não | Não | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | Não | Grátis | Sim | Sim | Sim | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## Tradução

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | Freemium | Sim | Não | Não | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | Freemium | Sim | Sim | Não | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | Não | Grátis | Sim | Sim | Sim | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## Utilitários

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Não | Grátis | Sim | Sim | Sim | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | Não | Grátis | Sim | Sim | Sim | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## Clima

| Nome | Auth | Preço | HTTPS | CORS | CN | Descrição | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | Não | Grátis | Sim | Sim | Sim | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | Freemium | Sim | Sim | Não | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | Não | Grátis | Sim | Não | Não | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## Licença

[MIT](../LICENSE)

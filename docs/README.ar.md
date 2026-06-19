<div dir="rtl">

# Free APIs Hub

**اللغات**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · **العربية**

فهرس منتقى لواجهات برمجة التطبيقات العامة المجانية مع بيانات وصفية منظمة وملاحظات عن التوفر.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#فهرس-api)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#مرجع-الحقول)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> إخلاء مسؤولية: هذا المستودع للتعلم والمرجع فقط. اقرأ شروط كل مزود وقيّم الامتثال والتوفر بنفسك.

## الميزات

- بيانات JSON منظمة مع التحقق في CI والتصدير التلقائي
- أسماء ووصف ثنائي اللغة (إنجليزي + صيني)
- المصادقة والتسعير وHTTPS وCORS وإمكانية الوصول من الصين
- مساهمات المجتمع عبر Pull Requests

## البدء السريع

```bash
npm install
npm run validate   # التحقق من جميع مدخلات API
npm run export     # إعادة إنشاء ملفات README
npm run health-check
```

## المساهمة

نرحب بـ Pull Requests وIssues. اقرأ [CONTRIBUTING.md](../CONTRIBUTING.md) أولاً.

كل API هو ملف JSON في `apis/<category>/<id>.json`، يُتحقق منه عبر [schema/api.schema.json](../schema/api.schema.json).

## مرجع الحقول

| الحقل | الوصف |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | هل تحقق القائمون على المشروع من الوثائق والتوفر يدوياً |
| `china_accessible` | هل يمكن الوصول إليه عادة من الصين القارية (مرجعي) |
| `status` | `active` / `deprecated` / `dead` |

## الإحصائيات

- إجمالي المدخلات: **23**
- تم التحقق: **23**
- بدون مصادقة: **13**
- آخر إنشاء: **2026-06-19**

## فهرس API

<!-- AUTO-GENERATED:START -->
## الذكاء الاصطناعي

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | مجاني جزئياً | نعم | نعم | لا | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | مجاني جزئياً | نعم | نعم | لا | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## التطوير

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | مجاني | نعم | نعم | لا | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | لا | مجاني | نعم | نعم | نعم | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## الترفيه

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | لا | مجاني | نعم | نعم | نعم | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | لا | مجاني | نعم | نعم | نعم | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## المالية

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | مجاني جزئياً | نعم | نعم | نعم | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | لا | مجاني | نعم | نعم | نعم | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## الترميز الجغرافي والخرائط

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | لا | مجاني | نعم | نعم | نعم | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## الصور

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | لا | مجاني | نعم | نعم | نعم | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | لا | مجاني | نعم | نعم | نعم | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | مجاني جزئياً | نعم | نعم | لا | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## الأخبار

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | مجاني جزئياً | نعم | لا | لا | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | مجاني جزئياً | نعم | لا | لا | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | لا | مجاني | نعم | نعم | نعم | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## الترجمة

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | مجاني جزئياً | نعم | لا | لا | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | مجاني جزئياً | نعم | نعم | لا | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | لا | مجاني | نعم | نعم | نعم | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## الأدوات

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | لا | مجاني | نعم | نعم | نعم | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | لا | مجاني | نعم | نعم | نعم | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## الطقس

| الاسم | Auth | التسعير | HTTPS | CORS | CN | الوصف | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | لا | مجاني | نعم | نعم | نعم | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | مجاني جزئياً | نعم | نعم | لا | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | لا | مجاني | نعم | لا | لا | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## الترخيص

[MIT](../LICENSE)

</div>

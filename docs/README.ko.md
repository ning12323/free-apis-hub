# Free APIs Hub

**언어**: [English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

구조화된 메타데이터와 가용성 정보를 제공하는 무료 공개 API 큐레이션 색인입니다.

[![API Count](https://img.shields.io/badge/APIs-23-blue)](#api-카탈로그)
[![Verified](https://img.shields.io/badge/Verified-23-green)](#필드-설명)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](../LICENSE)

> 면책 조항: 이 저장소는 학습 및 참고용입니다. 사용 전 각 API의 이용 약관을 확인하고 규정 준수 및 가용성을 직접 평가하세요.

## 특징

- CI 검증 및 자동 내보내기를 지원하는 JSON 데이터
- 영어·중국어 API 이름 및 설명
- 인증, 요금, HTTPS, CORS, 중국 본토 접근 가능 여부
- Pull Request를 통한 커뮤니티 기여

## 빠른 시작

```bash
npm install
npm run validate   # 모든 API 항목 검증
npm run export     # README 재생성
npm run health-check
```

## 기여

Pull Request와 Issue를 환영합니다. 먼저 [CONTRIBUTING.md](../CONTRIBUTING.md)를 읽어 주세요.

각 API는 `apis/<category>/<id>.json`에 있으며 [schema/api.schema.json](../schema/api.schema.json)으로 검증됩니다.

## 필드 설명

| 필드 | 설명 |
| --- | --- |
| `auth` | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | `free` / `freemium` / `trial` |
| `verified` | 메인테이너가 문서와 가용성을 수동 확인했는지 |
| `china_accessible` | 중국 본토에서 일반적으로 접근 가능한지(참고) |
| `status` | `active` / `deprecated` / `dead` |

## 통계

- 총 항목: **23**
- 검증됨: **23**
- 인증 불필요: **13**
- 마지막 생성: **2026-06-19**

## API 카탈로그

<!-- AUTO-GENERATED:START -->
## AI 및 머신러닝

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Groq Cloud](https://console.groq.com/docs) | API Key | 부분 유료 | 예 | 예 | 아니오 | Fast LLM inference API with a generous free tier for developers. | [Docs](https://console.groq.com/docs) |
| [OpenRouter](https://openrouter.ai/docs) | API Key | 부분 유료 | 예 | 예 | 아니오 | Unified API gateway for multiple LLM providers with a free credits tier. | [Docs](https://openrouter.ai/docs) |

## 개발 도구

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GitHub REST API](https://docs.github.com/en/rest) | OAuth | 무료 | 예 | 예 | 아니오 | Official GitHub REST API for repositories, issues, users and more. | [Docs](https://docs.github.com/en/rest) |
| [Postman Echo](https://postman-echo.com) | 없음 | 무료 | 예 | 예 | 예 | Echo service for testing HTTP methods, headers, and authentication. | [Docs](https://postman-echo.com) |

## 엔터테인먼트

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open Trivia DB](https://opentdb.com/api_config.php) | 없음 | 무료 | 예 | 예 | 예 | Free API to retrieve trivia questions across multiple categories. | [Docs](https://opentdb.com/api_config.php) |
| [PokéAPI](https://pokeapi.co/docs/v2) | 없음 | 무료 | 예 | 예 | 예 | Free RESTful API with comprehensive Pokémon data. | [Docs](https://pokeapi.co/docs/v2) |

## 금융

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ExchangeRate-API](https://www.exchangerate-api.com/docs) | API Key | 부분 유료 | 예 | 예 | 예 | Currency conversion API with a free tier after registration. | [Docs](https://www.exchangerate-api.com/docs) |
| [Frankfurter](https://www.frankfurter.app/docs) | 없음 | 무료 | 예 | 예 | 예 | Free open-source currency data API with no usage limits or API keys. | [Docs](https://www.frankfurter.app/docs) |

## 지오코딩 및 지도

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [REST Countries](https://restcountries.com) | 없음 | 무료 | 예 | 예 | 예 | Get information about countries via a free RESTful API. | [Docs](https://restcountries.com) |

## 이미지

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/documentation/) | 없음 | 무료 | 예 | 예 | 예 | Random dog images and breed information without authentication. | [Docs](https://dog.ceo/dog-api/documentation/) |
| [Lorem Picsum](https://picsum.photos) | 없음 | 무료 | 예 | 예 | 예 | Placeholder image service with customizable size, blur and grayscale. | [Docs](https://picsum.photos) |
| [Unsplash API](https://unsplash.com/developers) | API Key | 부분 유료 | 예 | 예 | 아니오 | Access high-quality photos from Unsplash with a free developer tier. | [Docs](https://unsplash.com/developers) |

## 뉴스

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNews](https://gnews.io/docs/v4) | API Key | 부분 유료 | 예 | 아니오 | 아니오 | Search news articles from worldwide sources with a free API tier. | [Docs](https://gnews.io/docs/v4) |
| [NewsData.io](https://newsdata.io/documentation) | API Key | 부분 유료 | 예 | 아니오 | 아니오 | Live news data API covering global sources with a free developer plan. | [Docs](https://newsdata.io/documentation) |
| [Spaceflight News API](https://spaceflightnewsapi.net) | 없음 | 무료 | 예 | 예 | 예 | Spaceflight-related news articles aggregated from multiple sources. | [Docs](https://spaceflightnewsapi.net) |

## 번역

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [DeepL API Free](https://www.deepl.com/pro-api) | API Key | 부분 유료 | 예 | 아니오 | 아니오 | High-quality neural translation with a free API plan for developers. | [Docs](https://www.deepl.com/pro-api) |
| [LibreTranslate](https://docs.libretranslate.com) | API Key | 부분 유료 | 예 | 예 | 아니오 | Free and open-source machine translation API with self-hosting option. | [Docs](https://docs.libretranslate.com) |
| [MyMemory Translation](https://mymemory.translated.net/doc/spec.php) | 없음 | 무료 | 예 | 예 | 예 | Free translation API powered by human and machine translation memories. | [Docs](https://mymemory.translated.net/doc/spec.php) |

## 유틸리티

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | 없음 | 무료 | 예 | 예 | 예 | Fake online REST API for testing and prototyping front-end apps. | [Docs](https://jsonplaceholder.typicode.com) |
| [Random User Generator](https://randomuser.me/documentation) | 없음 | 무료 | 예 | 예 | 예 | Generate random user profiles for placeholders and testing. | [Docs](https://randomuser.me/documentation) |

## 날씨

| 이름 | 인증 | 요금 | HTTPS | CORS | CN | 설명 | Docs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com/en/docs) | 없음 | 무료 | 예 | 예 | 예 | Free weather forecast API for non-commercial use without API key. | [Docs](https://open-meteo.com/en/docs) |
| [OpenWeatherMap](https://openweathermap.org/api) | API Key | 부분 유료 | 예 | 예 | 아니오 | Global weather data with a free tier requiring registration and API key. | [Docs](https://openweathermap.org/api) |
| [wttr.in](https://github.com/chubin/wttr.in) | 없음 | 무료 | 예 | 아니오 | 아니오 | Console-oriented weather service returning human-readable or JSON forecasts. | [Docs](https://github.com/chubin/wttr.in) |
<!-- AUTO-GENERATED:END -->

## 라이선스

[MIT](../LICENSE)

# Contributing to Free APIs Hub

感谢你愿意贡献！本仓库通过结构化 JSON 维护 API 条目，所有 Pull Request 都会自动校验。

## 收录标准

API 需满足以下条件：

1. 有公开、可访问的文档页面
2. 提供免费层或完全免费
3. 用途合法，不接受明显侵权或违法服务
4. 不接受无文档、纯邀请制的私有 API

## 添加新 API

1. Fork 本仓库并创建分支
2. 在 `apis/<category>/` 下新增 `<id>.json`
3. 文件名必须与 JSON 中的 `id` 字段一致
4. `category` 必须与所在文件夹名称一致
5. 运行校验：

```bash
npm install
npm run validate
npm run export
```

6. 提交 PR，说明 API 用途与你核实过的信息来源

## 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 小写 slug，如 `open-meteo` |
| `name` | 是 | 英文名称 |
| `name_zh` | 是 | 中文名称 |
| `category` | 是 | 见 `schema/categories.json` |
| `description` | 是 | 英文简介（至少 10 字符） |
| `description_zh` | 是 | 中文简介 |
| `base_url` | 是 | API 根地址 |
| `auth` | 是 | `none` / `apiKey` / `oauth` / `other` |
| `pricing` | 是 | `free` / `freemium` / `trial` |
| `https` | 是 | 是否支持 HTTPS |
| `docs_url` | 是 | 官方文档链接 |
| `status` | 是 | `active` / `deprecated` / `dead` |
| `verified` | 是 | 你是否人工核实过（社区 PR 可填 `false`） |
| `tags` | 否 | 标签数组 |
| `rate_limit` | 否 | 免费层限额描述 |
| `cors` | 否 | 是否支持浏览器 CORS |
| `china_accessible` | 否 | 大陆网络是否通常可访问 |
| `last_checked` | 否 | 最后核实日期（YYYY-MM-DD） |
| `source` | 否 | `manual` 或 `community` |

## 示例

```json
{
  "id": "open-meteo",
  "name": "Open-Meteo",
  "name_zh": "Open-Meteo 天气",
  "category": "weather",
  "tags": ["forecast", "no-auth"],
  "description": "Free weather forecast API for non-commercial use without API key.",
  "description_zh": "无需 API Key 的免费天气预报服务。",
  "base_url": "https://api.open-meteo.com",
  "auth": "none",
  "pricing": "free",
  "rate_limit": "10,000 requests/day",
  "https": true,
  "cors": true,
  "china_accessible": true,
  "docs_url": "https://open-meteo.com/en/docs",
  "status": "active",
  "verified": false,
  "last_checked": "2026-06-19",
  "source": "community"
}
```

## 更新或标记失效

- 信息变更：直接修改对应 JSON 并更新 `last_checked`
- API 已停止服务：将 `status` 改为 `dead` 并在 PR 中附上依据
- 仅文档链接变化：更新 `docs_url` 与 `base_url`

## 行为准则

请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)，保持友好、专业的交流。

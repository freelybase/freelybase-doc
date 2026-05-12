# 错误码

## HTTP 状态码

| 状态码 | 说明 |
|--------|------|
| `400` | 请求参数错误，`detail` 字段包含具体原因 |
| `401` | 未登录或 Token 无效 |
| `403` | Token 与 app_id 不匹配，或无权限 |
| `404` | 资源不存在（表、行、应用） |
| `429` | 发送过于频繁，需等待后重试 |

## 套餐限制错误

触发套餐限制时，`detail` 为对象：

```json
{
  "code": "TABLE_LIMIT_EXCEEDED",
  "message": "表数量已达套餐上限",
  "current": 20,
  "limit": 20,
  "suggestion": "请升级套餐"
}
```

| code | 说明 |
|------|------|
| `TABLE_LIMIT_EXCEEDED` | 表数量超限 |
| `COLUMN_LIMIT_EXCEEDED` | 列数超限 |
| `ROW_LIMIT_EXCEEDED` | 行数超限 |
| `STORAGE_LIMIT_EXCEEDED` | 存储超限 |

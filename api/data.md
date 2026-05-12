# 数据操作

所有数据接口均需携带 `Authorization: Bearer <access_token>`。

## 新增数据

```http
POST /public/apps/{app_id}/classes/{table_name}
Content-Type: application/json

{
  "data": {
    "title": "Hello World",
    "count": 1,
    "active": true,
    "tags": ["vue", "ts"]
  }
}
```

**响应（HTTP 201）**
```json
{
  "object_id": "a1b2c3d4e5",
  "created_at": "2026-04-08T10:00:00",
  "updated_at": "2026-04-08T10:00:00",
  "data": { "title": "Hello World", "count": 1 }
}
```

## 获取单条数据

```http
GET /public/apps/{app_id}/classes/{table_name}/{object_id}
```

**可选参数**

| 参数 | 说明 |
|------|------|
| `include` | 内联展开 Pointer/Relation 字段，逗号分隔 |
| `keys` | 仅返回指定字段，逗号分隔 |

## 查询数据

```http
POST /public/apps/{app_id}/classes/{table_name}/query
Content-Type: application/json

{
  "where": [
    { "field": "active", "op": "eq", "value": true },
    { "field": "count", "op": "gt", "value": 0 }
  ],
  "or_": [
    { "field": "featured", "op": "eq", "value": true }
  ],
  "order_by": "-created_at",
  "skip": 0,
  "limit": 20,
  "keys": ["title", "count"],
  "include": ["author"],
  "count": false
}
```

### 查询操作符

| op | 说明 |
|----|------|
| `eq` | 等于 |
| `ne` | 不等于 |
| `gt` | 大于 |
| `gte` | 大于等于 |
| `lt` | 小于 |
| `lte` | 小于等于 |
| `contains` | 包含字符串（模糊） |
| `startswith` | 前缀匹配 |
| `endswith` | 后缀匹配 |
| `in` | 值在列表中 |
| `nin` | 值不在列表中 |
| `exists` | 字段存在且非空 |
| `nexists` | 字段不存在或为空 |

::: tip
`where` 中多个条件为 AND 关系，`or_` 中多个条件为 OR 关系，两者可同时使用。
:::

`order_by` 字段名前加 `-` 表示降序，如 `"-created_at"`。

### 仅统计数量

设置 `"count": true` 时，只返回数量，不返回数据：

```json
{ "count": true, "where": [...] }
```

**响应**
```json
{ "results": [], "count": 42 }
```

## 更新数据（合并更新）

只传需要修改的字段，不影响其他字段。

```http
PUT /public/apps/{app_id}/classes/{table_name}/{object_id}
Content-Type: application/json

{ "data": { "count": 2, "active": false } }
```

## 删除数据

```http
DELETE /public/apps/{app_id}/classes/{table_name}/{object_id}
```

**响应**
```json
{ "detail": "deleted", "object_id": "a1b2c3d4e5" }
```

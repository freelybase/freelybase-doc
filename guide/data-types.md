# 数据类型

## 基本类型

| 类型 | 说明 | 示例 |
|------|------|------|
| `String` | 字符串 | `"hello"` |
| `Number` | 整数或浮点数 | `42`, `3.14` |
| `Boolean` | 布尔值 | `true`, `false` |
| `Date` | ISO 8601 日期时间 | `"2026-04-08T10:00:00Z"` |
| `Array` | JSON 数组 | `["a", "b", "c"]` |
| `Object` | JSON 对象 | `{"key": "value"}` |
| `File` | 文件路径（上传后返回） | `"/uploads/data-files/abc.jpg"` |

## 特殊类型

| 类型 | 说明 |
|------|------|
| `Pointer` | 指向另一张表某行的 `object_id`，支持 `include` 内联展开 |
| `Relation` | 多对多关系，存储为 `object_id` 数组，支持 `include` 展开 |

## Android SDK 类型映射

| 后端类型 | Kotlin 类型 |
|----------|-------------|
| `String` | `String` |
| `Number` | `Int` / `Double` |
| `Boolean` | `Boolean` |
| `Date` | `String`（ISO 格式）|
| `Array` | `MutableList<T>` |
| `Object` | data class |
| `File` | `FBFile?` |
| `Pointer` | `@Pointer var field: T?` |
| `Relation` | `@Relation var field: MutableList<T>` |

# 其他接口

## 获取服务器时间

```http
GET /public/server-time
```

**响应**
```json
{ "server_time": "2026-04-08T10:00:00.000Z" }
```

**Android SDK**
```kotlin
val time = FreelyBase.getServerTime()
println(time)  // 2026-04-08T10:00:00.000Z
```

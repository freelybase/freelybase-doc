# 快速开始

## 1. 创建应用

登录 [控制台](https://www.freelybase.com)，创建一个新应用，记录 `app_id`。

## 2. 注册用户

```http
POST /public/apps/{app_id}/auth/password/send-code
Content-Type: application/json

{ "email": "user@example.com" }
```

收到验证码后注册：

```http
POST /public/apps/{app_id}/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "your_password",
  "email_code": "123456"
}
```

响应中的 `access_token` 即为后续请求的鉴权 Token。

## 3. 写入数据

```http
POST /public/apps/{app_id}/classes/Post
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "data": {
    "title": "Hello FreelyBase",
    "count": 1,
    "active": true
  }
}
```

## 4. 查询数据

```http
POST /public/apps/{app_id}/classes/Post/query
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "where": [{ "field": "active", "op": "eq", "value": true }],
  "order_by": "-created_at",
  "limit": 20
}
```

## Android SDK 快速接入

```kotlin
// Application.onCreate()
FreelyBase.initialize(
    context = this,
    appId = "your_app_id",
    baseUrl = "https://www.freelybase.com/api"
)

// 登录
val user = FBUser.login("user@example.com", "password")

// 查询
val posts = FBQuery<Post>()
    .equalTo("active", true)
    .orderByDesc("createdAt")
    .find()
```

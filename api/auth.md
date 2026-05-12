# 用户系统

每个应用创建时自动生成 `_User` 表，包含 `username`、`password`、`email`、`mobile` 四个默认字段。

## 发送邮箱验证码

```http
POST /public/apps/{app_id}/auth/password/send-code
Content-Type: application/json

{ "email": "user@example.com" }
```

**响应**
```json
{ "detail": "验证码已发送", "expires_in": 600, "remaining_quota": 29 }
```

## 邮箱注册

```http
POST /public/apps/{app_id}/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "your_password",
  "email_code": "123456",
  "username": "可选"
}
```

**响应**
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer",
  "user": {
    "object_id": "a1b2c3d4e5",
    "username": "user_abc123",
    "email": "user@example.com"
  }
}
```

## 发送短信验证码

```http
POST /public/apps/{app_id}/auth/sms/send-code
Content-Type: application/json

{ "phone": "13800138000" }
```

## 手机号注册

```http
POST /public/apps/{app_id}/auth/sms/register
Content-Type: application/json

{
  "phone": "13800138000",
  "password": "your_password",
  "sms_code": "123456",
  "username": "可选"
}
```

## 账号密码登录

支持用户名或邮箱作为账号。

```http
POST /public/apps/{app_id}/auth/login
Content-Type: application/json

{
  "account": "user@example.com",
  "password": "your_password"
}
```

## 邮箱验证码登录

```http
POST /public/apps/{app_id}/auth/login/email-code
Content-Type: application/json

{ "email": "user@example.com", "email_code": "123456" }
```

## 手机号验证码登录

```http
POST /public/apps/{app_id}/auth/sms/login
Content-Type: application/json

{ "phone": "13800138000", "sms_code": "123456" }
```

## 获取当前用户

```http
GET /public/apps/{app_id}/auth/me
Authorization: Bearer <access_token>
```

## 修改用户信息

```http
PUT /public/apps/{app_id}/auth/me
Authorization: Bearer <access_token>
Content-Type: application/json

{ "username": "new_name", "email": "new@example.com" }
```

## 修改密码

```http
PUT /public/apps/{app_id}/auth/password
Authorization: Bearer <access_token>
Content-Type: application/json

{ "current_password": "old", "new_password": "new" }
```

## 重置密码

```http
POST /public/apps/{app_id}/auth/password/reset
Content-Type: application/json

{ "email": "user@example.com", "email_code": "123456", "new_password": "new" }
```

## 登出

Token 为无状态 JWT，客户端删除本地 Token 即视为登出。

# 邮件 / 短信服务

## 邮件验证码

每个应用创建时赠送 **30 条**邮件配额，可在控制台「邮件服务」页面购买（¥60 / 1000条）。

### 发送验证码

```http
POST /apps/{app_id}/email-codes/send
Content-Type: application/json

{ "email": "user@example.com" }
```

### 验证验证码

```http
POST /apps/{app_id}/email-codes/verify
Content-Type: application/json

{
  "email": "user@example.com",
  "email_code": "123456",
  "consume": true
}
```

`consume: true` 验证后消耗该验证码。

### 查询剩余配额

```http
GET /apps/{app_id}/email-codes/quota
Authorization: Bearer <console_token>
```

**响应**
```json
{ "app_id": "xxx", "remaining_quota": 29 }
```

---

## 短信验证码

每个应用创建时赠送 **30 条**短信配额，可在控制台「短信服务」页面购买（¥60 / 1000条）。

### 发送验证码

```http
POST /apps/{app_id}/sms-codes/send
Content-Type: application/json

{ "phone": "13800138000" }
```

### 验证验证码

```http
POST /apps/{app_id}/sms-codes/verify
Content-Type: application/json

{
  "phone": "13800138000",
  "sms_code": "123456",
  "consume": true
}
```

### 查询剩余配额

```http
GET /apps/{app_id}/sms-codes/quota
Authorization: Bearer <console_token>
```

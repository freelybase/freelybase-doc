# 用户系统

## 发送验证码

```python
# 邮箱验证码
fb.send_email_code("user@example.com")

# 短信验证码
fb.send_sms_code("13800138000")
```

## 注册

```python
# 邮箱注册
result = fb.register(
    email="user@example.com",
    password="password123",
    email_code="123456",
    username="可选"
)

# 手机号注册
result = fb.register_by_sms(
    phone="13800138000",
    password="password123",
    sms_code="123456"
)

# result 结构
# {
#   "access_token": "eyJ...",
#   "user": { "object_id": "...", "username": "...", "email": "..." }
# }
```

## 登录

```python
# 账号密码登录
result = fb.login("user@example.com", "password123")
fb.set_token(result["access_token"])

# 邮箱验证码登录
result = fb.login_with_email_code("user@example.com", "123456")

# 手机号验证码登录
result = fb.login_with_sms_code("13800138000", "123456")
```

## 获取当前用户

```python
user = fb.get_current_user()
print(user["username"])
```

## 修改用户信息

```python
fb.update_profile(username="new_name", email="new@example.com")
```

## 修改密码

```python
fb.change_password("old_password", "new_password")
```

## 重置密码

```python
fb.reset_password(
    email="user@example.com",
    email_code="123456",
    new_password="new_password"
)
```

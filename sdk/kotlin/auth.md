# 用户与认证

## 注册

### 1. 手机号注册

```kotlin
// 先发送短信验证码
FBUser.sendSmsCode("13800138000")
    .onSuccess { message ->
        Log.d("Auth", message)  // "验证码已发送"
    }

// 用户输入验证码后注册
val user = FBUser().apply {
    mobile = "13800138000"
    password = "123456"
    username = "张三"  // 可选
}

user.signUpBySms("123456")
    .onSuccess { registeredUser ->
        Log.d("Auth", "注册成功，用户名: ${registeredUser.username}")
    }
    .onFailure { error ->
        Log.e("Auth", "注册失败: ${error.detail}")
    }
```

### 2. 邮箱注册

```kotlin
// 先发送邮箱验证码
FBUser.sendEmailCode("user@example.com")
    .onSuccess { message ->
        Log.d("Auth", message)
    }

// 用户输入验证码后注册
val user = FBUser().apply {
    email = "user@example.com"
    password = "123456"
    username = "张三"  // 可选
}

user.signUpByEmail("123456")
    .onSuccess { registeredUser ->
        Log.d("Auth", "注册成功")
    }
```

### 3. 用户名密码注册

```kotlin
val user = FBUser().apply {
    username = "zhangsan"
    password = "123456"
}

user.signUpByUsername()
    .onSuccess { registeredUser ->
        Log.d("Auth", "注册成功")
    }
```

## 登录

### 1. 手机号 + 验证码登录

```kotlin
// 先发送短信验证码
FBUser.sendSmsCode("13800138000")
    .onSuccess { message ->
        Log.d("Auth", message)
    }

// 用户输入验证码后登录
FBUser.loginWithSmsCodeAs<AppUser>("13800138000", "123456")
    .onSuccess { user ->
        Log.d("Auth", "登录成功，用户名: ${user.username}")
    }
```

### 2. 手机号 + 密码登录

```kotlin
FBUser.loginAs<AppUser>("13800138000", "123456")
    .onSuccess { user ->
        Log.d("Auth", "登录成功")
    }
```

### 3. 邮箱 + 验证码登录

```kotlin
// 先发送邮箱验证码
FBUser.sendEmailCode("user@example.com")
    .onSuccess { message ->
        Log.d("Auth", message)
    }

// 用户输入验证码后登录
FBUser.loginWithEmailCodeAs<AppUser>("user@example.com", "123456")
    .onSuccess { user ->
        Log.d("Auth", "登录成功")
    }
```

### 4. 邮箱 + 密码登录

```kotlin
FBUser.loginAs<AppUser>("user@example.com", "123456")
    .onSuccess { user ->
        Log.d("Auth", "登录成功")
    }
```

### 5. 用户名 + 密码登录

```kotlin
FBUser.loginAs<AppUser>("zhangsan", "123456")
    .onSuccess { user ->
        Log.d("Auth", "登录成功，邮箱: ${user.email}")
    }
```

## 找回密码

### 1. 手机号 + 验证码重置密码

```kotlin
// 先发送短信验证码
FBUser.sendSmsCode("13800138000")
    .onSuccess { message ->
        Log.d("Auth", message)
    }

// 用户输入验证码后重置密码
val user = FBUser().apply {
    mobile = "13800138000"
}

user.resetPasswordBySms("123456", "new_password")
    .onSuccess {
        Log.d("Auth", "密码重置成功")
    }
```

### 2. 邮箱 + 验证码重置密码

```kotlin
// 先发送邮箱验证码
FBUser.sendEmailCode("user@example.com")
    .onSuccess { message ->
        Log.d("Auth", message)
    }

// 用户输入验证码后重置密码
val user = FBUser().apply {
    email = "user@example.com"
}

user.resetPassword("123456", "new_password")
    .onSuccess {
        Log.d("Auth", "密码重置成功")
    }
```

## 验证码服务

### 1. 发送短信验证码

```kotlin
FBUser.sendSmsCode("13800138000")
    .onSuccess { message ->
        Log.d("Auth", message)  // "验证码已发送"
    }
    .onFailure { error ->
        Log.e("Auth", "发送失败: ${error.detail}")
    }
```

### 2. 验证短信验证码

```kotlin
FBUser.verifySmsCode("13800138000", "123456")
    .onSuccess { isValid ->
        if (isValid) {
            Log.d("Auth", "验证码正确")
        } else {
            Log.d("Auth", "验证码错误")
        }
    }
```

### 3. 发送邮件验证码

```kotlin
FBUser.sendEmailCode("user@example.com")
    .onSuccess { message ->
        Log.d("Auth", message)
    }
```

### 4. 验证邮件验证码

```kotlin
FBUser.verifyEmailCode("user@example.com", "123456")
    .onSuccess { isValid ->
        if (isValid) {
            Log.d("Auth", "验证码正确")
        } else {
            Log.d("Auth", "验证码错误")
        }
    }
```

## 自定义用户类

```kotlin
class AppUser : FBUser() {
    var nickname: String = ""
    var avatar: FBFile? = null
    var age: Int = 0
    var gender: String = ""
}

// 使用自定义用户类登录
FBUser.loginAs<AppUser>("zhangsan", "123456")
    .onSuccess { user ->
        Log.d("Auth", "昵称: ${user.nickname}")
        Log.d("Auth", "头像: ${user.avatar?.url}")
    }
```

## 用户信息管理

### 1. 获取本地用户信息

```kotlin
// 从本地缓存恢复用户信息（不发起网络请求）
val user = FBUser.restoreCurrentUserAs<AppUser>()
if (user != null) {
    Log.d("Auth", "用户名: ${user.username}")
} else {
    Log.d("Auth", "未登录")
}
```

### 2. 获取远程用户信息

```kotlin
// 从服务器获取最新用户信息
FBUser.currentUserAs<AppUser>()
    .onSuccess { user ->
        Log.d("Auth", "用户名: ${user.username}")
        Log.d("Auth", "邮箱: ${user.email}")
        Log.d("Auth", "昵称: ${user.nickname}")
    }
```

### 3. 更新用户信息

```kotlin
FBUser.currentUserAs<AppUser>()
    .onSuccess { user ->
        // 修改用户信息
        user.nickname = "新昵称"
        user.age = 25
        
        // 更新到服务器
        user.updateProfile()
            .onSuccess {
                Log.d("Auth", "更新成功")
            }
    }
```

修改密码：

```kotlin
FBUser.currentUserAs<AppUser>()
    .onSuccess { user ->
        user.changePassword("old_password", "new_password")
            .onSuccess {
                Log.d("Auth", "密码修改成功")
            }
    }
```

## 第三方登录

### 1. 第三方平台一键注册/登录

```kotlin
// 微博登录
FBUser.loginWithAuthDataAs<AppUser>(
    snsType = "weibo",
    accessToken = "weibo_access_token",
    expiresIn = "86400",
    userId = "weibo_uid"
).onSuccess { user ->
    Log.d("Auth", "微博登录成功")
}

// QQ 登录
FBUser.loginWithAuthDataAs<AppUser>(
    snsType = "qq",
    accessToken = "qq_access_token",
    expiresIn = "7776000",
    userId = "qq_openid"
).onSuccess { user ->
    Log.d("Auth", "QQ 登录成功")
}

// 微信登录
FBUser.loginWithAuthDataAs<AppUser>(
    snsType = "weixin",
    accessToken = "weixin_access_token",
    expiresIn = "7200",
    userId = "weixin_openid"
).onSuccess { user ->
    Log.d("Auth", "微信登录成功")
}
```

### 2. 关联第三方平台

```kotlin
// 将微博账号关联到当前用户
FBUser.associateWithAuthData(
    snsType = "weibo",
    accessToken = "weibo_access_token",
    expiresIn = "86400",
    userId = "weibo_uid"
).onSuccess {
    Log.d("Auth", "关联成功")
}
```

### 3. 解除关联

```kotlin
FBUser.dissociateAuthData("weibo")
    .onSuccess {
        Log.d("Auth", "解除关联成功")
    }
```

## 退出登录

```kotlin
FBUser.logout()
Log.d("Auth", "已退出登录")
```

---
title: 用户系统
---

# 用户系统

## 注册

### 用户名密码注册

```java
FBUser user = new FBUser();
user.username = "zhangsan";
user.password = "123456";

user.signUpByUsername(new FBCallback<FBUser>() {
    @Override
    public void onSuccess(FBUser registeredUser) {
        Log.d("Auth", "注册成功，ID: " + registeredUser.objectId);
    }
    @Override
    public void onFailure(FreelyBaseException e) {
        Log.e("Auth", "注册失败: " + e.getDetail());
    }
});
```

### 邮箱注册

```java
// 先发送邮箱验证码
FBUser.sendEmailCode("user@example.com", new FBCallback<String>() {
    @Override
    public void onSuccess(String message) { Log.d("Auth", message); }
    @Override
    public void onFailure(FreelyBaseException e) { }
});

// 用户输入验证码后注册
FBUser user = new FBUser();
user.email = "user@example.com";
user.password = "123456";
user.signUpByEmail("123456", callback);
```

### 手机号注册

```java
FBUser.sendSmsCode("13800138000", sendCallback);

FBUser user = new FBUser();
user.mobile = "13800138000";
user.password = "123456";
user.signUpBySms("123456", callback);
```

## 自定义用户类

```java
public class AppUser extends FBUser {
    public String nickname = "";
    public FBFile avatar = null;
    public int age = 0;
}

AppUser user = new AppUser();
user.username = "zhangsan";
user.password = "123456";
user.nickname = "张三";
user.signUpByUsername(callback);
```

## 登录

```java
// 用户名 / 邮箱 / 手机号 + 密码
FBUser.loginAs(AppUser.class, "zhangsan", "123456", new FBCallback<AppUser>() {
    @Override
    public void onSuccess(AppUser user) {
        Log.d("Auth", "昵称: " + user.nickname);
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});

// 邮箱 + 验证码
FBUser.sendEmailCode("user@example.com", sendCallback);
FBUser.loginWithEmailCodeAs(AppUser.class, "user@example.com", "123456", callback);

// 手机号 + 验证码
FBUser.sendSmsCode("13800138000", sendCallback);
FBUser.loginWithSmsCodeAs(AppUser.class, "13800138000", "123456", callback);
```

## 获取当前用户

```java
// 从本地缓存恢复（同步，不发起网络请求）
AppUser user = FBUser.restoreCurrentUserAs(AppUser.class);
if (user != null) {
    Log.d("Auth", "用户名: " + user.username);
} else {
    Log.d("Auth", "未登录");
}

// 从服务器获取最新信息
FBUser.currentUserAs(AppUser.class, new FBCallback<AppUser>() {
    @Override
    public void onSuccess(AppUser user) {
        Log.d("Auth", "昵称: " + user.nickname);
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 更新用户信息

```java
FBUser.currentUserAs(AppUser.class, new FBCallback<AppUser>() {
    @Override
    public void onSuccess(AppUser user) {
        user.nickname = "新昵称";
        user.age = 25;
        user.updateProfile(updateCallback);
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 修改密码

```java
user.changePassword("old_password", "new_password", callback);
```

## 找回密码

```java
// 邮箱验证码重置
FBUser.sendEmailCode("user@example.com", sendCallback);
FBUser user = new FBUser();
user.email = "user@example.com";
user.resetPassword("123456", "new_password", callback);

// 短信验证码重置
FBUser.sendSmsCode("13800138000", sendCallback);
FBUser user = new FBUser();
user.mobile = "13800138000";
user.resetPasswordBySms("123456", "new_password", callback);
```

## 验证码服务

```java
FBUser.verifySmsCode("13800138000", "123456", new FBCallback<Boolean>() {
    @Override
    public void onSuccess(Boolean isValid) {
        Log.d("Auth", isValid ? "验证码正确" : "验证码错误");
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});

FBUser.verifyEmailCode("user@example.com", "123456", callback);
```

## 第三方登录

```java
// 微博 / QQ / 微信 一键注册或登录
FBUser.loginWithAuthDataAs(AppUser.class, "weibo", "access_token", "86400", "user_id",
    new FBCallback<AppUser>() {
        @Override
        public void onSuccess(AppUser user) { Log.d("Auth", "微博登录成功"); }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });

// 关联第三方账号
FBUser.associateWithAuthData("weibo", "access_token", "86400", "user_id", callback);

// 解除关联
FBUser.dissociateAuthData("weibo", callback);
```

## 退出登录

```java
FBUser.logout();
```

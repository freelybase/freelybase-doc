---
title: 用户系统
---

# 用户系统

## 注册

### 用户名密码注册

```typescript
import { FBUser } from 'freelybase';

const user = new FBUser();
user.username = 'zhangsan';
user.password = '123456';
await user.signUpByUsername();
console.log(user.objectId);
```

### 邮箱注册

```typescript
await FBUser.sendEmailCode('user@example.com');

const user = new FBUser();
user.email = 'user@example.com';
user.password = '123456';
await user.signUpByEmail('123456');
```

### 手机号注册

```typescript
await FBUser.sendSmsCode('13800138000');

const user = new FBUser();
user.mobile = '13800138000';
user.password = '123456';
await user.signUpBySms('123456');
```

## 自定义用户类

```typescript
class AppUser extends FBUser {
  static tableName = '_User';
  nickname: string = '';
  age: number = 0;
}

const user = new AppUser();
user.username = 'zhangsan';
user.password = '123456';
user.nickname = '张三';
await user.signUpByUsername();
```

## 登录

```typescript
// 用户名 / 邮箱 / 手机号 + 密码
const user = await FBUser.login('zhangsan', '123456');

// 邮箱 + 验证码
await FBUser.sendEmailCode('user@example.com');
const user = await FBUser.loginWithEmailCode('user@example.com', '123456');

// 手机号 + 验证码
await FBUser.sendSmsCode('13800138000');
const user = await FBUser.loginWithSmsCode('13800138000', '123456');

// 使用自定义用户类
const user = await FBUser.login('zhangsan', '123456', AppUser);
console.log(user.nickname);
```

## 获取当前用户

```typescript
const user = await FBUser.currentUser();
console.log(user.username);

// 自定义用户类
const user = await FBUser.currentUser(AppUser);
console.log(user.nickname);
```

## 更新用户信息

```typescript
const user = await FBUser.currentUser(AppUser);
user.nickname = '新昵称';
user.age = 25;
await user.updateProfile();
```

## 修改密码

```typescript
const user = await FBUser.currentUser();
await user.changePassword('old_password', 'new_password');
```

## 找回密码

```typescript
// 邮箱验证码重置
await FBUser.sendEmailCode('user@example.com');
const user = new FBUser();
user.email = 'user@example.com';
await user.resetPassword('123456', 'new_password');

// 短信验证码重置
await FBUser.sendSmsCode('13800138000');
const user = new FBUser();
user.mobile = '13800138000';
await user.resetPasswordBySms('123456', 'new_password');
```

## 验证码服务

```typescript
// 发送短信验证码
await FBUser.sendSmsCode('13800138000');

// 验证短信验证码
const isValid = await FBUser.verifySmsCode('13800138000', '123456');
console.log(isValid); // true / false

// 发送邮箱验证码
await FBUser.sendEmailCode('user@example.com');

// 验证邮箱验证码
const isValid = await FBUser.verifyEmailCode('user@example.com', '123456');
```

## 第三方登录

```typescript
// 微博 / QQ / 微信 一键注册或登录
const user = await FBUser.loginWithAuthData('weibo', 'access_token', '86400', 'user_id');

// 关联第三方账号
await FBUser.associateWithAuthData('weibo', 'access_token', '86400', 'user_id');

// 解除关联
await FBUser.dissociateAuthData('weibo');
```

## 退出登录

```typescript
FBUser.logout();
```

## 检查登录状态

```typescript
import { FreelyBase } from 'freelybase';

const fb = FreelyBase.getInstance();
if (fb.isLoggedIn()) {
  console.log('已登录');
}
```

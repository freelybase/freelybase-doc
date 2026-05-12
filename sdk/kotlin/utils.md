# 工具方法

## 获取服务器时间

获取服务器当前时间，用于时间同步或时间戳校验：

```kotlin
FreelyBase.getServerTime()
    .onSuccess { serverTime ->
        Log.d("Time", "服务器时间: $serverTime")
        // serverTime 格式: "2026-04-21T10:30:00.123Z"
    }
```

使用场景：

1. 时间同步：客户端时间可能不准确，使用服务器时间作为基准
2. 时间戳校验：验证数据的创建或更新时间
3. 倒计时功能：基于服务器时间计算剩余时间

## 清除查询缓存

清除所有查询缓存：

```kotlin
FreelyBase.clearQueryCache()
Log.d("Cache", "查询缓存已清除")
```

使用场景：
- 用户退出登录时清除缓存
- 数据更新后强制刷新
- 内存优化

## 检查登录状态

检查用户是否已登录：

```kotlin
if (FreelyBase.isLoggedIn()) {
    Log.d("Auth", "用户已登录")
    // 跳转到主页
} else {
    Log.d("Auth", "用户未登录")
    // 跳转到登录页
}
```

## 获取访问令牌

获取当前用户的访问令牌：

```kotlin
val token = FreelyBase.getToken()
if (token != null) {
    Log.d("Auth", "Token: ${token.take(20)}...")
}
```

## 设置访问令牌

手动设置访问令牌（用于跨设备登录等场景）：

```kotlin
FreelyBase.setToken("your_access_token")
```

## 清除访问令牌

清除当前的访问令牌：

```kotlin
FreelyBase.clearToken()
```

## 调试模式

启用调试模式以查看详细日志：

```kotlin
class MyApp : Application() {
    override fun onCreate() {
        super.onCreate()
        
        FreelyBase.initialize(
            context = this,
            appId = "your_app_id",
            appKey = "your_app_key"
        )
        
        // 启用调试模式（仅在开发环境）
        if (BuildConfig.DEBUG) {
            FreelyBase.debug = true
        }
    }
}
```

调试模式会输出：
- 网络请求和响应
- 加密/解密过程
- Token 管理
- 错误详情

查看日志：

```bash
adb logcat | grep FreelyBase
```

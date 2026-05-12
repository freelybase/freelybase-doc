---
title: 工具方法
---

# 工具方法

## 获取服务器时间

```java
FreelyBase.getServerTime(new FBCallback<String>() {
    @Override
    public void onSuccess(String serverTime) {
        Log.d("Time", "服务器时间: " + serverTime);
        // 格式: "2026-04-21T10:30:00.123Z"
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 检查登录状态

```java
if (FreelyBase.getInstance().isLoggedIn()) {
    Log.d("Auth", "已登录");
} else {
    Log.d("Auth", "未登录");
}
```

## 清除查询缓存

```java
FreelyBase.clearQueryCache();
```

## 调试模式

启用后会在 Logcat 输出请求日志，建议仅在开发环境使用：

```java
FreelyBase.initialize(this, "your_app_key");
FreelyBase.debug = BuildConfig.DEBUG;  // 仅在 Debug 包开启
```

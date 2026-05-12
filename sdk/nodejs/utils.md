---
title: 工具方法
---

# 工具方法

## 获取服务器时间

```typescript
import { FreelyBase } from 'freelybase';

const fb = FreelyBase.getInstance();
const serverTime = await fb.serverTime();
console.log(serverTime); // "2026-04-21T10:30:00.123Z"
```

## 检查登录状态

```typescript
const fb = FreelyBase.getInstance();
if (fb.isLoggedIn()) {
  console.log('已登录');
} else {
  console.log('未登录');
}
```

## 清除查询缓存

```typescript
import { clearQueryCache } from 'freelybase';
clearQueryCache();
```

## 调试模式

启用后会在控制台输出请求日志，建议仅在开发环境使用：

```typescript
FreelyBase.initialize({ appKey: 'your_app_key', debug: true });

// 或运行时开启
FreelyBase.getInstance().debug = true;
```

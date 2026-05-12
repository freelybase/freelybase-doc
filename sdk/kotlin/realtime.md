# 数据监听

实时监听数据变化（需要开通数据监听套餐）。

## 基本用法

使用方法：

1. 创建 FBLiveQuery 对象并设置过滤条件
2. 使用 `on()` 方法监听事件（CREATED、UPDATED、DELETED）
3. 使用 `onConnected()`、`onDisconnected()`、`onError()` 监听连接状态
4. 调用 `subscribe()` 开始监听
5. 在页面销毁时调用 `unsubscribe()` 停止监听

```kotlin
// 创建实时查询并设置过滤条件
val liveQuery = FBLiveQuery<Message>()
    .whereEqualTo("roomId", "room_001")

// 监听事件
liveQuery.on(FBLiveQuery.Event.CREATED) { message ->
    runOnUiThread { /* 更新 UI */ }
}

liveQuery.on(FBLiveQuery.Event.UPDATED) { message ->
    runOnUiThread { /* 更新 UI */ }
}

liveQuery.on(FBLiveQuery.Event.DELETED) { message ->
    runOnUiThread { /* 更新 UI */ }
}

// 监听连接状态
liveQuery.onConnected { /* 连接成功 */ }
liveQuery.onDisconnected { /* 连接断开 */ }
liveQuery.onError { error -> /* 处理错误 */ }

// 开始监听
liveQuery.subscribe()

// 停止监听（在页面销毁时调用）
liveQuery.unsubscribe()
```

## 支持的事件类型

- `FBLiveQuery.Event.CREATED` - 新增数据
- `FBLiveQuery.Event.UPDATED` - 更新数据
- `FBLiveQuery.Event.DELETED` - 删除数据

## 客户端过滤

支持的过滤方法：
- `whereEqualTo(field, value)` - 字段等于指定值
- `whereNotEqualTo(field, value)` - 字段不等于指定值
- `whereGreaterThan(field, value)` - 字段大于指定值
- `whereLessThan(field, value)` - 字段小于指定值
- `whereContains(field, value)` - 字段包含指定字符串

```kotlin
val liveQuery = FBLiveQuery<Post>()
    .whereEqualTo("roomId", "room_001")  // 只接收 roomId = room_001 的事件
    .on(FBLiveQuery.Event.CREATED) { post -> ... }

liveQuery.subscribe()
```

## 生命周期管理

```kotlin
override fun onDestroy() {
    super.onDestroy()
    liveQuery.unsubscribe()  // 必须在销毁时取消订阅
}
```

## 注意事项

- 监听回调在后台线程执行，更新 UI 需要切换到主线程
- 记得在页面销毁时取消监听，避免内存泄漏
- 可以链式调用多个过滤条件
- SDK 内置自动重连，断线后 3 秒自动重试，无需手动处理

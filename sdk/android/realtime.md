---
title: 数据监听
---

# 数据监听

实时监听数据变化，需要开通数据监听套餐。

## 基本用法

```java
public class Message extends FBObject {
    public String content = "";
    public String roomId = "";
    public Message() { super("Message"); }
}

FBLiveQuery<Message> liveQuery = new FBLiveQuery<>(Message.class);
liveQuery.whereEqualTo("roomId", "room_001");

liveQuery.on(FBLiveQuery.Event.CREATED, message ->
    runOnUiThread(() -> Log.d("LQ", "新消息: " + message.content)));

liveQuery.on(FBLiveQuery.Event.UPDATED, message ->
    runOnUiThread(() -> Log.d("LQ", "消息更新: " + message.content)));

liveQuery.on(FBLiveQuery.Event.DELETED, message ->
    runOnUiThread(() -> Log.d("LQ", "消息删除: " + message.objectId)));

liveQuery.onConnected(() -> Log.d("LQ", "连接成功"));
liveQuery.onDisconnected(() -> Log.d("LQ", "连接断开"));
liveQuery.onError(e -> Log.e("LQ", "错误: " + e));

liveQuery.subscribe();
```

## 生命周期管理

在 Activity/Fragment 销毁时取消监听，避免内存泄漏：

```java
@Override
protected void onDestroy() {
    super.onDestroy();
    if (liveQuery != null) {
        liveQuery.unsubscribe();
    }
}
```

## 过滤条件

```java
FBLiveQuery<Message> liveQuery = new FBLiveQuery<>(Message.class);
liveQuery.whereEqualTo("roomId", "room_001");
liveQuery.whereGreaterThan("priority", 1);
liveQuery.whereContains("content", "关键词");
```

支持的过滤方法：

| 方法 | 说明 |
|------|------|
| `whereEqualTo(field, value)` | 字段等于指定值 |
| `whereNotEqualTo(field, value)` | 字段不等于指定值 |
| `whereGreaterThan(field, value)` | 字段大于指定值 |
| `whereLessThan(field, value)` | 字段小于指定值 |
| `whereContains(field, value)` | 字段包含指定字符串 |

## 支持的事件类型

| 事件 | 说明 |
|------|------|
| `FBLiveQuery.Event.CREATED` | 新增数据 |
| `FBLiveQuery.Event.UPDATED` | 更新数据 |
| `FBLiveQuery.Event.DELETED` | 删除数据 |

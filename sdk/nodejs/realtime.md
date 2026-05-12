---
title: 数据监听
---

# 数据监听

实时监听数据变化，需要开通数据监听套餐。`ws` 已作为依赖自动安装。

## 基本用法

```typescript
import { FBLiveQuery, FBObject } from 'freelybase';

class Message extends FBObject {
  static tableName = 'Message';
  content: string = '';
  roomId: string = '';
}

const lq = new FBLiveQuery(Message);
lq.whereEqualTo('roomId', 'room_001');

lq.on(FBLiveQuery.Event.CREATED, (obj) => console.log('新消息:', (obj as Message).content));
lq.on(FBLiveQuery.Event.UPDATED, (obj) => console.log('消息更新:', (obj as Message).content));
lq.on(FBLiveQuery.Event.DELETED, (obj) => console.log('消息删除:', (obj as Message).objectId));

lq.onConnected(() => console.log('连接成功'));
lq.onDisconnected(() => console.log('连接断开'));
lq.onError((err) => console.error('错误:', err));

lq.subscribe();    // 后台连接，非阻塞
// ...
lq.unsubscribe();  // 停止监听
```

## 过滤条件

```typescript
const lq = new FBLiveQuery(Message);
lq.whereEqualTo('roomId', 'room_001');
lq.whereGreaterThan('priority', 1);
lq.whereContains('content', '关键词');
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

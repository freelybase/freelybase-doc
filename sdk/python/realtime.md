---
title: 数据监听
---

# 数据监听

实时监听数据变化，需要开通数据监听套餐，并安装 `websocket-client`：

```bash
pip install websocket-client
```

## 基本用法

```python
from freelybase import FBLiveQuery, FBObject

class Message(FBObject):
    table_name = "Message"
    content: str = ""
    room_id: str = ""

lq = FBLiveQuery(Message)
lq.where_equal_to("room_id", "room_001")

lq.on(FBLiveQuery.Event.CREATED, lambda obj: print(f"新消息: {obj.content}"))
lq.on(FBLiveQuery.Event.UPDATED, lambda obj: print(f"消息更新: {obj.content}"))
lq.on(FBLiveQuery.Event.DELETED, lambda obj: print(f"消息删除: {obj.object_id}"))

lq.on_connected(lambda: print("连接成功"))
lq.on_disconnected(lambda: print("连接断开"))
lq.on_error(lambda e: print(f"错误: {e}"))

lq.subscribe()    # 后台线程，非阻塞
# ...
lq.unsubscribe()  # 停止监听
```

脚本场景下阻塞运行：

```python
lq.run_forever()
```

## 过滤条件

```python
lq = FBLiveQuery(Message)
lq.where_equal_to("room_id", "room_001")
lq.where_greater_than("priority", 1)
lq.where_contains("content", "关键词")
```

支持的过滤方法：

| 方法 | 说明 |
|------|------|
| `where_equal_to(field, value)` | 字段等于指定值 |
| `where_not_equal_to(field, value)` | 字段不等于指定值 |
| `where_greater_than(field, value)` | 字段大于指定值 |
| `where_less_than(field, value)` | 字段小于指定值 |
| `where_contains(field, value)` | 字段包含指定字符串 |

## 支持的事件类型

| 事件 | 说明 |
|------|------|
| `FBLiveQuery.Event.CREATED` | 新增数据 |
| `FBLiveQuery.Event.UPDATED` | 更新数据 |
| `FBLiveQuery.Event.DELETED` | 删除数据 |

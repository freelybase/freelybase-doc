# 实时监听

需要在控制台开通「数据监听」服务（¥99/月）。

## 建立连接

```
wss://www.freelybase.com/ws/apps/{app_id}/tables?token=<access_token>
```

::: warning
使用 App 用户 token（通过登录接口获取），不是控制台 token。
:::

## 推送消息格式

```json
{
  "event": "table.data.created",
  "data": {
    "app_id": "xxx",
    "table_id": 10,
    "table_name": "Post",
    "object_id": "a1b2c3d4e5",
    "data": { "title": "Hello" },
    "created_at": "2026-04-08T10:00:00"
  }
}
```

**事件类型**

| 事件 | 说明 |
|------|------|
| `table.data.created` | 新增数据 |
| `table.data.updated` | 更新数据 |
| `table.data.deleted` | 删除数据 |

## JavaScript 示例

```javascript
function connect() {
  const ws = new WebSocket(
    `wss://www.freelybase.com/ws/apps/${appId}/tables?token=${token}`
  )
  ws.onmessage = (e) => {
    const { event, data } = JSON.parse(e.data)
    if (event === 'table.data.created') {
      console.log('新增:', data)
    }
  }
  ws.onclose = () => setTimeout(connect, 3000)  // 断线重连
}
connect()
```

## Android SDK 用法

```kotlin
val liveQuery = FBLiveQuery<Post>()
    .whereEqualTo("active", true)   // 客户端过滤
    .onConnected { log("已连接") }
    .onError { e -> log("错误: ${e.message}") }
    .on(FBLiveQuery.Event.CREATED) { post ->
        runOnUiThread { updateUI(post) }
    }
    .on(FBLiveQuery.Event.UPDATED) { post ->
        runOnUiThread { updateItem(post) }
    }
    .on(FBLiveQuery.Event.DELETED) { post ->
        runOnUiThread { removeItem(post.objectId) }
    }

liveQuery.subscribe()   // 开始监听

// Activity/Fragment 销毁时
liveQuery.unsubscribe()
```

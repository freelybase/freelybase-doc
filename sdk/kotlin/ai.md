# AI 服务

## 可用 AI 能力列表

FreelyBase 提供基于大语言模型的 AI 对话能力，支持：
- 智能问答
- 内容生成
- 代码辅助
- 文本分析
- 多轮对话（自动管理对话历史）
- 流式响应（实时输出）

## 调用方式与鉴权

AI 服务需要用户登录后才能使用，SDK 会自动携带用户 token 进行鉴权。

## 获取 AI 配额

```kotlin
FBAI.getQuota()
    .onSuccess { quota ->
        Log.d("AI", "剩余 Token: ${quota.remaining}")
        Log.d("AI", "Token 单位: ${quota.tokenUnit}")
        Log.d("AI", "单位价格: ${quota.priceFenPerUnit} 分")
    }
```

## 非流式对话

简单对话：

```kotlin
FBAI.chat("如何使用 Kotlin 协程？")
    .onSuccess { response ->
        Log.d("AI", "回复: ${response.content}")
        Log.d("AI", "消耗 Token: ${response.tokensUsed}")
        Log.d("AI", "剩余 Token: ${response.remaining}")
    }
    .onFailure { error ->
        Log.e("AI", "请求失败: ${error.detail}")
    }
```

带系统提示词的对话：

```kotlin
FBAI.chat("写一个快速排序算法")
    .prompt("你是一个专业的 Kotlin 开发助手，请用 Kotlin 语言回答问题")
    .onSuccess { response ->
        Log.d("AI", response.content)
    }
```

## 流式对话

流式响应可以实时显示 AI 生成的内容，提供更好的用户体验：

```kotlin
val textView = findViewById<TextView>(R.id.tvAiResponse)
textView.text = ""

FBAI.chat("写一篇关于 Android 开发的文章")
    .prompt("你是一个技术写作专家")
    .onChunk { chunk ->
        // 每收到一个数据块就追加到 TextView
        runOnUiThread {
            textView.append(chunk)
        }
    }
    .onSuccess { response ->
        Log.d("AI", "生成完成，共消耗 ${response.tokensUsed} Token")
    }
    .onFailure { error ->
        Log.e("AI", "生成失败: ${error.detail}")
    }
```

## 多轮对话

SDK 会自动管理对话历史，实现多轮对话：

```kotlin
// 第一轮对话
FBAI.chat("我想学习 Kotlin")
    .onSuccess { response ->
        Log.d("AI", response.content)
    }

// 第二轮对话（AI 会记住上下文）
FBAI.chat("从哪里开始学习？")
    .onSuccess { response ->
        Log.d("AI", response.content)
    }

// 第三轮对话
FBAI.chat("推荐一些学习资源")
    .onSuccess { response ->
        Log.d("AI", response.content)
    }
```

清除对话历史：

```kotlin
FBAI.clearHistory()
```

查看对话历史：

```kotlin
val history = FBAI.getHistory()
history.forEach { message ->
    Log.d("AI", "${message.role}: ${message.content}")
}
```

## 停止输出

在流式响应过程中，可以随时停止 AI 输出：

```kotlin
// 开始流式对话
FBAI.chat("写一篇长文章")
    .onChunk { chunk ->
        textView.append(chunk)
    }
    .onSuccess { response ->
        Log.d("AI", "生成完成")
    }

// 用户点击停止按钮
stopButton.setOnClickListener {
    FBAI.stop()
    Log.d("AI", "已停止输出")
}
```

## 请求参数与响应格式

请求参数：
- `message`：用户消息内容（必填）
- `prompt`：系统提示词（可选）
- `onChunk`：流式响应回调（可选，设置后自动启用流式模式）

响应格式：
- `content`：AI 回复内容
- `tokensUsed`：本次消耗的 Token 数量
- `remaining`：剩余 Token 数量

## 错误码与限流说明

常见错误码：
- `401`：未登录或 token 无效
- `403`：AI Token 余额不足
- `429`：请求过于频繁，请稍后再试
- `500`：服务器内部错误
- `502`：AI 服务错误

限流说明：
- 每个用户每分钟最多调用 60 次
- 每次对话最多消耗 4000 Token
- Token 不足时需要在控制台充值

错误处理示例：

```kotlin
FBAI.chat("你好")
    .onSuccess { response ->
        Log.d("AI", response.content)
    }
    .onFailure { error ->
        when (error.statusCode) {
            401 -> {
                Toast.makeText(this, "请先登录", Toast.LENGTH_SHORT).show()
                // 跳转到登录页面
            }
            403 -> {
                Toast.makeText(this, "AI Token 余额不足，请充值", Toast.LENGTH_SHORT).show()
                // 跳转到充值页面
            }
            429 -> {
                Toast.makeText(this, "请求过于频繁，请稍后再试", Toast.LENGTH_SHORT).show()
            }
            else -> {
                Toast.makeText(this, "错误: ${error.detail}", Toast.LENGTH_SHORT).show()
            }
        }
    }
```

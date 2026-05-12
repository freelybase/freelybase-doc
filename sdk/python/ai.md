---
title: AI 服务
---

# AI 服务

FreelyBase 提供基于大语言模型的 AI 对话能力，支持多轮对话和流式响应。AI 服务需要用户登录后才能使用。

## 获取 AI 配额

```python
from freelybase import FBAI

quota = FBAI.get_quota()
print(quota.remaining)           # 剩余 Token
print(quota.token_unit)          # Token 单位
print(quota.price_fen_per_unit)  # 单位价格（分）
```

## 发送对话

```python
response = FBAI.chat("1+1等于多少？")
print(response.content)      # AI 回复内容
print(response.tokens_used)  # 本次消耗 Token
print(response.remaining)    # 剩余 Token
```

带系统提示词：

```python
response = FBAI.chat(
    "写一个快速排序",
    system_prompt="你是一个专业的 Python 开发助手，请用 Python 语言回答"
)
print(response.content)
```

## 流式响应

```python
def on_chunk(chunk: str):
    print(chunk, end="", flush=True)

response = FBAI.chat("写一篇关于 Python 的文章", on_chunk=on_chunk)
print(f"\n消耗 Token: {response.tokens_used}")
```

使用生成器版本（更 Pythonic）：

```python
for chunk in FBAI.stream_chat_iter("写一首诗"):
    print(chunk, end="", flush=True)
```

## 多轮对话

SDK 会自动管理对话历史：

```python
FBAI.chat("我想学习 Python")
FBAI.chat("从哪里开始？")       # AI 会记住上下文
FBAI.chat("推荐一些学习资源")
```

## 自定义上下文

```python
from freelybase import AiMessage

context = [
    AiMessage("system", "从现在开始，你是一名 Python 教师，名字叫张三"),
    AiMessage("user", "张老师好"),
    AiMessage("assistant", "同学你好，有什么问题吗？"),
]

response = FBAI.chat("什么是列表推导式？", history=context)
print(response.content)
```

## 清除对话历史

```python
FBAI.clear_history()
```

## 查看对话历史

```python
history = FBAI.get_history()
for msg in history:
    print(f"{msg.role}: {msg.content}")
```

## 完整示例

```python
from freelybase import FreelyBase, FBUser, FBAI

FreelyBase.initialize(app_key="your_app_key")
FBUser.login("user@example.com", "password123")

quota = FBAI.get_quota()
print(f"剩余 Token: {quota.remaining}")

while True:
    text = input("请提问：")
    if text == "quit":
        break
    response = FBAI.chat(text)
    print(f"AI: {response.content}")

FBAI.clear_history()
```

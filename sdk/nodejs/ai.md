---
title: AI 服务
---

# AI 服务

FreelyBase 提供基于大语言模型的 AI 对话能力，支持多轮对话和流式响应。AI 服务需要用户登录后才能使用。

## 获取 AI 配额

```typescript
import { FBAI } from 'freelybase';

const quota = await FBAI.getQuota();
console.log(quota.remaining);          // 剩余 Token
console.log(quota.tokenUnit);          // Token 单位
console.log(quota.priceFenPerUnit);    // 单位价格（分）
```

## 发送对话

```typescript
const response = await FBAI.chat('1+1等于多少？');
console.log(response.content);     // AI 回复内容
console.log(response.tokensUsed);  // 本次消耗 Token
console.log(response.remaining);   // 剩余 Token
```

带系统提示词：

```typescript
const response = await FBAI.chat('写一个快速排序', {
  systemPrompt: '你是一个专业的 Node.js 开发助手，请用 TypeScript 语言回答',
});
console.log(response.content);
```

## 流式响应

```typescript
const response = await FBAI.chatStream(
  '写一篇关于 Node.js 的文章',
  (chunk) => process.stdout.write(chunk),
  { systemPrompt: '你是一个技术写作专家' }
);
console.log(`\n消耗 Token: ${response.tokensUsed}`);
```

使用 AsyncGenerator 版本：

```typescript
for await (const chunk of FBAI.streamIter('写一首诗')) {
  process.stdout.write(chunk);
}
```

## 多轮对话

SDK 会自动管理对话历史：

```typescript
await FBAI.chat('我想学习 Node.js');
await FBAI.chat('从哪里开始？');       // AI 会记住上下文
await FBAI.chat('推荐一些学习资源');
```

## 自定义上下文

```typescript
import type { AiMessage } from 'freelybase';

const context: AiMessage[] = [
  { role: 'system', content: '从现在开始，你是一名 Node.js 教师，名字叫张三' },
  { role: 'user', content: '张老师好' },
  { role: 'assistant', content: '同学你好，有什么问题吗？' },
];

const response = await FBAI.chat('什么是事件循环？', { history: context });
console.log(response.content);
```

## 清除对话历史

```typescript
FBAI.clearHistory();
```

## 查看对话历史

```typescript
const history = FBAI.getHistory();
for (const msg of history) {
  console.log(`${msg.role}: ${msg.content}`);
}
```

## 完整示例

```typescript
import { FreelyBase, FBUser, FBAI } from 'freelybase';
import * as readline from 'readline';

FreelyBase.initialize({ appKey: 'your_app_key' });
await FBUser.login('user@example.com', 'password123');

const quota = await FBAI.getQuota();
console.log(`剩余 Token: ${quota.remaining}`);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q: string) => new Promise<string>((resolve) => rl.question(q, resolve));

while (true) {
  const text = await ask('请提问：');
  if (text === 'quit') break;
  const response = await FBAI.chat(text);
  console.log(`AI: ${response.content}`);
}

FBAI.clearHistory();
rl.close();
```

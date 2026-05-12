---
title: 数据查询
---

# 数据查询

`FBQuery` 支持链式调用，最终调用 `find()`、`first()` 或 `count()` 执行查询。

## 比较查询

```typescript
import { FBQuery } from 'freelybase';

await new FBQuery(Post).equalTo('title', 'Node.js 入门').find();
await new FBQuery(Post).notEqualTo('isPublished', false).find();
await new FBQuery(Post).greaterThan('viewCount', 1000).find();
await new FBQuery(Post).greaterThanOrEqual('viewCount', 1000).find();
await new FBQuery(Post).lessThan('viewCount', 100).find();
await new FBQuery(Post).lessThanOrEqual('viewCount', 100).find();
```

## 模糊查询

```typescript
await new FBQuery(Post).contains('title', 'Node.js').find();
await new FBQuery(Post).startsWith('title', 'Node').find();
await new FBQuery(Post).endsWith('title', '入门').find();
await new FBQuery(Post).matches('email', '^[\\w.]+@[\\w.]+\\.[a-z]{2,}$').find();
```

## 数组查询

```typescript
await new FBQuery(Post).containedIn('tags', ['Node.js', '后端']).find();
await new FBQuery(Post).notContainedIn('status', ['draft', 'deleted']).find();
```

## 时间查询

```typescript
await new FBQuery(Post).after('createdAt', new Date('2026-01-01')).find();
await new FBQuery(Post).before('createdAt', new Date('2026-01-01')).find();

const end = new Date();
const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
await new FBQuery(Post).between('createdAt', start, end).find();
```

## 链式查询（AND）

```typescript
const posts = await new FBQuery(Post)
  .equalTo('isPublished', true)
  .greaterThan('viewCount', 100)
  .contains('title', 'Node.js')
  .find();
```

## 或查询（OR）

```typescript
const posts = await new FBQuery(Post)
  .orQuery(
    { field: 'viewCount', op: 'gt', value: 1000 },
    { field: 'title', op: 'contains', value: '热门' },
  )
  .find();
```

## 排序

```typescript
await new FBQuery(Post).order('viewCount').find();    // 升序
await new FBQuery(Post).order('-createdAt').find();   // 降序
```

## 分页

```typescript
await new FBQuery(Post).page(1, 20).find();
await new FBQuery(Post).skip(20).limit(20).find();
```

## 返回指定列

```typescript
const posts = await new FBQuery(Post).select('title', 'viewCount').find();
```

## 展开关联字段

```typescript
const posts = await new FBQuery(Post).include('author', 'category').find();
```

## 获取第一条

```typescript
const post = await new FBQuery(Post).equalTo('isPublished', true).first();
```

## 统计数量

```typescript
const count = await new FBQuery(Post).equalTo('isPublished', true).count();
```

## 缓存策略

```typescript
import { CachePolicy } from 'freelybase';

const posts = await new FBQuery(Post)
  .cachePolicy(CachePolicy.CACHE_ELSE_NETWORK)
  .maxCacheAge(300_000) // 缓存有效期 300 秒（毫秒单位）
  .find();
```

| 策略 | 说明 |
|------|------|
| `NETWORK_ONLY` | 只走网络，不读写缓存（默认） |
| `CACHE_ONLY` | 只读缓存，无缓存时抛异常 |
| `CACHE_ELSE_NETWORK` | 先读缓存，无缓存再走网络 |
| `NETWORK_ELSE_CACHE` | 先走网络，网络失败再读缓存 |

清除所有查询缓存：

```typescript
import { clearQueryCache } from 'freelybase';
clearQueryCache();
```

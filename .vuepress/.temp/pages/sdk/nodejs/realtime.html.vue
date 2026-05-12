<template><div><h1 id="数据监听" tabindex="-1"><a class="header-anchor" href="#数据监听"><span>数据监听</span></a></h1>
<p>实时监听数据变化，需要开通数据监听套餐。<code v-pre>ws</code> 已作为依赖自动安装。</p>
<h2 id="基本用法" tabindex="-1"><a class="header-anchor" href="#基本用法"><span>基本用法</span></a></h2>
<div class="language-typescript line-numbers-mode" data-highlighter="prismjs" data-ext="ts" data-title="ts"><pre v-pre><code><span class="line"><span class="token keyword">import</span> <span class="token punctuation">{</span> FBLiveQuery<span class="token punctuation">,</span> FBObject <span class="token punctuation">}</span> <span class="token keyword">from</span> <span class="token string">'freelybase'</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">Message</span> <span class="token keyword">extends</span> <span class="token class-name">FBObject</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">static</span> tableName <span class="token operator">=</span> <span class="token string">'Message'</span><span class="token punctuation">;</span></span>
<span class="line">  content<span class="token operator">:</span> <span class="token builtin">string</span> <span class="token operator">=</span> <span class="token string">''</span><span class="token punctuation">;</span></span>
<span class="line">  roomId<span class="token operator">:</span> <span class="token builtin">string</span> <span class="token operator">=</span> <span class="token string">''</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">const</span> lq <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FBLiveQuery</span><span class="token punctuation">(</span>Message<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string">'roomId'</span><span class="token punctuation">,</span> <span class="token string">'room_001'</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span><span class="token constant">CREATED</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj<span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'新消息:'</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj <span class="token keyword">as</span> Message<span class="token punctuation">)</span><span class="token punctuation">.</span>content<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span><span class="token constant">UPDATED</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj<span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'消息更新:'</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj <span class="token keyword">as</span> Message<span class="token punctuation">)</span><span class="token punctuation">.</span>content<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span><span class="token constant">DELETED</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj<span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'消息删除:'</span><span class="token punctuation">,</span> <span class="token punctuation">(</span>obj <span class="token keyword">as</span> Message<span class="token punctuation">)</span><span class="token punctuation">.</span>objectId<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">onConnected</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'连接成功'</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">onDisconnected</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'连接断开'</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">onError</span><span class="token punctuation">(</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">error</span><span class="token punctuation">(</span><span class="token string">'错误:'</span><span class="token punctuation">,</span> err<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>    <span class="token comment">// 后台连接，非阻塞</span></span>
<span class="line"><span class="token comment">// ...</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>  <span class="token comment">// 停止监听</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="过滤条件" tabindex="-1"><a class="header-anchor" href="#过滤条件"><span>过滤条件</span></a></h2>
<div class="language-typescript line-numbers-mode" data-highlighter="prismjs" data-ext="ts" data-title="ts"><pre v-pre><code><span class="line"><span class="token keyword">const</span> lq <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FBLiveQuery</span><span class="token punctuation">(</span>Message<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string">'roomId'</span><span class="token punctuation">,</span> <span class="token string">'room_001'</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">whereGreaterThan</span><span class="token punctuation">(</span><span class="token string">'priority'</span><span class="token punctuation">,</span> <span class="token number">1</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">lq<span class="token punctuation">.</span><span class="token function">whereContains</span><span class="token punctuation">(</span><span class="token string">'content'</span><span class="token punctuation">,</span> <span class="token string">'关键词'</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>支持的过滤方法：</p>
<table>
<thead>
<tr>
<th>方法</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>whereEqualTo(field, value)</code></td>
<td>字段等于指定值</td>
</tr>
<tr>
<td><code v-pre>whereNotEqualTo(field, value)</code></td>
<td>字段不等于指定值</td>
</tr>
<tr>
<td><code v-pre>whereGreaterThan(field, value)</code></td>
<td>字段大于指定值</td>
</tr>
<tr>
<td><code v-pre>whereLessThan(field, value)</code></td>
<td>字段小于指定值</td>
</tr>
<tr>
<td><code v-pre>whereContains(field, value)</code></td>
<td>字段包含指定字符串</td>
</tr>
</tbody>
</table>
<h2 id="支持的事件类型" tabindex="-1"><a class="header-anchor" href="#支持的事件类型"><span>支持的事件类型</span></a></h2>
<table>
<thead>
<tr>
<th>事件</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>FBLiveQuery.Event.CREATED</code></td>
<td>新增数据</td>
</tr>
<tr>
<td><code v-pre>FBLiveQuery.Event.UPDATED</code></td>
<td>更新数据</td>
</tr>
<tr>
<td><code v-pre>FBLiveQuery.Event.DELETED</code></td>
<td>删除数据</td>
</tr>
</tbody>
</table>
</div></template>



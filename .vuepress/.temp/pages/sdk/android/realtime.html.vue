<template><div><h1 id="数据监听" tabindex="-1"><a class="header-anchor" href="#数据监听"><span>数据监听</span></a></h1>
<p>实时监听数据变化，需要开通数据监听套餐。</p>
<h2 id="基本用法" tabindex="-1"><a class="header-anchor" href="#基本用法"><span>基本用法</span></a></h2>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token keyword">public</span> <span class="token keyword">class</span> <span class="token class-name">Message</span> <span class="token keyword">extends</span> <span class="token class-name">FBObject</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">public</span> <span class="token class-name">String</span> content <span class="token operator">=</span> <span class="token string">""</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">public</span> <span class="token class-name">String</span> roomId <span class="token operator">=</span> <span class="token string">""</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">public</span> <span class="token class-name">Message</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span> <span class="token keyword">super</span><span class="token punctuation">(</span><span class="token string">"Message"</span><span class="token punctuation">)</span><span class="token punctuation">;</span> <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token class-name">FBLiveQuery</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token class-name">Message</span><span class="token punctuation">></span></span> liveQuery <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FBLiveQuery</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token punctuation">></span></span><span class="token punctuation">(</span><span class="token class-name">Message</span><span class="token punctuation">.</span><span class="token keyword">class</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string">"roomId"</span><span class="token punctuation">,</span> <span class="token string">"room_001"</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span><span class="token class-name">FBLiveQuery<span class="token punctuation">.</span>Event</span><span class="token punctuation">.</span><span class="token constant">CREATED</span><span class="token punctuation">,</span> message <span class="token operator">-></span></span>
<span class="line">    <span class="token function">runOnUiThread</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"新消息: "</span> <span class="token operator">+</span> message<span class="token punctuation">.</span>content<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span><span class="token class-name">FBLiveQuery<span class="token punctuation">.</span>Event</span><span class="token punctuation">.</span><span class="token constant">UPDATED</span><span class="token punctuation">,</span> message <span class="token operator">-></span></span>
<span class="line">    <span class="token function">runOnUiThread</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"消息更新: "</span> <span class="token operator">+</span> message<span class="token punctuation">.</span>content<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span><span class="token class-name">FBLiveQuery<span class="token punctuation">.</span>Event</span><span class="token punctuation">.</span><span class="token constant">DELETED</span><span class="token punctuation">,</span> message <span class="token operator">-></span></span>
<span class="line">    <span class="token function">runOnUiThread</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"消息删除: "</span> <span class="token operator">+</span> message<span class="token punctuation">.</span>objectId<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onConnected</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"连接成功"</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onDisconnected</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"连接断开"</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onError</span><span class="token punctuation">(</span>e <span class="token operator">-></span> <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">e</span><span class="token punctuation">(</span><span class="token string">"LQ"</span><span class="token punctuation">,</span> <span class="token string">"错误: "</span> <span class="token operator">+</span> e<span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="生命周期管理" tabindex="-1"><a class="header-anchor" href="#生命周期管理"><span>生命周期管理</span></a></h2>
<p>在 Activity/Fragment 销毁时取消监听，避免内存泄漏：</p>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token annotation punctuation">@Override</span></span>
<span class="line"><span class="token keyword">protected</span> <span class="token keyword">void</span> <span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">if</span> <span class="token punctuation">(</span>liveQuery <span class="token operator">!=</span> <span class="token keyword">null</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">        liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="过滤条件" tabindex="-1"><a class="header-anchor" href="#过滤条件"><span>过滤条件</span></a></h2>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token class-name">FBLiveQuery</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token class-name">Message</span><span class="token punctuation">></span></span> liveQuery <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FBLiveQuery</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token punctuation">></span></span><span class="token punctuation">(</span><span class="token class-name">Message</span><span class="token punctuation">.</span><span class="token keyword">class</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string">"roomId"</span><span class="token punctuation">,</span> <span class="token string">"room_001"</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">whereGreaterThan</span><span class="token punctuation">(</span><span class="token string">"priority"</span><span class="token punctuation">,</span> <span class="token number">1</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">whereContains</span><span class="token punctuation">(</span><span class="token string">"content"</span><span class="token punctuation">,</span> <span class="token string">"关键词"</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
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



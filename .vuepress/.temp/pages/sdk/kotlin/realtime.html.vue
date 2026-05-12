<template><div><h1 id="数据监听" tabindex="-1"><a class="header-anchor" href="#数据监听"><span>数据监听</span></a></h1>
<p>实时监听数据变化（需要开通数据监听套餐）。</p>
<h2 id="基本用法" tabindex="-1"><a class="header-anchor" href="#基本用法"><span>基本用法</span></a></h2>
<p>使用方法：</p>
<ol>
<li>创建 FBLiveQuery 对象并设置过滤条件</li>
<li>使用 <code v-pre>on()</code> 方法监听事件（CREATED、UPDATED、DELETED）</li>
<li>使用 <code v-pre>onConnected()</code>、<code v-pre>onDisconnected()</code>、<code v-pre>onError()</code> 监听连接状态</li>
<li>调用 <code v-pre>subscribe()</code> 开始监听</li>
<li>在页面销毁时调用 <code v-pre>unsubscribe()</code> 停止监听</li>
</ol>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 创建实时查询并设置过滤条件</span></span>
<span class="line"><span class="token keyword">val</span> liveQuery <span class="token operator">=</span> FBLiveQuery<span class="token operator">&lt;</span>Message<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"roomId"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"room_001"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 监听事件</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>CREATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> message <span class="token operator">-></span></span>
<span class="line">    runOnUiThread <span class="token punctuation">{</span> <span class="token comment">/* 更新 UI */</span> <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>UPDATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> message <span class="token operator">-></span></span>
<span class="line">    runOnUiThread <span class="token punctuation">{</span> <span class="token comment">/* 更新 UI */</span> <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>DELETED<span class="token punctuation">)</span> <span class="token punctuation">{</span> message <span class="token operator">-></span></span>
<span class="line">    runOnUiThread <span class="token punctuation">{</span> <span class="token comment">/* 更新 UI */</span> <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 监听连接状态</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onConnected</span> <span class="token punctuation">{</span> <span class="token comment">/* 连接成功 */</span> <span class="token punctuation">}</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onDisconnected</span> <span class="token punctuation">{</span> <span class="token comment">/* 连接断开 */</span> <span class="token punctuation">}</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">onError</span> <span class="token punctuation">{</span> error <span class="token operator">-></span> <span class="token comment">/* 处理错误 */</span> <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 开始监听</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 停止监听（在页面销毁时调用）</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="支持的事件类型" tabindex="-1"><a class="header-anchor" href="#支持的事件类型"><span>支持的事件类型</span></a></h2>
<ul>
<li><code v-pre>FBLiveQuery.Event.CREATED</code> - 新增数据</li>
<li><code v-pre>FBLiveQuery.Event.UPDATED</code> - 更新数据</li>
<li><code v-pre>FBLiveQuery.Event.DELETED</code> - 删除数据</li>
</ul>
<h2 id="客户端过滤" tabindex="-1"><a class="header-anchor" href="#客户端过滤"><span>客户端过滤</span></a></h2>
<p>支持的过滤方法：</p>
<ul>
<li><code v-pre>whereEqualTo(field, value)</code> - 字段等于指定值</li>
<li><code v-pre>whereNotEqualTo(field, value)</code> - 字段不等于指定值</li>
<li><code v-pre>whereGreaterThan(field, value)</code> - 字段大于指定值</li>
<li><code v-pre>whereLessThan(field, value)</code> - 字段小于指定值</li>
<li><code v-pre>whereContains(field, value)</code> - 字段包含指定字符串</li>
</ul>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> liveQuery <span class="token operator">=</span> FBLiveQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"roomId"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"room_001"</span></span><span class="token punctuation">)</span>  <span class="token comment">// 只接收 roomId = room_001 的事件</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>CREATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span> <span class="token operator">..</span><span class="token punctuation">.</span> <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="生命周期管理" tabindex="-1"><a class="header-anchor" href="#生命周期管理"><span>生命周期管理</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span>  <span class="token comment">// 必须在销毁时取消订阅</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="注意事项" tabindex="-1"><a class="header-anchor" href="#注意事项"><span>注意事项</span></a></h2>
<ul>
<li>监听回调在后台线程执行，更新 UI 需要切换到主线程</li>
<li>记得在页面销毁时取消监听，避免内存泄漏</li>
<li>可以链式调用多个过滤条件</li>
<li>SDK 内置自动重连，断线后 3 秒自动重试，无需手动处理</li>
</ul>
</div></template>



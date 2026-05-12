<template><div><h1 id="实时监听" tabindex="-1"><a class="header-anchor" href="#实时监听"><span>实时监听</span></a></h1>
<p>需要在控制台开通「数据监听」服务（¥99/月）。</p>
<h2 id="建立连接" tabindex="-1"><a class="header-anchor" href="#建立连接"><span>建立连接</span></a></h2>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text" data-title="text"><pre v-pre><code><span class="line">wss://www.freelybase.com/ws/apps/{app_id}/tables?token=&lt;access_token></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><div class="custom-container warning"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></g></svg><p class="custom-container-title">WARNING</p><p>使用 App 用户 token（通过登录接口获取），不是控制台 token。</p>
</div><h2 id="推送消息格式" tabindex="-1"><a class="header-anchor" href="#推送消息格式"><span>推送消息格式</span></a></h2>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"event"</span><span class="token operator">:</span> <span class="token string">"table.data.created"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token property">"app_id"</span><span class="token operator">:</span> <span class="token string">"xxx"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"table_id"</span><span class="token operator">:</span> <span class="token number">10</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"table_name"</span><span class="token operator">:</span> <span class="token string">"Post"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"object_id"</span><span class="token operator">:</span> <span class="token string">"a1b2c3d4e5"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token property">"title"</span><span class="token operator">:</span> <span class="token string">"Hello"</span> <span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"created_at"</span><span class="token operator">:</span> <span class="token string">"2026-04-08T10:00:00"</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>事件类型</strong></p>
<table>
<thead>
<tr>
<th>事件</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>table.data.created</code></td>
<td>新增数据</td>
</tr>
<tr>
<td><code v-pre>table.data.updated</code></td>
<td>更新数据</td>
</tr>
<tr>
<td><code v-pre>table.data.deleted</code></td>
<td>删除数据</td>
</tr>
</tbody>
</table>
<h2 id="javascript-示例" tabindex="-1"><a class="header-anchor" href="#javascript-示例"><span>JavaScript 示例</span></a></h2>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js" data-title="js"><pre v-pre><code><span class="line"><span class="token keyword">function</span> <span class="token function">connect</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">const</span> ws <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">WebSocket</span><span class="token punctuation">(</span></span>
<span class="line">    <span class="token template-string"><span class="token template-punctuation string">`</span><span class="token string">wss://www.freelybase.com/ws/apps/</span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span>appId<span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">/tables?token=</span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span>token<span class="token interpolation-punctuation punctuation">}</span></span><span class="token template-punctuation string">`</span></span></span>
<span class="line">  <span class="token punctuation">)</span></span>
<span class="line">  ws<span class="token punctuation">.</span><span class="token function-variable function">onmessage</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token parameter">e</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">const</span> <span class="token punctuation">{</span> event<span class="token punctuation">,</span> data <span class="token punctuation">}</span> <span class="token operator">=</span> <span class="token constant">JSON</span><span class="token punctuation">.</span><span class="token function">parse</span><span class="token punctuation">(</span>e<span class="token punctuation">.</span>data<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">if</span> <span class="token punctuation">(</span>event <span class="token operator">===</span> <span class="token string">'table.data.created'</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">      console<span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token string">'新增:'</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line">  ws<span class="token punctuation">.</span><span class="token function-variable function">onclose</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token function">setTimeout</span><span class="token punctuation">(</span>connect<span class="token punctuation">,</span> <span class="token number">3000</span><span class="token punctuation">)</span>  <span class="token comment">// 断线重连</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"><span class="token function">connect</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="android-sdk-用法" tabindex="-1"><a class="header-anchor" href="#android-sdk-用法"><span>Android SDK 用法</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> liveQuery <span class="token operator">=</span> FBLiveQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span>   <span class="token comment">// 客户端过滤</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onConnected</span> <span class="token punctuation">{</span> <span class="token function">log</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"已连接"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onError</span> <span class="token punctuation">{</span> e <span class="token operator">-></span> <span class="token function">log</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"错误: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">e<span class="token punctuation">.</span>message</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>CREATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">updateUI</span><span class="token punctuation">(</span>post<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>UPDATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">updateItem</span><span class="token punctuation">(</span>post<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>DELETED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">removeItem</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>objectId<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span>   <span class="token comment">// 开始监听</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// Activity/Fragment 销毁时</span></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



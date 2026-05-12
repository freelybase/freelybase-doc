<template><div><h1 id="数据监听" tabindex="-1"><a class="header-anchor" href="#数据监听"><span>数据监听</span></a></h1>
<p>实时监听数据变化，需要开通数据监听套餐，并安装 <code v-pre>websocket-client</code>：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh" data-title="sh"><pre v-pre><code><span class="line">pip <span class="token function">install</span> websocket-client</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="基本用法" tabindex="-1"><a class="header-anchor" href="#基本用法"><span>基本用法</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> FBLiveQuery<span class="token punctuation">,</span> FBObject</span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">Message</span><span class="token punctuation">(</span>FBObject<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    table_name <span class="token operator">=</span> <span class="token string">"Message"</span></span>
<span class="line">    content<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line">    room_id<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line"></span>
<span class="line">lq <span class="token operator">=</span> FBLiveQuery<span class="token punctuation">(</span>Message<span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>where_equal_to<span class="token punctuation">(</span><span class="token string">"room_id"</span><span class="token punctuation">,</span> <span class="token string">"room_001"</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span>on<span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>CREATED<span class="token punctuation">,</span> <span class="token keyword">lambda</span> obj<span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f"新消息: </span><span class="token interpolation"><span class="token punctuation">{</span>obj<span class="token punctuation">.</span>content<span class="token punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>on<span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>UPDATED<span class="token punctuation">,</span> <span class="token keyword">lambda</span> obj<span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f"消息更新: </span><span class="token interpolation"><span class="token punctuation">{</span>obj<span class="token punctuation">.</span>content<span class="token punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>on<span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>DELETED<span class="token punctuation">,</span> <span class="token keyword">lambda</span> obj<span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f"消息删除: </span><span class="token interpolation"><span class="token punctuation">{</span>obj<span class="token punctuation">.</span>object_id<span class="token punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span>on_connected<span class="token punctuation">(</span><span class="token keyword">lambda</span><span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"连接成功"</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>on_disconnected<span class="token punctuation">(</span><span class="token keyword">lambda</span><span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"连接断开"</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>on_error<span class="token punctuation">(</span><span class="token keyword">lambda</span> e<span class="token punctuation">:</span> <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f"错误: </span><span class="token interpolation"><span class="token punctuation">{</span>e<span class="token punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">lq<span class="token punctuation">.</span>subscribe<span class="token punctuation">(</span><span class="token punctuation">)</span>    <span class="token comment"># 后台线程，非阻塞</span></span>
<span class="line"><span class="token comment"># ...</span></span>
<span class="line">lq<span class="token punctuation">.</span>unsubscribe<span class="token punctuation">(</span><span class="token punctuation">)</span>  <span class="token comment"># 停止监听</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>脚本场景下阻塞运行：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">lq<span class="token punctuation">.</span>run_forever<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="过滤条件" tabindex="-1"><a class="header-anchor" href="#过滤条件"><span>过滤条件</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">lq <span class="token operator">=</span> FBLiveQuery<span class="token punctuation">(</span>Message<span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>where_equal_to<span class="token punctuation">(</span><span class="token string">"room_id"</span><span class="token punctuation">,</span> <span class="token string">"room_001"</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>where_greater_than<span class="token punctuation">(</span><span class="token string">"priority"</span><span class="token punctuation">,</span> <span class="token number">1</span><span class="token punctuation">)</span></span>
<span class="line">lq<span class="token punctuation">.</span>where_contains<span class="token punctuation">(</span><span class="token string">"content"</span><span class="token punctuation">,</span> <span class="token string">"关键词"</span><span class="token punctuation">)</span></span>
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
<td><code v-pre>where_equal_to(field, value)</code></td>
<td>字段等于指定值</td>
</tr>
<tr>
<td><code v-pre>where_not_equal_to(field, value)</code></td>
<td>字段不等于指定值</td>
</tr>
<tr>
<td><code v-pre>where_greater_than(field, value)</code></td>
<td>字段大于指定值</td>
</tr>
<tr>
<td><code v-pre>where_less_than(field, value)</code></td>
<td>字段小于指定值</td>
</tr>
<tr>
<td><code v-pre>where_contains(field, value)</code></td>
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



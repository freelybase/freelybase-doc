<template><div><h1 id="错误码" tabindex="-1"><a class="header-anchor" href="#错误码"><span>错误码</span></a></h1>
<h2 id="http-状态码" tabindex="-1"><a class="header-anchor" href="#http-状态码"><span>HTTP 状态码</span></a></h2>
<table>
<thead>
<tr>
<th>状态码</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>400</code></td>
<td>请求参数错误，<code v-pre>detail</code> 字段包含具体原因</td>
</tr>
<tr>
<td><code v-pre>401</code></td>
<td>未登录或 Token 无效</td>
</tr>
<tr>
<td><code v-pre>403</code></td>
<td>Token 与 app_id 不匹配，或无权限</td>
</tr>
<tr>
<td><code v-pre>404</code></td>
<td>资源不存在（表、行、应用）</td>
</tr>
<tr>
<td><code v-pre>429</code></td>
<td>发送过于频繁，需等待后重试</td>
</tr>
</tbody>
</table>
<h2 id="套餐限制错误" tabindex="-1"><a class="header-anchor" href="#套餐限制错误"><span>套餐限制错误</span></a></h2>
<p>触发套餐限制时，<code v-pre>detail</code> 为对象：</p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"code"</span><span class="token operator">:</span> <span class="token string">"TABLE_LIMIT_EXCEEDED"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"message"</span><span class="token operator">:</span> <span class="token string">"表数量已达套餐上限"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"current"</span><span class="token operator">:</span> <span class="token number">20</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"limit"</span><span class="token operator">:</span> <span class="token number">20</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"suggestion"</span><span class="token operator">:</span> <span class="token string">"请升级套餐"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><table>
<thead>
<tr>
<th>code</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>TABLE_LIMIT_EXCEEDED</code></td>
<td>表数量超限</td>
</tr>
<tr>
<td><code v-pre>COLUMN_LIMIT_EXCEEDED</code></td>
<td>列数超限</td>
</tr>
<tr>
<td><code v-pre>ROW_LIMIT_EXCEEDED</code></td>
<td>行数超限</td>
</tr>
<tr>
<td><code v-pre>STORAGE_LIMIT_EXCEEDED</code></td>
<td>存储超限</td>
</tr>
</tbody>
</table>
</div></template>



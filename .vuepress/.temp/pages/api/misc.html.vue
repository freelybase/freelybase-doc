<template><div><h1 id="其他接口" tabindex="-1"><a class="header-anchor" href="#其他接口"><span>其他接口</span></a></h1>
<h2 id="获取服务器时间" tabindex="-1"><a class="header-anchor" href="#获取服务器时间"><span>获取服务器时间</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">GET /public/server-time</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p><strong>响应</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"server_time"</span><span class="token operator">:</span> <span class="token string">"2026-04-08T10:00:00.000Z"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p><strong>Android SDK</strong></p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> time <span class="token operator">=</span> FreelyBase<span class="token punctuation">.</span><span class="token function">getServerTime</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>time<span class="token punctuation">)</span>  <span class="token comment">// 2026-04-08T10:00:00.000Z</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



<template><div><h1 id="邮件-短信服务" tabindex="-1"><a class="header-anchor" href="#邮件-短信服务"><span>邮件 / 短信服务</span></a></h1>
<h2 id="邮件验证码" tabindex="-1"><a class="header-anchor" href="#邮件验证码"><span>邮件验证码</span></a></h2>
<p>每个应用创建时赠送 <strong>30 条</strong>邮件配额，可在控制台「邮件服务」页面购买（¥60 / 1000条）。</p>
<h3 id="发送验证码" tabindex="-1"><a class="header-anchor" href="#发送验证码"><span>发送验证码</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /apps/{app_id}/email-codes/send</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span> <span class="token property">"email"</span><span class="token operator">:</span> <span class="token string">"user@example.com"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="验证验证码" tabindex="-1"><a class="header-anchor" href="#验证验证码"><span>验证验证码</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /apps/{app_id}/email-codes/verify</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"email"</span><span class="token operator">:</span> <span class="token string">"user@example.com"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"email_code"</span><span class="token operator">:</span> <span class="token string">"123456"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"consume"</span><span class="token operator">:</span> <span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><code v-pre>consume: true</code> 验证后消耗该验证码。</p>
<h3 id="查询剩余配额" tabindex="-1"><a class="header-anchor" href="#查询剩余配额"><span>查询剩余配额</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">GET /apps/{app_id}/email-codes/quota</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;console_token></span></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>响应</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"app_id"</span><span class="token operator">:</span> <span class="token string">"xxx"</span><span class="token punctuation">,</span> <span class="token property">"remaining_quota"</span><span class="token operator">:</span> <span class="token number">29</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><hr>
<h2 id="短信验证码" tabindex="-1"><a class="header-anchor" href="#短信验证码"><span>短信验证码</span></a></h2>
<p>每个应用创建时赠送 <strong>30 条</strong>短信配额，可在控制台「短信服务」页面购买（¥60 / 1000条）。</p>
<h3 id="发送验证码-1" tabindex="-1"><a class="header-anchor" href="#发送验证码-1"><span>发送验证码</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /apps/{app_id}/sms-codes/send</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span> <span class="token property">"phone"</span><span class="token operator">:</span> <span class="token string">"13800138000"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="验证验证码-1" tabindex="-1"><a class="header-anchor" href="#验证验证码-1"><span>验证验证码</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /apps/{app_id}/sms-codes/verify</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"phone"</span><span class="token operator">:</span> <span class="token string">"13800138000"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"sms_code"</span><span class="token operator">:</span> <span class="token string">"123456"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"consume"</span><span class="token operator">:</span> <span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="查询剩余配额-1" tabindex="-1"><a class="header-anchor" href="#查询剩余配额-1"><span>查询剩余配额</span></a></h3>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">GET /apps/{app_id}/sms-codes/quota</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;console_token></span></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



<template><div><h1 id="请求加密" tabindex="-1"><a class="header-anchor" href="#请求加密"><span>请求加密</span></a></h1>
<p>平台支持对请求体进行混合加密传输，协议为 <strong>RSA-OAEP + AES-256-GCM</strong>。</p>
<div class="custom-container tip"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01"></path><path d="M11 12h1v4h1"></path></g></svg><p class="custom-container-title">TIP</p><p>Android SDK 和前端 SDK 已内置自动加密，无需手动处理。</p>
</div><h2 id="加密流程" tabindex="-1"><a class="header-anchor" href="#加密流程"><span>加密流程</span></a></h2>
<ol>
<li><code v-pre>GET /crypto/public-key</code> 获取服务端 RSA 公钥（可缓存）</li>
<li>客户端生成随机 AES-256 密钥和 12 字节 IV</li>
<li>用 AES-256-GCM 加密请求 JSON，AAD = <code v-pre>&quot;METHOD:path&quot;</code></li>
<li>用 RSA-OAEP-SHA256 加密 AES 密钥</li>
<li>发送 envelope，携带 Header <code v-pre>x-enc: 1</code></li>
</ol>
<h2 id="请求格式" tabindex="-1"><a class="header-anchor" href="#请求格式"><span>请求格式</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/auth/register</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token header"><span class="token header-name keyword">x-enc</span><span class="token punctuation">:</span> <span class="token header-value">1</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"ek"</span><span class="token operator">:</span> <span class="token string">"&lt;RSA加密后的AES密钥，base64>"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"iv"</span><span class="token operator">:</span> <span class="token string">"&lt;12字节IV，base64>"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"ct"</span><span class="token operator">:</span> <span class="token string">"&lt;AES-GCM密文，base64>"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="响应格式" tabindex="-1"><a class="header-anchor" href="#响应格式"><span>响应格式</span></a></h2>
<p>服务端用同一 AES 密钥加密响应，AAD = <code v-pre>&quot;METHOD:path:resp&quot;</code>：</p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"iv"</span><span class="token operator">:</span> <span class="token string">"..."</span><span class="token punctuation">,</span> <span class="token property">"ct"</span><span class="token operator">:</span> <span class="token string">"..."</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>响应 Header 包含 <code v-pre>x-enc: 1</code>。</p>
<h2 id="豁免接口" tabindex="-1"><a class="header-anchor" href="#豁免接口"><span>豁免接口</span></a></h2>
<p>以下接口不参与加密：</p>
<ul>
<li><code v-pre>GET /crypto/public-key</code></li>
<li><code v-pre>POST /token</code></li>
<li>所有文件上传接口（<code v-pre>multipart/form-data</code>）</li>
</ul>
</div></template>



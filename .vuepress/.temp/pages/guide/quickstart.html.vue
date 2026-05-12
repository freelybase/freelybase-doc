<template><div><h1 id="快速开始" tabindex="-1"><a class="header-anchor" href="#快速开始"><span>快速开始</span></a></h1>
<h2 id="_1-创建应用" tabindex="-1"><a class="header-anchor" href="#_1-创建应用"><span>1. 创建应用</span></a></h2>
<p>登录 <a href="https://www.freelybase.com" target="_blank" rel="noopener noreferrer">控制台<ExternalLinkIcon/></a>，创建一个新应用，记录 <code v-pre>app_id</code>。</p>
<h2 id="_2-注册用户" tabindex="-1"><a class="header-anchor" href="#_2-注册用户"><span>2. 注册用户</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/auth/password/send-code</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span> <span class="token property">"email"</span><span class="token operator">:</span> <span class="token string">"user@example.com"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>收到验证码后注册：</p>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/auth/register</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"email"</span><span class="token operator">:</span> <span class="token string">"user@example.com"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"password"</span><span class="token operator">:</span> <span class="token string">"your_password"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"email_code"</span><span class="token operator">:</span> <span class="token string">"123456"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>响应中的 <code v-pre>access_token</code> 即为后续请求的鉴权 Token。</p>
<h2 id="_3-写入数据" tabindex="-1"><a class="header-anchor" href="#_3-写入数据"><span>3. 写入数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/classes/Post</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;access_token></span></span></span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token property">"title"</span><span class="token operator">:</span> <span class="token string">"Hello FreelyBase"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"count"</span><span class="token operator">:</span> <span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"active"</span><span class="token operator">:</span> <span class="token boolean">true</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_4-查询数据" tabindex="-1"><a class="header-anchor" href="#_4-查询数据"><span>4. 查询数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/classes/Post/query</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;access_token></span></span></span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"where"</span><span class="token operator">:</span> <span class="token punctuation">[</span><span class="token punctuation">{</span> <span class="token property">"field"</span><span class="token operator">:</span> <span class="token string">"active"</span><span class="token punctuation">,</span> <span class="token property">"op"</span><span class="token operator">:</span> <span class="token string">"eq"</span><span class="token punctuation">,</span> <span class="token property">"value"</span><span class="token operator">:</span> <span class="token boolean">true</span> <span class="token punctuation">}</span><span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"order_by"</span><span class="token operator">:</span> <span class="token string">"-created_at"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"limit"</span><span class="token operator">:</span> <span class="token number">20</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="android-sdk-快速接入" tabindex="-1"><a class="header-anchor" href="#android-sdk-快速接入"><span>Android SDK 快速接入</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// Application.onCreate()</span></span>
<span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span></span>
<span class="line">    context <span class="token operator">=</span> <span class="token keyword">this</span><span class="token punctuation">,</span></span>
<span class="line">    appId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"your_app_id"</span></span><span class="token punctuation">,</span></span>
<span class="line">    baseUrl <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"https://www.freelybase.com/api"</span></span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 登录</span></span>
<span class="line"><span class="token keyword">val</span> user <span class="token operator">=</span> FBUser<span class="token punctuation">.</span><span class="token function">login</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"user@example.com"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"password"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">orderByDesc</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"createdAt"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



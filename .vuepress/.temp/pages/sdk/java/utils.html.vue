<template><div><h1 id="工具方法" tabindex="-1"><a class="header-anchor" href="#工具方法"><span>工具方法</span></a></h1>
<h2 id="获取服务器时间" tabindex="-1"><a class="header-anchor" href="#获取服务器时间"><span>获取服务器时间</span></a></h2>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token class-name">FreelyBase</span><span class="token punctuation">.</span><span class="token function">getServerTime</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span>onSuccess <span class="token punctuation">{</span> serverTime <span class="token operator">-></span></span>
<span class="line">        <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"Time"</span><span class="token punctuation">,</span> <span class="token string">"服务器时间: $serverTime"</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token comment">// serverTime 格式: "2026-04-21T10:30:00.123Z"</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="检查登录状态" tabindex="-1"><a class="header-anchor" href="#检查登录状态"><span>检查登录状态</span></a></h2>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line">val fb <span class="token operator">=</span> <span class="token class-name">FreelyBase</span><span class="token punctuation">.</span><span class="token function">getInstance</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">if</span> <span class="token punctuation">(</span>fb<span class="token punctuation">.</span><span class="token function">isLoggedIn</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"Auth"</span><span class="token punctuation">,</span> <span class="token string">"已登录"</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span> <span class="token keyword">else</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token class-name">Log</span><span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string">"Auth"</span><span class="token punctuation">,</span> <span class="token string">"未登录"</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="清除查询缓存" tabindex="-1"><a class="header-anchor" href="#清除查询缓存"><span>清除查询缓存</span></a></h2>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token class-name">FreelyBase</span><span class="token punctuation">.</span><span class="token function">clearQueryCache</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="调试模式" tabindex="-1"><a class="header-anchor" href="#调试模式"><span>调试模式</span></a></h2>
<p>启用后会在 Logcat 输出请求日志，建议仅在开发环境使用：</p>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java" data-title="java"><pre v-pre><code><span class="line"><span class="token comment">// 初始化时开启</span></span>
<span class="line"><span class="token class-name">FreelyBase</span><span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span>context <span class="token operator">=</span> <span class="token keyword">this</span><span class="token punctuation">,</span> appKey <span class="token operator">=</span> <span class="token string">"your_app_key"</span><span class="token punctuation">,</span> debug <span class="token operator">=</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 或运行时开启</span></span>
<span class="line"><span class="token class-name">FreelyBase</span><span class="token punctuation">.</span><span class="token function">getInstance</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span>debug <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



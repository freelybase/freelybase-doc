<template><div><h1 id="工具方法" tabindex="-1"><a class="header-anchor" href="#工具方法"><span>工具方法</span></a></h1>
<h2 id="获取服务器时间" tabindex="-1"><a class="header-anchor" href="#获取服务器时间"><span>获取服务器时间</span></a></h2>
<p>获取服务器当前时间，用于时间同步或时间戳校验：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">getServerTime</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> serverTime <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Time"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"服务器时间: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">$</span><span class="token expression">serverTime</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token comment">// serverTime 格式: "2026-04-21T10:30:00.123Z"</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>使用场景：</p>
<ol>
<li>时间同步：客户端时间可能不准确，使用服务器时间作为基准</li>
<li>时间戳校验：验证数据的创建或更新时间</li>
<li>倒计时功能：基于服务器时间计算剩余时间</li>
</ol>
<h2 id="清除查询缓存" tabindex="-1"><a class="header-anchor" href="#清除查询缓存"><span>清除查询缓存</span></a></h2>
<p>清除所有查询缓存：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">clearQueryCache</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Cache"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"查询缓存已清除"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>使用场景：</p>
<ul>
<li>用户退出登录时清除缓存</li>
<li>数据更新后强制刷新</li>
<li>内存优化</li>
</ul>
<h2 id="检查登录状态" tabindex="-1"><a class="header-anchor" href="#检查登录状态"><span>检查登录状态</span></a></h2>
<p>检查用户是否已登录：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">if</span> <span class="token punctuation">(</span>FreelyBase<span class="token punctuation">.</span><span class="token function">isLoggedIn</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Auth"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"用户已登录"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token comment">// 跳转到主页</span></span>
<span class="line"><span class="token punctuation">}</span> <span class="token keyword">else</span> <span class="token punctuation">{</span></span>
<span class="line">    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Auth"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"用户未登录"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token comment">// 跳转到登录页</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取访问令牌" tabindex="-1"><a class="header-anchor" href="#获取访问令牌"><span>获取访问令牌</span></a></h2>
<p>获取当前用户的访问令牌：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> token <span class="token operator">=</span> FreelyBase<span class="token punctuation">.</span><span class="token function">getToken</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">if</span> <span class="token punctuation">(</span>token <span class="token operator">!=</span> <span class="token keyword">null</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Auth"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"Token: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">token<span class="token punctuation">.</span><span class="token function">take</span><span class="token punctuation">(</span><span class="token number">20</span><span class="token punctuation">)</span></span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">..."</span></span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="设置访问令牌" tabindex="-1"><a class="header-anchor" href="#设置访问令牌"><span>设置访问令牌</span></a></h2>
<p>手动设置访问令牌（用于跨设备登录等场景）：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">setToken</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"your_access_token"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="清除访问令牌" tabindex="-1"><a class="header-anchor" href="#清除访问令牌"><span>清除访问令牌</span></a></h2>
<p>清除当前的访问令牌：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">clearToken</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="调试模式" tabindex="-1"><a class="header-anchor" href="#调试模式"><span>调试模式</span></a></h2>
<p>启用调试模式以查看详细日志：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> MyApp <span class="token operator">:</span> <span class="token function">Application</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">        <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        FreelyBase<span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span></span>
<span class="line">            context <span class="token operator">=</span> <span class="token keyword">this</span><span class="token punctuation">,</span></span>
<span class="line">            appId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"your_app_id"</span></span><span class="token punctuation">,</span></span>
<span class="line">            appKey <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"your_app_key"</span></span></span>
<span class="line">        <span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment">// 启用调试模式（仅在开发环境）</span></span>
<span class="line">        <span class="token keyword">if</span> <span class="token punctuation">(</span>BuildConfig<span class="token punctuation">.</span>DEBUG<span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">            FreelyBase<span class="token punctuation">.</span>debug <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>调试模式会输出：</p>
<ul>
<li>网络请求和响应</li>
<li>加密/解密过程</li>
<li>Token 管理</li>
<li>错误详情</li>
</ul>
<p>查看日志：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh" data-title="sh"><pre v-pre><code><span class="line">adb logcat <span class="token operator">|</span> <span class="token function">grep</span> FreelyBase</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div></div></template>



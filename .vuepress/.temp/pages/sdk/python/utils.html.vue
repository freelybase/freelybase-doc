<template><div><h1 id="工具方法" tabindex="-1"><a class="header-anchor" href="#工具方法"><span>工具方法</span></a></h1>
<h2 id="获取服务器时间" tabindex="-1"><a class="header-anchor" href="#获取服务器时间"><span>获取服务器时间</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> FreelyBase</span>
<span class="line"></span>
<span class="line">fb <span class="token operator">=</span> FreelyBase<span class="token punctuation">.</span>get_instance<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">server_time <span class="token operator">=</span> fb<span class="token punctuation">.</span>server_time<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span>server_time<span class="token punctuation">)</span>  <span class="token comment"># "2026-04-21T10:30:00.123Z"</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="检查登录状态" tabindex="-1"><a class="header-anchor" href="#检查登录状态"><span>检查登录状态</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">fb <span class="token operator">=</span> FreelyBase<span class="token punctuation">.</span>get_instance<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">if</span> fb<span class="token punctuation">.</span>is_logged_in<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"已登录"</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">else</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"未登录"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="清除查询缓存" tabindex="-1"><a class="header-anchor" href="#清除查询缓存"><span>清除查询缓存</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> clear_query_cache</span>
<span class="line">clear_query_cache<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="调试模式" tabindex="-1"><a class="header-anchor" href="#调试模式"><span>调试模式</span></a></h2>
<p>启用后会在控制台输出请求日志，建议仅在开发环境使用：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">FreelyBase<span class="token punctuation">.</span>initialize<span class="token punctuation">(</span>app_key<span class="token operator">=</span><span class="token string">"your_app_key"</span><span class="token punctuation">,</span> debug<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 或运行时开启</span></span>
<span class="line">FreelyBase<span class="token punctuation">.</span>get_instance<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span>debug <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



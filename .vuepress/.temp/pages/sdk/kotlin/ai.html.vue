<template><div><h1 id="ai-服务" tabindex="-1"><a class="header-anchor" href="#ai-服务"><span>AI 服务</span></a></h1>
<h2 id="可用-ai-能力列表" tabindex="-1"><a class="header-anchor" href="#可用-ai-能力列表"><span>可用 AI 能力列表</span></a></h2>
<p>FreelyBase 提供基于大语言模型的 AI 对话能力，支持：</p>
<ul>
<li>智能问答</li>
<li>内容生成</li>
<li>代码辅助</li>
<li>文本分析</li>
<li>多轮对话（自动管理对话历史）</li>
<li>流式响应（实时输出）</li>
</ul>
<h2 id="调用方式与鉴权" tabindex="-1"><a class="header-anchor" href="#调用方式与鉴权"><span>调用方式与鉴权</span></a></h2>
<p>AI 服务需要用户登录后才能使用，SDK 会自动携带用户 token 进行鉴权。</p>
<h2 id="获取-ai-配额" tabindex="-1"><a class="header-anchor" href="#获取-ai-配额"><span>获取 AI 配额</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBAI<span class="token punctuation">.</span><span class="token function">getQuota</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> quota <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"剩余 Token: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">quota<span class="token punctuation">.</span>remaining</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"Token 单位: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">quota<span class="token punctuation">.</span>tokenUnit</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"单位价格: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">quota<span class="token punctuation">.</span>priceFenPerUnit</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string"> 分"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="非流式对话" tabindex="-1"><a class="header-anchor" href="#非流式对话"><span>非流式对话</span></a></h2>
<p>简单对话：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"如何使用 Kotlin 协程？"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"回复: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">response<span class="token punctuation">.</span>content</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"消耗 Token: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">response<span class="token punctuation">.</span>tokensUsed</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"剩余 Token: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">response<span class="token punctuation">.</span>remaining</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onFailure</span> <span class="token punctuation">{</span> error <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">e</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"请求失败: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">error<span class="token punctuation">.</span>detail</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>带系统提示词的对话：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"写一个快速排序算法"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">prompt</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"你是一个专业的 Kotlin 开发助手，请用 Kotlin 语言回答问题"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> response<span class="token punctuation">.</span>content<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="流式对话" tabindex="-1"><a class="header-anchor" href="#流式对话"><span>流式对话</span></a></h2>
<p>流式响应可以实时显示 AI 生成的内容，提供更好的用户体验：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> textView <span class="token operator">=</span> findViewById<span class="token operator">&lt;</span>TextView<span class="token operator">></span><span class="token punctuation">(</span>R<span class="token punctuation">.</span>id<span class="token punctuation">.</span>tvAiResponse<span class="token punctuation">)</span></span>
<span class="line">textView<span class="token punctuation">.</span>text <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line"></span>
<span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"写一篇关于 Android 开发的文章"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">prompt</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"你是一个技术写作专家"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onChunk</span> <span class="token punctuation">{</span> chunk <span class="token operator">-></span></span>
<span class="line">        <span class="token comment">// 每收到一个数据块就追加到 TextView</span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span></span>
<span class="line">            textView<span class="token punctuation">.</span><span class="token function">append</span><span class="token punctuation">(</span>chunk<span class="token punctuation">)</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"生成完成，共消耗 </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">response<span class="token punctuation">.</span>tokensUsed</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string"> Token"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onFailure</span> <span class="token punctuation">{</span> error <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">e</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"生成失败: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">error<span class="token punctuation">.</span>detail</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="多轮对话" tabindex="-1"><a class="header-anchor" href="#多轮对话"><span>多轮对话</span></a></h2>
<p>SDK 会自动管理对话历史，实现多轮对话：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 第一轮对话</span></span>
<span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"我想学习 Kotlin"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> response<span class="token punctuation">.</span>content<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 第二轮对话（AI 会记住上下文）</span></span>
<span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"从哪里开始学习？"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> response<span class="token punctuation">.</span>content<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 第三轮对话</span></span>
<span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"推荐一些学习资源"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> response<span class="token punctuation">.</span>content<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>清除对话历史：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBAI<span class="token punctuation">.</span><span class="token function">clearHistory</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>查看对话历史：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> history <span class="token operator">=</span> FBAI<span class="token punctuation">.</span><span class="token function">getHistory</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">history<span class="token punctuation">.</span><span class="token function">forEach</span> <span class="token punctuation">{</span> message <span class="token operator">-></span></span>
<span class="line">    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"</span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">message<span class="token punctuation">.</span>role</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">message<span class="token punctuation">.</span>content</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="停止输出" tabindex="-1"><a class="header-anchor" href="#停止输出"><span>停止输出</span></a></h2>
<p>在流式响应过程中，可以随时停止 AI 输出：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 开始流式对话</span></span>
<span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"写一篇长文章"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onChunk</span> <span class="token punctuation">{</span> chunk <span class="token operator">-></span></span>
<span class="line">        textView<span class="token punctuation">.</span><span class="token function">append</span><span class="token punctuation">(</span>chunk<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"生成完成"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 用户点击停止按钮</span></span>
<span class="line">stopButton<span class="token punctuation">.</span><span class="token function">setOnClickListener</span> <span class="token punctuation">{</span></span>
<span class="line">    FBAI<span class="token punctuation">.</span><span class="token function">stop</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"已停止输出"</span></span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="请求参数与响应格式" tabindex="-1"><a class="header-anchor" href="#请求参数与响应格式"><span>请求参数与响应格式</span></a></h2>
<p>请求参数：</p>
<ul>
<li><code v-pre>message</code>：用户消息内容（必填）</li>
<li><code v-pre>prompt</code>：系统提示词（可选）</li>
<li><code v-pre>onChunk</code>：流式响应回调（可选，设置后自动启用流式模式）</li>
</ul>
<p>响应格式：</p>
<ul>
<li><code v-pre>content</code>：AI 回复内容</li>
<li><code v-pre>tokensUsed</code>：本次消耗的 Token 数量</li>
<li><code v-pre>remaining</code>：剩余 Token 数量</li>
</ul>
<h2 id="错误码与限流说明" tabindex="-1"><a class="header-anchor" href="#错误码与限流说明"><span>错误码与限流说明</span></a></h2>
<p>常见错误码：</p>
<ul>
<li><code v-pre>401</code>：未登录或 token 无效</li>
<li><code v-pre>403</code>：AI Token 余额不足</li>
<li><code v-pre>429</code>：请求过于频繁，请稍后再试</li>
<li><code v-pre>500</code>：服务器内部错误</li>
<li><code v-pre>502</code>：AI 服务错误</li>
</ul>
<p>限流说明：</p>
<ul>
<li>每个用户每分钟最多调用 60 次</li>
<li>每次对话最多消耗 4000 Token</li>
<li>Token 不足时需要在控制台充值</li>
</ul>
<p>错误处理示例：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBAI<span class="token punctuation">.</span><span class="token function">chat</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"你好"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> response <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"AI"</span></span><span class="token punctuation">,</span> response<span class="token punctuation">.</span>content<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onFailure</span> <span class="token punctuation">{</span> error <span class="token operator">-></span></span>
<span class="line">        <span class="token keyword">when</span> <span class="token punctuation">(</span>error<span class="token punctuation">.</span>statusCode<span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token number">401</span> <span class="token operator">-></span> <span class="token punctuation">{</span></span>
<span class="line">                Toast<span class="token punctuation">.</span><span class="token function">makeText</span><span class="token punctuation">(</span><span class="token keyword">this</span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"请先登录"</span></span><span class="token punctuation">,</span> Toast<span class="token punctuation">.</span>LENGTH_SHORT<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">show</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token comment">// 跳转到登录页面</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">            <span class="token number">403</span> <span class="token operator">-></span> <span class="token punctuation">{</span></span>
<span class="line">                Toast<span class="token punctuation">.</span><span class="token function">makeText</span><span class="token punctuation">(</span><span class="token keyword">this</span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"AI Token 余额不足，请充值"</span></span><span class="token punctuation">,</span> Toast<span class="token punctuation">.</span>LENGTH_SHORT<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">show</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token comment">// 跳转到充值页面</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">            <span class="token number">429</span> <span class="token operator">-></span> <span class="token punctuation">{</span></span>
<span class="line">                Toast<span class="token punctuation">.</span><span class="token function">makeText</span><span class="token punctuation">(</span><span class="token keyword">this</span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"请求过于频繁，请稍后再试"</span></span><span class="token punctuation">,</span> Toast<span class="token punctuation">.</span>LENGTH_SHORT<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">show</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">            <span class="token keyword">else</span> <span class="token operator">-></span> <span class="token punctuation">{</span></span>
<span class="line">                Toast<span class="token punctuation">.</span><span class="token function">makeText</span><span class="token punctuation">(</span><span class="token keyword">this</span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"错误: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">error<span class="token punctuation">.</span>detail</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">,</span> Toast<span class="token punctuation">.</span>LENGTH_SHORT<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">show</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>



---
title: AI 服务
---

# AI 服务

AI 服务需要用户登录后才能使用。

## 获取 AI 配额

```java
FBAI.getQuota(new FBCallback<AiQuota>() {
    @Override
    public void onSuccess(AiQuota quota) {
        Log.d("AI", "剩余 Token: " + quota.remaining);
        Log.d("AI", "Token 单位: " + quota.tokenUnit);
        Log.d("AI", "单位价格: " + quota.priceFenPerUnit + " 分");
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 发送对话

```java
FBAI.chat("1+1等于多少？")
    .execute(new FBCallback<AiChatResponse>() {
        @Override
        public void onSuccess(AiChatResponse response) {
            Log.d("AI", "回复: " + response.content);
            Log.d("AI", "消耗 Token: " + response.tokensUsed);
            Log.d("AI", "剩余 Token: " + response.remaining);
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

带系统提示词：

```java
FBAI.chat("写一个快速排序算法")
    .prompt("你是一个专业的 Java 开发助手，请用 Java 语言回答")
    .execute(callback);
```

## 流式响应

```java
TextView tvResponse = findViewById(R.id.tvResponse);
tvResponse.setText("");

FBAI.chat("写一篇关于 Android 开发的文章")
    .prompt("你是一个技术写作专家")
    .onChunk(new FBAI.ChunkCallback() {
        @Override
        public void onChunk(String chunk) {
            runOnUiThread(() -> tvResponse.append(chunk));
        }
    })
    .execute(new FBCallback<AiChatResponse>() {
        @Override
        public void onSuccess(AiChatResponse response) {
            Log.d("AI", "生成完成，消耗 " + response.tokensUsed + " Token");
        }
        @Override
        public void onFailure(FreelyBaseException e) {
            Log.e("AI", "生成失败: " + e.getDetail());
        }
    });
```

## 多轮对话

SDK 会自动管理对话历史：

```java
FBAI.chat("我想学习 Java").execute(callback1);
FBAI.chat("从哪里开始？").execute(callback2);  // AI 会记住上下文
FBAI.chat("推荐一些学习资源").execute(callback3);
```

## 停止输出

```java
stopButton.setOnClickListener(v -> FBAI.stop());
```

## 清除对话历史

```java
FBAI.clearHistory();
```

## 查看对话历史

```java
List<AiMessage> history = FBAI.getHistory();
for (AiMessage msg : history) {
    Log.d("AI", msg.role + ": " + msg.content);
}
```

## 完整示例

```java
public class AiChatActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_ai_chat);

        TextView tvQuota = findViewById(R.id.tvQuota);
        TextView tvResponse = findViewById(R.id.tvResponse);
        Button btnSend = findViewById(R.id.btnSend);
        Button btnStop = findViewById(R.id.btnStop);
        EditText etMessage = findViewById(R.id.etMessage);

        FBAI.getQuota(new FBCallback<AiQuota>() {
            @Override
            public void onSuccess(AiQuota quota) {
                runOnUiThread(() -> tvQuota.setText("剩余 Token: " + quota.remaining));
            }
            @Override
            public void onFailure(FreelyBaseException e) { }
        });

        btnSend.setOnClickListener(v -> {
            String message = etMessage.getText().toString().trim();
            if (message.isEmpty()) return;

            tvResponse.setText("");
            btnSend.setEnabled(false);
            btnStop.setEnabled(true);

            FBAI.chat(message)
                .prompt("你是一个友好的 AI 助手")
                .onChunk(chunk -> runOnUiThread(() -> tvResponse.append(chunk)))
                .execute(new FBCallback<AiChatResponse>() {
                    @Override
                    public void onSuccess(AiChatResponse response) {
                        runOnUiThread(() -> {
                            btnSend.setEnabled(true);
                            btnStop.setEnabled(false);
                            tvQuota.setText("剩余 Token: " + response.remaining);
                        });
                    }
                    @Override
                    public void onFailure(FreelyBaseException e) {
                        runOnUiThread(() -> {
                            btnSend.setEnabled(true);
                            btnStop.setEnabled(false);
                            Toast.makeText(AiChatActivity.this, e.getDetail(), Toast.LENGTH_SHORT).show();
                        });
                    }
                });
        });

        btnStop.setOnClickListener(v -> {
            FBAI.stop();
            btnSend.setEnabled(true);
            btnStop.setEnabled(false);
        });
    }
}
```

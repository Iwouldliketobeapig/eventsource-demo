# AI-Agent 基础之 SSE

在 AI 开发中，对话通常通过 SSE 来实现来实现对话，相对于 websock 来说 sse 是基于 http/https 协议，只支持服务器向客户端通信的单向技术，相对而言实现复杂度更低；

## 实现

### node 服务端

requeset haeder 设置 response headers 类型为 sse、不缓存数据；

```typescript
// 设置类型sse
res.setHeader("Content-Type", "text/event-stream");
// 设置不缓存数据
res.setHeader("Cache-Control", "no-cache, no-transform");
res.setHeader("Connection", "keep-alive");
res.setHeader("X-Accel-Buffering", "no");
res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
// 立即刷新报头以与客户端建立SSE
res.flushHeaders(); // flush the headers to establish SSE with client
```

2. 发送信息

```typescript
const sendEvent = (type: string, data: Data) => {
  // 设置事件类型，前端监听对应事件以event:开头以\n结尾
  res.write(`event: ${type}\n`);
  // 发送数据，以data:开头以\n\n结尾
  res.write(`data: ${JSON.stringify(data)}\n\n`);
};
```

[完整代码地址](https://github.com/Iwouldliketobeapig/eventsource-demo/blob/master/pages/api/sse/test.ts)

### 前端

前端使用 EventSource 来实现 sse 接受数据

1. 实例化

```typescript
const eventSource = new EventSource("/api/sse/test");
```

2. 监听对应的事件

```typescript
eventSource.addEventListener("message", (event) => {
  console.log("Received message:", event);
});

// 监听类型为custom-event的事件
eventSource.addEventListener("custom-event", (event) => {
  console.log("Received custom-event:", event);
});

// 在事件源连接失败的时候触发
eventSource.addEventListener("error", (event) => {
  console.error("EventSource failed:", event);
  eventSource.close();
});

// 监听自定义事件
eventSource.addEventListener("connected", function (event) {
  console.error("EventSource failed:", event);
});

// 在与事件源的连接打开时触发
eventSource.addEventListener("open", (event) => {
  console.log(event, "Connection to server opened.");
});
```

[完整代码地址](https://github.com/Iwouldliketobeapig/eventsource-demo/tree/master/pages/sse)

[eventsource 文档](https://developer.mozilla.org/zh-CN/docs/Web/API/EventSource)
[完整 demo 地址](https://github.com/Iwouldliketobeapig/eventsource-demo)
[开发中遇到的一些坑](https://zhuanlan.zhihu.com/p/705860355)

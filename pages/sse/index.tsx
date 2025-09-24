import { useEffect } from "react";

function Sse() {
  useEffect(() => {
    const eventSource = new EventSource("/api/sse/test");

    eventSource.addEventListener("message", (event) => {
      console.log("Received message:", event);
    });

    eventSource.addEventListener("custom-event", (event) => {
      console.log("Received custom-event:", event);
    });

    eventSource.addEventListener("error", (event) => {
      console.error("EventSource failed:", event);
      eventSource.close();
    });

    // 监听自定义事件
    eventSource.addEventListener('connected', function (event) {
      console.error("EventSource failed:", event);
    });

    eventSource.addEventListener("open", (event) => {
      console.log(event, "Connection to server opened.");
    });

    setTimeout(() => {
      eventSource.close();
    }, 10000); // 10秒后关闭连接

    return () => {
      eventSource.close();
    };
  }, []);

  return <div>sse</div>
}

export default Sse;
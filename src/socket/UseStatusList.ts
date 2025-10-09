import { useCallback, useEffect, useState } from "react";
import { useWebSocket } from "./WebSocketProvider";
import { Status, User, WSResponse } from "./chat";

export function useStatusList() {
  const { socket, sendMessage } = useWebSocket();
  const [status, setStatus] = useState<Status[]>([]);
  const [myStatus, setMyStatus] = useState<Status>();

  const fetchStatus = useCallback(async () => {
    if (socket) {
      sendMessage({ type: "get_my_status" });
      sendMessage({ type: "get_status" });
    }
  }, [socket, sendMessage]);

  const removeMyStatus = useCallback(() => {
    if (socket && myStatus) {
      setMyStatus(undefined);
      sendMessage({ type: "get_status" });
    }
  }, [socket, sendMessage, myStatus]);

  useEffect(() => {
    if (!socket) return;
    fetchStatus();
    const onMessage = (event: MessageEvent) => {
      const response: WSResponse = JSON.parse(event.data);
      if (response.type === "all_status") {
        console.log(response.payload);
        setStatus(response.payload);
      }
      if (response.type === "my_status") {
        console.log(response.payload);
        setMyStatus(response.payload);
      }
    };

    socket.addEventListener("message", onMessage);
    return () => socket.removeEventListener("message", onMessage);
  }, [socket, fetchStatus]);

  return { status, myStatus, fetchStatus, removeMyStatus };
}
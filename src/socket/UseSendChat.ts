import { useEffect, useState } from "react";
import { useWebSocket } from "./WebSocketProvider";

export function useSendChat() {

   const { sendMessage, socket } = useWebSocket();

   const sendChat = (toUserId: number, message: string) => {
      sendMessage({
         type: "send_message",
         toUserId,
         message,
      });
   };

   return sendChat;
}
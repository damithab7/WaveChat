import { useEffect, useState } from "react";
import { useWebSocket } from "./WebSocketProvider";
import { Chat, User, WSResponse } from "./chat";

export function useSingleChat(friendId: number) {
   const { socket, sendMessage } = useWebSocket();
   const [messages, setMessages] = useState<Chat[]>([]);
   const [friend, setFriend] = useState<User>();

   useEffect(() => {
      
      if (!socket) {
         return;
      }

      sendMessage({ type: "get_single_chat", friendId });
      sendMessage({type: "get_friend_data", friendId});

      const onMessage = (event: MessageEvent) => {
         const response:WSResponse = JSON.parse(event.data);
         if(response.type === "single_chat"){
            setMessages(response.payload);
         }

         if(response.type === "friend_data"){
            setFriend(response.payload);
         }

         if (response.type === "new_message") {
            const msg = response.payload;
            
            if (msg.from.id === friendId || msg.to.id === friendId) {
              setMessages((prev) => [msg, ...prev]);
            }
          }
      };

      socket.addEventListener("message", onMessage);

      return () => {
         socket.removeEventListener("message", onMessage);
      }

   }, [setFriend, socket]);

   return {messages:messages, friend:friend};
}
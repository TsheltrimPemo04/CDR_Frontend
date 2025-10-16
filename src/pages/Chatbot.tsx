import ChatSidebar from "../components/ChatSidebar";
import ChatArea from "../components/ChatArea";
import { useState } from "react";

export default function ChatBot() {
  const [chatKey, setChatKey] = useState(Date.now());

  const handleNewChat = () => setChatKey(Date.now());

  return (
    <div className="flex h-[calc(100vh-56px)] w-full"> 
      <ChatSidebar onNewChat={handleNewChat} />
      <div className="flex-1">
        <ChatArea key={chatKey} />
      </div>
    </div>
  );
}

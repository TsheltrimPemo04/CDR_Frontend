import { Send, Brain, Image, Mic, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  image?: string;
}

export default function ChatArea() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessages: ChatMessage[] = [
      ...messages,
      { sender: "user", text: message },
    ];
    setMessages(newMessages);
    setMessage("");

    setTimeout(() => {
      setMessages([
        ...newMessages,
        {
          sender: "bot",
          text: `Between Jan 1 and Mar 31, 2024, the number +97517123456 made the most calls to +97517876543 (Tshering Wangchuk), with a total of 87 calls. Activity peaked in February 2024.`,
          image: "/sample.svg",
        },
      ]);
    }, 800);
  };

  const predefinedCards = [
    {
      icon: <Brain className="w-5 h-5 text-[#626AE7]" />,
      title: "Ask complex questions",
      example: "Who made the longest call in February?",
    },
    {
      icon: <Image className="w-5 h-5 text-[#626AE7]" />,
      title: "Analyze patterns",
      example: "Find all night-time call trends between users.",
    },
    {
      icon: <Mic className="w-5 h-5 text-[#626AE7]" />,
      title: "Summarize insights",
      example: "Summarize total call duration by region.",
    },
    {
      icon: <FileText className="w-5 h-5 text-[#626AE7]" />,
      title: "Generate reports",
      example: "Create a call volume report by month.",
    },
  ];

  const handleCardClick = (example: string) => setMessage(example);
  const hasConversation = messages.length > 0;

  return (
    <div className="flex flex-col flex-1 h-full w-full bg-[#F8F9FD]">
      {/* Scrollable message area */}
      <div className="flex-1 overflow-y-auto px-8 pt-8 pb-28 flex flex-col items-center">
        {!hasConversation ? (
          <>
            {/* Pre-chat UI */}
            <div className="text-3xl font-semibold mb-10 mt-10">
              Ask Intel<span className="text-[#626AE7]">X</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 w-full max-w-6xl">
              {predefinedCards.map((card, i) => (
                <button
                  key={i}
                  onClick={() => handleCardClick(card.example)}
                  className="group bg-white border border-gray-100 rounded-2xl p-5 text-left shadow-sm hover:shadow-md transition-all hover:border-[#626AE7]/50"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-[#EEF0FF] rounded-xl group-hover:bg-[#626AE7]/10 transition">
                      {card.icon}
                    </div>
                    <h3 className="font-semibold text-gray-800 text-sm">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-sm group-hover:text-[#626AE7] transition">
                    {card.example}
                  </p>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Chat conversation */}
            <div className="w-full max-w-4xl flex flex-col gap-4 mb-8 mt-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] p-3 rounded-lg text-sm ${
                      msg.sender === "user"
                        ? "bg-[#E9F2FF] text-gray-800"
                        : "text-gray-800"
                    }`}
                  >
                    {msg.text}
                    {msg.image && (
                      <img
                        src={msg.image}
                        width={400}
                        height={400}
                        alt="chart"
                        className="mt-6 rounded-md border border-gray-200"
                      />
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          </>
        )}
      </div>

      {/* Fixed input at bottom */}
      <div className="flex-shrink-0 bg-[#F8F9FD] py-4 flex justify-center">
        <form
          onSubmit={handleSend}
          className="flex items-center w-[500px] bg-white rounded-full shadow-sm border border-gray-300 px-4 py-2"
        >
          <input
            type="text"
            placeholder="Ask anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 outline-none text-sm bg-transparent"
          />
          <button
            type="submit"
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <Send className="w-5 h-5 text-gray-500 hover:text-[#626AE7] transition" />
          </button>
        </form>
      </div>
    </div>
  );
}

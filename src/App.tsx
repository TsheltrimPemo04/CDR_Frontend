import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Overview from "./pages/Overview";
import ChatBot from "./pages/Chatbot";

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-[#F8F9FD]">
      {/* Fixed header */}
      <Header />

      {/* Main content fills remaining height */}
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/chatbot" element={<ChatBot />} />
        </Routes>
      </div>
    </div>
  );
}

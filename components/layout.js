"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Bell,
  User,
  ArrowLeft,
  Plus,
  List,
  Send,
  Plus as PlusIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import ChatInterface from "./chat-interface";
import AnalyticsSidebar from "./analytics-sidebar";

const SIDEBAR_ICONS = [
  { icon: "☀️", label: "Dashboard" },
  { icon: "📊", label: "Analytics" },
  { icon: "📄", label: "Documents" },
  { icon: "📋", label: "Reports" },
  { icon: "⏱️", label: "Time" },
  { icon: "👥", label: "Team" },
  { icon: "📷", label: "Media" },
  { icon: "⊞", label: "Apps" },
  { icon: "⚙️", label: "Settings" },
  { icon: "L", label: "More" },
];

export default function Layout() {
  const [messages, setMessages] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasAnalysis, setHasAnalysis] = useState(false);
  const [hasLoadedAnalysis, setHasLoadedAnalysis] = useState(false);

  const addMessage = (message) => {
    setMessages((prev) => {
      const newMessages = [...prev, message];
      // Open sidebar and trigger analysis when first message is sent with delay
      if (prev.length === 0) {
        setTimeout(() => {
          setIsSidebarOpen(true);
          setHasAnalysis(true);
        }, 2000); // 2 second delay for sidebar
      }
      return newMessages;
    });
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleAnalysisComplete = () => {
    setHasLoadedAnalysis(true);
  };
  const TITLE = "Burn Rate Analysis";
  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-16  bg-white border-r border-gray-200 flex flex-col items-center pt-4 space-y-4">
        {SIDEBAR_ICONS.map((item, index) => (
          <button
            key={index}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            title={item.label}
          >
            <span className="text-lg">{item.icon}</span>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="w-full   flex flex-col">
        {/* Main Content */}
        <div className="flex  h-full">
          {/* Chat Section */}
          <motion.div
            className="w-full h-full flex flex-col"
            animate={{
              width: isSidebarOpen ? "calc(100% - 20rem)" : "100%",
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                duration: 0.3,
              },
            }}
          >
            <div className="p-6 flex items-center justify-between h-20  border-gray-200">
              <div className="w-full flex items-center justify-between">
                <div className="flex w-full items-center space-x-4">
                  <Button variant="outline" size="icon">
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <h1 className="text-md font-medium text-center w-full text-neutral-700">
                    {messages.length > 0 ? TITLE : ""}
                  </h1>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleSidebar}
                    title={isSidebarOpen ? "Hide Analytics" : "Show Analytics"}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <motion.div
              className="flex-1 min-h-0"
              animate={{
                opacity: isSidebarOpen ? 0.95 : 1,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <ChatInterface messages={messages} onAddMessage={addMessage} />
            </motion.div>
          </motion.div>

          {/* Analytics Sidebar */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ x: "100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  duration: 0.3,
                }}
                className=""
              >
                <AnalyticsSidebar
                  hasAnalysis={hasAnalysis}
                  hasLoadedAnalysis={hasLoadedAnalysis}
                  onAnalysisComplete={handleAnalysisComplete}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

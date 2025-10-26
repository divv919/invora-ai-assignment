"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUp, Plus as PlusIcon, SquareStopIcon, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ANALYSIS_TEXT } from "@/lib/constants";

export default function ChatInterface({ messages, onAddMessage }) {
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState(null);
  const [displayedWords, setDisplayedWords] = useState([]);

  // Streaming animation effect
  useEffect(() => {
    if (
      streamingMessage &&
      displayedWords.length < streamingMessage.words.length
    ) {
      const timer = setTimeout(() => {
        setDisplayedWords((prev) => [
          ...prev,
          streamingMessage.words[prev.length],
        ]);
      }, 50); // 50ms delay between words
      return () => clearTimeout(timer);
    } else if (
      streamingMessage &&
      displayedWords.length === streamingMessage.words.length
    ) {
      // Streaming complete, add final message
      const finalMessage = {
        id: streamingMessage.id,
        text: streamingMessage.text,
        sender: streamingMessage.sender,
        timestamp: streamingMessage.timestamp,
      };
      onAddMessage(finalMessage);
      setStreamingMessage(null);
      setDisplayedWords([]);
      setIsGenerating(false);
    }
  }, [streamingMessage, displayedWords, onAddMessage]);

  const handleSendMessage = () => {
    if (isGenerating) {
      return;
    }
    setIsGenerating(true);
    if (inputValue.trim()) {
      const newMessage = {
        id: Date.now(),
        text: inputValue,
        sender: "user",
        timestamp: new Date(),
      };
      onAddMessage(newMessage);
      setInputValue("");

      // Don't add thinking message to messages array - show it conditionally

      // Simulate AI response with streaming
      setTimeout(() => {
        const responseText =
          "I understand your question about the burn rate analysis. Based on the data, your current monthly burn rate is 12,758.56 kr, which represents a 93% decrease from 13 months ago. Your cash runway is currently 2 months, which is below the recommended 12+ months for sustainable business operations.";
        const words = responseText.split(" ");

        setStreamingMessage({
          id: Date.now() + 1,
          text: responseText,
          words: words,
          sender: "ai",
          timestamp: new Date(),
        });
        setDisplayedWords([]);
      }, 1000); // 1 second delay for AI response
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col relative ">
      {/* Analysis Content - LLM Generated */}
      <div className="pb-80 px-2 space-y-4 h-full overflow-y-auto no-scrollbar">
        {messages.length === 0 ? (
          // Placeholder when no messages
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Hey, how can I help you?
              </h3>
              <p className="text-sm text-gray-500 max-w-sm">
                Ask me anything about your financial data, burn rate analysis,
                or business insights.
              </p>
            </div>
          </div>
        ) : (
          // User Chat Messages
          <div className="pt-6 border-gray-200">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user"
                      ? "justify-end items-end gap-1"
                      : "justify-start"
                  }`}
                >
                  {/* Avatar for user messages */}

                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl ${
                      message.sender === "user"
                        ? "bg-gray-100 text-gray-900 font-normal rounded-br-none"
                        : "text-neutral-600 font-normal"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    {/* <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p> */}
                  </div>
                  {message.sender === "user" && (
                    <div className="w-6 h-6 mr-4 bg-gray-800 rounded-full flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {/* Streaming message */}
              {streamingMessage && (
                <div className="flex justify-start">
                  <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-xl text-neutral-600 font-normal">
                    <div className="text-sm">
                      {displayedWords.map((word, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.05,
                            ease: "easeOut",
                          }}
                          className="inline-block mr-1"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Show thinking message only when generating */}
              {isGenerating && !streamingMessage && (
                <div className="flex justify-start m-3">
                  <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-xl text-neutral-600 font-normal border border-gray-300">
                    <p className="text-sm animate-pulse">Generating Analysis</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Floating Chat Input */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-6 z-50">
        <div className="p-2 flex flex-col items-center bg-neutral-200 rounded-md gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1"
          />
          <div className="w-full flex justify-between">
            <Button variant="default" size="icon">
              <PlusIcon className="w-4 h-4" />
            </Button>
            {isGenerating ? (
              <Button variant="send" size="icon">
                <SquareStopIcon className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSendMessage} variant="send" size="icon">
                <ArrowUp className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

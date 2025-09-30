import { useState, useRef, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Send, Leaf } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function SageAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm Sage, your eco-friendly AI assistant. 🌿 I'm here to help you understand your carbon footprint, answer questions about emissions, and provide tips for sustainable travel. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulated AI responses
  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    
    if (lower.includes("reduce") || lower.includes("lower")) {
      return "Great question! Here are some ways to reduce your carbon footprint:\n\n1. Use public transportation or carpool when possible\n2. Consider electric or hybrid vehicles\n3. Combine errands into single trips\n4. Try cycling or walking for short distances\n5. Work from home when possible\n\nEven small changes can make a big difference! 🌍";
    }
    
    if (lower.includes("calculate") || lower.includes("emission")) {
      return "To calculate emissions, I multiply the distance traveled by the emission factor for your vehicle type, then adjust for frequency. For example, a petrol car emits about 0.192 kg CO₂ per km. Would you like me to help you calculate a specific trip?";
    }
    
    if (lower.includes("tree") || lower.includes("offset")) {
      return "A mature tree absorbs about 20kg of CO₂ per year. To offset your monthly emissions, you'd need trees planted. However, the best approach is to reduce emissions at the source. Consider switching to more sustainable transport options! 🌳";
    }
    
    if (lower.includes("electric") || lower.includes("ev")) {
      return "Electric vehicles produce significantly less emissions! While a petrol car emits 0.192 kg CO₂/km, an EV only produces about 0.053 kg CO₂/km (considering electricity generation). That's about 72% less! Plus, as renewable energy increases, EVs become even cleaner. ⚡";
    }
    
    if (lower.includes("bus") || lower.includes("public")) {
      return "Excellent choice! Public transportation is one of the most eco-friendly options. Buses emit only 0.089 kg CO₂/km per passenger on average - that's less than half of a petrol car! Plus, you can relax during your commute. 🚌";
    }
    
    return "That's an interesting question! I'm here to help with carbon emissions, sustainable travel, and eco-friendly tips. Try asking me about:\n\n• How to reduce your carbon footprint\n• Comparing different transportation modes\n• Understanding emission calculations\n• Tips for sustainable living\n\nWhat would you like to know? 🌱";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse: Message = {
        role: "assistant",
        content: getAIResponse(input),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 800);
  };

  const quickQuestions = [
    "How can I reduce my footprint?",
    "Compare car vs bus emissions",
    "What's the best transport option?",
  ];

  return (
    <div className="min-h-screen bg-gradient-earth pb-24">
      <div className="max-w-2xl mx-auto h-screen flex flex-col">
        {/* Header */}
        <div className="p-4 pt-8 bg-card/50 backdrop-blur-sm border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-sage p-3 rounded-2xl shadow-eco">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sage AI</h1>
              <p className="text-sm text-muted-foreground">Your eco-friendly assistant</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="bg-gradient-sage p-2 rounded-xl mr-2 shrink-0 h-fit">
                  <Leaf className="h-4 w-4 text-white" />
                </div>
              )}
              <Card
                className={`max-w-[80%] p-4 rounded-2xl shadow-card ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-4 pb-2 space-y-2">
            <p className="text-xs text-muted-foreground text-center">Quick questions:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setInput(question);
                    setTimeout(() => handleSend(), 100);
                  }}
                  className="rounded-full text-xs"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 bg-card/50 backdrop-blur-sm border-t border-border">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask Sage anything about carbon emissions..."
              className="flex-1 h-12 rounded-2xl"
            />
            <Button
              onClick={handleSend}
              size="icon"
              className="h-12 w-12 rounded-2xl bg-gradient-eco hover:opacity-90 shrink-0"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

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
      content: "Hey User,\n\nI'm your eco-assistant! How can I assist you today?",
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

  // Simulated AI responses matching prototype
  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    
    if (lower.includes("tricycle") || lower.includes("carbon emission")) {
      return "Riding a tricycle contributes approximately 0.120 kilograms of CO2 per kilometer traveled. To understand its impact on your carbon footprint, we multiply this rate by the distance you travel.\n\nFor example, a 5 km tricycle ride would emit around 0.6 kg of CO2.\n\nWhile tricycles are a common and accessible mode of transport in many areas, their emissions can add up over time—especially with frequent trips...";
    }
    
    if (lower.includes("reduce") || lower.includes("lower") || lower.includes("footprint")) {
      return "Great question! Here are some ways to reduce your carbon footprint:\n\n• Try walking or biking for short trips\n• Carpool with friends or neighbors when possible\n• Group errands into one trip to reduce travel frequency\n• Avoid peak hours to reduce idle emissions\n• Explore local spots to minimize long-distance travel\n\nEven small changes can make a big difference! 🌍";
    }
    
    if (lower.includes("sustainable") || lower.includes("leisure") || lower.includes("travel")) {
      return "Sustainable practices I can follow to reduce my carbon footprint while traveling for leisure:\n\n• Choose eco-friendly accommodations\n• Use public transportation when available\n• Support local businesses and reduce waste\n• Consider carbon offset programs\n• Pack light to reduce fuel consumption\n\nWould you like more specific tips for your travel plans?";
    }
    
    if (lower.includes("tree") || lower.includes("offset")) {
      return "A mature tree absorbs about 20kg of CO₂ per year. To offset your monthly emissions, you'd need trees planted. However, the best approach is to reduce emissions at the source. Consider switching to more sustainable transport options! 🌳";
    }
    
    return "That's an interesting question! I'm here to help with carbon emissions, sustainable travel, and eco-friendly tips.\n\nTry asking me about:\n• Travel Frequency topics\n• Carbon Emission calculations\n• Ways to reduce your footprint\n• Sustainable travel practices\n\nWhat would you like to know? 🌱";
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

  const topicButtons = [
    "Travel Frequency",
    "Carbon Emission topics",
  ];

  const quickQuestions = [
    "How can I further reduce my carbon footprint even though I travel infrequently?",
    "Sustainable practices I can follow to reduce my carbon footprint while traveling for leisure.",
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
              <h1 className="text-2xl font-bold text-foreground">Carbon Copy</h1>
              <p className="text-sm text-muted-foreground">Chat with S.A.G.E.</p>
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
                className={`max-w-[85%] p-4 rounded-2xl shadow-card ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Topic Buttons & Quick Questions */}
        {messages.length === 1 && (
          <div className="px-4 pb-2 space-y-3">
            <div className="flex gap-2">
              {topicButtons.map((topic, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setInput(topic);
                  }}
                  className="rounded-full text-xs font-medium"
                >
                  {topic}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setInput(question);
                    setTimeout(() => handleSend(), 100);
                  }}
                  className="w-full text-left justify-start text-xs h-auto py-2 px-3 whitespace-normal"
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

import { useEffect, useRef, useState } from "react";
import { FiSend, FiMic, FiPlus, FiGlobe } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";
import Card from "../components/Card";
import ChatBubble, { TypingBubble } from "../components/ChatBubble";
import chatData from "../data/chat.json";

const MOCK_REPLIES = [
  "Based on typical patterns for this crop, I'd check soil moisture at 6 inches deep before deciding — waiting too long can stress the roots.",
  "That's a good sign, actually. Keep monitoring for the next 3-4 days and log any spread you notice.",
  "I'd recommend a light dose of potassium-rich fertilizer this week, and hold off on nitrogen until after flowering.",
  "Market prices for this crop have been trending upward over the past two weeks — it may be worth waiting before you sell.",
];

const HISTORY_SESSIONS = ["Wheat leaf yellowing", "Irrigation timing", "Cotton pest question", "Fertilizer dosage"];

export default function FarmAssistant() {
  const [messages, setMessages] = useState(chatData.history);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lang, setLang] = useState("English");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text) => {
    const t = text ?? input;
    if (!t.trim()) return;
    setMessages((m) => [...m, { id: Date.now(), role: "user", text: t, time: "Just now" }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
      setMessages((m) => [...m, { id: Date.now() + 1, role: "assistant", text: reply, time: "Just now" }]);
      setTyping(false);
    }, 1400);
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>AI Farm Assistant</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Ask anything about your crops, weather, or the market.</p>
      </div>

      <div className="row g-3" style={{ height: "70vh" }}>
        <div className="col-lg-3 d-none d-lg-block h-100">
          <Card className="h-100 d-flex flex-column">
            <button className="btn-agri btn-agri-primary justify-content-center mb-3">
              <FiPlus size={16} /> New Chat
            </button>
            <div className="section-eyebrow mb-2">Chat History</div>
            <div className="d-flex flex-column gap-1 overflow-auto scrollbar-thin">
              {HISTORY_SESSIONS.map((h, i) => (
                <button
                  key={h}
                  className="text-start"
                  style={{ background: i === 0 ? "rgba(46,125,50,0.08)" : "transparent", border: "none", borderRadius: 10, padding: "0.6rem 0.7rem", fontSize: "0.83rem", color: "var(--clr-ink)" }}
                >
                  {h}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-lg-9 h-100">
          <Card className="h-100 d-flex flex-column" style={{ padding: 0 }}>
            <div className="d-flex justify-content-between align-items-center p-3" style={{ borderBottom: "1px solid var(--clr-border)" }}>
              <div className="d-flex align-items-center gap-2">
                <span className="d-flex align-items-center justify-content-center" style={{ width: 34, height: 34, borderRadius: 10, background: "var(--clr-primary)" }}>
                  <GiSprout size={17} color="#fff" />
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>AgriSense Assistant</div>
                  <div className="text-soft" style={{ fontSize: "0.72rem" }}>Online · Responds instantly</div>
                </div>
              </div>
              <div className="d-flex align-items-center gap-1">
                <FiGlobe size={15} color="var(--clr-ink-soft)" />
                <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ border: "none", background: "transparent", fontSize: "0.8rem", color: "var(--clr-ink-soft)" }}>
                  {chatData.languages.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <div ref={scrollRef} className="flex-grow-1 overflow-auto p-3 scrollbar-thin">
              {messages.map((m) => <ChatBubble key={m.id} {...m} />)}
              {typing && <TypingBubble />}
            </div>

            <div className="p-3" style={{ borderTop: "1px solid var(--clr-border)" }}>
              <div className="d-flex flex-wrap gap-2 mb-2">
                {chatData.suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    style={{ fontSize: "0.76rem", background: "var(--clr-bg-alt)", border: "none", borderRadius: 999, padding: "0.4rem 0.8rem" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="d-flex align-items-center gap-2">
                <button style={{ background: "var(--clr-bg-alt)", border: "none", borderRadius: "50%", width: 40, height: 40, flexShrink: 0 }} aria-label="Voice input">
                  <FiMic size={17} color="var(--clr-ink-soft)" />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask about your crops, weather, or prices…"
                  style={{ flex: 1, border: "1.5px solid var(--clr-border)", borderRadius: 999, padding: "0.65rem 1.1rem", fontSize: "0.88rem" }}
                />
                <button onClick={() => send()} style={{ background: "var(--clr-primary)", border: "none", borderRadius: "50%", width: 40, height: 40, flexShrink: 0 }} aria-label="Send message">
                  <FiSend size={16} color="#fff" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

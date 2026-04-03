import React, { useRef, useState } from "react";
import { FiMessageSquare, FiSend, FiX } from "react-icons/fi";

const LOCAL_KNOWLEDGE = {
  intro:
    "I am Kartik's AI assistant. I can help with both general questions and portfolio details.",
  skills:
    "Kartik works with C, C++, Java, JavaScript, Python, React, Node.js, MongoDB, Next.js, Docker, Kubernetes, Solidity, and AI/ML tooling.",
  projects:
    "Highlighted projects include Crypto Casino, Auto-MLOps, Impact Bridge, Doctor Patient Portal, Image Inpainting, Cervical Cancer Classification, CerviCare, and Flight Plan Analysis.",
  resume:
    "You can open the Resume page and use the Download CV button to get Kartik's resume.",
  contact:
    "You can reach Kartik via email at kartikpatilhrg@gmail.com or through GitHub/LinkedIn links on the homepage.",
  about:
    "Kartik is a software developer focused on AI/ML and full-stack engineering with practical product delivery experience.",
  rating:
    "I would rate him 8.8/10 based on strong project depth, relevant AI/ML + full-stack experience, and practical delivery focus.",
};

function getLocalResponse(input) {
  const text = input.toLowerCase();

  if (
    text === "hi" ||
    text === "hello" ||
    text === "hey" ||
    text.includes("good morning") ||
    text.includes("good evening")
  ) {
    return "Hey! I am here. Ask me anything. I am best at portfolio topics in local mode, but with Groq enabled I can answer open-domain questions too.";
  }

  if (text.includes("skill") || text.includes("tech") || text.includes("stack")) {
    return LOCAL_KNOWLEDGE.skills;
  }

  if (
    text.includes("project") ||
    text.includes("work") ||
    text.includes("portfolio") ||
    text.includes("build")
  ) {
    return LOCAL_KNOWLEDGE.projects;
  }

  if (text.includes("resume") || text.includes("cv") || text.includes("experience")) {
    return LOCAL_KNOWLEDGE.resume;
  }

  if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("reach") ||
    text.includes("hire")
  ) {
    return LOCAL_KNOWLEDGE.contact;
  }

  if (text.includes("about") || text.includes("who") || text.includes("introduction")) {
    return LOCAL_KNOWLEDGE.about;
  }

  if (
    text.includes("rate") ||
    text.includes("rating") ||
    text.includes("how good") ||
    text.includes("review him")
  ) {
    return LOCAL_KNOWLEDGE.rating;
  }

  return "I can help with this best when Groq AI mode is active. In local mode, try asking about skills, projects, resume, contact, or rating.";
}

async function fetchAIReply(messages) {
  const apiKey = process.env.REACT_APP_GROQ_API_KEY || process.env.REACT_APP_OPENAI_API_KEY;
  const model =
    process.env.REACT_APP_GROQ_MODEL || process.env.REACT_APP_OPENAI_MODEL || "llama-3.3-70b-versatile";
  const endpoint =
    process.env.REACT_APP_GROQ_ENDPOINT ||
    process.env.REACT_APP_OPENAI_ENDPOINT ||
    "https://api.groq.com/openai/v1/chat/completions";

  if (!apiKey) {
    return null;
  }

  const systemMessage = {
    role: "system",
    content:
      "You are Kartik Patil's AI assistant. You can answer any user question concisely and clearly. When the question is about Kartik, prioritize these facts: software developer; skills include C, C++, Java, JavaScript, Python, React, Node.js, MongoDB, Next.js, Docker, Kubernetes, Solidity, AI/ML; projects include Crypto Casino, Auto-MLOps, Impact Bridge, Doctor Patient Portal, Image Inpainting, Cervical Cancer Classification, CerviCare, and Flight Plan Analysis; resume is available on the Resume page; contact email is kartikpatilhrg@gmail.com.",
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.6,
      max_tokens: 180,
      messages: [systemMessage, ...messages],
    }),
  });

  if (!response.ok) {
    throw new Error("AI request failed");
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi, I am Kartik's AI assistant. Ask me anything, including skills, projects, resume, or general questions.",
    },
  ]);
  const chatBodyRef = useRef(null);

  const canSend = input.trim().length > 0 && !isLoading;

  const apiReady = Boolean(process.env.REACT_APP_GROQ_API_KEY || process.env.REACT_APP_OPENAI_API_KEY);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (chatBodyRef.current) {
        chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
      }
    });
  };

  const handleSend = async () => {
    const userText = input.trim();
    if (!userText || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user", content: userText }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    scrollToBottom();

    try {
      const recentConversation = nextMessages.slice(-10).map((item) => ({
        role: item.role,
        content: item.content,
      }));

      const aiReply = apiReady ? await fetchAIReply(recentConversation) : null;
      const reply = aiReply || getLocalResponse(userText);

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I could not reach the AI service right now. I can still help with portfolio info, or you can retry. If this keeps happening, check your Groq key and restart the dev server.",
        },
      ]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        type="button"
        className="chatbot-toggle"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <FiX /> : <FiMessageSquare />}
      </button>

      {isOpen && (
        <section className="chatbot-panel" aria-label="Portfolio chatbot">
          <header className="chatbot-header">
            <h3>Portfolio Assistant</h3>
            <p>{apiReady ? "Groq AI mode" : "Smart local mode"}</p>
          </header>

          <div className="chatbot-messages" ref={chatBodyRef}>
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`chatbot-msg ${message.role}`}>
                {message.content}
              </div>
            ))}
            {isLoading && <div className="chatbot-msg assistant">Thinking...</div>}
          </div>

          <div className="chatbot-input-wrap">
            <textarea
              rows={2}
              placeholder="Ask about skills, projects, resume..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
            />
            <button type="button" className="chatbot-send" onClick={handleSend} disabled={!canSend}>
              <FiSend />
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export default Chatbot;

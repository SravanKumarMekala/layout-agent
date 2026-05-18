import { useState } from "react";
import layoutData from "./data/layout.json";
import { getSemanticRole } from "./utils/semanticMap";
import axios from "axios";

function App() {
  const [layout, setLayout] = useState(layoutData);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I can help transform your layout.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");

    try {
      const response = await axios.post(
        "http://localhost:3001/api/chat",
        {
          message: userMessage,
          layout,
        }
      );

      console.log(response.data);

      setLayout(response.data.updatedLayout);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            response.data.explanation ||
            "Transformation completed",
        },
      ]);

    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Transformation failed",
        },
      ]);
    }
  };

  const rootId = layout.rootNodes[0];
  const artboard = layout.nodes[rootId];

  return (
    <div className="h-screen flex bg-[#f5f5f7] text-black">

      {/* LEFT PANEL */}
      <div className="w-1/3 bg-white border-r flex flex-col">

        <div className="p-4 border-b font-bold text-xl">
          Layout Agent
        </div>

        <p className="text-sm text-gray-500 mt-1">
          AI-powered layout transformation assistant
        </p>

        {/* CHAT */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg max-w-[80%] ${msg.role === "user"
                ? "bg-gradient-to-r from-black to-gray-800 text-white shadow-lg ml-auto"
                : "bg-white border shadow-sm text-black"
                }`}
            >
              {msg.content}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 border-t flex gap-2">
          <input
            className="flex-1 border rounded-lg px-3 py-2"
            placeholder="Try: Move headline to top"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={handleSend}
            className="bg-black hover:bg-gray-800 transition text-white px-5 rounded-xl shadow-md"
          >
            Send
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 p-6 overflow-y-auto">

        <h2 className="text-2xl font-bold mb-4">
          Wireframe Preview
        </h2>

        {/* PREVIEW */}
        <div
          className="relative border bg-white mx-auto"
          style={{
            aspectRatio: `${artboard.width}/${artboard.height}`,
            width: "400px",
          }}
        >
          {artboard.children.map((id) => {
            const node = layout.nodes[id];

            return (
              <div
                key={id}
                className="absolute overflow-hidden border border-black text-[10px]"
                style={{
                  left: `${node.nx * 100}%`,
                  top: `${node.ny * 100}%`,
                  width: `${node.nw * 100}%`,
                  height: `${node.nh * 100}%`,
                  background:
                    node.type === "image"
                      ? "rgba(59,130,246,0.3)"
                      : node.type === "text"
                        ? "rgba(234,179,8,0.3)"
                        : "rgba(239,68,68,0.3)",
                }}
              >
                <div className="p-1">
                  {node.name}
                </div>
                <div className="text-[9px] bg-black text-white">
                  {getSemanticRole(node)}
                </div>
              </div>
            );
          })}
        </div>

        {/* JSON */}
        <details className="mt-8">
          <summary className="cursor-pointer text-xl font-bold">
            Layout JSON
          </summary>

          <pre className="bg-black text-green-400 p-4 rounded-lg overflow-auto text-xs mt-4 max-h-[400px]">
            {JSON.stringify(layout, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}

export default App;
// src/pages/chat.jsx
import React, { useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false); // սկզբից փակ է
  const [step, setStep] = useState("form"); // form կամ chat
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() !== "") {
      setMessages([...messages, message]);
      setMessage("");
    }
  };

  return (
    <div className="fixed bottom-4 right-4">
      {/* Նամակի նշան */}
      <button
        onClick={() => {
          setOpen(true);   // բացում է chat պատուհանը
          setStep("form"); // առաջինը ցույց է տալիս ձևը
        }}
        className="bg-blue-600 text-white p-3 rounded-full shadow hover:bg-blue-700"
      >
        ✉️
      </button>

      {/* Եթե բացված է */}
      {open && step === "form" && (
        <div className="mt-2 bg-white shadow-lg p-4 rounded-md w-80">
          <h3 className="font-bold mb-2">Խնդրում ենք լրացնել անհրաժեշտ տվյալները։</h3>
          <input type="text" placeholder="Անուն" className="w-full border rounded p-2 mb-2" />
          <input type="text" placeholder="Ազգանուն" className="w-full border rounded p-2 mb-2" />
          <input type="email" placeholder="✉️ Էլ․ հասցե" className="w-full border rounded p-2 mb-2" />
          <input type="tel" placeholder="☎️ Հեռախոսահամար" className="w-full border rounded p-2 mb-2" />

          <button
            onClick={() => setStep("chat")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
          >
            Սկսել
          </button>
        </div>
      )}

      {open && step === "chat" && (
        <div className="mt-2 bg-white shadow-lg p-4 rounded-md w-80">
          <h3 className="font-bold mb-2">Chat</h3>
          <div className="mb-2 max-h-40 overflow-y-auto border rounded p-2">
            {messages.map((msg, i) => (
              <div key={i} className="mb-1 p-2 bg-gray-100 rounded">{msg}</div>
            ))}
          </div>
          <textarea
            className="w-full border rounded p-2 mb-2"
            placeholder="Գրեք ձեր հաղորդագրությունը..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            Ուղարկել
          </button>
        </div>
      )}
    </div>
  );
}

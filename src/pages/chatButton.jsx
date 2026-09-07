// src/pages/chatButton.jsx
import { useState } from "react";
import { auth, provider, db } from "./firebase-config"; 
import { signInWithPopup } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";


export default function ChatButton() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error(error);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;
    try {
      await addDoc(collection(db, "messages"), {
        text: message,
        user: user.displayName,
        email: user.email,
        createdAt: new Date(),
      });
      setMessage("");
      alert("Namaky pahvel e Firestore-i mej!");
    } catch (error) {
      console.error("Error adding message: ", error);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg"
      >
        💬
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 w-80 h-96 bg-white shadow-xl rounded-lg p-4">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 text-gray-500"
          >
            ✖
          </button>
          <h2 className="text-lg font-bold mb-2">Chat</h2>

          {!user ? (
            <button
              onClick={loginWithGoogle}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Sign in with Google
            </button>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-2">
                Baci {user.displayName}, griq dzer namaky:
              </p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Griq dzer namaky..."
                className="w-full h-40 border rounded p-2"
              />
              <button
                onClick={sendMessage}
                className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
              >
                Gnel
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

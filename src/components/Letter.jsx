
import "./Letter.css";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export default function Letter({ goToMemories }) {
  const fullText = `Today i celebrate YOU the gift heaven sent to our family. 

Thank you for a lifetime of love: for listening when I ranted, defending me, and sharing with me. You’ve been one of my biggest blessing.

I’ve watched you carry so much with grace. You are strength wrapped in softness, and i pray this new year treats you gently.

May joy find you easily, may peace fill your home, and may all your silent prayers become loud testimonies. You deserve soft life, rest, and all the love you give.

I’m proud to call you my sister. The world is brighter because you were born today.

I love you endlessly. Enjoy your day, 🎂✨

Your Sister,  
  Last B❤️
 ❤️❤️`;

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  const textRef = useRef(null);
  const speechRef = useRef(null);

  /* ✍️ TYPING EFFECT */
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 25);

      return () => clearTimeout(timeout);
    }
  }, [index]);

  /* ⏳ AUTO SCROLL */
  useEffect(() => {
    if (textRef.current) {
      textRef.current.scrollTop = textRef.current.scrollHeight;
    }
  }, [text]);

  /* 🎤 VOICE NARRATION */
 useEffect(() => {
  const synth = window.speechSynthesis;

  const speak = () => {
    const voices = synth.getVoices();

    // Try to find a female voice
    const femaleVoice =
      voices.find((voice) =>
        voice.name.toLowerCase().includes("female")
      ) ||
      voices.find((voice) =>
        voice.name.toLowerCase().includes("zira")
      ) || // Windows female voice
      voices.find((voice) =>
        voice.name.toLowerCase().includes("samantha")
      ) || // Mac female voice
      voices.find((voice) =>
        voice.name.toLowerCase().includes("google uk english female")
      ) ||
      voices.find((voice) =>
        voice.lang === "en-US"
      );

    const utterance = new SpeechSynthesisUtterance(fullText);

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.rate = 0.9;
    utterance.pitch = 1.1; // slightly softer tone
    utterance.volume = 1;

    synth.speak(utterance);
  };

  // Some browsers load voices late
  if (speechSynthesis.getVoices().length > 0) {
    speak();
  } else {
    speechSynthesis.onvoiceschanged = speak;
  }

  return () => synth.cancel();
}, []);
  return (
    <div className="letter-page">
      <motion.div
        className="letter-box"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <h2> Happy Birthday My Dearest Sister 💖💞</h2>

        <div className="text-container" ref={textRef}>
          <p className="typing-text">
            {text}
            <span className="cursor">|</span>
          </p>
        </div>

        <button onClick={goToMemories}>
          See Our Memories 📸
        </button>
      </motion.div>
    </div>
  );
}
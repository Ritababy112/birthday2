import { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import "./Surprise.css";

export default function Surprise({ goToHome }) {

  useEffect(() => {
    confetti({
      particleCount: 200,
      spread: 120,
    });
  }, []);

  return (
    <motion.div
      className="surprise"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <h1>🎉 SURPRISE 🎉</h1>
      <p>
      On this day i pray for you, that God grants your earnest heart desires, may your life be a testament of God's goodness in this new age. You're are blessed beyond measures, may God water all that you have planted all these years and may you experience heavy and bountiful harvest, may the favour of God envelope this phase. May your path be made straight and your head lifted above your enemies! May the heavens be open onto you and the confetti of the love of God fall on you. In Jesus name, Amen!!!!
                Great Onize✨

Oyaaaaaa Today Na Your Day Do Shakara💃🏽💁🏽‍♀️🥂
      </p>

      <button className="btn" onClick={goToHome}>
        Back to Home 🏠
      </button>
    </motion.div>
  );
}

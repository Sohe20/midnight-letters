
import { useState } from 'react';
import { motion } from 'framer-motion';
import StarField from '../components/StarField';

function IntroSection({ onOpenLetter }) {
  const [messageVisible, setMessageVisible] = useState(false);


const handleOpen = () => {
  setMessageVisible(true);

  if (window.startMidnightMusic) {
    window.startMidnightMusic();
  }

  if (onOpenLetter) {
    onOpenLetter();
  }
};


  return (
    <section className="intro-section">
      <StarField />

      <div className="moon">
        <div className="moon-glow" />
        <div className="moon-core" />
      </div>

      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <motion.span
          className="intro-eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          A LITTLE SOMETHING FOR YOU
        </motion.span>

        <motion.h1
          className="intro-title serif"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1.2 }}
        >
          Tonight, I have
          <br />
          <span>something for you.</span>
        </motion.h1>

        <motion.p
          className="intro-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.2 }}
        >
          Some feelings are best discovered after midnight.
        </motion.p>

        <motion.button
          className="open-letter-button"
          onClick={handleOpen}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>Open Your Letter</span>
          <span className="button-arrow">↗</span>
        </motion.button>

        {messageVisible && (
          <motion.p
            className="intro-hint"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Your little universe is waiting...
          </motion.p>
        )}
      </motion.div>

      <motion.div
        className="intro-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.5 }}
      >
        MADE WITH LOVE · UNDER THE SAME MOON
      </motion.div>
    </section>
  );
}

export default IntroSection;

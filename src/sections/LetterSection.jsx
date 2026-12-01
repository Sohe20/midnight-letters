
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import StarField from '../components/StarField';
import Envelope from '../components/Envelope';
import Letter from '../components/Letter';

function LetterSection({ onContinue }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;

    setIsOpen(true);

    setTimeout(() => {
      setShowLetter(true);
    }, 850);
  };

  return (
    <motion.section
      className="letter-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <StarField />

      <div className="letter-scene-content">
        <AnimatePresence mode="wait">
          {!showLetter ? (
            <motion.div
              key="envelope"
              className="envelope-scene"
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <motion.p
                className="letter-scene-label"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                A LITTLE SOMETHING, JUST FOR YOU
              </motion.p>

              <Envelope
                isOpen={isOpen}
                onClick={handleOpen}
              />

              <motion.p
                className="envelope-hint"
                animate={{
                  opacity: isOpen ? 0 : [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: isOpen ? 0 : Infinity,
                }}
              >
                {isOpen
                  ? 'Opening your letter...'
                  : 'Click the envelope to open'}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              className="letter-completion"
            >
              <Letter />

              <motion.button
                className="letter-next-button"
                onClick={onContinue}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Discover Little Things
                <span>↗</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

export default LetterSection;

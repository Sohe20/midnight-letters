
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const memories = [
  {
    id: 1,
    number: '01',
    title: 'A Little Reminder',
    subtitle: 'Something to remember',
    message:
      'You are more special than you sometimes realize. Never forget that.',
    symbol: '✧',
  },
  {
    id: 2,
    number: '02',
    title: 'Your Little Magic',
    subtitle: 'Something I adore',
    message:
      'There is something beautiful about the way you turn ordinary moments into memories.',
    symbol: '♡',
  },
  {
    id: 3,
    number: '03',
    title: 'A Secret Wish',
    subtitle: 'Something I hope for',
    message:
      'I hope life gives you a thousand reasons to smile, and that you never run out of dreams.',
    symbol: '☾',
  },
  {
    id: 4,
    number: '04',
    title: 'Just Because',
    subtitle: 'Something from my heart',
    message:
      'No special occasion. No particular reason. Just wanted you to know that you matter so much.',
    symbol: '✦',
  },
];

function MemoryCards() {
  const [openedCards, setOpenedCards] = useState([]);

  const toggleCard = (id) => {
    setOpenedCards((current) =>
      current.includes(id)
        ? current.filter((cardId) => cardId !== id)
        : [...current, id]
    );
  };

  return (
    <div className="memory-grid">
      {memories.map((memory, index) => {
        const isOpened = openedCards.includes(memory.id);

        return (
          <motion.button
            key={memory.id}
            type="button"
            className={`memory-card ${isOpened ? 'is-open' : ''}`}
            onClick={() => toggleCard(memory.id)}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
            whileHover={{ y: -7 }}
            whileTap={{ scale: 0.97 }}
            aria-expanded={isOpened}
          >
            <AnimatePresence mode="wait" initial={false}>
              {!isOpened ? (
                <motion.div
                  key="front"
                  className="memory-card-inner"
                  initial={{ opacity: 0, rotateY: -15 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="memory-number">
                    {memory.number}
                  </span>

                  <span className="memory-symbol">
                    {memory.symbol}
                  </span>

                  <span className="memory-title">
                    {memory.title}
                  </span>

                  <span className="memory-subtitle">
                    {memory.subtitle}
                  </span>

                  <span className="memory-open-label">
                    DISCOVER <span>↗</span>
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="back"
                  className="memory-card-inner memory-card-back"
                  initial={{ opacity: 0, rotateY: -15 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="memory-symbol">
                    {memory.symbol}
                  </span>

                  <p className="memory-message">
                    {memory.message}
                  </p>

                  <span className="memory-close-label">
                    CLOSE
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}

export default MemoryCards;

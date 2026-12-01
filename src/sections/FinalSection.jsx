
import { motion } from 'framer-motion';
import StarField from '../components/StarField';

const memories = [
  {
    id: 1,
    image: '/images/romantic-1.png',
    caption: 'My favorite moment',
    rotation: -7,
  },
  {
    id: 2,
    image: '/images/romantic-2.jpg',
    caption: 'Always you',
    rotation: 5,
  },
  {
    id: 3,
    image: '/images/romantic-3.jpg',
    caption: 'A little piece of forever',
    rotation: -4,
  },
  {
    id: 4,
    image: '/images/romantic-4.jpg',
    caption: 'My favorite smile',
    rotation: 8,
  },
  {
    id: 5,
    image: '/images/romantic-5.png',
    caption: 'You make life beautiful',
    rotation: -6,
  },
  {
    id: 6,
    image: '/images/romantic-6.jpg',
    caption: 'Just a little us',
    rotation: 4,
  },
];

function FinalSection() {
  return (
    <motion.section
      className="final-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      <StarField />

      <div className="final-content">
        <motion.span
          className="final-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          OUR LITTLE UNIVERSE
        </motion.span>

        <motion.h1
          className="final-title serif"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Every moment with you
          <br />
          <span>is my favorite memory.</span>
        </motion.h1>

        <div className="memory-gallery">
          {memories.map((memory, index) => (
            <motion.div
              className="memory-polaroid"
              key={memory.id}
              initial={{
                opacity: 0,
                y: 70,
                scale: 0.85,
                rotate: 0,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: memory.rotation,
              }}
              transition={{
                delay: 0.7 + index * 0.22,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.06,
                rotate: 0,
                y: -8,
                transition: {
                  duration: 0.35,
                },
              }}
            >
              <img
                className="memory-photo"
                src={memory.image}
                alt={memory.caption}
                loading="lazy"
              />

              <p>{memory.caption}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="final-message"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          If I could keep one thing forever,
          it would be every little moment that reminds me of you.
        </motion.p>

        <motion.div
          className="final-heart"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: [1, 1.15, 1, 1.12, 1],
          }}
          transition={{
            opacity: { delay: 2.5, duration: 0.8 },
            scale: {
              delay: 2.5,
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          ♡
        </motion.div>
      </div>
    </motion.section>
  );
}

export default FinalSection;

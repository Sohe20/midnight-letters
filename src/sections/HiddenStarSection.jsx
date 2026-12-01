
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from '../components/StarField';

function HiddenStarSection({ onContinue }) {
  const [discovered, setDiscovered] = useState(false);

  const handleDiscover = () => {
    setDiscovered(true);
  };

  return (
    <section
      className={`hidden-star-section ${
        discovered ? 'star-discovered' : ''
      }`}
    >
      <StarField />

      <motion.div
        className="hidden-star-heading"
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: discovered ? 0 : 1,
          y: 0,
        }}
        transition={{ duration: 0.8 }}
      >
        <span className="hidden-eyebrow">
          A LITTLE SECRET
        </span>

        <h2 className="hidden-title serif">
          Every night has
          <br />
          <span>one special star.</span>
        </h2>

        <p className="hidden-description">
          Somewhere in this sky, something is waiting to be found.
        </p>

        <p className="hidden-hint">
          Take a closer look at the stars...
        </p>
      </motion.div>

      {!discovered && (
        <motion.button
          type="button"
          className="secret-star"
          aria-label="Discover the hidden star"
          onClick={handleDiscover}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.5 }}
          whileHover={{ scale: 1.7, opacity: 1 }}
          whileTap={{ scale: 0.8 }}
        >
          ✦
        </motion.button>
      )}

      <AnimatePresence>
        {discovered && (
          <>
            <motion.div
              className="star-discovery-glow"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{
                opacity: [0, 1, 0.6],
                scale: [0.2, 1.5, 2.5],
              }}
              transition={{ duration: 1.5 }}
            />

            <motion.div
              className="star-message"
              initial={{
                opacity: 0,
                y: 35,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                delay: 0.7,
                duration: 1,
                ease: 'easeOut',
              }}
            >
              <span className="discovered-symbol">
                ✦
              </span>

              <span className="discovered-eyebrow">
                YOU FOUND MY LITTLE SECRET
              </span>

              <h2 className="discovered-title serif">
                If I could give you
                <br />
                one thing...
              </h2>

              <p className="discovered-message">
                I'd give you the ability to see yourself
                through my eyes, even for just a moment.
              </p>

              <p className="discovered-message">
                Then you'd understand why you shine
                brighter than every star in this sky.
              </p>

              <div className="discovered-signature serif">
                Always my favorite star. ♡
              </div>

              <motion.button
                type="button"
                className="hidden-continue-button"
                onClick={onContinue}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                One Last Surprise
                <span>↗</span>
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

export default HiddenStarSection;

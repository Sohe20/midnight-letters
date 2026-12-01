
import { motion } from 'framer-motion';
import StarField from '../components/StarField';
import MemoryCards from '../components/MemoryCards';

function LittleThingSection({ onContinue }) {
  return (
    <section className="little-things-section">
      <StarField />

      <div className="little-things-content">
        <motion.div
          className="little-things-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="little-eyebrow">
            THE LITTLE THINGS THAT MATTER
          </span>

          <h2 className="little-title serif">
            A few things
            <br />
            <span>you should know.</span>
          </h2>

          <p className="little-description">
            Not every beautiful thing needs a big explanation.
            <br />
            Some are hidden in the smallest details.
          </p>
        </motion.div>

        <MemoryCards />

        <motion.button
          className="little-continue-button"
          onClick={onContinue}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>There's More For You</span>
          <span>↗</span>
        </motion.button>
      </div>

      <div className="little-footer">
        EVERY LITTLE THING HAS A STORY
      </div>
    </section>
  );
}

export default LittleThingSection;

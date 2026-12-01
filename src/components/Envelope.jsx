
import { motion } from 'framer-motion';

function Envelope({ isOpen, onClick }) {
  return (
    <motion.div
      className={`envelope-container ${isOpen ? 'opened' : ''}`}
      onClick={onClick}
      whileHover={!isOpen ? { y: -8 } : {}}
      transition={{ duration: 0.4 }}
    >
      <div className="envelope">
        <div className="envelope-back" />

        <div className="envelope-paper">
          <div className="paper-preview">
            <span className="paper-small-title">A LETTER FOR YOU</span>
            <span className="paper-heart">♡</span>
          </div>
        </div>

        <div className="envelope-front" />

        <motion.div
          className="envelope-flap"
          animate={{
            rotateX: isOpen ? 180 : 0,
          }}
          transition={{
            duration: 0.9,
            ease: [0.65, 0, 0.35, 1],
          }}
        />

        <motion.div
          className="wax-seal"
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.5 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <span>H</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Envelope;

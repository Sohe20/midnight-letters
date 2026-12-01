
import { motion } from 'framer-motion';

function Letter() {
  return (
    <motion.article
      className="letter-paper"
      initial={{ opacity: 0, y: 80, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="letter-top">
        <span>THE MIDNIGHT LETTERS</span>
        <span>NO. 001</span>
      </div>

      <div className="letter-divider" />

      <h2 className="letter-heading">
        To the girl who makes
        <br />
        ordinary moments beautiful.
      </h2>

      <div className="letter-body">
        <p>My dearest,</p>

        <p>
          I don't think you realize how many little things about you
          make my days brighter.
        </p>

        <p>
          It's in the way you talk about your day, the little details
          you remember, and the way even an ordinary conversation
          can become my favorite part of the day.
        </p>

        <p>
          I wanted to create something that you could open whenever
          you need a reminder of how special you are to me.
        </p>

        <p>
          Not because I need a special occasion to tell you,
          but because some feelings deserve their own little place
          in the world.
        </p>

        <p className="letter-ending">
          If I could choose one little moment to keep forever,
          I'd choose another moment with you.
        </p>
      </div>

      <div className="letter-signature">
        <span>With all my heart,</span>
        <strong>Yours, always ♡</strong>
      </div>

      <div className="letter-footer">
        WRITTEN UNDER THE SAME MOON
      </div>
    </motion.article>
  );
}

export default Letter;

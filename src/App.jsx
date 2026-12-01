
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import IntroSection from './sections/IntroSection';
import LetterSection from './sections/LetterSection';
import LittleThingSection from './sections/LittleThingSection';
import HiddenStarSection from './sections/HiddenStarSection';
import FinalSection from './sections/FinalSection';

import MusicToggle from './components/MusicToggle';

function App() {
  const [currentScene, setCurrentScene] = useState('intro');

  return (
    <main>
      <MusicToggle />

      <AnimatePresence mode="wait">
        {currentScene === 'intro' && (
          <IntroSection
            key="intro"
            onOpenLetter={() => setCurrentScene('letter')}
          />
        )}

        {currentScene === 'letter' && (
          <LetterSection
            key="letter"
            onContinue={() => setCurrentScene('little-things')}
          />
        )}

        {currentScene === 'little-things' && (
          <LittleThingSection
            key="little-things"
            onContinue={() => setCurrentScene('hidden-star')}
          />
        )}

        {currentScene === 'hidden-star' && (
          <HiddenStarSection
            key="hidden-star"
            onContinue={() => setCurrentScene('final')}
          />
        )}

        {currentScene === 'final' && (
          <FinalSection key="final" />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;

import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import PhotoGallery from './components/PhotoGallery';
import PoemGenerator from './components/PoemGenerator';
import Wishes from './hassin/Wishes';
import Footer from './components/Footer';

// SpeakerWaveIcon (when playing) - from Heroicons
const SpeakerWaveIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
  </svg>
);

// SpeakerXMarkIcon (when paused) - from Heroicons
const SpeakerXMarkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25M12.75 15v-6.382m0 0a3.375 3.375 0 0 0-3.375-3.375H6.75l-4.72 4.72a.75.75 0 0 0 0 1.06l4.72 4.72H9.375a3.375 3.375 0 0 0 3.375-3.375Z" />
  </svg>
);


const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Attempt to play music when the component mounts.
    // This might be blocked by browser autoplay policies.
    const playPromise = audioRef.current?.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(error => {
          // Autoplay was prevented. User will need to click the button.
          console.log("Autoplay was prevented. User interaction is needed.");
          setIsPlaying(false);
        });
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="bg-gradient-to-b from-pink-100 to-rose-200 min-h-screen text-gray-800">
      <main className="container mx-auto p-4 max-w-lg">
        <Header />
        <Introduction />
        <PhotoGallery />
        <PoemGenerator />
        <Wishes />
        <Footer />
      </main>

      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Royalty-free music
        loop
      />

      <button
        onClick={toggleMusic}
        className="fixed bottom-4 right-4 bg-rose-500 text-white p-3 rounded-full shadow-lg z-10 hover:bg-rose-600 transition-transform transform hover:scale-110 focus:outline-none"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <SpeakerWaveIcon className="w-6 h-6" /> : <SpeakerXMarkIcon className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default App;
import React, { useState, useRef, useEffect } from "react";
import type { GameProgress, GameConfig } from "../types/index";
import { updateEggFound, initializeGame } from "../utils/dataSync";
import gsap from "gsap";

interface PlayerGameProps {
  config: GameConfig;
  onBack: () => void;
}

const PlayerGame: React.FC<PlayerGameProps> = ({ config, onBack }) => {
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [celebration, setCelebration] = useState(false);
  const riddleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const eggCounterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newProgress = initializeGame(config);
    setProgress(newProgress);

    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "cubic.out" }
    );
  }, [config]);

  const handleFoundEgg = () => {
    if (!progress) return;

    const updated = updateEggFound(progress, progress.currentEggIndex);

    // Premium celebration animation
    gsap.to(cardRef.current, {
      scale: 1.1,
      duration: 0.4,
      yoyo: true,
      repeat: 4,
      ease: "elastic.out(1, 0.5)",
    });

    // Update progress bar
    gsap.to(progressBarRef.current, {
      width: `${((updated.eggs.filter(e => e.found).length) / config.totalEggs) * 100}%`,
      duration: 0.6,
      ease: "power2.out",
    });

    createConfetti();

    setShowHint(false);
    setCelebration(true);

    setTimeout(() => {
      if (updated.currentEggIndex < updated.eggs.length - 1) {
        const nextProgress = { ...updated, currentEggIndex: updated.currentEggIndex + 1 };
        setProgress(nextProgress);
        setCelebration(false);

        gsap.fromTo(
          riddleRef.current,
          { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "cubic.out" }
        );
      } else {
        setTimeout(() => {
          showGameComplete();
        }, 1500);
      }
    }, 2000);
  };

  const createConfetti = () => {
    for (let i = 0; i < 60; i++) {
      const confetti = document.createElement("div");
      confetti.className = "fixed pointer-events-none font-black text-3xl";
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.top = "-20px";
      confetti.style.zIndex = "9999";
      confetti.innerHTML = `<div>${["🥚", "✨", "🎉", "⭐", "💕"][Math.floor(Math.random() * 5)]}</div>`;
      document.body.appendChild(confetti);

      gsap.to(confetti, {
        y: window.innerHeight + 50,
        x: (Math.random() - 0.5) * 400,
        rotation: Math.random() * 720,
        opacity: 0,
        duration: 3 + Math.random() * 2,
        ease: "power1.inOut",
        onComplete: () => confetti.remove(),
      });
    }
  };

  const showGameComplete = () => {
    const completeDiv = document.createElement("div");
    completeDiv.className =
      "fixed inset-0 flex items-center justify-center backdrop-blur-xl bg-black/60 z-50";
    const eggsCount = progress?.config.totalEggs || 0;
    completeDiv.innerHTML = `
      <div class="text-center px-6">
        <div class="text-9xl mb-6 filter drop-shadow-2xl animate-bounce-custom">🎊</div>
        <h1 class="text-6xl font-black text-white mb-4 gradient-text-premium">Hunt Complete!</h1>
        <p class="text-2xl text-gray-300 mb-2">You found all ${eggsCount} eggs!</p>
        <p class="text-gray-400 mb-10 text-lg">What an amazing adventure together! 💕</p>
        <button id="backToHomeBtn" class="btn-premium btn-primary px-12 py-5 text-lg">
          🏠 Back Home
        </button>
      </div>
    `;
    document.body.appendChild(completeDiv);
    
    // Add event listener for back button
    const backBtn = completeDiv.querySelector("#backToHomeBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.location.hash = "#home";
      });
    }
    
    gsap.fromTo(
      completeDiv,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "cubic.out" }
    );
  };

  if (!progress)
    return <div className="text-white text-center mt-20">Loading hunt...</div>;

  const currentRiddle = progress.config.riddles[progress.currentEggIndex];
  const eggsFound = progress.eggs.filter((e) => e.found).length;
  const progressPercent = (eggsFound / progress.config.totalEggs) * 100;

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-900 relative overflow-hidden">
      {/* Premium background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 left-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph-2"></div>
      </div>

      <div className="relative z-10 px-4 md:px-8 py-12">
        {/* Header */}
        <div className="max-w-2xl mx-auto mb-8">
          <button
            onClick={onBack}
            className="mb-10 px-6 py-3 rounded-full glass-premium hover:bg-white/20 transition-all duration-300 text-gray-300 hover:text-white flex items-center gap-2 font-medium text-lg hover:gap-4"
          >
            ← Back
          </button>

          <div className="flex justify-between items-start gap-8 mb-12">
            <div>
              <h1 className="text-5xl md:text-6xl font-black gradient-text-premium tracking-tighter">
                The Hunt
              </h1>
            </div>

            {/* Egg Counter */}
            <div
              ref={eggCounterRef}
              className="glass-premium rounded-2xl px-6 py-4 text-right"
            >
              <div className="text-sm text-gray-400 font-medium">Eggs Found</div>
              <div className="text-5xl font-black gradient-text-premium">
                {eggsFound}/{progress.config.totalEggs}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden border border-white/20">
            <div
              ref={progressBarRef}
              className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Main Game Card */}
        <div className="max-w-2xl mx-auto">
          <div
            ref={cardRef}
            className="glass-premium rounded-3xl p-12 md:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5"></div>

            <div className="relative z-10">
              {/* Egg Icon */}
              <div className="text-center mb-12">
                <div className="text-9xl mb-6 inline-block animate-bounce-custom filter drop-shadow-2xl">
                  🥚
                </div>
                <p className="text-gray-300 text-xl font-medium">
                  Challenge #{progress.currentEggIndex + 1} of {progress.config.totalEggs}
                </p>
              </div>

              {/* Location Hint */}
              <div className="bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 border border-emerald-500/30 rounded-2xl p-6 mb-12 text-center">
                <p className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">Location</p>
                <p className="text-3xl font-black text-emerald-300">{currentRiddle.location}</p>
              </div>

              {/* Riddle Text */}
              <div ref={riddleRef} className="mb-12 text-center">
                <p className="text-2xl md:text-3xl leading-relaxed text-white font-medium italic">
                  "{currentRiddle.mainClue}"
                </p>
              </div>

              {/* Help System */}
              {!celebration && (
                <div className="mb-10">
                  {!showHint ? (
                    <button
                      onClick={() => {
                        setShowHint(true);
                        gsap.fromTo(
                          ".hint-reveal",
                          { opacity: 0, y: 20, scale: 0.9 },
                          { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "cubic.out" }
                        );
                      }}
                      className="btn-premium btn-primary w-full text-lg py-5"
                    >
                      💡 Get a Hint
                    </button>
                  ) : (
                    <div className="hint-reveal bg-gradient-to-br from-amber-500/20 to-orange-500/15 border border-amber-500/30 rounded-2xl p-8">
                      <p className="text-white text-center font-bold text-lg leading-relaxed">
                        "{currentRiddle.helpClue}"
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              {!celebration && (
                <div className="grid grid-cols-2 gap-6">
                  <button
                    onClick={handleFoundEgg}
                    className="btn-premium btn-success text-lg py-5"
                  >
                    ✓ Found It!
                  </button>
                  <button
                    onClick={() => setShowHint(false)}
                    className="btn-premium bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white text-lg py-5"
                  >
                    🔍 Keep Hunting
                  </button>
                </div>
              )}

              {/* Celebration */}
              {celebration && (
                <div className="text-center py-8">
                  <div className="text-8xl mb-6 animate-bounce-custom">🎉</div>
                  <p className="text-3xl font-black text-white mb-3">Egg Found!</p>
                  <p className="text-gray-300 text-lg">Moving to next challenge...</p>
                </div>
              )}
            </div>
          </div>

          {/* Progress Grid */}
          <div className="mt-16 grid grid-cols-3 md:grid-cols-5 gap-3">
            {progress.eggs.map((egg, idx) => (
              <div
                key={idx}
                className={`group cursor-pointer flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 ${
                  egg.found
                    ? "glass-premium border border-emerald-500/50 bg-emerald-500/20 shadow-lg shadow-emerald-500/20"
                    : "glass-premium border border-white/20"
                }`}
              >
                <div className="text-3xl group-hover:scale-125 transition-transform duration-300">
                  {egg.found ? "🥚" : "🔍"}
                </div>
                <span className="text-xs text-gray-400 font-medium">#{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerGame;

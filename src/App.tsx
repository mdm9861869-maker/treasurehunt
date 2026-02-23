import React, { useState, useEffect, useRef } from "react";
import AdminDashboard from "./components/AdminDashboard";
import PlayerGame from "./components/PlayerGame";
import type { GameConfig } from "./types/index";
import { loadConfig } from "./utils/dataSync";
import gsap from "gsap";

type AppPage = "home" | "admin" | "play";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppPage>("home");
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(loadConfig());
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const eggRef = useRef<HTMLDivElement>(null);
  const adminCardRef = useRef<HTMLDivElement>(null);
  const gameCardRef = useRef<HTMLDivElement>(null);

  // Hash-based routing for separate admin and play areas
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "home";
      if (hash === "admin" || hash === "play" || hash === "home") {
        setCurrentPage(hash as AppPage);
      } else {
        setCurrentPage("home");
      }
      // Reload config from localStorage (for sync between tabs)
      setGameConfig(loadConfig());
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Initial load
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === "home" && titleRef.current) {
      // Sophisticated title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: -80, rotateX: 90 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "cubic.out", delay: 0.2 }
      );

      // Bouncing egg
      gsap.fromTo(
        eggRef.current,
        { scale: 0, opacity: 0, rotateZ: -180 },
        { scale: 1, opacity: 1, rotateZ: 0, duration: 1, ease: "elastic.out(1, 0.5)", delay: 0.3 }
      );

      // Cards animation - sophisticated entrance
      const cards = [adminCardRef.current, gameCardRef.current];
      gsap.fromTo(
        cards,
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.3,
          ease: "cubic.out",
          delay: 0.5,
        }
      );

      // Add hover effects to cards
      [adminCardRef.current, gameCardRef.current].forEach((card) => {
        if (!card) return;
        
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -15,
            boxShadow: "0 30px 80px rgba(59, 130, 246, 0.5)",
            duration: 0.4,
            overwrite: "auto",
          });
        });
        
        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            boxShadow: "0 8px 32px rgba(31, 38, 135, 0.37)",
            duration: 0.4,
            overwrite: "auto",
          });
        });
      });
    }
  }, [currentPage]);

  const handleAdminDeploy = (config: GameConfig) => {
    setGameConfig(config);
    window.location.hash = "#home";
  };

  const handleStartGame = () => {
    if (gameConfig) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.4,
        onComplete: () => {
          window.location.hash = "#play";
        },
      });
    }
  };

  const handleBackToHome = () => {
    window.location.hash = "#home";
  };

  return (
    <>
      {currentPage === "home" && (
        <div ref={containerRef} className="min-h-screen w-full relative overflow-hidden">
          {/* Animated gradient background */}
          <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 z-0"></div>

          {/* Premium blur elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 morph"></div>
            <div className="absolute -bottom-1/3 -left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph-2"></div>
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-4 md:px-8 py-16">
            {/* Hero Section */}
            <div className="text-center mb-20 max-w-4xl mx-auto">
              {/* Animated egg */}
              <div ref={eggRef} className="mb-12 inline-block perspective">
                <div className="text-9xl md:text-10xl filter drop-shadow-2xl animate-bounce-custom">
                  🥚
                </div>
              </div>

              {/* Premium title */}
              <h1
                ref={titleRef}
                className="text-6xl md:text-8xl font-black mb-8 gradient-text-premium tracking-tighter leading-tight"
              >
                Treasure Hunt
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light tracking-wide">
                Create magical moments together
              </p>

              <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
                Design an enchanting Easter egg adventure. Hide eggs around your home, create clever riddles, and share the magic with someone special. 💕
              </p>
            </div>

            {/* Cards Section */}
            <div className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-12 mb-20">
              {/* Admin Card */}
              <div
                ref={adminCardRef}
                onClick={() => window.location.hash = "#admin"}
                className="relative group cursor-pointer"
              >
                <div className="glass-premium rounded-3xl p-12 relative overflow-hidden transition-all duration-500 h-full flex flex-col justify-between">
                  {/* Background gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-7xl mb-8 group-hover:scale-125 transition-transform duration-500 inline-block">
                      👤
                    </div>

                    <h2 className="text-4xl font-black mb-4 text-white line-animate">
                      Admin Setup
                    </h2>

                    <p className="text-gray-300 mb-8 leading-relaxed text-lg font-light">
                      Configure your treasure hunt, set the number of eggs, and let our system generate clever location-based riddles automatically.
                    </p>

                    <button className="btn-premium btn-primary w-full">
                      Begin Configuration
                    </button>
                  </div>
                </div>
              </div>

              {/* Player Card */}
              <div
                ref={gameCardRef}
                onClick={handleStartGame}
                className="relative group cursor-pointer"
              >
                <div
                  className={`glass-premium rounded-3xl p-12 relative overflow-hidden transition-all duration-500 h-full flex flex-col justify-between ${
                    !gameConfig ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {/* Background gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-7xl mb-8 group-hover:scale-125 transition-transform duration-500 inline-block">
                      🎮
                    </div>

                    <h2 className="text-4xl font-black mb-4 text-white line-animate">
                      Play Hunt
                    </h2>

                    <p className="text-gray-300 mb-8 leading-relaxed text-lg font-light">
                      {gameConfig
                        ? `Start your adventure and find all ${gameConfig.totalEggs} hidden eggs scattered around your home!`
                        : "Awaiting hunt deployment"}
                    </p>

                    <button
                      disabled={!gameConfig}
                      className={`btn-premium w-full ${
                        gameConfig
                          ? "btn-success"
                          : "bg-gray-600 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {gameConfig ? "Start Adventure" : "No Hunt Available"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="w-full max-w-4xl mx-auto">
              <div className="glass-premium rounded-3xl p-12">
                <h3 className="text-3xl font-black mb-12 text-center gradient-text-premium">
                  The Journey
                </h3>

                <div className="grid md:grid-cols-4 gap-8">
                  {[
                    { emoji: "⚙️", title: "Setup", desc: "Configure your hunt" },
                    { emoji: "🎯", title: "Generate", desc: "Create riddles" },
                    { emoji: "📍", title: "Hide", desc: "Place the eggs" },
                    { emoji: "🎉", title: "Share", desc: "Start adventure" },
                  ].map((step, idx) => (
                    <div
                      key={idx}
                      className="stagger-item-1 text-center group"
                      style={{ "--delay": (idx * 0.2).toString() } as any}
                    >
                      <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">
                        {step.emoji}
                      </div>
                      <h4 className="font-bold text-white mb-2 text-lg">{step.title}</h4>
                      <p className="text-gray-400 text-sm font-light">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-16 text-gray-500">
              <p className="text-sm font-light">Crafted with premium design and dedication</p>
            </div>
          </div>
        </div>
      )}

      {currentPage === "admin" && (
        <AdminDashboard onConfigDeploy={handleAdminDeploy} />
      )}

      {currentPage === "play" && gameConfig && (
        <PlayerGame config={gameConfig} onBack={handleBackToHome} />
      )}
    </>
  );
};

export default App;

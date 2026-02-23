import React, { useState, useRef, useEffect } from "react";
import type { GameConfig } from "../types/index";
import { generateRiddles, generateAdminInsructions } from "../utils/riddleEngine";
import { saveConfig, exportConfig } from "../utils/dataSync";
import gsap from "gsap";

interface AdminDashboardProps {
  onConfigDeploy: (config: GameConfig) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onConfigDeploy }) => {
  const [numEggs, setNumEggs] = useState(3);
  const [selectedRooms, setSelectedRooms] = useState<string[]>(["Living Room", "Kitchen"]);
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [instructions, setInstructions] = useState<string[]>([]);
  const [showInstructions, setShowInstructions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const instructionsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: -100, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "cubic.out" }
      );
    }

    // Animate background
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 }
    );
  }, []);

  const handleRoomToggle = (room: string) => {
    setSelectedRooms((prev) =>
      prev.includes(room)
        ? prev.filter((r) => r !== room)
        : [...prev, room]
    );
  };

  const handleGenerateConfig = () => {
    if (selectedRooms.length === 0) {
      alert("Please select at least one room!");
      return;
    }

    const newConfig: GameConfig = {
      totalEggs: numEggs,
      eggLocations: selectedRooms,
      riddles: generateRiddles(numEggs, selectedRooms),
      createdAt: new Date().toISOString(),
    };

    setConfig(newConfig);
    const adminInstructions = generateAdminInsructions(newConfig.riddles);
    setInstructions(adminInstructions);

    gsap.fromTo(
      instructionsRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "cubic.out" }
    );
  };

  const handleDeploy = () => {
    if (!config) return;
    saveConfig(config);

    gsap.to(containerRef.current, {
      scale: 1.02,
      duration: 0.3,
      yoyo: true,
      repeat: 2,
      onComplete: () => {
        onConfigDeploy(config);
      },
    });
  };

  const handleDownloadConfig = () => {
    if (!config) return;
    const jsonStr = exportConfig(config);
    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(jsonStr));
    element.setAttribute("download", `treasure-hunt-config-${new Date().toISOString().split("T")[0]}.json`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Premium animation background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph"></div>
        <div className="absolute -bottom-1/3 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 morph-2"></div>
      </div>

      <div className="relative z-10 px-4 md:px-8 py-16">
        {/* Back Button */}
        <button
          onClick={() => {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.4,
              onComplete: () => (window.location.hash = "#home"),
            });
          }}
          className="mb-12 px-6 py-3 rounded-full glass-premium hover:glass-premium transition-all duration-300 text-gray-300 hover:text-white flex items-center gap-2 text-lg font-medium hover:gap-4"
        >
          ← Back
        </button>

        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1
              ref={titleRef}
              className="text-6xl md:text-7xl font-black mb-6 gradient-text-premium tracking-tighter"
            >
              Setup Your Hunt
            </h1>
            <p className="text-gray-400 text-lg font-light">Create the perfect adventure</p>
          </div>

          {/* Configuration Section */}
          <div className="glass-premium rounded-3xl p-12 mb-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/5"></div>

            <div className="relative z-10">
              {/* Eggs Control */}
              <div className="mb-16">
                <div className="flex justify-between items-center mb-6">
                  <label className="text-white font-black text-2xl">Number of Eggs</label>
                  <div className="text-5xl font-black gradient-text-premium">{numEggs}</div>
                </div>

                <input
                  type="range"
                  min="1"
                  max="10"
                  value={numEggs}
                  onChange={(e) => setNumEggs(parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full appearance-none cursor-pointer accent-blue-500"
                  style={{
                    background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(168, 85, 247) ${
                      (numEggs / 10) * 100
                    }%, rgb(55, 65, 81) ${(numEggs / 10) * 100}%, rgb(55, 65, 81) 100%)`,
                  }}
                />

                <div className="flex justify-between text-gray-400 mt-4 text-sm font-medium">
                  <span>🥚 Minimum</span>
                  <span>🥚 Maximum</span>
                </div>
              </div>

              {/* Rooms Selection */}
              <div className="mb-12">
                <label className="text-white font-black text-2xl mb-6 block">Select Locations</label>
                <div className="grid md:grid-cols-2 gap-6">
                  {["Living Room", "Kitchen"].map((room) => (
                    <button
                      key={room}
                      onClick={() => handleRoomToggle(room)}
                      className={`relative py-6 px-8 rounded-2xl font-bold text-xl transition-all duration-300 overflow-hidden group ${
                        selectedRooms.includes(room)
                          ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/50"
                          : "glass-premium text-gray-300 hover:text-white"
                      }`}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        {room === "Living Room" ? "🛋️" : "🍽️"} {room}
                        {selectedRooms.includes(room) && " ✓"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateConfig}
                className="btn-premium btn-primary w-full text-lg py-5"
              >
                ✨ Generate Riddles
              </button>
            </div>
          </div>

          {/* Instructions Display */}
          {config && instructions.length > 0 && (
            <div
              ref={instructionsRef}
              className="glass-premium rounded-3xl p-12 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/5"></div>

              <div className="relative z-10">
                <button
                  onClick={() => setShowInstructions(!showInstructions)}
                  className="w-full flex justify-between items-center mb-8 hover:opacity-80 transition"
                >
                  <h2 className="text-3xl font-black gradient-text-premium">📋 Hide These Eggs</h2>
                  <div
                    className="text-3xl transition-all duration-300"
                    style={{
                      transform: showInstructions ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </div>
                </button>

                {showInstructions && (
                  <div className="space-y-4 mb-8 max-h-96 overflow-y-auto">
                    {instructions.map((instruction, idx) => (
                      <div
                        key={idx}
                        className="glass-premium rounded-xl p-6 text-gray-200 font-mono text-sm whitespace-pre-wrap hover:bg-white/10 transition-all"
                      >
                        {instruction}
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="grid md:grid-cols-2 gap-6 mt-10">
                  <button
                    onClick={handleDeploy}
                    className="btn-premium btn-success text-lg py-5"
                  >
                    🚀 Deploy Hunt
                  </button>
                  <button
                    onClick={handleDownloadConfig}
                    className="btn-premium btn-secondary text-lg py-5"
                  >
                    📥 Download Config
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

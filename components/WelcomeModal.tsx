"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Atom, Beaker, Zap } from 'lucide-react';

interface WelcomeModalProps {
    onStart: () => void;
    onSkip: () => void;
}

export default function WelcomeModal({ onStart, onSkip }: WelcomeModalProps) {
    return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-panel p-8 max-w-xl border-2 border-neon-green/30 shadow-[0_0_50px_rgba(0,255,100,0.3)]"
            >
                <div className="text-center">
                    {/* Title */}
                    <motion.div
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        className="mb-6"
                    >
                        <Atom className="w-16 h-16 mx-auto text-neon-green mb-4 animate-spin-slow" />
                        <h1 className="text-4xl font-bold text-neon-green mb-2">
                            Welcome to Chemistry Lab! 🧪
                        </h1>
                        <p className="text-lg text-white/80">
                            Your Interactive Virtual Laboratory
                        </p>
                    </motion.div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="text-center">
                            <Beaker className="w-8 h-8 mx-auto text-neon-blue mb-2" />
                            <p className="text-sm text-white/70">18+ Reactions</p>
                        </div>
                        <div className="text-center">
                            <Zap className="w-8 h-8 mx-auto text-yellow-400 mb-2" />
                            <p className="text-sm text-white/70">Real-time Animation</p>
                        </div>
                        <div className="text-center">
                            <Atom className="w-8 h-8 mx-auto text-purple-400 mb-2" />
                            <p className="text-sm text-white/70">Educational Info</p>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/90 mb-6 leading-relaxed">
                        Create chemical reactions by <span className="text-neon-blue font-bold">connecting elements</span> together.
                        Watch particles flow, see reactions occur, and learn chemistry through interactive experimentation!
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={onStart}
                            className="px-8 py-3 bg-neon-green/20 hover:bg-neon-green/30 border-2 border-neon-green rounded-lg text-neon-green font-bold transition-all shadow-[0_0_20px_rgba(0,255,100,0.2)] hover:shadow-[0_0_30px_rgba(0,255,100,0.4)]"
                        >
                            Start Tutorial 🚀
                        </button>
                        <button
                            onClick={onSkip}
                            className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/30 rounded-lg text-white/70 transition-all"
                        >
                            Skip
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

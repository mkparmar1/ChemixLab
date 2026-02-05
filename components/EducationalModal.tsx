"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Reaction } from '@/data/reactions';
import { X, Atom } from 'lucide-react';

interface EducationalModalProps {
    reaction: Reaction;
    onClose: () => void;
}

export default function EducationalModal({ reaction, onClose }: EducationalModalProps) {
    // Simplified logic to visualize bonds
    // We'll just animate two circles coming together for now as a generic proxy

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-[600px] h-[400px] bg-lab-panel border border-neon-blue rounded-2xl shadow-2xl neon-shadow-blue overflow-hidden relative flex flex-col"
            >
                {/* Header */}
                <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-white/5">
                    <h2 className="text-white font-bold flex items-center gap-2">
                        <span className="text-neon-blue">MOLECULAR VIEW</span> // {reaction.name}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 flex">
                    {/* Left: Animation Stage */}
                    <div className="w-2/3 bg-black/20 relative flex items-center justify-center border-r border-white/10">
                        {/* Background Grid */}
                        <div className="absolute inset-0 opacity-20"
                            style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                        />

                        {/* Animation */}
                        <div className="relative w-64 h-64 flex items-center justify-center">
                            <motion.div
                                animate={{
                                    x: [-50, 0, 0, -50],
                                    opacity: [1, 1, 0, 0],
                                    scale: [1, 1, 0.5, 0.5]
                                }}
                                transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.8, 1] }}
                                className="absolute w-12 h-12 rounded-full border-2 border-neon-blue flex items-center justify-center bg-neon-blue/20"
                            >
                                <span className="text-xs font-bold text-neon-blue">{reaction.inputs[0]}</span>
                            </motion.div>

                            <motion.div
                                animate={{
                                    x: [50, 0, 0, 50],
                                    opacity: [1, 1, 0, 0],
                                    scale: [1, 1, 0.5, 0.5]
                                }}
                                transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.8, 1] }}
                                className="absolute w-12 h-12 rounded-full border-2 border-neon-green flex items-center justify-center bg-neon-green/20"
                            >
                                <span className="text-xs font-bold text-neon-green">{reaction.inputs[1] || reaction.inputs[0]}</span>
                            </motion.div>

                            {/* Product Formed */}
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                    scale: [0, 1.5, 1.5, 0],
                                    opacity: [0, 1, 1, 0]
                                }}
                                transition={{ duration: 4, repeat: Infinity, times: [0.4, 0.6, 0.8, 1] }}
                                className="absolute w-24 h-24 rounded-full border-4 border-neon-purple flex items-center justify-center bg-neon-purple/20 shadow-[0_0_30px_#bd00ff]"
                            >
                                <span className="text-xl font-bold text-white shadow-black drop-shadow-lg">{reaction.products[0]}</span>
                            </motion.div>

                            {/* Flash */}
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 4, times: [0.5, 0.55, 0.6], repeat: Infinity }}
                                className="absolute inset-0 bg-white blur-xl"
                            />
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="w-1/3 p-6 flex flex-col gap-4">
                        <div>
                            <label className="text-xs text-gray-500 uppercase tracking-wider font-bold">Equation</label>
                            <div className="text-sm font-mono text-neon-green bg-black/40 p-2 rounded border border-white/5 mt-1">
                                {reaction.inputs.join(' + ')} → {reaction.products.join(' + ')}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs text-gray-500 uppercase tracking-wider font-bold">Process</label>
                            <p className="text-gray-300 text-sm mt-1 leading-relaxed">
                                Atoms collide with sufficient energy to break existing bonds. New bonds form to create <span className="text-neon-purple font-bold">{reaction.products[0]}</span>, releasing energy in the process.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

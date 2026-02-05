"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, XCircle, Lightbulb, AlertTriangle, Sparkles } from 'lucide-react';
import { Reaction } from '@/data/reactions';

interface ReactionDetailModalProps {
    reaction: Reaction;
    onClose: () => void;
}

export default function ReactionDetailModal({ reaction, onClose }: ReactionDetailModalProps) {
    const details = reaction.details;

    if (!details) {
        // Fallback for reactions without detailed info
        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[60] backdrop-blur-sm" onClick={onClose}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={(e) => e.stopPropagation()}
                    className="glass-panel p-6 max-w-lg border-2 border-neon-blue/30 relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl"
                    >
                        ×
                    </button>
                    <h2 className="text-2xl font-bold text-neon-green mb-4">{reaction.name}</h2>
                    <p className="text-white/80">{reaction.description}</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] backdrop-blur-sm p-4" onClick={onClose}>
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar border-2 border-neon-green/30 relative rounded-lg"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl font-bold z-10"
                    title="Close"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-neon-green mb-2">{reaction.name}</h2>
                    <div className="text-lg font-mono text-neon-blue mb-3">
                        {reaction.inputs.join(' + ')} → {reaction.products.join(' + ')}
                    </div>
                    <p className="text-white/80 leading-relaxed">{reaction.description}</p>
                </div>

                {/* Advantages */}
                <div className="mb-5">
                    <h3 className="text-xl font-bold text-green-400 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" /> Advantages
                    </h3>
                    <ul className="space-y-2">
                        {details.advantages.map((adv, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-white/80">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>{adv}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Disadvantages */}
                <div className="mb-5">
                    <h3 className="text-xl font-bold text-orange-400 mb-3 flex items-center gap-2">
                        <XCircle className="w-5 h-5" /> Disadvantages
                    </h3>
                    <ul className="space-y-2">
                        {details.disadvantages.map((dis, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-white/80">
                                <span className="text-orange-400 mt-1">✗</span>
                                <span>{dis}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Applications */}
                <div className="mb-5">
                    <h3 className="text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5" /> Real-World Applications
                    </h3>
                    <ul className="space-y-2">
                        {details.applications.map((app, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-white/80">
                                <span className="text-cyan-400 mt-1">•</span>
                                <span>{app}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Safety */}
                <div className="mb-5 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                    <h3 className="text-xl font-bold text-red-400 mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" /> Safety Information
                    </h3>
                    <p className="text-white/90 leading-relaxed">{details.safety}</p>
                </div>

                {/* Fun Fact */}
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <h3 className="text-xl font-bold text-purple-300 mb-2 flex items-center gap-2">
                        <Sparkles className="w-5 h-5" /> Fun Fact
                    </h3>
                    <p className="text-white/90 leading-relaxed italic">{details.funFact}</p>
                </div>
            </motion.div>
        </div>
    );
}

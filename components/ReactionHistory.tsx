"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Beaker, Trash2, Award } from 'lucide-react';

export interface ReactionHistoryEntry {
    id: string;
    reactionName: string;
    timestamp: Date;
    inputs: string[];
    products: string[];
}

interface ReactionHistoryProps {
    history: ReactionHistoryEntry[];
    isExpanded: boolean;
    onToggle: () => void;
    onClear: () => void;
}

export default function ReactionHistory({ history, isExpanded, onToggle, onClear }: ReactionHistoryProps) {
    // Calculate stats
    const totalReactions = history.length;
    const uniqueReactions = new Set(history.map(h => h.reactionName)).size;

    // Categorize reactions by type
    const getReactionType = (name: string): string => {
        if (name.includes('Combustion') || name.includes('burns')) return 'Combustion';
        if (name.includes('Neutralization') || name.includes('Acid-Base')) return 'Acid-Base';
        if (name.includes('Precipitation')) return 'Precipitation';
        if (name.includes('Displacement')) return 'Displacement';
        if (name.includes('Synthesis') || name.includes('Formation')) return 'Synthesis';
        if (name.includes('Decomposition')) return 'Decomposition';
        return 'Other';
    };

    const typeCounts = history.reduce((acc, entry) => {
        const type = getReactionType(entry.reactionName);
        acc[type] = (acc[type] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    // Format timestamp
    const getTimeAgo = (timestamp: Date): string => {
        const seconds = Math.floor((new Date().getTime() - timestamp.getTime()) / 1000);
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)} mins ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
        return `${Math.floor(seconds / 86400)} days ago`;
    };

    // Achievement badges
    const achievements = [
        { name: 'First Reaction', condition: totalReactions >= 1, icon: '🧪' },
        { name: 'Chemist', condition: totalReactions >= 10, icon: '⚗️' },
        { name: 'Lab Expert', condition: uniqueReactions >= 18, icon: '🏆' },
    ];

    return (
        <motion.div
            initial={{ x: 300 }}
            animate={{ x: isExpanded ? 0 : 250 }}
            className="fixed right-4 top-20 w-80 glass-panel p-4 z-10 max-h-[calc(100vh-120px)] flex flex-col shadow-2xl"
        >
            {/* Header - Always clickable */}
            <div className="flex items-center justify-between mb-3 cursor-pointer" onClick={onToggle}>
                <h2 className="text-neon-green font-bold flex items-center gap-2 text-lg drop-shadow-lg">
                    <Beaker className="w-5 h-5" /> History
                </h2>
                <button
                    className="text-white/70 hover:text-white transition-colors"
                    title={isExpanded ? 'Collapse' : 'Expand'}
                >
                    {isExpanded ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col flex-1 overflow-hidden"
                    >
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                                <div className="text-2xl font-bold text-neon-green">{totalReactions}</div>
                                <div className="text-xs text-gray-400 uppercase">Total</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                                <div className="text-2xl font-bold text-neon-blue">{uniqueReactions}</div>
                                <div className="text-xs text-gray-400 uppercase">Unique</div>
                            </div>
                        </div>

                        {/* Achievements */}
                        {achievements.some(a => a.condition) && (
                            <div className="mb-4">
                                <h3 className="text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                    <Award className="w-3 h-3" /> Achievements
                                </h3>
                                <div className="flex gap-2 flex-wrap">
                                    {achievements.filter(a => a.condition).map((achievement, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border border-yellow-500/50 rounded-full px-3 py-1 text-xs text-yellow-200 flex items-center gap-1"
                                        >
                                            <span>{achievement.icon}</span>
                                            <span>{achievement.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Reaction Type Breakdown */}
                        {Object.keys(typeCounts).length > 0 && (
                            <div className="mb-4">
                                <h3 className="text-xs text-gray-400 uppercase tracking-wider mb-2">Breakdown</h3>
                                <div className="space-y-1">
                                    {Object.entries(typeCounts)
                                        .sort(([, a], [, b]) => b - a)
                                        .map(([type, count]) => (
                                            <div key={type} className="flex justify-between items-center text-sm">
                                                <span className="text-white/80">{type}</span>
                                                <span className="text-neon-blue font-mono">{count}</span>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        )}

                        {/* Recent Reactions List */}
                        <div className="flex-1 overflow-hidden flex flex-col">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-xs text-gray-400 uppercase tracking-wider">Recent</h3>
                                {history.length > 0 && (
                                    <button
                                        onClick={onClear}
                                        className="text-xs text-red-400/80 hover:text-red-400 transition-colors flex items-center gap-1"
                                        title="Clear History"
                                    >
                                        <Trash2 className="w-3 h-3" /> Clear
                                    </button>
                                )}
                            </div>

                            {history.length === 0 ? (
                                <div className="text-center text-gray-500 text-sm py-8">
                                    No reactions yet.<br />
                                    <span className="text-xs">Connect chemicals to begin!</span>
                                </div>
                            ) : (
                                <div className="overflow-y-auto custom-scrollbar flex-1 space-y-2">
                                    {history.slice(0, 10).map((entry, idx) => (
                                        <motion.div
                                            key={entry.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-colors"
                                        >
                                            <div className="flex items-start justify-between mb-1">
                                                <div className="text-sm font-semibold text-white">{entry.reactionName}</div>
                                                <div className="text-[10px] text-gray-500">{getTimeAgo(entry.timestamp)}</div>
                                            </div>
                                            <div className="text-xs font-mono text-gray-400">
                                                {entry.inputs.join(' + ')} → {entry.products.join(' + ')}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search } from 'lucide-react';
import { REACTIONS, Reaction } from '@/data/reactions';
import ReactionDetailModal from './ReactionDetailModal';

interface ReactionGuideProps {
    isExpanded: boolean;
    onToggle: () => void;
}

export default function ReactionGuide({ onToggle }: ReactionGuideProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState<string>('all');
    const [selectedReaction, setSelectedReaction] = useState<Reaction | null>(null);

    // Get reaction type from name/description
    const getReactionType = (reaction: typeof REACTIONS[0]): string => {
        const name = reaction.name.toLowerCase();
        const desc = reaction.description.toLowerCase();

        if (name.includes('combustion') || desc.includes('burn')) return 'Combustion';
        if (name.includes('neutralization') || name.includes('acid')) return 'Acid-Base';
        if (name.includes('precipitation') || desc.includes('precipitat')) return 'Precipitation';
        if (name.includes('displacement')) return 'Displacement';
        if (name.includes('synthesis') || name.includes('formation')) return 'Synthesis';
        if (name.includes('decomposition')) return 'Decomposition';
        return 'Other';
    };

    // Filter reactions
    const filteredReactions = REACTIONS.filter(reaction => {
        const matchesSearch = reaction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            reaction.inputs.some(i => i.toLowerCase().includes(searchTerm.toLowerCase())) ||
            reaction.products.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesType = selectedType === 'all' || getReactionType(reaction) === selectedType;

        return matchesSearch && matchesType;
    });

    // Get unique types
    const types = ['all', ...Array.from(new Set(REACTIONS.map(r => getReactionType(r))))];

    return (
        <div className="glass-panel p-6 max-h-[80vh] flex flex-col shadow-2xl border-2 border-purple-500/30 rounded-lg">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-purple-300 font-bold flex items-center gap-2 text-2xl drop-shadow-lg">
                    <BookOpen className="w-6 h-6" /> Reaction Guide
                </h2>
                <button
                    onClick={onToggle}
                    className="text-white/70 hover:text-white transition-colors text-3xl font-bold leading-none"
                    title="Close"
                >
                    ×
                </button>
            </div>

            {/* Total Count */}
            <div className="text-base text-gray-400 mb-4">
                📚 {REACTIONS.length} reactions available
            </div>

            {/* Search */}
            <div className="relative mb-3">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search reactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-white/5 border border-white/10 rounded text-sm text-white placeholder-gray-500 focus:border-neon-blue/50 focus:outline-none"
                />
            </div>

            {/* Type Filter */}
            <div className="flex gap-1 mb-3 overflow-x-auto custom-scrollbar pb-1">
                {types.map(type => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-2 py-1 text-xs rounded whitespace-nowrap transition-all ${selectedType === type
                            ? 'bg-neon-blue/30 border border-neon-blue text-neon-blue'
                            : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                            }`}
                    >
                        {type === 'all' ? 'All' : type}
                    </button>
                ))}
            </div>

            {/* Reactions List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
                {filteredReactions.length === 0 ? (
                    <div className="text-center text-gray-500 text-sm py-8">
                        No reactions found
                    </div>
                ) : (
                    filteredReactions.map((reaction, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            onClick={() => setSelectedReaction(reaction)}
                            className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/15 hover:border-neon-blue/50 transition-all cursor-pointer"
                        >
                            <div className="flex items-start justify-between mb-1">
                                <div className="font-semibold text-white text-sm">{reaction.name}</div>
                                <div className="text-[10px] px-2 py-0.5 bg-neon-blue/20 border border-neon-blue/50 rounded text-neon-blue">
                                    {getReactionType(reaction)}
                                </div>
                            </div>

                            <div className="text-xs font-mono text-neon-green mb-2">
                                {reaction.inputs.join(' + ')} → {reaction.products.join(' + ')}
                            </div>

                            <div className="text-xs text-gray-400 leading-relaxed">
                                {reaction.description}
                            </div>

                            {reaction.details && (
                                <div className="mt-2 text-xs text-neon-blue">
                                    Click for detailed information →
                                </div>
                            )}
                        </motion.div>
                    ))
                )}
            </div>

            {/* Detail Modal */}
            {selectedReaction && (
                <ReactionDetailModal
                    reaction={selectedReaction}
                    onClose={() => setSelectedReaction(null)}
                />
            )}
        </div>
    );
}

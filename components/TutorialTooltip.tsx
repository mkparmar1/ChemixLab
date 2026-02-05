"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';

interface TutorialTooltipProps {
    step: number;
    onNext: () => void;
    onSkip: () => void;
}

const TUTORIAL_STEPS = [
    {
        title: "Step 1: Add Hydrogen",
        description: "Click on H2 (Hydrogen) in the palette to add it to your workspace",
        highlight: "H2",
        position: { top: '20%', left: '15%' }
    },
    {
        title: "Step 2: Add Oxygen",
        description: "Now click on O2 (Oxygen) to add it as well",
        highlight: "O2",
        position: { top: '30%', left: '15%' }
    },
    {
        title: "Step 3: Connect Them",
        description: "Drag from the connection handle (circle) on one chemical to the other",
        highlight: "connection",
        position: { top: '50%', left: '50%' }
    },
    {
        title: "Step 4: Watch the Reaction!",
        description: "H2 + O2 → H2O (Water). The chemicals will combine and produce water!",
        highlight: "reaction",
        position: { top: '40%', left: '50%' }
    },
    {
        title: "Tutorial Complete! 🎉",
        description: "You've created your first reaction! Explore 18+ reactions, use keyboard shortcuts (Delete, Esc), and save your work.",
        highlight: "none",
        position: { top: '50%', left: '50%' }
    }
];

export default function TutorialTooltip({ step, onNext, onSkip }: TutorialTooltipProps) {
    if (step < 0 || step >= TUTORIAL_STEPS.length) return null;

    const currentStep = TUTORIAL_STEPS[step];
    const isLastStep = step === TUTORIAL_STEPS.length - 1;

    return (
        <>
            {/* Dark Overlay */}
            <div className="fixed inset-0 bg-black/60 z-40 pointer-events-none" />

            {/* Tooltip */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="fixed z-50 glass-panel p-6 max-w-sm border-2 border-neon-blue/50 shadow-[0_0_30px_rgba(0,243,255,0.3)]"
                style={{
                    top: currentStep.position.top,
                    left: currentStep.position.left,
                    transform: 'translate(-50%, -50%)'
                }}
            >
                {/* Step Counter */}
                <div className="text-xs text-neon-blue font-mono mb-2">
                    Step {step + 1} / {TUTORIAL_STEPS.length}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">
                    {currentStep.title}
                </h3>

                {/* Description */}
                <p className="text-white/80 mb-4 leading-relaxed">
                    {currentStep.description}
                </p>

                {/* Buttons */}
                <div className="flex gap-3 justify-between items-center">
                    <button
                        onClick={onSkip}
                        className="text-sm text-white/50 hover:text-white/80 transition-colors flex items-center gap-1"
                    >
                        <X className="w-4 h-4" /> Skip Tutorial
                    </button>

                    {!isLastStep ? (
                        <button
                            onClick={onNext}
                            className="px-4 py-2 bg-neon-blue/20 hover:bg-neon-blue/30 border border-neon-blue rounded text-neon-blue font-semibold transition-all flex items-center gap-2"
                        >
                            Next <ArrowRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={onSkip}
                            className="px-4 py-2 bg-neon-green/20 hover:bg-neon-green/30 border border-neon-green rounded text-neon-green font-semibold transition-all"
                        >
                            Finish 🎉
                        </button>
                    )}
                </div>
            </motion.div>
        </>
    );
}

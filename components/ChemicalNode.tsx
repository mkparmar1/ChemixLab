"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { ChemicalDef } from '@/data/chemicals';
import { GripHorizontal, X } from 'lucide-react';

interface ChemicalNodeProps {
    id: string;
    chemical: ChemicalDef;
    x: number;
    y: number;
    onMove: (id: string, x: number, y: number) => void;
    onDragStart: (id: string, e: React.PointerEvent) => void;
    onClick?: (id: string) => void;
    onConnectStart: (id: string) => void;
    onConnectEnd: (id: string) => void;
    isSelected?: boolean;
    isInvalid?: boolean;
}

export default function ChemicalNode({
    id,
    chemical,
    x,
    y,
    onMove,
    onDragStart,
    onClick,
    onConnectStart,
    onConnectEnd,
    isSelected,
    isInvalid
}: ChemicalNodeProps) {
    const controls = useDragControls();
    const nodeRef = useRef<HTMLDivElement>(null);
    const lastUpdate = useRef(0);

    // Liquid animation variants
    const liquidVariants = {
        animate: {
            d: [
                "M0,50 Q25,45 50,50 T100,50 V100 H0 Z",
                "M0,50 Q25,55 50,50 T100,50 V100 H0 Z",
                "M0,50 Q25,45 50,50 T100,50 V100 H0 Z",
            ] as any,
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: "linear"
            }
        }
    };

    return (
        <motion.div
            ref={nodeRef}
            onPointerDown={(e) => onDragStart(id, e)}
            onClick={(e) => {
                e.stopPropagation();
                onClick?.(id);
            }}
            style={{ left: x, top: y, position: 'absolute' }}
            className={`
        w-24 h-32 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing
        group relative touch-none
      `}
        >
            {/* Selection / Connection / Invalid Glow */}
            {(isSelected || isInvalid) && (
                <div
                    className={`absolute inset-0 rounded-full blur-md ${isInvalid ? 'animate-pulse' : ''}`}
                    style={{
                        backgroundColor: isInvalid ? '#ff0000' : (isSelected ? '#00f3ff' : chemical.color),
                        opacity: isInvalid ? 0.5 : 0.7
                    }}
                />
            )}

            {/* Glass Container */}
            <motion.div
                animate={isInvalid ? { x: [-5, 5, -5, 5, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="w-20 h-24 bg-glass-200 border-2 rounded-b-3xl rounded-t-lg backdrop-blur-sm overflow-hidden relative shadow-lg transition-all duration-300"
                style={{
                    borderColor: isInvalid ? '#ff0000' : (isSelected ? '#00f3ff' : 'rgba(255,255,255,0.3)'),
                    boxShadow: isSelected ? '0 0 20px rgba(0,243,255,0.5)' : undefined
                }}
            >
                {/* Liquid Layer */}
                <div className="absolute bottom-0 left-0 w-full h-[60%] opacity-80">
                    <motion.svg
                        viewBox="0 0 100 100"
                        className="w-full h-full absolute bottom-0"
                        preserveAspectRatio="none"
                    >
                        <motion.path
                            fill={chemical.color}
                            variants={liquidVariants as any}
                            animate="animate"
                        />
                    </motion.svg>
                    {/* Bubbles could go here */}
                </div>

                {/* Shine/Reflection */}
                <div className="absolute top-2 left-2 w-4 h-12 bg-gradient-to-b from-white/40 to-transparent rounded-full opacity-60 pointer-events-none" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <span className="text-2xl font-bold text-white drop-shadow-md font-mono">
                        {chemical.formula}
                    </span>
                </div>
            </motion.div>

            {/* Label */}
            <div className="mt-2 text-xs text-white/80 bg-black/50 px-2 py-1 rounded backdrop-blur-md">
                {chemical.name}
            </div>

            {/* Connection Handle - Always Visible */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2" title="Drag to connect">
                <div
                    className="w-6 h-6 bg-glass-100 rounded-full border-2 border-white/50 flex items-center justify-center cursor-crosshair hover:bg-white hover:scale-125 transition-all shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.8)]"
                    onPointerDown={(e) => {
                        e.stopPropagation(); // Prevent node drag
                        onConnectStart(id);
                    }}
                    onPointerUp={(e) => {
                        e.stopPropagation();
                        onConnectEnd(id);
                    }}
                >
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: chemical.color }} />
                </div>
            </div>
        </motion.div>
    );
}

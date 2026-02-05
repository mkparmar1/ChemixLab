"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChemicalDef, AVAILABLE_CHEMICALS, getChemicalDef } from '@/data/chemicals';
import { checkReaction, isValidSubset, Reaction } from '@/data/reactions';
import ReactionHistory, { ReactionHistoryEntry } from './ReactionHistory';
import ReactionGuide from './ReactionGuide';
import WelcomeModal from './WelcomeModal';
import TutorialTooltip from './TutorialTooltip';
import ChemicalNode from './ChemicalNode';
import EducationalModal from './EducationalModal';
import { Grip, FlaskConical, Atom, BookOpen, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NodeInstance {
    id: string;
    chemical: ChemicalDef;
    x: number;
    y: number;
}

interface Connection {
    id: string;
    fromId: string;
    toId: string;
}

interface WorkspaceProps {
    initialNodes?: NodeInstance[];
}

export default function Workspace({ initialNodes = [] }: WorkspaceProps) {
    const [nodes, setNodes] = useState<NodeInstance[]>(initialNodes);
    const [connections, setConnections] = useState<Connection[]>([]);

    // Drag State
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    const [connectingFrom, setConnectingFrom] = useState<string | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [activeReaction, setActiveReaction] = useState<{ reaction: Reaction, position: { x: number, y: number } } | null>(null);
    const [invalidNodes, setInvalidNodes] = useState<Set<string>>(new Set());
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState<'all' | 'element' | 'compound'>('all');
    const [filterCategory, setFilterCategory] = useState<string>('all');
    const [reactionHistory, setReactionHistory] = useState<ReactionHistoryEntry[]>([]);
    const [historyExpanded, setHistoryExpanded] = useState(true);
    const [showGuide, setShowGuide] = useState(false); // Changed from guideExpanded
    const [autoSave, setAutoSave] = useState(true);
    const [showWelcome, setShowWelcome] = useState(false);
    const [tutorialStep, setTutorialStep] = useState<number>(-1); // -1 = not active
    const workspaceRef = useRef<HTMLDivElement>(null);


    // Check if tutorial should show on first visit
    useEffect(() => {
        const tutorialCompleted = localStorage.getItem('tutorial-completed');
        if (!tutorialCompleted) {
            setShowWelcome(true);
        }
    }, []);

    // Load workspace from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('chemistry-lab-workspace');
        if (saved) {
            try {
                const state = JSON.parse(saved);
                if (state.nodes && state.connections) {
                    setNodes(state.nodes);
                    setConnections(state.connections);
                }
            } catch (e) {
                console.error('Failed to load workspace:', e);
            }
        }
    }, []);

    // Auto-save to localStorage (debounced)
    useEffect(() => {
        if (!autoSave) return;

        const timer = setTimeout(() => {
            localStorage.setItem('chemistry-lab-workspace', JSON.stringify({
                nodes,
                connections,
                timestamp: new Date().toISOString()
            }));
        }, 1000);

        return () => clearTimeout(timer);
    }, [nodes, connections, autoSave]);

    // Export workspace to JSON file
    const exportWorkspace = () => {
        const state = {
            version: '1.0',
            timestamp: new Date().toISOString(),
            nodes,
            connections
        };

        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chemistry-lab-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // Import workspace from JSON file
    const importWorkspace = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const state = JSON.parse(e.target?.result as string);
                if (state.nodes && state.connections) {
                    setNodes(state.nodes);
                    setConnections(state.connections);
                }
            } catch (error) {
                alert('Failed to load workspace file');
            }
        };
        reader.readAsText(file);
    };

    // Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Delete selected node
            if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId) {
                setNodes(prev => prev.filter(n => n.id !== selectedNodeId));
                setConnections(prev => prev.filter(c =>
                    c.fromId !== selectedNodeId && c.toId !== selectedNodeId
                ));
                setSelectedNodeId(null);
            }
            // Escape to cancel connection
            if (e.key === 'Escape') {
                setConnectingFrom(null);
                setSelectedNodeId(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedNodeId]);

    // Reaction Detection Engine
    useEffect(() => {
        // 1. Build Graph
        const adj = new Map<string, string[]>();
        nodes.forEach(n => adj.set(n.id, []));
        connections.forEach(c => {
            adj.get(c.fromId)?.push(c.toId);
            adj.get(c.toId)?.push(c.fromId);
        });

        // 2. Find Connected Components
        const visited = new Set<string>();
        const groups: string[][] = [];

        nodes.forEach(n => {
            if (!visited.has(n.id)) {
                const group: string[] = [];
                const stack = [n.id];
                visited.add(n.id);
                while (stack.length > 0) {
                    const curr = stack.pop()!;
                    group.push(curr);
                    const neighbors = adj.get(curr) || [];
                    neighbors.forEach(nb => {
                        if (!visited.has(nb)) {
                            visited.add(nb);
                            stack.push(nb);
                        }
                    });
                }
                if (group.length > 1) groups.push(group);
            }
        });

        // 3. Check Reactions
        const newInvalidNodes = new Set<string>();

        groups.forEach(groupIds => {
            const groupNodes = groupIds.map(id => nodes.find(n => n.id === id)!);
            const formulas = groupNodes.map(n => n.chemical.formula);

            const reaction = checkReaction(formulas);

            if (reaction) {
                // Calculate center
                const center = groupNodes.reduce((acc, curr) => ({ x: acc.x + curr.x, y: acc.y + curr.y }), { x: 0, y: 0 });
                center.x /= groupNodes.length;
                center.y /= groupNodes.length;
                handleReactionSuccess(reaction, groupIds, center);
            } else {
                // Check if subset
                if (!isValidSubset(formulas)) {
                    groupIds.forEach(id => newInvalidNodes.add(id));
                }
            }
        });

        setInvalidNodes(newInvalidNodes);
    }, [connections, nodes]);

    const handleReactionSuccess = (reaction: Reaction, inputIds: string[], center: { x: number, y: number }) => {
        // 1. Remove Inputs
        setNodes(prev => prev.filter(n => !inputIds.includes(n.id)));
        setConnections(prev => prev.filter(c => !inputIds.includes(c.fromId) && !inputIds.includes(c.toId)));

        // 2. Spawn Products
        reaction.products.forEach((prodFormula, idx) => {
            const prodDef = getChemicalDef(prodFormula);
            if (prodDef) {
                setNodes(prev => [...prev, {
                    id: Math.random().toString(36).substr(2, 9),
                    chemical: prodDef,
                    x: center.x + (idx * 60) - 30, // Center based offset
                    y: center.y
                }]);
            }
        });

        // 3. Show Educational Modal
        setActiveReaction({ reaction, position: center });

        // 4. Track in History
        const historyEntry: ReactionHistoryEntry = {
            id: Date.now().toString() + Math.random(),
            reactionName: reaction.name,
            timestamp: new Date(),
            inputs: reaction.inputs,
            products: reaction.products
        };
        setReactionHistory(prev => [historyEntry, ...prev]);
        setTimeout(() => setActiveReaction(null), 4000); // Hide after 4s
    };

    return (
        <div
            className="relative w-full h-full overflow-hidden bg-lab-dark bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 to-black select-none"
            ref={workspaceRef}
            onPointerMove={(e) => {
                if (!workspaceRef.current) return;
                const rect = workspaceRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Handle Dragging
                if (draggingId) {
                    setNodes(prev => prev.map(n =>
                        n.id === draggingId
                            ? { ...n, x: x - dragOffset.x, y: y - dragOffset.y }
                            : n
                    ));
                }

                // Handle Connection Line
                if (connectingFrom) {
                    setMousePos({ x, y });
                }
            }}
            onPointerUp={() => {
                setDraggingId(null);
                setConnectingFrom(null);
            }}
            style={{ touchAction: 'none' }}
        >
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            {/* Reaction History Panel */}
            <ReactionHistory
                history={reactionHistory}
                isExpanded={historyExpanded}
                onToggle={() => setHistoryExpanded(!historyExpanded)}
                onClear={() => {
                    if (confirm('Clear all reaction history?')) {
                        setReactionHistory([]);
                    }
                }}
            />

            {/* Reaction Guide Modal */}
            {showGuide && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative max-w-2xl w-full mx-4"
                    >
                        <ReactionGuide
                            isExpanded={true}
                            onToggle={() => setShowGuide(false)}
                        />
                    </motion.div>
                </div>
            )}

            {/* Educational Modal */}
            <AnimatePresence>
                {activeReaction && (
                    <EducationalModal
                        reaction={activeReaction.reaction}
                        position={activeReaction.position}
                        onClose={() => setActiveReaction(null)}
                    />
                )}
            </AnimatePresence>

            {/* Connections Layer (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#00f3ff" />
                    </marker>
                </defs>

                {connections.map(conn => {
                    const from = nodes.find(n => n.id === conn.fromId);
                    const to = nodes.find(n => n.id === conn.toId);
                    if (!from || !to) return null;

                    const isConnInvalid = invalidNodes.has(from.id) && invalidNodes.has(to.id);

                    const x1 = from.x + 110;
                    const y1 = from.y + 64;
                    const x2 = to.x;
                    const y2 = to.y + 64;

                    const dist = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
                    const curveOffset = Math.min(dist * 0.4, 150);
                    const d = `M ${x1} ${y1} C ${x1 + curveOffset} ${y1}, ${x2 - curveOffset} ${y2}, ${x2} ${y2}`;

                    // Generate particles for this connection
                    const particleCount = 3;
                    const particles = Array.from({ length: particleCount }, (_, i) => ({
                        id: `${conn.id}-p${i}`,
                        delay: i * 0.7,
                        color: isConnInvalid ? '#ff0000' : from.chemical.color
                    }));

                    return (
                        <g key={conn.id}>
                            {/* Connection Line */}
                            <path
                                d={d}
                                stroke={isConnInvalid ? "#ff0000" : "#00f3ff"}
                                strokeWidth="3"
                                fill="none"
                                className="drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]"
                                strokeDasharray={isConnInvalid ? "5,5" : "none"}
                            />

                            {/* Flowing Particles */}
                            {particles.map((particle) => (
                                <motion.circle
                                    key={particle.id}
                                    r="5"
                                    fill={particle.color}
                                    animate={{
                                        opacity: [0, 1, 1, 0.5],
                                    }}
                                    transition={{
                                        duration: isConnInvalid ? 1.5 : 2.5,
                                        delay: particle.delay,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    filter={`drop-shadow(0 0 8px ${particle.color})`}
                                >
                                    <animateMotion
                                        dur={isConnInvalid ? "1.5s" : "2.5s"}
                                        repeatCount="indefinite"
                                        path={d}
                                        begin={`${particle.delay}s`}
                                    />
                                </motion.circle>
                            ))}
                        </g>
                    );
                })
                }

                {
                    connectingFrom && (
                        <path
                            d={`M ${(nodes.find(n => n.id === connectingFrom)?.x || 0) + 110} ${(nodes.find(n => n.id === connectingFrom)?.y || 0) + 64} C ${(nodes.find(n => n.id === connectingFrom)?.x || 0) + 110 + 50} ${(nodes.find(n => n.id === connectingFrom)?.y || 0) + 64}, ${mousePos.x - 50} ${mousePos.y}, ${mousePos.x} ${mousePos.y}`}
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity="0.5"
                            fill="none"
                            strokeDasharray="4"
                        />
                    )
                }
            </svg >

            {/* Nodes */}
            {
                nodes.map(node => (
                    <ChemicalNode
                        key={node.id}
                        id={node.id}
                        chemical={node.chemical}
                        x={node.x}
                        y={node.y}
                        onMove={() => { }} // Deprecated
                        onDragStart={(id, e) => {
                            const rect = (e.target as Element).closest('.group')?.getBoundingClientRect();
                            if (rect) {
                                setDragOffset({
                                    x: e.clientX - rect.left,
                                    y: e.clientY - rect.top
                                });
                            } else {
                                setDragOffset({ x: 48, y: 64 });
                            }
                            setDraggingId(id);
                            setSelectedNodeId(id); // Select on drag
                        }}
                        onClick={(id) => setSelectedNodeId(id)}
                        onConnectStart={(id) => setConnectingFrom(id)}
                        onConnectEnd={(id) => {
                            // Validate connection
                            if (connectingFrom && connectingFrom !== id) {
                                const exists = connections.some(c =>
                                    (c.fromId === connectingFrom && c.toId === id) ||
                                    (c.fromId === id && c.toId === connectingFrom)
                                );
                                if (!exists) {
                                    setConnections(prev => [
                                        ...prev,
                                        { id: `${connectingFrom}-${id}`, fromId: connectingFrom, toId: id }
                                    ]);
                                }
                                setConnectingFrom(null);
                            }
                        }}
                        isSelected={selectedNodeId === node.id}
                        isInvalid={invalidNodes.has(node.id)}
                    />
                ))
            }
            {/* LEFT: Chemistry palette */}
            <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                className="fixed left-4 top-20 w-96 glass-panel p-4 z-10 max-h-[calc(100vh-120px)] flex flex-col shadow-2xl"
            >    <div className="flex items-center justify-between mb-4">
                    <h2 className="text-neon-blue font-bold flex items-center gap-2 text-lg drop-shadow-lg">
                        <Grip className="w-5 h-5" /> Lab Assets
                    </h2>
                    <div className="flex gap-2">
                        {/* Help/Guide Button */}
                        <button
                            onClick={() => setShowGuide(!showGuide)}
                            className="px-2 py-1 text-xs bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 rounded text-purple-200 transition-all"
                            title="Reaction Guide"
                        >
                            <BookOpen className="w-4 h-4" />
                        </button>

                        {/* Save Button */}
                        <button
                            onClick={exportWorkspace}
                            className="px-2 py-1 text-xs bg-green-500/20 hover:bg-green-500/40 border border-green-500/50 rounded text-green-200 transition-all"
                            title="Download Workspace"
                        >
                            💾
                        </button>

                        {/* Load Button */}
                        <label className="px-2 py-1 text-xs bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/50 rounded text-blue-200 transition-all cursor-pointer" title="Load Workspace">
                            📂
                            <input
                                type="file"
                                accept=".json"
                                onChange={importWorkspace}
                                className="hidden"
                            />
                        </label>

                        {/* Clear Button */}
                        <button
                            onClick={() => {
                                if (nodes.length > 0 && confirm('Clear all chemicals from workspace?')) {
                                    setNodes([]);
                                    setConnections([]);
                                    setSelectedNodeId(null);
                                }
                            }}
                            className="px-2 py-1 text-xs bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 rounded text-red-200 transition-all"
                            title="Clear Workspace"
                        >
                            Clear
                        </button>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="mb-4 space-y-2">
                    {/* Search Input */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search chemicals..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/30 transition-all"
                        />
                    </div>

                    {/* Type Filter Buttons */}
                    <div className="flex gap-1">
                        <button
                            onClick={() => setFilterType('all')}
                            className={`flex-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded transition-all ${filterType === 'all' ? 'bg-neon-blue/30 border-neon-blue/50 text-neon-blue' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'} border`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilterType('element')}
                            className={`flex-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded transition-all ${filterType === 'element' ? 'bg-neon-green/30 border-neon-green/50 text-neon-green' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'} border`}
                        >
                            Elements
                        </button>
                        <button
                            onClick={() => setFilterType('compound')}
                            className={`flex-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded transition-all ${filterType === 'compound' ? 'bg-purple-500/30 border-purple-500/50 text-purple-300' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'} border`}
                        >
                            Compounds
                        </button>
                    </div>
                </div>

                {/* Scrollable chemicals list */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    <div className="flex flex-col gap-4">
                        {(() => {
                            // Filter chemicals based on search and type
                            const filtered = AVAILABLE_CHEMICALS.filter(c => {
                                const matchesType = filterType === 'all' || c.type === filterType;
                                const matchesSearch = searchTerm === '' ||
                                    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    c.formula.toLowerCase().includes(searchTerm.toLowerCase());
                                return matchesType && matchesSearch;
                            });

                            // Group by type
                            const elements = filtered.filter(c => c.type === 'element');
                            const compounds = filtered.filter(c => c.type === 'compound');

                            return (
                                <>
                                    {/* Elements Section */}
                                    {(filterType === 'all' || filterType === 'element') && elements.length > 0 && (
                                        <div>
                                            <h3 className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold mb-2 ml-1 flex items-center justify-between">
                                                Elements
                                                <span className="text-neon-green text-xs">{elements.length}</span>
                                            </h3>
                                            <div className="grid grid-cols-2 gap-2">
                                                {elements.map(chem => (
                                                    <button
                                                        key={chem.formula}
                                                        className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-xs font-mono transition-all hover:scale-105 active:scale-95 text-left flex flex-col group relative overflow-hidden h-20 justify-between shadow-inner"
                                                        style={{ borderColor: `${chem.color}33` }}
                                                        onClick={() => {
                                                            const id = Math.random().toString(36).substr(2, 9);
                                                            const x = (workspaceRef.current?.offsetWidth || 800) / 2 - 48 + (Math.random() * 100 - 50);
                                                            const y = (workspaceRef.current?.offsetHeight || 600) / 2 - 64 + (Math.random() * 100 - 50);
                                                            setNodes(prev => [...prev, { id, chemical: chem, x, y }]);
                                                        }}
                                                    >
                                                        <span className="font-bold text-xl pointer-events-none drop-shadow-md" style={{ color: chem.color }}>{chem.formula}</span>
                                                        <span className="opacity-60 pointer-events-none text-[10px] uppercase truncate w-full">{chem.name}</span>
                                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Compounds Section */}
                                    {(filterType === 'all' || filterType === 'compound') && compounds.length > 0 && (
                                        <div>
                                            <h3 className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold mb-2 ml-1 flex items-center justify-between">
                                                Compounds
                                                <span className="text-purple-300 text-xs">{compounds.length}</span>
                                            </h3>
                                            <div className="grid grid-cols-2 gap-2">
                                                {compounds.map(chem => (
                                                    <button
                                                        key={chem.formula}
                                                        className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-xs font-mono transition-all hover:scale-105 active:scale-95 text-left flex flex-col group relative overflow-hidden h-20 justify-between shadow-inner"
                                                        style={{ borderColor: `${chem.color}33` }}
                                                        onClick={() => {
                                                            const id = Math.random().toString(36).substr(2, 9);
                                                            const x = (workspaceRef.current?.offsetWidth || 800) / 2 - 48 + (Math.random() * 100 - 50);
                                                            const y = (workspaceRef.current?.offsetHeight || 600) / 2 - 64 + (Math.random() * 100 - 50);
                                                            setNodes(prev => [...prev, { id, chemical: chem, x, y }]);
                                                        }}
                                                    >
                                                        <span className="font-bold text-lg pointer-events-none drop-shadow-md" style={{ color: chem.color }}>{chem.formula}</span>
                                                        <span className="opacity-60 pointer-events-none text-[10px] uppercase truncate w-full">{chem.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* No Results Message */}
                                    {((filterType === 'all' || filterType === 'element') ? elements : compounds).length === 0 && filtered.length === 0 && (
                                        <div className="text-center py-8 text-gray-500 text-sm">
                                            No chemicals found
                                            <div className="text-xs mt-1">Try a different search or filter</div>
                                        </div>
                                    )}
                                </>
                            );
                        })()}
                    </div>
                </div>
            </motion.div>

            {/* RIGHT: Reaction History */}
            <ReactionHistory
                history={reactionHistory}
                isExpanded={historyExpanded}
                onToggle={() => setHistoryExpanded(!historyExpanded)}
                onDelete={(idx) => {
                    setReactionHistory(prev => prev.filter((_, i) => i !== idx));
                }}
            />

            {/* Reaction Guide Modal */}
            {showGuide && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative max-w-2xl w-full mx-4"
                    >
                        <ReactionGuide
                            isExpanded={true}
                            onToggle={() => setShowGuide(false)}
                        />
                    </motion.div>
                </div>
            )}

            {/* Educational Modal */}
            <AnimatePresence>
                {activeReaction && (
                    <EducationalModal
                        reaction={activeReaction.reaction}
                        onClose={() => setActiveReaction(null)}
                    />
                )}
            </AnimatePresence>

            {/* Welcome Modal */}
            {showWelcome && (
                <WelcomeModal
                    onStart={() => {
                        setShowWelcome(false);
                        setTutorialStep(0);
                    }}
                    onSkip={() => {
                        setShowWelcome(false);
                        localStorage.setItem('tutorial-completed', 'true');
                    }}
                />
            )}

            {/* Tutorial Tooltip */}
            {tutorialStep >= 0 && (
                <TutorialTooltip
                    step={tutorialStep}
                    onNext={() => setTutorialStep(prev => prev + 1)}
                    onSkip={() => {
                        setTutorialStep(-1);
                        localStorage.setItem('tutorial-completed', 'true');
                    }}
                />
            )}
        </div>
    );
}

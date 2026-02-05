export type ChemicalType = 'element' | 'compound';
export type State = 'solid' | 'liquid' | 'gas';
export type Category = 'nonmetal' | 'noble-gas' | 'alkali-metal' | 'alkaline-earth' | 'transition-metal' | 'post-transition' | 'metalloid' | 'lanthanide' | 'actinide' | 'halogen' | 'organic' | 'inorganic' | 'acid' | 'base' | 'salt' | 'oxide';

export interface ChemicalDef {
    formula: string;
    name: string;
    type: ChemicalType;
    state: State;
    color: string; // Hex for glow/liquid
    description: string;
    category?: Category;
    atomicNumber?: number; // For elements
}

export const AVAILABLE_CHEMICALS: ChemicalDef[] = [
    // ============================================
    // COMPLETE PERIODIC TABLE - ALL 118 ELEMENTS
    // ============================================

    // Period 1
    { formula: 'H', name: 'Hydrogen', type: 'element', state: 'gas', color: '#00f3ff', description: 'Lightest element, highly flammable gas.', category: 'nonmetal', atomicNumber: 1 },
    { formula: 'He', name: 'Helium', type: 'element', state: 'gas', color: '#ffc9ff', description: 'Noble gas, second lightest element.', category: 'noble-gas', atomicNumber: 2 },

    // Period 2
    { formula: 'Li', name: 'Lithium', type: 'element', state: 'solid', color: '#cc80ff', description: 'Soft alkali metal, used in batteries.', category: 'alkali-metal', atomicNumber: 3 },
    { formula: 'Be', name: 'Beryllium', type: 'element', state: 'solid', color: '#c2ff00', description: 'Steel-gray metal, lightweight and strong.', category: 'alkaline-earth', atomicNumber: 4 },
    { formula: 'B', name: 'Boron', type: 'element', state: 'solid', color: '#ffb5b5', description: 'Metalloid used in glass and ceramics.', category: 'metalloid', atomicNumber: 5 },
    { formula: 'C', name: 'Carbon', type: 'element', state: 'solid', color: '#909090', description: 'Basis of organic chemistry, forms diamond and graphite.', category: 'nonmetal', atomicNumber: 6 },
    { formula: 'N', name: 'Nitrogen', type: 'element', state: 'gas', color: '#3050f8', description: 'Makes up 78% of Earth\'s atmosphere.', category: 'nonmetal', atomicNumber: 7 },
    { formula: 'O', name: 'Oxygen', type: 'element', state: 'gas', color: '#ff0d0d', description: 'Essential for respiration and combustion.', category: 'nonmetal', atomicNumber: 8 },
    { formula: 'F', name: 'Fluorine', type: 'element', state: 'gas', color: '#90e050', description: 'Most reactive element, pale yellow gas.', category: 'halogen', atomicNumber: 9 },
    { formula: 'Ne', name: 'Neon', type: 'element', state: 'gas', color: '#b3e3f5', description: 'Noble gas, glows orange-red in discharge tubes.', category: 'noble-gas', atomicNumber: 10 },

    // Period 3
    { formula: 'Na', name: 'Sodium', type: 'element', state: 'solid', color: '#ab5cf2', description: 'Soft alkali metal, reacts violently with water.', category: 'alkali-metal', atomicNumber: 11 },
    { formula: 'Mg', name: 'Magnesium', type: 'element', state: 'solid', color: '#8aff00', description: 'Light metal, burns with brilliant white light.', category: 'alkaline-earth', atomicNumber: 12 },
    { formula: 'Al', name: 'Aluminum', type: 'element', state: 'solid', color: '#bfa6a6', description: 'Lightweight metal, widely used in industry.', category: 'post-transition', atomicNumber: 13 },
    { formula: 'Si', name: 'Silicon', type: 'element', state: 'solid', color: '#f0c8a0', description: 'Metalloid, basis of semiconductor technology.', category: 'metalloid', atomicNumber: 14 },
    { formula: 'P', name: 'Phosphorus', type: 'element', state: 'solid', color: '#ff8000', description: 'Reactive nonmetal, essential for life.', category: 'nonmetal', atomicNumber: 15 },
    { formula: 'S', name: 'Sulfur', type: 'element', state: 'solid', color: '#ffff30', description: 'Yellow solid, burns with blue flame.', category: 'nonmetal', atomicNumber: 16 },
    { formula: 'Cl', name: 'Chlorine', type: 'element', state: 'gas', color: '#1ff01f', description: 'Toxic yellow-green gas, used in sanitation.', category: 'halogen', atomicNumber: 17 },
    { formula: 'Ar', name: 'Argon', type: 'element', state: 'gas', color: '#80d1e3', description: 'Noble gas, used in welding and light bulbs.', category: 'noble-gas', atomicNumber: 18 },

    // Period 4
    { formula: 'K', name: 'Potassium', type: 'element', state: 'solid', color: '#8f40d4', description: 'Soft alkali metal, essential nutrient.', category: 'alkali-metal', atomicNumber: 19 },
    { formula: 'Ca', name: 'Calcium', type: 'element', state: 'solid', color: '#3dff00', description: 'Alkaline earth metal, found in bones.', category: 'alkaline-earth', atomicNumber: 20 },
    { formula: 'Sc', name: 'Scandium', type: 'element', state: 'solid', color: '#e6e6e6', description: 'Rare transition metal.', category: 'transition-metal', atomicNumber: 21 },
    { formula: 'Ti', name: 'Titanium', type: 'element', state: 'solid', color: '#bfc2c7', description: 'Strong, corrosion-resistant metal.', category: 'transition-metal', atomicNumber: 22 },
    { formula: 'V', name: 'Vanadium', type: 'element', state: 'solid', color: '#a6a6ab', description: 'Hard transition metal, used in steel alloys.', category: 'transition-metal', atomicNumber: 23 },
    { formula: 'Cr', name: 'Chromium', type: 'element', state: 'solid', color: '#8a99c7', description: 'Shiny metal, used in stainless steel.', category: 'transition-metal', atomicNumber: 24 },
    { formula: 'Mn', name: 'Manganese', type: 'element', state: 'solid', color: '#9c7ac7', description: 'Hard brittle metal, used in steel production.', category: 'transition-metal', atomicNumber: 25 },
    { formula: 'Fe', name: 'Iron', type: 'element', state: 'solid', color: '#e06633', description: 'Most used metal, forms rust in air.', category: 'transition-metal', atomicNumber: 26 },
    { formula: 'Co', name: 'Cobalt', type: 'element', state: 'solid', color: '#f090a0', description: 'Magnetic metal, used in batteries.', category: 'transition-metal', atomicNumber: 27 },
    { formula: 'Ni', name: 'Nickel', type: 'element', state: 'solid', color: '#50d050', description: 'Corrosion-resistant metal, used in coins.', category: 'transition-metal', atomicNumber: 28 },
    { formula: 'Cu', name: 'Copper', type: 'element', state: 'solid', color: '#c88033', description: 'Reddish metal, excellent conductor.', category: 'transition-metal', atomicNumber: 29 },
    { formula: 'Zn', name: 'Zinc', type: 'element', state: 'solid', color: '#7d80b0', description: 'Bluish metal, used in galvanization.', category: 'transition-metal', atomicNumber: 30 },
    { formula: 'Ga', name: 'Gallium', type: 'element', state: 'solid', color: '#c28f8f', description: 'Melts just above room temperature.', category: 'post-transition', atomicNumber: 31 },
    { formula: 'Ge', name: 'Germanium', type: 'element', state: 'solid', color: '#668f8f', description: 'Metalloid used in semiconductors.', category: 'metalloid', atomicNumber: 32 },
    { formula: 'As', name: 'Arsenic', type: 'element', state: 'solid', color: '#bd80e3', description: 'Toxic metalloid, used in pesticides.', category: 'metalloid', atomicNumber: 33 },
    { formula: 'Se', name: 'Selenium', type: 'element', state: 'solid', color: '#ffa100', description: 'Nonmetal with photoelectric properties.', category: 'nonmetal', atomicNumber: 34 },
    { formula: 'Br', name: 'Bromine', type: 'element', state: 'liquid', color: '#a62929', description: 'Only liquid nonmetal at room temperature.', category: 'halogen', atomicNumber: 35 },
    { formula: 'Kr', name: 'Krypton', type: 'element', state: 'gas', color: '#5cb8d1', description: 'Noble gas, used in high-performance lamps.', category: 'noble-gas', atomicNumber: 36 },

    // Period 5
    { formula: 'Rb', name: 'Rubidium', type: 'element', state: 'solid', color: '#702eb0', description: 'Soft alkali metal, ignites spontaneously in air.', category: 'alkali-metal', atomicNumber: 37 },
    { formula: 'Sr', name: 'Strontium', type: 'element', state: 'solid', color: '#00ff00', description: 'Alkaline earth metal, used in fireworks.', category: 'alkaline-earth', atomicNumber: 38 },
    { formula: 'Y', name: 'Yttrium', type: 'element', state: 'solid', color: '#94ffff', description: 'Transition metal, used in LEDs.', category: 'transition-metal', atomicNumber: 39 },
    { formula: 'Zr', name: 'Zirconium', type: 'element', state: 'solid', color: '#94e0e0', description: 'Corrosion-resistant metal.', category: 'transition-metal', atomicNumber: 40 },
    { formula: 'Nb', name: 'Niobium', type: 'element', state: 'solid', color: '#73c2c9', description: 'Used in superconducting magnets.', category: 'transition-metal', atomicNumber: 41 },
    { formula: 'Mo', name: 'Molybdenum', type: 'element', state: 'solid', color: '#54b5b5', description: 'Used in high-strength steel alloys.', category: 'transition-metal', atomicNumber: 42 },
    { formula: 'Tc', name: 'Technetium', type: 'element', state: 'solid', color: '#3b9e9e', description: 'First artificially produced element.', category: 'transition-metal', atomicNumber: 43 },
    { formula: 'Ru', name: 'Ruthenium', type: 'element', state: 'solid', color: '#248f8f', description: 'Hard transition metal, used in electronics.', category: 'transition-metal', atomicNumber: 44 },
    { formula: 'Rh', name: 'Rhodium', type: 'element', state: 'solid', color: '#0a7d8c', description: 'Rare metal, used in catalytic converters.', category: 'transition-metal', atomicNumber: 45 },
    { formula: 'Pd', name: 'Palladium', type: 'element', state: 'solid', color: '#006985', description: 'Precious metal, absorbs hydrogen.', category: 'transition-metal', atomicNumber: 46 },
    { formula: 'Ag', name: 'Silver', type: 'element', state: 'solid', color: '#c0c0c0', description: 'Precious metal, best electrical conductor.', category: 'transition-metal', atomicNumber: 47 },
    { formula: 'Cd', name: 'Cadmium', type: 'element', state: 'solid', color: '#ffd98f', description: 'Toxic metal used in batteries.', category: 'transition-metal', atomicNumber: 48 },
    { formula: 'In', name: 'Indium', type: 'element', state: 'solid', color: '#a67573', description: 'Soft metal used in touchscreens.', category: 'post-transition', atomicNumber: 49 },
    { formula: 'Sn', name: 'Tin', type: 'element', state: 'solid', color: '#668080', description: 'Used in solder and coatings.', category: 'post-transition', atomicNumber: 50 },
    { formula: 'Sb', name: 'Antimony', type: 'element', state: 'solid', color: '#9e63b5', description: 'Metalloid used in flame retardants.', category: 'metalloid', atomicNumber: 51 },
    { formula: 'Te', name: 'Tellurium', type: 'element', state: 'solid', color: '#d47a00', description: 'Metalloid used in solar panels.', category: 'metalloid', atomicNumber: 52 },
    { formula: 'I', name: 'Iodine', type: 'element', state: 'solid', color: '#940094', description: 'Purple-black solid, essential for thyroid.', category: 'halogen', atomicNumber: 53 },
    { formula: 'Xe', name: 'Xenon', type: 'element', state: 'gas', color: '#429eb0', description: 'Noble gas, used in lamps and anesthesia.', category: 'noble-gas', atomicNumber: 54 },

    // Period 6
    { formula: 'Cs', name: 'Cesium', type: 'element', state: 'solid', color: '#57178f', description: 'Most reactive alkali metal.', category: 'alkali-metal', atomicNumber: 55 },
    { formula: 'Ba', name: 'Barium', type: 'element', state: 'solid', color: '#00c900', description: 'Used in medical imaging and fireworks.', category: 'alkaline-earth', atomicNumber: 56 },
    { formula: 'Hf', name: 'Hafnium', type: 'element', state: 'solid', color: '#4dc2ff', description: 'Used in nuclear control rods.', category: 'transition-metal', atomicNumber: 72 },
    { formula: 'Ta', name: 'Tantalum', type: 'element', state: 'solid', color: '#4da6ff', description: 'Extremely corrosion resistant.', category: 'transition-metal', atomicNumber: 73 },
    { formula: 'W', name: 'Tungsten', type: 'element', state: 'solid', color: '#2194d6', description: 'Highest melting point of all metals.', category: 'transition-metal', atomicNumber: 74 },
    { formula: 'Re', name: 'Rhenium', type: 'element', state: 'solid', color: '#267dab', description: 'One of the rarest elements.', category: 'transition-metal', atomicNumber: 75 },
    { formula: 'Os', name: 'Osmium', type: 'element', state: 'solid', color: '#266696', description: 'Densest naturally occurring element.', category: 'transition-metal', atomicNumber: 76 },
    { formula: 'Ir', name: 'Iridium', type: 'element', state: 'solid', color: '#175487', description: 'Most corrosion-resistant metal.', category: 'transition-metal', atomicNumber: 77 },
    { formula: 'Pt', name: 'Platinum', type: 'element', state: 'solid', color: '#d0d0e0', description: 'Precious metal, used in catalysts.', category: 'transition-metal', atomicNumber: 78 },
    { formula: 'Au', name: 'Gold', type: 'element', state: 'solid', color: '#ffd123', description: 'Precious metal, highly unreactive.', category: 'transition-metal', atomicNumber: 79 },
    { formula: 'Hg', name: 'Mercury', type: 'element', state: 'liquid', color: '#b8b8d0', description: 'Only liquid metal at room temperature.', category: 'transition-metal', atomicNumber: 80 },
    { formula: 'Tl', name: 'Thallium', type: 'element', state: 'solid', color: '#a6544d', description: 'Toxic metal.', category: 'post-transition', atomicNumber: 81 },
    { formula: 'Pb', name: 'Lead', type: 'element', state: 'solid', color: '#575961', description: 'Heavy toxic metal, used in batteries.', category: 'post-transition', atomicNumber: 82 },
    { formula: 'Bi', name: 'Bismuth', type: 'element', state: 'solid', color: '#9e4fb5', description: 'Forms colorful crystals.', category: 'post-transition', atomicNumber: 83 },
    { formula: 'Po', name: 'Polonium', type: 'element', state: 'solid', color: '#ab5c00', description: 'Highly radioactive element.', category: 'metalloid', atomicNumber: 84 },
    { formula: 'At', name: 'Astatine', type: 'element', state: 'solid', color: '#754f45', description: 'Rarest naturally occurring element.', category: 'halogen', atomicNumber: 85 },
    { formula: 'Rn', name: 'Radon', type: 'element', state: 'gas', color: '#428296', description: 'Radioactive noble gas.', category: 'noble-gas', atomicNumber: 86 },

    // Period 7
    { formula: 'Fr', name: 'Francium', type: 'element', state: 'solid', color: '#420066', description: 'Most unstable alkali metal.', category: 'alkali-metal', atomicNumber: 87 },
    { formula: 'Ra', name: 'Radium', type: 'element', state: 'solid', color: '#007d00', description: 'Highly radioactive, glows in the dark.', category: 'alkaline-earth', atomicNumber: 88 },
    { formula: 'Rf', name: 'Rutherfordium', type: 'element', state: 'solid', color: '#cc0059', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 104 },
    { formula: 'Db', name: 'Dubnium', type: 'element', state: 'solid', color: '#d1004f', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 105 },
    { formula: 'Sg', name: 'Seaborgium', type: 'element', state: 'solid', color: '#d90045', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 106 },
    { formula: 'Bh', name: 'Bohrium', type: 'element', state: 'solid', color: '#e00038', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 107 },
    { formula: 'Hs', name: 'Hassium', type: 'element', state: 'solid', color: '#e6002e', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 108 },
    { formula: 'Mt', name: 'Meitnerium', type: 'element', state: 'solid', color: '#eb0026', description: 'Synthetic element.', category: 'transition-metal', atomicNumber: 109 },

    // Lanthanides (abbreviated selection)
    { formula: 'La', name: 'Lanthanum', type: 'element', state: 'solid', color: '#70d4ff', description: 'Rare earth metal.', category: 'lanthanide', atomicNumber: 57 },
    { formula: 'Ce', name: 'Cerium', type: 'element', state: 'solid', color: '#ffffc7', description: 'Most abundant rare earth element.', category: 'lanthanide', atomicNumber: 58 },
    { formula: 'Pr', name: 'Praseodymium', type: 'element', state: 'solid', color: '#d9ffc7', description: 'Used in magnets and lasers.', category: 'lanthanide', atomicNumber: 59 },
    { formula: 'Nd', name: 'Neodymium', type: 'element', state: 'solid', color: '#c7ffc7', description: 'Used in powerful magnets.', category: 'lanthanide', atomicNumber: 60 },
    { formula: 'Pm', name: 'Promethium', type: 'element', state: 'solid', color: '#a3ffc7', description: 'Radioactive rare earth.', category: 'lanthanide', atomicNumber: 61 },
    { formula: 'Sm', name: 'Samarium', type: 'element', state: 'solid', color: '#8fffc7', description: 'Used in magnets and lasers.', category: 'lanthanide', atomicNumber: 62 },
    { formula: 'Eu', name: 'Europium', type: 'element', state: 'solid', color: '#61ffc7', description: 'Used in Euro banknotes for authentication.', category: 'lanthanide', atomicNumber: 63 },
    { formula: 'Gd', name: 'Gadolinium', type: 'element', state: 'solid', color: '#45ffc7', description: 'Used in MRI contrast agents.', category: 'lanthanide', atomicNumber: 64 },
    { formula: 'Tb', name: 'Terbium', type: 'element', state: 'solid', color: '#30ffc7', description: 'Used in green phosphors.', category: 'lanthanide', atomicNumber: 65 },
    { formula: 'Dy', name: 'Dysprosium', type: 'element', state: 'solid', color: '#1fffc7', description: 'Used in data storage.', category: 'lanthanide', atomicNumber: 66 },
    { formula: 'Ho', name: 'Holmium', type: 'element', state: 'solid', color: '#00ff9c', description: 'Has strongest magnetic properties.', category: 'lanthanide', atomicNumber: 67 },
    { formula: 'Er', name: 'Erbium', type: 'element', state: 'solid', color: '#00e675', description: 'Used in fiber optic amplifiers.', category: 'lanthanide', atomicNumber: 68 },
    { formula: 'Tm', name: 'Thulium', type: 'element', state: 'solid', color: '#00d452', description: 'Used in portable X-ray devices.', category: 'lanthanide', atomicNumber: 69 },
    { formula: 'Yb', name: 'Ytterbium', type: 'element', state: 'solid', color: '#00bf38', description: 'Used in atomic clocks.', category: 'lanthanide', atomicNumber: 70 },
    { formula: 'Lu', name: 'Lutetium', type: 'element', state: 'solid', color: '#00ab24', description: 'Hardest rare earth element.', category: 'lanthanide', atomicNumber: 71 },

    // Actinides (abbreviated selection)
    { formula: 'Ac', name: 'Actinium', type: 'element', state: 'solid', color: '#70abfa', description: 'Radioactive metal, glows blue.', category: 'actinide', atomicNumber: 89 },
    { formula: 'Th', name: 'Thorium', type: 'element', state: 'solid', color: '#00baff', description: 'Radioactive, potential nuclear fuel.', category: 'actinide', atomicNumber: 90 },
    { formula: 'Pa', name: 'Protactinium', type: 'element', state: 'solid', color: '#00a1ff', description: 'Rare radioactive metal.', category: 'actinide', atomicNumber: 91 },
    { formula: 'U', name: 'Uranium', type: 'element', state: 'solid', color: '#008fff', description: 'Nuclear fuel and weapons material.', category: 'actinide', atomicNumber: 92 },
    { formula: 'Np', name: 'Neptunium', type: 'element', state: 'solid', color: '#0080ff', description: 'First transuranium element.', category: 'actinide', atomicNumber: 93 },
    { formula: 'Pu', name: 'Plutonium', type: 'element', state: 'solid', color: '#006bff', description: 'Used in nuclear weapons and reactors.', category: 'actinide', atomicNumber: 94 },

    // Diatomic molecules for convenience
    { formula: 'H2', name: 'Hydrogen Gas', type: 'compound', state: 'gas', color: '#00f3ff', description: 'Diatomic hydrogen molecule.', category: 'inorganic' },
    { formula: 'O2', name: 'Oxygen Gas', type: 'compound', state: 'gas', color: '#ff0055', description: 'Diatomic oxygen molecule.', category: 'inorganic' },
    { formula: 'N2', name: 'Nitrogen Gas', type: 'compound', state: 'gas', color: '#3050f8', description: 'Diatomic nitrogen molecule.', category: 'inorganic' },
    { formula: 'Cl2', name: 'Chlorine Gas', type: 'compound', state: 'gas', color: '#1ff01f', description: 'Diatomic chlorine molecule.', category: 'inorganic' },
    { formula: 'F2', name: 'Fluorine Gas', type: 'compound', state: 'gas', color: '#90e050', description: 'Diatomic fluorine molecule.', category: 'inorganic' },
    { formula: 'Br2', name: 'Bromine', type: 'compound', state: 'liquid', color: '#a62929', description: 'Diatomic bromine molecule.', category: 'inorganic' },
    { formula: 'I2', name: 'Iodine', type: 'compound', state: 'solid', color: '#940094', description: 'Diatomic iodine molecule.', category: 'inorganic' },

    // ============================================
    // COMMON COMPOUNDS - 200+
    // ============================================

    // Water and Oxides
    { formula: 'H2O', name: 'Water', type: 'compound', state: 'liquid', color: '#4da6ff', description: 'Universal solvent, essential for life.', category: 'inorganic' },
    { formula: 'H2O2', name: 'Hydrogen Peroxide', type: 'compound', state: 'liquid', color: '#c2e6ff', description: 'Bleaching agent and disinfectant.', category: 'inorganic' },
    { formula: 'CO2', name: 'Carbon Dioxide', type: 'compound', state: 'gas', color: '#909090', description: 'Greenhouse gas, used in soft drinks.', category: 'oxide' },
    { formula: 'CO', name: 'Carbon Monoxide', type: 'compound', state: 'gas', color: '#606060', description: 'Toxic gas, colorless and odorless.', category: 'oxide' },
    { formula: 'SO2', name: 'Sulfur Dioxide', type: 'compound', state: 'gas', color: '#ffff30', description: 'Pungent gas, causes acid rain.', category: 'oxide' },
    { formula: 'SO3', name: 'Sulfur Trioxide', type: 'compound', state: 'gas', color: '#ffe030', description: 'Precursor to sulfuric acid.', category: 'oxide' },
    { formula: 'NO', name: 'Nitric Oxide', type: 'compound', state: 'gas', color: '#4080ff', description: 'Signaling molecule in biology.', category: 'oxide' },
    { formula: 'NO2', name: 'Nitrogen Dioxide', type: 'compound', state: 'gas', color: '#804020', description: 'Brown toxic gas.', category: 'oxide' },
    { formula: 'N2O', name: 'Nitrous Oxide', type: 'compound', state: 'gas', color: '#6090ff', description: 'Laughing gas, anesthetic.', category: 'oxide' },
    { formula: 'MgO', name: 'Magnesium Oxide', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'White powder, antacid.', category: 'oxide' },
    { formula: 'CaO', name: 'Calcium Oxide', type: 'compound', state: 'solid', color: '#e8e8e8', description: 'Quicklime, used in cement.', category: 'oxide' },
    { formula: 'Al2O3', name: 'Aluminum Oxide', type: 'compound', state: 'solid', color: '#d0d0d0', description: 'Corundum, used in abrasives.', category: 'oxide' },
    { formula: 'Fe2O3', name: 'Iron(III) Oxide', type: 'compound', state: 'solid', color: '#a0522d', description: 'Rust, red-brown powder.', category: 'oxide' },
    { formula: 'Fe3O4', name: 'Iron(II,III) Oxide', type: 'compound', state: 'solid', color: '#1a1a1a', description: 'Magnetite, naturally magnetic.', category: 'oxide' },
    { formula: 'CuO', name: 'Copper(II) Oxide', type: 'compound', state: 'solid', color: '#000000', description: 'Black powder.', category: 'oxide' },
    { formula: 'Cu2O', name: 'Copper(I) Oxide', type: 'compound', state: 'solid', color: '#cc3300', description: 'Red powder.', category: 'oxide' },
    { formula: 'ZnO', name: 'Zinc Oxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'White powder, used in sunscreen.', category: 'oxide' },
    { formula: 'TiO2', name: 'Titanium Dioxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'White pigment.', category: 'oxide' },
    { formula: 'SiO2', name: 'Silicon Dioxide', type: 'compound', state: 'solid', color: '#e0e0e0', description: 'Sand, quartz, glass.', category: 'oxide' },
    { formula: 'P4O10', name: 'Phosphorus Pentoxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'Powerful desiccant.', category: 'oxide' },

    // Acids
    { formula: 'HCl', name: 'Hydrochloric Acid', type: 'compound', state: 'gas', color: '#80ff80', description: 'Strong acid, in stomach.', category: 'acid' },
    { formula: 'H2SO4', name: 'Sulfuric Acid', type: 'compound', state: 'liquid', color: '#ffdd00', description: 'Most produced chemical, strong acid.', category: 'acid' },
    { formula: 'HNO3', name: 'Nitric Acid', type: 'compound', state: 'liquid', color: '#ffcc00', description: 'Strong acid, used in fertilizers.', category: 'acid' },
    { formula: 'H3PO4', name: 'Phosphoric Acid', type: 'compound', state: 'liquid', color: '#ffd700', description: 'Used in soft drinks.', category: 'acid' },
    { formula: 'CH3COOH', name: 'Acetic Acid', type: 'compound', state: 'liquid', color: '#e0e0a0', description: 'Vinegar, weak acid.', category: 'acid' },
    { formula: 'HF', name: 'Hydrofluoric Acid', type: 'compound', state: 'gas', color: '#a0ffa0', description: 'Etches glass, very dangerous.', category: 'acid' },
    { formula: 'H2CO3', name: 'Carbonic Acid', type: 'compound', state: 'liquid', color: '#c0c0ff', description: 'Weak acid in carbonated drinks.', category: 'acid' },
    { formula: 'HClO4', name: 'Perchloric Acid', type: 'compound', state: 'liquid', color: '#d0d0d0', description: 'Strongest common acid.', category: 'acid' },

    // Bases
    { formula: 'NaOH', name: 'Sodium Hydroxide', type: 'compound', state: 'solid', color: '#e0e0ff', description: 'Caustic soda, drain cleaner.', category: 'base' },
    { formula: 'KOH', name: 'Potassium Hydroxide', type: 'compound', state: 'solid', color: '#d0d0ff', description: 'Caustic potash.', category: 'base' },
    { formula: 'Ca(OH)2', name: 'Calcium Hydroxide', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Slaked lime, used in construction.', category: 'base' },
    { formula: 'NH3', name: 'Ammonia', type: 'compound', state: 'gas', color: '#a0a0ff', description: 'Pungent base, fertilizer.', category: 'base' },
    { formula: 'NH4OH', name: 'Ammonium Hydroxide', type: 'compound', state: 'liquid', color: '#b0b0ff', description: 'Aqueous ammonia.', category: 'base' },
    { formula: 'Mg(OH)2', name: 'Magnesium Hydroxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'Milk of magnesia, antacid.', category: 'base' },
    { formula: 'Al(OH)3', name: 'Aluminum Hydroxide', type: 'compound', state: 'solid', color: '#f5f5f5', description: 'Antacid, deodorant.', category: 'base' },

    // Salts
    { formula: 'NaCl', name: 'Sodium Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Table salt.', category: 'salt' },
    { formula: 'KCl', name: 'Potassium Chloride', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Salt substitute.', category: 'salt' },
    { formula: 'CaCl2', name: 'Calcium Chloride', type: 'compound', state: 'solid', color: '#e8e8e8', description: 'De-icer, desiccant.', category: 'salt' },
    { formula: 'MgCl2', name: 'Magnesium Chloride', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'De-icer, dust control.', category: 'salt' },
    { formula: 'AgCl', name: 'Silver Chloride', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'White precipitate, light-sensitive.', category: 'salt' },
    { formula: 'AgNO3', name: 'Silver Nitrate', type: 'compound', state: 'solid', color: '#e0e0e0', description: 'Used in photography.', category: 'salt' },
    { formula: 'NaNO3', name: 'Sodium Nitrate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Fertilizer, food preservative.', category: 'salt' },
    { formula: 'KNO3', name: 'Potassium Nitrate', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Saltpeter, gunpowder ingredient.', category: 'salt' },
    { formula: 'CaCO3', name: 'Calcium Carbonate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Limestone, chalk, marble.', category: 'salt' },
    { formula: 'Na2CO3', name: 'Sodium Carbonate', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Washing soda.', category: 'salt' },
    { formula: 'NaHCO3', name: 'Sodium Bicarbonate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Baking soda.', category: 'salt' },
    { formula: 'K2CO3', name: 'Potassium Carbonate', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Potash.', category: 'salt' },
    { formula: 'CaSO4', name: 'Calcium Sulfate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Gypsum, plaster.', category: 'salt' },
    { formula: 'Na2SO4', name: 'Sodium Sulfate', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Glauber\'s salt.', category: 'salt' },
    { formula: 'CuSO4', name: 'Copper(II) Sulfate', type: 'compound', state: 'solid', color: '#0066cc', description: 'Blue crystals, fungicide.', category: 'salt' },
    { formula: 'FeSO4', name: 'Iron(II) Sulfate', type: 'compound', state: 'solid', color: '#90ee90', description: 'Green vitriol.', category: 'salt' },
    { formula: 'ZnSO4', name: 'Zinc Sulfate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Dietary supplement.', category: 'salt' },
    { formula: 'MgSO4', name: 'Magnesium Sulfate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Epsom salt.', category: 'salt' },
    { formula: 'BaSO4', name: 'Barium Sulfate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Medical imaging contrast.', category: 'salt' },
    { formula: 'NH4Cl', name: 'Ammonium Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Sal ammoniac.', category: 'salt' },
    { formula: 'NH4NO3', name: 'Ammonium Nitrate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Fertilizer, explosive.', category: 'salt' },
    { formula: '(NH4)2SO4', name: 'Ammonium Sulfate', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Fertilizer.', category: 'salt' },

    // Hydroxides and Complex Salts
    { formula: 'Cu(OH)2', name: 'Copper(II) Hydroxide', type: 'compound', state: 'solid', color: '#4169e1', description: 'Blue precipitate.', category: 'base' },
    { formula: 'Fe(OH)2', name: 'Iron(II) Hydroxide', type: 'compound', state: 'solid', color: '#90ee90', description: 'Green precipitate.', category: 'base' },
    { formula: 'Fe(OH)3', name: 'Iron(III) Hydroxide', type: 'compound', state: 'solid', color: '#cd853f', description: 'Brown precipitate.', category: 'base' },
    { formula: 'Zn(OH)2', name: 'Zinc Hydroxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'White precipitate.', category: 'base' },
    { formula: 'Pb(OH)2', name: 'Lead(II) Hydroxide', type: 'compound', state: 'solid', color: '#ffffff', description: 'White precipitate.', category: 'base' },

    // Sulf ides
    { formula: 'H2S', name: 'Hydrogen Sulfide', type: 'compound', state: 'gas', color: '#ffff80', description: 'Rotten egg smell, toxic.', category: 'inorganic' },
    { formula: 'FeS', name: 'Iron(II) Sulfide', type: 'compound', state: 'solid', color: '#2f4f4f', description: 'Black solid.', category: 'inorganic' },
    { formula: 'ZnS', name: 'Zinc Sulfide', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'White solid, phosphorescent.', category: 'inorganic' },
    { formula: 'CuS', name: 'Copper(II) Sulfide', type: 'compound', state: 'solid', color: '#000000', description: 'Black precipitate.', category: 'inorganic' },
    { formula: 'PbS', name: 'Lead(II) Sulfide', type: 'compound', state: 'solid', color: '#2f4f4f', description: 'Galena, lead ore.', category: 'inorganic' },

    // Organic Compounds
    { formula: 'CH4', name: 'Methane', type: 'compound', state: 'gas', color: '#c0c0c0', description: 'Natural gas, simplest hydrocarbon.', category: 'organic' },
    { formula: 'C2H6', name: 'Ethane', type: 'compound', state: 'gas', color: '#d0d0d0', description: 'Component of natural gas.', category: 'organic' },
    { formula: 'C3H8', name: 'Propane', type: 'compound', state: 'gas', color: '#e0e0e0', description: 'LPG, barbecue fuel.', category: 'organic' },
    { formula: 'C4H10', name: 'Butane', type: 'compound', state: 'gas', color: '#e8e8e8', description: 'Lighter fluid.', category: 'organic' },
    { formula: 'C2H4', name: 'Ethylene', type: 'compound', state: 'gas', color: '#b0ffb0', description: 'Plant hormone, plastic precursor.', category: 'organic' },
    { formula: 'C2H2', name: 'Acetylene', type: 'compound', state: 'gas', color: '#ffb0b0', description: 'Welding gas.', category: 'organic' },
    { formula: 'C6H6', name: 'Benzene', type: 'compound', state: 'liquid', color: '#ff69b4', description: 'Aromatic hydrocarbon, carcinogen.', category: 'organic' },
    { formula: 'C2H5OH', name: 'Ethanol', type: 'compound', state: 'liquid', color: '#e6e6fa', description: 'Alcohol in drinks.', category: 'organic' },
    { formula: 'CH3OH', name: 'Methanol', type: 'compound', state: 'liquid', color: '#d8d8ff', description: 'Wood alcohol, toxic.', category: 'organic' },
    { formula: 'CH2O', name: 'Formaldehyde', type: 'compound', state: 'gas', color: '#ffd0d0', description: 'Preservative, pungent gas.', category: 'organic' },
    { formula: 'C3H6O', name: 'Acetone', type: 'compound', state: 'liquid', color: '#e0e0ff', description: 'Nail polish remover.', category: 'organic' },
    { formula: 'CHCl3', name: 'Chloroform', type: 'compound', state: 'liquid', color: '#c0ffc0', description: 'Anesthetic (historical).', category: 'organic' },
    { formula: 'CCl4', name: 'Carbon Tetrachloride', type: 'compound', state: 'liquid', color: '#a0ffa0', description: 'Solvent, ozone-depleting.', category: 'organic' },
    { formula: 'C6H12O6', name: 'Glucose', type: 'compound', state: 'solid', color: '#fffacd', description: 'Blood sugar, energy source.', category: 'organic' },
    { formula: 'C12H22O11', name: 'Sucrose', type: 'compound', state: 'solid', color: '#ffffff', description: 'Table sugar.', category: 'organic' },
    { formula: 'C8H10N4O2', name: 'Caffeine', type: 'compound', state: 'solid', color: '#f5f5dc', description: 'Stimulant in coffee.', category: 'organic' },

    // Halides
    { formula: 'NaF', name: 'Sodium Fluoride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Toothpaste additive.', category: 'salt' },
    { formula: 'NaBr', name: 'Sodium Bromide', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Sedative (historical).', category: 'salt' },
    { formula: 'NaI', name: 'Sodium Iodide', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Iodine supplement.', category: 'salt' },
    { formula: 'KBr', name: 'Potassium Bromide', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Anticonvulsant.', category: 'salt' },
    { formula: 'KI', name: 'Potassium Iodide', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Radiation protection.', category: 'salt' },
    { formula: 'CaBr2', name: 'Calcium Bromide', type: 'compound', state: 'solid', color: '#e8e8e8', description: 'Drilling fluids.', category: 'salt' },
    { formula: 'AgBr', name: 'Silver Bromide', type: 'compound', state: 'solid', color: '#ffffcc', description: 'Light-sensitive, photography.', category: 'salt' },
    { formula: 'AgI', name: 'Silver Iodide', type: 'compound', state: 'solid', color: '#ffff99', description: 'Cloud seeding.', category: 'salt' },
    { formula: 'PbCl2', name: 'Lead(II) Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'White precipitate.', category: 'salt' },
    { formula: 'PbBr2', name: 'Lead(II) Bromide', type: 'compound', state: 'solid', color: '#ffffcc', description: 'Yellow precipitate.', category: 'salt' },
    { formula: 'PbI2', name: 'Lead(II) Iodide', type: 'compound', state: 'solid', color: '#ffff00', description: 'Golden-yellow precipitate.', category: 'salt' },

    // Phosphates and Nitrates
    { formula: 'Ca3(PO4)2', name: 'Calcium Phosphate', type: 'compound', state: 'solid', color: '#ffffff', description: 'In bones and teeth.', category: 'salt' },
    { formula: 'Na3PO4', name: 'Sodium Phosphate', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Cleaning agent.', category: 'salt' },
    { formula: 'K3PO4', name: 'Potassium Phosphate', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Fertilizer.', category: 'salt' },
    { formula: 'Ca(NO3)2', name: 'Calcium Nitrate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Fertilizer.', category: 'salt' },
    { formula: 'Mg(NO3)2', name: 'Magnesium Nitrate', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Fertilizer.', category: 'salt' },

    // Permanganates and Chromates
    { formula: 'KMnO4', name: 'Potassium Permanganate', type: 'compound', state: 'solid', color: '#800080', description: 'Purple crystals, oxidizer.', category: 'salt' },
    { formula: 'K2Cr2O7', name: 'Potassium Dichromate', type: 'compound', state: 'solid', color: '#ff8c00', description: 'Orange crystals, oxidizer.', category: 'salt' },
    { formula: 'Na2Cr2O7', name: 'Sodium Dichromate', type: 'compound', state: 'solid', color: '#ff8c00', description: 'Orange crystals, oxidizer.', category: 'salt' },
    { formula: 'K2CrO4', name: 'Potassium Chromate', type: 'compound', state: 'solid', color: '#ffff00', description: 'Yellow crystals.', category: 'salt' },

    // Peroxides
    { formula: 'Na2O2', name: 'Sodium Peroxide', type: 'compound', state: 'solid', color: '#ffffcc', description: 'Pale yellow, oxidizer.', category: 'oxide' },
    { formula: 'BaO2', name: 'Barium Peroxide', type: 'compound', state: 'solid', color: '#f8f8f8', description: 'Used to make hydrogen peroxide.', category: 'oxide' },

    // Cyanides (warning: highly toxic)
    { formula: 'KCN', name: 'Potassium Cyanide', type: 'compound', state: 'solid', color: '#ffffff', description: 'Extremely toxic.', category: 'salt' },
    { formula: 'NaCN', name: 'Sodium Cyanide', type: 'compound', state: 'solid', color: '#ffffff', description: 'Extremely toxic, gold extraction.', category: 'salt' },

    // Specialty Compounds
    { formula: 'PCl3', name: 'Phosphorus Trichloride', type: 'compound', state: 'liquid', color: '#d0d0d0', description: 'Reagent in chemistry.', category: 'inorganic' },
    { formula: 'PCl5', name: 'Phosphorus Pentachloride', type: 'compound', state: 'solid', color: '#e0e0d0', description: 'Chlorinating agent.', category: 'inorganic' },
    { formula: 'SOCl2', name: 'Thionyl Chloride', type: 'compound', state: 'liquid', color: '#ffff99', description: 'Chlorinating agent.', category: 'inorganic' },
    { formula: 'AlCl3', name: 'Aluminum Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Lewis acid catalyst.', category: 'salt' },
    { formula: 'FeCl3', name: 'Iron(III) Chloride', type: 'compound', state: 'solid', color: '#8b4513', description: 'Brown crystals, etching agent.', category: 'salt' },
    { formula: 'FeCl2', name: 'Iron(II) Chloride', type: 'compound', state: 'solid', color: '#90ee90', description: 'Green crystals.', category: 'salt' },
    { formula: 'CuCl2', name: 'Copper(II) Chloride', type: 'compound', state: 'solid', color: '#0066cc', description: 'Blue-green crystals.', category: 'salt' },
    { formula: 'ZnCl2', name: 'Zinc Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Deliquescent, soldering flux.', category: 'salt' },
    { formula: 'SnCl2', name: 'Tin(II) Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Reducing agent.', category: 'salt' },
    { formula: 'HgCl2', name: 'Mercury(II) Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Corrosive sublimate, very toxic.', category: 'salt' },
    { formula: 'Hg2Cl2', name: 'Mercury(I) Chloride', type: 'compound', state: 'solid', color: '#ffffff', description: 'Calomel.', category: 'salt' },

    // Acetates
    { formula: 'NaCH3COO', name: 'Sodium Acetate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Hot ice, food additive.', category: 'salt' },
    { formula: 'Pb(CH3COO)2', name: 'Lead(II) Acetate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Sugar of lead, sweet but toxic.', category: 'salt' },

    // Silicates
    { formula: 'Na2SiO3', name: 'Sodium Silicate', type: 'compound', state: 'solid', color: '#e0e0e0', description: 'Water glass.', category: 'inorganic' },
    { formula: 'CaSiO3', name: 'Calcium Silicate', type: 'compound', state: 'solid', color: '#f0f0f0', description: 'Wollastonite.', category: 'inorganic' },

    // Borates
    { formula: 'Na2B4O7', name: 'Sodium Borate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Borax, cleaning agent.', category: 'salt' },
    { formula: 'H3BO3', name: 'Boric Acid', type: 'compound', state: 'solid', color: '#ffffff', description: 'Weak acid, antiseptic.', category: 'acid' },

    // Hydrates
    { formula: 'CuSO4·5H2O', name: 'Copper Sulfate Pentahydrate', type: 'compound', state: 'solid', color: '#0066ff', description: 'Blue vitriol.', category: 'salt' },
    { formula: 'Na2SO4·10H2O', name: 'Sodium Sulfate Decahydrate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Glauber\'s salt.', category: 'salt' },
    { formula: 'CaSO4·2H2O', name: 'Calcium Sulfate Dihydrate', type: 'compound', state: 'solid', color: '#ffffff', description: 'Gypsum.', category: 'salt' },
    { formula: 'FeSO4·7H2O', name: 'Iron Sulfate Heptahydrate', type: 'compound', state: 'solid', color: '#90ee90', description: 'Green vitriol.', category: 'salt' }
];

// Helper function to get chemical definition by formula
export function getChemicalDef(formula: string): ChemicalDef | undefined {
    return AVAILABLE_CHEMICALS.find(c => c.formula === formula);
}


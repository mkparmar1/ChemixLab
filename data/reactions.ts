export interface Reaction {
    inputs: string[]; // List of formulas required (sort for matching)
    products: string[]; // Formulas of result
    name: string;
    description: string;
    // Extended details for educational modal
    details?: {
        advantages: string[];
        disadvantages: string[];
        applications: string[];
        safety: string;
        funFact: string;
    };
}

export const REACTIONS: Reaction[] = [
    {
        inputs: ['H2', 'O2'],
        products: ['H2O'],
        name: 'Water Synthesis',
        description: 'Hydrogen burns in Oxygen to produce Water, releasing energy.',
        details: {
            advantages: ['Clean fuel - only water as byproduct', 'High energy output', 'Sustainable with electrolysis'],
            disadvantages: ['Explosive mixture', 'Requires ignition source', 'Storage challenges for H2'],
            applications: ['Rocket fuel', 'Fuel cells', 'Industrial water production'],
            safety: 'EXTREMELY DANGEROUS: Forms explosive mixture. Use in controlled environment only.',
            funFact: 'This reaction powers the Space Shuttle\'s main engines!'
        }
    },
    {
        inputs: ['Cl', 'Na'],
        products: ['NaCl'],
        name: 'Salt Formation',
        description: 'Sodium burns vigorously in Chlorine to form Table Salt.',
        details: {
            advantages: ['Produces essential mineral', 'Exothermic - releases heat', 'Complete reaction'],
            disadvantages: ['Both elements highly reactive', 'Requires controlled conditions', 'Dangerous to handle raw materials'],
            applications: ['Food seasoning production', 'Chemical manufacturing', 'De-icing roads'],
            safety: 'Chlorine gas is toxic. Sodium ignites on contact with water. Professional lab only.',
            funFact: 'Two deadly elements combine to make something we eat every day!'
        }
    },
    {
        inputs: ['C', 'O2'],
        products: ['CO2'],
        name: 'Carbon Combustion',
        description: 'Carbon reacts with Oxygen to release Carbon Dioxide.',
        details: {
            advantages: ['Major energy source', 'Simple reaction', 'Carbon dioxide is non-toxic in low amounts'],
            disadvantages: ['Greenhouse gas emission', 'Incomplete combustion creates CO', 'Non-renewable carbon source'],
            applications: ['Power generation', 'Heating', 'Steel manufacturing'],
            safety: 'Well-ventilated area required. Carbon monoxide risk with incomplete combustion.',
            funFact: 'This is the same reaction that happens when you burn charcoal for BBQ!'
        }
    },
    {
        inputs: ['H2', 'N2'],
        products: ['NH3'],
        name: 'Ammonia Synthesis (Haber Process)',
        description: 'Nitrogen and Hydrogen react under high pressure to form Ammonia.',
        details: {
            advantages: ['Produces fertilizer', 'Scalable industrial process', 'Feeds billions of people'],
            disadvantages: ['High temperature and pressure needed', 'Energy intensive', 'Catalyst required'],
            applications: ['Fertilizer production', 'Cleaning products', 'Refrigerant'],
            safety: 'Ammonia is toxic and corrosive. Use proper ventilation.',
            funFact: 'Won Nobel Prize in 1918 - literally changed world agriculture forever!'
        }
    },
    {
        inputs: ['HCl', 'NaOH'],
        products: ['H2O', 'NaCl'],
        name: 'Neutralization',
        description: 'Acid and Base react to form Water and Salt.',
        details: {
            advantages: ['Neutralizes dangerous chemicals', 'Produces safe products', 'Exothermic - heat indicator'],
            disadvantages: ['Heat release can be violent', 'Requires careful mixing', 'Splashing risk'],
            applications: ['Waste treatment', 'pH adjustment', 'Medicine (antacids)'],
            safety: 'Both acid and base are corrosive. Wear protective equipment. Add acid to water, never reverse.',
            funFact: 'Your stomach uses HCl, and antacids use bases to neutralize it!'
        }
    },
    {
        inputs: ['Fe', 'H2O', 'O2'],
        products: ['Fe2O3'],
        name: 'Rusting',
        description: 'Iron reacts with Oxygen and Water to form Rust.',
        details: {
            advantages: ['Natural protective layer (sometimes)', 'Visible corrosion indicator'],
            disadvantages: ['Weakens metal structures', 'Economically costly', 'Difficult to prevent completely'],
            applications: ['Pigments (iron oxide red)', 'Study of corrosion'],
            safety: 'Rust itself is not dangerous, but weakened structures can collapse.',
            funFact: 'Rust costs the global economy over $2.5 trillion annually in repairs!'
        }
    },
    {
        inputs: ['Mg', 'O2'],
        products: ['MgO'],
        name: 'Magnesium Combustion',
        description: 'Magnesium burns with brilliant white light to form Magnesium Oxide.',
        details: {
            advantages: ['Extremely bright light', 'High temperature', 'Clean reaction'],
            disadvantages: ['Light can damage eyes', 'Very hot', 'Hard to extinguish'],
            applications: ['Flares', 'Fireworks', 'Photography (historical flashbulbs)'],
            safety: 'NEVER look directly at burning magnesium. Can cause permanent eye damage. Cannot be extinguished with water.',
            funFact: 'Burns at 3,100°C (5,610°F) - hot enough to melt most metals!'
        }
    },
    {
        inputs: ['CH4', 'O2'],
        products: ['CO2', 'H2O'],
        name: 'Methane Combustion',
        description: 'Natural gas burns in oxygen producing energy, CO2, and water.',
        details: {
            advantages: ['Clean-burning fossil fuel', 'High energy density', 'Abundant resource'],
            disadvantages: ['Greenhouse gas when uncombusted', 'Non-renewable', 'Methane leaks harmful'],
            applications: ['Home heating', 'Power generation', 'Cooking'],
            safety: 'Explosive in confined spaces. Odorless (mercaptan added for detection). Ensure ventilation.',
            funFact: 'This is what happens in your gas stove every time you cook!'
        }
    },
    {
        inputs: ['H2SO4', 'NaOH'],
        products: ['H2O', 'Na2SO4'],
        name: 'Sulfuric Acid Neutralization',
        description: 'Sulfuric acid neutralizes sodium hydroxide forming water and sodium sulfate.',
        details: {
            advantages: ['Produces useful salt', 'Neutralizes dangerous acid', 'Industrial importance'],
            disadvantages: ['Violent heat release', 'Splashing risk', 'Requires precise control'],
            applications: ['Waste treatment', 'Battery recycling', 'Chemical manufacturing'],
            safety: 'H2SO4 is one of the most dangerous acids. Can cause severe burns. Always add acid to water slowly.',
            funFact: 'Sulfuric acid is the most produced chemical in the world!'
        }
    },
    {
        inputs: ['AgNO3', 'NaCl'],
        products: ['AgCl', 'NaNO3'],
        name: 'Silver Chloride Precipitation',
        description: 'White precipitate forms when silver nitrate meets salt solution.',
        details: {
            advantages: ['Beautiful demonstration', 'Instant visible reaction', 'Used in  chemical analysis'],
            disadvantages: ['Silver compounds expensive', 'Light-sensitive product', 'Waste disposal concerns'],
            applications: ['Photographic film (historical)', 'Chemical testing', 'Educational demonstrations'],
            safety: 'Silver nitrate stains skin brown/black (temporary). Avoid contact.',
            funFact: 'This reaction was the basis of photography for over 150 years!'
        }
    },
    {
        inputs: ['CuSO4', 'NaOH'],
        products: ['Cu(OH)2', 'Na2SO4'],
        name: 'Copper Hydroxide Precipitation',
        description: 'Blue precipitate of copper hydroxide forms in this reaction.',
        details: {
            advantages: ['Beautiful blue color', 'Demonstrates precipitation', 'Educational value'],
            disadvantages: ['Copper compounds can be toxic', 'Requires careful disposal', 'Product decomposes over time'],
            applications: ['Fungicide in agriculture', 'Wood preservative', 'Educational experiments'],
            safety: 'Copper compounds harmful if ingested. NaOH is corrosive. Wear gloves.',
            funFact: 'The gorgeous blue color is why copper compounds are used in art and pigments!'
        }
    },
    {
        inputs: ['Mg', 'CuSO4'],
        products: ['MgSO4', 'Cu'],
        name: 'Magnesium Displacement',
        description: 'More reactive magnesium displaces copper from copper sulfate.',
        details: {
            advantages: ['Demonstrates reactivity series', 'Produces pure copper', 'Exothermic reaction'],
            disadvantages: ['Slow process', 'Incomplete reaction possible', 'Side reactions can occur'],
            applications: ['Metal extraction', 'Demonstrating electrochemistry', 'Copper recovery'],
            safety: 'Handle with care. Magnesium powder can ignite. Keep away from flames.',
            funFact: 'This is similar to how ancient blacksmiths would purify metals!'
        }
    },
    {
        inputs: ['Zn', 'HCl'],
        products: ['ZnCl2', 'H2'],
        name: 'Zinc and Hydrochloric Acid',
        description: 'Zinc reacts with hydrochloric acid producing hydrogen gas.',
        details: {
            advantages: ['Easy hydrogen generation', 'Safe demonstration', 'Clear visual bubbles'],
            disadvantages: ['Hydrogen is explosive', 'HCl corrosive', 'Requires ventilation'],
            applications: ['Laboratory hydrogen source', 'Educational demonstrations', 'Chemical testing'],
            safety: 'Hydrogen is explosive. No flames nearby. Ensure good ventilation.',
            funFact: 'This is how hydrogen was first discovered by Henry Cavendish in 1766!'
        }
    },
    {
        inputs: ['Fe', 'CuSO4'],
        products: ['FeSO4', 'Cu'],
        name: 'Iron Displacement',
        description: 'Iron displaces copper, solution changes from blue to green.',
        details: {
            advantages: ['Color change visible', 'Copper recovery possible', 'Demonstrates reactivity'],
            disadvantages: ['Slow reaction', 'Incomplete conversion', 'Iron may rust'],
            applications: ['Copper recovery from waste', 'Educational chemistry', 'Demonstrates redox reactions'],
            safety: 'Copper sulfate irritates skin. Wear protective equipment.',
            funFact: 'The color  change from blue to green is instant visual feedback!'
        }
    },
    {
        inputs: ['Ca', 'O2'],
        products: ['CaO'],
        name: 'Calcium Oxide Formation',
        description: 'Calcium burns in oxygen to form quicklime.',
        details: {
            advantages: ['Produces useful industrial chemical', 'High heat release', 'Ancient process'],
            disadvantages: ['Very high temperature required', 'Calcium reactive', 'Product very caustic'],
            applications: ['Cement production', 'Water treatment', 'Steel manufacturing'],
            safety: 'Quicklime reacts violently with water releasing heat. Can cause severe burns.',
            funFact: 'Ancient Romans used quicklime to make the concrete that still stands today!'
        }
    },
    {
        inputs: ['S', 'H2'],
        products: ['H2S'],
        name: 'Hydrogen Sulfide Synthesis',
        description: 'Sulfur combines with hydrogen to form rotten-egg smelling gas.',
        details: {
            advantages: ['Industrial importance', 'Natural process', 'Sulfur recovery'],
            disadvantages: ['Extremely toxic', 'Foul odor', 'Corrodes metals'],
            applications: ['Sulfur production', 'Chemical synthesis', 'Warning sign in gas leaks'],
            safety: 'HIGHLY TOXIC. Deadens sense of smell at high concentrations. Can be fatal.',
            funFact: 'The smell of rotten eggs is H2S - even tiny amounts are detectable!'
        }
    },
    {
        inputs: ['CaCO3'],
        products: ['CaO', 'CO2'],
        name: 'Limestone Decomposition',
        description: 'Heat breaks down limestone into quicklime and carbon dioxide.',
        details: {
            advantages: ['Produces quicklime industrially', 'Known since ancient times', 'Scalable process'],
            disadvantages: ['High energy requirement', 'CO2 emission', 'High temperature needed'],
            applications: ['Cement production', 'lime production', 'CO2 industrial source'],
            safety: 'High temperatures and CO2 release. Proper ventilation critical.',
            funFact: 'This is one of the oldest chemical processes - used for thousands of years!'
        }
    },
    {
        inputs: ['C', 'H2O'],
        products: ['CO', 'H2'],
        name: 'Water Gas Reaction',
        description: 'Steam reacts with hot carbon to produce combustible gas mixture.',
        details: {
            advantages: ['Produces fuel gas', 'Historical industrial significance', 'Syngas production'],
            disadvantages: ['Carbon monoxide toxic', 'High temperature required', 'Endothermic process'],
            applications: ['Historical town gas', 'Syngas for synthesis', 'Hydrogen production'],
            safety: 'Carbon monoxide is colorless, odorless, and deadly. Extreme caution required.',
            funFact: 'This reaction fueled entire cities in the 1800s before natural gas!'
        }
    },
    {
        inputs: ['Na', 'H2O'],
        products: ['NaOH', 'H2'],
        name: 'Sodium Water Reaction',
        description: 'Sodium reacts violently with water, producing heat and hydrogen gas.',
        details: {
            advantages: ['Demonstrates alkali metal reactivity', 'Produces hydrogen', 'Spectacular demonstration'],
            disadvantages: ['Extremely violent', 'Fire and explosion risk', 'Caustic product'],
            applications: ['Educational demonstrations', 'NaOH production (industrial)', 'Reactivity studies'],
            safety: 'EXTREMELY DANGEROUS. Sodium stored under oil. Water reaction can cause fires and explosions.',
            funFact: 'So reactive it\'s stored in oil to prevent contact with air moisture!'
        }
    },
    {
        inputs: ['NH3', 'HCl'],
        products: ['NH4Cl'],
        name: 'Ammonium Chloride Formation',
        description: 'Ammonia gas and hydrogen chloride form white smoke of ammonium chloride.',
        details: {
            advantages: ['Dramatic white smoke demonstration', 'Room temperature reaction', 'No catalyst needed'],
            disadvantages: ['Both gases irritating', 'Requires proper ventilation', 'Product sublimes'],
            applications: ['Chemical demonstrations', 'Soldering flux', 'Cough medicine'],
            safety: 'Ammonia and HCl both irritate respiratory system. Use fume hood.',
            funFact: 'This reaction creates beautiful white smoke clouds - a classic chemistry demo!'
        }
    },
    {
        inputs: ['H2O2'],
        products: ['H2O', 'O2'],
        name: 'Hydrogen Peroxide Decomposition',
        description: 'Hydrogen peroxide breaks down into water and oxygen gas.',
        details: {
            advantages: ['Oxygen production', 'Self-decomposing (safe storage limited)', 'Environmentally friendly products'],
            disadvantages: ['Slow without catalyst', 'H2O2 can burn skin', 'Explosive at high concentrations'],
            applications: ['Oxygen generation', 'Rocket propellant', 'Bleaching'],
            safety: 'Concentrated H2O2 dangerous. Can cause burns. Explosive above 70% concentration.',
            funFact: 'This reaction can be accelerated 1000x using a catalyst like manganese dioxide!'
        }
    },
    {
        inputs: ['Al', 'Fe2O3'],
        products: ['Fe', 'Al2O3'],
        name: 'Thermite Reaction',
        description: 'Aluminum reduces iron oxide in extremely exothermic reaction.',
        details: {
            advantages: ['Produces molten iron', 'No external heat needed once started', 'Industrial welding'],
            disadvantages: ['Extremely hot (2500°C)', 'Cannot be extinguished', 'Very dangerous'],
            applications: ['Railroad track welding', 'Military applications', 'Metal cutting'],
            safety: 'EXTREMELY DANGEROUS. Produces molten iron. Can melt through metal. Wear full protection.',
            funFact: 'So hot it can burn underwater - used to cut ship hulls in salvage operations!'
        }
    },
    {
        inputs: ['Ca', 'H2O'],
        products: ['Ca(OH)2', 'H2'],
        name: 'Calcium Water Reaction',
        description: 'Calcium reacts with water forming calcium hydroxide and hydrogen gas.',
        details: {
            advantages: ['Demonstrates alkaline earth reactivity', 'Produces slaked lime', 'Hydrogen generation'],
            disadvantages: ['Vigorous reaction', 'Heat release', 'Caustic product'],
            applications: ['Slaked lime production', 'pH adjustment', 'Construction materials'],
            safety: 'Calcium hydroxide caustic. Hydrogen flammable. Use proper ventilation.',
            funFact: 'Produces "limewater" - the classic test for carbon dioxide in chemistry class!'
        }
    },
    {
        inputs: ['S', 'O2'],
        products: ['SO2'],
        name: 'Sulfur Combustion',
        description: 'Sulfur burns with blue flame producing pungent Sulfur Dioxide gas.',
        details: {
            advantages: ['Blue flame distinctive', 'Sulfuric acid production step', 'Industrial scale process'],
            disadvantages: ['Toxic SO2 gas', 'Acid rain contributor', 'Respiratory irritant'],
            applications: ['Sulfuric acid manufacturing', 'Wine preservation', 'Bleaching agent'],
            safety: 'SO2 is toxic and causes acid rain. Use fume hood. Avoid inhalation.',
            funFact: 'The blue flame of burning sulfur is one of the most distinctive in chemistry!'
        }
    },
    {
        inputs: ['NH3', 'O2'],
        products: ['NO', 'H2O'],
        name: 'Ammonia Oxidation (Ostwald Process)',
        description: 'Ammonia oxidizes to nitric oxide - first step in nitric acid production.',
        details: {
            advantages: ['Produces nitric acid precursor', 'Industrial fertilizer route', 'High yield with catalyst'],
            disadvantages: ['High temperature needed', 'Platinum catalyst expensive', 'Toxic NO gas'],
            applications: ['Nit ric acid production', 'Fertilizer manufacturing', 'Explosives synthesis'],
            safety: 'NO gas extremely toxic. Converts to NO2 in air. Professional facilities only.',
            funFact: 'Named after Wilhelm Ostwald who won the 1909 Nobel Prize for this process!'
        }
    }
];

export const checkReaction = (chemicals: string[]): Reaction | null => {
    // Sort inputs to match regardless of order
    const sortedInputs = [...chemicals].sort();

    return REACTIONS.find(r => {
        const sortedRinputs = [...r.inputs].sort();
        return JSON.stringify(sortedInputs) === JSON.stringify(sortedRinputs);
    }) || null;
};

export const isValidSubset = (chemicals: string[]): boolean => {
    if (chemicals.length === 0) return true;
    return REACTIONS.some(r => {
        return chemicals.every(c => r.inputs.includes(c));
    });
};

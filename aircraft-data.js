const aircraftData = [
    {
        id: "b737",
        manufacturer: "Boeing",
        model: "737 MAX 8",
        category: "commercial",
        description: "The Boeing 737 MAX is a narrow-body aircraft series designed and produced by Boeing Commercial Airplanes as the fourth generation of the Boeing 737.",
        capacity: "162-210 passengers",
        range: "3,550 nmi (6,570 km)",
        cruiseSpeed: "Mach 0.79 (453 kn; 839 km/h)",
        variants: ["737 MAX 7", "737 MAX 8", "737 MAX 9", "737 MAX 10"]
    },
    {
        id: "a320",
        manufacturer: "Airbus",
        model: "A320neo",
        category: "commercial",
        description: "The Airbus A320neo family is a development of the A320 family of narrow-body airliners produced by Airbus.",
        capacity: "150-180 passengers",
        range: "3,500 nmi (6,500 km)",
        cruiseSpeed: "Mach 0.78 (447 kn; 829 km/h)",
        variants: ["A319neo", "A320neo", "A321neo"]
    },
    {
        id: "b777",
        manufacturer: "Boeing",
        model: "777-300ER",
        category: "commercial",
        description: "The Boeing 777 is a long-range wide-body twin-engine jet airliner developed and manufactured by Boeing Commercial Airplanes.",
        capacity: "396 passengers",
        range: "7,370 nmi (13,649 km)",
        cruiseSpeed: "Mach 0.84 (482 kn; 892 km/h)",
        variants: ["777-200ER", "777-200LR", "777-300ER", "777F"]
    },
    {
        id: "a350",
        manufacturer: "Airbus",
        model: "A350-900",
        category: "commercial",
        description: "The Airbus A350 is a long-range, wide-body twin-engine jet airliner developed by Airbus.",
        capacity: "300-350 passengers",
        range: "8,100 nmi (15,000 km)",
        cruiseSpeed: "Mach 0.85 (488 kn; 903 km/h)",
        variants: ["A350-900", "A350-1000", "A350F"]
    },
    {
        id: "c172",
        manufacturer: "Cessna",
        model: "172 Skyhawk",
        category: "general",
        description: "The Cessna 172 Skyhawk is an American four-seat, single-engine, high wing, fixed-wing aircraft made by the Cessna Aircraft Company.",
        capacity: "4 people",
        range: "640 nmi (1,185 km)",
        cruiseSpeed: "122 kn (226 km/h)",
        variants: ["172A to 172S", "Cutlass RG", "Hawk XP"]
    },
    {
        id: "sr22",
        manufacturer: "Cirrus",
        model: "SR22",
        category: "general",
        description: "The Cirrus SR22 is a single-engine four- or five-seat composite aircraft built by Cirrus Aircraft. It features a whole-plane parachute recovery system.",
        capacity: "4-5 people",
        range: "1,049 nmi (1,943 km)",
        cruiseSpeed: "183 kn (339 km/h)",
        variants: ["SR22", "SR22T", "Generation 1 to 6"]
    },
    {
        id: "f35",
        manufacturer: "Lockheed Martin",
        model: "F-35 Lightning II",
        category: "military",
        description: "The F-35 is a family of single-seat, single-engine, all-weather stealth multirole combat aircraft that is intended to perform both air superiority and strike missions.",
        capacity: "1 pilot",
        range: "1,500 nmi (2,800 km)",
        cruiseSpeed: "Mach 1.6 (1,060 kn; 1,960 km/h) max",
        variants: ["F-35A (CTOL)", "F-35B (STOVL)", "F-35C (CV)"]
    },
    {
        id: "c130",
        manufacturer: "Lockheed Martin",
        model: "C-130 Hercules",
        category: "military",
        description: "The Lockheed C-130 Hercules is an American four-engine turboprop military transport aircraft.",
        capacity: "92 passengers or 64 airborne troops",
        range: "2,050 nmi (3,800 km)",
        cruiseSpeed: "292 kn (540 km/h)",
        variants: ["C-130H", "C-130J Super Hercules", "AC-130"]
    },
    {
        id: "pc12",
        manufacturer: "Pilatus",
        model: "PC-12 NGX",
        category: "general",
        description: "The Pilatus PC-12 is a single-engine turboprop passenger and cargo aircraft manufactured by Pilatus Aircraft of Switzerland.",
        capacity: "Up to 9 passengers",
        range: "1,803 nmi (3,339 km)",
        cruiseSpeed: "290 kn (537 km/h)",
        variants: ["PC-12/41", "PC-12/45", "PC-12/47", "PC-12 NG", "PC-12 NGX"]
    },
    {
        id: "g650",
        manufacturer: "Gulfstream",
        model: "G650",
        category: "commercial",
        description: "The Gulfstream G650 is a large business jet produced by Gulfstream Aerospace.",
        capacity: "11 to 18 passengers",
        range: "7,000 nmi (12,964 km)",
        cruiseSpeed: "Mach 0.85 (488 kn; 904 km/h)",
        variants: ["G650", "G650ER"]
    }
];

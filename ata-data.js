const ataChapters = [
    {
        number: "00",
        name: "General",
        category: "general",
        description: "General information, maintenance procedures, and techniques applicable to the entire aircraft. This chapter contains information that doesn't fit into other specific chapters.",
        examples: [
            "Aircraft general specifications and limitations",
            "Maintenance planning procedures",
            "Weight and balance data",
            "Ground handling and servicing procedures",
            "General safety precautions"
        ],
        subChapters: ["00-10 Maintenance Practices", "00-20 Standard Practices", "00-50 Unclassified"]
    },
    {
        number: "05",
        name: "Periodic Inspections",
        category: "general",
        description: "Time limitation/maintenance checks, scheduled maintenance inspections, and periodic inspection programs for the aircraft.",
        examples: [
            "A-Check procedures (every 500-800 flight hours)",
            "B-Check procedures (every 4-6 months)",
            "C-Check procedures (every 18-24 months)",
            "D-Check procedures (heavy maintenance every 6-10 years)",
            "Daily and weekly inspection requirements"
        ],
        subChapters: ["05-10 Time Limits", "05-20 Scheduled Maintenance Checks", "05-50 Unscheduled Maintenance"]
    },
    {
        number: "06",
        name: "Dimensions and Areas",
        category: "general",
        description: "Physical dimensions, areas, and station locations of the aircraft structure and components.",
        examples: [
            "Overall aircraft length, height, wingspan",
            "Fuselage station locations (FS)",
            "Wing station locations (WS)",
            "Buttock line (BL) references",
            "Water line (WL) references",
            "Surface areas of wings, stabilizers, control surfaces"
        ],
        subChapters: ["06-10 Dimensions", "06-20 Areas", "06-30 Reference Lines"]
    },
    {
        number: "07",
        name: "Lifting and Shoring",
        category: "general",
        description: "Procedures and equipment for jacking, hoisting, lifting, and shoring the aircraft during maintenance operations.",
        examples: [
            "Main jack point locations and capacities",
            "Jacking procedures for landing gear retraction tests",
            "Hoisting procedures for engine changes",
            "Shoring requirements during major repairs",
            "Equipment specifications and safety requirements"
        ],
        subChapters: ["07-10 Jacking", "07-20 Shoring", "07-30 Hoisting and Lifting"]
    },
    {
        number: "08",
        name: "Leveling and Weighing",
        category: "general",
        description: "Procedures for leveling the aircraft and determining weight and center of gravity.",
        examples: [
            "Aircraft leveling procedures using spirit levels",
            "Weight and balance equipment setup",
            "Weighing procedures with fuel and oil corrections",
            "Center of gravity calculations",
            "Empty weight determination",
            "Loading manifests and limits"
        ],
        subChapters: ["08-10 Weighing and Balancing", "08-20 Leveling"]
    },
    {
        number: "09",
        name: "Towing and Taxiing",
        category: "general",
        description: "Ground handling procedures including towing, taxiing, parking, mooring, and ground maneuvering.",
        examples: [
            "Tow bar attachment procedures",
            "Towing speed limitations and clearances",
            "Hand signals for ground crew",
            "Engine taxiing procedures",
            "Parking brake setting requirements",
            "Mooring and tie-down procedures for outdoor storage"
        ],
        subChapters: ["09-10 Towing", "09-20 Taxiing", "09-30 Parking and Mooring"]
    },
    {
        number: "10",
        name: "Parking, Mooring, Storage, and Return to Service",
        category: "general",
        description: "Long-term and short-term storage procedures, preservation methods, and return to service requirements.",
        examples: [
            "Short-term parking procedures (up to 7 days)",
            "Long-term storage preparation (over 30 days)",
            "Engine preservation procedures",
            "Cockpit and cabin sealing procedures",
            "Corrosion prevention during storage",
            "Post-storage inspection and return to service checklists"
        ],
        subChapters: ["10-10 Parking and Storage", "10-20 Mooring", "10-30 Return to Service"]
    },
    {
        number: "11",
        name: "Placards and Markings",
        category: "general",
        description: "Required placards, warning labels, markings, and external paint schemes for the aircraft.",
        examples: [
            "Emergency exit markings",
            "No Step areas on wings and fuselage",
            "Fuel tank capacity placards",
            "Speed limitation placards in cockpit",
            "Smoking prohibited signs",
            "Ground handling markings (jacking points, tie-down rings)"
        ],
        subChapters: ["11-10 Exterior Color Schemes", "11-20 Exterior Markings", "11-30 Interior Markings"]
    },
    {
        number: "12",
        name: "Servicing - Routine Maintenance",
        category: "general",
        description: "Routine servicing procedures including lubrication, fluid replenishment, and general servicing tasks.",
        examples: [
            "Engine oil servicing intervals and specifications",
            "Hydraulic fluid type and servicing procedures",
            "Landing gear lubrication points",
            "Fuel filter element replacement",
            "Oxygen system servicing",
            "Potable water system servicing and sanitization"
        ],
        subChapters: ["12-10 Servicing Schedule", "12-20 Lubrication", "12-30 Fluid Servicing"]
    },
    {
        number: "18",
        name: "Vibration and Noise Analysis (Helicopter Only)",
        category: "systems",
        description: "Vibration monitoring, analysis, and noise measurement for helicopter rotor systems and dynamic components.",
        examples: [
            "Main rotor tracking and balancing",
            "Tail rotor vibration analysis",
            "Drive system vibration monitoring",
            "Ground resonance testing",
            "HUMS (Health and Usage Monitoring System) data analysis",
            "Cabin noise level measurements"
        ],
        subChapters: ["18-10 Vibration Analysis", "18-20 Noise Analysis", "18-30 Rotor Tracking"]
    },
    {
        number: "20",
        name: "Standard Practices - Airframe",
        category: "structure",
        description: "Standard maintenance practices and procedures specific to airframe structures and repairs.",
        examples: [
            "Rivet removal and installation procedures",
            "Torque value specifications for structural fasteners",
            "Composite material repair procedures",
            "Sheet metal repair techniques",
            "Sealant application procedures",
            "Non-destructive testing (NDT) methods"
        ],
        subChapters: ["20-10 General Practices", "20-20 Structural Repair", "20-30 NDT Methods"]
    },
    {
        number: "21",
        name: "Air Conditioning",
        category: "systems",
        description: "Environmental control systems including cabin air conditioning, pressurization, heating, and temperature control.",
        examples: [
            "Air cycle machine operation and maintenance",
            "Pack (Pneumatic Air Cycle Kit) system troubleshooting",
            "Temperature control zone adjustments",
            "Cabin pressure controller calibration",
            "Outflow valve maintenance",
            "Refrigeration system servicing (if applicable)"
        ],
        subChapters: ["21-10 Compression", "21-20 Distribution", "21-30 Pressurization Control", "21-40 Heating", "21-50 Cooling", "21-60 Temperature Control"]
    },
    {
        number: "22",
        name: "Auto Flight",
        category: "systems",
        description: "Automatic flight control systems including autopilot, flight director, auto-throttle, and related systems.",
        examples: [
            "Autopilot engagement and mode selection",
            "Flight director system calibration",
            "Auto-throttle system maintenance",
            "Yaw damper operation and rigging",
            "Autopilot servo replacement procedures",
            "Approach coupling and autoland systems"
        ],
        subChapters: ["22-10 Autopilot", "22-20 Speed-Attitude Correction", "22-30 Auto Throttle", "22-40 System Monitor", "22-50 Aerodynamic Load Alleviating"]
    },
    {
        number: "23",
        name: "Communications",
        category: "systems",
        description: "Voice communication systems including VHF, HF, interphone, passenger address, and cockpit voice recorder.",
        examples: [
            "VHF radio transceiver maintenance",
            "HF antenna tuning procedures",
            "Cockpit voice recorder (CVR) testing",
            "Passenger address system checks",
            "Interphone system troubleshooting",
            "SATCOM (Satellite Communications) system"
        ],
        subChapters: ["23-10 Speech", "23-20 Data Transmission", "23-30 Entertainment", "23-40 Interphone", "23-50 Audio Integration", "23-60 Static Discharge"]
    },
    {
        number: "24",
        name: "Electrical Power",
        category: "systems",
        description: "Electrical power generation, conversion, distribution, and battery systems for the aircraft.",
        examples: [
            "Generator/alternator maintenance and output testing",
            "Battery capacity checks and charging",
            "APU generator operation",
            "Transformer rectifier unit (TRU) maintenance",
            "Bus tie relay operation",
            "External power receptacle servicing",
            "Static inverter testing"
        ],
        subChapters: ["24-10 Generator Drive", "24-20 AC Generation", "24-30 DC Generation", "24-40 External Power", "24-50 AC Conversion", "24-60 DC Conversion"]
    },
    {
        number: "25",
        name: "Equipment/Furnishings",
        category: "structure",
        description: "Passenger cabin equipment, furnishings, seats, galleys, lavatories, and interior components.",
        examples: [
            "Passenger seat installation and tracking",
            "Galley equipment maintenance",
            "Lavatory service panel access",
            "Emergency equipment stowage",
            "Carpet and sidewall panel replacement",
            "Overhead bin operation and adjustment",
            "Class divider installation"
        ],
        subChapters: ["25-10 Flight Compartment", "25-20 Passenger Compartment", "25-30 Buffet/Galley", "25-40 Lavatories", "25-50 Additional Compartments", "25-60 Emergency Equipment"]
    },
    {
        number: "26",
        name: "Fire Protection",
        category: "systems",
        description: "Fire detection and extinguishing systems for engines, APU, cargo compartments, and lavatories.",
        examples: [
            "Engine fire detector loop testing",
            "Fire extinguisher bottle pressure checks",
            "Smoke detector functional testing",
            "APU fire protection system maintenance",
            "Cargo compartment smoke detection system",
            "Lavatory smoke detector replacement",
            "Fire switch operation verification"
        ],
        subChapters: ["26-10 Detection", "26-20 Extinguishing", "26-30 Explosion Suppression"]
    },
    {
        number: "27",
        name: "Flight Controls",
        category: "systems",
        description: "Primary and secondary flight control systems including ailerons, elevators, rudder, spoilers, flaps, and slats.",
        examples: [
            "Aileron rigging and travel checks",
            "Elevator cable tension adjustments",
            "Rudder system free play inspection",
            "Flap position sensor calibration",
            "Slat actuator replacement",
            "Spoiler panel rigging",
            "Flight control cable lubrication",
            "Hydraulic PCU (Power Control Unit) servicing"
        ],
        subChapters: ["27-10 Aileron", "27-20 Rudder", "27-30 Elevator", "27-40 Horizontal Stabilizer", "27-50 Flaps", "27-60 Spoiler, Drag Devices", "27-70 Gust Lock/Damper", "27-80 Lift Augmentation"]
    },
    {
        number: "28",
        name: "Fuel",
        category: "systems",
        description: "Fuel storage, distribution, indication, dump, and management systems.",
        examples: [
            "Fuel quantity indication system (FQIS) calibration",
            "Fuel pump replacement procedures",
            "Fuel filter differential pressure checks",
            "Cross-feed valve operation testing",
            "Fuel tank sump drain procedures",
            "Refuel/defuel panel operation",
            "Fuel jettison system testing",
            "Fuel temperature monitoring"
        ],
        subChapters: ["28-10 Storage", "28-20 Distribution", "28-30 Dump", "28-40 Indicating"]
    },
    {
        number: "29",
        name: "Hydraulic Power",
        category: "systems",
        description: "Hydraulic power generation, distribution, reservoirs, and fluid management systems.",
        examples: [
            "Hydraulic pump performance testing",
            "System pressure regulation checks",
            "Hydraulic reservoir servicing procedures",
            "Filter change intervals and procedures",
            "Accumulator precharge pressure verification",
            "Hydraulic fluid type specifications (e.g., Skydrol)",
            "Pressure relief valve adjustment",
            "Leak detection and repair procedures"
        ],
        subChapters: ["28-10 Main System", "29-20 Auxiliary System", "29-30 Indicating"]
    },
    {
        number: "30",
        name: "Ice and Rain Protection",
        category: "systems",
        description: "Anti-ice and de-ice systems for wings, engines, windshields, pitot tubes, and other critical surfaces.",
        examples: [
            "Wing anti-ice bleed air system operation",
            "Engine cowl anti-ice valve testing",
            "Windshield heating element resistance checks",
            "Pitot tube heater functionality tests",
            "Propeller de-ice boots (if applicable)",
            "Pneumatic de-ice boot operation",
            "Rain repellent system servicing",
            "Ice detector sensor maintenance"
        ],
        subChapters: ["30-10 Airfoil", "30-20 Air Intakes", "30-30 Pitot and Static", "30-40 Windows, Windshields", "30-50 Antennas and Radomes", "30-60 Propellers/Rotors"]
    },
    {
        number: "31",
        name: "Indicating/Recording Systems",
        category: "systems",
        description: "Cockpit instruments, flight data recorders, and indicating systems for various aircraft parameters.",
        examples: [
            "Electronic Flight Instrument System (EFIS) displays",
            "Flight Data Recorder (FDR) download and testing",
            "Engine Indication and Crew Alerting System (EICAS)",
            "Standby instruments calibration",
            "Multi-function displays troubleshooting",
            "Cursor control device maintenance",
            "Warning and caution light testing"
        ],
        subChapters: ["31-10 Instrument and Control Panels", "31-20 Independent Instruments", "31-30 Recorders", "31-40 Central Computers", "31-50 Central Warning Systems", "31-60 Central Display Systems", "31-70 Automatic Data Reporting"]
    },
    {
        number: "32",
        name: "Landing Gear",
        category: "systems",
        description: "Landing gear systems including extension/retraction, brakes, wheels, tires, steering, and shock absorbers.",
        examples: [
            "Landing gear retraction test procedures",
            "Brake system maintenance and adjustments",
            "Tire pressure checks and replacement criteria",
            "Nose wheel steering rigging",
            "Shock strut servicing (air/nitrogen and fluid)",
            "Wheel bearing inspection and lubrication",
            "Anti-skid system testing",
            "Squat switch operation verification"
        ],
        subChapters: ["32-10 Main Gear and Doors", "32-20 Nose/Tail Gear and Doors", "32-30 Extension and Retraction", "32-40 Wheels and Brakes", "32-50 Steering", "32-60 Position and Warning"]
    },
    {
        number: "33",
        name: "Lights",
        category: "systems",
        description: "Exterior and interior lighting systems including navigation, anti-collision, landing, taxi, and cabin lights.",
        examples: [
            "Navigation light bulb replacement",
            "Landing light alignment procedures",
            "Strobe/beacon light flash rate checks",
            "Wing inspection lights maintenance",
            "Logo and tail lights",
            "Cabin reading light replacement",
            "Emergency lighting system testing",
            "Exit sign illumination checks"
        ],
        subChapters: ["33-10 Flight Compartment", "33-20 Passenger Compartment", "33-30 Cargo Compartments", "33-40 Exterior Lighting", "33-50 Emergency Lighting"]
    },
    {
        number: "34",
        name: "Navigation",
        category: "systems",
        description: "Navigation systems including VOR, ILS, GPS, FMS, TCAS, and radio altimeter systems.",
        examples: [
            "VOR/ILS receiver alignment and testing",
            "GPS antenna installation and positioning",
            "Flight Management System (FMS) database updates",
            "TCAS (Traffic Collision Avoidance System) tests",
            "Radio altimeter calibration",
            "DME (Distance Measuring Equipment) checks",
            "ADF (Automatic Direction Finder) maintenance",
            "Inertial Reference System (IRS) alignment"
        ],
        subChapters: ["34-10 Flight Environment Data", "34-20 Attitude and Direction", "34-30 Landing and Taxi Aids", "34-40 Independent Position Determining", "34-50 Dependent Position Determining", "34-60 Flight Management Computing"]
    },
    {
        number: "35",
        name: "Oxygen",
        category: "systems",
        description: "Crew and passenger oxygen systems including storage, distribution, and delivery components.",
        examples: [
            "Oxygen cylinder pressure checks and servicing",
            "Crew oxygen mask testing and replacement",
            "Passenger oxygen drop-down system checks",
            "Oxygen regulator calibration",
            "Oxygen line pressure testing",
            "Quick-don mask storage and inspection",
            "Portable oxygen bottle servicing",
            "Chemical oxygen generator replacement (if applicable)"
        ],
        subChapters: ["35-10 Crew", "35-20 Passenger", "35-30 Portable"]
    },
    {
        number: "36",
        name: "Pneumatic",
        category: "systems",
        description: "Pneumatic systems using engine bleed air for various aircraft systems and air distribution.",
        examples: [
            "Bleed air valve operation and control",
            "Pneumatic duct pressure and temperature monitoring",
            "Engine bleed air system leak checks",
            "APU bleed air system maintenance",
            "Precooler effectiveness testing",
            "Pressure regulating valve adjustments",
            "Ground air connection procedures",
            "Overheat detection system testing"
        ],
        subChapters: ["36-10 Distribution", "36-20 Indicating and Warning"]
    },
    {
        number: "37",
        name: "Vacuum",
        category: "systems",
        description: "Vacuum systems for gyroscopic instruments and waste system operation.",
        examples: [
            "Vacuum pump operation and replacement",
            "System vacuum level checks",
            "Vacuum-driven gyro instruments",
            "Toilet waste system vacuum operation",
            "Vacuum line integrity inspection",
            "Filter replacement procedures"
        ],
        subChapters: ["37-10 Distribution", "37-20 Indicating and Warning"]
    },
    {
        number: "38",
        name: "Water/Waste",
        category: "systems",
        description: "Potable water systems and waste disposal systems for lavatories.",
        examples: [
            "Potable water tank servicing and sanitization",
            "Waste tank servicing and flushing",
            "Water heater maintenance",
            "Lavatory flush system troubleshooting",
            "Water system winterization procedures",
            "Leak detection and repair",
            "Water quantity indication system",
            "Waste tank drain valve operation"
        ],
        subChapters: ["38-10 Potable Water", "38-20 Wash Water", "38-30 Waste Disposal"]
    },
    {
        number: "39",
        name: "Electrical - Electronic Panels and Multipurpose Components",
        category: "systems",
        description: "Electronic equipment bays, racks, panels, and multipurpose electronic components.",
        examples: [
            "Avionics cooling fan maintenance",
            "Equipment rack installation procedures",
            "Electronic bay environmental monitoring",
            "Circuit breaker panel organization",
            "Cable routing and identification",
            "Grounding and bonding verification",
            "Equipment mounting shelf installation"
        ],
        subChapters: ["39-10 Instrument Panels", "39-20 Equipment Racks and Shelves", "39-30 Cables and Connectors"]
    },
    {
        number: "41",
        name: "Water Ballast",
        category: "systems",
        description: "Water ballast systems for aircraft trim and balance (primarily in gliders and some special aircraft).",
        examples: [
            "Ballast tank filling procedures",
            "Dump valve operation",
            "Quantity indication system",
            "Tank inspection and corrosion prevention",
            "Emergency dump procedures"
        ],
        subChapters: ["41-10 Storage", "41-20 Dump", "41-30 Indication"]
    },
    {
        number: "42",
        name: "Integrated Modular Avionics",
        category: "systems",
        description: "Integrated avionics systems architecture with shared computing resources and standardized interfaces.",
        examples: [
            "Common Core System (CCS) maintenance",
            "Cabinet/module replacement procedures",
            "Software loading and configuration",
            "Data bus integrity testing",
            "Remote Data Concentrators (RDC)",
            "Avionics network troubleshooting"
        ],
        subChapters: ["42-10 Common Core System", "42-20 Network System", "42-30 Cabinets"]
    },
    {
        number: "44",
        name: "Cabin Systems",
        category: "systems",
        description: "Cabin management systems including entertainment, lighting, and passenger convenience systems.",
        examples: [
            "In-Flight Entertainment (IFE) system maintenance",
            "Cabin management system troubleshooting",
            "Seat power outlet functionality",
            "Wi-Fi system operation and testing",
            "Cabin lighting control system",
            "Passenger service units (PSU)",
            "Moving map display systems"
        ],
        subChapters: ["44-10 Cabin Core System", "44-20 Cabin Monitoring", "44-30 Information Systems", "44-40 Cabin Mass Memory System", "44-50 Cabin Network"]
    },
    {
        number: "45",
        name: "Central Maintenance System (CMS)",
        category: "systems",
        description: "Onboard maintenance computer systems that monitor aircraft systems and provide fault reporting.",
        examples: [
            "Fault message retrieval and analysis",
            "Built-In Test Equipment (BITE) data access",
            "System status monitoring",
            "Maintenance message printing",
            "Ground support interface procedures",
            "Data download for trend analysis",
            "Central Maintenance Computer (CMC) operations"
        ],
        subChapters: ["45-10 Central Maintenance Computing", "45-20 Data Processing", "45-30 Monitoring and Indicating", "45-40 System Interfaces"]
    },
    {
        number: "46",
        name: "Information Systems",
        category: "systems",
        description: "Aircraft information systems including electronic flight bags, wireless systems, and data management.",
        examples: [
            "Electronic Flight Bag (EFB) installation and configuration",
            "Wireless LAN system maintenance",
            "Data loading systems",
            "Aircraft Condition Monitoring System (ACMS)",
            "Quick Access Recorder (QAR) data download",
            "Cockpit printer maintenance"
        ],
        subChapters: ["46-10 Airplane General Information", "46-20 Flight Deck Information", "46-30 Maintenance Information", "46-40 Passenger Cabin Information", "46-50 Miscellaneous Information Systems"]
    },
    {
        number: "47",
        name: "Nitrogen Generation System",
        category: "systems",
        description: "Onboard nitrogen generation systems primarily for fuel tank inerting to prevent explosions.",
        examples: [
            "Air Separation Module (ASM) maintenance",
            "Nitrogen concentration monitoring",
            "Distribution system integrity checks",
            "Fuel tank inerting effectiveness tests",
            "Filter replacement procedures",
            "Oxygen sensor calibration"
        ],
        subChapters: ["47-10 Generation", "47-20 Distribution", "47-30 Indicating and Warning"]
    },
    {
        number: "49",
        name: "Airborne Auxiliary Power",
        category: "systems",
        description: "Auxiliary Power Unit (APU) systems providing electrical, pneumatic, and hydraulic power on the ground and in flight.",
        examples: [
            "APU start sequence and operation",
            "APU oil servicing procedures",
            "Inlet door operation and adjustment",
            "Fire detection and suppression system",
            "APU generator output testing",
            "Bleed air valve operation",
            "Load control valve maintenance",
            "EGT (Exhaust Gas Temperature) monitoring"
        ],
        subChapters: ["49-10 Power Plant", "49-20 Engine", "49-30 Engine Fuel and Control", "49-40 Ignition/Starting", "49-50 Bleed Air", "49-60 Engine Controls", "49-70 Indicating", "49-80 Exhaust"]
    },
    {
        number: "50",
        name: "Cargo and Accessory Compartments",
        category: "structure",
        description: "Cargo compartment structures, doors, loading systems, and restraint equipment.",
        examples: [
            "Cargo door operation and rigging",
            "Cargo loading system maintenance",
            "Cargo restraint track inspection",
            "Cargo net and strap inspection",
            "Bulk cargo compartment configuration",
            "Containerized cargo loading procedures",
            "Door seal replacement",
            "Locking mechanism adjustment"
        ],
        subChapters: ["50-10 Cargo Compartments", "50-20 Cargo Doors", "50-30 Cargo Loading Systems", "50-40 Cargo Restraints"]
    },
    {
        number: "51",
        name: "Standard Practices and Structures - General",
        category: "structure",
        description: "General structural inspection, repair, and maintenance practices for the airframe.",
        examples: [
            "Structural damage assessment procedures",
            "Corrosion inspection and treatment",
            "Fatigue crack detection methods",
            "Eddy current inspection techniques",
            "Ultrasonic testing procedures",
            "Dye penetrant inspection",
            "Radiographic inspection methods"
        ],
        subChapters: ["51-10 Investigation and Cleanup", "51-20 Fasteners", "51-30 Surface Treatment", "51-40 Sealing", "51-50 Structural Repair"]
    },
    {
        number: "52",
        name: "Doors",
        category: "structure",
        description: "Passenger doors, emergency exits, escape hatches, and door operating systems.",
        examples: [
            "Passenger door rigging and adjustment",
            "Emergency exit operation verification",
            "Door seal replacement and adjustment",
            "Escape slide servicing and repacking",
            "Door warning system testing",
            "Pressure relief valve testing",
            "Locking pin inspection",
            "Girt bar attachment verification"
        ],
        subChapters: ["52-10 Passenger/Crew Doors", "52-20 Emergency Exits", "52-30 Cargo Doors", "52-40 Service Doors", "52-50 Fixed Interior Doors", "52-60 Entrance Stairs", "52-70 Door Warning Systems"]
    },
    {
        number: "53",
        name: "Fuselage",
        category: "structure",
        description: "Fuselage structure including skin, frames, stringers, floor beams, and pressure bulkheads.",
        examples: [
            "Fuselage skin crack inspection",
            "Frame and stringer damage repair",
            "Pressure bulkhead inspection",
            "Floor beam attachment verification",
            "Doublers and reinforcement installation",
            "Corrosion treatment in lower fuselage",
            "Window cutout reinforcement inspection",
            "Fuselage join station checks"
        ],
        subChapters: ["53-10 Fuselage Section", "53-20 Fuselage Skins", "53-30 Frames and Formers", "53-40 Stringers and Longerons", "53-50 Floor Beams and Structure", "53-60 Pressure Bulkheads", "53-70 Doors and Cutouts"]
    },
    {
        number: "54",
        name: "Nacelles/Pylons",
        category: "structure",
        description: "Engine nacelles and pylon structures that attach engines to the aircraft.",
        examples: [
            "Nacelle structure inspection",
            "Pylon attachment bolt inspection",
            "Cowling hinge and latch maintenance",
            "Fire seal inspection and replacement",
            "Engine mount bushing replacement",
            "Pylon fuse pin inspection",
            "Inlet cowl anti-ice duct inspection",
            "Fan cowl door alignment"
        ],
        subChapters: ["54-10 Nacelle Section", "54-20 Nacelle Skins", "54-30 Nacelle Structure", "54-40 Pylon Structure", "54-50 Pylon Attach Fittings"]
    },
    {
        number: "55",
        name: "Stabilizers",
        category: "structure",
        description: "Horizontal and vertical stabilizer structures including spars, ribs, and skin.",
        examples: [
            "Horizontal stabilizer skin inspection",
            "Vertical stabilizer spar inspection",
            "Rib and former crack detection",
            "Leading edge de-ice boot attachment",
            "Stabilizer attach fitting inspection",
            "Trailing edge damage repair",
            "Lightning strike damage assessment",
            "Stabilizer trim mechanism inspection"
        ],
        subChapters: ["55-10 Horizontal Stabilizer", "55-20 Elevator", "55-30 Vertical Stabilizer", "55-40 Rudder"]
    },
    {
        number: "56",
        name: "Windows",
        category: "structure",
        description: "Cockpit windows, cabin windows, windshields, and window heating systems.",
        examples: [
            "Windshield replacement procedures",
            "Window scratch and crazing inspection",
            "Windshield wiper maintenance",
            "Window seal replacement",
            "Heated window element testing",
            "Cabin window installation and retention",
            "Moisture between window panes",
            "Window frame corrosion inspection"
        ],
        subChapters: ["56-10 Flight Compartment Windows", "56-20 Cabin Windows", "56-30 Door Windows", "56-40 Inspection and Observation Windows"]
    },
    {
        number: "57",
        name: "Wings",
        category: "structure",
        description: "Wing structure including spars, ribs, skin panels, wing box, and attach fittings.",
        examples: [
            "Wing spar inspection for cracks",
            "Wing skin panel fastener inspection",
            "Wing-to-fuselage attach point inspection",
            "Wing box fuel sealing",
            "Rib and former structural integrity",
            "Leading edge slat track maintenance",
            "Wing tip inspection and repair",
            "Flap track and carriage inspection"
        ],
        subChapters: ["57-10 Center Wing", "57-20 Wing Outer Panels", "57-30 Wing Tips", "57-40 Leading Edge and Trailing Edge", "57-50 Ailerons and Flaps", "57-60 Wing Attach Fittings"]
    },
    {
        number: "60",
        name: "Standard Practices - Propeller/Rotor",
        category: "powerplant",
        description: "Standard maintenance practices for propellers and helicopter rotors (reserved chapter).",
        examples: [
            "Propeller blade tracking procedures",
            "Rotor blade balance procedures",
            "Propeller governor adjustments",
            "Blade inspection for damage and erosion",
            "De-ice boot inspection and repair"
        ],
        subChapters: ["60-10 General Practices", "60-20 Balancing"]
    },
    {
        number: "61",
        name: "Propellers/Propulsors",
        category: "powerplant",
        description: "Propeller systems including blades, hubs, controls, and synchronization systems.",
        examples: [
            "Propeller blade removal and installation",
            "Propeller hub inspection",
            "Blade pitch angle verification",
            "Propeller control rigging",
            "Feathering system testing",
            "Synchrophaser system operation",
            "Propeller de-ice system checks",
            "Blade erosion and corrosion treatment"
        ],
        subChapters: ["61-10 Propeller Assembly", "61-20 Controlling", "61-30 Braking", "61-40 Indicating", "61-50 Propulsor Duct"]
    },
    {
        number: "62",
        name: "Main Rotor(s)",
        category: "powerplant",
        description: "Helicopter main rotor systems including blades, hub, controls, and folding mechanisms.",
        examples: [
            "Main rotor blade tracking and balancing",
            "Rotor head bearing inspection",
            "Pitch control link rigging",
            "Blade retention bolt inspection",
            "Lead-lag damper servicing",
            "Rotor blade fold mechanism",
            "Dynamic component life tracking",
            "Blade erosion strip replacement"
        ],
        subChapters: ["62-10 Rotor Blades", "62-20 Rotor Head", "62-30 Rotor Shaft/Swashplate", "62-40 Indicating and Warning"]
    },
    {
        number: "63",
        name: "Main Rotor Drive(s)",
        category: "powerplant",
        description: "Helicopter main rotor transmission, gearboxes, and drive systems.",
        examples: [
            "Main gearbox oil servicing",
            "Chip detector inspection",
            "Transmission mount inspection",
            "Drive shaft coupling inspection",
            "Gearbox magnetic plug inspection",
            "Freewheel unit operation testing",
            "Transmission oil filter replacement",
            "Vibration monitoring"
        ],
        subChapters: ["63-10 Engine/Gearbox Couplings", "63-20 Gearbox", "63-30 Mounts and Attachments"]
    },
    {
        number: "64",
        name: "Tail Rotor",
        category: "powerplant",
        description: "Helicopter tail rotor system including blades, gearbox, and drive shaft.",
        examples: [
            "Tail rotor blade tracking",
            "Tail rotor gearbox oil level checks",
            "Drive shaft alignment verification",
            "Pitch change mechanism rigging",
            "Tail rotor blade replacement",
            "Gearbox mounting inspection",
            "Drive shaft bearing inspection",
            "Tail rotor balance"
        ],
        subChapters: ["64-10 Rotor Blades", "64-20 Rotor Head", "64-30 Rotor Shaft"]
    },
    {
        number: "65",
        name: "Tail Rotor Drive",
        category: "powerplant",
        description: "Helicopter tail rotor drive system including gearboxes, drive shafts, and couplings.",
        examples: [
            "Tail rotor drive shaft inspection",
            "Intermediate gearbox servicing",
            "Hanger bearing replacement",
            "Drive shaft coupling inspection",
            "Tail rotor gearbox oil analysis",
            "Drive shaft balance check"
        ],
        subChapters: ["65-10 Gearbox", "65-20 Coupling", "65-30 Mounts"]
    },
    {
        number: "66",
        name: "Folding Blades/Pylon",
        category: "powerplant",
        description: "Rotor blade and pylon folding mechanisms for storage and shipboard operations.",
        examples: [
            "Blade fold actuator maintenance",
            "Fold lock pin inspection",
            "Pylon fold mechanism operation",
            "Hydraulic fold system testing",
            "Manual fold procedures",
            "Lock indication system verification"
        ],
        subChapters: ["66-10 Folding System", "66-20 Control and Indicating"]
    },
    {
        number: "67",
        name: "Rotors Flight Control",
        category: "powerplant",
        description: "Helicopter flight control systems for rotor blade pitch and cyclic/collective control.",
        examples: [
            "Swashplate rigging procedures",
            "Cyclic control friction adjustment",
            "Collective pitch range verification",
            "Servo actuator replacement",
            "Control tube bearing inspection",
            "Mixing unit calibration",
            "Flight control cable tension",
            "Trim system operation"
        ],
        subChapters: ["67-10 Rotor Control", "67-20 Anti-Torque Control", "67-30 Servo/Actuator"]
    },
    {
        number: "70",
        name: "Standard Practices - Engine",
        category: "powerplant",
        description: "Standard maintenance practices for all types of aircraft engines.",
        examples: [
            "Engine run procedures and parameters",
            "Torque wrench specifications for engine hardware",
            "Engine preservation procedures",
            "Safety wiring techniques for engine components",
            "Borescope inspection procedures",
            "Engine oil analysis programs",
            "Hot section inspection criteria"
        ],
        subChapters: ["70-10 General Practices", "70-20 Storage and Preservation"]
    },
    {
        number: "71",
        name: "Power Plant - General",
        category: "powerplant",
        description: "General powerplant systems including cowlings, mounts, and basic engine information.",
        examples: [
            "Cowling removal and installation",
            "Engine mount inspection for cracks",
            "Vibration isolator replacement",
            "Engine serial number verification",
            "Cowl latch and hinge maintenance",
            "Engine data plate information",
            "Quick Engine Change (QEC) procedures"
        ],
        subChapters: ["71-10 Cowling", "71-20 Mounts", "71-30 Firewalls", "71-40 Attach Fittings", "71-50 Electrical Harness", "71-60 Air Intakes"]
    },
    {
        number: "72",
        name: "Engine - Turbine/Turboprop/Ducted Fan/Unducted Fan",
        category: "powerplant",
        description: "Turbine engine sections including compressor, combustion, and turbine components.",
        examples: [
            "Fan blade inspection and replacement",
            "Compressor blade erosion inspection",
            "Combustion chamber borescope inspection",
            "Turbine blade creep measurement",
            "Engine module replacement",
            "EGT (Exhaust Gas Temperature) margin testing",
            "Blade tip clearance checks",
            "Engine performance trend monitoring"
        ],
        subChapters: ["72-10 Reduction Gear", "72-20 Air Inlet Section", "72-30 Compressor Section", "72-40 Combustion Section", "72-50 Turbine Section", "72-60 Accessory Drives", "72-70 Bypass Section", "72-80 Propulsor Section"]
    },
    {
        number: "73",
        name: "Engine Fuel and Control",
        category: "powerplant",
        description: "Engine fuel systems, fuel controls, fuel pumps, and nozzles.",
        examples: [
            "Fuel Control Unit (FCU) rigging and adjustment",
            "Fuel nozzle flow testing and replacement",
            "High-pressure fuel pump maintenance",
            "Fuel filter differential pressure monitoring",
            "Fuel heater operation verification",
            "FADEC (Full Authority Digital Engine Control) troubleshooting",
            "Fuel manifold pressure testing",
            "Fuel shut-off valve operation"
        ],
        subChapters: ["73-10 Distribution", "73-20 Controlling", "73-30 Indicating and Warning"]
    },
    {
        number: "74",
        name: "Ignition",
        category: "powerplant",
        description: "Engine ignition systems including igniters, exciters, and ignition control.",
        examples: [
            "Igniter plug inspection and gap measurement",
            "Ignition exciter output testing",
            "Continuous ignition system operation",
            "Ignition system troubleshooting",
            "Spark energy verification",
            "Ignition lead inspection and replacement",
            "Auto-relight system testing"
        ],
        subChapters: ["74-10 Electrical Power Supply", "74-20 Distribution", "74-30 Switching"]
    },
    {
        number: "75",
        name: "Air",
        category: "powerplant",
        description: "Engine bleed air systems, cooling air, and compressor anti-ice systems.",
        examples: [
            "Engine bleed air leak checks",
            "Pre-cooler effectiveness testing",
            "Cooling air flow verification",
            "Bleed air pressure regulator adjustment",
            "Anti-ice valve operation testing",
            "Bleed air duct inspection for cracks",
            "Overboard bleed valve operation"
        ],
        subChapters: ["75-10 Engine Anti-Icing", "75-20 Cooling", "75-30 Compressor Control", "75-40 Indicating and Warning"]
    },
    {
        number: "76",
        name: "Engine Controls",
        category: "powerplant",
        description: "Engine throttle controls, thrust reversers, and power management systems.",
        examples: [
            "Throttle lever rigging and friction",
            "Thrust reverser deployment testing",
            "Auto-throttle system maintenance",
            "Power lever position sensor calibration",
            "Reverse thrust lock-out system",
            "Fuel shutoff lever operation",
            "Start lever positioning verification",
            "Electronic Engine Control (EEC) interface"
        ],
        subChapters: ["76-10 Power Control", "76-20 Emergency Shutdown", "76-30 Reverse Thrust"]
    },
    {
        number: "77",
        name: "Engine Indicating",
        category: "powerplant",
        description: "Engine instrumentation and parameter indication systems.",
        examples: [
            "N1/N2 tachometer indication verification",
            "EGT/ITT (Inter-Turbine Temperature) probe inspection",
            "Oil pressure and temperature indication",
            "Fuel flow indication system",
            "Vibration monitoring system testing",
            "EPR (Engine Pressure Ratio) indication",
            "Engine parameter exceedance recording"
        ],
        subChapters: ["77-10 Power", "77-20 Temperature", "77-30 Analyzers", "77-40 Integrated Engine Instrument Systems"]
    },
    {
        number: "78",
        name: "Engine Exhaust",
        category: "powerplant",
        description: "Engine exhaust systems including nozzles, ducts, and noise suppression.",
        examples: [
            "Exhaust nozzle inspection for cracks",
            "Tail cone and plug inspection",
            "Exhaust duct seal replacement",
            "Thrust reverser cascade vane inspection",
            "Noise suppression chevron inspection",
            "Exhaust temperature probe replacement",
            "Exhaust system support bracket inspection"
        ],
        subChapters: ["78-10 Collector/Nozzle", "78-20 Noise Suppressor", "78-30 Thrust Reverser"]
    },
    {
        number: "79",
        name: "Engine Oil",
        category: "powerplant",
        description: "Engine lubrication systems including oil tanks, pumps, filters, and coolers.",
        examples: [
            "Engine oil servicing procedures",
            "Oil filter replacement and inspection",
            "Oil pressure relief valve testing",
            "Oil cooler effectiveness checks",
            "Oil quantity indication verification",
            "Magnetic chip detector inspection",
            "Oil system flushing procedures",
            "Oil consumption monitoring"
        ],
        subChapters: ["79-10 Storage", "79-20 Distribution", "79-30 Indicating and Warning"]
    },
    {
        number: "80",
        name: "Starting",
        category: "powerplant",
        description: "Engine starting systems including air starters, starter generators, and ignition sequencing.",
        examples: [
            "Pneumatic starter maintenance",
            "Starter generator brushes inspection",
            "Start valve operation testing",
            "Ground start unit connection procedures",
            "APU-assisted start procedures",
            "Cross-bleed start operations",
            "Start sequence monitoring",
            "Hung start and hot start procedures"
        ],
        subChapters: ["80-10 Cranking", "80-20 Starter Protection"]
    },
    {
        number: "81",
        name: "Turbines - Reciprocating Engines",
        category: "powerplant",
        description: "Reserved for reciprocating/piston engine systems (less common in modern commercial aviation).",
        examples: [
            "Cylinder compression testing",
            "Piston and ring inspection",
            "Valve clearance adjustment",
            "Magneto timing and testing",
            "Carburetor rigging"
        ],
        subChapters: ["81-10 Power Section", "81-20 Cylinder Section", "81-30 Valve Operating Mechanism"]
    },
    {
        number: "82",
        name: "Water Injection",
        category: "powerplant",
        description: "Water injection systems for thrust augmentation on certain engines.",
        examples: [
            "Water-methanol tank servicing",
            "Injection pump operation testing",
            "Nozzle flow verification",
            "System activation testing",
            "Tank pressure checks"
        ],
        subChapters: ["82-10 Storage", "82-20 Distribution", "82-30 Dumping and Purging", "82-40 Indicating"]
    },
    {
        number: "83",
        name: "Accessory Gearboxes",
        category: "powerplant",
        description: "Engine-driven accessory gearboxes and mounted accessories.",
        examples: [
            "Gearbox oil level checks",
            "Accessory drive pad inspection",
            "Generator drive coupling inspection",
            "Hydraulic pump drive maintenance",
            "Gearbox chip detector inspection",
            "Drive shaft spline inspection",
            "Gearbox mounting inspection"
        ],
        subChapters: ["83-10 Gearbox", "83-20 Accessory Drives"]
    },
    {
        number: "84",
        name: "Propulsion Augmentation",
        category: "powerplant",
        description: "Thrust augmentation systems including afterburners and water/methanol injection.",
        examples: [
            "Afterburner nozzle operation",
            "Augmentor fuel system maintenance",
            "Spray bar and manifold inspection",
            "Flame holder inspection",
            "Variable nozzle actuator maintenance"
        ],
        subChapters: ["84-10 Jet Assist Takeoff", "84-20 Afterburner/Thrust Augmentor"]
    },
    {
        number: "85",
        name: "Reciprocating Engine Fuel and Control",
        category: "powerplant",
        description: "Fuel systems specific to reciprocating/piston engines.",
        examples: [
            "Carburetor adjustment and rigging",
            "Fuel injection system maintenance",
            "Mixture control adjustment",
            "Primer system operation",
            "Fuel pump output testing"
        ],
        subChapters: ["85-10 Distribution", "85-20 Controlling", "85-30 Indicating"]
    },
    {
        number: "91",
        name: "Charts",
        category: "general",
        description: "Aircraft performance charts, graphs, and reference data.",
        examples: [
            "Takeoff performance charts",
            "Landing distance charts",
            "Fuel burn charts",
            "Cruise performance data",
            "Weight and balance charts"
        ],
        subChapters: ["91-10 Performance Data", "91-20 Operational Data"]
    },
    {
        number: "92",
        name: "Electrical Components (Avionics)",
        category: "systems",
        description: "Electrical and electronic components specific to avionics systems.",
        examples: [
            "Avionics LRU (Line Replaceable Unit) replacement",
            "Electronic component testing",
            "Circuit card assembly replacement",
            "Antenna installation and testing",
            "Cable and connector maintenance"
        ],
        subChapters: ["92-10 Radio Components", "92-20 Instrument Components"]
    },
    {
        number: "93",
        name: "Passenger Entertainment",
        category: "systems",
        description: "Passenger entertainment systems including audio, video, and interactive systems.",
        examples: [
            "Seat-back entertainment screen replacement",
            "Audio system troubleshooting",
            "Video system server maintenance",
            "Headphone jack repair",
            "Entertainment controller replacement"
        ],
        subChapters: ["93-10 Audio System", "93-20 Video System", "93-30 Data System"]
    },
    {
        number: "94",
        name: "Gear/Undercarriage",
        category: "systems",
        description: "Additional landing gear systems and specialized undercarriage equipment.",
        examples: [
            "Specialized gear configurations",
            "Retractable landing gear systems",
            "Gear doors and fairings",
            "Alternative gear designs"
        ],
        subChapters: ["94-10 Main Gear", "94-20 Auxiliary Gear"]
    },
    {
        number: "95",
        name: "Rotorcraft Vibration and Noise Analysis",
        category: "systems",
        description: "Advanced vibration and noise analysis specific to rotorcraft.",
        examples: [
            "Rotor smoothing procedures",
            "Dynamic component balancing",
            "Vibration spectrum analysis",
            "Cabin noise reduction modifications"
        ],
        subChapters: ["95-10 Vibration Analysis", "95-20 Noise Analysis"]
    },
    {
        number: "96",
        name: "Rotorcraft Transmission",
        category: "powerplant",
        description: "Main transmission systems for helicopters and rotorcraft.",
        examples: [
            "Main transmission oil analysis",
            "Gearbox bearing inspection",
            "Transmission chip detection",
            "Drive train alignment"
        ],
        subChapters: ["96-10 Main Gearbox", "96-20 Intermediate Gearbox", "96-30 Tail Rotor Gearbox"]
    },
    {
        number: "97",
        name: "Rotorcraft Trailing Edge Devices",
        category: "systems",
        description: "Trailing edge control surfaces and devices on rotorcraft.",
        examples: [
            "Trim tab adjustment",
            "Servo tab maintenance",
            "Balance tab inspection"
        ],
        subChapters: ["97-10 Tabs", "97-20 Balance Panels"]
    },
    {
        number: "98",
        name: "Rotorcraft Ground Equipment",
        category: "general",
        description: "Specialized ground support equipment for rotorcraft operations.",
        examples: [
            "Rotor tie-down equipment",
            "Blade securing devices",
            "Maintenance stands specific to helicopters",
            "Rotor blade storage racks"
        ],
        subChapters: ["98-10 Maintenance Stands", "98-20 Tie-Down Equipment"]
    },
    {
        number: "99",
        name: "Miscellaneous",
        category: "general",
        description: "Miscellaneous systems and components not covered in other chapters.",
        examples: [
            "Special mission equipment",
            "Customer-specific modifications",
            "Non-standard equipment",
            "Experimental systems",
            "Temporary installations"
        ],
        subChapters: ["99-10 Special Equipment", "99-20 Modifications"]
    }
];

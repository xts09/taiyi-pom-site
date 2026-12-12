import type { ResourcePage } from "./resources.ts";

type ApplicationNote = ResourcePage & {
  material: string;
  application: string;
  cover: NonNullable<ResourcePage["cover"]>;
  entryPaths: string[];
};

export const applicationNotes = [
  {
    slug: "pom-automotive-seat-adjustment-gears",
    title: "POM for Automotive Seat Adjustment Gears",
    navLabel: "Seat Adjustment Gears",
    description:
      "Learn how to select POM for automotive seat adjustment gears by comparing friction, tooth wear, dimensional stability and injection molding conditions.",
    intro:
      "A gear in a powered seat adjuster has to move the mechanism quietly and predictably through repeated starts, stops and reversals. POM is a useful candidate because it combines stiffness, dimensional stability and favorable sliding behavior. Which grade belongs in the assembly depends on the geometry, the mating gear, the load cycle and how the teeth come out of the mold.",
    material: "POM",
    application: "Automotive",
    entryPaths: [
      "/products/categories/pom",
      "/applications/automotive",
      "/resources/pom-gear-material-selection",
    ],
    cover: {
      src: "/resources/application-notes/pom-automotive-seat-adjustment-gears.webp",
      alt: "White precision plastic gear inside an illustrated seat adjustment drive",
      caption: "Illustration of the gear mesh in a seat adjustment drive.",
    },
    modules: [],
    articleSections: [
      {
        title: "Start with the seat adjustment mechanism",
        paragraphs: [
          "Identify whether the part transfers torque in a worm drive or in another stage of the reduction train. Record the tooth geometry, shaft support, direction of travel and stops. A drive that moves smoothly over most of its travel can still see high loads when it starts from rest, reverses direction, or approaches an end stop. Use the actual load history as the input for material screening.",
          "POM can provide enough tooth stiffness to help retain the intended mesh, with a balance of friction and wear that makes it worth screening for repeated motion. The housing, shaft and mating gear also determine how the load is distributed. If shaft alignment shifts or the housing deflects, local tooth loading can dominate, even when the candidate resin has suitable stiffness on a datasheet.",
        ],
      },
      {
        title: "Check engagement, wear and noise together",
        paragraphs: [
          "Measure backlash and rotational resistance on new assemblies built with the intended bearings, lubricant and mating gear. Inspect how the teeth contact across the face. Then repeat the checks after cycling. A change in backlash, sound or torque can help locate the problem, but each signal needs to be interpreted alongside what happened at the tooth flanks, roots and hub.",
        ],
        subsections: [
          {
            title: "Compare the assembly before and after cycling",
            paragraphs: [
              "Separate material loss from a gear that was out of tolerance before it ran. Inspect for abrasive scoring, polishing and debris on both mating surfaces. Root cracking or hub movement points to a different investigation from flank wear. For noise, record the direction of travel and where in the travel it occurs. Repeatable noise at one position may warrant checking assembly geometry and clearance before changing resin.",
              "Retain an unused gear from the same material lot and mold cavity as a reference. Comparing a worn gear with that reference helps separate changes at individual teeth from lot or cavity variation.",
            ],
          },
        ],
      },
      {
        title: "Keep the molded tooth profile consistent",
        paragraphs: [
          "Start within the selected grade’s processing guidance. Excessive melt temperature or a prolonged residence time can degrade POM, so record the actual melt condition and review barrel utilization, cycle interruptions and changeovers. Use a tool and molding process that represent production when preparing parts for comparison.",
          "Mold temperature and cooling affect how the part solidifies. Holding pressure and time affect how shrinkage is compensated while the gate is open. Check part weight, runout, bore size and tooth profile across cavities and after the agreed conditioning interval. Change one process variable at a time where practical so a change in mesh or noise can be traced to its cause.",
        ],
      },
      {
        title: "Choose a grade based on the limiting failure mode",
        paragraphs: [
          "An unfilled POM can serve as the baseline. If the drive needs lower starting effort or shows flank wear, consider a PTFE- or silicone-oil-modified candidate and evaluate it against the current grade in the same gear pair. Measure starting torque, running torque, tooth wear and backlash separately. Use the intended lubricant or dry-running condition, including the relevant temperature range and load reversals.",
          "Grade data helps form a shortlist. The choice depends on gear design, operating conditions, mating materials and molding parameters together. A candidate that improves sliding should still meet the tooth-root fatigue, dimensional and assembly requirements of the drive.",
        ],
      },
      {
        title: "Prepare a grade comparison with Taiyi Polymer",
        paragraphs: [
          "Taiyi Polymer manufactures modified POM compounds, including wear-resistant, low-friction and reinforced grades. Share the gear drawing or a section of the assembly, the current grade, the mating material, lubricant and target duty cycle. Include the failure location and the measurements you use for acceptance. That gives the material review a starting point for comparing grade data, requesting TDS and preparing a molding trial.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Browse POM Compounds", href: "/products/categories/pom" },
      { label: "Precision Plastic Gears", href: "/components/precision-plastic-gears" },
      { label: "POM Gear Material Selection Guide", href: "/resources/pom-gear-material-selection" },
      { label: "Wear-Resistant and Low-Friction POM Guide", href: "/resources/wear-resistant-low-friction-pom-selection-guide" },
      { label: "Automotive Applications", href: "/applications/automotive" },
    ],
  },
  {
    slug: "pa66-gf30-automotive-electrical-connectors",
    title: "PA66 GF30 for Automotive Electrical Connectors",
    navLabel: "PA66 GF30 Connector Housings",
    description:
      "Learn how glass fiber orientation, directional shrinkage, drying and cooling affect PA66 GF30 automotive connector housings and terminal fit.",
    intro:
      "An automotive connector housing keeps terminals aligned and maintains fit with the mating housing and latch. Glass-fiber-reinforced PA66 can supply the needed stiffness, but the fibers also change how a molded housing shrinks. For a useful grade trial, material selection and mold design need to work together.",
    material: "PA66 GF30",
    application: "Automotive Electrical",
    entryPaths: [
      "/products/categories/pa6-compound",
      "/products/categories/pa66-compound",
      "/applications/automotive",
      "/applications/electronics",
      "/resources/glass-fiber-reinforced-pa6-pa66-selection-guide",
    ],
    cover: {
      src: "/resources/application-notes/pa66-gf30-automotive-electrical-connectors.webp",
      alt: "Black automotive electrical connector housing attached to a wiring harness",
      caption: "Illustration of a molded automotive connector housing and harness.",
    },
    modules: [],
    articleSections: [
      {
        title: "Define functional dimensions before selecting the grade",
        paragraphs: [
          "Start with the connector drawing and the intended metal terminals. Identify the datums used to measure terminal pitch, cavity openings and the mating face. Include the housing latch and any secondary lock in the review. The part must support terminal insertion and retention without excessive deformation, and the two halves must mate at the required force.",
          "A short-glass-fiber PA66 GF30 is a starting point where a component needs stiffness and strength beyond those of an unreinforced PA66. Section thickness, flow distance, weld lines and the required flexibility of the latch also matter. Check the exact grade’s documented properties and the applicable heat, electrical and flammability requirements for the assembly, including any grade and color restrictions.",
        ],
      },
      {
        title: "How fiber orientation leads to warpage",
        paragraphs: [
          "As the melt fills the cavity, short glass fibers preferentially align with the local flow. In a straight flow region, shrinkage is generally lower along the dominant fiber direction than across it. Flow changes around terminal cavities, ribs and openings. Different regions can therefore prefer to shrink in different directions or by different amounts.",
          "These regions are connected in the finished housing. As the part cools and is released from the mold, the mismatch can bend the mating face, shift a row of terminals or move a latch away from its intended position. Uneven cooling can compound the distortion. Track both the direction and location of deviations so you can distinguish a uniform sizing problem from a change in shape.",
        ],
      },
      {
        title: "Control moisture, gate position and cooling",
        paragraphs: [
          "Prepare the PA66 pellets with a dehumidifying dryer according to the processing guidance for the exact grade. Record the pellet moisture where measurement is available and minimize re-exposure during transfer. Moisture during molding and the conditioning state of the finished part are separate variables. Define both before comparing dimensions.",
          "Review where the gate sends flow around the terminal cavities, which surfaces see the longest flow path and where streams meet. A change in gate location or fill balance can move the local orientation pattern and weld lines. Check mold-surface temperatures and cooling balance on both sides. When possible, compare cavity-marked parts from a stable process before changing the polymer formulation.",
        ],
      },
      {
        title: "Validate the housing as part of the assembly",
        paragraphs: [
          "Measure the mating face, cavity positions and latch geometry with fixed datums after molding and again after the specified conditioning. Compare results by mold cavity. Evaluate terminal retention, latch operation and mating fit with production-intent terminals following the temperature and humidity exposure specified for the program.",
          "A higher glass content can be worth reviewing if a stiffness target remains open. Check the possible effects on flow through thin walls, directional shrinkage, weld-line strength and latch deflection. Use the housing trial to determine whether a grade change or a tooling adjustment addresses the measured problem.",
        ],
        subsections: [
          {
            title: "Compare CAD dimensions with molded-part evidence",
            paragraphs: [
              "Use a datum setup that reflects how the connector sits in service. Record flatness and terminal pitch before insertion so any changes introduced by assembly can be identified. If a simulated fill predicts a weld line near the latch, note its location on the trial parts and check latch function there. Use the same drawings, gauges and conditioning intervals for each grade under comparison.",
            ],
          },
        ],
      },
      {
        title: "Review reinforced PA grades with Taiyi Polymer",
        paragraphs: [
          "Taiyi Polymer manufactures glass-fiber-reinforced PA6 and PA66 compounds, including GF30 and GF50 options. Start with the grade data and bring the drawing, wall thickness, target conditioning state and the dimensions or assembly checks that govern the part. For a connector trial, EAG230 provides a PA66 GF30 data reference. Confirm the application requirements on the exact candidate before ordering samples.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Browse PA66 Compounds", href: "/products/categories/pa66-compound" },
      { label: "Browse PA6 Compounds", href: "/products/categories/pa6-compound" },
      { label: "EAG230 PA66 GF30 Grade Data", href: "/products/eag230-pa66-glass-fiber-reinforced" },
      { label: "Reinforced PA6 and PA66 Selection Guide", href: "/resources/glass-fiber-reinforced-pa6-pa66-selection-guide" },
      { label: "Polyamide Drying and Conditioning Guide", href: "/resources/pa6-pa66-moisture-drying-conditioning-guide" },
      { label: "Automotive Applications", href: "/applications/automotive" },
      { label: "Electronics and Electrical Applications", href: "/applications/electronics" },
    ],
  },
  {
    slug: "pom-ptfe-mining-wear-applications",
    title: "POM + PTFE for Mining Wear Applications",
    navLabel: "POM + PTFE in Mining",
    description:
      "Evaluate PTFE-filled POM for mine conveyor guide blocks and wear strips using friction, abrasive wear, running clearance and representative test conditions.",
    intro:
      "Guide blocks and wear strips in mining conveyors can operate under continuous contact load with dust and mineral particles at the sliding interface. PTFE-filled POM is a candidate when a stiff, dimensionally stable part also needs easier sliding. A lower coefficient of friction does not automatically mean a longer service life.",
    material: "POM + PTFE",
    application: "Mining Conveyors",
    entryPaths: [
      "/products/categories/pom",
      "/applications/conveyor-automation",
      "/resources/wear-resistant-low-friction-pom-selection-guide",
    ],
    cover: {
      src: "/resources/application-notes/pom-ptfe-mining-wear-applications.webp",
      alt: "Rock-loaded belt conveyor and steel transfer structure at a mine",
      caption: "Illustration of abrasive operating conditions around a mining conveyor.",
    },
    modules: [],
    articleSections: [
      {
        title: "Identify the surface and the wear limit",
        paragraphs: [
          "Define what the block or strip guides, which side moves and what running clearance the assembly can tolerate. Some guides carry a fairly steady load. Others see frequent starts, changes in load, local edge contact or misalignment. Ask whether the part is changed because it loses thickness, the drive takes more effort, the mating surface is scored, or the assembly develops excess play.",
          "POM can provide a useful combination of stiffness and dimensional stability for a compact molded guide. Verify that the grade and part section can retain the required shape under sustained load and temperature. For a long strip, include how the part is fixed, supported and aligned. Local pressure where support is uneven can determine wear before the bulk material reaches its apparent load limit.",
        ],
      },
      {
        title: "Understand what PTFE changes at the interface",
        paragraphs: [
          "PTFE incorporated into a POM formulation can reduce sliding resistance for some material pairs. The PTFE content, its dispersion and the rest of the formulation influence how the molded surface behaves. Compare stiffness, toughness and dimensional behavior when considering a slip-modified compound. There is no single PTFE content that establishes suitability for all guide designs or operating conditions.",
          "Track wear separately from friction. Mineral particles can become trapped in the interface and abrade the guide, the mating surface or both. Pressure, sliding speed, operating temperature, particle size, lubrication and the roughness and material of the counterface all affect this contact. A clean laboratory test can help screen a candidate. It cannot determine how that guide will wear once abrasive debris enters the system.",
        ],
      },
      {
        title: "Test a clean reference and a representative dusty condition",
        paragraphs: [
          "Compare the current material and each candidate against the actual counterpart, or a test surface of comparable material and finish. Reproduce the contact pressure, speed, temperature and duty cycle as closely as practical. Set a clean reference and a dusty condition representative of the site. Hold the measurement method and inspection intervals constant across formulations.",
          "Measure starting force and running force separately. Record wear depth or profile change on the guide, wear on the mating surface and changes in running clearance. Use the same inspections to look for grooves, embedded particles and debris. Where possible, follow the screening test with a molded-part trial assembled with production-intent supports and fasteners.",
        ],
        points: [
          "Record dust type, size range and where it collects in the assembly.",
          "Inspect both contact surfaces as well as the guide thickness and clearance.",
          "Use the maintenance limit and replacement interval as application inputs.",
        ],
        subsections: [
          {
            title: "Check edge loading and the mating surface",
            paragraphs: [
              "A flat coupon can hide the uneven loading produced by a short guide, an offset fastener or a bent support. Inspect the width of the contact track on trial parts and check whether wear concentrates at corners or fastener positions. If it does, repeat the comparison after correcting alignment so the material trial answers the original wear question.",
              "Record the condition of the mating surface at the start of each test. A fresh counterface and a previously scored one can give different results. Photograph both surfaces at the same inspection intervals and compare measured wear with the clearance that triggers planned replacement.",
            ],
          },
        ],
      },
      {
        title: "Shortlist a grade for the actual conveyor",
        paragraphs: [
          "Taiyi Polymer develops and manufactures modified POM compounds for sliding and wear applications. EPTL402 is a PTFE-filled POM grade to review when a project calls for a low-friction candidate. Share the guide drawing, current material, counterface, load, speed, dust conditions and maintenance limit to discuss grade data and a representative sample trial. Final suitability depends on the results in the intended assembly and environment.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Browse POM Compounds", href: "/products/categories/pom" },
      { label: "Wear-Resistant and Low-Friction POM Guide", href: "/resources/wear-resistant-low-friction-pom-selection-guide" },
      { label: "Modified POM for Wear and Low Friction", href: "/wear-resistant-low-friction-pom" },
      { label: "EPTL402 PTFE-Filled POM Grade Data", href: "/products/eptl402-high-wear-resistant-pom" },
      { label: "Industrial Conveyor Applications", href: "/applications/conveyor-automation" },
      { label: "POM Wear Test Benchmark", href: "/resources/pom-wear-benchmark" },
    ],
  },
] satisfies ApplicationNote[];

export const getApplicationNoteLinks = (sourcePath: string) =>
  applicationNotes
    .filter((note) => note.entryPaths.includes(sourcePath))
    .map(({ slug, title }) => ({ href: `/resources/${slug}`, label: title }));

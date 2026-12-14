/* ==========================================================================
   PORTFOLIO AYOUB JABRANE — Bilingual Switch (FR/EN), Filters, Gallery & Lightbox
   Structured into Part I (Industrial & R&D Internships) & Part II (Academic Projects)
   ========================================================================== */

const TRANSLATIONS = {
  fr: {
    nav_projects: "Réalisations",
    nav_skills: "Compétences",
    nav_journey: "Parcours",
    nav_contact: "Contact",
    hero_badge: "Disponible Février 2027 · Stage de Fin d'Études (PFE · 4 à 6 mois)",
    hero_title_1: "Ingénierie Électrique &",
    hero_title_2: "Énergies Renouvelables",
    hero_lead: "Élève-ingénieur en dernière année de Génie Électrique et Énergies Renouvelables à l'ENSET Mohammedia. Formé en réseaux électriques HT, MT et BT, énergie solaire photovoltaïque, efficacité énergétique, automatisation industrielle, robotique et électronique de puissance.",
    cta_projects: "Explorer mes 10 études de cas",
    cta_cv: "Télécharger mon CV (PDF)",
    cta_contact: "Me contacter",
    kpi_1: "Stages industriels et R&D",
    kpi_2: "Études de cas illustrées",
    kpi_3_v: "Bac+5",
    kpi_3: "Cycle Ingénieur · ENSET",
    card_role: "Élève-Ingénieur · ENSET Mohammedia",
    meta_loc_k: "Localisation",
    meta_loc_v: "Casablanca, Maroc",
    meta_mob_k: "Mobilité",
    meta_mob_v: "Maroc",
    meta_lang_k: "Langues",
    meta_lang_v: "Arabe · Français B2 · Anglais B2",
    meta_lic_k: "Permis",
    meta_lic_v: "Permis B",
    proj_eyebrow: "Études de cas & Simulations réelles",
    proj_title: "Stages Industriels & Projets d'Ingénierie",
    proj_desc: "Présentation structurée distinguant mes réalisations en stage industriel / R&D et mes projets académiques d'ingénierie — illustrés exclusivement par des simulations, schémas et rendus 3D publics sans donnée interne confidentielle.",
    f_all: "Tous (10)",
    f_stage: "Stages Industrie & R&D",
    f_academic: "Projets Académiques",
    f_energy: "Solaire, Éolien & Smart Grid",
    f_grid: "Réseaux & Protections",
    f_auto: "Automatisme, Robotique & PCB",
    part1_pill: "Partie I",
    part1_title: "Projets de Stage — Industrie & R&D",
    part1_count: "OCP Group · Green Energy Park (IRESEN)",
    part2_pill: "Partie II",
    part2_title: "Projets Académiques d'Ingénierie",
    part2_count: "ENSET Mohammedia · EST Essaouira (2024 – 2026)",
    zoom_hint: "Cliquer pour agrandir",

    // S1 - PFA OCP
    s1_badge: "Stage Ingénieur PFA · S1",
    s1_title: "Alimentation Solaire Autonome pour Poste Semi-Fixe HT/MT",
    s1_sum: "Audit énergétique de postes semi-fixes et conception d'une solution photovoltaïque autonome sécurisant l'alimentation des circuits critiques de contrôle-commande et de protection face aux aléas réseau.",
    s1_b1: "Analyse des profils de consommation électrique et modélisation des pertes en ligne sur site industriel.",
    s1_b2: "Dimensionnement complet du générateur solaire autonome, de la conversion, du câblage et des protections.",
    s1_b3: "Modélisation 3D des ombrages sous Blender, simulation de production sous PVsyst et étude de rentabilité économique.",
    s1_mv1: "HT et MT",
    s1_m1: "Postes semi-fixes",
    s1_mv2: "PV Autonome",
    s1_m2: "Contrôle-commande",
    s1_m3: "Simulation et audit",
    s1_cap0: "Rendu 3D Blender du poste semi-fixe HT/MT et du champ solaire autonome",
    s1_cap1: "Diagramme de flux et pertes énergétiques simulé sous PVsyst",
    s1_t0: "Modèle 3D Blender",
    s1_t1: "Flux PVsyst",

    // S2 - GEP IRESEN
    s2_badge: "Stage de Fin d'Études DUT · S2",
    s2_title: "Dimensionnement d'une Centrale Photovoltaïque 24,2 kWc en Autoconsommation",
    s2_sum: "Immersion R&D sur les technologies solaires photovoltaïques et thermodynamiques à concentration CSP, suivie du dimensionnement complet et de la simulation PVsyst d'une installation en autoconsommation directe pour un laboratoire d'essai.",
    s2_b1: "Exploitation de données d'irradiation mesurées sur site et bilan énergétique des équipements du laboratoire.",
    s2_b2: "Dimensionnement du champ solaire, compatibilité onduleur (tension, courant, puissance), câblage et protections DC/AC.",
    s2_b3: "Validation de production sous PVsyst, analyse des pertes et étude de rentabilité financière et environnementale.",
    s2_m1: "Centrale photovoltaïque",
    s2_mv2: "PV et CSP",
    s2_m2: "Plateformes solaires",
    s2_m3: "Autoconsommation",
    s2_cap0: "Productions mensuelles normalisées et pertes simulées sous PVsyst",
    s2_cap1: "Diagramme des pertes globales PVsyst (champ PV, câblage, onduleur)",
    s2_t0: "Production mensuelle",
    s2_t1: "Diagramme des pertes",

    // P1 - PI Microgrid
    p1_badge: "Projet d'Innovation (PI) · P1",
    p1_title: "Micro-Réseau Urbain Communautaire Intelligent",
    p1_sum: "Conception complète d'un micro-réseau solaire collectif pour un quartier résidentiel : dimensionnement photovoltaïque, maquette 3D automatisée, étude technico-économique et simulateur de gestion énergétique sous Python intégrant véhicules électriques et échanges locaux.",
    p1_b1: "Évaluation du gisement solaire sous PVGIS, dimensionnement photovoltaïque sous PVsyst et modélisation 3D sous Blender.",
    p1_b2: "Optimisation technico-économique et analyse des flux réseau sous HOMER Pro.",
    p1_b3: "Développement d'un gestionnaire d'énergie modulaire sous Python pilotant la flexibilité des véhicules électriques et les échanges locaux.",
    p1_m1: "Champ photovoltaïque",
    p1_mv2: "60 VE",
    p1_m2: "Flotte intégrée",
    p1_m3: "Gestion énergétique",
    p1_cap0: "Maquette 3D Blender de la centrale photovoltaïque du micro-réseau urbain",
    p1_cap1: "Simulateur Python : bilan énergétique horaire (PV, charge, véhicules électriques, réseau)",
    p1_cap2: "Analyse financière Python : comparaison des factures avant et après micro-réseau",
    p1_t0: "Maquette 3D",
    p1_t1: "Bilan Python",
    p1_t2: "Impact Facture",

    // P2 - Hybrid Microgrid PV+Wind EMS
    p2_badge: "Projet Système Hybride · P2",
    p2_title: "Micro-Réseau Hybride Multi-Sources (PV + Éolien PMSG) & Superviseur EMS",
    p2_sum: "Conception libre et simulation complète sous MATLAB/Simulink d'un micro-réseau hybride en cinq zones fonctionnelles combinant solaire photovoltaïque, éolien à génératrice PMSG, bus DC 400 V régulé, onduleur triphasé filtré 230/400 V et superviseur de gestion d'énergie EMS.",
    p2_b1: "Chaînes renouvelables couplées : champ photovoltaïque avec suivi MPPT et turbine éolienne PMSG reliés sur un bus DC régulé à 400 V.",
    p2_b2: "Conversion DC vers AC et qualité d'onde : onduleur triphasé avec filtre LC, synchronisation PLL et conformité harmonique IEEE 519.",
    p2_b3: "Superviseur EMS multi-modes : régulation bidirectionnelle Buck-Boost et basculement synchronisé entre mode îloté et mode raccordé.",
    p2_mv1: "PV et Éolien",
    p2_m1: "Architecture hybride",
    p2_m2: "Onduleur triphasé LC",
    p2_m3: "Superviseur multi-modes",
    p2_cap0: "Architecture Simulink 5 zones du micro-réseau hybride (PV, Éolien PMSG, Bus DC 400 V, Onduleur AC, EMS)",
    p2_cap1: "Bilan énergétique global des puissances actives (PV, Éolien, Batterie, Charge 4 kW, Réseau)",
    p2_cap2: "Courants charge/réseau, distorsion harmonique THDV (3,47 % < 5 % IEEE 519) et facteur de puissance (0,98)",
    p2_cap3: "Organigramme complet du superviseur EMS (4 modes opératoires, protection SOC 20–80 %, synchronisation PLL)",
    p2_cap4: "Effet du filtre LC et transformateur : signal MLI brut vs tensions sinusoïdales triphasées 230 V Ph-N",
    p2_t0: "Modèle 5 Zones",
    p2_t1: "Bilan Puissances",
    p2_t2: "THD & PF",
    p2_t3: "Logique EMS",
    p2_t4: "Filtre LC 230 V",

    // P3 - Smart Meter DSP & SCADA
    p3_badge: "Projet Smart Grid & SCADA · P3",
    p3_title: "Compteur Intelligent (Smart Meter DSP), Micro-Réseau Hybride & SCADA Temps Réel",
    p3_sum: "Conception complète d'un micro-réseau hybride résidentiel 230 V / 50 Hz intégrant une métrologie Smart Meter 4 quadrants, un superviseur EMS par réseau de Petri (modes P0 à P5 et délestage sélectif), un modèle Simulink autonome et une plateforme SCADA temps réel 20 Hz (Python & Web).",
    p3_b1: "Architecture modulaire sous MATLAB et Simulink : réseau BT 230 V, onduleur Pont-H, bus DC 400 V, champ photovoltaïque et charges hiérarchisées.",
    p3_b2: "Superviseur EMS par réseau de Petri : gestion des modes opératoires (veille, charge, export réseau, soutien pointe et îlotage) et délestage sélectif.",
    p3_b3: "Métrologie DSP et SCADA temps réel : échange bidirectionnel entre Simulink, une interface Python et un tableau de bord Web.",
    p3_mv1: "4 Quadrants",
    p3_m1: "Métrologie Smart Meter",
    p3_m2: "Gestion et délestage",
    p3_m3: "Supervision Python et Web",
    p3_cap0: "Architecture globale 6 zones sous Simulink : Réseau BT, Onduleur IGBT, PV 3 kWc, EMS Petri, Smart Meter DSP et SCADA 20 Hz",
    p3_cap1: "Validation réaliste sur 7 scénarios MATLAB R2024a : veille P0 (0 W), export PV (−1 012 W), dérive thermique, nuit et blackout îloté P5",
    p3_cap2: "Stabilité de la tension AC 230 V, dynamique réelle du bus DC 400 V, courant réseau nul en blackout et cos φ constant à 0,98",
    p3_cap3: "Organigramme décisionnel du superviseur EMS (modes P0–P5 et délestage hiérarchisé L3/L2 préservant la charge vitale L1)",
    p3_cap4: "Plan métrologique 4 quadrants du Smart Meter (soutirage inductif/capacitif et injection solaire active vers le réseau BT)",
    p3_t0: "Architecture 6 Zones",
    p3_t1: "7 Scénarios",
    p3_t2: "Qualité & cos φ",
    p3_t3: "EMS Petri P0–P5",
    p3_t4: "Plan 4 Quadrants",

    // P4 - Wind PMSG (TP 1 & TP 2 only — no AI/ANN)
    p4_badge: "Conversion Éolienne PMSG · P4",
    p4_title: "Chaîne Éolienne PMSG : Modélisation Aérodynamique et Commande Vectorielle FOC",
    p4_sum: "Modélisation et simulation sous MATLAB et Simulink d'une chaîne de conversion éolienne à génératrice synchrone à aimants permanents PMSG (TP 1 et TP 2) : caractérisation aérodynamique de la turbine, modèle dq de la génératrice, onduleur MLI filtré et commande vectorielle FOC-PI.",
    p4_b1: "TP 1 — Modélisation aérodynamique : tracé des courbes du coefficient de puissance Cp selon la vitesse spécifique et l'angle de calage, limite de Betz et lieu des points de puissance maximale.",
    p4_b2: "TP 2 — Génératrice PMSG et conversion : modélisation dans le repère dq, couplage à un onduleur MLI avec filtre LC et analyse des formes d'onde triphasées.",
    p4_b3: "Commande vectorielle FOC-PI : régulation de la vitesse et du couple électromagnétique avec découplage des courants directs et en quadrature sous variations de charge.",
    p4_mv1: "TP 1",
    p4_m1: "Aérodynamique et Cp",
    p4_mv2: "TP 2",
    p4_m2: "PMSG dq et MLI",
    p4_m3: "Commande vectorielle",
    p4_cap0: "Validation TP 2 : tension MLI, courants statoriques triphasés, vitesse de rotation, couple électromagnétique et découplage dq",
    p4_cap1: "Validation TP 1 : caractéristiques aérodynamiques de la turbine éolienne (courbes Cp et lieu des points de puissance maximale)",
    p4_t0: "TP 2 · PMSG et MLI",
    p4_t1: "TP 1 · Courbes Cp et PMP",

    // P5 - ABB Robotics
    p5_badge: "Robotique Industrielle · P5",
    p5_title: "Poste de Montage Robotisé Industriel — ABB IRB 2600ID",
    p5_sum: "Conception, modélisation 3D et validation virtuelle complète sous ABB RobotStudio d'une cellule de montage automatisée autour d'un robot 6 axes ABB IRB 2600ID, de deux convoyeurs asservis, d'un bol vibrant et d'un Smart Component de simulation physique.",
    p5_b1: "Modélisation 3D complète : robot ABB IRB 2600ID (portée 2,0 m, charge 8 kg), pince pneumatique MyTool, convoyeurs Conv1/Conv2, bol vibrant et composants A/B.",
    p5_b2: "Logique de station & Smart Component SC_Station : capteurs de présence PlaneSensor, 13 signaux E/S reliés à Controller1 et GRAFCET Partie Commande à 13 étapes.",
    p5_b3: "Programmation RAPID structurée : calibration des points robtarget, mouvements MoveJ/MoveL, sous-routines de prise et sélection automatique entre montages M1 et M2.",
    p5_m1: "ABB IRB 2600ID (2 m)",
    p5_m2: "GRAFCET & E/S Station",
    p5_m3: "Trajectoires & Montages M1/M2",
    p5_cap0: "Cellule 3D ABB IRB 2600ID sous RobotStudio : robot 6 axes, convoyeurs asservis, bol vibrant et trajectoires programmées",
    p5_cap1: "Environnement RobotStudio avec panneau de commande E/S Controller1 (capteurs d'entrée et commandes d'actionneurs)",
    p5_cap2: "GRAFCET Partie Commande (PC) à 13 étapes gérant la synchronisation des convoyeurs et la sélection des montages M1 / M2",
    p5_cap3: "Architecture interne du Smart Component SC_Station : liaisons capteurs PlaneSensor, déplacements linéaires et attachement pièces",
    p5_t0: "Cellule 3D ABB",
    p5_t1: "Signaux Controller1",
    p5_t2: "GRAFCET PC",
    p5_t3: "Smart Component",

    // P6 - FluidSIM & STEP 7
    p6_badge: "Automatisme Industriel · P6",
    p6_title: "Machine Remplisseuse et Boucheuse Automatisée — Siemens STEP 7 & FluidSIM",
    p6_sum: "Conception complète de la partie commande d'une ligne industrielle automatisée à 3 postes (transfert, remplissage, bouchage/vissage) autour d'un automate Siemens S7-300 (CPU 314C-2DP), validée par co-simulation en temps réel PLCSIM et FluidSIM.",
    p6_b1: "Modélisation GEMMA et multi-GRAFCET : GRAFCET de sécurité, de conduite, de production normale (3 branches parallèles synchronisées) et de test manuel.",
    p6_b2: "Programmation structurée SIMATIC STEP 7 : coordination par bloc OB1 et fonctions FC1 à FC5 en LADDER, gestion de 4 compteurs de suivi et modes AUTO/MAN.",
    p6_b3: "Co-simulation FluidSIM + PLCSIM via EzOPC : 5 vérins double effet (A, B, C, E, G), moteur pneumatique F, électrovanne D et pupitre de commande 24 V câblé.",
    p6_m1: "CPU 314C-2DP · STEP 7",
    p6_m2: "5 Vérins · Branches //",
    p6_m3: "Co-simulation FluidSIM",
    p6_cap0: "Co-simulation en direct FluidSIM (vérins électropneumatiques + pupitre 24 V) et Siemens PLCSIM S7-300 en mode RUN-P",
    p6_cap1: "Schéma électropneumatique FluidSIM : 5 vérins double effet (A, B, C, E, G), distributeurs 5/2 bistables, moteur F et circuit 24 V",
    p6_cap2: "GRAFCET Partie Commande à 3 branches parallèles synchronisées (transfert/comptage, remplissage et bouchage/vissage)",
    p6_cap3: "Schéma de câblage des entrées API 24 V vers les octets PLCSIM EB124–EB127 via passerelle Festo EzOPC",
    p6_t0: "FluidSIM + PLCSIM",
    p6_t1: "Circuit Pneumatique",
    p6_t2: "GRAFCET 3 Postes",
    p6_t3: "Câblage API EzOPC",

    // P7 - Boost 12V to 48V (30W)
    p7_badge: "Électronique de Puissance & PCB · P7",
    p7_title: "Convertisseur Élévateur DC-DC Boost de 12 V à 48 V (30 W) — PCB KiCad et Boîtier 3D",
    p7_sum: "Conception complète d'un convertisseur Boost en conduction continue alimenté par panneau solaire pour une charge 48 V et 30 W : modélisation sous Simulink, validation sous Proteus avec Arduino, routage PCB double couche sous KiCad et conception mécanique 3D du boîtier.",
    p7_b1: "Étude analytique et dimensionnement en conduction continue : sélection du MOSFET IRLZ44N, de la diode Schottky et du driver TC4420.",
    p7_b2: "Validation multi-logiciels : modélisation MATLAB et Simulink puis simulation Proteus avec régulation embarquée Arduino et affichage LCD.",
    p7_b3: "Industrialisation PCB et mécanique : schéma et routage double couche sous KiCad avec plan de masse continu, rendu 3D et plan coté ISO du boîtier.",
    p7_mv1: "12 V à 48 V",
    p7_m1: "Convertisseur Boost 30 W",
    p7_m2: "Routage double couche",
    p7_m3: "Régulation embarquée",
    p7_cap0: "Rendu 3D KiCad de la carte PCB du convertisseur Boost de 12 V à 48 V (inductance toroïdale, MOSFET TO-220, protections)",
    p7_cap1: "Simulation Proteus/ISIS avec Arduino Uno et driver TC4420 : régulation à 48,0 V / 0,63 A avec monitoring LCD temps réel",
    p7_cap2: "Routage PCB double couche sous KiCad intégrant pistes de puissance, plan de masse et protections d'entrée",
    p7_cap3: "Intégration mécanique 3D complète de la carte PCB dans son boîtier de protection sur mesure",
    p7_cap4: "Plan technique coté ISO du boîtier mécanique (vues orthogonales et isométriques, cotes 82,2 × 31,0 × 22,5 mm)",
    p7_t0: "Rendu 3D PCB",
    p7_t1: "Proteus 48 V",
    p7_t2: "Routage KiCad",
    p7_t3: "Boîtier 3D",
    p7_t4: "Plan Coté ISO",

    // P8 - ETAP Protection
    p8_badge: "PFE DUT & Stage Réseaux · P8",
    p8_title: "Étude de Courts-Circuits et Coordination des Protections HT/MT sous ETAP",
    p8_sum: "Modélisation complète d'un réseau électrique haute et moyenne tension sous ETAP afin de calculer les courants de défaut, paramétrer les relais numériques à maximum de courant et garantir la sélectivité en cascade.",
    p8_b1: "Modélisation d'une architecture multi-niveaux (6 jeux de barres, transformateurs de puissance, TC/TT, disjoncteurs).",
    p8_b2: "Calcul des courants de court-circuit (triphasé, monophasé, biphasé) et paramétrage de 6 relais numériques.",
    p8_b3: "Validation des courbes temps-courant (TCC) assurant l'isolement rapide de la zone en défaut et la continuité de service.",
    p8_m1: "Réseau HT et MT",
    p8_mv2: "6 Jeux de barres",
    p8_m2: "Calculs de défauts",
    p8_mv3: "Courbes TCC",
    p8_m3: "Sélectivité relais",
    p8_cap0: "Schéma unifilaire du réseau HT/MT modélisé sous ETAP (6 niveaux de protection)",
    p8_cap1: "Courbes temps-courant (TCC) validant la coordination sélective des 6 relais",
    p8_t0: "Schéma ETAP",
    p8_t1: "Courbes TCC",

    // Skills, Journey, Contact
    sk_eyebrow: "Environnement Technique",
    sk_title: "Compétences & Logiciels Maîtrisés",
    sk_desc: "Outils de simulation électrique, CAO/DAO, automatisme industriel et programmation mobilisés durant mon cycle ingénieur et mes stages.",
    sk1_t: "Énergies Renouvelables",
    sk1_1: "Solaire Photovoltaïque PV",
    sk1_2: "Solaire Thermodynamique CSP",
    sk1_3: "Énergie Éolienne",
    sk1_4: "Micro-réseaux",
    sk1_5: "Audits énergétiques",
    sk2_t: "Génie Électrique et Réseaux",
    sk2_1: "Réseaux HT, MT et BT",
    sk2_2: "Postes et transformateurs",
    sk2_3: "Coordination des protections",
    sk2_4: "Bilans de puissance",
    sk2_5: "Schémas unifilaires",
    sk3_t: "Automatisation et Robotique",
    sk3_gf: "GRAFCET et GEMMA",
    sk3_pid: "Régulation PID",
    sk4_t: "Électronique et Modélisation",
    sk4_bl: "Blender CAO 3D",
    sk5_t: "Programmation, Supervision et Bureautique",
    sk5_1: "Supervision EMS et SCADA",
    sk6_t: "Compétences Comportementales",
    sk6_1: "Esprit d'équipe",
    sk6_2: "Rigueur et organisation",
    sk6_3: "Esprit d'analyse",
    sk6_4: "Autonomie et adaptabilité",
    sk6_5: "Communication technique",
    j_eyebrow: "Parcours Académique & Terrain",
    j_title: "Expériences Professionnelles & Formation",
    j_exp_h: "Stages Industriels & R&D",
    j_edu_h: "Formation",
    e1_t: "Stage PFA — Efficacité Énergétique et Énergies Renouvelables",
    e1_d: "Juin – août 2026",
    e1_p: "Audit énergétique de postes semi-fixes HT et MT et d'engins industriels : bilans de puissance et diagnostic des pertes. Dimensionnement d'une alimentation solaire photovoltaïque autonome sécurisant les circuits critiques de contrôle-commande, schémas unifilaires, modélisation 3D d'ombrage sous Blender, simulation de production sous PVsyst et étude de rentabilité.",
    e2_t: "Stage d'initiation — Défauts Électriques et Systèmes de Protection",
    e2_d: "Juillet 2025",
    e2_p: "Étude des postes électriques HT et MT, transformateurs de puissance, appareils de mesure et consignation HSE. Analyse des défauts électriques, réglage de relais numériques et coordination sélective des protections sous ETAP.",
    e3_t: "Stage de fin d'études DUT — Technologies Solaires PV et CSP",
    e3_d: "Mai – juin 2024",
    e3_p: "Étude des technologies solaires photovoltaïques et thermodynamiques à concentration CSP sur plateformes expérimentales. Dimensionnement d'une centrale PV de 24,2 kWc en autoconsommation : modules, onduleurs, protections et simulation PVsyst.",
    e4_t: "Stage d'initiation — Électrotechnique et Procédés Industriels",
    e4_d: "Août 2023",
    e4_p: "Analyse de procédés industriels continus, entraînements électromécaniques moteurs et variateurs, et règles HSE.",
    ed1_t: "Cycle Ingénieur d'État — Génie Électrique et Énergies Renouvelables",
    ed1_d: "2024 – En cours",
    ed1_p: "Réseaux électriques, électronique de puissance, énergies renouvelables, robotique industrielle, automatismes et systèmes hybrides.",
    ed2_t: "Diplôme Universitaire de Technologie DUT — Énergies Renouvelables",
    ed2_p: "Énergie solaire photovoltaïque et thermodynamique CSP, électrotechnique, efficacité énergétique et PFE de coordination des protections sous ETAP.",
    ed3_t: "Baccalauréat Sciences Physiques",
    ct_eyebrow: "Stage PFE · Février 2027",
    ct_title: "Discutons de vos projets d'ingénierie",
    ct_desc: "Je recherche un stage de fin d'études (4 à 6 mois dès février 2027) en génie électrique, bureaux d'études HT, MT et BT, énergies renouvelables, électronique de puissance ou automatismes industriels. Mobile partout au Maroc.",
    ct_tel: "Téléphone",
    btn_copy: "Copier",
    btn_copied: "Copié !",
    btn_call: "Appeler",
    btn_open: "Ouvrir",
    footer_txt: "Portfolio d'Ingénierie Électrique & Énergies Renouvelables · ENSET Mohammedia"
  },
  en: {
    nav_projects: "Case Studies",
    nav_skills: "Skills",
    nav_journey: "Journey",
    nav_contact: "Contact",
    hero_badge: "Available February 2027 · End-of-Studies Internship (PFE · 4 to 6 months)",
    hero_title_1: "Electrical Engineering &",
    hero_title_2: "Renewable Energy",
    hero_lead: "Final-year Electrical and Renewable Energy Engineering student at ENSET Mohammedia. Trained in HV, MV, and LV power grids, solar photovoltaic systems, energy efficiency, industrial automation, robotics, and power electronics.",
    cta_projects: "Explore my 10 case studies",
    cta_cv: "Download Resume (PDF)",
    cta_contact: "Contact me",
    kpi_1: "Industrial & R&D internships",
    kpi_2: "Illustrated case studies",
    kpi_3_v: "Master's / Eng.",
    kpi_3: "Engineering Degree · ENSET",
    card_role: "Engineering Student · ENSET Mohammedia",
    meta_loc_k: "Location",
    meta_loc_v: "Casablanca, Morocco",
    meta_mob_k: "Mobility",
    meta_mob_v: "Morocco",
    meta_lang_k: "Languages",
    meta_lang_v: "Arabic · French B2 · English B2",
    meta_lic_k: "License",
    meta_lic_v: "Driving License B",
    proj_eyebrow: "Real Engineering Simulations & Designs",
    proj_title: "Industrial Internships & Engineering Projects",
    proj_desc: "Structured portfolio clearly distinguishing industrial/R&D internship projects from academic engineering projects — illustrated exclusively with public simulations, schematics, and 3D renders without confidential data.",
    f_all: "All (10)",
    f_stage: "Industrial & R&D Internships",
    f_academic: "Academic Projects",
    f_energy: "Solar, Wind & Smart Grids",
    f_grid: "Grids & Protection",
    f_auto: "Automation, Robotics & PCB",
    part1_pill: "Part I",
    part1_title: "Industrial & R&D Internship Projects",
    part1_count: "OCP Group · Green Energy Park (IRESEN)",
    part2_pill: "Part II",
    part2_title: "Academic Engineering Projects",
    part2_count: "ENSET Mohammedia · EST Essaouira (2024 – 2026)",
    zoom_hint: "Click to enlarge",

    // S1 - PFA OCP
    s1_badge: "Engineering Internship (PFA) · S1",
    s1_title: "Off-Grid Solar Supply for HV/MV Semi-Stationary Substation",
    s1_sum: "Energy audit of semi-stationary substations and design of an autonomous photovoltaic power supply securing critical control and protection circuits against grid disturbances.",
    s1_b1: "Analysis of electrical consumption profiles and industrial line-loss modeling.",
    s1_b2: "Full sizing of the off-grid solar generator, power conversion stages, cabling, and electrical protection.",
    s1_b3: "3D shading modeling in Blender, energy yield simulation in PVsyst, and techno-economic profitability study.",
    s1_mv1: "HV & MV",
    s1_m1: "Semi-stationary substations",
    s1_mv2: "Off-Grid PV",
    s1_m2: "Control-command",
    s1_m3: "Simulation and audit",
    s1_cap0: "Blender 3D model of the HV/MV semi-stationary substation and off-grid PV array",
    s1_cap1: "Energy flow and loss breakdown diagram simulated in PVsyst",
    s1_t0: "Blender 3D Model",
    s1_t1: "PVsyst Flows",

    // S2 - GEP IRESEN
    s2_badge: "DUT Final-Year Internship · S2",
    s2_title: "24.2 kWp Self-Consumption Solar PV Plant Design",
    s2_sum: "R&D immersion in PV and CSP solar technologies followed by complete electrotechnical sizing and PVsyst simulation of a grid-tied self-consumption PV plant supplying a testing laboratory.",
    s2_b1: "Processing of on-site solar irradiation data and daily electrical load balance of laboratory equipment.",
    s2_b2: "PV array sizing, inverter compatibility checks (voltage, current, power), cabling, and DC/AC protection.",
    s2_b3: "Production validation in PVsyst, loss breakdown, financial payback period, and carbon footprint assessment.",
    s2_m1: "Solar PV plant",
    s2_mv2: "PV & CSP",
    s2_m2: "Solar platforms",
    s2_m3: "Self-consumption",
    s2_cap0: "Monthly normalized energy yield and system losses simulated in PVsyst",
    s2_cap1: "Global PVsyst system loss breakdown (PV array, wiring, inverter)",
    s2_t0: "Monthly Yield",
    s2_t1: "Loss Diagram",

    // P1 - PI Microgrid
    p1_badge: "Innovation Project (PI) · P1",
    p1_title: "Smart Community Urban Microgrid",
    p1_sum: "End-to-end design of a collective solar microgrid for a residential community: PV sizing, automated 3D modeling, techno-economic optimization, and a Python energy management simulator integrating EV flexibility and local exchanges.",
    p1_b1: "Solar resource assessment in PVGIS, grid-tied PV sizing in PVsyst, and 3D architectural modeling in Blender.",
    p1_b2: "Techno-economic optimization and grid power-flow analysis using HOMER Pro.",
    p1_b3: "Modular Python energy management simulator coordinating EV charging/discharging and local energy trading.",
    p1_m1: "Solar PV array",
    p1_mv2: "60 EVs",
    p1_m2: "Integrated fleet",
    p1_m3: "Energy management",
    p1_cap0: "Blender 3D render of the community urban microgrid solar plant",
    p1_cap1: "Python simulator: hourly community energy balance (PV, load, EVs, grid)",
    p1_cap2: "Python financial analysis: daily electricity bill before vs. after microgrid",
    p1_t0: "3D Model",
    p1_t1: "Python Balance",
    p1_t2: "Bill Impact",

    // P2 - Hybrid Microgrid PV+Wind EMS
    p2_badge: "Hybrid System Project · P2",
    p2_title: "Multi-Source Hybrid Microgrid (PV + PMSG Wind) & EMS Supervisor",
    p2_sum: "End-to-end MATLAB/Simulink design and simulation of a 5-zone hybrid microgrid integrating solar photovoltaics, PMSG wind generation, regulated 400 V DC bus, filtered 230/400 V three-phase inverter, and multi-mode Energy Management System (EMS).",
    p2_b1: "Coupled renewable generation: MPPT photovoltaic array and PMSG wind turbine feeding a regulated 400 V DC bus.",
    p2_b2: "DC to AC conversion and power quality: LC-filtered three-phase inverter with PLL synchronization and IEEE 519 harmonic compliance.",
    p2_b3: "Multi-mode EMS supervisor: bidirectional Buck-Boost regulation and seamless islanded/grid-tied switching.",
    p2_mv1: "PV & Wind",
    p2_m1: "Hybrid architecture",
    p2_m2: "LC three-phase inverter",
    p2_m3: "Multi-mode supervisor",
    p2_cap0: "5-zone MATLAB/Simulink hybrid microgrid architecture (PV, PMSG Wind, 400 V DC Bus, AC Inverter, EMS)",
    p2_cap1: "Global active power balance across PV, wind, bidirectional storage, 4 kW load, and AC grid",
    p2_cap2: "Load/grid currents, voltage harmonic distortion THDV (3.47% < 5% IEEE 519), and 0.98 power factor",
    p2_cap3: "Complete EMS supervisor decision flowchart (4 operating modes, 20–80% SOC protection, PLL sync)",
    p2_cap4: "LC filter & transformer response: raw PWM pulses vs. clean 230 V Ph-N three-phase sinusoids",
    p2_t0: "5-Zone Model",
    p2_t1: "Power Balance",
    p2_t2: "THD & PF",
    p2_t3: "EMS Flowchart",
    p2_t4: "230 V LC Filter",

    // P3 - Smart Meter DSP & SCADA
    p3_badge: "Smart Grid & SCADA Project · P3",
    p3_title: "Smart Meter DSP, Hybrid Microgrid & Real-Time SCADA Supervision",
    p3_sum: "End-to-end engineering of a 230 V / 50 Hz residential hybrid microgrid featuring 4-quadrant Smart Meter DSP metrology, a Petri-net EMS supervisor (modes P0–P5 and priority load shedding), an autonomous Simulink model, and a 20 Hz real-time SCADA suite (Python & Web).",
    p3_b1: "Modular MATLAB and Simulink architecture: 230 V LV grid, H-bridge inverter, 400 V DC bus, photovoltaic array, and prioritized AC loads.",
    p3_b2: "Petri-net EMS supervisor: management of operating modes (standby, charging, grid export, peak support, islanding) and selective load shedding.",
    p3_b3: "DSP metrology and real-time SCADA: bidirectional link between Simulink, a Python SCADA interface, and a Web dashboard.",
    p3_mv1: "4 Quadrants",
    p3_m1: "Smart Meter metrology",
    p3_m2: "Control and load shedding",
    p3_m3: "Python & Web supervision",
    p3_cap0: "6-zone MATLAB/Simulink global architecture: LV Grid, IGBT Inverter, 3 kWp PV, Petri EMS, Smart Meter DSP, and 20 Hz SCADA",
    p3_cap1: "7-scenario MATLAB R2024a validation: P0 standby (0 W), PV grid export (−1,012 W), 45 °C thermal drift, night mode, and P5 blackout islanding",
    p3_cap2: "230 V AC voltage stability, dynamic 400 V DC bus tracking, 0 A blackout grid current, and steady 0.98 power factor",
    p3_cap3: "EMS supervisor decision flowchart (modes P0–P5 and tiered L3/L2 load shedding protecting vital L1 load)",
    p3_cap4: "4-quadrant Smart Meter metrology plane (inductive/capacitive import and active solar export to the LV grid)",
    p3_t0: "6-Zone Architecture",
    p3_t1: "7 Scenarios",
    p3_t2: "AC Quality & PF",
    p3_t3: "Petri EMS P0–P5",
    p3_t4: "4-Quadrant Plane",

    // P4 - Wind PMSG (Labs 1 & 2 only — no AI/ANN)
    p4_badge: "PMSG Wind Conversion · P4",
    p4_title: "PMSG Wind Energy Conversion Chain: Aerodynamic Modeling and FOC Vector Control",
    p4_sum: "Modeling and simulation in MATLAB and Simulink of a Permanent Magnet Synchronous Generator PMSG wind energy conversion chain (Labs 1 and 2): wind turbine aerodynamic characterization, dq-frame generator model, LC-filtered PWM inverter, and FOC-PI vector control.",
    p4_b1: "Lab 1 — Aerodynamic modeling: power coefficient Cp curves across tip-speed ratios and pitch angles, Betz limit analysis, and maximum power locus mapping.",
    p4_b2: "Lab 2 — PMSG generator and conversion: dq-frame synchronous generator modeling, LC-filtered PWM inverter coupling, and three-phase waveform analysis.",
    p4_b3: "FOC-PI vector control: speed and electromagnetic torque regulation with decoupled direct and quadrature stator currents under dynamic load profiles.",
    p4_mv1: "Lab 1",
    p4_m1: "Aerodynamics & Cp",
    p4_mv2: "Lab 2",
    p4_m2: "dq PMSG & PWM",
    p4_m3: "Vector control",
    p4_cap0: "Lab 2 validation: PWM voltage, three-phase stator currents, rotational speed, electromagnetic torque, and dq decoupling",
    p4_cap1: "Lab 1 validation: wind turbine aerodynamic curves (Cp power coefficient and maximum power locus)",
    p4_t0: "Lab 2 · PMSG & PWM",
    p4_t1: "Lab 1 · Cp & MPP Curves",

    // P5 - ABB Robotics
    p5_badge: "Industrial Robotics · P5",
    p5_title: "Industrial Robotic Assembly Workcell — ABB IRB 2600ID",
    p5_sum: "Complete 3D modeling and virtual commissioning in ABB RobotStudio of an automated assembly workcell built around a 6-axis ABB IRB 2600ID robot, dual servo conveyors, vibratory feeder bowl, and a physics-enabled Smart Component.",
    p5_b1: "Full 3D cell layout: ABB IRB 2600ID robot (2.0 m reach, 8 kg payload), pneumatic gripper MyTool, conveyors Conv1/Conv2, vibratory bowl, and parts A/B.",
    p5_b2: "Station logic & Smart Component SC_Station: PlaneSensor presence detectors, 13 I/O signals wired to Controller1, and a 13-step Control-Part GRAFCET.",
    p5_b3: "Structured RAPID scripting: robtarget frame calibration, MoveJ/MoveL trajectories, pick-and-place subroutines, and automated M1/M2 assembly selection.",
    p5_m1: "ABB IRB 2600ID (2 m)",
    p5_m2: "GRAFCET & Station I/O",
    p5_m3: "Trajectories & M1/M2 Modes",
    p5_cap0: "3D ABB IRB 2600ID cell in RobotStudio: 6-axis arm, servo conveyors, vibratory bowl, and programmed yellow trajectories",
    p5_cap1: "RobotStudio simulation view alongside live Controller1 I/O signal monitor (input sensors and actuator outputs)",
    p5_cap2: "13-step Control-Part GRAFCET coordinating conveyor sequencing, bowl feeding, and M1 / M2 assembly selection",
    p5_cap3: "SC_Station Smart Component internal architecture linking PlaneSensors, linear movers, and part attachers",
    p5_t0: "3D ABB Cell",
    p5_t1: "Controller1 I/O",
    p5_t2: "Control GRAFCET",
    p5_t3: "Smart Component",

    // P6 - FluidSIM & STEP 7
    p6_badge: "Industrial PLC Automation · P6",
    p6_title: "Automated Bottle Filling & Capping Machine — Siemens STEP 7 & FluidSIM",
    p6_sum: "Complete PLC control engineering of a 3-station industrial production line (transfer, filling, capping/screwing) built around a Siemens S7-300 PLC (CPU 314C-2DP) and validated through real-time PLCSIM + FluidSIM co-simulation.",
    p6_b1: "GEMMA & multi-GRAFCET design: safety, operating-mode, normal-production (3 synchronized parallel branches), and manual-test GRAFCETs.",
    p6_b2: "Structured SIMATIC STEP 7 programming: OB1 master coordination calling FC1–FC5 LADDER blocks, 4 tracking counters, and AUTO/MAN mode switching.",
    p6_b3: "Live FluidSIM + PLCSIM co-simulation via EzOPC: 5 double-acting pneumatic cylinders (A, B, C, E, G), pneumatic motor F, valve D, and wired 24 V control panel.",
    p6_m1: "CPU 314C-2DP · STEP 7",
    p6_m2: "5 Cylinders · // Branches",
    p6_m3: "FluidSIM Co-Simulation",
    p6_cap0: "Real-time co-simulation between FluidSIM (electropneumatics + 24 V panel) and Siemens PLCSIM S7-300 in RUN-P mode",
    p6_cap1: "FluidSIM electropneumatic schematic: 5 double-acting cylinders (A, B, C, E, G), 5/2 bistable valves, motor F, and 24 V circuit",
    p6_cap2: "Control-Part GRAFCET with 3 synchronized parallel branches (transfer/counting, filling station, capping/screwing station)",
    p6_cap3: "24 V PLC input wiring schematic linked to PLCSIM bytes EB124–EB127 through Festo EzOPC bridge",
    p6_t0: "FluidSIM + PLCSIM",
    p6_t1: "Pneumatic Circuit",
    p6_t2: "3-Station GRAFCET",
    p6_t3: "EzOPC PLC Wiring",

    // P7 - Boost 12V to 48V (30W)
    p7_badge: "Power Electronics & PCB · P7",
    p7_title: "12 V to 48 V (30 W) DC-DC Boost Converter — KiCad PCB and 3D Enclosure",
    p7_sum: "End-to-end design of a continuous-conduction Boost converter powered by a solar panel for a 48 V and 30 W load: Simulink modeling, Proteus validation with Arduino, 2-layer KiCad PCB routing, and 3D mechanical enclosure.",
    p7_b1: "Analytical design and continuous-conduction sizing: selection of IRLZ44N MOSFET, Schottky diode, and TC4420 gate driver.",
    p7_b2: "Multi-tool validation: MATLAB and Simulink modeling followed by Proteus simulation with embedded Arduino control and LCD readout.",
    p7_b3: "Hardware PCB and mechanical CAD: 2-layer KiCad layout with continuous ground plane, 3D PCB render, and ISO dimensioned enclosure drawing.",
    p7_mv1: "12 V to 48 V",
    p7_m1: "30 W Boost Converter",
    p7_m2: "2-layer PCB routing",
    p7_m3: "Embedded control",
    p7_cap0: "KiCad 3D PCB render of the 12 V to 48 V Boost converter (toroidal inductor, TO-220 MOSFET, input protection)",
    p7_cap1: "Proteus/ISIS simulation with Arduino Uno & TC4420 driver: stable 48.0 V / 0.63 A output with live LCD readout",
    p7_cap2: "2-layer KiCad PCB routing integrating power traces, ground plane, and input protection stages",
    p7_cap3: "3D mechanical integration of the assembled PCB inside its custom protective enclosure",
    p7_cap4: "ISO dimensioned mechanical drawing of the enclosure (orthographic & isometric views, 82.2 × 31.0 × 22.5 mm)",
    p7_t0: "3D PCB Render",
    p7_t1: "Proteus 48 V",
    p7_t2: "KiCad Routing",
    p7_t3: "3D Enclosure",
    p7_t4: "ISO CAD Drawing",

    // P8 - ETAP Protection
    p8_badge: "DUT Capstone & Grid Internship · P8",
    p8_title: "Short-Circuit Analysis & HV/MV Protection Coordination in ETAP",
    p8_sum: "Full modeling of a high/medium-voltage electrical network in ETAP to compute fault currents, configure digital overcurrent relays, and validate cascaded protection selectivity.",
    p8_b1: "Multi-level grid architecture modeling (6 buses, power transformers, CT/PT instrumentation, circuit breakers).",
    p8_b2: "3-phase, single-line-to-ground, and phase-to-phase short-circuit calculations and settings for 6 digital relays.",
    p8_b3: "Time-Current Curve (TCC) validation ensuring rapid fault isolation and maximum service continuity.",
    p8_m1: "HV & MV Grid",
    p8_mv2: "6 Buses",
    p8_m2: "Short-circuit study",
    p8_mv3: "TCC Curves",
    p8_m3: "Relay selectivity",
    p8_cap0: "Single-line diagram of the 6-bus HV/MV grid modeled in ETAP",
    p8_cap1: "Time-Current Curves (TCC) validating selective coordination across all 6 relays",
    p8_t0: "ETAP Schematic",
    p8_t1: "TCC Curves",

    // Skills, Journey, Contact
    sk_eyebrow: "Technical Environment",
    sk_title: "Core Skills & Engineering Software",
    sk_desc: "Electrical simulation, CAD/CAE, industrial automation, and programming tools applied across my engineering degree and internships.",
    sk1_t: "Renewable Energy",
    sk1_1: "Solar Photovoltaic PV",
    sk1_2: "Concentrated Solar Power CSP",
    sk1_3: "Wind Energy",
    sk1_4: "Microgrids",
    sk1_5: "Energy Audits",
    sk2_t: "Electrical Engineering and Grids",
    sk2_1: "HV, MV, and LV Grids",
    sk2_2: "Substations and Transformers",
    sk2_3: "Protection Coordination",
    sk2_4: "Power Balances",
    sk2_5: "Single-Line Diagrams",
    sk3_t: "Automation and Robotics",
    sk3_gf: "GRAFCET and GEMMA",
    sk3_pid: "PID Control",
    sk4_t: "Electronics and Modeling",
    sk4_bl: "Blender 3D CAD",
    sk5_t: "Programming, Supervision and Office",
    sk5_1: "EMS and SCADA Supervision",
    sk6_t: "Soft Skills",
    sk6_1: "Teamwork",
    sk6_2: "Rigor and Organization",
    sk6_3: "Analytical Problem Solving",
    sk6_4: "Autonomy and Adaptability",
    sk6_5: "Technical Communication",
    j_eyebrow: "Academic & Field Track",
    j_title: "Professional Experience & Education",
    j_exp_h: "Industrial & R&D Internships",
    j_edu_h: "Education",
    e1_t: "Engineering Intern PFA — Energy Efficiency and Renewable Energies",
    e1_d: "June – August 2026",
    e1_p: "Energy audit of HV and MV semi-stationary substations and industrial equipment: power balances and loss diagnostics. Design of an autonomous solar photovoltaic power supply securing critical control-command circuits, single-line diagrams, 3D shading modeling in Blender, energy yield simulation in PVsyst, and profitability study.",
    e2_t: "Engineering Intern — Electrical Faults and Protection Systems",
    e2_d: "July 2025",
    e2_p: "Technical study of HV and MV electrical substations, power transformers, measurement chains, and HSE lockout rules. Electrical fault analysis, digital protective relay configuration, and selective protection coordination in ETAP.",
    e3_t: "DUT Final-Year Intern — Solar PV and CSP Technologies",
    e3_d: "May – June 2024",
    e3_p: "Study of solar photovoltaic and Concentrated Solar Power CSP technologies on experimental testing platforms. Sizing of a 24.2 kWp self-consumption PV plant: modules, inverters, schematics, protections, and PVsyst simulation.",
    e4_t: "Introductory Intern — Industrial Electrotechnics and Processes",
    e4_d: "August 2023",
    e4_p: "Analysis of continuous industrial processes, electromechanical motor and drive systems, and site HSE procedures.",
    ed1_t: "State Engineering Degree — Electrical and Renewable Energy Engineering",
    ed1_d: "2024 – Present",
    ed1_p: "Electrical grids, power electronics, renewable energy systems, industrial robotics, PLC automation, and hybrid microgrids.",
    ed2_t: "University Diploma of Technology DUT — Renewable Energies",
    ed2_p: "Solar PV and Concentrated Solar Power CSP, electrotechnics, energy efficiency, and capstone project on HV and MV protection coordination in ETAP.",
    ed3_t: "High School Diploma in Physical Sciences",
    ct_eyebrow: "PFE Internship · February 2027",
    ct_title: "Let's discuss your engineering projects",
    ct_desc: "Seeking a 4-to-6-month graduation internship (starting February 2027) in electrical engineering, HV, MV, and LV design offices, renewable energy, power electronics, or industrial automation. Mobile across Morocco.",
    ct_tel: "Phone",
    btn_copy: "Copy",
    btn_copied: "Copied!",
    btn_call: "Call",
    btn_open: "Open",
    footer_txt: "Electrical & Renewable Energy Engineering Portfolio · ENSET Mohammedia"
  }
};

let currentLang = localStorage.getItem("portfolio_lang") || "fr";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // Update active caption for every case gallery based on active thumb
  document.querySelectorAll(".case-visual").forEach((gal) => {
    const activeThumb = gal.querySelector(".thumb-btn.active");
    const capEl = gal.querySelector(".visual-caption");
    if (activeThumb && capEl) {
      const capKey = activeThumb.getAttribute("data-cap-key");
      if (dict[capKey]) capEl.textContent = dict[capKey];
    }
  });

  // Update CV download link according to language
  const cvBtn = document.getElementById("cvDownloadBtn");
  if (cvBtn) {
    cvBtn.href = lang === "fr" ? "assets/CV_Ayoub_Jabrane_FR.pdf?v=3" : "assets/CV_Ayoub_Jabrane_EN.pdf?v=3";
  }

  document.getElementById("langFR").classList.toggle("active-lang", lang === "fr");
  document.getElementById("langEN").classList.toggle("active-lang", lang === "en");
}

// Language toggle
document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "fr" ? "en" : "fr");
});

// Theme toggle
const themeBtn = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio_theme", theme);
  themeBtn.textContent = theme === "dark" ? "☾" : "☀";
}
applyTheme(localStorage.getItem("portfolio_theme") || "light");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// Mobile nav menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Project category filters (including Part I / Part II divider visibility)
const filterBtns = document.querySelectorAll(".filter-btn");
const filterTargets = document.querySelectorAll(".case-card");
const partStagesHead = document.getElementById("partStagesHead");
const partAcademicHead = document.getElementById("partAcademicHead");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.getAttribute("data-filter");
    filterTargets.forEach((card) => {
      const cats = (card.getAttribute("data-category") || "").split(" ");
      card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
    });
    if (partStagesHead) {
      const anyStage = Array.from(document.querySelectorAll('[data-group="stage"]')).some((c) => !c.classList.contains("hidden"));
      partStagesHead.classList.toggle("hidden", !anyStage);
    }
    if (partAcademicHead) {
      const anyAcad = Array.from(document.querySelectorAll('[data-group="academic"]')).some((c) => !c.classList.contains("hidden"));
      partAcademicHead.classList.toggle("hidden", !anyAcad);
    }
  });
});

// In-card image gallery switching + Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

document.querySelectorAll(".case-visual").forEach((gal) => {
  const stage = gal.querySelector(".visual-stage");
  const mainImg = stage.querySelector("img");
  const capEl = gal.querySelector(".visual-caption");
  const thumbs = gal.querySelectorAll(".thumb-btn");

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      mainImg.src = btn.getAttribute("data-src");
      const capKey = btn.getAttribute("data-cap-key");
      const capTxt = TRANSLATIONS[currentLang][capKey] || "";
      capEl.textContent = capTxt;
      mainImg.alt = capTxt;
    });
  });

  stage.addEventListener("click", () => {
    lightboxImg.src = mainImg.src;
    lightboxImg.alt = capEl.textContent;
    lightboxCaption.textContent = capEl.textContent;
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Copy email button
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn.addEventListener("click", async () => {
  const email = document.getElementById("emailText").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = TRANSLATIONS[currentLang].btn_copied;
    setTimeout(() => {
      copyBtn.textContent = TRANSLATIONS[currentLang].btn_copy;
    }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Initialize language
applyLanguage(currentLang);

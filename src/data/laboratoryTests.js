// Complete HealCore Laboratory Test Catalogue
// Exactly 89 clinical diagnostic tests organized across 8 medical categories.
// Prices are intentionally omitted as per requirement until official price list is provided.

export const LAB_CATEGORIES = [
  'All Tests',
  'Hematology',
  'Coagulation Profile',
  'Biochemistry',
  'Serology / Immunology',
  'Hormones / Endocrinology',
  'Vitamins',
  'Urine / Stool / Other Samples',
  'Other Laboratory Tests'
];

export const LABORATORY_TESTS = [
  // ==========================================
  // Category 1: Hematology (13 tests)
  // ==========================================
  {
    id: 'hem-1',
    number: 1,
    name: 'CBC / Blood CP',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['cbc', 'blood cp', 'complete blood count', 'complete blood picture', 'fbc', 'hemogram'],
    description: 'Comprehensive screening of red cells, white cells, platelets, and hemoglobin levels.'
  },
  {
    id: 'hem-2',
    number: 2,
    name: 'CBC with ESR',
    category: 'Hematology',
    sampleType: 'Blood (EDTA + Citrate)',
    abbreviations: ['cbc esr', 'blood cp with esr', 'cbc with esr'],
    description: 'Complete blood count combined with Erythrocyte Sedimentation Rate to assess inflammatory activity.'
  },
  {
    id: 'hem-3',
    number: 3,
    name: 'CBC with Peripheral Blood Film',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['cbc pbf', 'pbf', 'peripheral blood film', 'cbc with pbf', 'cell morphology'],
    description: 'Detailed microscopic analysis of blood cell size, shape, and structure alongside full blood count.'
  },
  {
    id: 'hem-4',
    number: 4,
    name: 'Hemoglobin (Hb%)',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['hb', 'hgb', 'hemoglobin percentage', 'anemia test', 'hb%'],
    description: 'Measures the concentration of oxygen-carrying hemoglobin protein in the blood.'
  },
  {
    id: 'hem-5',
    number: 5,
    name: 'Blood Grouping',
    category: 'Hematology',
    sampleType: 'Blood (EDTA / Plain)',
    abbreviations: ['blood group', 'abo', 'rh factor', 'blood typing', 'abo rh'],
    description: 'Determines ABO blood group and Rh factor (positive or negative) status.'
  },
  {
    id: 'hem-6',
    number: 6,
    name: 'Blood Crossmatch',
    category: 'Hematology',
    sampleType: 'Blood (Plain + EDTA)',
    abbreviations: ['cross match', 'crossmatch', 'transfusion compatibility', 'donor screening'],
    description: 'Assesses blood compatibility between donor and recipient before transfusion.'
  },
  {
    id: 'hem-7',
    number: 7,
    name: 'ESR',
    category: 'Hematology',
    sampleType: 'Blood (Citrate)',
    abbreviations: ['esr', 'erythrocyte sedimentation rate', 'westergren', 'inflammation rate'],
    description: 'Monitors non-specific systemic inflammation and chronic infection in the body.'
  },
  {
    id: 'hem-8',
    number: 8,
    name: 'BT & CT',
    category: 'Hematology',
    sampleType: 'Blood / Capillary',
    abbreviations: ['bt ct', 'bleeding time', 'clotting time', 'bt and ct', 'hemostasis screening'],
    description: 'Screens basic primary hemostasis and general coagulation time prior to minor procedures.'
  },
  {
    id: 'hem-9',
    number: 9,
    name: 'Reticulocyte Count',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['retic', 'reticulocyte', 'retic count', 'bone marrow activity'],
    description: 'Measures immature red blood cells to evaluate bone marrow response and erythropoiesis.'
  },
  {
    id: 'hem-10',
    number: 10,
    name: 'Peripheral Blood Smear',
    category: 'Hematology',
    sampleType: 'Blood (EDTA Slide)',
    abbreviations: ['pbs', 'peripheral smear', 'blood smear', 'morphology', 'slide examination'],
    description: 'Pathologist slide review of red cells, abnormal white cells, and platelet morphology.'
  },
  {
    id: 'hem-11',
    number: 11,
    name: 'G6PD Deficiency Test',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['g6pd', 'glucose-6-phosphate dehydrogenase', 'favism', 'hemolytic anemia test'],
    description: 'Tests for genetic enzyme deficiency causing red blood cell breakdown with certain medicines or foods.'
  },
  {
    id: 'hem-12',
    number: 12,
    name: 'Coombs Direct (DAT)',
    category: 'Hematology',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['dat', 'direct coombs', 'coombs direct', 'direct antiglobulin test', 'autoimmune hemolysis'],
    description: 'Detects antibodies or complement proteins bound directly to circulating red blood cells.'
  },
  {
    id: 'hem-13',
    number: 13,
    name: 'Coombs Indirect (IAT)',
    category: 'Hematology',
    sampleType: 'Blood (Plain / Serum)',
    abbreviations: ['iat', 'indirect coombs', 'coombs indirect', 'indirect antiglobulin test', 'antibody screen'],
    description: 'Detects unbound circulating red blood cell antibodies in serum for prenatal and transfusion safety.'
  },

  // ==========================================
  // Category 2: Coagulation Profile (3 tests)
  // ==========================================
  {
    id: 'coag-14',
    number: 14,
    name: 'PT',
    category: 'Coagulation Profile',
    sampleType: 'Blood (Sodium Citrate)',
    abbreviations: ['pt', 'prothrombin time', 'extrinsic pathway', 'clotting time'],
    description: 'Measures extrinsic coagulation pathway speed and liver synthesis of clotting factors.'
  },
  {
    id: 'coag-15',
    number: 15,
    name: 'INR',
    category: 'Coagulation Profile',
    sampleType: 'Blood (Sodium Citrate)',
    abbreviations: ['inr', 'international normalized ratio', 'warfarin monitoring', 'blood thinner check'],
    description: 'Standardized ratio for monitoring patients on oral anticoagulant therapies (e.g. Warfarin).'
  },
  {
    id: 'coag-16',
    number: 16,
    name: 'APTT',
    category: 'Coagulation Profile',
    sampleType: 'Blood (Sodium Citrate)',
    abbreviations: ['aptt', 'ptt', 'activated partial thromboplastin time', 'heparin monitoring'],
    description: 'Evaluates intrinsic and common coagulation pathways and monitors unfractionated heparin therapy.'
  },

  // ==========================================
  // Category 3: Biochemistry (33 tests)
  // ==========================================
  {
    id: 'bio-17',
    number: 17,
    name: 'Blood Sugar (Fasting)',
    category: 'Biochemistry',
    sampleType: 'Blood (Fluoride / Serum)',
    abbreviations: ['bsf', 'fbs', 'fasting blood sugar', 'fasting glucose', 'diabetes test'],
    description: 'Baseline blood glucose level measured after 8 to 12 hours of overnight fasting.'
  },
  {
    id: 'bio-18',
    number: 18,
    name: 'Blood Sugar (Random)',
    category: 'Biochemistry',
    sampleType: 'Blood (Fluoride / Serum)',
    abbreviations: ['bsr', 'rbs', 'random blood sugar', 'random glucose'],
    description: 'Evaluates current circulating glucose concentration regardless of meal timing.'
  },
  {
    id: 'bio-19',
    number: 19,
    name: 'Blood Sugar (Post Meal)',
    category: 'Biochemistry',
    sampleType: 'Blood (Fluoride / Serum)',
    abbreviations: ['ppbs', 'post meal sugar', 'post prandial blood sugar', '2hr pp glucose'],
    description: 'Tests blood glucose response exactly 2 hours after completing a meal.'
  },
  {
    id: 'bio-20',
    number: 20,
    name: 'Blood Urea',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['urea', 'blood urea nitrogen', 'bun', 'renal waste'],
    description: 'Measures nitrogenous waste filtered by kidneys to assess renal excretion and hydration status.'
  },
  {
    id: 'bio-21',
    number: 21,
    name: 'RFT (Renal Function Test)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['rft', 'kft', 'renal function test', 'kidney function test', 'creatinine urea electrolytes'],
    description: 'Comprehensive panel including Serum Creatinine, Urea, Uric Acid, and Electrolytes to assess kidney health.'
  },
  {
    id: 'bio-22',
    number: 22,
    name: 'LFT (Liver Function Test)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['lft', 'liver function test', 'hepatic panel', 'liver enzymes'],
    description: 'Comprehensive liver assessment including Bilirubin, SGPT, SGOT, ALP, and Total Protein/Albumin.'
  },
  {
    id: 'bio-23',
    number: 23,
    name: 'Bilirubin Total',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['tbil', 'total bilirubin', 'jaundice marker', 'bile pigment'],
    description: 'Total concentration of bile pigment in blood to evaluate liver disease and jaundice.'
  },
  {
    id: 'bio-24',
    number: 24,
    name: 'Bilirubin Direct',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['dbil', 'direct bilirubin', 'conjugated bilirubin', 'biliary obstruction'],
    description: 'Measures conjugated bilirubin processed by the liver to check for biliary tract obstruction.'
  },
  {
    id: 'bio-25',
    number: 25,
    name: 'Bilirubin Indirect',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ibil', 'indirect bilirubin', 'unconjugated bilirubin', 'hemolysis marker'],
    description: 'Calculated unconjugated bilirubin level reflecting red cell breakdown rate and hepatic uptake.'
  },
  {
    id: 'bio-26',
    number: 26,
    name: 'SGOT (AST)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['sgot', 'ast', 'aspartate aminotransferase', 'liver heart enzyme'],
    description: 'Enzyme found in liver, heart, and muscle tissue that elevates during tissue cellular strain.'
  },
  {
    id: 'bio-27',
    number: 27,
    name: 'SGPT (ALT)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['sgpt', 'alt', 'alanine aminotransferase', 'primary liver enzyme'],
    description: 'Highly sensitive liver-specific enzyme indicator for detecting acute or chronic hepatic cell injury.'
  },
  {
    id: 'bio-28',
    number: 28,
    name: 'Alkaline Phosphatase (ALP)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['alp', 'alkaline phosphatase', 'bone enzyme', 'bile duct enzyme'],
    description: 'Enzyme related to bile ducts and bone turnover, elevated in biliary obstruction or bone conditions.'
  },
  {
    id: 'bio-29',
    number: 29,
    name: 'LDH',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ldh', 'lactate dehydrogenase', 'tissue damage marker', 'cellular breakdown'],
    description: 'General marker for tissue breakdown, hemolytic anemia, and systemic cellular turnover.'
  },
  {
    id: 'bio-30',
    number: 30,
    name: 'CPK',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['cpk', 'ck', 'creatine phosphokinase', 'muscle enzyme', 'ck total'],
    description: 'Measures total creatine phosphokinase released during muscle injury or rigorous exertion.'
  },
  {
    id: 'bio-31',
    number: 31,
    name: 'Serum Amylase',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['amylase', 'serum amylase', 'pancreatic enzyme', 'pancreatitis'],
    description: 'Diagnostic digestive enzyme test used to evaluate acute pancreatitis and abdominal pain.'
  },
  {
    id: 'bio-32',
    number: 32,
    name: 'Serum Calcium',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['calcium', 'ca', 'serum ca', 'bone mineral', 'parathyroid test'],
    description: 'Measures circulating ionized and bound calcium critical for bones, nerves, and muscle contraction.'
  },
  {
    id: 'bio-33',
    number: 33,
    name: 'Serum Magnesium',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['magnesium', 'mg', 'serum mg', 'electrolyte balance'],
    description: 'Essential mineral for nerve signaling, cardiovascular rhythm, and metabolic function.'
  },
  {
    id: 'bio-34',
    number: 34,
    name: 'Serum Phosphate',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['phosphate', 'phosphorus', 'po4', 'serum po4', 'bone kidney test'],
    description: 'Evaluates mineral balance alongside calcium to assess renal and bone health.'
  },
  {
    id: 'bio-35',
    number: 35,
    name: 'Uric Acid',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['uric acid', 'serum uric acid', 'gout test', 'joint pain screening'],
    description: 'Measures purine metabolic byproduct to diagnose gout and monitor hyperuricemia risks.'
  },
  {
    id: 'bio-36',
    number: 36,
    name: 'Lipid Profile',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum - 10h Fasting)',
    abbreviations: ['lipid profile', 'cholesterol panel', 'lipid panel', 'cardiac risk', 'cholesterol test'],
    description: 'Complete cardiovascular risk panel: Total Cholesterol, HDL, LDL, VLDL, and Triglycerides.'
  },
  {
    id: 'bio-37',
    number: 37,
    name: 'Triglycerides',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum - Fasting)',
    abbreviations: ['tg', 'triglycerides', 'blood fats', 'lipid check'],
    description: 'Measures the most common form of fat stored in the bloodstream after digestion.'
  },
  {
    id: 'bio-38',
    number: 38,
    name: 'Iron Profile',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['iron profile', 'iron studies', 'tibc', 'transferrin saturation', 'anemia workup'],
    description: 'Comprehensive iron evaluation: Serum Iron, Total Iron Binding Capacity (TIBC), and Transferrin Saturation.'
  },
  {
    id: 'bio-39',
    number: 39,
    name: 'Serum Iron',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['serum iron', 'fe', 'iron level'],
    description: 'Measures the quantity of circulating iron attached to transferrin in the blood.'
  },
  {
    id: 'bio-40',
    number: 40,
    name: 'Serum Ferritin',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ferritin', 'serum ferritin', 'iron stores', 'bone marrow iron'],
    description: 'Measures the cellular storage form of iron, diagnosing iron-deficiency anemia or iron overload.'
  },
  {
    id: 'bio-41',
    number: 41,
    name: 'HbA1c',
    category: 'Biochemistry',
    sampleType: 'Blood (EDTA)',
    abbreviations: ['hba1c', 'a1c', 'glycated hemoglobin', '3 month sugar', 'diabetic control'],
    description: 'Gold-standard blood test indicating 3-month average blood glucose control without need for fasting.'
  },
  {
    id: 'bio-42',
    number: 42,
    name: 'Cardiac Enzymes',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['cardiac enzymes', 'heart enzymes', 'cardiac panel', 'mi panel', 'chest pain markers'],
    description: 'Enzyme panel released into circulation when heart muscle experiences acute stress or injury.'
  },
  {
    id: 'bio-43',
    number: 43,
    name: 'Troponin-I (Trop-I)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum / Heparin)',
    abbreviations: ['trop i', 'troponin i', 'trop-i', 'cardiac troponin i', 'myocardial injury'],
    description: 'Highly specific protein biomarker for early diagnosis of acute myocardial infarction (heart attack).'
  },
  {
    id: 'bio-44',
    number: 44,
    name: 'Troponin-T (Trop-T)',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum / Heparin)',
    abbreviations: ['trop t', 'troponin t', 'trop-t', 'cardiac troponin t', 'chest pain test'],
    description: 'Specific cardiac biomarker used in rapid evaluation of acute coronary syndrome and myocardial ischemia.'
  },
  {
    id: 'bio-45',
    number: 45,
    name: 'Myoglobin',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['myoglobin', 'muscle injury marker', 'rapid cardiac marker'],
    description: 'Early oxygen-binding protein released rapidly following heart or skeletal muscle injury.'
  },
  {
    id: 'bio-46',
    number: 46,
    name: 'Serum Aldolase',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['aldolase', 'serum aldolase', 'myopathy test', 'skeletal muscle enzyme'],
    description: 'Enzyme test used to detect and monitor skeletal muscle breakdown and neuromuscular disorders.'
  },
  {
    id: 'bio-47',
    number: 47,
    name: 'Serum Digoxin',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['digoxin', 'lanoxin', 'serum digoxin', 'tdm digoxin', 'heart medication level'],
    description: 'Therapeutic drug monitoring to ensure safe, effective cardiac medication dosing.'
  },
  {
    id: 'bio-48',
    number: 48,
    name: 'Serum Carbamazepine Level',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['carbamazepine', 'tegretol', 'tdm carbamazepine', 'anti epileptic level'],
    description: 'Measures therapeutic serum concentration of anti-epileptic and mood-stabilizing medication.'
  },
  {
    id: 'bio-49',
    number: 49,
    name: 'Serum Valproic Acid Level',
    category: 'Biochemistry',
    sampleType: 'Blood (Serum)',
    abbreviations: ['valproic acid', 'depakote', 'epival', 'valproate level', 'tdm valproate'],
    description: 'Monitors therapeutic window and prevents toxicity for patients taking valproate medications.'
  },

  // ==========================================
  // Category 4: Serology / Immunology (16 tests)
  // ==========================================
  {
    id: 'sero-50',
    number: 50,
    name: 'CRP',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['crp', 'c-reactive protein', 'inflammation marker', 'acute phase reactant'],
    description: 'Sensitive hepatic marker of acute systemic inflammation, bacterial infection, or tissue trauma.'
  },
  {
    id: 'sero-51',
    number: 51,
    name: 'ASO Titre',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['aso', 'aso titre', 'antistreptolysin o', 'strep throat antibody', 'rheumatic fever test'],
    description: 'Detects antibodies against streptococcal bacteria in cases of post-strep complications or joint pain.'
  },
  {
    id: 'sero-52',
    number: 52,
    name: 'RA Factor',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ra factor', 'rheumatoid factor', 'ra test', 'arthritis antibody', 'rheumatism test'],
    description: 'Autoantibody test utilized as a primary tool for evaluating Rheumatoid Arthritis and joint symptoms.'
  },
  {
    id: 'sero-53',
    number: 53,
    name: 'ANA (IFA)',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ana ifa', 'ana by ifa', 'immunofluorescence ana', 'antinuclear antibody ifa'],
    description: 'Gold-standard indirect immunofluorescence assay for screening connective tissue and autoimmune diseases.'
  },
  {
    id: 'sero-54',
    number: 54,
    name: 'Anti-Nuclear Antibodies',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['ana', 'anti nuclear antibodies', 'antinuclear antibodies', 'autoimmune screening', 'lupus screen'],
    description: 'Comprehensive antibody screening test for systemic lupus erythematosus (SLE) and autoimmune syndromes.'
  },
  {
    id: 'sero-55',
    number: 55,
    name: 'Anti-Tissue Transglutaminase IgA/IgG',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['anti ttg', 'ttg iga', 'ttg igg', 'celiac disease test', 'gluten enteropathy'],
    description: 'Primary highly specific serological biomarker for diagnosing Celiac Disease and gluten enteropathy.'
  },
  {
    id: 'sero-56',
    number: 56,
    name: 'Anti-Glutaminase Antibodies',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['anti glutaminase', 'aga', 'glutaminase antibodies', 'celiac screen'],
    description: 'Immunological antibody evaluation assessing intestinal gluten sensitivity and autoimmune response.'
  },
  {
    id: 'sero-57',
    number: 57,
    name: 'HBsAg',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['hbsag', 'hepatitis b', 'australia antigen', 'hep b surface antigen', 'viral screening'],
    description: 'Primary screening marker indicating current acute or chronic Hepatitis B viral infection.'
  },
  {
    id: 'sero-58',
    number: 58,
    name: 'Anti-HCV',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['anti hcv', 'hepatitis c', 'hcv antibody', 'hep c screening'],
    description: 'Detects antibodies against Hepatitis C Virus to identify current or past exposure.'
  },
  {
    id: 'sero-59',
    number: 59,
    name: 'HIV Screening',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['hiv', 'hiv screening', 'aids test', 'hiv 1 and 2', 'elisa hiv'],
    description: 'Confidential serological screening for antibodies and antigens to Human Immunodeficiency Virus types 1 & 2.'
  },
  {
    id: 'sero-60',
    number: 60,
    name: 'Dengue Test',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['dengue', 'dengue test', 'dengue ns1', 'dengue igm igg', 'dengue serology', 'mosquito fever'],
    description: 'Detects Dengue NS1 antigen and IgM/IgG antibodies for early confirmation of dengue virus infection.'
  },
  {
    id: 'sero-61',
    number: 61,
    name: 'Typhidot',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['typhidot', 'typhidot igm igg', 'typhoid rapid test', 'enteric fever test'],
    description: 'Rapid qualitative detection of IgM and IgG antibodies against Salmonella typhi.'
  },
  {
    id: 'sero-62',
    number: 62,
    name: 'Widal Test',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['widal', 'widal test', 'salmonella titre', 'typhoid slide test'],
    description: 'Agglutination tube/slide titre test for diagnostic antibodies against Salmonella typhi antigens.'
  },
  {
    id: 'sero-63',
    number: 63,
    name: 'Quantiferon-TB Gold Plus',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Special TB Gold Tubes)',
    abbreviations: ['quantiferon tb', 'tb gold', 'quantiferon gold plus', 'tb blood test', 'igra tb'],
    description: 'Advanced Interferon-Gamma Release Assay (IGRA) diagnosing latent and active Tuberculosis infection.'
  },
  {
    id: 'sero-64',
    number: 64,
    name: 'Serum IgE',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['serum ige', 'ige', 'immunoglobulin e', 'total ige', 'allergy test', 'asthma screen'],
    description: 'Measures total Immunoglobulin E antibody concentration to assess allergic predisposition and atopic states.'
  },
  {
    id: 'sero-65',
    number: 65,
    name: 'Immunoglobulin Levels',
    category: 'Serology / Immunology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['immunoglobulins', 'immunoglobulin levels', 'igg iga igm', 'antibody profile', 'immune status'],
    description: 'Quantitative measurement of major circulating antibodies (IgG, IgA, IgM) for immune competence.'
  },

  // ==========================================
  // Category 5: Hormones / Endocrinology (11 tests)
  // ==========================================
  {
    id: 'horm-66',
    number: 66,
    name: 'TSH',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['tsh', 'thyroid stimulating hormone', 'thyroid test', 'hypothyroidism', 'hyperthyroidism'],
    description: 'Frontline hormone test for thyroid gland function, regulating systemic metabolism and energy.'
  },
  {
    id: 'horm-67',
    number: 67,
    name: 'T3',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['t3', 'triiodothyronine', 'total t3', 'free t3', 'active thyroid hormone'],
    description: 'Measures active thyroid hormone to evaluate hyperthyroidism and peripheral conversion.'
  },
  {
    id: 'horm-68',
    number: 68,
    name: 'T4',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['t4', 'thyroxine', 'total t4', 'free t4', 'thyroid hormone'],
    description: 'Measures main prohormone produced by the thyroid gland to diagnose thyroid disorders.'
  },
  {
    id: 'horm-69',
    number: 69,
    name: 'FSH',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['fsh', 'follicle stimulating hormone', 'fertility hormone', 'ovarian reserve', 'menopause test'],
    description: 'Pituitary hormone regulating reproductive development, egg maturation, and sperm production.'
  },
  {
    id: 'horm-70',
    number: 70,
    name: 'LH',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['lh', 'luteinizing hormone', 'ovulation hormone', 'pcos hormone', 'fertility'],
    description: 'Key reproductive hormone triggering ovulation in women and testosterone synthesis in men.'
  },
  {
    id: 'horm-71',
    number: 71,
    name: 'Prolactin',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['prolactin', 'prl', 'pituitary hormone', 'hyperprolactinemia', 'lactation hormone'],
    description: 'Hormone evaluated in irregular menstrual cycles, fertility investigations, and pituitary microadenomas.'
  },
  {
    id: 'horm-72',
    number: 72,
    name: 'Testosterone',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['testosterone', 'total testosterone', 'androgen', 'male hormone', 'libido test'],
    description: 'Evaluates primary male androgen levels responsible for muscle mass, vitality, and hormonal balance.'
  },
  {
    id: 'horm-73',
    number: 73,
    name: 'Growth Hormone',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum - Fasting)',
    abbreviations: ['gh', 'growth hormone', 'somatotropin', 'pituitary growth'],
    description: 'Assesses pituitary somatotropin production in growth disorders, fatigue, or metabolic evaluation.'
  },
  {
    id: 'horm-74',
    number: 74,
    name: 'Estradiol',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['estradiol', 'e2', 'estrogen', 'female hormone', 'ovarian function'],
    description: 'Primary active female estrogen evaluating ovarian function, menstrual irregularities, and fertility.'
  },
  {
    id: 'horm-75',
    number: 75,
    name: 'Progesterone',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum)',
    abbreviations: ['progesterone', 'p4', 'ovulation test', 'corpus luteum hormone', 'pregnancy support'],
    description: 'Evaluates ovulation occurrence, corpus luteum function, and early pregnancy support.'
  },
  {
    id: 'horm-76',
    number: 76,
    name: 'PTH (Parathyroid Hormone)',
    category: 'Hormones / Endocrinology',
    sampleType: 'Blood (Serum / EDTA Plasma)',
    abbreviations: ['pth', 'parathyroid hormone', 'parathormone', 'calcium hormone'],
    description: 'Regulates systemic calcium and vitamin D metabolism; distinguishes hypercalcemia etiologies.'
  },

  // ==========================================
  // Category 6: Vitamins (2 tests)
  // ==========================================
  {
    id: 'vit-77',
    number: 77,
    name: 'Vitamin B12',
    category: 'Vitamins',
    sampleType: 'Blood (Serum - Protected from Light)',
    abbreviations: ['vitamin b12', 'b12', 'cobalamin', 'cyanocobalamin', 'nerve vitamin', 'pernicious anemia'],
    description: 'Vital nutrient for nerve function, neurological health, and red blood cell production.'
  },
  {
    id: 'vit-78',
    number: 78,
    name: 'Vitamin D3',
    category: 'Vitamins',
    sampleType: 'Blood (Serum)',
    abbreviations: ['vitamin d3', 'vit d', 'vitamin d', '25 hydroxy vitamin d', 'cholecalciferol', 'bone vitamin'],
    description: 'Measures 25-hydroxy vitamin D to assess bone density, immune health, and deficiency status.'
  },

  // ==========================================
  // Category 7: Urine / Stool / Other Samples (6 tests)
  // ==========================================
  {
    id: 'samp-79',
    number: 79,
    name: 'Urine RE',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Urine (Clean Catch Midstream)',
    abbreviations: ['urine re', 'urine dr', 'urinalysis', 'urine routine examination', 'uti test'],
    description: 'Physical, chemical, and microscopic examination for urinary tract infections, protein, and kidney health.'
  },
  {
    id: 'samp-80',
    number: 80,
    name: 'Stool RE',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Stool (Clean Container)',
    abbreviations: ['stool re', 'stool dr', 'stool routine examination', 'stool analysis', 'parasite test'],
    description: 'Microscopic analysis of stool for gastrointestinal infections, ova, cysts, parasites, and occult blood.'
  },
  {
    id: 'samp-81',
    number: 81,
    name: 'Semen Analysis',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Semen (Sterile Specimen)',
    abbreviations: ['semen analysis', 'spermiogram', 'sperm count', 'motility test', 'male fertility'],
    description: 'Evaluates sperm count, motility, forward progression, and morphology for fertility assessment.'
  },
  {
    id: 'samp-82',
    number: 82,
    name: 'CSF Examination',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Cerebrospinal Fluid (Sterile Tube)',
    abbreviations: ['csf examination', 'csf', 'cerebrospinal fluid', 'lumbar puncture analysis', 'meningitis test'],
    description: 'Clinical laboratory evaluation of CSF cells, glucose, and protein for neurological infections.'
  },
  {
    id: 'samp-83',
    number: 83,
    name: 'Urine Pregnancy Test (UPT)',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Urine (First Morning Specimen)',
    abbreviations: ['upt', 'urine pregnancy test', 'pregnancy strip', 'urine hcg', 'strip test'],
    description: 'Rapid qualitative detection of human chorionic gonadotropin (hCG) in urine for pregnancy confirmation.'
  },
  {
    id: 'samp-84',
    number: 84,
    name: 'Blood Pregnancy Test (Beta-hCG)',
    category: 'Urine / Stool / Other Samples',
    sampleType: 'Blood (Serum)',
    abbreviations: ['beta hcg', 'blood pregnancy test', 'serum hcg', 'quantitative hcg', 'b-hcg'],
    description: 'Highly sensitive quantitative blood test measuring exact beta-hCG hormone concentration.'
  },

  // ==========================================
  // Category 8: Other Laboratory Tests (5 tests)
  // ==========================================
  {
    id: 'oth-85',
    number: 85,
    name: 'MP (Malaria Parasite)',
    category: 'Other Laboratory Tests',
    sampleType: 'Blood (EDTA / Thick & Thin Smear)',
    abbreviations: ['mp', 'malaria parasite', 'malaria test', 'mp slide', 'mp ict', 'plasmodium test'],
    description: 'Microscopic and rapid antigen detection for Plasmodium species in acute febrile episodes.'
  },
  {
    id: 'oth-86',
    number: 86,
    name: 'Serum Electrolytes (Na+, K+, Cl-)',
    category: 'Other Laboratory Tests',
    sampleType: 'Blood (Serum / Heparin)',
    abbreviations: ['electrolytes', 'serum electrolytes', 'na k cl', 'sodium potassium chloride', 'electrolyte panel'],
    description: 'Measures body hydration, fluid balance, and cellular electrical conductances (Sodium, Potassium, Chloride).'
  },
  {
    id: 'oth-87',
    number: 87,
    name: 'Serum Protein',
    category: 'Other Laboratory Tests',
    sampleType: 'Blood (Serum)',
    abbreviations: ['serum protein', 'total protein', 'blood protein', 'nutritional status'],
    description: 'Measures total protein circulating in blood to evaluate nutritional status and systemic health.'
  },
  {
    id: 'oth-88',
    number: 88,
    name: 'Serum Albumin',
    category: 'Other Laboratory Tests',
    sampleType: 'Blood (Serum)',
    abbreviations: ['serum albumin', 'albumin', 'oncotic pressure protein', 'liver kidney protein'],
    description: 'Primary carrier protein synthesized by the liver; regulates oncotic pressure and fluid retention.'
  },
  {
    id: 'oth-89',
    number: 89,
    name: 'Serum Globulin',
    category: 'Other Laboratory Tests',
    sampleType: 'Blood (Serum)',
    abbreviations: ['serum globulin', 'globulin', 'a/g ratio', 'immune proteins'],
    description: 'Measures group of proteins including immunoglobulins, enzymes, and transport proteins in serum.'
  }
];

export default LABORATORY_TESTS;

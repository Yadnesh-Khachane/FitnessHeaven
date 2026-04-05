export interface Procedure {
  id: string;
  name: string;
  treats: string;
  howItWorks: string;
  risks: string[];
  icon: string;
  category: string;
}

export const procedures: Procedure[] = [
  { id: "1", name: "Appendectomy", treats: "Appendicitis – inflamed appendix", howItWorks: "Surgeon removes the appendix via small incisions (laparoscopic) or a single larger incision. Takes about 1 hour under general anesthesia.", risks: ["Infection", "Bleeding", "Bowel injury", "Anesthesia reactions"], icon: "🔪", category: "General" },
  { id: "2", name: "Coronary Artery Bypass (CABG)", treats: "Blocked coronary arteries, coronary artery disease", howItWorks: "Healthy blood vessels from other body parts are grafted to bypass blocked arteries, restoring blood flow to the heart.", risks: ["Heart attack", "Stroke", "Bleeding", "Infection", "Kidney problems"], icon: "❤️", category: "Cardiac" },
  { id: "3", name: "Knee Replacement", treats: "Severe knee arthritis, chronic knee pain", howItWorks: "Damaged knee joint surfaces are replaced with metal and plastic components. Performed under spinal or general anesthesia.", risks: ["Blood clots", "Infection", "Implant loosening", "Nerve damage", "Stiffness"], icon: "🦿", category: "Orthopedic" },
  { id: "4", name: "Cataract Surgery", treats: "Cloudy eye lens (cataracts) causing blurred vision", howItWorks: "The clouded natural lens is broken up with ultrasound and removed, then replaced with a clear artificial intraocular lens.", risks: ["Infection", "Retinal detachment", "Increased eye pressure", "Lens displacement"], icon: "👁️", category: "Ophthalmology" },
  { id: "5", name: "Hip Replacement", treats: "Severe hip arthritis, hip fractures", howItWorks: "The damaged hip joint is replaced with an artificial joint made of metal, ceramic, or plastic. Recovery takes 3-6 weeks.", risks: ["Blood clots", "Dislocation", "Leg length inequality", "Implant wear"], icon: "🦴", category: "Orthopedic" },
  { id: "6", name: "Cholecystectomy", treats: "Gallstones, gallbladder inflammation", howItWorks: "The gallbladder is removed laparoscopically through 4 small incisions. Most patients go home the same day.", risks: ["Bile duct injury", "Bleeding", "Infection", "Bile leak"], icon: "🫁", category: "General" },
  { id: "7", name: "Cesarean Section (C-Section)", treats: "Complicated labor, fetal distress, breech presentation", howItWorks: "Baby is delivered through incisions in the abdomen and uterus. Performed under regional or general anesthesia.", risks: ["Infection", "Heavy bleeding", "Blood clots", "Injury to organs", "Future pregnancy complications"], icon: "👶", category: "Obstetric" },
  { id: "8", name: "Spinal Fusion", treats: "Spinal instability, herniated discs, scoliosis", howItWorks: "Two or more vertebrae are permanently joined using bone grafts and hardware (screws, rods) to eliminate painful motion.", risks: ["Nerve damage", "Failed fusion", "Hardware failure", "Infection", "Chronic pain"], icon: "🔩", category: "Neurosurgery" },
  { id: "9", name: "Hernia Repair", treats: "Inguinal, umbilical, or hiatal hernias", howItWorks: "The protruding tissue is pushed back and the weakened muscle wall is reinforced, often with synthetic mesh.", risks: ["Mesh complications", "Recurrence", "Chronic pain", "Infection"], icon: "🩹", category: "General" },
  { id: "10", name: "Tonsillectomy", treats: "Recurrent tonsillitis, sleep apnea from enlarged tonsils", howItWorks: "Tonsils are removed through the mouth using a scalpel, laser, or electrocautery. Usually an outpatient procedure.", risks: ["Bleeding", "Dehydration", "Infection", "Voice changes"], icon: "🏥", category: "ENT" },
];

export interface Medication {
  id: string;
  name: string;
  genericName: string;
  uses: string;
  warnings: string[];
  cyp450: string;
  poorMetabolizerNote: string;
  category: string;
  color: string;
}

export const medications: Medication[] = [
  { id: "1", name: "Lisinopril", genericName: "Lisinopril", uses: "Treats high blood pressure and heart failure. Helps protect kidneys in diabetic patients.", warnings: ["May cause dry cough", "Avoid in pregnancy", "Monitor potassium levels"], cyp450: "Not significantly metabolized by CYP450", poorMetabolizerNote: "Minimal impact as it is renally cleared.", category: "Blood Pressure", color: "teal" },
  { id: "2", name: "Metformin", genericName: "Metformin HCl", uses: "First-line treatment for Type 2 diabetes. Improves insulin sensitivity and reduces glucose production.", warnings: ["Risk of lactic acidosis", "Avoid with kidney impairment", "Hold before contrast dye procedures"], cyp450: "Not metabolized by CYP450", poorMetabolizerNote: "No CYP450-related dose adjustments needed.", category: "Diabetes", color: "emerald" },
  { id: "3", name: "Atorvastatin (Lipitor)", genericName: "Atorvastatin Calcium", uses: "Lowers LDL cholesterol and triglycerides. Reduces cardiovascular risk.", warnings: ["Monitor liver function", "May cause muscle pain", "Avoid grapefruit juice"], cyp450: "CYP3A4 substrate", poorMetabolizerNote: "CYP3A4 poor metabolizers may have increased drug levels and higher risk of muscle side effects.", category: "Cholesterol", color: "sky" },
  { id: "4", name: "Omeprazole (Prilosec)", genericName: "Omeprazole", uses: "Reduces stomach acid. Treats GERD, ulcers, and Zollinger-Ellison syndrome.", warnings: ["Long-term use may reduce magnesium", "Possible bone fracture risk", "May interact with clopidogrel"], cyp450: "CYP2C19 substrate", poorMetabolizerNote: "CYP2C19 poor metabolizers have higher drug exposure – may need lower doses.", category: "GI", color: "violet" },
  { id: "5", name: "Amlodipine (Norvasc)", genericName: "Amlodipine Besylate", uses: "Treats high blood pressure and angina by relaxing blood vessels.", warnings: ["May cause ankle swelling", "Can cause dizziness", "Avoid abrupt discontinuation"], cyp450: "CYP3A4 substrate", poorMetabolizerNote: "CYP3A4 poor metabolizers may experience pronounced blood pressure lowering.", category: "Blood Pressure", color: "teal" },
  { id: "6", name: "Sertraline (Zoloft)", genericName: "Sertraline HCl", uses: "SSRI antidepressant for depression, anxiety, PTSD, and OCD.", warnings: ["Black box warning for suicidal thoughts in youth", "Serotonin syndrome risk", "Taper slowly to discontinue"], cyp450: "CYP2B6, CYP2C19 substrate", poorMetabolizerNote: "CYP2C19 poor metabolizers may have higher sertraline levels; consider dose reduction.", category: "Mental Health", color: "violet" },
  { id: "7", name: "Metoprolol (Lopressor)", genericName: "Metoprolol Tartrate", uses: "Beta-blocker for high blood pressure, angina, heart failure, and post-heart attack care.", warnings: ["Do not stop abruptly", "May mask hypoglycemia in diabetics", "Can worsen asthma"], cyp450: "CYP2D6 substrate", poorMetabolizerNote: "CYP2D6 poor metabolizers may have significantly higher drug levels – start with lower dose.", category: "Blood Pressure", color: "teal" },
  { id: "8", name: "Levothyroxine (Synthroid)", genericName: "Levothyroxine Sodium", uses: "Thyroid hormone replacement for hypothyroidism.", warnings: ["Take on empty stomach", "Many drug interactions", "Narrow therapeutic index – consistent dosing crucial"], cyp450: "Minimal CYP450 involvement", poorMetabolizerNote: "Not significantly affected by CYP450 polymorphisms.", category: "Thyroid", color: "amber" },
  { id: "9", name: "Gabapentin (Neurontin)", genericName: "Gabapentin", uses: "Treats nerve pain, seizures, and restless leg syndrome.", warnings: ["May cause drowsiness", "Respiratory depression risk with opioids", "Taper to discontinue"], cyp450: "Not metabolized by CYP450", poorMetabolizerNote: "No CYP450-related dose adjustments needed. Renally eliminated.", category: "Nerve Pain", color: "rose" },
  { id: "10", name: "Losartan (Cozaar)", genericName: "Losartan Potassium", uses: "ARB for high blood pressure and diabetic kidney protection.", warnings: ["Avoid in pregnancy", "Monitor potassium", "May cause dizziness"], cyp450: "CYP2C9, CYP3A4 substrate", poorMetabolizerNote: "CYP2C9 poor metabolizers may have reduced conversion to active metabolite – possibly less effective.", category: "Blood Pressure", color: "teal" },
  { id: "11", name: "Hydrochlorothiazide (HCTZ)", genericName: "Hydrochlorothiazide", uses: "Diuretic for high blood pressure and fluid retention.", warnings: ["Monitor electrolytes", "Sun sensitivity", "May increase blood sugar"], cyp450: "Not metabolized by CYP450", poorMetabolizerNote: "No CYP450-related adjustments needed.", category: "Blood Pressure", color: "sky" },
  { id: "12", name: "Alprazolam (Xanax)", genericName: "Alprazolam", uses: "Short-term relief of anxiety and panic disorders.", warnings: ["High dependence risk", "Avoid with alcohol", "CNS depression"], cyp450: "CYP3A4 substrate", poorMetabolizerNote: "CYP3A4 poor metabolizers may experience prolonged sedation – use with extreme caution.", category: "Mental Health", color: "violet" },
  { id: "13", name: "Codeine", genericName: "Codeine Phosphate", uses: "Mild-moderate pain relief and cough suppression.", warnings: ["Respiratory depression risk", "Avoid in children under 12", "Addiction potential"], cyp450: "CYP2D6 (prodrug activation)", poorMetabolizerNote: "CYP2D6 poor metabolizers get little pain relief (can't convert to morphine). Ultra-rapid metabolizers risk overdose.", category: "Pain", color: "rose" },
  { id: "14", name: "Clopidogrel (Plavix)", genericName: "Clopidogrel Bisulfate", uses: "Prevents blood clots after heart attack, stroke, or stent placement.", warnings: ["Increased bleeding risk", "Avoid with omeprazole", "Genetic testing recommended"], cyp450: "CYP2C19 (prodrug activation)", poorMetabolizerNote: "CYP2C19 poor metabolizers have greatly reduced drug activation – alternative therapy recommended.", category: "Blood Thinner", color: "rose" },
  { id: "15", name: "Tramadol (Ultram)", genericName: "Tramadol HCl", uses: "Moderate pain relief with dual mechanism (opioid + serotonin/norepinephrine).", warnings: ["Seizure risk", "Serotonin syndrome with SSRIs", "Dependence potential"], cyp450: "CYP2D6 substrate", poorMetabolizerNote: "CYP2D6 poor metabolizers may have reduced analgesic effect. Ultra-rapid metabolizers risk respiratory depression.", category: "Pain", color: "amber" },
];

export interface Symptom {
  id: string;
  name: string;
  icon: string;
}

export const symptoms: Symptom[] = [
  { id: "headache", name: "Headache", icon: "🤕" },
  { id: "fatigue", name: "Fatigue", icon: "😴" },
  { id: "sore-throat", name: "Sore Throat", icon: "🤒" },
  { id: "cough", name: "Cough", icon: "😷" },
  { id: "nausea", name: "Nausea", icon: "🤢" },
];

export interface Condition {
  name: string;
  symptoms: string[];
  prevention: string[];
  eatDrink: string[];
  seeDoctor: string;
  icon: string;
}

export const conditions: Condition[] = [
  {
    name: "Common Cold",
    symptoms: ["sore-throat", "cough", "fatigue"],
    prevention: ["Wash hands frequently", "Avoid close contact with sick people", "Get adequate sleep", "Stay hydrated"],
    eatDrink: ["Warm chicken soup", "Honey and lemon tea", "Vitamin C-rich fruits (oranges, kiwi)", "Clear broths"],
    seeDoctor: "If symptoms last more than 10 days, fever above 103°F, or difficulty breathing.",
    icon: "🤧",
  },
  {
    name: "Tension Headache",
    symptoms: ["headache", "fatigue"],
    prevention: ["Manage stress levels", "Maintain good posture", "Take regular screen breaks", "Stay hydrated"],
    eatDrink: ["Magnesium-rich foods (dark chocolate, almonds)", "Plenty of water", "Ginger tea", "Peppermint tea"],
    seeDoctor: "If headaches are sudden and severe, recurring daily, or accompanied by vision changes, confusion, or stiff neck.",
    icon: "😣",
  },
  {
    name: "Mild Indigestion",
    symptoms: ["nausea"],
    prevention: ["Eat slowly and mindfully", "Avoid lying down after eating", "Limit spicy/fatty foods", "Reduce caffeine and alcohol"],
    eatDrink: ["Ginger or chamomile tea", "Plain crackers or toast", "Bananas", "Small, frequent meals instead of large ones"],
    seeDoctor: "If nausea persists more than 48 hours, accompanied by severe abdominal pain, bloody vomit, or unexplained weight loss.",
    icon: "🫃",
  },
  {
    name: "Dehydration",
    symptoms: ["headache", "fatigue", "nausea"],
    prevention: ["Drink at least 8 glasses of water daily", "Increase intake during exercise or hot weather", "Eat water-rich fruits and vegetables", "Limit caffeine and alcohol"],
    eatDrink: ["Water with electrolytes", "Coconut water", "Watermelon and cucumber", "Oral rehydration solutions"],
    seeDoctor: "If experiencing dark urine, rapid heartbeat, dizziness, confusion, or unable to keep fluids down.",
    icon: "💧",
  },
  {
    name: "Stress / Burnout",
    symptoms: ["headache", "fatigue", "nausea"],
    prevention: ["Practice regular exercise", "Set boundaries at work", "Prioritize sleep hygiene", "Try mindfulness or meditation"],
    eatDrink: ["Omega-3 rich foods (salmon, walnuts)", "Green tea (L-theanine)", "Dark leafy greens", "Avoid excessive sugar and caffeine"],
    seeDoctor: "If experiencing persistent anxiety, depression, chest pain, or inability to perform daily activities.",
    icon: "😰",
  },
];

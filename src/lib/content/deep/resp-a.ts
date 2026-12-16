import type { ArticleSection } from "../types";

/** Core respiratory in full: acute asthma, CAP, TB, COPD, PE, pleural effusion. */
export const respA: Record<string, ArticleSection[]> = {
  "acute-asthma": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Asthma is a chronic inflammatory airway disease with variable airflow obstruction and airway hyper-responsiveness. An acute attack (exacerbation) is a progressive worsening of breathlessness, wheeze, cough or chest tightness that needs a change in treatment.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Asthma affects around 1 in 10 children and many adults worldwide. Most deaths are preventable and follow under-treatment, delayed presentation, or failure to recognise a severe attack."],
    },
    {
      id: "aetiology",
      heading: "Triggers",
      body: [
        "- Viral respiratory infections (the commonest trigger).",
        "- Allergens: house dust mite, pollen, animal dander, moulds.",
        "- Smoke, air pollution, cold air, exercise.",
        "- Drugs: NSAIDs and aspirin in sensitive people, beta-blockers.",
        "- Poor adherence to inhaled corticosteroids, and reliance on reliever inhalers alone.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Type 2 inflammation (eosinophils, mast cells, IL-4, IL-5 and IL-13) drives bronchial smooth muscle contraction, mucosal oedema and mucus plugging. Airway narrowing traps air, raising the work of breathing.",
        "Early in an attack the patient hyperventilates, so PaCO₂ is low. A normal or rising PaCO₂ means the patient is tiring: a life-threatening sign.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Assessing severity (adults)",
      body: [
        "Moderate: increasing symptoms, peak flow over 50 to 75% of best or predicted, no features of severe asthma.",
        "Acute severe (any one):",
        "- Peak flow 33 to 50% of best or predicted",
        "- Respiratory rate 25 or more",
        "- Heart rate 110 or more",
        "- Unable to complete sentences in one breath",
        "Life-threatening (any one, in a patient with severe asthma):",
        "- Peak flow under 33%, SpO₂ under 92%, PaO₂ under 8 kPa",
        "- 'Normal' PaCO₂ (4.6 to 6.0 kPa)",
        "- Silent chest, cyanosis, poor respiratory effort",
        "- Arrhythmia, exhaustion, altered consciousness, hypotension",
        "Near-fatal: raised PaCO₂ or the need for ventilation with raised pressures.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Peak expiratory flow (compare with best or predicted).",
        "- Pulse oximetry; arterial blood gas if SpO₂ is under 92% or there are life-threatening features.",
        "- Chest X-ray only if pneumothorax, consolidation or a life-threatening attack is suspected, or the patient fails to respond.",
        "- Do not delay treatment for tests.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Oxygen to keep SpO₂ 94 to 98%.",
        "- Salbutamol 5 mg nebulised (oxygen-driven), repeated every 15 to 30 minutes or back-to-back in severe attacks. A spacer with multiple puffs works in milder attacks.",
        "- Ipratropium 0.5 mg nebulised every 4 to 6 hours in severe or life-threatening asthma.",
        "- Steroids for everyone: prednisolone 40 to 50 mg orally (or IV hydrocortisone 100 mg if unable to swallow), continued for at least 5 days.",
        "- IV magnesium sulfate 1.2 to 2 g over 20 minutes for severe attacks not responding to initial treatment.",
        "- Senior and ICU involvement for life-threatening features, rising PaCO₂, exhaustion or falling consciousness. IV aminophylline only on senior advice.",
        "- Antibiotics are not routine.",
        "Discharge when peak flow is over 75% of best and stable on oral and inhaled treatment, with inhaler technique checked, a written action plan, steroids continued, and follow-up arranged within 2 working days. Every attack is a signal that regular controller treatment needs review.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Respiratory failure and death, pneumothorax and pneumomediastinum, hypokalaemia from beta-agonists, lactic acidosis from high-dose salbutamol."],
    },
  ],

  "community-acquired-pneumonia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute infection of the lung parenchyma acquired outside hospital, with symptoms of lower respiratory infection and new shadowing on chest X-ray."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Streptococcus pneumoniae: the commonest cause.",
        "- Haemophilus influenzae (especially with COPD).",
        "- Atypical organisms: Mycoplasma pneumoniae (young adults, epidemics), Legionella (travel, air-conditioning, hyponatraemia), Chlamydophila.",
        "- Staphylococcus aureus (after influenza, cavitation).",
        "- Klebsiella (alcohol excess, diabetes; upper lobe).",
        "- Burkholderia pseudomallei (melioidosis) in diabetics and farmers in Sri Lanka and South-East Asia.",
        "- Viruses: influenza, SARS-CoV-2, RSV.",
        "- Always consider tuberculosis in an endemic area when symptoms are prolonged.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fever, cough, purulent sputum, pleuritic chest pain, breathlessness.",
        "- Tachypnoea, tachycardia, bronchial breathing, dullness to percussion, crackles, increased vocal resonance.",
        "- In older adults, confusion or falls may be the only sign.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Chest X-ray: consolidation (lobar or patchy), effusion, cavitation.",
        "- Full blood count, CRP, urea and electrolytes, liver tests.",
        "- Oxygen saturation; arterial blood gas if SpO₂ is under 94% or the patient is unwell.",
        "- Moderate or severe: blood and sputum cultures, pneumococcal and Legionella urinary antigens.",
        "- Severity: CURB-65 (Confusion, Urea over 7 mmol/L, Respiratory rate 30 or more, BP systolic under 90 or diastolic 60 or less, age 65 or over). Score 0 to 1 low, 2 moderate, 3 to 5 high severity.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["- Pulmonary embolism, heart failure, lung cancer with post-obstructive infection, tuberculosis, aspiration, vasculitis, organising pneumonia."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Low severity (CURB-65 0 to 1): usually home with oral amoxicillin for 5 days (a macrolide or doxycycline if penicillin allergic).",
        "- Moderate: amoxicillin plus a macrolide (clarithromycin), usually in hospital.",
        "- High severity: IV co-amoxiclav or a third-generation cephalosporin plus a macrolide, per local policy. Assess for sepsis and ICU.",
        "- Start antibiotics within 4 hours of presentation (within 1 hour if septic).",
        "- Oxygen to target, fluids, analgesia, VTE prophylaxis, early mobilisation.",
        "- Review at 48 to 72 hours and switch to oral when improving.",
        "- Repeat chest X-ray at 6 weeks for persistent symptoms or patients at higher risk of cancer (for example smokers over 50).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Sepsis, respiratory failure, parapneumonic effusion and empyema, lung abscess, acute kidney injury, delirium, myocardial infarction and AF in older adults."],
    },
  ],

  tuberculosis: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Tuberculosis (TB) is infection with Mycobacterium tuberculosis complex. Latent TB infection is immune containment without disease; active TB is clinical disease, pulmonary or extrapulmonary.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "TB is one of the leading infectious killers worldwide. Sri Lanka notifies several thousand cases a year through the National Programme for Tuberculosis Control and Chest Diseases (NPTCCD), with many cases still undetected.",
        "Risk factors: close contact with a case, HIV, diabetes, malnutrition, smoking, alcohol, silicosis, immunosuppressants (steroids, anti-TNF), prisons and overcrowding.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Inhaled droplet nuclei reach the alveoli, where macrophages ingest the bacilli. Cell-mediated immunity forms granulomas with caseous necrosis (the primary Ghon focus with hilar nodes: the Ghon complex).",
        "Most people contain the infection. Reactivation, often in the upper lobes where oxygen tension is high, causes cavitation and spread by coughing.",
        "Poor immunity (HIV, young children) allows progressive primary disease, miliary TB and TB meningitis.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Pulmonary: cough over 2 weeks, sputum, haemoptysis, fever, night sweats, weight loss, loss of appetite.",
        "Extrapulmonary:",
        "- Lymph nodes (cervical, matted, cold abscess)",
        "- Pleural effusion (lymphocytic exudate)",
        "- TB meningitis (subacute headache, cranial nerve palsies)",
        "- Spine (Pott's disease: back pain, gibbus, cord compression)",
        "- Abdomen (ascites, ileocaecal disease), genitourinary (sterile pyuria), pericardium",
        "- Miliary TB: disseminated, with choroidal tubercles on fundoscopy",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Sputum (at least two samples): Xpert MTB/RIF or similar molecular test, which also detects rifampicin resistance; smear microscopy for acid-fast bacilli; culture and drug sensitivity (liquid culture faster).",
        "- Chest X-ray: upper lobe infiltrates, cavitation, hilar nodes, miliary pattern, effusion.",
        "- Extrapulmonary: tissue or fluid for Xpert, culture and histology (caseating granulomas); pleural fluid adenosine deaminase.",
        "- HIV test, glucose or HbA1c, liver and renal function, baseline visual acuity (ethambutol).",
        "- Latent TB: tuberculin skin test or interferon-gamma release assay; these cannot diagnose active TB.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Drug-sensitive TB (standard 6-month regimen, directly observed treatment through the national programme):",
        "- Intensive phase, 2 months: isoniazid, rifampicin, pyrazinamide and ethambutol (HRZE).",
        "- Continuation phase, 4 months: isoniazid and rifampicin (HR).",
        "- Longer for TB meningitis (12 months, with steroids) and spinal TB; steroids also for TB pericarditis in some settings.",
        "- Pyridoxine with isoniazid to prevent neuropathy.",
        "Side effects to monitor:",
        "- Hepatitis (isoniazid, rifampicin, pyrazinamide): stop if ALT is over 3 times normal with symptoms or 5 times without.",
        "- Rifampicin: orange body fluids, enzyme induction (reduces efficacy of oral contraceptives, warfarin, many antiretrovirals).",
        "- Ethambutol: optic neuritis (colour vision first).",
        "- Pyrazinamide: gout, rash.",
        "Drug-resistant TB is managed in specialist centres with newer all-oral regimens.",
        "Public health: notify every case, trace and screen contacts (especially children under 5 and people with HIV), and offer preventive therapy for latent infection where indicated.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Massive haemoptysis, bronchiectasis and fibrosis, aspergilloma in old cavities, empyema, drug toxicity, drug resistance from poor adherence."],
    },
  ],

  copd: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Chronic obstructive pulmonary disease is a lung condition with chronic respiratory symptoms (breathlessness, cough, sputum, exacerbations) due to airway abnormalities (bronchitis, bronchiolitis) or alveolar damage (emphysema), causing persistent, often progressive airflow obstruction. Post-bronchodilator FEV₁/FVC under 0.7 confirms it.",
      ],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Tobacco smoking (the main cause).",
        "- Biomass smoke from indoor cooking with wood (a major cause in rural Sri Lanka, especially in women).",
        "- Occupational dusts and fumes, air pollution.",
        "- Previous TB, childhood infections, poor lung growth.",
        "- Alpha-1 antitrypsin deficiency (young patients, basal emphysema).",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Chronic inflammation (neutrophils, macrophages, CD8 T cells) causes mucus hypersecretion, small airway narrowing and fibrosis, and destruction of alveolar walls with loss of elastic recoil (emphysema). Air trapping causes hyperinflation and breathlessness.",
        "In advanced disease, chronic hypoxia causes pulmonary hypertension and right heart failure (cor pulmonale), and some patients retain CO₂.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Progressive exertional breathlessness, chronic cough, sputum, wheeze, frequent winter 'bronchitis'.",
        "- Hyperinflated chest, pursed-lip breathing, use of accessory muscles, prolonged expiration, wheeze, quiet breath sounds.",
        "- Advanced: cyanosis, peripheral oedema, raised JVP, weight loss.",
        "- Clubbing is not a feature of COPD: look for lung cancer or bronchiectasis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Spirometry after bronchodilator: FEV₁/FVC under 0.7. Severity by FEV₁ (GOLD 1 to 4).",
        "- Chest X-ray to exclude other causes; hyperinflation, bullae.",
        "- Full blood count (polycythaemia, anaemia), BMI, oxygen saturation; blood gas if SpO₂ is 92% or below.",
        "- Alpha-1 antitrypsin level if young or with a family history.",
      ],
    },
    {
      id: "management",
      heading: "Management of stable COPD",
      body: [
        "- Stop smoking (the only measure besides oxygen in selected patients that changes survival) and avoid biomass smoke.",
        "- Vaccination: influenza, pneumococcal, COVID-19.",
        "- Pulmonary rehabilitation for breathless patients.",
        "- Inhalers (check technique every visit): short-acting reliever, then long-acting bronchodilators (LAMA plus LABA). Add an inhaled corticosteroid when exacerbations continue and blood eosinophils are high, or with asthma features.",
        "- Long-term oxygen therapy for PaO₂ under 7.3 kPa (or under 8 kPa with polycythaemia, pulmonary hypertension or oedema) in non-smokers, at least 15 hours a day.",
        "- Treat comorbidities: heart disease, anxiety and depression, osteoporosis, malnutrition.",
      ],
    },
    {
      id: "exacerbations",
      heading: "Management of exacerbations",
      body: [
        "- Controlled oxygen to SpO₂ 88 to 92% with a venturi mask; repeat the blood gas.",
        "- Nebulised salbutamol and ipratropium.",
        "- Prednisolone 30 to 40 mg for 5 days.",
        "- Antibiotics when sputum becomes purulent or there are signs of pneumonia.",
        "- NIV for respiratory acidosis (pH under 7.35, PaCO₂ over 6.5 kPa) persisting after initial treatment.",
        "- Discuss ceilings of care early in severe disease.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Progressive. Frequent exacerbations, low BMI, low FEV₁ and poor exercise capacity predict mortality (BODE index)."],
    },
  ],

  "pulmonary-embolism": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Obstruction of the pulmonary arteries by thrombus, usually from deep veins of the legs or pelvis. Together with deep vein thrombosis it forms venous thromboembolism (VTE)."],
    },
    {
      id: "aetiology",
      heading: "Risk factors (Virchow's triad)",
      body: [
        "- Stasis: immobility, surgery (especially orthopaedic), long travel, hospital admission.",
        "- Hypercoagulability: cancer, pregnancy and postpartum, oestrogen (pill, HRT), thrombophilia, nephrotic syndrome, antiphospholipid syndrome, dehydration.",
        "- Vessel injury: trauma, previous VTE, central lines.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Emboli block pulmonary blood flow, creating dead space and ventilation-perfusion mismatch (hypoxia). A large embolus raises pulmonary vascular resistance; the thin-walled right ventricle dilates and fails, reducing left ventricular filling and cardiac output: obstructive shock.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden breathlessness, pleuritic chest pain, haemoptysis, syncope.",
        "- Tachycardia, tachypnoea, hypoxia, low-grade fever; signs of DVT.",
        "- Massive PE: hypotension, raised JVP, collapse, cardiac arrest (often PEA).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Two-level Wells score: PE likely (over 4) or unlikely (4 or less).",
        "- PE unlikely: D-dimer. If negative, PE is excluded; if positive, CT pulmonary angiography (CTPA).",
        "- PE likely: CTPA straight away; start anticoagulation while waiting if there will be a delay.",
        "- V/Q scan if CTPA is contraindicated (contrast allergy, severe kidney disease) or in pregnancy.",
        "- PERC rule to avoid testing in low-risk patients.",
        "- ECG (sinus tachycardia most often; S1Q3T3 and right heart strain are uncommon), chest X-ray (often normal), troponin and BNP, echocardiography for right ventricular strain in unstable patients.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Haemodynamically stable:",
        "- Anticoagulate: a DOAC (apixaban or rivaroxaban) for most; low molecular weight heparin in pregnancy and some cancers; warfarin for antiphospholipid syndrome.",
        "- Duration: at least 3 months for a provoked PE; consider long-term for unprovoked PE when bleeding risk is acceptable.",
        "- Low-risk patients (sPESI 0) may be managed as outpatients.",
        "Massive PE (shock or hypotension):",
        "- Systemic thrombolysis (alteplase) unless contraindicated; surgical embolectomy or catheter-directed therapy if it fails or is contraindicated.",
        "- Careful fluids, vasopressors, and ICU care.",
        "Cancer screening for unprovoked VTE: history, examination and basic tests; more only if suggested.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Death, recurrent VTE, chronic thromboembolic pulmonary hypertension, bleeding from anticoagulation, post-thrombotic syndrome after DVT."],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["VTE risk assessment on admission; mechanical and drug prophylaxis (low molecular weight heparin) for at-risk patients; early mobilisation."],
    },
  ],

  "pleural-effusion": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Fluid in the pleural space beyond the small normal amount. Effusions are transudates (systemic causes) or exudates (local pleural disease)."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "Transudates:",
        "- Heart failure (commonest overall)",
        "- Liver cirrhosis, nephrotic syndrome, hypoalbuminaemia, peritoneal dialysis, hypothyroidism",
        "Exudates:",
        "- Parapneumonic effusion and empyema",
        "- Tuberculosis (common in Sri Lanka; lymphocytic)",
        "- Malignancy: lung, breast, lymphoma, mesothelioma, metastases",
        "- Pulmonary embolism, autoimmune disease (RA, SLE), pancreatitis, drugs",
        "- Dengue plasma leakage causes effusions in the critical phase",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Breathlessness, pleuritic pain, cough; symptoms of the cause.",
        "- Reduced chest expansion, stony dull percussion, reduced breath sounds and vocal resonance, tracheal deviation away from large effusions.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Chest X-ray (blunted costophrenic angle, meniscus); ultrasound to confirm, assess septation and guide aspiration.",
        "- Bilateral effusions with a clear cause such as heart failure do not need tapping unless atypical.",
        "- Diagnostic aspiration: appearance, protein, LDH, glucose, pH, cell count, Gram stain and culture, AFB and TB tests (ADA), cytology.",
        "- Light's criteria: an exudate if any of pleural protein/serum protein over 0.5, pleural LDH/serum LDH over 0.6, or pleural LDH over two-thirds of the upper limit of normal serum LDH.",
        "- CT chest with contrast for undiagnosed exudates; pleural biopsy (image-guided or thoracoscopic) if still unclear.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause (diuretics for heart failure, anti-TB treatment, antibiotics).",
        "- Therapeutic aspiration relieves breathlessness; remove no more than about 1.5 L at once to avoid re-expansion pulmonary oedema.",
        "- Chest drain for empyema (frank pus) or infected effusions with pH under 7.2.",
        "- Malignant effusions: indwelling pleural catheter or pleurodesis.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Empyema, trapped lung, pleural thickening, re-expansion pulmonary oedema and pneumothorax after aspiration."],
    },
  ],
};

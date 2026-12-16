import type { ArticleSection } from "../types";

/** Core rheumatology, dermatology and undifferentiated acute presentations in full. */
export const rheumDermA: Record<string, ArticleSection[]> = {
  "rheumatoid-arthritis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A chronic autoimmune inflammatory arthritis causing symmetrical small joint synovitis that, untreated, erodes cartilage and bone. It also affects many other organs."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Affects about 0.5 to 1% of adults; women two to three times more than men; peak onset 30 to 50 years. Risk factors: smoking, HLA-DRB1 shared epitope, family history."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Loss of tolerance to citrullinated proteins (anti-CCP antibodies) leads to T and B cell activation and release of TNF-α, IL-6 and IL-1. The synovium thickens into a pannus that invades cartilage and bone, causing periarticular erosions."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Symmetrical pain, swelling and stiffness of the MCP, PIP and MTP joints and wrists; morning stiffness over 30 minutes to an hour; fatigue.",
        "- Late deformities: ulnar deviation, swan neck and boutonnière fingers, Z-thumb, volar subluxation at the wrist.",
        "- Extra-articular: rheumatoid nodules, interstitial lung disease, pleural effusion, pericarditis, scleritis, Sjögren's, anaemia, Felty's syndrome (splenomegaly, neutropenia), vasculitis, atlantoaxial subluxation (care at intubation), increased cardiovascular risk.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Rheumatoid factor (about 70% positive, less specific) and anti-CCP (very specific, predicts erosions).",
        "- ESR and CRP; full blood count (anaemia of chronic disease).",
        "- X-rays of hands and feet: soft tissue swelling, periarticular osteopenia, joint space narrowing, erosions. Ultrasound detects early synovitis.",
        "- ACR/EULAR 2010 criteria score joints, serology, acute phase reactants and duration (6 or more points of 10 classifies RA).",
        "- Disease activity: DAS28.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG100, EULAR 2022)",
      body: [
        "- Refer urgently any suspected persistent synovitis; start treatment within 3 months of symptoms (the window of opportunity).",
        "- First line: methotrexate (weekly, with folic acid on another day), titrated up. Alternatives: leflunomide, sulfasalazine; hydroxychloroquine for mild disease or in combination.",
        "- Bridging steroids (short course) while DMARDs take effect.",
        "- Treat to target: remission or low disease activity, reviewing monthly until achieved.",
        "- If inadequate response to two conventional DMARDs: biologics (anti-TNF such as adalimumab, tocilizumab, rituximab, abatacept) or JAK inhibitors; screen for TB and hepatitis first.",
        "- Monitoring for methotrexate: blood count and liver tests regularly (risk of marrow suppression, hepatotoxicity, pneumonitis). Avoid in pregnancy and stop 3 months before conception.",
        "- NSAIDs for symptoms with gastroprotection; physiotherapy, occupational therapy, cardiovascular risk management, vaccination.",
      ],
    },
  ],

  "systemic-lupus-erythematosus": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A chronic multisystem autoimmune disease with antibodies against nuclear antigens, immune complex deposition and a relapsing-remitting course."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["About nine times more common in women, usually starting between 15 and 45 years; more common and more severe in people of Asian and African descent."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Impaired clearance of apoptotic cells exposes nuclear antigens; autoantibodies form immune complexes that deposit in the kidneys, skin, joints and vessels and activate complement (so C3 and C4 fall in active disease). Triggers include UV light, infection, oestrogens and drugs (hydralazine, procainamide, isoniazid)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- General: fatigue, fever, weight loss, lymphadenopathy.",
        "- Skin: malar (butterfly) rash sparing the nasolabial folds, photosensitivity, discoid lesions, oral ulcers, non-scarring alopecia, Raynaud's.",
        "- Joints: non-erosive arthritis (Jaccoud's deformity).",
        "- Serositis: pleurisy, pericarditis.",
        "- Kidney: lupus nephritis (proteinuria, active sediment, hypertension).",
        "- Blood: haemolytic anaemia, leucopenia, lymphopenia, thrombocytopenia.",
        "- Neuropsychiatric: seizures, psychosis, cognitive problems.",
        "- Antiphospholipid syndrome: clots and pregnancy loss.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- ANA (positive in over 95%, a good screening test but not specific).",
        "- Anti-dsDNA (specific; levels track disease and nephritis) and anti-Sm (very specific).",
        "- Complement C3 and C4 (low in flares), ESR raised with a normal CRP (a high CRP suggests infection or serositis).",
        "- Full blood count, kidney function, urinalysis and urine protein-creatinine ratio at every visit; kidney biopsy for nephritis.",
        "- Antiphospholipid antibodies; anti-Ro and anti-La (neonatal lupus, congenital heart block).",
        "- Classified using the 2019 EULAR/ACR criteria (positive ANA entry criterion plus weighted features).",
      ],
    },
    {
      id: "management",
      heading: "Management (EULAR 2023)",
      body: [
        "- Hydroxychloroquine for everyone unless contraindicated (reduces flares and improves survival); yearly eye screening after 5 years.",
        "- Sun protection, stop smoking, vaccination, cardiovascular risk control.",
        "- Steroids at the lowest dose for the shortest time (aim for 5 mg prednisolone or less).",
        "- Immunosuppressants for organ involvement or to spare steroids: azathioprine, methotrexate, mycophenolate.",
        "- Lupus nephritis: mycophenolate or low-dose IV cyclophosphamide induction, with belimumab or a calcineurin inhibitor as add-on; ACE inhibitor for proteinuria.",
        "- Biologics for refractory disease: belimumab, anifrolumab, rituximab.",
        "- Pregnancy: plan in remission; continue hydroxychloroquine; aspirin (and heparin if antiphospholipid syndrome).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- End-stage kidney disease, premature atherosclerosis, infection (disease and treatment), osteoporosis and avascular necrosis (steroids), pregnancy loss, lymphoma."],
    },
  ],

  "septic-arthritis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bacterial infection of a joint, an orthopaedic emergency because cartilage is destroyed within days. Any hot, swollen, painful joint is septic until proven otherwise."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: [
        "- Staphylococcus aureus (most common, including MRSA), streptococci, Neisseria gonorrhoeae (young sexually active adults), gram-negatives (elderly, IV drug users), Salmonella (sickle cell), Kingella kingae (young children).",
        "- Risk factors: existing joint disease (RA), prosthetic joint, diabetes, immunosuppression, age over 80, recent joint surgery or injection, skin infection, IV drug use.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Usually a single large joint (knee in over half, then hip); acute pain, swelling, warmth, and refusal to move it, even passively.", "- Fever (absent in a third). Children may limp or refuse to bear weight.", "- Gonococcal: migratory arthralgia, tenosynovitis, pustular skin lesions."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Joint aspiration before antibiotics (unless this causes delay in sepsis): Gram stain, culture, white cell count, crystal microscopy (crystals do not exclude infection).",
        "- Blood cultures, full blood count, CRP, ESR, urate.",
        "- X-ray as a baseline; ultrasound to guide aspiration of the hip.",
        "- Children: Kocher criteria (non-weight-bearing, fever over 38.5 °C, ESR over 40, WCC over 12) help separate septic arthritis from transient synovitis.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Gout and pseudogout, reactive arthritis, haemarthrosis, trauma, cellulitis or bursitis, flare of inflammatory arthritis, transient synovitis and Perthes disease in children."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Empirical IV antibiotics after aspiration and cultures, guided by local policy: flucloxacillin (clindamycin if penicillin allergic); vancomycin if MRSA risk; ceftriaxone for gonococcal or gram-negative risk.",
        "- Total treatment usually 4 to 6 weeks, switching to oral after about 2 weeks if improving.",
        "- Washout: repeated needle aspiration or arthroscopic or open washout (urgent orthopaedic referral, especially for the hip and prosthetic joints).",
        "- Analgesia, early physiotherapy once infection is controlled.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Cartilage destruction, secondary osteoarthritis, osteomyelitis, avascular necrosis of the femoral head, growth disturbance in children, sepsis and death (mortality up to 10%)."],
    },
  ],

  gout: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Inflammatory arthritis caused by deposition of monosodium urate crystals when serum urate stays above its saturation point (about 0.36 to 0.40 mmol/L, or 6 to 6.8 mg/dL)."],
    },
    {
      id: "aetiology",
      heading: "Causes of hyperuricaemia",
      body: [
        "- Under-excretion (about 90%): CKD, diuretics (thiazides, loop), low-dose aspirin, ciclosporin, alcohol, dehydration, lead.",
        "- Over-production: purine-rich diet (red meat, organ meat, seafood), fructose drinks, alcohol (especially beer), tumour lysis, myeloproliferative disorders, psoriasis.",
        "- Associations: metabolic syndrome, hypertension, cardiovascular disease.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Acute flare: sudden severe pain, redness and swelling, often overnight, peaking within 24 hours; first MTP joint (podagra) in over half; also ankle, knee, wrist, fingers.",
        "- Usually settles within 1 to 2 weeks even untreated.",
        "- Chronic tophaceous gout: tophi on ears, fingers, elbows and Achilles tendon; chronic arthritis; urate kidney stones.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Joint aspirate: needle-shaped, negatively birefringent crystals under polarised light (pseudogout: rhomboid, weakly positive). Always culture to exclude infection.",
        "- Serum urate: can be normal during a flare; recheck 2 weeks after it settles.",
        "- Kidney function, glucose, lipids, blood pressure.",
        "- X-ray in chronic gout: punched-out erosions with overhanging edges; dual-energy CT where available.",
      ],
    },
    {
      id: "management",
      heading: "Management (BSR 2017, EULAR 2016)",
      body: [
        "Acute flare (start early):",
        "- NSAID (naproxen) with a PPI, or colchicine 500 micrograms two to four times daily (lower doses in CKD; diarrhoea limits dose), or a short course of prednisolone or a joint injection.",
        "- Rest, ice, elevation. Do not stop urate-lowering therapy during a flare.",
        "Long term:",
        "- Offer urate-lowering therapy to everyone with gout, especially if recurrent flares, tophi, CKD, diuretic use, or stones.",
        "- Allopurinol, starting at 100 mg daily (lower in CKD), increased every few weeks to reach urate under 0.36 mmol/L (under 0.30 with tophi). Test for HLA-B*58:01 in high-risk Asian groups (severe skin reactions).",
        "- Febuxostat if allopurinol fails or is not tolerated.",
        "- Cover with colchicine or an NSAID for the first 3 to 6 months to prevent flares.",
        "- Lifestyle: weight loss, less alcohol and sugary drinks, review diuretics (losartan helps lower urate).",
      ],
    },
  ],

  "drug-eruptions-sjs-and-ten": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Adverse drug reactions in the skin range from common mild morbilliform (measles-like) rashes to life-threatening severe cutaneous adverse reactions (SCARs).",
        "Stevens-Johnson syndrome (SJS) and toxic epidermal necrolysis (TEN) are one disease spectrum of epidermal death: under 10% body surface area detached is SJS, 10 to 30% is overlap, over 30% is TEN.",
        "DRESS (drug reaction with eosinophilia and systemic symptoms) is another SCAR, with fever, rash, eosinophilia and organ involvement 2 to 8 weeks after starting a drug.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- High-risk drugs: allopurinol, carbamazepine, phenytoin, lamotrigine, phenobarbital, sulfonamides (co-trimoxazole), nevirapine, NSAIDs (oxicams).",
        "- Onset usually 4 to 28 days after starting the drug.",
        "- HLA-B*15:02 (carbamazepine) and HLA-B*58:01 (allopurinol) increase risk, notably in Asian populations.",
        "- Mycoplasma infection can cause SJS-like disease, especially in children.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Prodrome: fever, sore throat, burning eyes, 1 to 3 days before the rash.",
        "- Painful dusky red macules and atypical target lesions on the trunk and face, becoming blisters; skin peels with gentle pressure (positive Nikolsky sign).",
        "- Mucosal erosions in two or more sites: mouth, eyes (conjunctivitis), genitals.",
        "- Systemic: fluid loss, sepsis, respiratory and GI involvement.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Skin biopsy (full-thickness epidermal necrosis).", "- Full blood count, kidney and liver tests, glucose, bicarbonate, cultures, chest X-ray.", "- SCORTEN at admission predicts mortality (age over 40, malignancy, heart rate over 120, detachment over 10%, urea over 10 mmol/L, glucose over 14 mmol/L, bicarbonate under 20)."],
    },
    {
      id: "management",
      heading: "Management (BAD 2016)",
      body: [
        "- Stop the culprit drug immediately (the single most important step; earlier withdrawal improves survival).",
        "- Manage in a burns unit or ICU for over 10% detachment.",
        "- Supportive care: warm room, careful fluids, nutrition, non-adherent dressings, analgesia, avoid unnecessary lines, treat infection (not prophylactic antibiotics).",
        "- Daily eye review by an ophthalmologist; mouth care; urogenital care.",
        "- Specific therapies (ciclosporin, IV immunoglobulin, steroids, etanercept) have mixed evidence; follow the unit's protocol.",
        "- Record the drug as an allergy, give the patient written information, and report the reaction (pharmacovigilance).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Sepsis, fluid and electrolyte imbalance, scarring of eyes (blindness), mouth and genitals, nail and pigment changes. Mortality about 10% in SJS and 30% or more in TEN."],
    },
  ],

  eczema: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Atopic eczema (atopic dermatitis) is a chronic, relapsing, itchy inflammatory skin disease, usually starting in childhood and often linked to asthma, hay fever and food allergy."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["A defective skin barrier (for example filaggrin gene mutations) lets water out and irritants and allergens in, driving type 2 (Th2) inflammation, itch and scratching, which damages the barrier further (itch-scratch cycle). Staphylococcus aureus colonisation worsens flares."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Itch is essential.",
        "- Infants: cheeks, scalp and extensor surfaces. Older children and adults: flexures (elbows, knees, neck, wrists).",
        "- Dry skin, erythema, papules, excoriations, lichenification in chronic disease.",
        "- In darker skin, redness is less visible: look for grey or purple discolouration, follicular papules and post-inflammatory pigment change.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Bacterial infection (weeping, crusting, pustules).",
        "- Eczema herpeticum: herpes simplex spreading in eczematous skin, with painful punched-out erosions, fever and malaise. An emergency: start aciclovir the same day.",
        "- Sleep loss, psychological impact, growth effects of severe disease.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE CG57)",
      body: [
        "- Emollients liberally and often, including as a soap substitute, even when the skin is clear.",
        "- Topical corticosteroids for flares, matched to severity and site: mild (hydrocortisone 1%) for the face and mild eczema, moderate (clobetasone) or potent (betamethasone) for the body; use until 48 hours after the flare settles. Fingertip units guide quantity.",
        "- Topical calcineurin inhibitors (tacrolimus, pimecrolimus) for the face or when steroids are unsuitable.",
        "- Treat infection (flucloxacillin), avoid triggers (soaps, wool, heat).",
        "- Severe disease: phototherapy, systemic agents (ciclosporin, methotrexate, azathioprine), dupilumab or JAK inhibitors.",
        "- Education: show families how and how much to apply.",
      ],
    },
  ],

  psoriasis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A chronic immune-mediated inflammatory skin disease with well-demarcated red scaly plaques. It is a systemic condition associated with arthritis, cardiovascular disease and metabolic syndrome."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Genetic susceptibility (HLA-Cw6) with triggers leads to dendritic cell and Th17 activation (IL-23, IL-17, TNF-α). Keratinocytes proliferate rapidly (turnover in days instead of weeks), causing thickened, scaly plaques. Triggers: streptococcal throat infection (guttate), stress, trauma (Koebner phenomenon), drugs (lithium, beta-blockers, antimalarials, steroid withdrawal), alcohol, smoking."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Chronic plaque: sharply demarcated red plaques with silvery scale on extensor surfaces (elbows, knees), scalp, lower back and behind the ears.",
        "- Guttate: many small drop-like plaques after a sore throat, usually in the young.",
        "- Flexural (inverse): smooth red plaques without scale in skin folds.",
        "- Pustular and erythrodermic: severe, can be life-threatening.",
        "- Nails: pitting, onycholysis, subungual hyperkeratosis, oil drop discolouration.",
        "- Psoriatic arthritis in up to 30%: dactylitis, enthesitis, DIP joint involvement, arthritis mutilans.",
      ],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: ["- Diagnosis is clinical; biopsy only if unclear.", "- Severity: PASI and body surface area, plus impact on quality of life (DLQI).", "- Screen for psoriatic arthritis (PEST questionnaire), cardiovascular risk, depression, and alcohol use."],
    },
    {
      id: "management",
      heading: "Management (NICE CG153)",
      body: [
        "- Emollients for all.",
        "- Trunk and limbs: a potent corticosteroid once daily plus a vitamin D analogue (calcipotriol) once daily, or a combined product, for up to 4 weeks.",
        "- Scalp: potent steroid shampoo or solution, coal tar, salicylic acid to lift scale.",
        "- Face and flexures: mild or moderate steroid for short periods, or calcineurin inhibitors.",
        "- Phototherapy (narrowband UVB) for extensive disease.",
        "- Systemic: methotrexate (first choice), ciclosporin, acitretin; then biologics (anti-TNF, anti-IL-17, anti-IL-23) for severe disease.",
        "- Avoid systemic steroids: withdrawal can cause pustular or erythrodermic flares.",
      ],
    },
  ],

  "acute-breathlessness": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Acute breathlessness is a common emergency presentation. Assess with ABCDE, treat life threats as you find them, then use the history, examination and simple tests to find the cause."],
    },
    {
      id: "differentials",
      heading: "Causes",
      body: [
        "- Airways: acute asthma, COPD exacerbation, anaphylaxis, upper airway obstruction (foreign body, angioedema).",
        "- Lung: pneumonia, pneumothorax, pleural effusion, ARDS, interstitial lung disease flare, lung cancer.",
        "- Heart: acute pulmonary oedema (MI, arrhythmia, valve disease), tamponade.",
        "- Vascular: pulmonary embolism.",
        "- Other: metabolic acidosis (DKA, sepsis, renal failure, salicylates) causing Kussmaul breathing, severe anaemia, neuromuscular weakness (GBS, myasthenia, organophosphate poisoning), panic (a diagnosis of exclusion).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical assessment",
      body: [
        "- Danger signs: silent chest, exhaustion, cyanosis, SpO₂ under 92%, inability to speak, confusion, hypotension, stridor.",
        "- History: speed of onset (sudden: PE, pneumothorax), chest pain (pleuritic or cardiac), fever and cough, wheeze, orthopnoea and PND, leg swelling, allergen exposure, past history.",
        "- Examination: respiratory rate, work of breathing, tracheal position, chest expansion, percussion, breath sounds, crackles, wheeze, JVP, heart sounds, calf swelling.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Pulse oximetry and arterial blood gas (type 1 or type 2 respiratory failure, acidosis).",
        "- Chest X-ray, ECG, peak flow (asthma).",
        "- Bloods: full blood count, CRP, kidney function, troponin, BNP, D-dimer when PE probability is low (Wells), glucose and ketones.",
        "- Point-of-care lung ultrasound (B-lines, effusion, pneumothorax) and echocardiography.",
        "- CT pulmonary angiography for suspected PE.",
      ],
    },
    {
      id: "management",
      heading: "Initial management",
      body: [
        "- Sit the patient up; oxygen to target saturation (94 to 98%, or 88 to 92% in COPD with CO₂ retention).",
        "- Treat the cause: nebulised bronchodilators (asthma, COPD), IM adrenaline (anaphylaxis), IV furosemide and nitrates (pulmonary oedema), needle decompression (tension pneumothorax), antibiotics (pneumonia), anticoagulation (PE).",
        "- Non-invasive ventilation for hypercapnic COPD exacerbations (pH under 7.35) or CPAP for pulmonary oedema; early ICU review for failing patients.",
      ],
    },
  ],

  "chest-pain": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Acute chest pain has many causes, but the first task is to exclude the life-threatening ones: acute coronary syndrome, aortic dissection, pulmonary embolism, tension pneumothorax, cardiac tamponade and oesophageal rupture."],
    },
    {
      id: "differentials",
      heading: "Causes",
      body: [
        "- Cardiac: ACS (central crushing pain radiating to the arm or jaw, sweating), stable angina, pericarditis (sharp, better sitting forward), myocarditis, aortic stenosis.",
        "- Vascular: aortic dissection (sudden tearing pain radiating to the back, pulse or BP difference between arms), PE (pleuritic pain, breathlessness, haemoptysis).",
        "- Respiratory: pneumothorax, pneumonia, pleurisy.",
        "- GI: GORD, oesophageal spasm, Boerhaave's rupture (after vomiting), peptic ulcer, biliary colic, pancreatitis.",
        "- Musculoskeletal: costochondritis, rib fracture. Herpes zoster (before the rash). Anxiety (a diagnosis of exclusion).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical assessment",
      body: [
        "- SOCRATES history; cardiovascular risk factors; recent immobility or surgery; cocaine use.",
        "- Examination: vital signs in both arms, heart sounds and murmurs, pericardial rub, chest signs, calf swelling, abdominal tenderness, reproducible chest wall tenderness (does not rule out ACS).",
        "- Women, older people and diabetics often have atypical presentations (breathlessness, fatigue, epigastric pain).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG within 10 minutes of arrival; repeat if pain recurs.",
        "- High-sensitivity troponin at 0 and 1 to 3 hours per local pathway.",
        "- Chest X-ray, full blood count, kidney function, glucose, lipids.",
        "- CT aortogram for suspected dissection; CTPA for PE; echocardiography for tamponade and wall motion.",
        "- Risk scores: HEART score in the ED, GRACE in confirmed ACS.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat according to the cause; see Acute coronary syndrome, Pulmonary embolism and Aortic dissection.",
        "- Suspected ACS: aspirin 300 mg (unless dissection is suspected), analgesia, oxygen only if SpO₂ under 90%, nitrates; STEMI goes for primary PCI or thrombolysis.",
        "- Do not give antiplatelets or anticoagulants until dissection is reasonably excluded in a patient with tearing back pain.",
        "- Low-risk patients with negative serial troponins can be discharged with outpatient follow-up.",
      ],
    },
  ],
};

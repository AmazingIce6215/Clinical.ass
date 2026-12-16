import type { ArticleSection } from "../types";

/** Core infection and toxicology topics in full. */
export const infectToxA: Record<string, ArticleSection[]> = {
  sepsis: [
    {
      id: "definition",
      heading: "Definition (Sepsis-3)",
      body: [
        "Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is an acute rise in SOFA score of 2 or more.",
        "Septic shock: sepsis needing vasopressors to keep mean arterial pressure at 65 mmHg or more, with lactate over 2 mmol/L despite adequate fluid. Hospital mortality is over 40%.",
        "qSOFA (one point each: respiratory rate 22 or more, altered mentation, systolic BP 100 or less) flags risk but should not be used alone to screen; NEWS2 is preferred on wards.",
      ],
    },
    {
      id: "aetiology",
      heading: "Common sources",
      body: [
        "- Lung (pneumonia), urinary tract, abdomen (cholangitis, perforation), skin and soft tissue, lines and devices, meninges.",
        "- In Sri Lanka also consider leptospirosis, melioidosis (diabetics, rice farmers), dengue with secondary infection, rickettsial infection and typhoid.",
        "- Higher risk: extremes of age, diabetes, cirrhosis, CKD, immunosuppression, recent surgery, pregnancy and the postpartum period.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Microbial products trigger widespread inflammation and coagulation. Vasodilatation and capillary leak cause distributive shock, while microvascular thrombosis and mitochondrial dysfunction cause organ failure (AKI, ARDS, encephalopathy, DIC, liver dysfunction) even when blood pressure is restored.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fever or hypothermia, tachycardia, tachypnoea, hypotension, mottled skin, prolonged capillary refill, reduced urine output, new confusion.",
        "- Features of the source: cough and crackles, dysuria and loin pain, peritonism, cellulitis, neck stiffness.",
        "- The elderly and immunosuppressed may have no fever, only confusion or falls.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Blood cultures (two sets) before antibiotics, if this does not delay them.",
        "- Lactate (venous gas), full blood count, CRP, urea and electrolytes, liver tests, clotting, glucose.",
        "- Source tests: urine, sputum, chest X-ray, ultrasound or CT abdomen, lumbar puncture when safe.",
        "- Repeat lactate within 2 to 4 hours if raised.",
      ],
    },
    {
      id: "management",
      heading: "Management (Surviving Sepsis Campaign 2021)",
      body: [
        "Within the first hour:",
        "- Oxygen to target saturation (94 to 98%, or 88 to 92% if at risk of hypercapnia).",
        "- Cultures, then IV broad-spectrum antibiotics within 1 hour for probable septic shock or high likelihood of sepsis; within 3 hours if sepsis is possible but without shock, while you assess.",
        "- IV crystalloid (balanced, such as Hartmann's) 30 mL/kg within 3 hours for hypotension or lactate 4 mmol/L or more, given in boluses with reassessment for overload.",
        "- Measure lactate and urine output (catheter).",
        "Then:",
        "- Noradrenaline if MAP stays under 65 mmHg after fluids; it can be started peripherally while a central line is arranged.",
        "- Hydrocortisone 200 mg/day if ongoing vasopressor need.",
        "- Source control (drain an abscess, relieve obstruction, remove an infected line) as soon as practical.",
        "- Narrow antibiotics daily once cultures return; consider stopping when infection is unlikely.",
        "- Escalate to critical care early: rising lactate, vasopressors, respiratory failure.",
      ],
    },
    {
      id: "complications",
      heading: "Complications and prognosis",
      body: ["- Multi-organ failure, ARDS, AKI, DIC, critical illness myopathy, long-term cognitive and functional decline. Each hour of delay to antibiotics in septic shock increases mortality."],
    },
  ],

  malaria: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Infection with Plasmodium parasites, transmitted by female Anopheles mosquitoes. Species: P. falciparum (most dangerous), P. vivax and P. ovale (dormant liver hypnozoites cause relapse), P. malariae, P. knowlesi.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "Sri Lanka was certified malaria-free by WHO in 2016, with no local transmission since 2012. Every case now is imported (returning travellers, migrant workers, pilgrims, armed forces, fishermen) and the vector is still present, so each case is notified immediately to the Anti Malaria Campaign so reintroduction can be prevented.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Life cycle and pathophysiology",
      body: [
        "Sporozoites go to the liver, multiply, and release merozoites that invade red cells. Cyclical red cell rupture causes fever. P. falciparum-infected cells stick to small vessel walls (cytoadherence and sequestration), blocking flow in the brain, kidney and placenta and causing severe malaria.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fever (any fever in a traveller from an endemic area within the past year is malaria until proven otherwise), rigors, headache, myalgia, vomiting, diarrhoea.",
        "- Splenomegaly, jaundice, anaemia.",
        "Severe malaria (WHO): impaired consciousness or seizures, prostration, acidosis, hypoglycaemia, severe anaemia, AKI, jaundice with other features, pulmonary oedema or ARDS, significant bleeding, shock, parasitaemia over 10% (or over 2% in UK practice).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Thick and thin blood films (thick to detect, thin to identify species and count parasitaemia). Repeat at 12 to 24 hour intervals: three negative sets are needed to exclude malaria.",
        "- Rapid diagnostic tests (HRP2, pLDH) as an adjunct.",
        "- Full blood count (thrombocytopenia), glucose, urea and electrolytes, liver tests, lactate, blood gas, G6PD before primaquine.",
      ],
    },
    {
      id: "management",
      heading: "Management (WHO 2024 and Sri Lanka Anti Malaria Campaign)",
      body: [
        "Uncomplicated falciparum:",
        "- An artemisinin-based combination therapy (ACT) for 3 days, such as artemether-lumefantrine taken with fatty food.",
        "- Single low-dose primaquine (0.25 mg/kg) to block transmission (no G6PD test needed at this dose).",
        "Vivax and ovale:",
        "- ACT or chloroquine where sensitive, then primaquine 0.25 to 0.5 mg/kg daily for 14 days (radical cure) after G6PD testing; avoid in pregnancy and G6PD deficiency.",
        "Severe malaria:",
        "- IV artesunate 2.4 mg/kg at 0, 12 and 24 hours, then daily, for at least 24 hours and until oral treatment is tolerated; then a full ACT course. Quinine only if artesunate is unavailable.",
        "- ICU care: glucose monitoring, careful fluids (risk of pulmonary oedema), treat seizures, dialysis for AKI, transfusion for severe anaemia.",
        "- Watch for delayed haemolysis 1 to 3 weeks after artesunate.",
        "In Sri Lanka, contact the Anti Malaria Campaign: they supply drugs, confirm the film and investigate the case.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["- Travellers: chemoprophylaxis (atovaquone-proguanil, doxycycline or mefloquine), bite avoidance, nets.", "- Population: case detection, vector control and surveillance to prevent re-establishment."],
    },
  ],

  "typhoid-fever": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Systemic infection with Salmonella enterica serovar Typhi (typhoid) or Paratyphi A, B or C (paratyphoid), together called enteric fever. Spread by the faecal-oral route through contaminated water or food; humans are the only reservoir."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Bacteria cross the small bowel mucosa, multiply inside macrophages in Peyer's patches, lymph nodes, liver and spleen, then spill into the blood. Hyperplasia and necrosis of Peyer's patches can cause bleeding and perforation, usually in the third week. Carriage in the gallbladder sustains spread."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Week 1: step-ladder rising fever, headache, malaise, dry cough, constipation (or diarrhoea in children), relative bradycardia.",
        "- Week 2: rose spots on the trunk, coated tongue, abdominal distension and tenderness, hepatosplenomegaly, delirium ('typhoid state').",
        "- Week 3: complications.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Blood culture: positive in up to 60 to 80% in the first week; bone marrow culture is the most sensitive.",
        "- Stool and urine culture later in illness.",
        "- Full blood count: leucopenia, mild anaemia, thrombocytopenia; raised transaminases.",
        "- The Widal test is unreliable (false positives and negatives); do not rely on a single titre.",
      ],
    },
    {
      id: "management",
      heading: "Management (WHO and local practice)",
      body: [
        "- Uncomplicated: azithromycin 500 mg to 1 g daily (20 mg/kg in children) for 7 days, or cefixime. Ciprofloxacin only where the isolate is known to be susceptible (widespread fluoroquinolone resistance in South Asia).",
        "- Severe or unable to take oral: IV ceftriaxone 2 g daily (50 to 80 mg/kg in children) for 10 to 14 days, guided by sensitivities; meropenem for extensively drug-resistant strains.",
        "- Dexamethasone for severe typhoid with delirium or shock.",
        "- Fever may take 4 to 6 days to settle on treatment.",
        "- Surgery for perforation. Notify the case.",
        "- Chronic carriers: prolonged ciprofloxacin or azithromycin, cholecystectomy if gallstones.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Intestinal bleeding and perforation, myocarditis, hepatitis, encephalopathy, osteomyelitis (especially in sickle cell disease), relapse, chronic carriage."],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Safe water, sanitation, food hygiene, hand washing, and typhoid conjugate vaccine for travellers and outbreak settings."],
    },
  ],

  "rickettsial-infections": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Acute febrile illnesses from intracellular bacteria spread by arthropods. In Sri Lanka the main ones are scrub typhus (Orientia tsutsugamushi, spread by mite larvae) and spotted fever group rickettsioses (spread by ticks); murine typhus (fleas) is less common.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["The organisms infect vascular endothelium, causing vasculitis and leak in skin, lungs, brain, kidneys and heart. This explains the rash, pneumonitis, meningoencephalitis and multi-organ failure in severe cases."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fever, severe headache, myalgia, lymphadenopathy, conjunctival injection, dry cough.",
        "- Scrub typhus: an eschar (painless black crusted ulcer) at the bite, often hidden in the axilla, groin, waist or under the breasts; look carefully.",
        "- Spotted fever: maculopapular rash starting on the limbs and spreading centrally, including palms and soles.",
        "- Severe: pneumonitis or ARDS, meningoencephalitis, myocarditis, AKI, hepatitis, shock.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Diagnosis is clinical first; do not wait for tests.",
        "- Mild thrombocytopenia, raised transaminases, raised CRP.",
        "- Serology: IgM ELISA or immunofluorescence (IFA) with a rising titre on paired sera; the Weil-Felix test is cheap but insensitive. PCR of blood or eschar where available.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Dengue, leptospirosis, typhoid, malaria (imported), viral fevers, meningitis."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Doxycycline 100 mg twice daily for 7 days (or until 3 days after the fever settles); also safe in children for short courses (2.2 mg/kg twice daily).",
        "- Azithromycin in pregnancy; chloramphenicol as an alternative.",
        "- Defervescence within 48 hours supports the diagnosis.",
        "- Severe cases: IV doxycycline or a combination with azithromycin; supportive ICU care.",
        "- Start empirical doxycycline when an acute fever in Sri Lanka has no clear focus and dengue is unlikely, especially with an eschar, rash or lymphadenopathy; many units combine it with penicillin when leptospirosis is also possible.",
      ],
    },
  ],

  "hiv-infection": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection with human immunodeficiency virus (mostly HIV-1), a retrovirus that destroys CD4 T cells. Untreated, it progresses to AIDS: a CD4 count under 200 cells/µL or an AIDS-defining illness."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Sri Lanka has a low-level epidemic (prevalence under 0.1%), concentrated in men who have sex with men, sex workers and people who inject drugs. The National STD/AIDS Control Programme (NSACP) provides free testing and treatment, and Sri Lanka was validated for eliminating mother-to-child transmission of HIV and syphilis in 2019."],
    },
    {
      id: "aetiology",
      heading: "Transmission",
      body: ["- Sexual (most cases), mother to child (pregnancy, birth, breastfeeding), blood (shared needles, transfusion, needlestick).", "- Not transmitted by an individual with a sustained undetectable viral load through sex (undetectable = untransmittable)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Primary infection (2 to 6 weeks): fever, rash, sore throat, lymphadenopathy, a glandular-fever-like illness.",
        "- Latency: years without symptoms; persistent generalised lymphadenopathy.",
        "- Symptomatic: weight loss, oral candida, oral hairy leukoplakia, herpes zoster, recurrent infections.",
        "- AIDS: Pneumocystis pneumonia, TB (any CD4), cerebral toxoplasmosis, cryptococcal meningitis, CMV retinitis, Kaposi sarcoma, lymphoma, wasting.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Fourth-generation antigen and antibody test (window about 4 weeks), confirmed by a second assay; viral load and CD4 count at diagnosis.",
        "- Baseline: resistance test, hepatitis B and C, syphilis, TB screening, cryptococcal antigen if CD4 under 200, kidney and liver function, lipids, pregnancy test.",
        "- Offer testing to anyone with an indicator condition (TB, STI, lymphoma, unexplained weight loss) and in antenatal care.",
      ],
    },
    {
      id: "management",
      heading: "Management (WHO 2021 consolidated guidance)",
      body: [
        "- Treat everyone, whatever the CD4 count, as soon as possible (same day if ready), except delay by 4 to 6 weeks in cryptococcal meningitis and by up to 2 weeks in TB (start TB treatment first).",
        "- Preferred first line: tenofovir disoproxil, lamivudine and dolutegravir (TLD) as one daily tablet.",
        "- Check viral load at 6 months, 12 months, then yearly; aim for under 50 copies/mL.",
        "- Prophylaxis: co-trimoxazole for CD4 under 200 (or 350 in some settings) or WHO stage 3 to 4; TB preventive therapy once active TB is excluded.",
        "- Adherence support, partner notification, condoms, mental health and stigma support.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: [
        "- Antenatal testing and ART for all pregnant women; infant prophylaxis.",
        "- Pre-exposure prophylaxis (PrEP) for high-risk people.",
        "- Post-exposure prophylaxis (PEP): start within 72 hours (ideally within hours) for 28 days after a significant exposure.",
      ],
    },
  ],

  "rabies-post-exposure-prophylaxis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Rabies is an almost always fatal viral encephalitis (lyssavirus) spread by the saliva of infected mammals, mainly dogs in Sri Lanka. Post-exposure prophylaxis (PEP), given promptly, is nearly 100% effective."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Human rabies deaths in Sri Lanka have fallen to a few dozen or fewer a year through dog vaccination and free PEP, but animal bites remain one of the commonest reasons for attending hospital. Cats, mongooses and other mammals can also transmit it."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["The virus enters peripheral nerves at the bite and travels to the brain. The incubation period is usually 1 to 3 months but can be days (bites to the head, neck, hands) to over a year, so PEP is worthwhile even if presentation is delayed."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features of rabies",
      body: ["- Prodrome: pain or tingling at the healed bite site, fever.", "- Furious rabies: hydrophobia, aerophobia, agitation, hypersalivation, autonomic instability.", "- Paralytic rabies: ascending flaccid paralysis.", "- Death follows in days; there is no proven treatment once symptoms start."],
    },
    {
      id: "categories",
      heading: "Categories of exposure (WHO)",
      body: [
        "- Category I: touching or feeding animals, licks on intact skin. No PEP.",
        "- Category II: nibbling of uncovered skin, minor scratches or abrasions without bleeding. Wound care and vaccine.",
        "- Category III: single or multiple bites or scratches that break the skin, licks on broken skin or mucous membranes, contact with bats. Wound care, vaccine and rabies immunoglobulin (RIG).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Wound care, immediately and for all:",
        "- Wash and flush with soap and running water for about 15 minutes, then apply povidone-iodine.",
        "- Avoid suturing if possible; if needed, delay and infiltrate RIG first. Tetanus prophylaxis and antibiotics for high-risk wounds.",
        "Vaccine:",
        "- WHO 2018 intradermal schedule: 0.1 mL at two sites on days 0, 3 and 7 (one week, two sites). Intramuscular options: one dose on days 0, 3, 7 and 14 to 28, or the Zagreb 2-1-1 schedule. Follow the current national circular.",
        "- Previously fully vaccinated: two booster doses (days 0 and 3) and no RIG.",
        "Rabies immunoglobulin (category III, not previously vaccinated):",
        "- Equine RIG 40 IU/kg or human RIG 20 IU/kg, or monoclonal antibodies where available; infiltrate as much as possible into and around the wound on day 0 (up to day 7 after the first vaccine).",
        "Observation of the animal: if a dog or cat stays healthy for 10 days, the vaccine course can be stopped. Never delay starting PEP to wait.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Mass dog vaccination and population control, pre-exposure vaccination for veterinarians and lab workers, and community education about washing wounds and seeking care."],
    },
  ],

  "paracetamol-poisoning": [
    {
      id: "definition",
      heading: "Overview",
      body: ["Paracetamol overdose is a common self-poisoning. Liver injury may be delayed by 24 to 72 hours and early symptoms are mild, so treatment decisions rely on the dose and the timed blood level, not on how the patient looks."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Normally paracetamol is conjugated safely. In overdose the excess is oxidised by cytochrome P450 to NAPQI, a toxic metabolite neutralised by glutathione. When glutathione runs out, NAPQI destroys hepatocytes (centrilobular necrosis). N-acetylcysteine (NAC) restores glutathione.",
        "Higher risk of toxicity: chronic alcohol excess, malnutrition or low body weight, enzyme-inducing drugs; although UK guidance now uses one treatment line for all.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- 0 to 24 h: often none, or nausea and vomiting.",
        "- 24 to 72 h: right upper quadrant pain, rising ALT and INR.",
        "- 72 to 96 h: acute liver failure: jaundice, encephalopathy, hypoglycaemia, coagulopathy, renal failure, lactic acidosis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Paracetamol level at 4 hours or more after a single acute ingestion (levels before 4 hours cannot be interpreted).",
        "- ALT, INR, creatinine, glucose, venous gas (pH, lactate), full blood count, salicylate level, and in staggered overdose a level plus ALT on arrival.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Activated charcoal 50 g if a dose over 150 mg/kg was taken within the last hour.",
        "- Plot the timed level on the nomogram; give NAC if it is on or above the treatment line (100 mg/L at 4 hours).",
        "- Give NAC immediately, without waiting for a level, if: presentation is 8 to 24 hours after more than 150 mg/kg, the time of ingestion is unknown, the overdose was staggered, or there is evidence of liver injury.",
        "- NAC regimen: the standard 3-bag 21-hour regimen (150 mg/kg over 1 hour, 50 mg/kg over 4 hours, 100 mg/kg over 16 hours) or a 2-bag 20-hour or 12-hour SNAP regimen as used locally. Anaphylactoid reactions (flushing, wheeze) are common: stop, give an antihistamine, then restart at a slower rate.",
        "- At the end of NAC, recheck ALT, INR and creatinine; continue NAC if they are abnormal.",
        "- Refer to a liver unit if King's College criteria are met (for example pH under 7.3 after resuscitation, or INR over 6.5 with creatinine over 300 µmol/L and grade 3 to 4 encephalopathy).",
        "- Psychiatric assessment before discharge for every intentional overdose.",
      ],
    },
  ],

  "yellow-oleander-poisoning": [
    {
      id: "definition",
      heading: "Overview",
      body: ["Yellow oleander (Thevetia peruviana, 'kaneru') seeds contain cardiac glycosides similar to digoxin. Seed ingestion has been one of the commonest forms of deliberate self-poisoning in Sri Lanka, especially in the North and North Central provinces."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["The glycosides inhibit the Na⁺/K⁺-ATPase pump, raising intracellular calcium (more contractility) and increasing vagal tone. This causes heart block and bradycardia, while increased automaticity causes ectopics and ventricular arrhythmias. Severe poisoning causes hyperkalaemia."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Vomiting, abdominal pain, diarrhoea, dizziness.",
        "- Bradycardia, hypotension, syncope.",
        "- ECG: sinus bradycardia, PR prolongation, second or third degree AV block, sinus arrest, junctional rhythms, ectopics, ventricular tachycardia; reverse-tick ST depression.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Continuous ECG monitoring for at least 24 to 72 hours; 12-lead ECGs repeated.", "- Serum potassium (a high level predicts severity), magnesium, creatinine.", "- Digoxin assays may detect the glycosides but levels do not correlate reliably."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Resuscitate; admit to a monitored bed.",
        "- Single dose activated charcoal if presentation is early; the role of multiple doses is debated (a large Sri Lankan trial did not show a mortality benefit).",
        "- Atropine 0.5 to 1 mg IV for symptomatic bradycardia, repeated as needed.",
        "- Temporary transvenous pacing for high-grade AV block not responding to atropine (though evidence is limited).",
        "- Correct hypokalaemia and hypomagnesaemia; treat hyperkalaemia with insulin and glucose. Avoid IV calcium.",
        "- Anti-digoxin Fab fragments are effective (shown in a Sri Lankan trial) but costly and rarely available.",
        "- Psychiatric assessment and follow-up for every deliberate ingestion.",
      ],
    },
  ],
};

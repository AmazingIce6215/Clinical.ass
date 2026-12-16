import type { ArticleSection } from "../types";

/** Core community medicine and forensic medicine topics in full. */
export const communityForensicA: Record<string, ArticleSection[]> = {
  "screening-and-diagnostic-tests": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Screening is the systematic testing of apparently healthy people to identify those at higher risk of a condition, so they can be offered further tests or early treatment. A screening test is not diagnostic: positives need confirmation."],
    },
    {
      id: "criteria",
      heading: "Wilson and Jungner criteria (WHO 1968, simplified)",
      body: [
        "- The condition is an important health problem with a recognisable latent or early stage.",
        "- Its natural history is understood.",
        "- There is an accepted, effective treatment and facilities to diagnose and treat.",
        "- There is a suitable, acceptable test.",
        "- There is an agreed policy on whom to treat.",
        "- The cost is balanced against overall health spending, and case finding is continuous.",
        "Sri Lankan examples: newborn screening for congenital hypothyroidism, antenatal screening (syphilis, HIV, hepatitis B, anaemia, gestational diabetes), Well Woman Clinics (cervical and breast cancer, diabetes, hypertension), Healthy Lifestyle Centres for NCDs, thalassaemia carrier screening.",
      ],
    },
    {
      id: "test-performance",
      heading: "Test performance (2 × 2 table)",
      body: [
        "With true positives (a), false positives (b), false negatives (c) and true negatives (d):",
        "- Sensitivity = a / (a + c): the proportion of people with the disease who test positive. A highly sensitive test, when negative, rules out (SnNout).",
        "- Specificity = d / (b + d): the proportion without the disease who test negative. A highly specific test, when positive, rules in (SpPin).",
        "- Positive predictive value = a / (a + b); negative predictive value = d / (c + d). Predictive values depend on prevalence: PPV falls when the disease is rare.",
        "- Likelihood ratio positive = sensitivity / (1 − specificity).",
      ],
    },
    {
      id: "biases",
      heading: "Biases in evaluating screening",
      body: [
        "- Lead-time bias: earlier diagnosis appears to prolong survival without changing the time of death.",
        "- Length-time bias: screening preferentially detects slow-growing disease with a better prognosis.",
        "- Overdiagnosis: detecting disease that would never have caused harm.",
        "- Selection (healthy volunteer) bias.",
        "The best evidence comes from randomised trials with mortality as the outcome.",
      ],
    },
    {
      id: "ethics",
      heading: "Ethics",
      body: ["Screening invites healthy people, so the programme must do more good than harm, with informed choice, clear information about false positives and negatives, and a pathway for follow-up."],
    },
  ],

  "epidemiological-measures-study-designs": [
    {
      id: "measures",
      heading: "Measures of disease frequency",
      body: [
        "- Prevalence: proportion of a population with a disease at a point (point prevalence) or over a period. Prevalence ≈ incidence × average duration.",
        "- Incidence (cumulative): new cases during a period ÷ population at risk at the start.",
        "- Incidence rate (density): new cases ÷ person-time at risk.",
        "- Attack rate: cumulative incidence during an outbreak.",
        "- Case fatality rate: deaths from a disease ÷ cases of that disease.",
      ],
    },
    {
      id: "association",
      heading: "Measures of association and impact",
      body: [
        "- Relative risk (cohort): incidence in exposed ÷ incidence in unexposed.",
        "- Odds ratio (case-control): odds of exposure in cases ÷ odds in controls; approximates RR when the disease is rare.",
        "- Attributable risk (risk difference): incidence in exposed − incidence in unexposed.",
        "- Number needed to treat = 1 ÷ absolute risk reduction.",
        "- Population attributable fraction: the proportion of cases in the population due to the exposure.",
      ],
    },
    {
      id: "study-designs",
      heading: "Study designs",
      body: [
        "Descriptive: case reports and series, ecological studies, cross-sectional surveys (prevalence; cannot show temporality).",
        "Analytical observational:",
        "- Case-control: start with cases and controls and look back at exposures. Quick, good for rare diseases; prone to recall and selection bias.",
        "- Cohort: follow exposed and unexposed groups forward (prospective) or use records (retrospective). Shows temporality and incidence; good for rare exposures; costly and loss to follow-up.",
        "Experimental:",
        "- Randomised controlled trial: the gold standard for interventions; randomisation balances known and unknown confounders; blinding and intention-to-treat analysis reduce bias.",
        "Synthesis: systematic reviews and meta-analyses.",
      ],
    },
    {
      id: "bias",
      heading: "Bias, confounding and chance",
      body: [
        "- Selection bias, information (measurement) bias, recall bias, observer bias.",
        "- Confounding: a third factor associated with both exposure and outcome (not on the causal pathway). Controlled by randomisation, restriction, matching, stratification, multivariable analysis.",
        "- Chance: assessed with p-values and confidence intervals.",
      ],
    },
    {
      id: "causation",
      heading: "Bradford Hill criteria for causation",
      body: ["Strength, consistency, specificity, temporality (essential), biological gradient (dose-response), plausibility, coherence, experiment, analogy."],
    },
  ],

  "immunisation-programme": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Sri Lanka's National Immunization Programme (EPI), started in 1978 and run by the Epidemiology Unit, achieves coverage above 95% and has eliminated polio and maternal and neonatal tetanus and achieved measles elimination status (2019). Vaccines are free in the public sector."],
    },
    {
      id: "delivery",
      heading: "Delivery",
      body: [
        "- Field: MOH area clinics, with the public health midwife (PHM) tracking every eligible child using the Child Health Development Record and the birth and immunisation registers.",
        "- Institutional: BCG and other birth doses in hospitals.",
        "- School immunisation by public health inspectors and school medical officers (HPV, aTd).",
        "- Supervision by the Regional Epidemiologist (RE) and MOH.",
      ],
    },
    {
      id: "cold-chain",
      heading: "Cold chain",
      body: [
        "- A system of people, equipment and procedures keeping vaccines at the right temperature from manufacturer to child: national vaccine store, regional stores, MOH offices, clinics.",
        "- Most vaccines: 2 to 8 °C. OPV can be stored frozen at central levels.",
        "- Freeze-sensitive vaccines (DTP-containing, HepB, Hib, IPV, HPV, PCV): never freeze; the shake test detects freeze damage.",
        "- Vaccine vial monitors (VVMs) show cumulative heat exposure; open multi-dose vial policy.",
        "- Temperature records twice daily; contingency plans for power failure.",
      ],
    },
    {
      id: "surveillance",
      heading: "Surveillance of vaccine-preventable diseases and AEFI",
      body: [
        "- Acute flaccid paralysis surveillance in children under 15 (polio), with two stool samples within 14 days.",
        "- Measles and rubella case-based surveillance.",
        "- Adverse events following immunisation (AEFI) reported on the AEFI form, investigated and classified for causality.",
      ],
    },
    {
      id: "indicators",
      heading: "Programme indicators",
      body: ["Coverage (for example, third-dose pentavalent), dropout rate ((first dose − third dose) ÷ first dose), timeliness, wastage, cold chain performance, and disease incidence."],
    },
  ],

  "outbreak-investigation": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An outbreak is the occurrence of cases of a disease in excess of what is normally expected in a defined community, area or season. A single case of a disease long absent (such as polio) or a new disease can count as an outbreak."],
    },
    {
      id: "steps",
      heading: "Steps of an outbreak investigation",
      body: [
        "- 1. Prepare for fieldwork (team, supplies, permissions).",
        "- 2. Confirm the existence of an outbreak (compare with baseline; consider changes in reporting or diagnosis).",
        "- 3. Verify the diagnosis (clinical findings, laboratory confirmation).",
        "- 4. Construct a working case definition (person, place, time, clinical criteria; confirmed, probable and possible) and find cases systematically.",
        "- 5. Describe by time (epidemic curve), place (spot map) and person (age, sex, occupation).",
        "- 6. Develop hypotheses.",
        "- 7. Evaluate hypotheses analytically (cohort or case-control study; attack rates; food-specific attack rates).",
        "- 8. Refine hypotheses and carry out further studies (environmental sampling).",
        "- 9. Implement control and prevention measures (as early as possible, not only at the end).",
        "- 10. Communicate findings (report, feedback to the community and authorities).",
      ],
    },
    {
      id: "epidemic-curve",
      heading: "Reading the epidemic curve",
      body: [
        "- Point source: a sharp rise and fall within one incubation period (for example, food poisoning at a wedding).",
        "- Continuous common source: cases continue over a longer period (contaminated well).",
        "- Propagated (person to person): progressively taller peaks one incubation period apart (measles, influenza).",
        "The incubation period can estimate the likely exposure time.",
      ],
    },
    {
      id: "control",
      heading: "Control measures",
      body: ["- Control the source (remove contaminated food, chlorinate water, vector control).", "- Interrupt transmission (hand hygiene, isolation, sanitation, vaccination, prophylaxis of contacts).", "- Protect susceptible people (immunisation, health education).", "- Keep surveillance going to confirm the outbreak is over (usually two incubation periods without new cases)."],
    },
    {
      id: "sri-lanka",
      heading: "In Sri Lanka",
      body: ["The MOH leads local investigations with public health inspectors (PHIs), supported by the Regional Epidemiologist and the Epidemiology Unit. Common examples include dengue, leptospirosis, food poisoning, hepatitis A and diarrhoeal disease clusters."],
    },
  ],

  "health-indicators": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Health indicators are measurable variables that reflect the health of a population and the performance of the health system. They should be valid, reliable, sensitive, specific, feasible and relevant. Check current values in the Annual Health Bulletin and the Registrar General's vital statistics."],
    },
    {
      id: "mortality",
      heading: "Mortality indicators",
      body: [
        "- Crude death rate: deaths per 1,000 mid-year population.",
        "- Infant mortality rate (IMR): deaths under 1 year per 1,000 live births. Sri Lanka's IMR is low for its income level (single digits per 1,000).",
        "- Neonatal mortality rate: deaths in the first 28 days per 1,000 live births (most infant deaths).",
        "- Perinatal mortality rate: stillbirths (from 28 weeks) plus early neonatal deaths (first 7 days) per 1,000 total births.",
        "- Under-5 mortality rate per 1,000 live births.",
        "- Maternal mortality ratio: maternal deaths per 100,000 live births (Sri Lanka about 30, far below the regional average).",
        "- Age-specific and cause-specific death rates; proportional mortality.",
      ],
    },
    {
      id: "fertility",
      heading: "Fertility and demographic indicators",
      body: ["- Crude birth rate, general fertility rate, total fertility rate (average children per woman; Sri Lanka near or below replacement level of 2.1), net reproduction rate.", "- Dependency ratio, life expectancy at birth (Sri Lanka in the mid-70s), population ageing."],
    },
    {
      id: "morbidity",
      heading: "Morbidity and composite indicators",
      body: [
        "- Incidence and prevalence of notifiable and non-communicable diseases.",
        "- Disability-adjusted life years (DALYs) = years of life lost + years lived with disability.",
        "- Quality-adjusted life years (QALYs), healthy life expectancy.",
        "- Human Development Index.",
      ],
    },
    {
      id: "health-system",
      heading: "Health system indicators",
      body: ["Doctor and nurse-to-population ratios, antenatal care coverage, skilled birth attendance (over 99% in Sri Lanka), immunisation coverage, contraceptive prevalence, out-of-pocket spending, bed occupancy."],
    },
  ],

  "maternal-and-child-health-services": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Sri Lanka's maternal and child health (MCH) services, coordinated by the Family Health Bureau, combine a field service (MOH areas) with a free hospital network. They explain the country's low maternal and infant mortality despite modest health spending."],
    },
    {
      id: "structure",
      heading: "Structure",
      body: [
        "- National: Family Health Bureau (policy, training, monitoring).",
        "- District: Regional Director of Health Services, Medical Officer of Maternal and Child Health (MOMCH).",
        "- MOH area: Medical Officer of Health, public health nursing sister, supervising PHM, public health midwives (each covering a defined area and population), public health inspectors.",
        "- Hospitals: from primary medical care units to specialised maternity and children's hospitals.",
      ],
    },
    {
      id: "services",
      heading: "Services",
      body: [
        "- Pre-conception care: newly married couples programme, folic acid, screening.",
        "- Antenatal care: early registration (before 8 to 12 weeks), PHM home visits, MOH and hospital clinics, risk identification and referral, supplements (iron, folic acid, calcium, vitamin C), tetanus-diphtheria vaccination, health education.",
        "- Intranatal care: institutional births by skilled attendants (over 99%).",
        "- Postnatal care: PHM home visits in the first 10 days and at 42 days, postnatal clinic.",
        "- Child health: growth monitoring with the CHDR, immunisation, infant and young child feeding, developmental screening, school health programme.",
        "- Family planning, adolescent health, Well Woman Clinics, gender-based violence services.",
      ],
    },
    {
      id: "surveillance",
      heading: "Surveillance and review",
      body: ["Maternal deaths are notified and reviewed at district and national level; perinatal and infant death surveillance; regular returns (H509 and others) track coverage and outcomes."],
    },
    {
      id: "challenges",
      heading: "Current challenges",
      body: ["Maternal deaths from indirect causes (heart disease, sepsis), postpartum haemorrhage and hypertensive disorders; undernutrition (stunting, wasting, anaemia) alongside rising childhood obesity; adolescent pregnancy; estate sector inequities; staff shortages."],
    },
  ],

  "communicable-disease-control-and-notification": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Notification is the legal reporting of specified communicable diseases so that public health action can be taken. In Sri Lanka, the Quarantine and Prevention of Diseases Ordinance requires notification of listed diseases."],
    },
    {
      id: "process",
      heading: "The notification process",
      body: [
        "- The clinician completes the notification form (H544) on clinical suspicion, without waiting for confirmation, and sends it to the MOH of the patient's area. Inward hospital cases are also entered in the ward notification register.",
        "- The MOH registers the case and the PHI carries out a field investigation (H411), identifies contacts, and takes control measures.",
        "- Weekly returns flow to the Epidemiology Unit, which publishes the Weekly Epidemiological Report and Quarterly Epidemiological Bulletin.",
        "- Group A diseases (notify immediately, also to the Epidemiology Unit): diseases under international health regulations such as cholera, plague and yellow fever. Group B includes dengue, leptospirosis, typhoid, food poisoning, viral hepatitis, measles, tetanus, encephalitis, and others; check the current list.",
        "- Separate surveillance programmes for TB (NPTCCD), malaria (Anti Malaria Campaign), leprosy, filariasis, HIV and STIs (NSACP), AFP.",
      ],
    },
    {
      id: "control",
      heading: "Principles of control",
      body: [
        "Break the chain of infection at each link:",
        "- Agent and reservoir: early diagnosis and treatment, animal control (rabies), vector control (dengue, malaria).",
        "- Mode of transmission: water, sanitation and hygiene, food safety, vector control, condoms, infection prevention in hospitals.",
        "- Susceptible host: immunisation, chemoprophylaxis, nutrition, health education.",
        "- Isolation of cases, quarantine of contacts where needed.",
      ],
    },
    {
      id: "ihr",
      heading: "International Health Regulations (2005)",
      body: ["Countries must detect, assess and report to WHO any event that may be a public health emergency of international concern, and maintain core capacities at points of entry (airports and ports), with port health services carrying out screening."],
    },
    {
      id: "clinician-role",
      heading: "The clinician's role",
      body: ["Recognise and notify promptly, collect appropriate samples, give advice to the patient and family on preventing spread, and report clusters of unusual illness."],
    },
  ],

  "biostatistics-basics": [
    {
      id: "data-types",
      heading: "Types of data",
      body: [
        "- Categorical: nominal (blood group, sex) or ordinal (pain scores, cancer stage).",
        "- Numerical: discrete (number of children) or continuous (height, haemoglobin).",
        "Summaries: proportions and percentages for categorical data; mean and standard deviation for normally distributed data; median and interquartile range for skewed data.",
      ],
    },
    {
      id: "distributions",
      heading: "Distributions",
      body: [
        "- Normal distribution: symmetrical; mean = median = mode; about 68% within 1 SD, 95% within 1.96 SD, 99.7% within 3 SD.",
        "- Positive skew (tail to the right): mean > median > mode (for example, income, hospital stay).",
        "- Negative skew: mean < median < mode.",
        "- Standard error of the mean = SD ÷ √n; measures the precision of the sample mean.",
      ],
    },
    {
      id: "inference",
      heading: "Hypothesis testing and confidence intervals",
      body: [
        "- Null hypothesis: no difference or no association.",
        "- p-value: the probability of results at least as extreme as those observed if the null hypothesis is true. p < 0.05 is conventionally 'statistically significant'; it does not measure effect size or clinical importance.",
        "- 95% confidence interval: the range likely to contain the true population value; if a CI for a difference excludes 0 (or for a ratio excludes 1), the result is significant at 5%.",
        "- Type I error (α): false positive, rejecting a true null hypothesis. Type II error (β): false negative. Power = 1 − β (usually 80 to 90%), increased by larger samples and larger effects.",
      ],
    },
    {
      id: "tests",
      heading: "Choosing a statistical test",
      body: [
        "- Comparing two means (normal data): t-test (independent or paired). Non-parametric: Mann-Whitney U or Wilcoxon signed-rank.",
        "- More than two means: ANOVA (Kruskal-Wallis non-parametric).",
        "- Comparing proportions: chi-squared test (Fisher's exact test for small expected counts); McNemar's for paired data.",
        "- Association between two continuous variables: Pearson correlation (Spearman for non-parametric); linear regression for prediction.",
        "- Multiple predictors: multiple linear, logistic (binary outcomes) or Cox (survival) regression.",
        "- Survival: Kaplan-Meier curves, log-rank test, hazard ratios.",
      ],
    },
    {
      id: "sampling",
      heading: "Sampling",
      body: ["- Probability sampling: simple random, systematic, stratified, cluster (used in WHO EPI coverage surveys), multistage.", "- Non-probability: convenience, purposive, quota, snowball (weaker generalisability).", "- Sample size depends on the expected effect or prevalence, desired precision, significance level and power."],
    },
  ],

  "hurt-and-medico-legal-injuries": [
    {
      id: "overview",
      heading: "Overview",
      body: ["In Sri Lanka, injuries that may lead to legal proceedings are examined by a Government Medical Officer, who records findings on the Medico-Legal Examination Form (MLEF) and issues the Medico-Legal Report (MLR) to court. The doctor's categorisation of hurt determines the charge under the Penal Code."],
    },
    {
      id: "categories",
      heading: "Categories of hurt (Penal Code)",
      body: [
        "- Non-grievous hurt: bodily pain, disease or infirmity not falling into the grievous categories.",
        "- Grievous hurt (Section 311): emasculation; permanent loss of sight of either eye; permanent loss of hearing of either ear; loss of any member or joint; destruction or permanent impairment of a member or joint; permanent disfiguration of the head or face; fracture or dislocation of a bone or tooth; any hurt that endangers life, or causes severe bodily pain or inability to follow ordinary pursuits for 20 days.",
        "- Injuries endangering life and injuries 'necessarily fatal' or 'fatal in the ordinary course of nature' are also recorded where applicable.",
        "Categorise only on clear clinical and radiological evidence; review after investigations (for example, an X-ray showing a fracture).",
      ],
    },
    {
      id: "examination",
      heading: "Examination and documentation",
      body: [
        "- Obtain informed consent for examination and for release of findings; note the police reference (or examine on request of the patient).",
        "- History in the patient's words; time, place, weapon, mechanism.",
        "- Describe each injury: type, size (measured), shape, site (with reference to fixed anatomical landmarks), colour, direction, age, and features such as foreign bodies.",
        "- Use body diagrams and photographs; collect and preserve evidence (clothing, swabs) with a chain of custody.",
        "- Give an opinion on weapon type, consistency with the history, and the category of hurt.",
      ],
    },
    {
      id: "special",
      heading: "Special situations",
      body: ["- Alcohol: examine for clinical evidence of alcohol consumption or intoxication; take blood for analysis when required.", "- Intimate partner violence and child abuse: follow safeguarding pathways (Mithuru Piyasa help desks in hospitals).", "- Road traffic crashes: document the pattern (pedestrian bumper injuries, seat belt marks) to help reconstruct events."],
    },
    {
      id: "court",
      heading: "Giving evidence",
      body: ["The doctor may be summoned to court as an expert witness. Be objective, stay within your expertise, use plain language, and base opinions on documented findings."],
    },
  ],

  "sexual-violence-examination": [
    {
      id: "overview",
      heading: "Overview",
      body: ["A survivor of sexual violence needs medical care, psychological support and, with consent, a forensic examination. Care comes first; the examination should never retraumatise. In Sri Lanka, statutory rape applies to sexual intercourse with a girl under 16, regardless of consent."],
    },
    {
      id: "consent",
      heading: "Consent and setting",
      body: [
        "- Obtain informed written consent separately for examination, sample collection, photography and release of information. The survivor may decline any part.",
        "- Children: consent from a parent or guardian (unless the suspected abuser), with the child's assent; involve child protection services.",
        "- A chaperone of the survivor's preferred gender; a private, safe room.",
      ],
    },
    {
      id: "examination",
      heading: "History and examination",
      body: [
        "- Details of the assault relevant to examination and sampling (time, acts, ejaculation, condom, injuries, actions since: bathing, changing clothes, urinating).",
        "- Gynaecological history, last menstrual period, contraception.",
        "- General examination head to toe for injuries (bruises, bites, grip marks) documented with diagrams and measurements.",
        "- Anogenital examination: describe injuries using the clock face; note that most survivors have no genital injury, and absence of injury does not mean no assault occurred.",
        "- Hymen findings must be interpreted cautiously; the 'two-finger test' has no scientific value and must not be done (WHO).",
      ],
    },
    {
      id: "evidence",
      heading: "Forensic evidence",
      body: ["- Collect within 72 hours (up to 7 days for some samples): swabs from body sites and orifices, fingernail scrapings, clothing, hair combings, blood and urine for toxicology (drug-facilitated assault).", "- Label, dry, seal and maintain the chain of custody."],
    },
    {
      id: "management",
      heading: "Medical care",
      body: [
        "- Treat injuries.",
        "- Emergency contraception (levonorgestrel or ulipristal, or a copper IUD within 5 days).",
        "- HIV post-exposure prophylaxis within 72 hours where indicated; hepatitis B vaccination; STI prophylaxis or testing (chlamydia, gonorrhoea, syphilis, trichomonas).",
        "- Tetanus prophylaxis if wounds.",
        "- Psychological first aid, referral for counselling, safety planning, and follow-up.",
      ],
    },
  ],

  "death-certification-inquest": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Every death must be registered. A doctor may issue a death certificate only when the death is natural and the cause is known. Other deaths are investigated through the inquest system under the Code of Criminal Procedure Act."],
    },
    {
      id: "certificate",
      heading: "Completing the cause of death",
      body: [
        "The international (WHO) format:",
        "- Part I (a): the disease or condition directly leading to death; (b), (c), (d): antecedent conditions, with the underlying cause on the lowest line (for example, Ia ruptured myocardial infarction, Ib coronary artery atherosclerosis, Ic type 2 diabetes).",
        "- Part II: other significant conditions contributing to death but not in the causal sequence.",
        "- Avoid modes of dying ('cardiac arrest', 'respiratory failure') without a cause; avoid abbreviations.",
        "Sri Lanka uses the Declaration of Cause of Death form issued by the doctor, after which the Registrar of Births and Deaths issues the death certificate.",
      ],
    },
    {
      id: "inquest",
      heading: "Deaths requiring an inquest",
      body: [
        "- Sudden, unexpected or unexplained deaths, deaths without a known natural cause.",
        "- Unnatural deaths: suicide, homicide, accidents (including road traffic crashes), poisoning, burns.",
        "- Deaths in police or prison custody, deaths related to medical or surgical procedures or anaesthesia where negligence is suspected.",
        "- Deaths within 24 hours of hospital admission when the cause is unclear.",
        "- Unidentified bodies.",
      ],
    },
    {
      id: "process",
      heading: "The inquest process",
      body: [
        "- Inquests are held by an Inquirer into Sudden Deaths (ISD) or a Magistrate. Deaths in custody and suspected homicides are inquired into by a Magistrate.",
        "- The inquirer may order a postmortem examination by a Judicial Medical Officer (JMO) or Government Medical Officer.",
        "- After the postmortem, the doctor gives the cause of death, and the inquirer records a verdict (natural, accident, suicide, homicide, or open).",
      ],
    },
    {
      id: "medical-role",
      heading: "The ward doctor's role",
      body: ["Recognise deaths that must be reported, inform the hospital police post or the inquirer, do not issue a certificate in reportable deaths, preserve evidence (lines, tubes, samples, clothing), and document the clinical course clearly."],
    },
  ],

  "child-maltreatment": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Child maltreatment is all forms of physical, emotional and sexual abuse, neglect and exploitation of children under 18 that harm or could harm their health, survival, development or dignity (WHO)."],
    },
    {
      id: "types",
      heading: "Types and warning signs",
      body: [
        "- Physical abuse: bruises in non-mobile infants ('those who don't cruise rarely bruise'), bruises on soft areas (cheeks, ears, buttocks), patterned injuries (hand, belt, cord), bites, cigarette or immersion burns (glove and stocking), multiple fractures of different ages, metaphyseal and posterior rib fractures, abusive head trauma (subdural haemorrhages, retinal haemorrhages, encephalopathy).",
        "- Sexual abuse: genital or anal injury, sexually transmitted infection, pregnancy, sexualised behaviour, disclosure.",
        "- Emotional abuse: fearfulness, withdrawal, low self-esteem, developmental delay.",
        "- Neglect: faltering growth, poor hygiene, untreated illness, missed immunisations, school absence.",
        "- Fabricated or induced illness by a carer.",
        "Concerning history: delay in seeking care, inconsistent or changing explanations, an explanation not matching the injury or the child's development.",
      ],
    },
    {
      id: "assessment",
      heading: "Assessment",
      body: [
        "- Full history and head-to-toe examination with documentation and body charts.",
        "- Infants and young children with suspected physical abuse: skeletal survey, CT or MRI head, ophthalmology for retinal haemorrhages; full blood count and clotting to exclude bleeding disorders; bone health tests.",
        "- Differentials: Mongolian blue spots, osteogenesis imperfecta, bleeding disorders, accidental injury consistent with development.",
      ],
    },
    {
      id: "management",
      heading: "Management and reporting",
      body: [
        "- The child's welfare is paramount; admit to a safe place if needed.",
        "- Inform senior colleagues; refer to the hospital child protection services, the Judicial Medical Officer for medico-legal examination, and the police (Women and Children's Bureau) as required.",
        "- In Sri Lanka, the National Child Protection Authority (hotline 1929) receives reports; the Mithuru Piyasa units in hospitals support survivors.",
        "- Document carefully; maintain confidentiality while sharing information needed to protect the child.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Home visiting and parenting support by PHMs, early identification of families under stress (alcohol, mental illness, violence), school programmes on body safety, and community awareness."],
    },
  ],

  "consent-confidentiality": [
    {
      id: "consent",
      heading: "Consent",
      body: [
        "Valid consent must be:",
        "- Given by a person with capacity.",
        "- Informed: the nature and purpose of the procedure, material risks (what a reasonable patient would want to know, and what this patient would consider important), benefits, alternatives including no treatment.",
        "- Voluntary: free from coercion.",
        "Forms: implied (holding out an arm for blood), verbal, written (for surgery, anaesthesia, and high-risk procedures). A signed form is evidence, not consent itself. Consent can be withdrawn at any time.",
      ],
    },
    {
      id: "capacity",
      heading: "Capacity",
      body: [
        "A person has capacity if they can understand the information, retain it, use or weigh it to reach a decision, and communicate the decision. Capacity is decision-specific and time-specific; assume capacity unless shown otherwise.",
        "Without capacity: act in the person's best interests; in emergencies, give necessary treatment to save life or prevent serious harm.",
      ],
    },
    {
      id: "minors",
      heading: "Children",
      body: ["In Sri Lanka, consent for medical treatment of a person under 18 is generally given by a parent or guardian, with the child involved in decisions according to maturity. In emergencies, treat in the child's best interests. Keep in mind the age of consent to sexual activity (16) when seeing adolescents with pregnancy or STIs; follow safeguarding requirements."],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality",
      body: [
        "Information about patients must be kept confidential, including after death. Disclosure is justified when:",
        "- The patient consents.",
        "- Required by law (notifiable diseases, court orders, births and deaths, police requests under legal authority).",
        "- In the public interest to prevent serious harm to others (for example, a patient planning violence, or an unfit driver who continues to drive after being advised).",
        "- Shared with the care team on a need-to-know basis.",
        "Disclose the minimum necessary information and document the reasons.",
      ],
    },
    {
      id: "negligence",
      heading: "Medical negligence",
      body: ["Negligence requires a duty of care, a breach of that duty (care below the standard of a responsible body of practitioners, the Bolam test, with the Bolitho qualification that the practice must be logical), and harm caused by the breach. Good communication, clear documentation and informed consent protect patients and doctors. The Sri Lanka Medical Council regulates professional conduct."],
    },
  ],

  "postmortem-changes-and-time-since-death": [
    {
      id: "overview",
      heading: "Overview",
      body: ["After death, predictable changes help estimate the time since death (postmortem interval). Estimates are approximate and strongly affected by environment: Sri Lanka's heat and humidity accelerate cooling to ambient temperature, rigor and decomposition."],
    },
    {
      id: "early",
      heading: "Early changes",
      body: [
        "- Immediate: cessation of circulation and respiration, loss of reflexes, pallor, eye changes (loss of corneal reflex, clouding of the cornea, 'tache noire' if eyes open, segmentation of retinal vessels).",
        "- Algor mortis (cooling): about 1 °C per hour in temperate climates after a lag; slower or absent in hot climates. Measure rectal or deep temperature and use a nomogram (Henssge) with caution.",
        "- Livor mortis (hypostasis): purple discolouration in dependent parts, visible from about 30 minutes to 2 hours, fixed after about 6 to 12 hours. Cherry-pink in carbon monoxide and cyanide poisoning; bright pink in hypothermia. Pressure areas stay pale.",
        "- Rigor mortis: begins at 1 to 2 hours (small muscles of face and jaw first), full at about 12 hours, passes off by 24 to 36 hours (faster in the tropics). Cadaveric spasm (instant rigidity, such as grasping a weapon) is different.",
      ],
    },
    {
      id: "late",
      heading: "Late changes",
      body: [
        "- Decomposition (putrefaction): greenish discolouration of the right iliac fossa at about 12 to 24 hours in hot climates, marbling of superficial veins, bloating with gas, skin slippage, purge fluid, then skeletonisation.",
        "- Modified decomposition: adipocere (moist, airless conditions; weeks to months), mummification (hot, dry conditions).",
        "- Insect activity (forensic entomology: fly eggs and larvae) helps estimate longer intervals.",
      ],
    },
    {
      id: "other-methods",
      heading: "Other methods",
      body: ["- Vitreous humour potassium rises after death (useful from about 1 day).", "- Stomach contents (timing of last meal: limited reliability).", "- Scene evidence: newspapers, mail, last phone activity, witness accounts."],
    },
    {
      id: "pitfalls",
      heading: "Pitfalls",
      body: ["Fever, exercise, convulsions or strangulation before death raise the starting temperature; obesity, clothing and water immersion alter cooling; heat speeds rigor and decay. Give a time range, not a point estimate, and combine multiple methods."],
    },
  ],

  "mechanical-injuries-wounds": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Mechanical injuries are caused by physical force. Accurate classification and description helps determine the weapon, the mechanism, and whether the injury was accidental, self-inflicted or inflicted by another person."],
    },
    {
      id: "blunt",
      heading: "Blunt force injuries",
      body: [
        "- Abrasion: superficial loss of epidermis; shows the direction of force (heaping of skin tags at the end) and may reproduce the pattern of the object (tyre marks, ligature, fingernail marks). Ageing by colour and scab formation.",
        "- Contusion (bruise): bleeding into tissues from ruptured vessels without a break in the skin. May appear later and away from the site of impact; colour changes over days are an unreliable guide to age. Patterned bruises (tramline from a rod, fingertip bruises from gripping).",
        "- Laceration: tearing of skin from blunt force; irregular, bruised and abraded margins, tissue bridges in the depth, hair bulbs crushed. Common over bony prominences (scalp, shin), where they can look like incised wounds (look for tissue bridges).",
      ],
    },
    {
      id: "sharp",
      heading: "Sharp force injuries",
      body: [
        "- Incised wound (cut): longer than deep, clean-cut edges, no tissue bridges, bleeds freely; tailing indicates the end of the stroke.",
        "- Stab wound: deeper than long; shape relates to the blade (single or double-edged), and the depth may exceed the blade length due to tissue compression. Often fatal from internal organ injury.",
        "- Chop wound: from a heavy sharp weapon (katty, axe, sword), combining cutting and crushing, often with underlying fractures.",
        "- Defence injuries on the palms, fingers and forearms suggest assault.",
        "- Hesitation cuts (multiple shallow parallel cuts on the wrist or neck) suggest self-infliction.",
      ],
    },
    {
      id: "firearm",
      heading: "Firearm injuries",
      body: ["- Rifled weapons: entry wound with an abrasion collar; range estimated by soot and tattooing (contact, close, distant); exit wound usually larger and irregular.", "- Shotguns (common in rural Sri Lanka): pellet spread increases with range.", "- Document entry and exit, track, and recover projectiles for ballistics."],
    },
    {
      id: "documentation",
      heading: "Documentation",
      body: ["For each wound: type, location relative to anatomical landmarks, dimensions, shape, margins, direction, depth if known, foreign material, age, and the likely weapon. Use body diagrams and scaled photographs, and give an opinion on causation and category of hurt."],
    },
  ],
};

import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Trauma and orthopaedics, written in full. */
export const moreLOrthoArticles: Article[] = [
  a({
    slug: "wrist-fractures",
    title: "Wrist fractures",
    subject: "surgery",
    aliases: ["distal radius fracture", "Colles fracture", "Smith fracture", "scaphoid fracture", "Barton fracture", "FOOSH"],
    summary: "Distal radius fractures are the commonest fractures in adults, typically from a fall on an outstretched hand (FOOSH) in older women with osteoporosis or high-energy trauma in the young. Scaphoid fractures occur in young adults and are easily missed. Management depends on displacement, stability and patient factors: closed reduction and casting, or fixation.",
    nutshell: [
      "Colles: dorsally displaced and angulated distal radius ('dinner fork' deformity).",
      "Smith: volar displacement (fall on flexed wrist).",
      "Scaphoid: anatomical snuffbox, scaphoid tubercle or axial thumb compression tenderness; X-ray may be normal initially; risk of avascular necrosis of the proximal pole.",
      "Check median nerve function and circulation before and after reduction.",
      "Treat osteoporosis after a fragility fracture.",
    ],
    redFlags: ["Acute carpal tunnel syndrome (median nerve compression): urgent decompression.", "Open fracture.", "Severe pain on passive finger stretch: compartment syndrome."],
    consultantAsks: ["Describe a Colles fracture.", "How do you manage a suspected scaphoid fracture with a normal X-ray?", "What are the complications of distal radius fractures?"],
    sourceIds: ["nice-ng38", "nogg-2022"],
    sections: [
      s("anatomy", "Anatomy and mechanism", ["- The distal radius normally has about 11° volar tilt, 22° radial inclination and 11 mm radial height on X-ray.", "- FOOSH with wrist extended: Colles (dorsal displacement) or scaphoid fracture; with wrist flexed: Smith (volar).", "- Barton's fracture: intra-articular with carpal subluxation (dorsal or volar rim).", "- Scaphoid blood supply enters distally, so proximal pole fractures risk avascular necrosis and non-union."]),
      s("clinical-features", "Clinical features", ["- Pain, swelling, deformity, reduced movement after a fall.", "- Examine skin (open injury), neurovascular status (median nerve sensation over index finger pulp, thenar strength; radial pulse, capillary refill), elbow and shoulder.", "- Scaphoid: tenderness in the anatomical snuffbox or over the scaphoid tubercle, pain on axial loading of the thumb."]),
      s("investigations", "Investigations", ["- Wrist X-rays (PA and lateral); scaphoid views if suspected.", "- Suspected scaphoid fracture with normal X-ray: immobilise and arrange MRI (first line) or CT; repeat X-ray at 10 to 14 days if MRI unavailable.", "- CT for complex intra-articular fractures.", "- DEXA and bone protection for fragility fractures in those over 50."]),
      s("management", "Management", ["- Analgesia and elevation.", "- Undisplaced stable distal radius fractures: cast or splint for about 4 to 6 weeks; removable splints for buckle fractures in children.", "- Displaced: closed reduction under haematoma block, Bier's block or sedation, then cast (below-elbow backslab); check X-ray; follow-up X-rays at 1 and 2 weeks for redisplacement.", "- Operative fixation (volar locking plate, K-wires, external fixation) for unstable, intra-articular, or redisplaced fractures, especially in young active patients; older low-demand patients often do well with casting.", "- Scaphoid: undisplaced waist fractures cast for 6 to 8 weeks; displaced or proximal pole fractures fixed with a compression screw.", "- Hand therapy after immobilisation."]),
      s("complications", "Complications", ["- Early: median nerve injury and acute carpal tunnel syndrome, compartment syndrome, loss of reduction, cast-related pressure sores.", "- Late: malunion (dinner fork deformity, reduced function), complex regional pain syndrome, extensor pollicis longus tendon rupture (weeks after undisplaced fractures), post-traumatic arthritis, stiffness.", "- Scaphoid: non-union, avascular necrosis, scaphoid non-union advanced collapse (SNAC) wrist."]),
    ],
  }),

  a({
    slug: "shoulder-dislocation",
    title: "Shoulder dislocation",
    subject: "surgery",
    aliases: ["anterior shoulder dislocation", "posterior shoulder dislocation", "glenohumeral dislocation", "Bankart lesion", "Hill-Sachs lesion"],
    summary: "The shoulder is the most commonly dislocated large joint, usually anteriorly after a fall or blow with the arm abducted and externally rotated. Posterior dislocations follow seizures and electric shocks and are often missed. Check the axillary nerve, X-ray before and after reduction, reduce with analgesia, and immobilise briefly; young patients have high recurrence rates.",
    nutshell: [
      "Anterior (over 95%): arm held abducted and externally rotated, loss of shoulder contour, palpable humeral head anteriorly.",
      "Posterior: arm held internally rotated; 'light bulb' sign on AP X-ray; think seizures and electrocution.",
      "Check axillary nerve (regimental badge sensation and deltoid) before and after reduction.",
      "X-ray before reduction (exclude fracture) and after.",
      "Recurrence is high in young athletes: refer for stabilisation surgery after recurrent dislocation.",
    ],
    redFlags: ["Associated fracture-dislocation (proximal humerus).", "Vascular injury (absent radial pulse), especially in the elderly.", "Rotator cuff tear in older patients with persistent weakness."],
    consultantAsks: ["How do you assess a dislocated shoulder?", "Which nerve is most at risk?", "What lesions predispose to recurrence?"],
    sourceIds: ["nice-ng38", "atls"],
    sections: [
      s("anatomy", "Anatomy and mechanism", ["- Shallow glenoid with large humeral head; stability relies on the labrum, capsule, ligaments and rotator cuff.", "- Anterior: forced abduction, extension and external rotation (sport, falls).", "- Posterior: violent muscle contraction (seizures, electrocution) or direct blow.", "- Inferior (luxatio erecta): rare, arm held above head."]),
      s("clinical-features", "Clinical features", ["- Severe pain, patient supporting the arm, reluctance to move.", "- Anterior: squared-off shoulder, prominent acromion, palpable head anteriorly, arm slightly abducted and externally rotated.", "- Posterior: arm internally rotated and adducted, inability to externally rotate.", "- Neurovascular: axillary nerve (sensation over lateral deltoid 'regimental badge', deltoid contraction), radial pulse, other brachial plexus branches."]),
      s("investigations", "Investigations", ["- X-rays: AP and lateral (scapular Y or axillary view) before reduction to confirm direction and exclude fracture (greater tuberosity, humeral neck), and after reduction.", "- Posterior: 'light bulb' sign, loss of half-moon overlap on AP; axillary view diagnostic.", "- Hill-Sachs lesion (impaction fracture of the posterolateral humeral head) and bony Bankart lesion (anterior glenoid rim fracture).", "- MRI arthrogram or CT for recurrent instability."]),
      s("management", "Management", ["- Analgesia (IV opioids, intra-articular lidocaine) or procedural sedation with monitoring.", "- Reduction techniques for anterior dislocation: external rotation method, Cunningham technique, FARES, scapular manipulation, modified Kocher's; traction-countertraction (avoid excessive force).", "- Post-reduction: neurovascular check, X-ray, sling for comfort (1 to 3 weeks), early physiotherapy (rotator cuff and scapular stabiliser strengthening).", "- Fracture-dislocations and irreducible dislocations: reduction under general anaesthesia or open surgery.", "- Recurrent instability (especially under 25, athletes): arthroscopic Bankart repair, Latarjet procedure for glenoid bone loss.", "- Older patients: check for rotator cuff tear if weakness persists after 2 to 3 weeks."]),
      s("complications", "Complications", ["- Recurrence (up to 70 to 90% in teenagers), axillary nerve injury (usually neuropraxia that recovers), axillary artery injury, rotator cuff tear, fracture, stiffness (frozen shoulder) in older adults, missed posterior dislocation (chronic locked dislocation)."]),
    ],
  }),

  a({
    slug: "osteomyelitis",
    title: "Osteomyelitis",
    subject: "surgery",
    aliases: ["bone infection", "acute haematogenous osteomyelitis", "chronic osteomyelitis", "septic arthritis in children", "Brodie's abscess", "sequestrum"],
    summary: "Infection of bone, either by blood spread (children, most often in the metaphysis of long bones), contiguous spread (diabetic foot, pressure ulcers, surgery) or direct inoculation (open fractures). Staphylococcus aureus is the commonest cause. Acute osteomyelitis is treated with prompt antibiotics; chronic osteomyelitis with dead bone (sequestrum) needs surgical debridement.",
    nutshell: [
      "Child with fever, bone pain, refusing to bear weight or use a limb: suspect osteomyelitis or septic arthritis.",
      "Organisms: S. aureus (most); Kingella kingae in under 4s; Salmonella in sickle cell disease; Pseudomonas after puncture wounds through shoes.",
      "X-ray changes appear after 10 to 14 days; MRI is the best early test.",
      "Take blood cultures (and bone or joint aspirate) before antibiotics if possible, but do not delay treatment in a septic child.",
      "Chronic osteomyelitis: sequestrum, involucrum, sinus; needs debridement plus prolonged antibiotics.",
    ],
    redFlags: ["Septic arthritis in a child (hip): joint washout is an emergency.", "Sepsis, multifocal disease.", "Vertebral osteomyelitis with neurological deficit (epidural abscess)."],
    consultantAsks: ["How does acute osteomyelitis present in children?", "What are the X-ray features of chronic osteomyelitis?", "Which organism causes osteomyelitis in sickle cell disease?"],
    sourceIds: ["espid-bji-2017", "iwgdf-2023"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["- Children: haematogenous spread to the metaphysis of long bones (distal femur, proximal tibia), where sluggish blood flow in looping capillaries favours bacterial lodging; infection may spread to the joint where the metaphysis is intracapsular (hip, shoulder, elbow, ankle).", "- Pus raises intraosseous pressure, lifts the periosteum and causes bone death (sequestrum); new periosteal bone forms around it (involucrum).", "- Adults: vertebral osteomyelitis (haematogenous), diabetic foot and pressure ulcers (contiguous), post-traumatic or post-operative, prosthetic joint infection.", "- Tuberculous osteomyelitis and Pott's disease (spine) are important in Sri Lanka."]),
      s("clinical-features", "Clinical features", ["- Acute: fever, localised bone pain and tenderness, swelling, warmth, reluctance to move or bear weight (pseudoparalysis in infants).", "- Neonates: may be subtle, with multifocal disease.", "- Vertebral: back pain, fever, tenderness, neurological signs if abscess.", "- Chronic: discharging sinus, recurrent flare-ups, pain, deformity; risk of squamous cell carcinoma in long-standing sinus (Marjolin's ulcer).", "- Diabetic foot: probe-to-bone positive ulcer, 'sausage toe'."]),
      s("investigations", "Investigations", ["- FBC, CRP (useful for monitoring), ESR, blood cultures (positive in about half).", "- X-ray: normal early; periosteal reaction and lytic lesions after 10 to 14 days; chronic: sequestrum, involucrum, sclerosis; Brodie's abscess (well-defined lytic lesion with sclerotic rim).", "- MRI: most sensitive early (marrow oedema, abscesses, joint involvement).", "- Ultrasound for joint effusion and subperiosteal collection.", "- Bone biopsy or aspirate for culture and histology (gold standard), including TB culture.", "- Joint aspiration if septic arthritis suspected (Kocher criteria in children: non-weight bearing, fever over 38.5°C, ESR over 40, WCC over 12)."]),
      s("management", "Management", ["- Children (ESPID): IV antibiotics covering S. aureus (flucloxacillin or cefazolin; clindamycin if MRSA common; add cover for Kingella in under 4s, for example cefuroxime), switching to oral after clinical improvement and falling CRP (often within 3 to 4 days); total about 3 to 4 weeks for uncomplicated osteomyelitis.", "- Surgical drainage of subperiosteal or intraosseous abscesses; urgent joint washout for septic arthritis.", "- Adults: targeted antibiotics for at least 6 weeks; surgical debridement for chronic osteomyelitis (remove sequestrum, dead space management with antibiotic beads or spacers, bone grafting, soft tissue cover); fracture-related infection may need implant removal.", "- Diabetic foot osteomyelitis: antibiotics (6 weeks) or surgical resection of infected bone (then shorter course).", "- Vertebral: biopsy before antibiotics if stable; 6 weeks of therapy; surgery for neurological deficit or instability.", "- TB: anti-TB therapy for 9 to 12 months."]),
      s("complications", "Complications", ["- Chronic osteomyelitis, septic arthritis, growth disturbance (physeal damage, limb length discrepancy), pathological fracture, abscess, sepsis, DVT, amyloidosis in long-standing chronic infection, Marjolin's ulcer."]),
    ],
  }),

  a({
    slug: "bone-tumours",
    title: "Bone tumours",
    subject: "surgery",
    aliases: ["osteosarcoma", "Ewing sarcoma", "bone metastases", "chondrosarcoma", "giant cell tumour", "osteoid osteoma", "pathological fracture"],
    summary: "Most bone tumours in adults are metastases (breast, prostate, lung, kidney, thyroid) or myeloma. Primary malignant bone tumours are rare and affect mainly children and young adults (osteosarcoma, Ewing sarcoma) or older adults (chondrosarcoma). Persistent bone pain, especially at night, or a mass needs urgent X-ray. Benign tumours are common and often found incidentally.",
    nutshell: [
      "Night pain or rest pain in a long bone in a young person: X-ray urgently.",
      "Osteosarcoma: teenagers, metaphysis around the knee, 'sunburst' periosteal reaction and Codman's triangle.",
      "Ewing sarcoma: children, diaphysis or pelvis, 'onion skin' periosteal reaction, fever (mimics infection), t(11;22).",
      "Metastases: breast, prostate, lung, kidney, thyroid ('BLT with a Kosher Pickle'); prostate sclerotic, kidney and thyroid lytic.",
      "Refer to a sarcoma centre before biopsy; a badly placed biopsy can prevent limb salvage.",
    ],
    redFlags: ["Unexplained persistent bone pain or swelling.", "Pathological fracture.", "Spinal metastases with back pain and neurological symptoms (cord compression)."],
    consultantAsks: ["What are the X-ray features of an aggressive bone lesion?", "How do osteosarcoma and Ewing sarcoma differ?", "Which cancers metastasise to bone?"],
    sourceIds: ["esmo-sarcoma-2021", "nice-ng12", "nice-ng234"],
    sections: [
      s("classification", "Classification", ["- Benign: osteochondroma (most common; cartilage-capped bony outgrowth near metaphysis), enchondroma (hands; Ollier's disease), osteoid osteoma (young men, night pain relieved by NSAIDs, nidus under 2 cm with sclerosis), simple and aneurysmal bone cysts, non-ossifying fibroma, fibrous dysplasia.", "- Locally aggressive: giant cell tumour (epiphysis extending to subchondral bone, 20 to 40 years, 'soap bubble').", "- Primary malignant: osteosarcoma, Ewing sarcoma, chondrosarcoma (older adults, pelvis and proximal femur), chordoma (sacrum, skull base), undifferentiated pleomorphic sarcoma.", "- Haematological: myeloma (punched-out lesions), lymphoma.", "- Metastases: most common malignant bone lesion in adults."]),
      s("primary-malignant", "Osteosarcoma and Ewing sarcoma", ["- Osteosarcoma: peaks in adolescence (growth spurt), second peak in elderly with Paget's disease or after radiation; associated with retinoblastoma (RB1) and Li-Fraumeni (TP53); distal femur, proximal tibia, proximal humerus metaphysis; X-ray mixed lytic and sclerotic, sunburst spiculation, Codman's triangle; raised ALP; lung metastases.", "- Ewing sarcoma: 5 to 20 years, pelvis and diaphysis of long bones; systemic features (fever, raised ESR, anaemia) mimic osteomyelitis; X-ray permeative 'moth-eaten' destruction with onion-skin periosteal reaction, large soft tissue mass; small round blue cells, CD99, EWSR1-FLI1 translocation t(11;22); radiosensitive."]),
      s("metastases", "Bone metastases", ["- Primaries: breast, prostate, lung, kidney, thyroid; also myeloma.", "- Spine (most common), pelvis, ribs, proximal femur and humerus.", "- Features: pain (worse at night), pathological fracture, hypercalcaemia, spinal cord compression.", "- Mirels' score predicts fracture risk in long bone metastases (site, pain, lesion type, size); score 9 or more favours prophylactic fixation.", "- Management: analgesia, radiotherapy, bisphosphonates or denosumab, prophylactic or definitive fixation, systemic therapy for the primary, MSCC pathway."]),
      s("investigations", "Investigations", ["- X-ray: assess location (epiphysis, metaphysis, diaphysis), margin (narrow sclerotic = benign; wide permeative = aggressive), matrix (osteoid, chondroid), periosteal reaction, soft tissue mass.", "- MRI of the whole bone for local staging.", "- CT chest for lung metastases; bone scan or PET-CT for skeletal staging.", "- Bloods: FBC, ESR, calcium, ALP, LDH (prognostic in Ewing and osteosarcoma), serum protein electrophoresis and free light chains (myeloma), PSA.", "- Biopsy at the sarcoma centre by the treating surgeon (core needle along the planned resection tract)."]),
      s("management", "Management of primary sarcomas", ["- Multidisciplinary sarcoma team.", "- Osteosarcoma: neoadjuvant chemotherapy (MAP: methotrexate, doxorubicin, cisplatin), wide surgical resection with limb salvage (endoprosthesis, allograft) or amputation, adjuvant chemotherapy; resect isolated lung metastases; 5-year survival about 60 to 70% for localised disease.", "- Ewing sarcoma: multi-agent chemotherapy, then surgery and/or radiotherapy; 5-year survival about 70% for localised disease.", "- Chondrosarcoma: wide surgical excision (resistant to chemotherapy and radiotherapy).", "- Benign lesions: observation, curettage and bone grafting, radiofrequency ablation for osteoid osteoma, denosumab or curettage for giant cell tumour.", "- Long-term follow-up for recurrence and late effects of chemotherapy."]),
    ],
  }),

  a({
    slug: "sports-injuries-of-the-knee",
    title: "Sports injuries of the knee",
    subject: "surgery",
    aliases: ["ACL tear", "anterior cruciate ligament injury", "meniscal tear", "MCL injury", "patellar dislocation", "Ottawa knee rules", "haemarthrosis"],
    summary: "Common knee injuries include anterior cruciate ligament (ACL) rupture, meniscal tears, collateral ligament sprains and patellar dislocation. A twisting injury with a pop and rapid swelling (haemarthrosis) suggests ACL rupture. Assessment uses careful history, specific examination tests, the Ottawa knee rules for X-ray, and MRI. Treatment ranges from rehabilitation to reconstruction.",
    nutshell: [
      "Rapid swelling within hours (haemarthrosis): ACL rupture, osteochondral fracture, patellar dislocation.",
      "Swelling over 24 hours with locking or catching: meniscal tear.",
      "ACL tests: Lachman (most sensitive), anterior drawer, pivot shift.",
      "Meniscus: joint line tenderness, McMurray's and Thessaly tests.",
      "Ottawa knee rules decide who needs an X-ray.",
    ],
    redFlags: ["Locked knee (cannot fully extend): bucket-handle meniscal tear, needs early arthroscopy.", "Knee dislocation (multiligament injury): popliteal artery injury, check pulses and ABPI.", "Inability to straight-leg raise: extensor mechanism rupture (quadriceps or patellar tendon)."],
    consultantAsks: ["How do you examine for an ACL tear?", "What are the Ottawa knee rules?", "What is the unhappy triad?"],
    sourceIds: ["stiell-ottawa-knee-1996", "nice-ng38"],
    sections: [
      s("anatomy", "Anatomy", ["- ACL: prevents anterior translation and rotational instability of the tibia; PCL: prevents posterior translation.", "- Medial collateral ligament (MCL): resists valgus; lateral collateral ligament (LCL): resists varus.", "- Medial meniscus (C-shaped, attached to MCL, more commonly torn) and lateral meniscus; menisci distribute load and stabilise; outer third (red zone) is vascular and can heal.", "- 'Unhappy triad' (O'Donoghue): ACL, MCL and medial meniscus injury from valgus and rotation."]),
      s("injuries", "Common injuries", ["- ACL rupture: non-contact pivoting or landing (football, netball, rugby, cricket), 'pop', immediate swelling, unable to continue; later instability ('giving way').", "- Meniscal tear: twisting on a flexed weight-bearing knee; delayed swelling, joint line pain, locking or catching; degenerative tears in older adults.", "- MCL sprain: valgus blow; medial pain and tenderness, laxity on valgus stress at 30° flexion.", "- PCL injury: dashboard injury or fall on flexed knee; posterior sag sign.", "- Patellar dislocation: lateral, young women, twisting; medial patellofemoral ligament tear; apprehension test.", "- Extensor mechanism rupture: quadriceps tendon (older), patellar tendon (younger); palpable gap, cannot straight-leg raise."]),
      s("assessment", "Assessment", ["- History: mechanism, pop, timing of swelling, ability to bear weight, locking, giving way, previous injuries.", "- Examination: effusion, tenderness, range of motion, straight-leg raise, Lachman and anterior drawer (ACL), posterior drawer and sag (PCL), valgus and varus stress (collaterals), McMurray and Thessaly (meniscus), patellar apprehension, neurovascular status.", "- Ottawa knee rules (X-ray if any): age 55 or over, isolated patellar tenderness, fibular head tenderness, cannot flex to 90°, cannot bear weight for 4 steps immediately and in the emergency department.", "- X-ray: fractures, Segond fracture (lateral tibial avulsion, pathognomonic of ACL tear), lipohaemarthrosis (intra-articular fracture).", "- MRI: ligament, meniscal and cartilage injuries."]),
      s("management", "Management", ["- Acute: protect, rest, ice, compression, elevation (PRICE), analgesia, crutches, early physiotherapy to restore movement and quadriceps strength.", "- ACL: rehabilitation alone for lower-demand patients; ACL reconstruction (hamstring, patellar tendon or quadriceps autograft) for young athletes, recurrent instability or combined injuries; return to sport after about 9 to 12 months.", "- Meniscal tears: repair if peripheral (red zone) in young patients; partial meniscectomy for irreparable symptomatic tears; degenerative tears are managed with physiotherapy first (arthroscopy offers little benefit).", "- MCL: brace and rehabilitation (heals well); LCL and posterolateral corner injuries often need surgery.", "- Patellar dislocation: reduction by extending the knee, brace, physiotherapy; surgery for recurrence or osteochondral fragments.", "- Extensor mechanism rupture: surgical repair."]),
      s("complications", "Complications and prevention", ["- Instability, recurrent injury, early osteoarthritis (especially after meniscectomy), stiffness, graft failure.", "- Prevention: neuromuscular training programmes (for example FIFA 11+) reduce ACL injuries, especially in female athletes."]),
    ],
  }),

  a({
    slug: "developmental-dysplasia-of-the-hip",
    title: "Developmental dysplasia of the hip",
    subject: "paediatrics",
    aliases: ["DDH", "congenital dislocation of the hip", "Barlow test", "Ortolani test", "Pavlik harness"],
    summary: "Abnormal development of the hip joint ranging from a shallow acetabulum to complete dislocation. Risk factors are breech presentation, family history, female sex and first-born. Screening uses the Barlow and Ortolani tests at the newborn and 6-week checks, with ultrasound for at-risk babies. Early treatment with a Pavlik harness is very effective; late diagnosis needs surgery.",
    nutshell: [
      "Risk factors: breech (from 36 weeks), first-degree family history, female, first-born, oligohydramnios, tight swaddling with legs straight.",
      "Examine at birth and 6 weeks: Barlow (dislocatable) and Ortolani (reducible clunk).",
      "Ultrasound (Graf method) in at-risk babies by 6 weeks; X-ray after 4 to 6 months when the femoral head ossifies.",
      "Under 6 months: Pavlik harness; 6 to 18 months: closed reduction and spica; older: open reduction with osteotomies.",
      "Late signs: limited abduction, leg length discrepancy, asymmetric skin folds, waddling or Trendelenburg gait.",
    ],
    redFlags: ["Limited hip abduction in an infant.", "Late walking or limp in a toddler.", "Bilateral DDH (symmetric, harder to detect)."],
    consultantAsks: ["What are the risk factors for DDH?", "Describe the Barlow and Ortolani tests.", "How is DDH treated?"],
    sourceIds: ["aaos-ddh-2022", "nice-ng194"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["The hip develops normally only if the femoral head sits deep in the acetabulum. Ligamentous laxity (maternal relaxin), mechanical crowding (breech, oligohydramnios) and swaddling with hips extended and adducted cause instability, so the acetabulum becomes shallow and the head subluxes or dislocates. The left hip is affected more often."]),
      s("clinical-features", "Clinical features", ["- Newborn: Barlow test (adduct and push posteriorly; positive if hip dislocates), Ortolani test (abduct and lift greater trochanter; positive if dislocated hip reduces with a clunk).", "- After 3 months: limited abduction in flexion (most reliable), apparent leg shortening (Galeazzi sign: knee heights unequal), asymmetric thigh or gluteal folds.", "- Walking child: limp, Trendelenburg gait, toe walking on the short side, waddling gait and hyperlordosis if bilateral."]),
      s("investigations", "Investigations", ["- Ultrasound (Graf classification: alpha angle) up to 4 to 6 months; recommended for abnormal examination or risk factors.", "- AP pelvis X-ray after 4 to 6 months: Hilgenreiner's and Perkin's lines, Shenton's line, acetabular index, delayed ossific nucleus."]),
      s("management", "Management", ["- Mild immaturity on early ultrasound often resolves: repeat scan.", "- Under 6 months: Pavlik harness (holds hips flexed and abducted) for about 6 to 12 weeks full-time, with ultrasound monitoring; success about 90%.", "- 6 to 18 months or failed harness: closed reduction under anaesthesia with arthrogram, adductor tenotomy, hip spica cast for about 3 months.", "- Over 18 months: open reduction with femoral and/or pelvic osteotomy (Salter, Pemberton).", "- Hip-healthy swaddling (legs free to bend and abduct)."]),
      s("complications", "Complications", ["- Avascular necrosis of the femoral head (from treatment in forced abduction), femoral nerve palsy with harness, redislocation, residual dysplasia, early osteoarthritis (a leading cause of hip replacement in young adults), leg length discrepancy."]),
    ],
  }),

  a({
    slug: "slipped-upper-femoral-epiphysis",
    title: "Slipped upper femoral epiphysis",
    subject: "paediatrics",
    aliases: ["SUFE", "SCFE", "slipped capital femoral epiphysis", "hip pain in adolescents", "knee pain from hip"],
    summary: "Displacement of the femoral head (epiphysis) posteriorly and inferiorly relative to the neck through the growth plate, typically in overweight adolescents around the pubertal growth spurt. Presents with hip, thigh or knee pain and a limp. Diagnosis is by frog-leg lateral X-ray. Treat urgently with in situ screw fixation to prevent further slip and avascular necrosis.",
    nutshell: [
      "Typical: obese boy 10 to 16 years with hip or knee pain and limp.",
      "Knee pain in an adolescent: always examine the hip.",
      "Loss of internal rotation; hip externally rotates on flexion.",
      "X-ray: AP and frog-leg lateral (Klein's line does not intersect the epiphysis); bilateral in up to 20 to 40%.",
      "Non-weight-bearing and urgent surgical pinning in situ; do not try to reduce the slip.",
    ],
    redFlags: ["Unstable slip (cannot bear weight even with crutches): high avascular necrosis risk.", "Atypical patient (thin, young, or older): look for endocrine causes (hypothyroidism, growth hormone, renal osteodystrophy)."],
    consultantAsks: ["Who gets SUFE?", "What is Klein's line?", "What are the complications?"],
    sourceIds: ["nice-cks-limp", "aaos-ddh-2022"],
    sections: [
      s("pathophysiology", "Pathophysiology and risk factors", ["- Shear forces across a weakened physis during the adolescent growth spurt cause the femoral metaphysis to move anteriorly and superiorly relative to the epiphysis (described as the epiphysis slipping posteriorly).", "- Risk factors: obesity (strongest), male sex, puberty, endocrine disorders (hypothyroidism, growth hormone therapy, hypogonadism, renal osteodystrophy), radiotherapy."]),
      s("clinical-features", "Clinical features", ["- Hip, groin, thigh or knee pain (referred via obturator nerve), limp, antalgic or Trendelenburg gait.", "- Acute, chronic or acute-on-chronic presentation.", "- Stable (can bear weight) versus unstable (cannot bear weight, Loder classification).", "- Examination: leg externally rotated and short, reduced internal rotation and abduction, obligatory external rotation when the hip is flexed (Drehmann sign)."]),
      s("investigations", "Investigations", ["- AP and frog-leg lateral pelvis X-rays of both hips (lateral view is more sensitive).", "- Klein's line along the superior femoral neck should intersect the epiphysis; in SUFE it misses or barely touches it (Trethowan's sign).", "- Widened, irregular physis; reduced epiphyseal height.", "- Thyroid function and other endocrine tests in atypical patients.", "- MRI for pre-slip or equivocal X-rays."]),
      s("management", "Management", ["- Immediate non-weight-bearing on crutches or wheelchair; admit.", "- In situ fixation with a single cannulated screw across the physis (no forceful reduction).", "- Unstable or severe slips: specialist management (some centres perform careful reduction or modified Dunn procedure).", "- Consider prophylactic fixation of the other hip in high-risk patients (young age, endocrine cause).", "- Weight management and follow-up until physeal closure."]),
      s("complications", "Complications", ["- Avascular necrosis of the femoral head (up to 50% in unstable slips), chondrolysis, slip progression, contralateral slip, femoroacetabular impingement, early osteoarthritis, leg length discrepancy."]),
    ],
  }),

  a({
    slug: "club-foot",
    title: "Club foot",
    subject: "paediatrics",
    aliases: ["congenital talipes equinovarus", "CTEV", "talipes", "Ponseti method", "positional talipes"],
    summary: "Congenital talipes equinovarus is a structural foot deformity present at birth, with the foot pointing down and inwards. It affects about 1 in 1000 babies, more boys, and is bilateral in half. The Ponseti method of serial casting, Achilles tenotomy and a foot abduction brace corrects most feet without major surgery and is used worldwide, including in Sri Lanka.",
    nutshell: [
      "Deformity components (CAVE): Cavus, forefoot Adductus, hindfoot Varus, Equinus.",
      "Distinguish from positional talipes, which corrects passively and needs only physiotherapy or nothing.",
      "Check hips (DDH association) and spine; look for syndromes (arthrogryposis, spina bifida).",
      "Ponseti: weekly casts from the first weeks of life, percutaneous Achilles tenotomy, then boots and bar brace for about 4 years at night.",
      "Relapse is mainly from poor brace adherence.",
    ],
    redFlags: ["Rigid deformity with other anomalies: neuromuscular or syndromic cause.", "Spinal dimple or tuft: spinal dysraphism."],
    consultantAsks: ["What are the components of club foot?", "Describe the Ponseti method.", "How do you distinguish positional from structural talipes?"],
    sourceIds: ["gci-ponseti"],
    sections: [
      s("aetiology", "Aetiology", ["- Idiopathic in most (multifactorial, family history increases risk, maternal smoking).", "- Secondary: neuromuscular (spina bifida, cerebral palsy), arthrogryposis, chromosomal syndromes, oligohydramnios.", "- Can be detected on antenatal ultrasound from 20 weeks."]),
      s("clinical-features", "Clinical features", ["- Foot pointing down and in, with a deep medial and posterior crease, small heel, cavus arch, and the foot cannot be passively corrected to neutral.", "- Calf may be thinner and foot shorter, persisting into adulthood.", "- Severity scored by the Pirani score (0 to 6).", "- Positional talipes: flexible, corrects fully with gentle pressure, normal creases."]),
      s("management", "Ponseti method", ["- Start in the first weeks of life.", "- Gentle manipulation then above-knee plaster cast changed weekly for about 5 to 8 casts, correcting cavus first, then adduction and varus together (abducting around the talar head), leaving equinus till last.", "- Percutaneous Achilles tenotomy under local anaesthetic in about 80 to 90% to correct equinus, followed by a final cast for 3 weeks.", "- Foot abduction brace (boots on a bar, 60 to 70° external rotation on the affected side) full-time for 3 months, then at night and naps until about 4 years.", "- Success over 90% with good brace adherence.", "- Relapse: re-casting, repeat tenotomy, tibialis anterior tendon transfer at age 3 to 5 for dynamic supination.", "- Extensive surgical releases (older approach) cause stiffness and are now avoided."]),
      s("outcomes", "Outcomes", ["Treated children usually walk normally, play sport and wear normal shoes. Untreated club foot causes walking on the side or top of the foot, callosities, pain and disability, a major problem in low-resource settings that global Ponseti programmes aim to prevent."]),
      s("associations", "Associations to check", ["- Developmental dysplasia of the hip (examine and consider ultrasound).", "- Spinal dysraphism, neuromuscular disease, arthrogryposis (multiple joint contractures).", "- Family counselling on recurrence risk (about 3 to 4% for future siblings)."]),
    ],
  }),

  a({
    slug: "hand-injuries",
    title: "Hand injuries",
    subject: "surgery",
    aliases: ["finger injuries", "flexor tendon injury", "boxer's fracture", "mallet finger", "fight bite", "hand infection", "nail bed injury", "Kanavel signs"],
    summary: "Hand injuries are common and can cause lasting disability if missed. Key principles: examine each tendon and nerve, look for rotational deformity of fractures, never miss a 'fight bite' or flexor tendon sheath infection, and refer open fractures, tendon and nerve injuries to a hand surgeon. Early movement and hand therapy prevent stiffness.",
    nutshell: [
      "Boxer's fracture (fifth metacarpal neck): accept some angulation, but not rotation (scissoring of fingers on flexion).",
      "Mallet finger: extensor tendon avulsion at the DIP joint; splint in extension continuously for 6 to 8 weeks.",
      "Flexor tendon injuries: test FDP (DIP flexion) and FDS (PIP flexion with others held) for each finger; repair within days.",
      "Fight bite over the knuckle: explore, wash out, antibiotics (co-amoxiclav).",
      "Kanavel signs of flexor sheath infection: fusiform swelling, flexed posture, tenderness along sheath, pain on passive extension: surgical washout.",
    ],
    redFlags: ["Rotational malalignment.", "Signs of flexor sheath infection.", "High-pressure injection injury (paint, grease): surgical emergency despite small wound.", "Ischaemic digit."],
    consultantAsks: ["How do you examine the flexor tendons?", "What are Kanavel's signs?", "How do you manage a mallet finger?"],
    sourceIds: ["boast-hand-2016", "nice-ng38"],
    sections: [
      s("assessment", "Assessment", ["- History: mechanism (crush, laceration, fall, punch, bite, high-pressure injection), time, hand dominance, occupation, tetanus status.", "- Look: posture (cascade of fingers), swelling, wounds, rotational malalignment (fingers should point to the scaphoid on flexion).", "- Feel: tenderness, capillary refill, two-point discrimination on radial and ulnar sides of each digit (digital nerves).", "- Move: FDP (hold PIP, flex DIP), FDS (hold other fingers in extension, flex PIP), extensors against resistance.", "- Nerves: median (thumb abduction, index pulp sensation), ulnar (finger abduction, little finger sensation), radial (wrist and finger extension, first dorsal web space).", "- X-rays: PA, lateral and oblique of the hand or finger."]),
      s("fractures", "Fractures and dislocations", ["- Metacarpal neck (boxer's): angulation up to about 40 to 70° acceptable for fifth metacarpal; buddy strapping or splint; fix if rotational deformity.", "- Bennett's fracture: intra-articular base of thumb metacarpal; usually needs fixation.", "- Phalangeal fractures: assess rotation and stability; buddy strapping or splint; fix if unstable or intra-articular.", "- PIP joint dislocations: reduce and buddy strap; volar plate injuries need early movement.", "- Skier's (gamekeeper's) thumb: ulnar collateral ligament injury of thumb MCP; Stener lesion needs surgery.", "- Open fractures (including tuft fractures with nail bed injury): antibiotics, washout."]),
      s("soft-tissue", "Tendon, nerve and nail injuries", ["- Flexor tendon lacerations: zone II ('no man's land', between distal palmar crease and FDS insertion) has the worst outcomes; primary repair within days followed by early active motion protocols in a splint.", "- Extensor tendon injuries: repair if lacerated; mallet finger (closed) treated with a continuous extension splint for 6 to 8 weeks (10 to 12 weeks if delayed); boutonnière deformity (central slip injury) splinted in PIP extension.", "- Digital nerve injuries: microsurgical repair.", "- Nail bed injuries and subungual haematoma: trephine if painful haematoma; repair nail bed lacerations.", "- Fingertip amputations: dressing and healing by secondary intention for small injuries; replantation may be possible for clean amputations (keep part wrapped in moist gauze in a sealed bag on ice, not directly on ice)."]),
      s("infections", "Hand infections", ["- Paronychia: drain pus; whitlow (herpetic) should not be incised.", "- Felon: pulp space abscess; drainage.", "- Flexor tendon sheath infection (Kanavel signs): IV antibiotics and urgent surgical washout.", "- Fight bite: tooth injury over the MCP joint; X-ray for tooth fragments and fracture; explore and washout, co-amoxiclav; Eikenella and anaerobes.", "- Animal bites: co-amoxiclav; rabies post-exposure prophylaxis for dog, cat and monkey bites in Sri Lanka.", "- Deep space infections (thenar, midpalmar): surgical drainage."]),
      s("management", "General principles", ["- Elevation, analgesia, remove rings early.", "- Clean wounds, tetanus prophylaxis, antibiotics for contaminated or open injuries.", "- Splint in the 'position of safe immobilisation' (wrist slightly extended, MCP joints flexed 70 to 90°, IP joints straight) to prevent collateral ligament contracture.", "- Early hand therapy and movement.", "- High-pressure injection injuries need immediate surgical debridement.", "- Prevention: machine guards, protective gloves (occupational injuries are common in agriculture and industry)."]),
    ],
  }),
];

export const moreLOrthoDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLOrthoArticles.map((x) => [x.slug, x.sections]));

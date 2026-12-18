# Terminology — Gabriela Mistral

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; linked to her documented diabetes (D) |
| Presenting problem; stays active | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Presenting problem; resolved (superseded) at the diagnosis visit | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | C25.1 | Malignant neoplasm of body of pancreas | S; linked to her documented death from pancreatic cancer (D) |
| Recorded at the diagnosis visit | ICD-10-CM FY2026 | G89.3 | Neoplasm related pain (acute) (chronic) | S |
| Recorded at the end of cycle 1 | ICD-10-CM FY2026 | K86.81 | Exocrine pancreatic insufficiency | S |
| Recorded at the sick visit; resolved | ICD-10-CM FY2026 | N30.00 | Acute cystitis without hematuria | S |
| Recorded at the three-month review (both_with_link) | ICD-10-CM FY2026 | D64.81 | Anemia due to antineoplastic chemotherapy | S; anchored to documented anemia in her last months (D) |
| Recorded at the care-plan review | ICD-10-CM FY2026 | G62.0 | Drug-induced polyneuropathy | S |

No behavioral-health code is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet (stopped at the care-plan review) |
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet (as needed) |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 1719003 | gemcitabine 1000 MG Injection |
| 583214 | paclitaxel 100 MG Injection (the clinical drug to which RxNorm maps Abraxane, SBD 583218; used for nab-paclitaxel) |
| 312086 | ondansetron 8 MG Oral Tablet |
| 1364435 | apixaban 2.5 MG Oral Tablet |
| 1373325 | amylase 180000 UNT / lipase 36000 UNT / protease 114000 UNT Delayed Release Oral Capsule |
| 1648755 | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 751-8, 777-3 | Hemoglobin, white cell count, absolute neutrophil count, platelets | g/dL, 10*3/uL | laboratory |
| 60474-4 | Reticulocytes, automated count | 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 3040-3 | Lipase | U/L | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 24108-3 | CA 19-9 | U/mL | laboratory |
| 2039-6 | CEA | ng/mL | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 25907-7 | Fecal pancreatic elastase | ug/g | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin (iron) saturation | ng/mL, % | laboratory |
| 2132-9, 2284-8 | Vitamin B12, folate | pg/mL, ng/mL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 verbal numeric rating | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. Glucose-monitor metrics (time in range, glucose management indicator), the ECG, CT and endoscopic ultrasound findings, the urine dipstick and culture, the hepatitis B and C screens, the germline panel and tumor profiling, the Mini-Cog and the Timed Up and Go are recorded in note text: LOINC has only a panel code for glucose-monitor time in ranges (106793-3), and qualitative results are not numeric observations.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): Electrocardiographic procedure 29303009; Computed tomography of abdomen and pelvis with contrast 432370003 (staging and two restaging scans); Endoscopic ultrasonography guided fine needle aspiration of pancreatic lesion 788641000; Endoscopic neurolysis of celiac plexus using ultrasound guidance 446542002; Genetic counseling 79841006; Multidisciplinary care conference 384682003; Implantation of venous access port 80402001; Palliative care 103735009; Ambulatory continuous glucose monitoring of interstitial tissue fluid with sensor placement 440404000; Urine dipstick test 167226008; Urine culture 117010004; Advance care planning 713603004.
- Immunizations (CVX): Tdap 115; Influenza, high-dose, trivalent, PF 135; Pneumococcal conjugate PCV20 216; zoster recombinant 187 (two doses); RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted 303.
- Allergy: No known allergy, SNOMED CT 716186003.
- Encounter types (SNOMED CT): Follow-up encounter 390906007 (focused chronic-care visits); Encounter for symptom 185345009 (sick visit); Geriatric annual health check 281038008 (subsequent annual wellness visit).
- Family history relationships: HL7 v3 RoleCode FTH (father), MTH (mother).

All codes were checked on 17 December 2026: ICD-10-CM, SNOMED CT, LOINC and CVX with tx.fhir.org `CodeSystem/$lookup`, and RxNorm with RxNav (`rxcui.json` with `search=0`, `properties.json` and `allrelated.json`). Displays are the exact server displays. HCPCS and CPT codes appear only as plain text in billing notes.

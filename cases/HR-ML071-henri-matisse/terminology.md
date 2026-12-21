# Terminology — Henri Matisse

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; anchored to his documented years of abdominal pain (D) |
| Diagnosis at the consultation | ICD-10-CM FY2026 | C17.0 | Malignant neoplasm of duodenum | S; anchored to the documented operation for an intestinal cancer (D) whose site is uncertain (R) |
| Problem recorded at intake | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| Problem recorded at intake | ICD-10-CM FY2026 | E44.0 | Moderate protein-calorie malnutrition | S |
| Complication recorded at visit 3, resolved at visit 4 | ICD-10-CM FY2026 | T81.42XD | Infection following a procedure, deep incisional surgical site, subsequent encounter | S; anchored to the documented re-operations, infection and wound necrosis (D) |
| Problem recorded at visit 3 | ICD-10-CM FY2026 | K86.81 | Exocrine pancreatic insufficiency | S |
| Status recorded at visit 3 | ICD-10-CM FY2026 | Z99.3 | Dependence on wheelchair | S; anchored to his documented wheelchair use (D) |
| Problem recorded at visit 4 | ICD-10-CM FY2026 | K43.2 | Incisional hernia without obstruction or gangrene | S; anchored to the documented abdominal-wall weakness and iron corset (D) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | L89.152 | Pressure ulcer of sacral region, stage 2 | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet (one daily) |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet (as needed; intake to visit 3) |
| 1435169 | 15 ML ferric carboxymaltose 50 MG/ML Injection (750 mg intravenously, two doses a week apart, at intake and at visit 4) |
| 198440 | acetaminophen 500 MG Oral Tablet (one or two as needed, no more than 3,000 mg a day) |
| 854235 | 0.4 ML enoxaparin sodium 100 MG/ML Prefilled Syringe (40 mg daily for 28 days after surgery) |
| 1373325 | amylase 180000 UNT / lipase 36000 UNT / protease 114000 UNT Delayed Release Oral Capsule (two with meals, one with snacks; dose unit "1", a capsule count) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 2502-3 | Iron saturation (transferrin saturation) | % | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 17861-6, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), calcium, glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1751-7, 1975-2, 6768-6, 1920-8, 1742-6 | Albumin, total bilirubin, alkaline phosphatase, AST, ALT | g/dL, mg/dL, U/L | laboratory |
| 2777-1 | Phosphate | mg/dL | laboratory |
| 2039-6 | Carcinoembryonic antigen (CEA) | ng/mL | laboratory |
| 24108-3 | Cancer antigen 19-9 | U/mL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 72514-3 | Pain score, 0 to 10 numeric rating | {score} | survey |
| 89247-1 | ECOG performance status | {score} | survey |
| 44261-6 | PHQ-9 | {score} | survey |
| 55758-7 | PHQ-2 | {score} | survey |
| 72233-0 | Mini-Cog | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 5880005 | Physical examination (intake) |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 169252006 | Endoscopic ultrasound of upper gastrointestinal tract |
| 418023006 | CT of chest, abdomen and pelvis (staging and surveillance) |
| 73761001 | Colonoscopy (one adenoma removed) |
| 384682003 | Multidisciplinary care conference (tumour board) |
| 116242006 | Pylorus-sparing pancreaticoduodenectomy |
| 68436001 | Debridement of abdominal wall (re-operation) |
| 91251008 | Physical therapy procedure (inpatient rehabilitation) |
| 84478008 | Occupational therapy (home and studio assessment) |
| 713603004 | Advance care planning (serious-illness conversation) |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 185345009 | Encounter for symptom (sick visit) |
| 281038008 | Geriatric annual health check (subsequent annual wellness visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap (from his record) |
| 187 | zoster recombinant (series completed, from his record) |
| 135 | Influenza, high-dose, trivalent, PF |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |

Billing codes (CPT 99213; HCPCS G0439, G0008, G0009) appear only as plain text in billing notes. All codes were checked against tx.fhir.org and RxNav on December 20, 2026.

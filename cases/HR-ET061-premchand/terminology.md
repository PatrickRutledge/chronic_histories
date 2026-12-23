# Terminology — Premchand

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 22, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; linked to documented stomach trouble (D) |
| PRB-002, active | ICD-10-CM FY2026 | R19.7 | Diarrhea, unspecified | S; linked to documented relapsing dysentery (D) |
| PRB-003, resolved | ICD-10-CM FY2026 | B96.81 | Helicobacter pylori [H. pylori] as the cause of diseases classified elsewhere | S |
| PRB-004, resolved | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| PRB-005, active | ICD-10-CM FY2026 | F17.290 | Nicotine dependence, other tobacco product, uncomplicated | S; hookah smoking documented (D); dependence synthetic |
| PRB-006, resolved | ICD-10-CM FY2026 | K26.7 | Chronic duodenal ulcer without hemorrhage or perforation | S; linked to documented stomach trouble (D); the ulcer is synthetic |
| PRB-007, resolved | ICD-10-CM FY2026 | K04.02 | Irreversible pulpitis | S; toothache documented (D); cause synthetic |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308907 | calcium carbonate 500 MG Chewable Tablet |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 189 | HepB-CpG |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 375771000119100 | Identification of ova and parasites in fecal smear by concentration and trichrome stain |
| 76009000 | Esophagogastroduodenoscopy |
| 10077008 | Endoscopic biopsy of stomach |
| 73761001 | Colonoscopy |
| 408652004 | 13C urea breath test |
| 225323000 | Smoking cessation education |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 3040-3 | Lipase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 46128-5 | Tissue transglutaminase IgA Ab [Units/volume] in Serum by Immunoassay | U/mL | laboratory |
| 2458-8 | IgA [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 38445-3 | Calprotectin [Mass/mass] in Stool | ug/g | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |

Qualitative test results (stool antigen, urease, parasites, breath test, hepatitis B and C, HIV) are recorded with the procedures.

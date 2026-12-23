# Terminology — Matsuo Bashō

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the newer laboratory codes were looked up on December 23, 2026 (tx.fhir.org or RxNav). The routine laboratory codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R10.30 | Lower abdominal pain, unspecified |
| R19.7 | Diarrhea, unspecified |
| K62.5 | Hemorrhage of anus and rectum |
| K64.1 | Second degree hemorrhoids |
| E87.6 | Hypokalemia |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension |
| T50.995A | Adverse effect of other drugs, medicaments and biological substances, initial encounter |
| K58.0 | Irritable bowel syndrome with diarrhea |
| Z86.0101 | Personal history of adenomatous and serrated colon polyps |
| L03.032 | Cellulitis of left toe |
| S90.422A | Blister (nonthermal), left great toe, initial encounter |

K58.0 is used only from the visit at which the diagnosis was made; the symptom codes R10.30 and R19.7 stand before that. Z86.0101 is used because the polyp had been removed whole when its type was known.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1342493 | Glycyrrhiza uralensis extract |
| 310965 | ibuprofen 200 MG Oral Tablet |
| 824586 | psyllium 3400 MG Powder for Oral Suspension |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule |
| 856783 | amitriptyline hydrochloride 10 MG Oral Tablet |
| 309114 | cephalexin 500 MG Oral Capsule |

1342493 is an ingredient code for one part of the herbal remedy (licorice). No RxNorm product code for the two-herb extract granules was found.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 189 | HepB-CpG |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 88916003 | Anoscopy |
| 268400002 | 12 lead ECG |
| 446745002 | Colonoscopy and biopsy of colon |
| 311774002 | Colonoscopic polypectomy |
| 174359003 | Rubber band ligation of hemorrhoid(s) |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 713603004 | Advance care planning |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2028-9 | Bicarbonate (total carbon dioxide) | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 31017-7 | Celiac test (tissue transglutaminase IgA) | Tissue transglutaminase IgA Ab [Units/volume] in Serum | U/mL |
| 2458-8 | Total IgA | IgA [Mass/volume] in Serum or Plasma | mg/dL |
| 38445-3 | Stool calprotectin | Calprotectin [Mass/mass] in Stool | ug/g |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 72514-3 | Pain now or in the past week (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

The irritable bowel symptom severity score (IBS-SSS) has no LOINC code that we found, so it is given in note text only.

# Terminology — Constance Markievicz

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R10.0 | Acute abdomen | Severe belly pain for two days |
| K42.9 | Umbilical hernia without obstruction or gangrene | Small umbilical hernia |
| Z87.440 | Personal history of urinary (tract) infections | One bladder infection two months before the first visit |
| K35.32 | Acute appendicitis with perforation, localized peritonitis, and gangrene, without abscess | Burst appendix with pus around it (perforated appendicitis with localized peritonitis) |
| Z90.49 | Acquired absence of other specified parts of digestive tract | Appendix removed |
| T81.43XA | Infection following a procedure, organ and space surgical site, initial encounter | Abscess low in the pelvis |
| Z16.12 | Extended spectrum beta lactamase (ESBL) resistance | Carries E |
| D64.9 | Anemia, unspecified | Low blood count after the infection (hemoglobin 10.7 g/dL) |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 1665046 | ceftriaxone 2000 MG Injection | Ceftriaxone 2 g by vein once a day |
| 311683 | 100 ML metronidazole 5 MG/ML Injection | Metronidazole 500 mg by vein every six hours |
| 854235 | 0.4 ML enoxaparin sodium 100 MG/ML Prefilled Syringe | Enoxaparin 40 mg under the skin once a day |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet | Oxycodone 5 mg tablet for strong pain |
| 1734683 | ertapenem 1000 MG Injection | Ertapenem 1 g by vein once a day |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal vaccine (PCV20) |
| 187 | zoster recombinant | Shingles vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 183452005 | Emergency hospital admission | First hospital stay; Second hospital stay |
| 432370003 | Computed tomography of abdomen and pelvis with contrast | CT scan shortly after midnight; CT scan |
| 174041007 | Laparoscopic emergency appendectomy | Keyhole removal of the appendix in the early morning |
| 413625003 | Bacterial culture and sensitivity | Culture of the pus taken at the operation |
| 252416005 | Histopathology test | Tissue examination of the appendix |
| 443016003 | CT guided percutaneous drainage of abscess of peritoneum | Drain placed in the abscess through the buttock under CT guidance |
| 73761001 | Colonoscopy | Colonoscopy to the end of the large bowel |
| 24623002 | Screening mammography | Screening mammogram |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 770-8 | Neutrophils/Leukocytes in Blood by Automated count | Neutrophils, % |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/L |
| 2524-7 | Lactate [Moles/volume] in Serum or Plasma | Lactate, mmol/L |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |

## Vital signs (LOINC)

| Code | Display | Use |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

K35.201 and K65.1 were looked up and not used; the reasons are in sources.md.

# Terminology — Eleanor Roosevelt

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on December 30, 2026 (tx.fhir.org for ICD-10-CM, LOINC, SNOMED CT and CVX; RxNav for RxNorm).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| D64.9 | Anemia, unspecified |
| D69.6 | Thrombocytopenia, unspecified |
| R53.83 | Other fatigue |
| R91.8 | Other nonspecific abnormal finding of lung field |
| D46.B | Refractory cytopenia with multilineage dysplasia and ring sideroblasts |
| R76.12 | Nonspecific reaction to cell mediated immunity measurement of gamma interferon antigen response without active tuberculosis |
| Z22.7 | Latent tuberculosis |
| I10 | Essential (primary) hypertension |
| J20.9 | Acute bronchitis, unspecified |

D64.9 and D69.6 stand for the anemia and low platelets before their cause was known; D46.B replaces them after the marrow test. ICD-10-CM has no code named for the SF3B1 mutation; D46.B is the code for ring sideroblasts with more than one affected cell line. R76.12 is used while cultures were pending, and Z22.7 once active disease was excluded. R53.83 stays open because tiredness is followed at every visit.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2262913 | luspatercept-aamt 75 MG Injection |
| 198202 | rifampin 300 MG Oral Capsule |
| 314076 | lisinopril 10 MG Oral Tablet |

Luspatercept is coded by its 75 mg vial at both doses; the 90 mg dose also uses a 25 mg vial (RxNorm 2262906), which is given here in text only.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 135 | Influenza, high-dose, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 399208008 | Plain X-ray of chest |
| 14768001 | Peripheral blood smear interpretation |
| 373451000119103 | Interferon gamma in blood by Mycobacterium tuberculosis antigen stimulation |
| 169069000 | CT of chest |
| 104184002 | Sputum culture for mycobacterium |
| 56241004 | Bone marrow biopsy, needle or trocar |
| 71493000 | Transfusion of packed red blood cells |
| 268400002 | 12 lead ECG |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 713603004 | Advance care planning |
| 312681000 | Bone density scan |

The positive tuberculosis blood test, smears, cultures, ring sideroblast and blast percentages, the SF3B1 mutation, IPSS-R and T-score are given in text only, because qualitative results are not numeric observations here.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | Red cell size (MCV) | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 751-8 | Neutrophils | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 17849-1 | Reticulocytes | Reticulocytes/Erythrocytes in Blood by Automated count | % |
| 15061-5 | Erythropoietin | Erythropoietin (EPO) [Units/volume] in Serum or Plasma | U/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g{creat} |
| 8302-2 | Body height | Body height | cm |
| 29463-7 | Body weight | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | Heart rate | /min |
| 9279-1 | Respiratory rate | Respiratory rate | /min |
| 8310-5 | Body temperature | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | Oxygen saturation in Arterial blood by Pulse oximetry | % |

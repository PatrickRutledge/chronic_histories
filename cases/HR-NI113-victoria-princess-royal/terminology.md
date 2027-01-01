# Terminology — Victoria, Princess Royal

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and procedure codes, and the magnesium, phosphate, aPTT, factor IX, cholesterol and ESAS codes, were looked up on December 31, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C50.912 | Malignant neoplasm of unspecified site of left female breast |
| M54.50 | Low back pain, unspecified |
| E55.9 | Vitamin D deficiency, unspecified |
| C79.51 | Secondary malignant neoplasm of bone |
| M84.58XA | Pathological fracture in neoplastic disease, other specified site, initial encounter for fracture |
| G89.3 | Neoplasm related pain (acute) (chronic) |
| R50.2 | Drug induced fever |

C50.912 stays active because she is under treatment for the cancer; the quadrant is not coded. M54.50 stands for the back pain at intake and is closed when C79.51 and G89.3 are recorded. M84.58XA is used for the collapse of a vertebra at the site of the cancer. R50.2 is used for the fever after the infusion; a claim would also carry an adverse-effect code, which was not looked up. Receptor status is given in words only. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 892589 | morphine sulfate 2 MG/ML Oral Solution |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 200064 | letrozole 2.5 MG Oral Tablet |
| 891881 | morphine sulfate 15 MG Extended Release Oral Tablet |
| 1873983 | ribociclib 200 MG Oral Tablet |
| 351114 | 5 ML zoledronic acid 0.8 MG/ML Injection |
| 282465 | calcium carbonate 1250 MG Oral Tablet |

Ribociclib 600 mg is three tablets. The morphine solution holds 10 mg in 5 mL. The calcium tablet of 1250 mg calcium carbonate holds 500 mg of calcium.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 187 | zoster recombinant |

## Procedures, allergy status and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 432550005 | Core needle biopsy of breast using ultrasound guidance |
| 431985004 | MRI of spine with contrast |
| 443271005 | PET CT of whole body using fluorodeoxyglucose (18-F) |
| 432371004 | CT guided biopsy of bone |
| 268400002 | 12 lead ECG |
| 33195004 | External beam radiation therapy procedure |
| 103735009 | Palliative care |
| 1290648007 | Plain X-ray of thoracic and lumbar spine, standing |
| 433761009 | CT of thorax, abdomen and pelvis with contrast |
| 713603004 | Advance care planning |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma |
| 14979-9 | aPTT in Platelet poor plasma by Coagulation assay |
| 3187-2 | Coagulation factor IX activity actual/normal in Platelet poor plasma by Coagulation assay |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma |
| 112493-2 | Total score [Edmonton Symptom Assessment System] |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 58410-2 | CBC panel - Blood by Automated count |
| 24323-8 | Comprehensive metabolic 2000 panel - Serum or Plasma |
| 24325-3 | Hepatic function 2000 panel - Serum or Plasma |
| 8302-2 | Body height |
| 29463-7 | Body weight |
| 39156-5 | Body mass index (BMI) [Ratio] |
| 8480-6 | Systolic blood pressure |
| 8462-4 | Diastolic blood pressure |
| 8867-4 | Heart rate |
| 9279-1 | Respiratory rate |
| 8310-5 | Body temperature |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry |

Reference ranges are those of the ABIM table of January 2026. The ECG intervals, scan measurements, stability score, virus tests, cultures and gene test are given in words and are not coded.

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| NBRO | natural brother |
| MGRMTH | maternal grandmother |
| FTH | father |
| SIS | sister |
| SON | natural son |

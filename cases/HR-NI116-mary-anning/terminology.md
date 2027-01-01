# Terminology — Mary Anning

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them were looked up on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C50.912 | Malignant neoplasm of unspecified site of left female breast |
| C77.3 | Secondary and unspecified malignant neoplasm of axilla and upper limb lymph nodes |
| C78.02 | Secondary malignant neoplasm of left lung |
| G89.3 | Neoplasm related pain (acute) (chronic) |
| M79.602 | Pain in left arm |
| K59.03 | Drug induced constipation |
| I89.0 | Lymphedema, not elsewhere classified |
| G54.0 | Brachial plexus disorders |
| R40.0 | Somnolence |
| L03.114 | Cellulitis of left upper limb |

C50.912 stays active because she is under treatment for the cancer; the quadrant is not coded. M79.602 stands for the arm pain at intake and is closed when G54.0 is recorded. I89.0 is used because the swelling comes from the cancer and not from surgery. K59.03 and R40.0 are used for side effects of opioids; a claim would also carry an adverse-effect code (T40.2X5A). The low white counts on palbociclib are given in words only, as are the receptors. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 857002 | acetaminophen 325 MG / hydrocodone bitartrate 5 MG Oral Tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 310592 | goserelin 3.6 MG Drug Implant |
| 200064 | letrozole 2.5 MG Oral Tablet |
| 2284105 | palbociclib 125 MG Oral Tablet |
| 1860157 | Abuse-Deterrent 12 HR oxycodone hydrochloride 10 MG Extended Release Oral Tablet |
| 596930 | duloxetine 30 MG Delayed Release Oral Capsule |
| 309114 | cephalexin 500 MG Oral Capsule |
| 2284102 | palbociclib 100 MG Oral Tablet |
| 1049604 | oxycodone hydrochloride 1 MG/ML Oral Solution |

Duloxetine 60 mg is two 30 mg capsules. The oxycodone solution holds 5 mg in 5 mL. 1860157 is the current RxNorm name for the abuse-deterrent extended-release tablet of 10 mg.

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
| 443271005 | PET CT of whole body using fluorodeoxyglucose (18-F) |
| 2101000087103 | MRI of brachial plexus of left upper limb with contrast |
| 33195004 | External beam radiation therapy procedure |
| 32485007 | Hospital admission |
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
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 75626-2 | Total score [AUDIT-C] |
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

Reference ranges are those of the ABIM table of January 2026. Scan measurements, arm size, grip and blood cultures are given in words and are not coded.

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| MTH | mother |
| NSIS | natural sister |

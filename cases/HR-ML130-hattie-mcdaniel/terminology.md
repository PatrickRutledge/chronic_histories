# Terminology — Hattie McDaniel

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them were looked up on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| C50.412 | Malignant neoplasm of upper-outer quadrant of left female breast |
| I25.2 | Old myocardial infarction |
| I25.10 | Atherosclerotic heart disease of native coronary artery without angina pectoris |
| E11.9 | Type 2 diabetes mellitus without complications |
| I10 | Essential (primary) hypertension |
| E78.5 | Hyperlipidemia, unspecified |
| R07.89 | Other chest pain |
| E11.65 | Type 2 diabetes mellitus with hyperglycemia |
| I42.7 | Cardiomyopathy due to drug and external agent |
| G62.0 | Drug-induced polyneuropathy |

C50.412 stays active because treatment continues. I25.2 is used because the heart attack was more than four weeks old at the first visit. The stent (Z95.5) and the receptor status (Z17.0) are given in words only. R07.89 stands for the chest pressure at the sick visit, when its cause was not known. E11.65 stands for the high sugar from dexamethasone; a claim would also carry an adverse-effect code, as it would for I42.7 and G62.0. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 1116635 | ticagrelor 90 MG Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 197582 | dexamethasone 4 MG Oral Tablet |
| 312199 | paclitaxel 6 MG/ML Injectable Solution |
| 1922509 | trastuzumab 150 MG Injection |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 979480 | losartan potassium 100 MG Oral Tablet |
| 1545658 | empagliflozin 10 MG Oral Tablet |
| 313195 | tamoxifen 20 MG Oral Tablet |
| 866412 | 24 HR metoprolol succinate 100 MG Extended Release Oral Tablet |

Dexamethasone 20 mg is five 4 mg tablets. Trastuzumab and paclitaxel are entered by vial; the doses come from weight and body surface.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures, allergy status and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 609153008 | Fluoroscopy guided percutaneous insertion of drug eluting stent into coronary artery with contrast |
| 433236007 | Transthoracic echocardiography |
| 43204002 | Mammography of bilateral breasts |
| 432550005 | Core needle biopsy of breast using ultrasound guidance |
| 735085002 | Lumpectomy of left breast |
| 1179695007 | Excisional biopsy of axillary sentinel lymph node |
| 395697009 | Cardiac rehabilitation - phase 2 |
| 367336001 | Chemotherapy |
| 32485007 | Hospital admission |
| 419545005 | CT angiography of coronary artery with contrast |
| 33195004 | External beam radiation therapy procedure |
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
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 75626-2 | Total score [AUDIT-C] |
| 10230-1 | Left ventricular Ejection fraction |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma |
| 67151-1 | Troponin T.cardiac [Mass/volume] in Serum or Plasma by High sensitivity method |
| 41653-7 | Glucose [Mass/volume] in Capillary blood by Glucometer |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 58410-2 | CBC panel - Blood by Automated count |
| 24323-8 | Comprehensive metabolic 2000 panel - Serum or Plasma |
| 24331-1 | Lipid 1996 panel - Serum or Plasma |
| 8302-2 | Body height |
| 29463-7 | Body weight |
| 39156-5 | Body mass index (BMI) [Ratio] |
| 8480-6 | Systolic blood pressure |
| 8462-4 | Diastolic blood pressure |
| 8867-4 | Heart rate |
| 9279-1 | Respiratory rate |
| 8310-5 | Body temperature |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry |

Reference ranges are those of the ABIM table of January 2026, apart from four. The limit for NT-proBNP (125 pg/mL) is the one that the heart failure article in `sources.md` reports from the European and American guidelines; the copy of the ABIM table had lost its figure. The lower limit for the ejection fraction (50 percent) is the one used for heart damage from cancer treatment. The limit for eGFR (60) is the one used to define chronic kidney disease, as an article on its prevalence (listed in `sources.md`) gives it. The LDL limit printed beside results (100) is the ABIM table's optimal value and not her goal, which is below 55. Heart strain has no LOINC code that we found and is given in words.

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| NBRO | natural brother |
| NSIB | natural sibling |

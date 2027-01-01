# Terminology — Leonhard Euler

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them were looked up on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| H25.12 | Age-related nuclear cataract, left eye |
| H47.291 | Other optic atrophy, right eye |
| H54.1151 | Blindness right eye category 5, low vision left eye category 1 |
| Z91.81 | History of falling |
| N40.1 | Benign prostatic hyperplasia with lower urinary tract symptoms |
| H21.81 | Floppy iris syndrome |
| H44.002 | Unspecified purulent endophthalmitis, left eye |
| H54.415A | Blindness right eye category 5, normal vision left eye |

H54.1151 and H54.415A describe the same blind right eye with different sight on the left; the first is closed when the second is recorded. H47.291 stays active as the eye disease behind the blindness. H44.002 is used for the infection after the operation, since the index has no entry of its own for that; the germ (B95.7) and the link to the operation are given in words. H21.81 would carry an adverse-effect code for tamsulosin (T44.6X5A) on a claim. B95.7 and T44.6X5A are not used in the record. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 863669 | tamsulosin hydrochloride 0.4 MG Oral Capsule |
| 403818 | moxifloxacin 5 MG/ML Ophthalmic Solution |
| 1376336 | prednisolone acetate 10 MG/ML Ophthalmic Suspension |
| 1190655 | atropine sulfate 10 MG/ML Ophthalmic Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |

Drugs given once by the eye team (cefuroxime, phenylephrine, vancomycin, ceftazidime) are described with the procedures, because they were prepared for use inside the eye.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Procedures, allergy status and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 55468007 | Ocular slit lamp examination |
| 866200001 | Ultrasonography of bilateral eyes |
| 718855003 | Assessment of risk in home environment |
| 1345051001 | Phacoemulsification of cataract with intraocular lens implantation into left eye |
| 32485007 | Hospital admission |
| 19875009 | Diagnostic aspiration of vitreous |
| 410573003 | Intravitreal antibiotic injection |
| 700070005 | Optical coherence tomography of retina |
| 243710004 | Provision of low vision aid |
| 713603004 | Advance care planning |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 75626-2 | Total score [AUDIT-C] |
| 80976-4 | International Prostate Symptom Score [IPSS] |
| 79877-7 | Visual acuity best corrected Left eye by ETDRS eye chart |
| 79893-4 | Left eye Intraocular pressure |
| 66067-0 | Left eye Axial length |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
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

Laboratory ranges are those of the ABIM table of January 2026. Sight is counted in letters on the ETDRS chart. Hand movements and light perception are given in words and are not coded.

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| MTH | mother |

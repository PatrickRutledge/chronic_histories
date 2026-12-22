# Terminology — Gottfried Wilhelm Leibniz

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 21 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active from intake; the active reason for the referral (rule 41) (both_with_link) | ICD-10-CM FY2026 | M1A.09X0 | Idiopathic chronic gout, multiple sites, without tophus (tophi) | S modern rendering of his documented gout from about 50 (D). Multiple sites: both big toes and the left ankle |
| Presenting complaint at intake; resolved at the consultation visit | ICD-10-CM FY2026 | M25.541 | Pain in joints of right hand | S; the wrist, hand and shoulder symptoms before the diagnosis was confirmed (rule 2) |
| Recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | M1A.0110 | Idiopathic chronic gout, right shoulder, without tophus (tophi) | S; crystal-proven in the shoulder, with ultrasound urate deposition at the wrist and hand, described in the display. Echoes the documented spread to his hands and shoulders in his last year (D) and the retrospective reading (R) |
| Active from intake | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active from intake | ICD-10-CM FY2026 | Z72.3 | Lack of physical exercise | S, anchored to his documented scholarly work |
| Recorded at the sick visit; resolved by the wellness visit | ICD-10-CM FY2026 | J01.00 | Acute maxillary sinusitis, unspecified | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet | over the counter, self-directed; stopped at intake |
| 198145 | prednisone 10 MG Oral Tablet | three tablets (30 mg) for 5 days |
| 979492 | losartan potassium 50 MG Oral Tablet |  |
| 198440 | acetaminophen 500 MG Oral Tablet | as needed |
| 197319 | allopurinol 100 MG Oral Tablet | one tablet, then two tablets (200 mg) daily |
| 197541 | colchicine 0.6 MG Oral Tablet | prophylaxis, with a written flare plan |
| 1649988 | doxycycline hyclate 100 MG Oral Capsule | 7 days |
| 1797907 | fluticasone propionate 0.05 MG/ACTUAT Metered Dose Nasal Spray | dose recorded as sprays |

## Observations (LOINC)

| Code | Display | Visits |
|---|---|---|
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | intake and the third, fourth and last chronic-care visits |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | intake, consultation, 7 months |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | every chronic-care visit and the wellness visit |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | with each creatinine |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake, consultation, wellness visit |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake, consultation, wellness visit |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake, consultation, wellness visit |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | intake |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | intake |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake and each allopurinol check |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake, 7 months |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake, 7 months |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake, 7 months |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | intake; unit m[IU]/L |
| 2093-3, 2085-9, 13457-7, 2571-8 | Lipid panel components | intake |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | intake |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | every chronic-care visit |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | wellness visit |
| 75626-2 | Total score [AUDIT-C] | intake, wellness visit |

Panels: CBC 58410-2, comprehensive metabolic 24323-8, basic metabolic 51990-0, lipid 24331-1. Vital signs use the nine standard LOINC codes.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 713027003 | Plain X-ray of hand | right hand and wrist, intake |
| 783543007 | Plain X-ray of shoulder | right shoulder, intake |
| 1290452004 | Plain X-ray of foot | both feet, intake |
| 29303009 | Electrocardiographic procedure | baseline ECG |
| 53524009 | Ophthalmoscopy | fundoscopy at the diagnosis of hypertension |
| 27171005 | Urinalysis | dipstick with urine pH, in text |
| 68793005 | Serologic test | rheumatoid factor and anti-CCP (sent and resulted); hepatitis C antibody |
| 432668002 | Ultrasonography of hand and wrist | rheumatology ultrasound |
| 709858003 | Ultrasonography guided aspiration of joint | right shoulder aspiration |
| 75195008 | Crystal identification of synovial fluid | monosodium urate crystals |
| 713603004 | Advance care planning | wellness visit |

## Encounters, allergies and family history

| System | Code | Display |
|---|---|---|
| SNOMED CT | 390906007 | Follow-up encounter |
| SNOMED CT | 185345009 | Encounter for symptom |
| SNOMED CT | 281038008 | Geriatric annual health check |
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH | father |
| HL7 v3 RoleCode | MTH | mother |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

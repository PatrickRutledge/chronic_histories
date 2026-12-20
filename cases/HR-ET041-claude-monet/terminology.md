# Terminology — Claude Monet

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Intake, resolved at the fourteen-week review after surgery | ICD-10-CM FY2026 | H25.11 | Age-related nuclear cataract, right eye | S; linked to his documented cataracts, worse on the right, and his colour complaints (D) |
| Active problem (a reason for the referral) | ICD-10-CM FY2026 | H25.12 | Age-related nuclear cataract, left eye | S; linked to his documented bilateral cataracts (D) |
| Active problem | ICD-10-CM FY2026 | J44.9 | Chronic obstructive pulmonary disease, unspecified | S; linked to his documented heavy smoking (D) |
| Active problem | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to his documented heavy smoking (D) |
| Sick visit, resolved at the fourteen-week review | ICD-10-CM FY2026 | J44.1 | Chronic obstructive pulmonary disease with (acute) exacerbation | S |
| From the care-plan review | ICD-10-CM FY2026 | H26.491 | Other secondary cataract, right eye | S; linked to the documented opacification of his right lens capsule in 1923 (D) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2123076 | NDA020983 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 1487527 | 30 ACTUAT umeclidinium 0.0625 MG/ACTUAT / vilanterol 0.025 MG/ACTUAT Dry Powder Inhaler (from intake) |
| 636671 | varenicline 0.5 MG Oral Tablet (first week) |
| 636676 | varenicline 1 MG Oral Tablet (week 2 to week 24) |
| 1376336 | prednisolone acetate 10 MG/ML Ophthalmic Suspension (four-week taper after right surgery) |
| 403818 | moxifloxacin 5 MG/ML Ophthalmic Solution (one week after right surgery) |
| 312615 | prednisone 20 MG Oral Tablet (five days at the sick visit) |

The inhalers are coded as RxNorm clinical drugs (SCD) found through RxNav (rule 51): the umeclidinium and vilanterol SCD through the related-concepts call from its dose form group, and the albuterol SCD as used in other records.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF |
| 135 | Influenza, high-dose, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 20150-9 | FEV1 | intake |
| 19870-5 | Forced vital capacity [Volume] Respiratory system | intake |
| 19926-5 | FEV1/FVC | intake |
| 20152-5 | FEV1 measured/predicted | intake |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | intake |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | intake |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 79876-9 | Visual acuity best corrected Right eye by ETDRS eye chart | consultation, fourteen-week review, care-plan review |
| 79877-7 | Visual acuity best corrected Left eye by ETDRS eye chart | consultation, fourteen-week review, care-plan review |
| 79892-6 | Right eye Intraocular pressure | consultation, fourteen-week review, care-plan review |
| 79893-4 | Left eye Intraocular pressure | consultation, fourteen-week review, care-plan review |
| 64742-0 | Right eye Axial length | consultation |
| 66067-0 | Left eye Axial length | consultation |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | wellness visit |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | wellness visit |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | wellness visit |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | wellness visit |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | intake, wellness visit |
| 75626-2 | Total score [AUDIT-C] | intake, wellness visit |

Vital signs use the nine LOINC codes of the model records. LOINC has no code for the COPD Assessment Test (CAT) or the mMRC dyspnea grade (a text search of tx.fhir.org found none), so those scores are given in text (rule 22), as are the six-minute walk distances measured by the rehabilitation program, the Mini-Cog, the Timed Up and Go test, the Snellen acuities at intake and at the sick visit, the refractions and the endothelial cell counts.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 127783003 | Spirometry |
| 55468007 | Ocular slit lamp examination |
| 866200001 | Ultrasonography of bilateral eyes |
| 700070005 | Optical coherence tomography of retina |
| 1345052008 | Phacoemulsification of cataract with intraocular lens implantation into right eye |
| 399208008 | Plain X-ray of chest |
| 713603004 | Advance care planning |
| 16334891000119106 | Low dose computed tomography of chest without contrast |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

All codes were checked on 19 December 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, and RxNorm with the RxNav API (rxcui by exact name, search=0, then properties). HCPCS G0439 and G0296 and CPT 99497 appear only as plain text in the wellness visit's billing note.

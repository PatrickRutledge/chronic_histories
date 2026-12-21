# Terminology — Antonio Vivaldi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | J45.40 | Moderate persistent asthma, uncomplicated | S; linked to his documented lifelong "strettezza di petto" (D) and the asthma reading of it (R, disputed) |
| Presenting finding, resolved at the consultation | ICD-10-CM FY2026 | R07.89 | Other chest pain | S; exertional chest tightness with cardiac and pulmonary vascular causes to exclude |
| Sick visit, resolved at fifteen weeks | ICD-10-CM FY2026 | B37.0 | Candidal stomatitis | S; inhaled-corticosteroid thrush with hoarseness |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 2109083 | 160 ACTUAT epinephrine 0.125 MG/ACTUAT Metered Dose Inhaler (nonprescription; stopped at intake) |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 309371 | clotrimazole 10 MG Oral Lozenge (14 days) |
| 1667880 | 60 ACTUAT tiotropium 0.00125 MG/ACTUAT Inhalation Spray |

The valved spacer is a device without an RxNorm drug code; it is named in the budesonide-formoterol entry and the plan.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |
| 187 | zoster recombinant (two doses) |
| 140 | Influenza, split virus, trivalent, PF |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 20157-4 | FEV1 --pre bronchodilation | L | imaging |
| 20155-8 | FEV1 --post bronchodilation | L | imaging |
| 20152-5 | FEV1 measured/predicted | % | imaging |
| 19876-2 | Forced vital capacity [Volume] Respiratory system by Spirometry --pre bronchodilation | L | imaging |
| 19926-5 | FEV1/FVC | {ratio} | imaging |
| 69970-2 | FEV1/FVC --post bronchodilation | {ratio} | imaging |
| 96269-6 | Fractional concentration of exhaled nitric oxide | [ppb] | imaging |
| 89085-5 | Total lung capacity measured/predicted by Plethysmograph body box | % | imaging |
| 98130-8 | Diffusion capacity.carbon monoxide/Predicted | % | imaging |
| 19935-6 | Maximum expiratory gas flow Respiratory system airway by Peak flow meter | L/min | imaging |
| 82668-5 | Total score [ACT] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 127783003 | Spirometry |
| 29303009 | Electrocardiographic procedure |
| 76746007 | Cardiovascular stress testing |
| 433236007 | Transthoracic echocardiography |
| 252472004 | Lung volume test |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Family history (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| MTH | mother |

All codes were checked on December 20, 2026: ICD-10-CM, SNOMED CT, LOINC and CVX on tx.fhir.org (`CodeSystem/$lookup`), RxNorm on RxNav (`rxcui/<id>/properties.json`). CPT 99396 and 99497 appear only as plain text in the preventive visit's billing note.

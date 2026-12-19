# Terminology — José de San Martín

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | K92.1 | Melena | S; linked to his documented vomiting of blood (D) and the retrospective ulcer reading (R) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| From the consultation, resolved at twelve weeks | ICD-10-CM FY2026 | K26.4 | Chronic or unspecified duodenal ulcer with hemorrhage | S |
| From the consultation, resolved at twelve weeks | ICD-10-CM FY2026 | B96.81 | Helicobacter pylori [H. pylori] as the cause of diseases classified elsewhere | S |
| Active problem | ICD-10-CM FY2026 | J45.40 | Moderate persistent asthma, uncomplicated | S; linked to his documented asthma (D) |
| Sick visit, resolved at twelve weeks | ICD-10-CM FY2026 | J45.41 | Moderate persistent asthma with (acute) exacerbation | S |
| Active problem | ICD-10-CM FY2026 | M10.9 | Gout, unspecified | S; linked to his documented gout of the right wrist (D) |
| Active problem | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to his documented smoking (D) |
| Active problem (sensitive) | ICD-10-CM FY2026 | Z79.891 | Long term (current) use of opiate analgesic | S; linked to his documented prescribed opium (D) and the disputed addiction question (R) |
| Active problem | ICD-10-CM FY2026 | M25.512 | Pain in left shoulder | S; linked to his documented shoulder dislocation (D) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 857002 | acetaminophen 325 MG / hydrocodone bitartrate 5 MG Oral Tablet (three times a day, then twice a day) |
| 198014 | naproxen 500 MG Oral Tablet (stopped at intake) |
| 200329 | omeprazole 40 MG Delayed Release Oral Capsule (daily, twice daily for 14 days, then daily to eight weeks) |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule (14 days) |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 310325 | ferrous sulfate 325 MG Oral Tablet (every other day) |
| 197319 | allopurinol 100 MG Oral Tablet (100 mg, then 200 mg) |
| 197320 | allopurinol 300 MG Oral Tablet |
| 197541 | colchicine 0.6 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 312615 | prednisone 20 MG Oral Tablet (five days) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 787-2, 6690-2, 777-3, 711-2 | Hemoglobin, mean cell volume, white cells, platelets, eosinophils | g/dL, fL, 10*3/uL | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 3094-0, 2160-0, 98979-8 | Urea nitrogen, creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 3084-1 | Uric acid | mg/dL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 20157-4, 20155-8, 20152-5 | FEV1 before and after bronchodilator, FEV1 percent predicted | L, % | imaging |
| 19926-5, 69970-2 | FEV1/FVC before and after bronchodilator | {ratio} | imaging |
| 96269-6 | FeNO | [ppb] | imaging |
| 19935-6 | Peak expiratory flow | L/min | imaging |
| 82668-5 | Asthma Control Test total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

The rapid urease test, the histology, the urea breath test, the urine drug test and the hepatitis B, hepatitis C and HIV screening are qualitative and are given as procedures or in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 127783003 | Spirometry |
| 314077000 | Drugs of abuse urine screening test |
| 76009000 | Esophagogastroduodenoscopy |
| 408652004 | 13C urea breath test |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

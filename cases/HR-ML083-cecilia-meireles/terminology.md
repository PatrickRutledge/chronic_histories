# Terminology — Cecília Meireles

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. LOINC codes new to this record were checked with tx.fhir.org; the others are those used and checked in earlier records of this dataset. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem at intake (a reason for the referral), resolved at the results visit | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S |
| Active problem at intake (a reason for the referral) | ICD-10-CM FY2026 | D50.9 | Iron deficiency anemia, unspecified | S |
| Active problem at intake (a reason for the referral) | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Diagnosis at the results visit | ICD-10-CM FY2026 | C16.3 | Malignant neoplasm of pyloric antrum | S; anchored to documented cancer (D) of disputed site (R) |
| Diagnosis at the results visit, resolved six weeks after surgery | ICD-10-CM FY2026 | B96.81 | Helicobacter pylori [H. pylori] as the cause of diseases classified elsewhere | S |
| Sick visit, resolved at the care-plan review | ICD-10-CM FY2026 | K91.1 | Postgastric surgery syndromes | S |
| Preventive visit | ICD-10-CM FY2026 | G62.0 | Drug-induced polyneuropathy | S |
| Care-plan review | ICD-10-CM FY2026 | E53.8 | Deficiency of other specified B group vitamins | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 402014 | omeprazole 20 MG Delayed Release Oral Tablet (over the counter, stopped at intake) |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 2274408 | 10 ML ferric derisomaltose 100 MG/ML Injection (1000 mg once) |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule |
| 1919515 | 10 ML durvalumab 50 MG/ML Injection (1500 mg every 4 weeks) |
| 1860485 | 4 ML docetaxel 20 MG/ML Injection |
| 1736781 | 20 ML oxaliplatin 5 MG/ML Injection |
| 311282 | leucovorin 10 MG/ML Injectable Solution |
| 239177 | fluorouracil 50 MG/ML Injectable Solution |
| 312086 | ondansetron 8 MG Oral Tablet |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule |
| 854235 | 0.4 ML enoxaparin sodium 100 MG/ML Prefilled Syringe |
| 309593 | vitamin B12 1 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract | Three days after intake |
| 73761001 | Colonoscopy | Same session |
| 433761009 | CT of thorax, abdomen and pelvis with contrast | Staging, before surgery, surveillance |
| 171122006, 413107006, 171121004 | Hepatitis B screening; Hepatitis C screening; HIV screening | Before treatment |
| 717722002 | Intermittent intravenous infusion of iron | Results visit |
| 450435004 | Laparoscopy and peritoneal lavage | Staging |
| 80402001 | Implantation of venous access port | Before chemotherapy |
| 441041000124100 | Nutrition counseling | Before chemotherapy |
| 1259200004 | Neoadjuvant antineoplastic chemotherapy | Cycles one to four |
| 1389079000 | Laparoscopic radical distal subtotal gastrectomy | Surgery |
| 268400002 | 12 lead ECG | Sick visit |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool | Test of cure |
| 367336001 | Chemotherapy | Cycles five to eight |
| 713603004 | Advance care planning | Preventive visit |
| 700152009 | Human papilloma virus screening | Self-collected sample |
| 24623002 | Screening mammography | After the preventive visit |
| 241686001 | Dual energy X-ray absorptiometry | After the preventive visit |

## Results (LOINC 2.81)

| Code | Display | Unit |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 2284-8 | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | Total score [AUDIT-C] | {score} |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} |
| 2039-6 | Carcinoembryonic Ag [Mass/volume] in Serum or Plasma | ng/mL |
| 24108-3 | Cancer Ag 19-9 [Units/volume] in Serum or Plasma | U/mL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 13964-2 | Methylmalonate [Moles/volume] in Serum or Plasma | umol/L |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL |
| 89247-1 | ECOG Performance Status score | {score} |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |

Qualitative results (pathology, HER2, mismatch repair, PD-L1, DPYD, hepatitis, HIV, Helicobacter pylori and HPV tests) and imaging are recorded as procedures or in note text, not as numeric observations.

# Terminology — Florentino Ameghino

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Those marked * were looked up for this record on December 21, 2026 (tx.fhir.org or RxNav); the others were carried over with their displays from earlier validated records in this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| E11.65* | Type 2 diabetes mellitus with hyperglycemia | Main problem; reason for the referral |
| E11.621* | Type 2 diabetes mellitus with foot ulcer | Right foot ulcer; resolved at four months |
| L97.511* | Non-pressure chronic ulcer of other part of right foot limited to breakdown of skin | Site and depth, paired with E11.621 |
| L03.115* | Cellulitis of right lower limb | Mild wound infection; resolved at two weeks |
| E11.42* | Type 2 diabetes mellitus with diabetic polyneuropathy | Loss of protective feeling |
| E11.51* | Type 2 diabetes mellitus with diabetic peripheral angiopathy without gangrene | Peripheral artery disease |
| E78.2* | Mixed hyperlipidemia | Intake |
| J10.1* | Influenza due to other identified influenza virus with other respiratory manifestations | Sick visit |
| Z86.31* | Personal history of diabetic foot ulcer | From the four-month review |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 860975* | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet |
| 847230* | 3 ML insulin glargine 100 UNT/ML Pen Injector |
| 309114* | cephalexin 500 MG Oral Capsule |
| 309362* | clopidogrel 75 MG Oral Tablet |
| 617311*, 259255* | atorvastatin 40 MG Oral Tablet; atorvastatin 80 MG Oral Tablet |
| 2180666* | glucagon 3 MG Nasal Powder |
| 312122* | oseltamivir 75 MG Oral Capsule |
| 198440* | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

115 Tdap; 187 zoster recombinant; 327 Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF; 189 HepB-CpG; 305 RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF; 140 Influenza, split virus, trivalent, PF.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 401191002* | Diabetic foot examination | Intake, sick visit, seven months |
| 401221002* | Ankle brachial pressure index | Intake |
| 426311001* | Plain X-ray of right foot | Intake |
| 312733004* | Debridement of foot ulcer | Intake |
| 439303004* | Application of rigid total contact leg cast | Two weeks |
| 20067007* | Ocular fundus photography | Two weeks |
| 391548002* | Glutamic acid decarboxylase antibody level | Autoantibody panel (GAD65, IA-2, ZnT8) |
| 429873004* | CT of pancreas with contrast | Six weeks |
| 772835009* | Detection of Influenza A virus using PCR - polymerase chain reaction technique | Sick visit |
| 171122006*, 413107006*, 171121004* | Hepatitis B screening; Hepatitis C screening; HIV screening | Four months |
| 104435004* | Screening for occult blood in feces | Fecal immunochemical test |
| 713603004* | Advance care planning | Preventive visit |

## Results (LOINC)

| Code | Measure | Unit |
|---|---|---|
| 4548-4, 2345-7, 97506-0* | Hemoglobin A1c, glucose, glucose management indicator | %, mg/dL, % |
| 1986-9*, 6873-4 | C-peptide, beta-hydroxybutyrate | ng/mL, mmol/L |
| 77194-9*, 77618-7* | Ankle-brachial index, toe-brachial index (right) | {ratio} |
| 9318-7*, 2132-9*, 3016-3*, 1988-5* | Urine albumin-to-creatinine ratio, vitamin B12, TSH, CRP | mg/g{creat}, pg/mL, m[IU]/L, mg/L |
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL |
| 2951-2, 2823-3, 2160-0, 98979-8 | Sodium, potassium, creatinine, eGFR | mmol/L, mg/dL, mL/min/{1.73_m2} |
| 2093-3, 2085-9, 13457-7, 2571-8, 1742-6 | Lipids and ALT | mg/dL, U/L |
| 44261-6, 55758-7, 75626-2 | PHQ-9, PHQ-2, AUDIT-C | {score} |

# Terminology — Betsi Cadwaladr

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Resolved problem | ICD-10-CM FY2026 | A04.72 | Enterocolitis due to Clostridium difficile, not specified as recurrent | S; linked to her documented 1855 diarrhea and dysentery; resolved at the two-week review |
| Resolved problem | ICD-10-CM FY2026 | N17.9 | Acute kidney failure, unspecified | S; resolved at the two-week review |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active problem | ICD-10-CM FY2026 | K21.9 | Gastro-esophageal reflux disease without esophagitis | S |
| Resolved problem | ICD-10-CM FY2026 | A04.71 | Enterocolitis due to Clostridium difficile, recurrent | S; recorded at the sick visit, resolved at the three-month review |
| Resolved problem | ICD-10-CM FY2026 | R19.7 | Diarrhea, unspecified | S; presenting symptom recorded at the three-month review, superseded at the six-month review |
| Active problem | ICD-10-CM FY2026 | K58.0 | Irritable bowel syndrome with diarrhea | S; recorded at the six-month review |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197886 | hydrochlorothiazide 12.5 MG / lisinopril 20 MG Oral Tablet (stopped at intake) |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule (stopped at intake) |
| 1111106 | fidaxomicin 200 MG Oral Tablet (10-day course, then the extended-pulsed regimen) |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet (five days) |
| 310273 | famotidine 20 MG Oral Tablet (as needed) |
| 314077 | lisinopril 20 MG Oral Tablet |
| 2636542 | fecal microbiota spores, live-brpk 30000000 UNT Oral Capsule (three days) |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule (as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2, 718-7, 777-3 | White blood cell count, hemoglobin, platelets | 10*3/uL, g/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2075-0, 2028-9 | Sodium, potassium, chloride, total carbon dioxide (bicarbonate) | mmol/L | laboratory |
| 3094-0, 2160-0, 2345-7 | Urea nitrogen, creatinine, glucose | mg/dL | laboratory |
| 98979-8 | eGFR (CKD-EPI 2021) | mL/min/{1.73_m2} | laboratory |
| 1751-7, 19123-9, 1988-5 | Albumin, magnesium, C-reactive protein | g/dL, mg/dL, mg/L | laboratory |
| 9318-7 | Urine albumin-creatinine ratio | mg/g{creat} | laboratory |
| 16935-9 | Hepatitis B surface antibody | m[IU]/mL | laboratory |
| 4548-4, 13457-7 | HbA1c, LDL cholesterol (calculated) | %, mg/dL | laboratory |
| 38445-3 | Fecal calprotectin | ug/g | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 72233-0 | Mini-Cog total score (annual wellness visit) | {score} | survey |
| 75626-2 | AUDIT-C total score (annual wellness visit) | {score} | survey |

eGFR values are calculated from the synthetic creatinine with the 2021 CKD-EPI creatinine equation for a woman of 66 (67 at the six-month review). Reference ranges are typical adult ranges chosen for the teaching record; interpretation flags follow them, and validation checks that every flag agrees with its range. The hepatitis B surface antibody range marks 10 mIU/mL as the threshold for immunity. The interferon-gamma release assay (negative), the IBS Symptom Severity Score (190 of 500), and the PREVENT 10-year risk (6.8 percent) are reported in note text because they are qualitative or have no observation coding in this record.

## Procedures, immunizations, and family history

- Stool C. difficile two-step testing (intake and sick visit): SNOMED CT 117963005 (Clostridium difficile toxin A AND B assay). Stool culture with parasite studies: SNOMED CT 104191004 (Stool culture for bacteria). Colonoscopy: SNOMED CT 73761001.
- Immunizations: CVX 187 (recombinant zoster), 115 (Tdap), 216 (PCV20), 101 (typhoid ViCPs), 52 (hepatitis A, adult; two doses), 189 (HepB-CpG; two doses), and 135 (high-dose influenza).
- No known allergy: SNOMED CT 716186003.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit, and 281038008 (geriatric annual health check) for the annual wellness visit. The services are named in plain text as HCPCS G0439 and CPT 99497; HCPCS and CPT are not used as coded values.
- Family relationships: HL7 RoleCode MTH (mother) and FTH (father).

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Cadwaladr received these diagnoses, tests, or medications during her lifetime.

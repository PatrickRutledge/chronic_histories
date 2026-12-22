# Terminology — David Livingstone

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 21 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active from intake (both_with_link); resolved at the review before departure | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S; echoes his documented bleeding from the bowels and hemorrhoids (D) |
| Active throughout (both_with_link) | ICD-10-CM FY2026 | K64.2 | Third degree hemorrhoids | S examination of his documented long-standing hemorrhoids (D); grade III at intake, grade I after banding |
| Presenting symptom at intake; resolved at the consultation visit, when giardiasis was found | ICD-10-CM FY2026 | R19.7 | Diarrhea, unspecified | S; echoes his documented chronic dysentery (D) |
| Active throughout (both_with_link); an active reason for the referral (rule 41) | ICD-10-CM FY2026 | Z86.13 | Personal history of malaria | S rendering of his documented recurrent fever (D) |
| Active throughout (both_with_link) | ICD-10-CM FY2026 | S42.352K | Displaced comminuted fracture of shaft of humerus, left arm, subsequent encounter for fracture with nonunion | S examination of his documented ununited fracture (D). S42.352K: displaced comminuted shaft fracture, left, subsequent encounter for nonunion; the bone was 'crunched into splinters' and the fracture was oblique near the deltoid insertion |
| Recorded at the consultation visit; resolved at the ten-week review | ICD-10-CM FY2026 | A07.1 | Giardiasis [lambliasis] | S |
| Recorded at the consultation visit; resolved at the five-month review | ICD-10-CM FY2026 | B65.9 | Schistosomiasis, unspecified | S; echoes the retrospective reading of schistosomiasis (R). B65.9 because serology does not give the species and no eggs were seen |
| Recorded at the sick visit; resolved at the five-month review | ICD-10-CM FY2026 | B53.0 | Plasmodium ovale malaria | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display | Note |
|---|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet | 65 mg elemental iron, every other morning |
| 581417 | psyllium 520 MG Oral Capsule | three capsules twice a day (about 3 g psyllium a day) |
| 199519 | tinidazole 500 MG Oral Tablet |  |
| 198140 | praziquantel 600 MG Oral Tablet | 2 1/4 tablets twice in one day (2,700 mg, about 43 mg/kg) |
| 904170 | primaquine phosphate 26.3 MG Oral Tablet | two tablets (30 mg base) daily for 14 days; two courses |
| 1116758 | chloroquine phosphate 500 MG Oral Tablet | 500 mg salt = 300 mg base |
| 198440 | acetaminophen 500 MG Oral Tablet |  |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet |  |
| 847731 | artemether 20 MG / lumefantrine 120 MG Oral Tablet | a full 24-tablet course carried for fever far from care |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 788-0 | Erythrocyte [DistWidth] in Blood by Automated count | % | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | % | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panels: 58410-2 CBC panel - Blood by Automated count; 24331-1 Lipid 1996 panel - Serum or Plasma.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
Qualitative results (stool PCR, ova and parasites, H. pylori antigen, Schistosoma and Strongyloides antibodies, celiac antibody, HIV and hepatitis tests, the G6PD level, malaria films and the rapid test, and the malaria PCR) are recorded in procedure text (rule 39). The G6PD level is given as normal in text, not as an observation, because its unit (U/g{Hb}) has no plain display (rule 52). Parasitemia (0.3 percent) is in text.

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 88916003 | Anoscopy | PROC-001, PROC-010 |
| 66719001 | Microbial ova-parasite examination, fecal | PROC-002, PROC-008 |
| 713026007 | Plain X-ray of humerus | PROC-003 |
| 68793005 | Serologic test | PROC-004 |
| 73761001 | Colonoscopy | PROC-005 |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract | PROC-006 |
| 174359003 | Rubber band ligation of hemorrhoid(s) | PROC-007, PROC-009 |
| 12845003 | Malaria smear | PROC-011, PROC-012 |
| 271303006 | Examination of skin | PROC-013 |
| 713603004 | Advance care planning | PROC-014 |

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 115 | Tdap | IMM-001, 2020-11-09 |
| 52 | Hep A, adult | IMM-002, 2005-06-13 |
| 101 | typhoid, ViCPs | IMM-003, 2026-08-17 |
| 175 | Rabies - IM Diploid cell culture | IMM-004, 2026-08-17 |
| 175 | Rabies - IM Diploid cell culture | IMM-005, 2026-08-24 |
| 10 | IPV | IMM-006, 2026-08-17 |
| 187 | zoster recombinant | IMM-007, 2026-08-17 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | IMM-008, 2026-08-17 |
| 187 | zoster recombinant | IMM-009, 2026-10-19 |
| 140 | Influenza, split virus, trivalent, PF | IMM-010, 2026-10-19 |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | IMM-011, 2026-10-19 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 52 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationships: HL7 v3 RoleCode FTH father, MTH mother, DAU natural daughter, SON natural son.
- Units: UCUM throughout. Doses of tablets and capsules are written as counts of the coded product (unit 1).

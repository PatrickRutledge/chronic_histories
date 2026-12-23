# Terminology — Sofonisba Anguissola

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Those marked * were looked up for this record on December 22, 2026 (tx.fhir.org or RxNav); the others were carried over with their displays from earlier validated records in this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| H54.2X21* | Low vision right eye category 2, low vision left eye category 1 | Active reason for the referral |
| R44.1* | Visual hallucinations | Presenting symptom; resolved at two weeks when the diagnosis was made |
| I10* | Essential (primary) hypertension | Chronic condition |
| Z91.81* | History of falling | Fall risk |
| Z96.1* | Presence of intraocular lens | Past cataract surgery |
| G47.00* | Insomnia, unspecified | Night waking; resolved at nine weeks |
| H35.3134* | Nonexudative age-related macular degeneration, bilateral, advanced atrophic with subfoveal involvement | From the consultation |
| H53.16* | Psychophysical visual disturbances | Charles Bonnet syndrome, nearest code; from the consultation |
| T23.232A*, X15.0XXA* | Burn of second degree of multiple left fingers (nail), not including thumb, initial encounter; Contact with hot stove (kitchen), initial encounter | Sick visit |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361* | amlodipine 5 MG Oral Tablet |
| 1049909* | diphenhydramine hydrochloride 25 MG Oral Capsule |
| 198440* | acetaminophen 500 MG Oral Tablet |
| 204754* | petrolatum 1 MG/MG Topical Ointment |

## Immunizations (CVX)

115* Tdap; 303* RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF; 135* Influenza, high-dose, trivalent, PF.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 113024001* | Assessment and interpretation of higher cerebral function, cognitive testing | Spoken cognitive screen |
| 182836005* | Review of medication | Intake |
| 414191008* | Fall risk assessment | Intake |
| 55468007* | Ocular slit lamp examination | Consultation |
| 700070005* | Optical coherence tomography of retina | Consultation |
| 1145354004* | Fundus autofluorescence imaging | Consultation |
| 38305003* | Application of dressing for second degree burn | Sick visit |
| 228653003* | Occupational therapy home visit | Nine weeks |
| 243734009* | Provision of electronic low vision aid | Nine weeks |
| 713603004* | Advance care planning | Wellness visit |

## Encounters (SNOMED CT)

390906007* Follow-up encounter; 185345009* Encounter for symptom (sick visit); 281038008* Geriatric annual health check (annual wellness visit).

## Results (LOINC)

| Code | Measure | Unit |
|---|---|---|
| 79876-9*, 79877-7* | Best-corrected visual acuity, right and left eye | {letters} |
| 79827-2*, 79828-0* | Contrast sensitivity, right and left eye | {logCS} |
| 79892-6*, 79893-4* | Intraocular pressure, right and left eye | mm[Hg] |
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR, glucose | mmol/L, mg/dL, mL/min/{1.73_m2} |
| 4548-4, 3016-3*, 2132-9*, 9318-7* | Hemoglobin A1c, TSH, vitamin B12, urine albumin-to-creatinine ratio | %, m[IU]/L, pg/mL, mg/g |
| 44261-6*, 55758-7*, 75626-2, 72514-3* | PHQ-9, PHQ-2, AUDIT-C, pain score | {score} |

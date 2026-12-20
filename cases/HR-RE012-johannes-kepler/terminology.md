# Terminology — Johannes Kepler

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | H53.8 | Other visual disturbances | S; linked to his documented polyopia after smallpox (D) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | H17.13 | Central corneal opacity, bilateral | S; linked to his documented smallpox (D) and the corneal reading (R) |
| With H17.13 and M19.241/M19.242 | ICD-10-CM FY2026 | B94.8 | Sequelae of other specified infectious and parasitic diseases | S |
| From the consultation | ICD-10-CM FY2026 | H52.213 | Irregular astigmatism, bilateral | S; linked to his documented polyopia (D) |
| Active problem | ICD-10-CM FY2026 | H52.13 | Myopia, bilateral | S; linked to his documented short sight (D) |
| From the consultation | ICD-10-CM FY2026 | H52.4 | Presbyopia | S |
| Active problem | ICD-10-CM FY2026 | M19.241 | Secondary osteoarthritis, right hand | S; linked to his documented disfigured hands (D) and osteomyelitis variolosa (R) |
| Active problem | ICD-10-CM FY2026 | M19.242 | Secondary osteoarthritis, left hand | S |
| Active problem | ICD-10-CM FY2026 | K30 | Functional dyspepsia | S; linked to his documented stomach ailments (D) |
| Sick visit, resolved at the ten-week review | ICD-10-CM FY2026 | J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 310965 | ibuprofen 200 MG Oral Tablet (stopped at intake) |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule (eight weeks) |
| 312122 | oseltamivir 75 MG Oral Capsule (five days, sick visit) |

Scleral lens care products (hydrogen peroxide disinfection, single-use preservative-free saline) are not medicines and are not coded.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 189 | HepB-CpG (dose 1 at the preventive visit, dose 2 at the six-month review) |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 79876-9 | Visual acuity best corrected Right eye by ETDRS eye chart | consultation, ten-week review, six-month review |
| 79877-7 | Visual acuity best corrected Left eye by ETDRS eye chart | consultation, ten-week review, six-month review |
| 79825-6 | Right cornea Central corneal thickness Pachymetry | consultation, ten-week review, six-month review |
| 79826-4 | Left cornea Central corneal thickness Pachymetry | consultation, ten-week review, six-month review |
| 79892-6 | Right eye Intraocular pressure | consultation |
| 79893-4 | Left eye Intraocular pressure | consultation |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | intake |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | intake |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | preventive visit |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | preventive visit |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | preventive visit |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | preventive visit |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | intake, preventive visit |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | intake, ten-week review, six-month review |
| 75626-2 | Total score [AUDIT-C] | preventive visit |

Vital signs use the nine LOINC codes of the model records. No LOINC code was found for the FIHOA hand score; it is given in text. Visual acuity is recorded in ETDRS letters with the unit {letters}; Snellen equivalents are in text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 713027003 | Plain X-ray of hand |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 55468007 | Ocular slit lamp examination |
| 252830007 | Corneal topography |
| 1303745001 | Optical coherence tomography of anterior segment of eye |
| 252886007 | Refraction assessment |
| 243742005 | Provision of scleral contact lens |
| 410157004 | Occupational therapy management |
| 772835009 | Detection of Influenza A virus using PCR - polymerase chain reaction technique |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

Every code was checked against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) or RxNav (RxNorm) on December 19, 2026.

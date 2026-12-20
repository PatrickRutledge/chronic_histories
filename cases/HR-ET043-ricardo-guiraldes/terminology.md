# Terminology — Ricardo Güiraldes

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the consultation | ICD-10-CM FY2026 | R59.0 | Localized enlarged lymph nodes | S; linked to his documented enlarged neck nodes of March 1926 (D) |
| From the consultation | ICD-10-CM FY2026 | C81.18 | Nodular sclerosis Hodgkin lymphoma, lymph nodes of multiple sites | S; linked to the Hodgkin disease of which he died (D) and its retrospective reading (R) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | D64.9 | Anemia, unspecified | S |
| Sick visit, resolved at the review after two cycles | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 1790100 | 25 ML doxorubicin hydrochloride 2 MG/ML Injection |
| 1726676 | bleomycin 30 UNT Injection |
| 239178 | vinblastine sulfate 1 MG/ML Injectable Solution |
| 1731338 | dacarbazine 200 MG Injection |
| 197582 | dexamethasone 4 MG Oral Tablet (8 mg before each dose) |
| 312086 | ondansetron 8 MG Oral Tablet |
| 198365 | prochlorperazine 10 MG Oral Tablet (as needed) |
| 312935 | sennosides, USP 8.6 MG Oral Tablet (as needed) |
| 197877 | lidocaine 25 MG/ML / prilocaine 25 MG/ML Topical Cream |
| 197397 | benzonatate 100 MG Oral Capsule (sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (two doses) |
| 189 | HepB-CpG (two doses) |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake, sick visit, after two cycles, end of chemotherapy, end of treatment |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | same |
| 731-0 | Lymphocytes [#/volume] in Blood by Automated count | same |
| 718-7 | Hemoglobin [Mass/volume] in Blood | same |
| 777-3 | Platelets [#/volume] in Blood by Automated count | same |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | intake |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | intake |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake, after two cycles, end of chemotherapy, end of treatment |
| 98979-8 | Glomerular filtration rate (CKD-EPI 2021) | same |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | intake |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | intake, after two cycles |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, after two cycles, end of chemotherapy, end of treatment |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, after two cycles |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | intake |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | intake, after two cycles, end of chemotherapy |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | intake, after two cycles, end of treatment |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | intake |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | intake, after two cycles, end of treatment |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | intake, sick visit |
| 2498-4 | Iron [Mass/volume] in Serum or Plasma | intake |
| 2500-7 | Iron binding capacity [Mass/volume] in Serum or Plasma | intake |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | intake |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | end of chemotherapy, end of treatment |
| 2093-3, 2085-9, 13457-7, 2571-8 | Lipid panel (total, HDL, calculated LDL, triglycerides) | preventive visit |
| 10230-1 | Left ventricular Ejection fraction | consultation |
| 20150-9 | FEV1 | consultation, end of chemotherapy |
| 19870-5 | Forced vital capacity [Volume] Respiratory system | consultation, end of chemotherapy |
| 19926-5 | FEV1/FVC | consultation, end of chemotherapy |
| 98130-8 | Diffusion capacity.carbon monoxide/Predicted | consultation, end of chemotherapy |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake, after two cycles, end of chemotherapy, end of treatment |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | preventive visit |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | intake |
| 75626-2 | Total score [AUDIT-C] | intake |

Panels: 58410-2 CBC panel; 24323-8 Comprehensive metabolic 2000 panel; 50190-8 Iron and Iron binding capacity panel; 57698-3 Lipid panel with direct LDL; 81459-0 Spirometry panel. Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Units: TSH is recorded in m[IU]/L, which the notes print as mIU/L. Bleomycin dose is recorded in U.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | intake, sick visit |
| 241453007 | US scan of neck | intake |
| 447412005 | Excisional biopsy of lymph node of neck | left supraclavicular node |
| 1373815000 | PET-CT using fluorodeoxyglucose (18-F) | staging, interim, end of treatment |
| 433236007 | Transthoracic echocardiography | before doxorubicin |
| 23426006 | Measurement of respiratory function | before bleomycin, after two cycles, at the end |
| 870572003 | Cryopreservation of spermatozoa | before chemotherapy |
| 80402001 | Implantation of venous access port | before chemotherapy |
| 367336001 | Chemotherapy | ABVD, four cycles |
| 441799006 | Intensity modulated radiation therapy | involved-site radiotherapy, 30 Gy |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | chronic-care visits after intake |
| 185345009 | Encounter for symptom | sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | preventive visit |
| 716186003 | No known allergy | allergy assertion |

Codes were checked against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm) on December 19, 2026.

# Terminology — Karen Blixen

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 29, 2026 (tx.fhir.org, or RxNav for RxNorm). The family relationship codes are HL7 v3 RoleCode, copied from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R63.4 | Abnormal weight loss |
| E43 | Unspecified severe protein-calorie malnutrition |
| R10.13 | Epigastric pain |
| D50.9 | Iron deficiency anemia, unspecified |
| E87.6 | Hypokalemia |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| Z86.19 | Personal history of other infectious and parasitic diseases |
| K59.00 | Constipation, unspecified |
| K25.7 | Chronic gastric ulcer without hemorrhage or perforation |
| Z79.899 | Other long term (current) drug therapy |
| R11.2 | Nausea with vomiting, unspecified |
| R19.5 | Other fecal abnormalities |
| M81.0 | Age-related osteoporosis without current pathological fracture |

The black stools from bismuth also carry SNOMED CT 267055007, Black feces. K92.1 (melena) is not used, because there was no bleeding.

Coders may add B96.81 (Helicobacter pylori as the cause of diseases classified elsewhere) to the ulcer and Z68.1 (BMI 19.9 or less, adult) to the malnutrition; the record gives both in text only. Z86.19 is used for syphilis in the past; the codes for latent or late syphilis would claim an active infection. Z79.899 is used for the laxatives and not F55.2 (abuse of laxatives); sources.md gives the reason. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 308753 | bisacodyl 5 MG Delayed Release Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 312515 | potassium chloride 1.33 MEQ/ML Oral Solution |
| 313323 | thiamine 100 MG Oral Tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule |
| 200329 | omeprazole 40 MG Delayed Release Oral Capsule |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 198030 | 24 HR nicotine 0.875 MG/HR Transdermal System |
| 198029 | 24 HR nicotine 0.583 MG/HR Transdermal System |
| 198031 | 24 HR nicotine 0.292 MG/HR Transdermal System |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 705824 | 100 ML zoledronic acid 0.05 MG/ML Injection |

The potassium solution is dosed in mL (15 mL holds 20 mEq), which has a plain UCUM display. The nicotine patches use the route "topical", as in earlier records, because the generator cannot print "transdermal".

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 40675008 | Serologic test for syphilis |
| 418023006 | CT of chest, abdomen and pelvis |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 104435004 | Screening for occult blood in feces |
| 73761001 | Colonoscopy |
| 312681000 | Bone density scan |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

HCPCS G0439 and G0009 and CPT 99497 and 82272 appear only as plain text. Family relationships use FTH and MTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 3094-0 | Urea nitrogen (BUN) | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 2777-1 | Phosphate | Phosphate [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 72514-3 | Pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 62292-8 | Vitamin D (25-hydroxy) | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age, and creatinine clearance by the Cockcroft-Gault formula with actual weight. The syphilis tests, the rapid test for Helicobacter pylori, the bone density T-scores and the Mini-Cog are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, TSH in m[IU]/L and scores in {score}.

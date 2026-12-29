# Terminology — Kadambini Ganguly

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All diagnosis, medicine and vaccine codes, the procedure and encounter codes, and the aldosterone, renin, lipoprotein(a), bicarbonate and heart ultrasound codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other result codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I10 | Essential (primary) hypertension |
| E87.6 | Hypokalemia |
| E78.00 | Pure hypercholesterolemia, unspecified |
| E26.09 | Other primary hyperaldosteronism |
| I15.2 | Hypertension secondary to endocrine disorders |
| S39.012A | Strain of muscle, fascia and tendon of lower back, initial encounter |
| E87.5 | Hyperkalemia |

I10 and E87.6 stand for what was known at intake and are resolved at the second visit, when the cause is found (E26.09 and I15.2). E26.01 (Conn's syndrome) is not used, because no adenoma has been shown. The thickened heart muscle is written in the display of I15.2 and has no code of its own. S39.012A is the initial encounter for the back strain. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 310798 | hydrochlorothiazide 25 MG Oral Tablet |
| 308135 | amlodipine 10 MG Oral Tablet |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet |
| 313096 | spironolactone 25 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198223 | spironolactone 50 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 40701008 | Echocardiography |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396, 99497 and 90471 appear only as plain text in the preventive visit. The allergy entry uses SNOMED CT 716186003 (No known allergy).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2028-9 | Bicarbonate (total CO2) | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 43583-4 | Lipoprotein(a) | Lipoprotein a [Moles/volume] in Serum or Plasma | nmol/L |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 1763-2 | Aldosterone (seated, morning, immunoassay) | Aldosterone [Mass/volume] in Serum or Plasma | ng/dL |
| 30895-7 | Direct renin concentration (seated, morning) | Renin [Units/volume] in Plasma | m[IU]/L |
| 18043-0 | Left ventricular ejection fraction | Left ventricular Ejection fraction by US | % |
| 77897-7 | Left ventricular mass index | Left ventricular Myocardial mass/Body surface area [Mass/Area] by US 2D | g/m2 |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record, with these exceptions. The aldosterone limit of 10 ng/dL and the renin limit of 8.2 mU/L are the Endocrine Society's cut points for a screen, not normal ranges. The ejection fraction (54 to 74 percent) and left ventricular mass index (43 to 95 g/m2) limits are those of the American Society of Echocardiography for women. The lipoprotein(a) limit of 125 nmol/L comes from the CMID hyperlipidemia monograph. eGFR (CKD-EPI 2021) is calculated from the record's own values. The aldosterone-to-renin ratio is given in text, in pmol/L to mU/L (18.4 ng/dL is 510 pmol/L; 510 divided by 2.9 is 176). Qualitative results and the bone density T-score are in text. Units without a plain UCUM display follow earlier records: eGFR in mL/min/{1.73_m2}, scores in {score}, renin and TSH in m[IU]/L (the same as mU/L). Potassium chloride doses are in meq.

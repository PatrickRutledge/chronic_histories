# Terminology — Suzanne Lenglen

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up for this record on December 30, 2026 (tx.fhir.org or RxNav), except the common vital-sign and basic laboratory codes, which were checked for earlier records of this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| D61.818 | Other pancytopenia | Low counts of red cells |
| D51.0 | Vitamin B12 deficiency anemia due to intrinsic factor deficiency | Pernicious anemia |
| K14.0 | Glossitis | Sore |
| K29.40 | Chronic atrophic gastritis without bleeding | Autoimmune gastritis limited to the body of the stomach |
| D50.8 | Other iron deficiency anemias | Iron deficiency anemia |
| A37.00 | Whooping cough due to Bordetella pertussis without pneumonia | Whooping cough |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 309594 | vitamin B12 1 MG/ML Injectable Solution | Cyanocobalamin (vitamin B12) 1,000 micrograms (1 mg) into the muscle three times a week for two weeks; Cyanocobalamin (vitamin B12) 1,000 micrograms (1 mg) into the muscle every two weeks; Cyanocobalamin (vitamin B12) 1,000 micrograms (1 mg) into the muscle once a month for life |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Ferrous sulfate 325 mg tablet (65 mg of iron) |
| 308460 | azithromycin 250 MG Oral Tablet | Azithromycin 250 mg tablets; Azithromycin 250 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine (tetanus |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 104130000 | Peripheral blood smear examination, light microscopy | Blood film read by the laboratory's blood pathologist |
| 167252002 | Urine pregnancy test | Urine pregnancy test |
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 74261006 | Intrinsic factor antibody measurement | Intrinsic factor antibody |
| 171121004 | HIV screening | HIV screening test |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract | Upper endoscopy with five biopsies in two separate jars |
| 871553007 | Detection of SARS-CoV-2 antigen | Rapid nose-swab test for COVID-19 |
| 118089005 | Influenza A and B virus antigen assay | Rapid nose-swab test for influenza A and B |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | Red cell size (MCV), fL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | Neutrophils, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 60474-4 | Reticulocytes [#/volume] in Blood by Automated count | Reticulocytes (new red cells), 10*3/uL |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | Lactate dehydrogenase (LDH), U/L |
| 4542-7 | Haptoglobin [Mass/volume] in Serum or Plasma | Haptoglobin, mg/dL |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 5902-2 | Prothrombin time (PT) | Prothrombin time, s |
| 3255-7 | Fibrinogen [Mass/volume] in Platelet poor plasma by Coagulation assay | Fibrinogen, mg/dL |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 2284-8 | Folate [Mass/volume] in Serum or Plasma | Folate, ng/mL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | Transferrin saturation, % |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 46128-5 | Tissue transglutaminase IgA Ab [Units/volume] in Serum by Immunoassay | Tissue transglutaminase IgA (celiac test), U/mL |
| 13964-2 | Methylmalonate [Moles/volume] in Serum or Plasma | Methylmalonic acid, umol/L |

## Vital signs (LOINC)

| Code | Display | Use |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma.

The gene test for whooping cough is given in the note text, because no SNOMED CT procedure code for it was found. GAD-2 and AUDIT-C scores and the corrected QT interval are also given in text.

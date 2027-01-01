# Terminology — Rudyard Kipling

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R10.13 | Epigastric pain | Burning pain in the upper abdomen |
| D50.9 | Iron deficiency anemia, unspecified | Iron deficiency anemia |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated | Cigarette smoking |
| M54.31 | Sciatica, right side | Back pain with sciatica on the right |
| Z79.1 | Long term (current) use of non-steroidal anti-inflammatories (NSAID) | Naproxen twice a day for a year |
| K26.7 | Chronic duodenal ulcer without hemorrhage or perforation | Duodenal ulcer |
| B96.81 | Helicobacter pylori [H. pylori] as the cause of diseases classified elsewhere | Helicobacter pylori infection of the stomach |
| J06.9 | Acute upper respiratory infection, unspecified | Common cold |
| Z87.11 | Personal history of peptic ulcer disease | Past duodenal ulcer |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 849574 | naproxen sodium 220 MG Oral Tablet | Naproxen sodium 220 mg tablet |
| 308761 | bismuth subsalicylate 262 MG Chewable Tablet | Bismuth subsalicylate 262 mg chewable tablet |
| 308907 | calcium carbonate 500 MG Chewable Tablet | Calcium carbonate 500 mg chewable tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule | Omeprazole 20 mg delayed-release capsule |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule | Bismuth subcitrate 140 mg |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Ferrous sulfate 325 mg (65 mg iron) tablet |
| 636671 | varenicline 0.5 MG Oral Tablet | Varenicline 0.5 mg tablet |
| 636676 | varenicline 1 MG Oral Tablet | Varenicline 1 mg tablet |
| 1536840 | aspirin 325 MG / chlorpheniramine maleate 2 MG / phenylephrine bitartrate 7.8 MG Effervescent Oral Tablet | Effervescent cold tablet with aspirin 325 mg |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine (PCV20) |
| 187 | zoster recombinant | Shingles vaccine (recombinant) |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 391475007 | Celiac disease screen | Blood test for celiac disease (tissue transglutaminase IgA |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract | Endoscopy of the esophagus |
| 168384005 | CLO test for helicobacter pylori | Rapid urease test on stomach samples for Helicobacter pylori |
| 73761001 | Colonoscopy | Colonoscopy to the end of the large bowel |
| 164791003 | Helicobacter pylori breath test | Urea breath test for Helicobacter pylori |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 713603004 | Advance care planning | Advance care planning conversation |
| 698356002 | Abdominal aortic aneurysm screening | Ultrasound of the abdominal aorta |
| 713548006 | Low dose computed tomography of thorax | Low-dose CT of the chest |
| 104435004 | Screening for occult blood in feces | Stool test for hidden blood |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

Family relationships (HL7 v3 RoleCode): FTH father; MTH mother; MUNCLE maternal uncle; MAUNT maternal aunt.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Pain (0 to 10), {score} |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | MCV, fL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | Transferrin saturation, % |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | Urea nitrogen (BUN), mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |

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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

The breath test, the urease test, the celiac test, the stool test and the hepatitis C test have a word as their result. They are recorded as procedures; see the Editorial resolutions in sources.md. The dose of the ulcer capsules is counted in capsules.

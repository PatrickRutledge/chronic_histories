# Terminology — Sister Nivedita

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on January 1, 2027 (tx.fhir.org or RxNav, or the dataset's own copy of earlier checks for the common laboratory and vital-sign codes).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| A09 | Infectious gastroenteritis and colitis, unspecified | Bloody diarrhea with fever for four days |
| E86.0 | Dehydration | Dried out by fever and diarrhea |
| E87.6 | Hypokalemia | Low potassium from the diarrhea |
| Z86.13 | Personal history of malaria | Malaria in the past |
| Z77.111 | Contact with and (suspected) exposure to water pollution | Works for weeks at a time in villages where the water is often unsafe |
| A03.1 | Shigellosis due to Shigella flexneri | Bacillary dysentery from Shigella flexneri |
| M25.461 | Effusion, right knee | Swollen right knee without an injury |
| M02.161 | Postdysenteric arthropathy, right knee | Arthritis of the right knee set off by the dysentery (reactive arthritis) |
| R19.7 | Diarrhea, unspecified | Soft stools two or three times a day since the dysentery |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 309309 | ciprofloxacin 500 MG Oral Tablet | Ciprofloxacin 500 mg tablet |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule | Loperamide 2 mg capsule |
| 1665046 | ceftriaxone 2000 MG Injection | Ceftriaxone 2 g into a vein |
| 248656 | azithromycin 500 MG Oral Tablet | Azithromycin 500 mg tablet; Azithromycin 500 mg tablets |
| 198014 | naproxen 500 MG Oral Tablet | Naproxen 500 mg tablet |
| 198013 | naproxen 250 MG Oral Tablet | Naproxen 250 mg tablet |
| 864675 | atovaquone 250 MG / proguanil hydrochloride 100 MG Oral Tablet | Atovaquone-proguanil 250 mg/100 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 52 | Hep A, adult | Hepatitis A vaccine |
| 115 | Tdap | Tdap vaccine |
| 03 | MMR | Measles |
| 101 | typhoid, ViCPs | Typhoid vaccine by injection |
| 134 | Japanese Encephalitis IM | Japanese encephalitis vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 12845003 | Malaria smear | Malaria smear and rapid test in the clinic; Malaria smears in the hospital on the second and third day |
| 167254001 | Urine pregnancy test negative | Urine pregnancy test |
| 32485007 | Hospital admission | Admission to the hospital by ambulance for bloody diarrhea with fever; Admission to the hospital to watch the swollen knee |
| 30088009 | Blood culture | Two blood cultures |
| 117028002 | Stool culture | Stool culture from the hospital's swab; Stool culture for the health department |
| 879795002 | Arthrocentesis of joint of knee | Fluid taken from the right knee in the hospital |
| 55468007 | Ocular slit lamp examination | Eye examination with the slit lamp |
| 713603004 | Advance care planning | Advance care planning conversation |
| 24623002 | Screening mammography | Screening mammogram of both breasts |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | Bicarbonate (total CO2), mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, random, mg/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | Sedimentation rate (ESR), mm/h |
| 38445-3 | Calprotectin [Mass/mass] in Stool | Stool calprotectin, ug/g |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |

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

Results that are positive or negative (stool gene test, cultures, malaria tests) are procedures or note text, not numeric observations. The joint fluid, standing blood pressure and the tests done only in the hospital are given in text. The combined malaria tablet is dosed in tablets, because it holds two medicines.

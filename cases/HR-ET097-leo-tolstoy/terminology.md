# Terminology — Leo Tolstoy

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| I82.412 | Acute embolism and thrombosis of left femoral vein | Blood clot in the deep veins of the left leg |
| I82.432 | Acute embolism and thrombosis of left popliteal vein | Blood clot in the deep veins of the left leg |
| R06.09 | Other forms of dyspnea | Short of breath on one hill |
| S00.03XA | Contusion of scalp, initial encounter | Bruise of the scalp after a fall from a horse |
| V80.010A | Animal-rider injured by fall from or being thrown from horse in noncollision accident, initial encounter | Bruise of the scalp after a fall from a horse |
| M79.605 | Pain in left leg | Ache in the left leg after long rides |
| E53.8 | Deficiency of other specified B group vitamins | Vitamin B12 deficiency after many years without meat |
| Z79.01 | Long term (current) use of anticoagulants | Long-term treatment with a blood thinner |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 1364445 | apixaban 5 MG Oral Tablet | Apixaban 5 mg tablet |
| 309593 | vitamin B12 1 MG Oral Tablet | Vitamin B12 (cyanocobalamin) 1 mg tablet |
| 1364435 | apixaban 2.5 MG Oral Tablet | Apixaban 2.5 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine (PCV21) |
| 115 | Tdap | Tetanus |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | Respiratory syncytial virus (RSV) vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 312725000 | Duplex ultrasonography of veins of lower limb | Ultrasound of both legs; Ultrasound of the left leg |
| 16332841000119106 | CT angiography of pulmonary artery with contrast | CT scan of the lung arteries with contrast |
| 27171005 | Urinalysis | Urine dipstick |
| 429858000 | CT of head and neck | CT scan of the head and neck without contrast |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |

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

V80.010A is always read with the code of the injury before it. Z79.01 is read with the clot codes.

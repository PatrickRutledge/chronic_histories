# Terminology — Robert Wadlow

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up for this record on December 30, 2026 (tx.fhir.org or RxNav), except the nine vital-sign codes and the two panel codes, which were carried over from earlier records of this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| E22.0 | Acromegaly and pituitary gigantism | Pituitary gigantism |
| L97.511 | Non-pressure chronic ulcer of other part of right foot limited to breakdown of skin | Pressure sore from walking on a numb foot |
| R20.0 | Anesthesia of skin | Loss of feeling in both feet and lower legs |
| M21.371 | Foot drop, right foot | Dropped right foot |
| G63 | Polyneuropathy in diseases classified elsewhere | Nerve damage in both legs (polyneuropathy) from growth hormone excess |
| D35.2 | Benign neoplasm of pituitary gland | Pituitary tumor that makes growth hormone |
| G47.33 | Obstructive sleep apnea (adult) (pediatric) | Obstructive sleep apnea |
| E23.0 | Hypopituitarism | Low testosterone because the tumor presses on the gland |
| G56.03 | Carpal tunnel syndrome, bilateral upper limbs | Carpal tunnel syndrome in both hands |
| S90.521A | Blister (nonthermal), right ankle, initial encounter | Blister on the outer side of the right ankle from a new brace |
| L03.115 | Cellulitis of right lower limb | Mild skin infection (cellulitis) around the ankle blister |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 309114 | cephalexin 500 MG Oral Capsule | Cephalexin 500 mg capsules |
| 749817 | 0.3 ML lanreotide 300 MG/ML Prefilled Syringe | Lanreotide 90 mg prefilled syringe |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 165 | HPV9 | HPV vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 312733004 | Debridement of foot ulcer | Wound under the right big toe cleaned and hard skin cut away |
| 439303004 | Application of rigid total contact leg cast | Total contact cast |
| 426311001 | Plain X-ray of right foot | X-ray of the right foot |
| 446841001 | Ankle brachial pressure index | Ankle and arm blood pressures compared |
| 60554003 | Polysomnography | Overnight sleep study on an extended bed |
| 40701008 | Echocardiography | Heart ultrasound |
| 51110005 | Nerve conduction study | Nerve tests |
| 433132000 | MRI of pituitary fossa with contrast | MRI of the pituitary with contrast |
| 86944008 | Visual field study | Field of vision test |
| 29303009 | Electrocardiographic procedure | Electrocardiogram; Electrocardiogram on lanreotide |
| 428603007 | Plain X-ray of hand and wrist for bone age | X-ray of the left hand and wrist |
| 79841006 | Genetic counseling | Genetic counseling before and after a blood test for changes linked to early growth hormone excess |
| 1149128008 | Endoscopic endonasal transsphenoidal partial excision of neoplasm of pituitary gland | Pituitary surgery through the nose |
| 1290451006 | Plain X-ray of ankle and foot | X-ray of the right ankle |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 2484-4 | Insulin-like growth factor-I [Mass/volume] in Serum or Plasma | IGF-1, ng/mL |
| 2963-7 | Somatotropin [Mass/volume] in Serum or Plasma | Growth hormone, at rest and fasting, ng/mL |
| 2842-3 | Prolactin [Mass/volume] in Serum or Plasma | Prolactin, ng/mL |
| 2986-8 | Testosterone [Mass/volume] in Serum or Plasma | Testosterone, morning, ng/dL |
| 10501-5 | Lutropin [Units/volume] in Serum or Plasma | Luteinizing hormone (LH), m[IU]/mL |
| 3024-7 | Thyroxine (T4) free [Mass/volume] in Serum or Plasma | Free thyroxine (free T4), ng/dL |
| 2143-6 | Cortisol [Mass/volume] in Serum or Plasma | Cortisol, 8 in the morning, ug/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 1558-6 | Fasting glucose [Mass/volume] in Serum or Plasma | Glucose, fasting, mg/dL |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |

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

GAD-2 and AUDIT-C scores, the sleep-study count, the nylon-thread test and the genetic result are given in the note text only. The genetic blood test is coded as genetic counseling, because no plain SNOMED CT code for the two tests was found.

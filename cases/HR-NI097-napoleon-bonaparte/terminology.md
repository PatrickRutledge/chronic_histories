# Terminology — Napoleon Bonaparte

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 30, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R10.13 | Epigastric pain | Stomach pain after meals for three months |
| D50.9 | Iron deficiency anemia, unspecified | Iron deficiency anemia |
| Z80.0 | Family history of malignant neoplasm of digestive organs | Family history |
| K25.7 | Chronic gastric ulcer without hemorrhage or perforation | Gastric ulcer |
| B96.81 | Helicobacter pylori [H. pylori] as the cause of diseases classified elsewhere | Helicobacter pylori infection of the stomach |
| K31.A11 | Gastric intestinal metaplasia without dysplasia, involving the antrum | Intestinal metaplasia of the stomach lining |
| K64.0 | First degree hemorrhoids | Internal hemorrhoids |
| R19.5 | Other fecal abnormalities | Black stools from the bismuth in his treatment |
| R11.0 | Nausea | Nausea and flushing after wine taken with metronidazole |
| C16.3 | Malignant neoplasm of pyloric antrum | Early stomach cancer |
| Z85.028 | Personal history of other malignant neoplasm of stomach | Early stomach cancer completely removed through the endoscope |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 200329 | omeprazole 40 MG Delayed Release Oral Capsule | Omeprazole 40 mg capsule |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule | Omeprazole 20 mg capsule |
| 1294619 | bismuth subcitrate 140 MG / metronidazole 125 MG / tetracycline hydrochloride 125 MG Oral Capsule | Bismuth subcitrate 140 mg |
| 310325 | ferrous sulfate 325 MG Oral Tablet | Ferrous sulfate 325 mg tablet (65 mg of iron) |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 189 | HepB-CpG | Hepatitis B vaccine (Heplisav-B) |
| 115 | Tdap | Tetanus |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract | Upper endoscopy with biopsies; Second upper endoscopy with image enhancement; Third upper endoscopy |
| 73761001 | Colonoscopy | Colonoscopy in the same session |
| 104435004 | Screening for occult blood in feces | Stool test for hidden blood |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool | Helicobacter pylori antigen in stool |
| 1389238006 | Endoscopic submucosal dissection of stomach | Endoscopic submucosal dissection |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 171121004 | HIV screening | HIV antigen and antibody test |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | MCV, fL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | Ferritin, ng/mL |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | Transferrin saturation, % |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | Urea nitrogen (BUN), mg/dL |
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

B96.81 names the bacterium behind the ulcer and is always read with the ulcer code. The cancer is coded to the pyloric antrum (C16.3) until the tissue report showed complete removal, and as a past cancer (Z85.028) from then on.

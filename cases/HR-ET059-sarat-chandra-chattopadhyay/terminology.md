# Terminology — Sarat Chandra Chattopadhyay

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 21 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting mass at intake; resolved at the diagnosis visit | ICD-10-CM FY2026 | R19.06 | Epigastric swelling, mass or lump | S |
| Intake; active throughout; active reason for the referral (rule 41) | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| Intake | ICD-10-CM FY2026 | F11.20 | Opioid dependence, uncomplicated | S; his long opium habit is documented (D) |
| Intake | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S; echoes his documented bleeding piles |
| Intake | ICD-10-CM FY2026 | K64.2 | Third degree hemorrhoids | S; bleeding piles documented (D), grade synthetic |
| Intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; tobacco use documented (D) |
| Intake | ICD-10-CM FY2026 | M54.9 | Dorsalgia, unspecified | S; back pain documented (D) |
| Recorded at the diagnosis visit | ICD-10-CM FY2026 | B18.1 | Chronic viral hepatitis B without delta-agent | S |
| Recorded at the diagnosis visit | ICD-10-CM FY2026 | K74.60 | Unspecified cirrhosis of liver | S |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | C22.0 | Liver cell carcinoma | S; linked to the documented cancer of the liver, whose type is not known |
| Recorded at the sick visit; resolved at the eight-week visit | ICD-10-CM FY2026 | T81.41XA | Infection following a procedure, superficial incisional surgical site, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray (4 mg per spray) |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 485434 | entecavir 0.5 MG Oral Tablet |
| 1010604 | buprenorphine 8 MG / naloxone 2 MG Sublingual Film |
| 1435169 | 15 ML ferric carboxymaltose 50 MG/ML Injection |
| 198030 | 24 HR nicotine 0.875 MG/HR Transdermal System (21 mg patch; route entered as topical) |
| 198029 | 24 HR nicotine 0.583 MG/HR Transdermal System (14 mg patch; route entered as topical) |
| 198031 | 24 HR nicotine 0.292 MG/HR Transdermal System (7 mg patch; route entered as topical) |
| 359818 | nicotine 4 MG Oral Lozenge |
| 309114 | cephalexin 500 MG Oral Capsule |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 751-8, 777-3 | Hemoglobin, MCV, white cell count, neutrophils, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin saturation | ng/mL, % | laboratory |
| 1834-1 | Alpha-fetoprotein | ng/mL | laboratory |
| 42595-9 | Hepatitis B virus DNA | [IU]/mL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 89247-1 | ECOG performance status | {score} | survey |
| 55758-7, 44261-6, 70274-6 | PHQ-2, PHQ-9, GAD-7 total scores | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 45036003 | Ultrasonography of abdomen |
| 431839003 | MRI of liver with contrast |
| 868213000 | CT of chest and upper abdomen with contrast |
| 441491005 | Ultrasound elastography of liver |
| 76009000 | Esophagogastroduodenoscopy |
| 73761001 | Colonoscopy |
| 29303009 | Electrocardiographic procedure |
| 433236007 | Transthoracic echocardiography |
| 736758005 | Laparoscopic excision of lateral segment of left lobe of liver |
| 177694006 | Incision and drainage of wound |
| 174359003 | Rubber band ligation of hemorrhoid(s) |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 52 | Hep A, adult |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (preventive_adult) |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH, MTH, SON | father, mother, natural son |

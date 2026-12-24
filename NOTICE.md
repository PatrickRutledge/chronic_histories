# Third-party notices

The repository licenses ([LICENSE](LICENSE)) cover the project's own work. The following material belongs to others and stays under its owners' terms.

## Code systems

Records contain codes and display names from external terminologies. Their inclusion does not grant any license to the terminologies themselves.

- **LOINC.** Copyright Regenstrief Institute, Inc. Used under the LOINC license, <https://loinc.org/license/>.
- **SNOMED CT.** Copyright SNOMED International. Use outside member countries, or without a national license, may require a license from SNOMED International.
- **CPT.** Copyright American Medical Association. Commercial use of CPT codes and descriptors requires a license from the AMA.
- **RxNorm.** U.S. National Library of Medicine. Some source vocabularies carry their own terms.
- **ICD-10-CM** (CDC/NCHS) and **CVX** (CDC) are U.S. government works.
- **HL7 code systems and value sets** are used under HL7 terms, <https://terminology.hl7.org/license.html>.

## Historical sources

Each case's `sources.md` and `case.json` cite the material used. Short quotations and facts are used for scholarship and teaching. U.S. National Park Service pages are U.S. government works. Journal articles, books, and news pieces remain under their publishers' copyright and are cited, not reproduced.

## Photographs

The photographs in `assets/people/`, used on `start.html`, `more-than.html` and `assets/more-than-preview.jpg`, come from Wikimedia Commons, where they are marked as public domain. They are cropped and resized, and are not covered by the repository licenses. `assets/people/credits.json` lists the photographer and source page of each.

## Portraits of the patients

The pictures in `assets/portraits/`, shown on the index and record pages and linked from `Patient.photo` in the FHIR and IPS files, come from Wikimedia Commons, except Michihiko Hachiya's, which comes from the Library of Congress. They are cropped and resized, and are not covered by the repository licenses. Most are public domain. The others are under Creative Commons licenses (CC0, CC BY and CC BY-SA), the Government Open Data License - India or similar terms, and the cropped copies of CC BY-SA pictures stay under the same CC BY-SA license. `assets/portraits/credits.json` lists the creator, license and source page of each; keep that credit with any picture you reuse. Pictures of people who lived before photography may be later or imagined likenesses.

## Validation tools

`scripts/install_validators.ps1` downloads the HL7 CDA schema and C-CDA Schematron, the ISO Schematron skeleton, Saxon-HE, and the HL7 FHIR Validator into `.work/validators/`. They are not redistributed in this repository and remain under their own licenses.

## Real names

Records are anchored on deceased historical figures and are explicitly synthetic. Names are used for historical illustration and do not imply endorsement by any person, estate, or institution.

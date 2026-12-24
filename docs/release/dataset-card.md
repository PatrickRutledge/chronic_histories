---
license: cc-by-nc-4.0
language:
- en
pretty_name: "Chronos Archive: The Human Record (preview)"
size_categories:
- n<1K
tags:
- medical
- synthetic
- ehr
- fhir
- c-cda
- history
configs:
- config_name: manifest
  data_files: manifest.csv
---

# Chronos Archive: The Human Record (preview {{version}})

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**
>
> The visits, results, medications and notes are invented for teaching. They are not medical advice and not a claim about what any person had.

**This is a preview of unreviewed drafts.** No record has completed clinical, provenance or safe-messaging review. It is published early so that people can use it, find what is wrong, and help review it.

{{records}} synthetic modern clinical records, each anchored on a deceased historical figure imagined as a present-day patient. Every clinical statement is graded as documented (`D`), a retrospective interpretation (`R`) or synthetic (`S`), and historical claims link to their sources.

- Browse the records: <https://patrickrutledge.github.io/chronic_histories/>
- Source, schema and generators: <https://github.com/PatrickRutledge/chronic_histories>

## Help review it

Clinicians, historians and careful readers can help without writing code. A free GitHub account is enough.

1. Pick a record on the [site](https://patrickrutledge.github.io/chronic_histories/).
2. Use its **Report a problem** button, or comment at the bottom of the page. A source for the correction helps.
3. Or weigh in on the [open judgment calls](https://github.com/PatrickRutledge/chronic_histories/issues?q=is%3Aissue+is%3Aopen+label%3Aclinical-review).

Corrections go into later versions.

## Files

- `chronos-archive-{{version}}.zip`: all {{records}} records in modern dates.
- `chronos-archive-{{version}}-true-date.zip`: {{true_date}} of the same records with the synthetic events moved into the person's lifetime. Their modern codes and treatments are anachronistic there. People born before 1 CE have no such version.
- `manifest.csv`: one row per record, with demographics, active problems, flags and review status.
- `SHA256SUMS`: checksums.

Each record folder holds:

| File | Content |
|---|---|
| `case.json` | The canonical record. Everything under `generated/` is built from it. |
| `sources.md`, `terminology.md` | Sources, editorial decisions and coding notes |
| `generated/fhir-bundle.json` | FHIR R4 bundle, US Core 6.1.0 |
| `generated/ips-bundle.json` | International Patient Summary, HL7 IPS 2.0.1 |
| `generated/ccda.xml`, `generated/ccda/` | C-CDA R2.1 summary, and one document per event |
| `generated/notes/` | Clinical notes in Markdown |
| `generated/provenance.csv` | Evidence grade and linked claims for each clinical element |
| `generated/conformance/summary.json` | Validator results |

## What is left out

The working set has {{working_set}} records. The {{left_out}} whose subjects died after 1990 need extra review and are not in this preview. The HTML pages and the pictures on the project site are not included either.

## Limits

- The figures were chosen for teaching value and are not a sample of any population. Do not use the records to estimate how common a condition is.
- Sex: {{sex}}. {{american}} of {{records}} are American.
- Era: {{era}}.
- Diagnoses proposed for historical people are contested. The modern diagnosis in a record is a teaching construct.
- The files pass the C-CDA, FHIR R4, US Core and IPS validators. That shows structure, not clinical accuracy.
- The records and code were drafted with an AI assistant (Claude).

Do not use the records for clinical decisions, present them as real, or remove the synthetic banner.

## License

Data and documentation are under CC BY-NC 4.0. The schema is under the MIT License. Commercial use of the data, including training or evaluating a commercial AI model, needs a separate license: see `COMMERCIAL-USE.md` in the archive or the repository.

Codes and their descriptions belong to their owners and are not covered by these licenses. See `NOTICE.md`.

- This material contains content from LOINC (<https://loinc.org>). LOINC is copyright Regenstrief Institute, Inc. and the LOINC Committee, and is available at no cost under the license at <https://loinc.org/license>. LOINC® is a registered United States trademark of Regenstrief Institute, Inc.
- This material includes SNOMED Clinical Terms® (SNOMED CT®), which is used by permission of SNOMED International. All rights reserved. SNOMED CT® was originally created by the College of American Pathologists. SNOMED and SNOMED CT are registered trademarks of SNOMED International. Use outside its member countries may need a license from SNOMED International.
- CPT is copyright American Medical Association. All rights reserved. CPT is a registered trademark of the American Medical Association.

## Cite

Rutledge, P. (2026). *Chronos Archive: The Human Record* (version {{version}}, preview) [Data set]. Aether Forge.

The repository's `CITATION.cff` has the same details for reference managers.

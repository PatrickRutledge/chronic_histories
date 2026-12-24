# Publishing a dataset version

Zenodo holds the citable copy and gives it a DOI. Hugging Face holds a second copy that links to that DOI.

## Build the package

1. Set `version` and `date-released` in [CITATION.cff](../../CITATION.cff), and give the version its section in [CHANGELOG.md](../../CHANGELOG.md). Commit both.
2. Run `python -I scripts/build_release.py --version 0.3.0`. It reads the commit, not the working folder, and writes to `.work/release/0.3.0/`.

The script leaves out records flagged `recent_death` in `manifest.csv`. It stops if a record lacks a current conformance pass, a required file or the synthetic banner. The wording of the package README is in [dataset-card.md](dataset-card.md); the script fills in the counts.

## Zenodo

Upload the files by hand. **Do not switch on Zenodo's GitHub integration:** it archives the whole repository, including the records this package leaves out.

Upload the two zip files, `manifest.csv`, `README.md` and `SHA256SUMS`, then fill in:

| Field | Value |
|---|---|
| Resource type | Dataset |
| Title | Chronos Archive: The Human Record (preview, unreviewed drafts) |
| Creator | Rutledge, Pat; affiliation Aether Forge |
| Version | 0.3.0 |
| License | Creative Commons Attribution Non Commercial 4.0 International |
| Language | English |
| Keywords | synthetic data; electronic health records; FHIR; C-CDA; International Patient Summary; medical history |
| Related identifiers | "Is supplemented by" `https://github.com/PatrickRutledge/chronic_histories`; "Is documented by" `https://patrickrutledge.github.io/chronic_histories/` |

Description:

> SYNTHETIC RECORDS, NOT REAL MEDICAL RECORDS. A preview of unreviewed drafts: 259 synthetic modern clinical records, each anchored on a deceased historical figure imagined as a present-day patient. Each record comes as canonical JSON, FHIR R4 (US Core), an International Patient Summary, C-CDA R2.1 and clinical notes. Every clinical statement is graded as documented, retrospective or synthetic, and historical claims link to their sources. The visits, results and medications are invented for teaching and testing. They are not medical advice and not a claim about what any person had.
>
> No record has completed review. Clinicians, historians and careful readers are invited to help: each record page on the project site has a "Report a problem" button and a comment thread. Commercial use needs a separate license; see COMMERCIAL-USE.md.

The owner of a Zenodo record can delete it for 30 days after publishing. After that, removal takes a request to Zenodo. Files are changed by publishing a new version, which gets its own DOI; the "all versions" DOI always leads to the newest.

## After the DOI exists

1. Add the "all versions" DOI to `CITATION.cff` (`doi:`), the README, and the Cite section of `dataset-card.md`.
2. Create the Hugging Face dataset repository and upload the same files. `README.md` there is the dataset card, so add the DOI to it first.

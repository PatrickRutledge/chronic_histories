// International Patient Summary (HL7 FHIR IPS 2.0.1, STU 2, FHIR R4): a FHIR document Bundle that gives
// a snapshot of the record at the last visit, plus a readable page built from the same section narratives.
//
// The IPS reuses the resources of the FHIR collection bundle (same fullUrls, so the same resource keeps
// one identity across both files) and declares IPS profiles in place of US Core ones. It carries only
// what a patient summary needs: no encounters, referral order, health concerns, mental-status or safety
// observations, and no family history (IPS has no section for it). See docs/validation.md.
import { PORTRAIT_CSS, portraitFigure } from "./portraits.mjs";
import { ROUTES, TRUE_DATE_NOTICE, allRecordsHref, faviconLink, isTrueDateFrame, logoImg } from "./common.mjs";
import { INTERPRETATIONS, rangeText, withUnit } from "./episode.mjs";

export const IPS_VERSION = "2.0.1";
export const IPS_PACKAGE = `hl7.fhir.uv.ips#${IPS_VERSION}`;
const IPS = "http://hl7.org/fhir/uv/ips/StructureDefinition";
const BASE = "http://hl7.org/fhir/StructureDefinition";
const LOINC = "http://loinc.org";
const XHTML = "http://www.w3.org/1999/xhtml";
const NIL_KNOWN = { coding: [{ system: "http://terminology.hl7.org/CodeSystem/list-empty-reason", code: "nilknown", display: "Nil Known" }] };

// Base FHIR vital-sign profiles by LOINC code; IPS takes vital signs in the base vitalsigns profile family.
const VITAL_PROFILES = {
  "8302-2": "bodyheight", "29463-7": "bodyweight", "39156-5": "bmi", "8867-4": "heartrate",
  "9279-1": "resprate", "8310-5": "bodytemp", "59408-5": "oxygensat", "85354-9": "bp"
};

const esc = (value) => String(value ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const GRADES = { D: "Documented", R: "Retrospective", S: "Synthetic" };
const grade = (item) => `${item.provenance.evidence_grade} (${GRADES[item.provenance.evidence_grade]})`;
const codes = (codings) => (codings ?? []).map(code => `${code.system.split("/").pop()} ${code.code}`).join("; ");
const table = (headers, rows) => `<table><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const narrative = (inner) => ({ status: "generated", div: `<div xmlns="${XHTML}">${inner}</div>` });

// Builds the IPS document Bundle.
//   data         canonical case
//   entries      entries of the FHIR collection bundle
//   urn          localId -> fullUrl, as used for the collection bundle
//   slug         id normalizer used for the collection bundle
//   tags         Bundle.meta.tag of the collection bundle (synthetic, true-date frame)
//   timestamp    Bundle.timestamp of the collection bundle
//   deterministicUuid
export function buildIpsBundle({ data, entries, urn, slug, tags, timestamp, deterministicUuid, namespace }) {
  const byId = new Map(entries.map(entry => [entry.resource.id, entry]));
  const take = (id, profile, change) => {
    const entry = structuredClone(byId.get(id));
    if (!entry) throw new Error(`IPS: no FHIR resource ${id}`);
    if (profile) entry.resource.meta.profile = [profile];
    else delete entry.resource.meta.profile;
    change?.(entry.resource);
    return entry;
  };
  const patientEntry = entries.find(entry => entry.resource.resourceType === "Patient");
  const practitionerEntry = byId.get("primary-clinician");
  const facility = data.identity.synthetic_identity.fictional_facility;
  const organizationFullUrl = urn("facility-organization");
  const visits = data.synthetic_episode.visit_schedule;
  const summaryDate = visits.at(-1)?.date ?? data.synthetic_episode.index_date;

  const included = [];
  const add = (entry) => { if (!included.some(item => item.fullUrl === entry.fullUrl)) included.push(entry); return { reference: entry.fullUrl }; };

  // The patient summary is international: the US Social Security number is left out.
  add(take(patientEntry.resource.id, `${IPS}/Patient-uv-ips`, patient => {
    patient.identifier = patient.identifier.filter(identifier => identifier.system !== "http://hl7.org/fhir/sid/us-ssn");
  }));
  const author = add(take(practitionerEntry.resource.id, `${IPS}/Practitioner-uv-ips`));
  const custodian = add({
    fullUrl: organizationFullUrl,
    resource: {
      resourceType: "Organization",
      id: "facility-organization",
      meta: { profile: [`${IPS}/Organization-uv-ips`], tag: [{ system: `${namespace}/classification`, code: "synthetic", display: "Fictional facility" }] },
      identifier: [{ system: `${namespace}/facility`, value: slug(facility) }],
      name: facility
    }
  });

  // Results and other findings were obtained at the fictional facility.
  const performedHere = (resource) => { resource.performer = [{ reference: organizationFullUrl }]; };
  const sections = [];
  const section = (title, code, display, rows, entryRefs, { empty, note } = {}) => {
    if (!rows && !empty) return;
    sections.push({
      title,
      code: { coding: [{ system: LOINC, code, display }] },
      text: narrative(`${note ? `<p>${esc(note)}</p>` : ""}${rows ?? `<p>${esc(empty)}</p>`}`),
      ...(entryRefs?.length ? { entry: entryRefs } : rows ? {} : { emptyReason: NIL_KNOWN })
    });
  };

  // Required: problems, allergies, medications. An empty one carries emptyReason (ips-comp-1).
  const active = data.clinical.problems.filter(problem => problem.clinical_status === "active");
  const resolved = data.clinical.problems.filter(problem => problem.clinical_status !== "active");
  const conditionRefs = (problems) => problems.map(problem => add(take(slug(problem.id), `${IPS}/Condition-uv-ips`)));
  section("Problem list", "11450-4", "Problem list - Reported",
    active.length ? table(["Problem", "Codes", "Recorded", "Verification", "Evidence"], active.map(problem => [problem.display, codes(problem.coding), problem.recorded_date ?? data.synthetic_episode.index_date, problem.verification_status, grade(problem)])) : null,
    conditionRefs(active), { empty: "No current problems." });

  section("Allergies and intolerances", "48765-2", "Allergies and adverse reactions Document",
    data.clinical.allergies.length ? table(["Substance", "Reaction", "Criticality", "Status", "Evidence"], data.clinical.allergies.map(allergy => [allergy.display, allergy.reaction?.display ?? "", allergy.criticality ?? "", allergy.status, grade(allergy)])) : null,
    data.clinical.allergies.map(allergy => add(take(slug(allergy.id), `${IPS}/AllergyIntolerance-uv-ips`))), { empty: "No allergy information." });

  const medications = data.clinical.medications;
  section("Medication summary", "10160-0", "History of Medication use Narrative",
    medications.length ? table(["Medication", "Dose and frequency", "Route", "Status", "Period", "Evidence"], medications.map(medication => [medication.display, `${medication.dose.value} ${medication.dose.unit}, ${medication.frequency.text}${medication.as_needed ? " (as needed)" : ""}`, ROUTES[medication.route]?.display ?? medication.route, medication.status, `${medication.start_date} to ${medication.end_date ?? "ongoing"}`, grade(medication)])) : null,
    medications.map(medication => add(take(slug(medication.id), `${IPS}/MedicationRequest-uv-ips`))), { empty: "No current medications." });

  // Recommended and optional sections appear only when the record has content for them.
  const immunizations = data.clinical.immunizations;
  if (immunizations.length) section("Immunizations", "11369-6", "History of Immunization note",
    table(["Date", "Vaccine", "Codes", "Evidence"], immunizations.map(item => [item.date, item.display, codes(item.coding), grade(item)])),
    immunizations.map(item => add(take(slug(item.id), `${IPS}/Immunization-uv-ips`))));

  // Laboratory and imaging results carry the IPS result profiles, which require a performer: the
  // fictional facility. Screening instruments have no IPS profile and go in as plain Observations.
  const resultProfile = { laboratory: `${IPS}/Observation-results-laboratory-pathology-uv-ips`, imaging: `${IPS}/Observation-results-radiology-uv-ips` };
  const observations = data.clinical.observations;
  if (observations.length) section("Results", "30954-2", "Relevant diagnostic tests/laboratory data note",
    table(["Date", "Test", "Result", "Reference range", "Interpretation", "Evidence"], observations.map(item => [item.effective_date, item.display, withUnit(item), item.reference_range ? rangeText(item) : "", item.interpretation ? INTERPRETATIONS[item.interpretation] ?? item.interpretation : "", grade(item)])),
    observations.map(item => {
      const profile = resultProfile[item.category];
      return add(take(slug(item.id), profile, performedHere));
    }));

  const procedures = data.clinical.procedures;
  if (procedures.length) section("History of procedures", "47519-4", "History of Procedures Document",
    table(["Procedure", "Period", "Status", "Evidence"], procedures.map(item => [item.display, `${item.period.start}${item.period.end && item.period.end !== item.period.start ? ` to ${item.period.end}` : ""}`, item.status, grade(item)])),
    procedures.map(item => add(take(slug(item.id), `${IPS}/Procedure-uv-ips`))));

  if (resolved.length) section("History of past illness", "11348-0", "History of Past illness note",
    table(["Problem", "Codes", "Resolved", "Evidence"], resolved.map(problem => [problem.display, codes(problem.coding), problem.abatement_date ?? "", grade(problem)])),
    conditionRefs(resolved));

  // Functional status takes Condition or ClinicalImpression entries; these statements are narrative only.
  const functional = data.clinical.functional_status;
  if (functional.length) section("Functional status", "47420-5", "Functional status assessment note",
    table(["Finding", "Evidence"], functional.map(item => [item.display, grade(item)])), []);

  const social = data.clinical.social_history;
  if (social.length) section("Social history", "29762-2", "Social history note",
    table(["Finding", "Evidence"], social.map(item => [item.display, grade(item)])),
    social.map(item => add(take(slug(item.id), null, performedHere))));

  // Vital signs: the most recent set, as a summary is a snapshot.
  const latest = [...data.clinical.vital_sign_sets].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).at(-1);
  if (latest) {
    const prefix = `${slug(latest.id)}-`;
    const vitalEntries = entries.filter(entry => entry.resource.id.startsWith(prefix) && entry.resource.category?.[0]?.coding?.[0]?.code === "vital-signs");
    section("Vital signs", "8716-3", "Vital signs note",
      table(["Date", "Measure", "Result"], latest.measurements.map(item => [latest.date, item.display, `${item.value} ${item.unit}`])),
      vitalEntries.map(entry => add(take(entry.resource.id, `${BASE}/${VITAL_PROFILES[entry.resource.code.coding[0].code] ?? "vitalsigns"}`, performedHere))),
      { note: `Most recent set, ${latest.date}. Synthetic measurements.` });
  }

  const carePlanId = entries.find(entry => entry.resource.resourceType === "CarePlan")?.resource.id;
  if (carePlanId) {
    const goals = data.care_plan.goals;
    const carePlanRef = add(take(carePlanId, null));
    goals.forEach(goal => included.push(take(slug(goal.id), null)));
    section("Plan of care", "18776-5", "Plan of care note",
      `${goals.length ? `<p>Goals</p>${table(["Goal", "Target date", "Status", "Outcome"], goals.map(goal => [goal.display, goal.target_date ?? "", goal.status, goal.outcome ?? ""]))}` : ""}<p>Interventions</p>${table(["Intervention", "Status"], data.care_plan.interventions.map(item => [item.display, item.status]))}`,
      [carePlanRef]);
  }

  const banner = data.record_classification.banner;
  const name = data.identity.display_name;
  const composition = {
    resourceType: "Composition",
    id: `${slug(data.case_id)}-ips`,
    meta: { profile: [`${IPS}/Composition-uv-ips`], tag: [{ system: `${namespace}/classification`, code: "synthetic", display: banner }] },
    text: narrative(`<p><b>${esc(banner)}</b></p><p>International Patient Summary for ${esc(name)}, as of ${esc(summaryDate)}. Prepared by ${esc(data.identity.synthetic_identity.fictional_primary_clinician)}, ${esc(facility)}. Draft for review.</p>${isTrueDateFrame(data) ? `<p>${esc(TRUE_DATE_NOTICE)}</p>` : ""}`),
    identifier: { system: "urn:ietf:rfc:3986", value: `urn:uuid:${deterministicUuid(`${data.case_id}|ips|composition`)}` },
    // Every record is a draft until its reviews pass.
    status: data.record_classification.public_release_status === "approved" ? "final" : "preliminary",
    type: { coding: [{ system: LOINC, code: "60591-5", display: "Patient summary Document" }] },
    subject: { reference: patientEntry.fullUrl, display: name },
    date: summaryDate,
    author: [author],
    title: `International Patient Summary: ${name} (${banner})`,
    custodian,
    event: [{
      code: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/v3-ActClass", code: "PCPR", display: "care provision" }] }],
      period: { start: data.synthetic_episode.index_date, end: summaryDate }
    }],
    section: sections
  };

  return {
    resourceType: "Bundle",
    id: `${slug(data.case_id)}-ips`,
    meta: { profile: [`${IPS}/Bundle-uv-ips`], tag: tags },
    identifier: { system: "urn:ietf:rfc:3986", value: `urn:uuid:${deterministicUuid(`${data.case_id}|ips|bundle`)}` },
    type: "document",
    timestamp,
    entry: [{ fullUrl: urn(`${slug(data.case_id)}-ips-composition`), resource: composition }, ...included]
  };
}

// The readable IPS: the Composition narrative and each section's narrative, in document order.
export function ipsPage(data, bundle, outputDir) {
  const composition = bundle.entry[0].resource;
  const strip = (div) => div.replace(/^<div xmlns="[^"]+">/, "").replace(/<\/div>$/, "");
  const patient = bundle.entry.find(entry => entry.resource.resourceType === "Patient").resource;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>International Patient Summary: ${esc(data.identity.display_name)} — The Human Record</title>
  ${faviconLink(outputDir)}
  <style>
    body { margin:0; font:16px/1.5 Arial, sans-serif; color:#1f2933; background:#f6f8fa; }
    header { background:#17365d; color:white; padding:24px max(24px,calc((100vw - 1180px)/2)); display:flex; gap:18px; align-items:center; }
    header h1 { margin:4px 0; font-size:28px; }
    .seal { flex:none; border-radius:50%; }
    ${PORTRAIT_CSS}
    .banner { background:#b42318; color:white; font-weight:700; text-align:center; padding:10px; letter-spacing:.03em; }
    main { max-width:1180px; margin:24px auto 60px; padding:0 24px; }
    section { background:white; border:1px solid #d9e1e8; border-radius:8px; margin:18px 0; padding:20px; }
    h2 { color:#17365d; margin:0 0 14px; font-size:22px; }
    .code { color:#66788a; font-size:13px; font-weight:normal; }
    table { width:100%; border-collapse:collapse; }
    th { background:#1f4e78; color:white; text-align:left; }
    th,td { padding:8px; border-bottom:1px solid #dfe6ec; vertical-align:top; }
    .muted { color:#66788a; font-size:14px; }
    .downloads a { display:inline-block; margin:4px 8px 4px 0; padding:8px 12px; background:#1f4e78; color:white; text-decoration:none; border-radius:4px; }
  </style>
</head>
<body>
  <div class="banner">${esc(data.record_classification.banner)}</div>
  <header>
    ${logoImg(outputDir)}
    <div>
      <div>The Human Record · International Patient Summary</div>
      <h1>${esc(data.identity.display_name)}</h1>
      <div>Case ${esc(data.case_id)} · Born ${esc(patient.birthDate)} · ${esc(patient.gender)} · MRN ${esc(data.identity.synthetic_identity.mrn)} · Summary as of ${esc(composition.date)}</div>
    </div>${portraitFigure(data.case_id, outputDir)}
  </header>
  <main>
    <section>
      <h2>About this summary</h2>
      ${strip(composition.text.div)}
      <p class="muted">An International Patient Summary (HL7 FHIR IPS ${IPS_VERSION}, ISO 27269) is a minimal, specialty-agnostic snapshot of a patient's health that any clinician can read, in any country. This one is built from the same canonical record as the C-CDA and FHIR files. Evidence grades: D documented, R retrospective, S synthetic.</p>
      <div class="downloads">
        <a href="index.html">Back to the record</a>
        <a href="ips-bundle.json">IPS FHIR document (JSON)</a>
        <a href="${esc(allRecordsHref(outputDir))}">All records</a>
      </div>
    </section>
${composition.section.map(item => `    <section><h2>${esc(item.title)} <span class="code">LOINC ${esc(item.code.coding[0].code)}</span></h2>${strip(item.text.div)}</section>`).join("\n")}
  </main>
</body>
</html>
`;
}

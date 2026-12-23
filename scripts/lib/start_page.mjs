// Builds start.html, the page to share on social media: a few well-known patients with a photo, a
// one-line hook and their data files, then a link to index.html for every record.
// Names, ages, problems and paths come from each case.json; only the hooks and photo credits are
// written here. Each hook must match the record: its history from the D and R claims, its present-day details from the episode.
import fs from "node:fs";
import path from "node:path";
import { REPO_ROOT, REPO_URL } from "./common.mjs";

const SITE_URL = "https://patrickrutledge.github.io/chronic_histories/";
const DESCRIPTION = "Synthetic modern patient charts for historical figures, free to download as FHIR, C-CDA and International Patient Summary files.";

const FEATURED = [
  { id: "HR-ML023", hook: "A young congressman, just given the last rites, with the Addison's disease he would later deny having." },
  { id: "HR-ET018", hook: "He played 2,130 straight games. Now his strength is failing." },
  { id: "HR-ET013", hook: "Two Nobel Prizes, radiation-burned fingers, and bone marrow that is giving out." },
  { id: "HR-NI036", hook: "An iron rod went through his skull and he went back to work. Years later, the seizures start." },
  { id: "HR-ET029", hook: "The first person ever treated with insulin. Now he's 25, and he can't always afford it." },
  { id: "HR-ET042", hook: "His sore throat was blamed on a goose bone. It was cancer, and his last opera wasn't finished." },
  { id: "HR-ML003", hook: "Exhausted, bloated, and on pills from several doctors. He wants off them without missing a show." },
  { id: "HR-ML007", hook: "Convicted over a relationship with a man, he took hormone treatment instead of prison. The chart shows what it did." },
  { id: "HR-ML029", hook: "Back on the road after a quintuple bypass. Now her legs cramp on the walk to the stage, and her vision is blurring." },
];

const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function startPageHtml(rows) {
  const credits = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "assets", "people", "credits.json"), "utf8"));
  const people = FEATURED.map(({ id, hook }) => {
    const r = rows.find(row => row.case_id === id);
    if (!r) throw new Error(`start.html: featured case ${id} not found`);
    const credit = credits[id];
    if (!credit || !fs.existsSync(path.join(REPO_ROOT, "assets", "people", credit.file))) throw new Error(`start.html: no photo or credit for ${id}`);
    const base = `${r.path}/generated`;
    for (const file of ["index.html", "fhir-bundle.json", "ccda.xml", "ips-bundle.json"]) {
      if (!fs.existsSync(path.join(REPO_ROOT, base, file))) throw new Error(`start.html: ${base}/${file} is missing`);
    }
    return { r, hook, credit, base };
  });
  const card = ({ r, hook, credit, base }) => {
    const name = esc(r.display_name);
    const download = (file, label) => `<a href="${esc(base)}/${file}" download="${esc(r.case_id)}-${file}" aria-label="Download ${label} for ${name}">${label}</a>`;
    return `<li class="card">
  <a class="main" href="${esc(base)}/index.html"><img src="assets/people/${esc(credit.file)}" alt="${esc(credit.alt)}" width="400" height="400">
  <h2>${name}, ${esc(r.index_age)}</h2>
  <p>${esc(hook)}</p>
  <span class="open">Open the chart</span></a>
  <div class="files">Download: ${download("fhir-bundle.json", "FHIR")} ${download("ccda.xml", "C-CDA")} ${download("ips-bundle.json", "IPS")}</div>
</li>`;
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>What if they walked in today? | Chronos Archive</title>
<meta name="description" content="${esc(DESCRIPTION)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Chronos Archive">
<meta property="og:title" content="What if they walked into your clinic today?">
<meta property="og:description" content="${esc(DESCRIPTION)}">
<meta property="og:url" content="${SITE_URL}start.html">
<meta property="og:image" content="${SITE_URL}assets/social-preview.jpg">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE_URL}start.html">
<link rel="icon" type="image/png" href="assets/favicon.png">
<style>
  * { box-sizing: border-box; }
  body { font: 16px/1.5 system-ui, sans-serif; margin: 0; color: #1d2433; background: #f4f5fa; }
  .banner { background: #8b0000; color: #fff; padding: .6rem 1rem; font-weight: 700; text-align: center; }
  main { max-width: 70rem; margin: 0 auto; padding: 1.5rem 1rem 3rem; }
  .brand { display: flex; gap: .6rem; align-items: center; color: #555; } .brand img { border-radius: 50%; }
  h1 { font-size: clamp(1.8rem, 5vw, 2.8rem); line-height: 1.15; margin: 1rem 0 .5rem; }
  .lede { font-size: 1.1rem; max-width: 46rem; margin: 0 0 1.5rem; }
  .cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); }
  .card { background: #fff; border: 1px solid #dde; border-radius: .5rem; overflow: hidden; display: flex; flex-direction: column; }
  .main { color: inherit; text-decoration: none; flex: 1; padding-bottom: .75rem; }
  .main img { display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; }
  .main h2 { font-size: 1.25rem; margin: .8rem 1rem .2rem; } .main p { margin: 0 1rem .6rem; }
  .open { margin: 0 1rem; color: #8b0000; font-weight: 600; } .main:hover .open { text-decoration: underline; }
  a:focus-visible { outline: 3px solid #2456c4; outline-offset: -3px; }
  .files { border-top: 1px solid #dde; padding: .6rem 1rem; font-size: .9rem; color: #555; } .files a { margin-left: .4rem; }
  .all { text-align: center; margin: 2.5rem 0; }
  .button { display: inline-block; background: #8b0000; color: #fff; padding: .8rem 1.5rem; border-radius: .4rem; font-weight: 700; text-decoration: none; }
  .about { max-width: 46rem; } .credits { font-size: .85rem; color: #555; margin-top: 2rem; }
</style>
</head>
<body>
<div class="banner">SYNTHETIC RECORDS, NOT REAL MEDICAL RECORDS</div>
<main>
<div class="brand"><img src="assets/chronos-seal.png" alt="" width="40" height="40"> Chronos Archive</div>
<h1>What if they walked into your clinic today?</h1>
<p class="lede">Test patients you already know. Each one has a full modern chart you can read, or download as FHIR, C-CDA and International Patient Summary (IPS) files. The people and their histories are real. The visits, results and notes are invented.</p>
<ul class="cards">
${people.map(card).join("\n")}
</ul>
<p class="all"><a class="button" href="index.html">Browse all ${rows.length} patients</a></p>
<section class="about">
<h2>Why this exists</h2>
<p>Health software needs realistic test data, and "Test Patient 1" is hard to remember. These records give developers, teachers and clinicians patients they can relate to, in the formats health systems exchange. Every clinical statement is graded as documented in the sources, a later interpretation, or invented for teaching.</p>
<p>All records are drafts under review. They are not medical advice.</p>
<p><strong>Using the data, or thinking about it?</strong> <a href="${REPO_URL}/discussions">Say what you're working on</a>, or <a href="${REPO_URL}">see the project on GitHub</a>.</p>
</section>
<p class="credits">Photos are public domain, cropped to fit, and may show the person at a different age from the chart: ${people.map(({ r, credit }) => `<a href="${esc(credit.source)}">${esc(r.display_name)}</a> (${esc(credit.credit)})`).join("; ")}.</p>
</main>
</body>
</html>
`;
}

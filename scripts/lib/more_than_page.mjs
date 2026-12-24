// Builds more-than.html, the page to share with families (Facebook): eight faces to recognize, each
// opening to the person's documented life with a condition ("Then") and what the invented modern
// chart does about it ("Today"), followed by everyone else in the archive with that condition.
//
// The "in real life" lists are chosen by hand from each record's D-graded claims. The build fails if
// a listed claim is missing or is no longer graded D. The "modern chart only" lists come from the
// active problem codes, minus the people already listed.
import fs from "node:fs";
import path from "node:path";
import { REPO_ROOT } from "./common.mjs";

const SITE_URL = "https://patrickrutledge.github.io/chronic_histories/";
const TITLE = "Lou Gehrig was more than ALS. Ella Fitzgerald was more than diabetes.";
const DESCRIPTION = "Recognize anyone? Eight famous faces, the health conditions they lived with, and what care could look like today.";

// real: "case ID suffix:claim number". Each claim must be graded D and say the person had the condition.
const PEOPLE = [
  {
    id: "HR-ML029", key: "diabetes", more: "diabetes", label: "diabetes", codes: /^E(08|09|10|11|13)/,
    life: "America's First Lady of Song.",
    then: "She had heart surgery in 1986 and was back on stage the next year. In 1993, complications of diabetes took both of her legs below the knee. That same year she started a foundation whose interests include diabetes care and research.", claims: [3, 9, 11, 12],
    now: "Her blood sugar is under control, a foot-care team checks her feet every three months, and she walks about five blocks before her calves hurt.",
    real: "BX003:8 BX004:8 ET023:11 ET029:2 ET042:7 ET058:13 ET060:8 ML004:2 ML029:7 ML031:8 ML037:4 ML056:9 ML065:7 NI032:5 NI054:7 RB001:7",
  },
  {
    id: "HR-ML003", key: "blood-pressure", more: "high blood pressure", label: "high blood pressure", codes: /^I1[0-3]/,
    life: "A national star at 21.",
    then: "By the 1970s he was touring constantly while being treated for high blood pressure, glaucoma and other problems. He died at 42.", claims: [2, 4, 7, 12],
    now: "One doctor's office manages all of his medicines. His blood pressure is back in a healthy range, and treatment for his sleep apnea means he's no longer tired all day.",
    real: "BX003:6 BX004:8 ET002:6 ET003:10 ET009:3 ET019:6 ET051:9 ML003:4 ML035:6 ML037:4 ML040:14 ML080:9 NI017:6",
  },
  {
    id: "HR-ET015", key: "heart-disease", more: "a heart attack", label: "heart disease", codes: /^I(05|06|08|20|21|25|34|35|42|44|45|48|50)/,
    life: "A general, then a president.",
    then: "In 1955 he took his heart attack for indigestion and reached the hospital more than 24 hours after it began. He was back to a full schedule by the new year, and ran for reelection.", claims: [3, 4, 6],
    now: "A stent opens the artery. With medicines and cardiac rehab, he works full time and plays golf twice a week.",
    real: "ET002:6 ET015:3 ET037:8 ET050:4 ET059:6 EX001:9 ML011:8 ML013:2 ML029:9 ML031:8 ML035:6 ML037:10 ML040:14 ML041:10 ML047:9 ML049:11 ML050:9 ML058:9 NI003:11 NI013:16 ML018:2 ML064:6 ML057:13 NI014:9 AC007:6 ML081:14",
  },
  {
    id: "HR-NI012", key: "asthma", more: "asthma", label: "asthma or lung disease", codes: /^J4[3-7]/,
    life: "A sickly boy who became president.",
    then: "He remembered sitting up in bed at night as a small child, gasping for air. His family took him on trips to find somewhere he could breathe.", claims: [2, 3],
    now: "The right inhaler and a written action plan. One cold still sets off an attack, but he is boxing and rowing again.",
    real: "EN001:14 EN015:8 EN020:6 EN026:11 ET040:3 ET047:3 ET060:6 ET064:14 ML017:3 ML043:5 ML047:9 NI012:2 NI031:4 NI032:8 NI045:4 NI047:9 ML068:10 ML069:9",
  },
  {
    id: "HR-NI011", key: "chronic-pain", more: "chronic pain", label: "chronic pain", codes: /^(G89|M54|M51|M96)/,
    life: "She learned to paint lying in bed.",
    then: "Polio at six. A bus crash at 18 broke her spine, pelvis and leg. She lived with pain for the rest of her life, through many operations and about 25 corsets, and kept painting.", claims: [3, 5, 6, 7],
    now: "Rehabilitation, a shoe lift and safer medicines. The pain isn't gone, but it's lower, and she can stand at her easel for close to half an hour.",
    real: "ET003:4 ET005:8 ET021:5 ML023:6 ML044:5 NI011:7 NI051:13 RB001:8 NI070:15",
  },
  {
    id: "HR-NI001", key: "depression", more: "depression", label: "depression", codes: /^F3[1-4]/,
    life: "He led a nation through its worst years.",
    then: "At 31 he wrote to a friend, \"I am now the most miserable man living.\" Modern clinicians read his lifelong melancholy as depression.", claims: [5],
    now: "He asks for help. With medicine and regular visits his mood lifts, and he goes back to court work and to writing to his friends.",
    note: "If you are struggling, you can call or text 988 in the US at any time.",
    real: "ET004:8 ET007:6 ET026:6 ET028:9 ET056:4 ET064:10 ML048:8 ML081:8 NI024:2 NI030:13 NI052:3 RE004:11 ET003:10 NI061:14 ML078:8 ET046:5 NI049:13 NI063:19 RE003:17",
  },
  {
    id: "HR-ML027", key: "cancer", more: "cancer", label: "cancer", codes: /^C\d\d/,
    life: "He took reggae around the world.",
    then: "He thought the dark spot under his toenail was a football injury, and so did the first doctor. It was melanoma. He kept touring, and played his last concert two days after he collapsed in Central Park.", claims: [2, 4, 5, 9],
    now: "The spot is biopsied within two days and removed before it has spread. He's playing football again.",
    note: "Melanoma can appear on palms, soles and under nails, in every skin color. A new or changing dark spot is worth showing to a doctor.",
    real: "BX004:9 ET005:6 ET016:8 ET026:19 ET031:10 ET041:15 ET042:14 ET043:15 ET044:9 ML008:7 ML011:7 ML014:4 ML015:4 ML016:4 ML019:11 ML020:5 ML021:5 ML025:4 ML026:6 ML027:5 ML030:10 ML031:8 ML032:7 ML034:7 ML036:9 ML038:7 ML042:10 ML045:10 ML051:5 ML052:10 ML053:4 ML055:5 ML057:8 ML065:11 ML072:11 NI002:2 NI031:10 NI043:11 NI058:13 RB003:14 NI055:10 ML041:12 ET059:17",
  },
  {
    id: "HR-BX001", key: "parkinsons", more: "Parkinson's", label: "Parkinson's disease", codes: /^G20/,
    life: "The Greatest.",
    then: "Diagnosed at 42. Twelve years later his hand shook as he lit the Olympic flame in Atlanta, and he lit it with the world watching. He helped found a Parkinson's center.", claims: [3, 7, 8],
    now: "Well-timed medicine, exercise and voice therapy. He's steadier on his feet, and people can hear him again.",
    real: "BX001:3",
  },
];

// Left off this page: her family is living, and the page is meant to be passed around.
const OMIT = new Set(["HR-ML028"]);

const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const claimId = (number) => `CLM-${String(number).padStart(4, "0")}`;

export function moreThanPageHtml(rows) {
  const credits = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "assets", "people", "credits.json"), "utf8"));
  const byId = new Map(rows.map(row => [row.case_id, row]));
  const row = (id) => byId.get(id) ?? (() => { throw new Error(`more-than.html: case ${id} not found`); })();
  const claims = new Map();
  const requireDocumented = (id, number) => {
    if (!claims.has(id)) claims.set(id, JSON.parse(fs.readFileSync(path.join(REPO_ROOT, row(id).path, "case.json"), "utf8")).claims);
    const claim = claims.get(id).find(item => item.claim_id === claimId(number));
    if (claim?.evidence_grade !== "D") throw new Error(`more-than.html: ${id} ${claimId(number)} is not a documented (D) claim`);
  };
  const link = (r) => `<a href="${esc(r.path)}/generated/index.html">${esc(r.display_name)}</a>`;
  const byName = (a, b) => a.display_name.localeCompare(b.display_name, "en");

  const cards = PEOPLE.map(person => {
    const r = row(person.id);
    const credit = credits[person.id];
    if (!credit || !fs.existsSync(path.join(REPO_ROOT, "assets", "people", credit.file))) throw new Error(`more-than.html: no photo or credit for ${person.id}`);
    person.claims.forEach(number => requireDocumented(person.id, number));
    return `<li><details class="card">
  <summary><img src="assets/people/${esc(credit.file)}" alt="Portrait photo. Open to see who it is." width="480" height="480"><span class="hint">Who is this?</span></summary>
  <div class="story">
  <h2>${esc(r.display_name)}</h2>
  <p class="more">was more than ${esc(person.more)}.</p>
  <p>${esc(person.life)}</p>
  <h3>Then</h3>
  <p>${esc(person.then)}</p>
  <h3>Today, in our imagined chart</h3>
  <p>${esc(person.now)}</p>${person.note ? `\n  <p class="tip">${esc(person.note)}</p>` : ""}
  <p class="links"><a href="#${person.key}">Who else had ${esc(person.label)}?</a> <a href="${esc(r.path)}/generated/index.html">See the full chart</a></p>
  </div>
</details></li>`;
  });

  const groups = PEOPLE.map(person => {
    const realIds = new Set(person.real.split(" ").map(entry => {
      const [suffix, number] = entry.split(":");
      requireDocumented(`HR-${suffix}`, number);
      return `HR-${suffix}`;
    }));
    const real = [...realIds].map(row).sort(byName);
    const chart = rows.filter(r => !realIds.has(r.case_id) && !OMIT.has(r.case_id) && r.active_problems.split("; ").some(code => person.codes.test(code))).sort(byName);
    return `<section id="${person.key}" class="group">
<h3>${esc(person.label[0].toUpperCase() + person.label.slice(1))}</h3>
<p><strong>Had it in real life:</strong> ${real.map(link).join(", ")}.</p>
${chart.length ? `<p class="chart"><strong>Has it in our modern chart:</strong> ${chart.map(link).join(", ")}.</p>\n` : ""}</section>`;
  });

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>More than a diagnosis | Chronos Archive</title>
<meta name="description" content="${esc(DESCRIPTION)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Chronos Archive">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESCRIPTION)}">
<meta property="og:url" content="${SITE_URL}more-than.html">
<meta property="og:image" content="${SITE_URL}assets/more-than-preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Eight portrait photos with the words: Recognize anyone?">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE_URL}more-than.html">
<link rel="icon" type="image/png" href="assets/favicon.png">
<style>
  * { box-sizing: border-box; }
  body { font: 18px/1.55 system-ui, sans-serif; margin: 0; color: #1d2433; background: #f4f5fa; }
  .banner { background: #8b0000; color: #fff; padding: .5rem 1rem; font-size: .9rem; font-weight: 700; text-align: center; }
  main { max-width: 70rem; margin: 0 auto; padding: 1.5rem 1rem 3rem; }
  h1 { font-size: clamp(1.8rem, 5.5vw, 3rem); line-height: 1.15; margin: .5rem 0 1rem; }
  .ask { font-size: 1.4rem; font-weight: 700; color: #8b0000; margin: 0; } .how { margin: 0 0 1.25rem; }
  .cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem; align-items: start; grid-template-columns: repeat(4, 1fr); }
  .card { background: #fff; border: 1px solid #dde; border-radius: .5rem; overflow: hidden; }
  .cards li:has(details[open]) { grid-column: span 2; }
  summary { cursor: pointer; list-style: none; } summary::-webkit-details-marker { display: none; }
  summary img { display: block; width: 100%; height: auto; }
  .hint { display: block; padding: .6rem; text-align: center; font-weight: 700; color: #8b0000; } details[open] .hint { display: none; }
  .story { padding: .5rem 1.25rem 1.25rem; } .story h2 { margin: .5rem 0 0; } .story h3 { margin: 1rem 0 .1rem; font-size: 1rem; color: #8b0000; } .story p { margin: .2rem 0 .6rem; }
  .more { font-size: 1.15rem; font-weight: 600; } .tip { background: #f4f5fa; padding: .6rem .8rem; border-radius: .3rem; }
  .links a { display: inline-block; margin-right: 1rem; padding: .2rem 0; }
  summary:focus-visible, a:focus-visible { outline: 3px solid #2456c4; outline-offset: -3px; }
  .message { max-width: 46rem; margin: 2.5rem 0; font-size: 1.15rem; }
  .group { border-top: 1px solid #ccd; padding: .5rem 0; max-width: 58rem; } .group:target { background: #fff; padding: .5rem 1rem; } .group h3 { margin: .5rem 0; } .chart { color: #555; }
  .button { display: inline-block; background: #8b0000; color: #fff; padding: .8rem 1.5rem; border-radius: .4rem; font-weight: 700; text-decoration: none; }
  .credits { font-size: .85rem; color: #555; margin-top: 2rem; }
  @media (max-width: 800px) { .cards { grid-template-columns: repeat(2, 1fr); gap: .75rem; } }
</style>
</head>
<body>
<div class="banner">Real people and real histories. The modern charts are invented, not real medical records.</div>
<main>
<h1>Lou Gehrig was more than ALS.<br>Ella Fitzgerald was more than diabetes.</h1>
<p class="ask">Recognize anyone?</p>
<p class="how">Tap a face to see who it is, and what they lived with.</p>
<ul class="cards">
${cards.join("\n")}
</ul>
<section class="message">
<h2>They carried on</h2>
<p>Some of them lived with illness that had no good treatment yet, or not even a name. They sang, painted, fought and led anyway. Today we can find much of it sooner and treat it better.</p>
<p>So we imagined them walking into a clinic now. A condition is one part of a person's life. It was never the whole of theirs, and it isn't the whole of yours.</p>
<p><strong>Who in your family is more than their diagnosis?</strong></p>
</section>
<section>
<h2>Who else?</h2>
<p>"Had it in real life" means our sources say so. "Has it in our modern chart" means we invented the diagnosis for teaching, or the history is less certain.</p>
${groups.join("\n")}
</section>
<p><a class="button" href="index.html">Meet all ${rows.length} people</a></p>
<p>These records are drafts made for teaching and for testing health software. They are not medical advice. For questions about your own health, talk with your doctor or nurse.</p>
<p class="credits">Photos are public domain and cropped to fit. To avoid giving away the answers, the names are in the credits here: ${PEOPLE.map(({ id }) => `<a href="${esc(credits[id].source)}">${esc(row(id).display_name)}</a> (${esc(credits[id].credit)})`).join("; ")}.</p>
</main>
</body>
</html>
`;
}

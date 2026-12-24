// Pictures of the patients. assets/portraits/credits.json maps a case ID to its picture, creator,
// license and source page; a case without an entry has no picture. Used by the record page, the IPS
// page, the index and Patient.photo in the FHIR and IPS bundles.
import fs from "node:fs";
import path from "node:path";
import { REPO_ROOT, rootHref } from "./common.mjs";

const SITE_URL = "https://patrickrutledge.github.io/chronic_histories/";
const FOLDER = "assets/portraits";
const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export const PORTRAITS = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, FOLDER, "credits.json"), "utf8"));

export function portraitFor(caseId) {
  // The true-date variant of a case (case ID ending in -TD) shows the same picture.
  const portrait = PORTRAITS[caseId.replace(/-TD$/, "")];
  if (!portrait) return null;
  for (const key of ["file", "alt", "creator", "license", "source"]) {
    if (!portrait[key]) throw new Error(`${FOLDER}/credits.json: ${caseId} has no ${key}`);
  }
  if (!fs.existsSync(path.join(REPO_ROOT, FOLDER, portrait.file))) throw new Error(`${FOLDER}/${portrait.file} is missing (${caseId})`);
  return { ...portrait, path: `${FOLDER}/${portrait.file}` };
}

// Every picture must belong to a record, and every picture file must have a credit.
export function checkPortraits(caseIds) {
  const known = new Set(caseIds);
  const stray = Object.keys(PORTRAITS).filter(id => !known.has(id));
  if (stray.length) throw new Error(`${FOLDER}/credits.json lists unknown cases: ${stray.join(", ")}`);
  const credited = new Set(Object.values(PORTRAITS).map(portrait => portrait.file));
  const uncredited = fs.readdirSync(path.join(REPO_ROOT, FOLDER)).filter(file => file !== "credits.json" && !credited.has(file));
  if (uncredited.length) throw new Error(`${FOLDER}: no credit for ${uncredited.join(", ")}`);
}

// Attachment by URL: the picture stays out of the bundle, and its credit travels in the title.
export function photoAttachment(caseId) {
  const portrait = portraitFor(caseId);
  if (!portrait) return undefined;
  const license = portrait.license_url ? `${portrait.license} (${portrait.license_url})` : portrait.license;
  return [{
    contentType: "image/jpeg",
    url: SITE_URL + portrait.path,
    title: `${portrait.alt}.${portrait.note ? ` ${portrait.note}.` : ""} ${portrait.creator}. ${license}. Cropped and resized. Source: ${portrait.source}`
  }];
}

export const PORTRAIT_CSS = `.portrait { box-sizing:border-box; flex:none; width:180px; margin:0 0 0 auto; padding:10px 10px 8px; background:white; color:#1f2933; border-radius:3px; box-shadow:0 3px 10px rgba(0,0,0,.35); font-size:11px; line-height:1.35; overflow-wrap:anywhere; }
    .portrait img { display:block; width:160px; height:160px; object-fit:cover; margin-bottom:6px; }
    .portrait a { color:#1f4e78; }
    @media (max-width:700px) { header { flex-wrap:wrap; } .portrait { margin:0; } }`;

export function portraitFigure(caseId, outputDir) {
  const portrait = portraitFor(caseId);
  if (!portrait) return "";
  const license = portrait.license_url ? `<a href="${esc(portrait.license_url)}">${esc(portrait.license)}</a>` : esc(portrait.license);
  return `
    <figure class="portrait"><img src="${esc(rootHref(outputDir, portrait.path))}" alt="${esc(portrait.alt)}" width="160" height="160"><figcaption>${portrait.note ? `${esc(portrait.note)}. ` : ""}Picture: ${esc(portrait.creator)}. ${license}, cropped. <a href="${esc(portrait.source)}">Source</a></figcaption></figure>`;
}

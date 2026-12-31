# Project status and continuation plan

Last updated: December 20, 2026  
Branch: `main`  
Repository: `https://github.com/PatrickRutledge/chronic_histories`

## Goal

Build The Human Record, published as Chronos Archive: a public dataset with a target of 2,000+ fictional modern clinical records anchored to deceased historical figures and original archetypes. Each case should be generated from one canonical structured source, preserve historical evidence separately from synthetic care, and ultimately export validated C-CDA R2.1, FHIR R4, HTML review pages, clinical notes, and provenance.

Every generated artifact must display:

> SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD

## Current state (December 20, 2026)

**Resume here (December 31, 2026, after batch 39).** Batch 39 added twenty well-known figures approved by the owner and not from the country list. Clinical-review issues are posted for every batch through 38 (batch 36 is #363 to #377, batch 37 is #379 to #398, batch 38 is #400 to #419). Next: post the `clinical-review` issues for the batch 39 records after the merge. About 25 eligible figures remain on the international country list, most of them with tuberculosis. Small follow-ups: the note generator prints some units as written ("[IU]/L", "m[IU]/L"), and San Martín's albuterol inhaler is in note text only because no RxNorm code was found. The local batch kit is in `.work/batch-kit/` (git-ignored): agent briefs, roster and issue scripts, a README, the timed-run plan (`RUN_PLAN.md`), and the rebuilt support files in `.work/batch-kit/support/`. Publishing is ready:
- The site is online.
- Reader feedback works: the Report a problem form, and giscus comments in the "Record Comments" Discussions category.
- The Chronos Archive logo, social preview, and Sponsor button (Buy Me a Coffee, `.github/FUNDING.yml`) are in place.
- Open items for the project lead:
  - work through the `clinical-review` issues
  - verify the Madison autobiography quote in a browser
  - decide whether to add a name-suffix field to the schema (for "Jr.")

- 446 records: 3 pilots (`pilots/`) and 443 batch records in thirty-nine batches (`cases/`; batch 17 has nine). Every record passes CDA XSD, C-CDA R2.1 Schematron, the note documents, FHIR R4, and US Core 6.1.0 with 0 errors. `scripts/run_controls.ps1` runs 35 controls, all passing.
- Every record has an intake H&P, focused chronic-care visits with protocol monitoring tables (missed checks recorded as deviations, never filled with invented results), an adult preventive or annual wellness visit, a sick visit (except the recent-death records), a case-specific referral and consultation, and a review checklist (`generated/review.html`).
- Open decision points are tracked as GitHub issues labeled `clinical-review`, one per patient (#2 to #95 and #106 to #124: the batch 5 items for Zelda Fitzgerald, Samuel Johnson, Beethoven and Darwin, and the judgment calls of batches 6 and 8 to 17). Each issue links to the record and its sources.md and lists its Editorial resolutions as a checklist. Batch 7 calls were accepted on November 4, and the Salon source for Florence Griffith Joyner was accepted on November 5, 2026.
- Every record is browsable at https://patrickrutledge.github.io/chronic_histories/, published by `.github/workflows/pages.yml` on every push to `main`. Each record page has a "Report a problem" button (the issue form `.github/ISSUE_TEMPLATE/record-feedback.yml`, label `record-feedback`) and a comment thread stored in the repository's Discussions, so reviewers need only a GitHub account.
- All 446 records are drafts. The pilot reviews of November 2 were reopened on November 3 after the new visit types and consultations were added.
- Batch 2 (Eisenhower, Churchill, Ali, Ray Charles, Theodore Roosevelt, Benjamin Franklin, Hume, Oakley, Nightingale, Keller) and batch 3 (Ashe, Billie Holiday, Dostoevsky, Doc Holliday, Michelangelo, Gandhi, Hepburn, Olmsted, Dickinson, Barton) fill chronic conditions the panel did not cover and add women, Black, and non-Western patients. Eisenhower (ET015), Ashe (ML013), Olmsted (NI022), Dickinson (NI023), and Barton (NI024) were promoted to the v3 roster from the Next 50 candidates.
- Batch 4 (Brooke, Roundtree, Lorde, Burney, Nimoy, George H. W. Bush, Ann Richards, Brynner, Mandela, Humphrey) covers breast cancer in men and women, COPD, atrial fibrillation, hypothyroidism, low bone density, and lung, prostate, and bladder cancer. Endometrial cancer still has no well-documented candidate.
- Batch 5 (Beethoven, Samuel Johnson, Darwin, Einstein, Van Gogh, Zelda Fitzgerald, Monroe, Jim Thorpe, Kennedy, Christopher Reeve) covers hearing loss, Tourette syndrome, cyclic vomiting, abdominal aortic aneurysm, first-episode psychosis and bipolar disorder, endometriosis, lip cancer, adrenal insufficiency, and ventilator-dependent spinal cord injury. Kennedy (ML023) and Reeve (ML024) were promoted from the Next 50 candidates. The batch has only two women.
- Batch 6 (Sun Yat-sen, Earhart, Gehrig, Eva Perón, Radner, Marley, Diana, Ella Fitzgerald, Barbara Jordan, Fannie Lou Hamer) has seven women and five non-White patients, and covers liver and biliary cancer, chronic rhinosinusitis, ALS, cervical and ovarian cancer, acral melanoma, bulimia nervosa, diabetic peripheral artery disease, multiple sclerosis, and trauma-informed chronic care. All ten were added to the roster (ET016 to ET018, ML025 to ML031).
- Batch 7 (Gwen Ifill, Florence Griffith Joyner, Madam C. J. Walker, Srinivasa Ramanujan, Frederick Douglass, Frédéric Chopin, Alan Turing, Nikola Tesla, Judy Garland, Joe Frazier) has four women and six non-White patients, and covers endometrial cancer (the panel's first), epilepsy from a cavernous malformation, hypertensive kidney disease, amebic liver abscess with latent tuberculosis, trauma-informed care without a PTSD diagnosis, pulmonary tuberculosis, iatrogenic gynecomastia and depression after hormone treatment imposed without consent, obsessive-compulsive disorder, prescribed sedative and stimulant dependence, and diabetes with cirrhosis surveillance. Ifill, Griffith Joyner, Walker and Ramanujan were added to the roster (ET019, ET020, ML032, ML033); the other six were existing roster entries. On November 4 the project lead accepted the batch 7 judgment calls as built (among them no PTSD diagnosis for Douglass, advanced-stage synthetic disease for Ifill, synthetic cirrhosis for Frazier, and the Ramanujan name coding); the records stay draft pending clinical review.
- Batch 8 (Lorraine Hansberry, Mahalia Jackson, Wilma Rudolph, Charlotte Brontë, Rabindranath Tagore, Thomas Jefferson, Ernest Hemingway, Sigmund Freud, Calamity Jane, Evel Knievel) has five women and four non-White patients, and covers pancreatic cancer, cardiac sarcoidosis, glioblastoma, the panel's first pregnancy (hyperemesis gravidarum), urinary retention from prostate enlargement in an older man, migraine, hereditary hemochromatosis, tobacco use disorder after oral cancer, alcohol use disorder in a woman, and cured hepatitis C with cirrhosis. Hansberry, Jackson, Rudolph, Brontë and Tagore were added to the roster (ML034 to ML036, NI025, ET021). Each record's judgment calls are listed under Editorial resolutions in its sources.md and on its review page.
- Batch 9 (Jane Austen, Ida B. Wells, Jackie Robinson, Babe Didrikson Zaharias, Jacqueline du Pré, Irène Joliot-Curie, Joe Louis, Sitting Bull, Wolfgang Amadeus Mozart, Ernest Shackleton) has five women and four non-White patients, and covers primary adrenal insufficiency, chronic kidney disease staged with the race-free eGFR, proliferative diabetic retinopathy, mismatch-repair-deficient rectal cancer treated without surgery, relapsing multiple sclerosis, acute myeloid leukemia after occupational radiation exposure, cocaine-induced psychosis, post-traumatic ankle arthritis in culturally safe care, post-streptococcal glomerulonephritis, and chronic coronary disease before a polar expedition. Austen, Wells, Robinson, Didrikson Zaharias and du Pré were added to the roster (EN014, ET022, ML037 to ML039). Sitting Bull is the first patient with a single name: his C-CDA name has no given name. Judgment calls are on each record's review page.
- Batch 10 (Elizabeth I, Mumtaz Mahal, Elizabeth Barrett Browning, Natsume Sōseki, Liliʻuokalani, Zora Neale Hurston, Geronimo, Sugar Ray Robinson, Howard Hughes, Mark Twain) has five women and six non-White patients, and covers late-life depression, high-risk pregnancy in a grand multipara, bronchiectasis with long-term prescribed opioids, Helicobacter pylori peptic ulcer, minor stroke with atrial fibrillation, hypertensive heart failure with preserved ejection fraction, PTSD with alcohol use disorder, Alzheimer's disease in a retired boxer, OCD with opioid use disorder, and prolonged grief disorder. Mumtaz Mahal, Barrett Browning, Sōseki, Liliʻuokalani and Hurston were added to the roster (RE006, NI026, ET023, ET024, ML040). Elizabeth I and Mumtaz Mahal convert Julian and Hijri dates. LOINC has no codes for the Y-BOCS or the PG-13-R, so those scores are in note text, not coded surveys.
- Batch 11 (George Washington, Elvis Presley, Friedrich Nietzsche, Robert Peary, Rachel Carson, Lili Boulanger, Jesse Owens, Mary McLeod Bethune, Bruce Lee, Mary Seacole) has four women and four non-White patients, and covers complete edentulism with implant-retained dentures, prescription opioid and benzodiazepine use disorder with sleep apnea, chronic migraine with medication overuse and pathologic myopia, pernicious anemia, breast cancer with full disclosure of the diagnosis, Crohn disease with intestinal tuberculosis excluded, screen-detected lung cancer, asthma in an older woman, a first unprovoked seizure, and hypertension with knee osteoarthritis and falls. Carson, Boulanger, Owens, Bethune, Bruce Lee and Seacole were added to the roster (ML041 to ML044, ET025, NI027).
- Batch 12 (Isaac Newton, Leonardo da Vinci, Jean-Jacques Rousseau, Jim Bridger, Mary Shelley, Higuchi Ichiyō, Dorothea Lange, Flannery O'Connor, Satchel Paige, Paul Robeson) has four women and three non-White patients, and covers occupational mercury exposure with major depression, post-traumatic ulnar neuropathy, persecutory delusional disorder with a urethral stricture, meningioma with focal epilepsy, bilateral cataract, COPD with race-neutral spirometry, post-polio syndrome, lupus nephritis, pulmonary tuberculosis, and treatment-resistant depression with a consented ECT discussion. Mary Shelley, Higuchi, Lange, O'Connor, Paige and Robeson were added to the roster (NI028, NI029, ML045 to ML048).
- Batch 13 (Voltaire, William Shakespeare, Robert Falcon Scott, Roald Amundsen, Sir John Franklin, Jack London, Emile Griffith, Sonny Liston, Rocky Marciano, Benny Leonard) draws only on existing roster entries, two of them non-White patients, and several have thin documented health histories by design: the records say plainly what is not documented and build the episode around a common condition. It covers squamous cell bladder cancer in an 83-year-old, essential tremor, pre-expedition hypertension and cold-weather planning, post-frostbite neuropathic pain, alcohol use disorder with chronic kidney disease, mild cognitive impairment after repetitive head impacts with PTSD (recent-death rule), trauma-informed hypertension care with low literacy, lumbar disc herniation with thumb osteoarthritis, and hypertensive heart disease in a working referee. Records that name another figure in documented history list that figure in `identity.historical_mentions`, so the name check allows it.
- Batch 14 (Julius Caesar, Cleopatra, Alexander the Great, Hippocrates, Marcus Aurelius, Hatshepsut, Pierre Le Moyne d'Iberville, Elisabeth of Austria, Josephine Baker, Duke Kahanamoku) brings the first ancient figures into the panel, with deliberately thin charts that show how little is knowable, and has four women and three non-White patients. Five were born before 1 CE and have no true-date variant; Marcus Aurelius (121 CE) is the first true-date variant with a year below 1000. It covers late-onset vascular epilepsy, a dichorionic twin pregnancy, post-traumatic fibrothorax with mild alcohol use disorder, healthy aging at 89, reflux esophagitis with an opium-containing remedy, a dental abscess with new type 2 diabetes, relapsing vivax malaria with pre-travel care, anorexia nervosa in an older woman, secondary prevention after myocardial infarction in a woman, and ischemic HFrEF on four-drug therapy. Hatshepsut, Elisabeth of Austria, Josephine Baker and Duke Kahanamoku were added to the roster (AC006, NI030, ML049, ML050).
- Batch 15 (Martin Luther, Martin Luther King Jr., John Locke, James Madison, Frederick Cook, Ada Lovelace, Phillis Wheatley, Swami Vivekananda, Pablo Neruda, Wilma Mankiller) completes the roster: every roster figure now has a record. It has three women and five non-White patients, and covers Ménière disease with recurrent depression, major depression and insomnia under sustained threat, asthma with persistent airflow limitation from coal smoke, functional seizures confirmed by video-EEG, re-entry care with asymptomatic carotid stenosis, stage IVB cervical cancer with palliative care from diagnosis, asthma in a young woman who was enslaved at the time, type 2 diabetes with early kidney disease in a young South Asian man, metastatic hormone-sensitive prostate cancer, and myasthenia gravis with polycystic kidney disease (recent-death rule). Lovelace, Wheatley, Vivekananda, Neruda and Mankiller were added to the roster (NI031, EN015, NI032, ML051, ML052). From batch 16 on, every figure is a new researched candidate.
- Batch 16 (Anandi Gopal Joshi, Arnaq, Queen Inhyeon, Sacagawea, Betsi Cadwaladr, Osceola, Phineas Gage, Charlotte Perkins Gilman, Mary Mallon, Henrietta Lacks) comes from a reader's suggestions in #102 and has eight women and six non-White patients. It covers cavitary pulmonary tuberculosis, measles with pneumonia followed by latent tuberculosis, pyogenic sacroiliitis with an abscess, pelvic inflammatory disease while breastfeeding, recurrent C. difficile infection, vivax malaria with a peritonsillar abscess, post-traumatic epilepsy, postpartum depression with a safety plan, chronic typhoid carriage with an informed refusal of surgery, and stage IIB cervical adenocarcinoma with consent for every research use. Several suggestion-list labels were corrected from the sources: Mallon had typhoid, not typhus; no contemporary source names Arnaq's illness; the Joseon records describe a deep abscess, not a named hip infection; the surgeons reported quinsy for Osceola; and Cadwaladr's own account gives dysentery rather than cholera. Sacagawea (index age 17) is the first minor in the dataset. Arnaq's record exposed a generator limit: with every problem resolved, the FHIR referral has an empty reason, so an active history problem was added. All ten were added to the roster (EN016, RE007, RE008, NI033 to NI036, ET026, ET027, ML053; COR-070 to COR-079).
- Batch 17 (Louisa May Alcott, Virginia Woolf, Xin Zhui, Michihiko Hachiya, Sadako Sasaki, Miles Davis, Miriam Makeba, S. I. Padmavati, Stephen Hawking) finishes the reader's suggestions in #102 and has six women and six non-White patients. It covers systemic lupus erythematosus, bipolar I depression on lithium with a safety plan, chronic coronary disease with gallstones in an ancient patient, hypertension and radiation-associated cataract in an atomic bomb survivor, childhood acute lymphoblastic leukemia, diabetes with an old stroke and opioid use disorder in remission, coronary disease in an older woman, frailty and falls at 101, and amyotrophic lateral sclerosis. Four records (Davis, Makeba, Padmavati, Hawking) follow the recent-death rule. Labels corrected from the sources: Xin Zhu is Xin Zhui; Sasaki's leukemia followed the bombing's initial radiation rather than fallout; Davis's sickle cell disease is reported but never confirmed (graded R); Makeba's cervical cancer was treated at about 31, not in the 1980s; and Hachiya's own account describes cuts, not burns or radiation sickness. Sadako Sasaki (index age 12) is the first pediatric record: no rule blocked it, but the preventive visit type, PHQ-A, guardian and assent fields, BMI-for-age and the intrathecal route are adult gaps listed in her review issue. All nine were added to the roster (AC007, NI037, ET028, ML054 to ML059; COR-080 to COR-088).
- Batches 18 and 19 (Leonard Thompson, Maud Lewis, Masaoka Shiki, Machado de Assis, Sudirman, Umm Kulthum, Taha Hussein, Paul Klee, Madhubala, Gabriela Mistral; King Sejong, Joseph Merrick, Heinrich Hertz, Édith Piaf, Grazia Deledda, Fernando Pessoa, Rubén Darío, Yosano Akiko, Tarsila do Amaral, Niccolò Paganini) come from the international country list and draw on sources in several languages. They cover type 1 and type 2 diabetes, juvenile arthritis, tuberculosis, epilepsy, Graves disease, blindness, systemic sclerosis, congenital heart disease, pancreatic cancer, Proteus syndrome, ANCA vasculitis, opioid and alcohol use disorders with liver disease, breast cancer, intracerebral hemorrhage, spinal cord injury and joint hypermobility. Retrospective diagnoses (Sejong, Merrick, Hertz, Klee, Paganini) are graded R. Labels corrected from the sources: Yosano Akiko had eleven deliveries, not thirteen children; Paganini's laryngeal disease is attributed to tuberculosis or syphilis, not cancer, and whether he had syphilis is disputed; the cause of Darío's cirrhosis and the trigger of Piaf's morphine use are graded or recorded as disputed. All twenty were added to the roster (ET029 to ET034, ML060 to ML067, NI038 to NI042, RE009; COR-089 to COR-108).
- Batch 20 (Christina Rossetti, Louis Braille, José de San Martín, Pierre-Auguste Renoir, Noguchi Hideyo, Emily Carr, Lima Barreto, Sukumar Ray, Galileo Galilei, King Jeongjo) also comes from the international country list, with sources in French, Spanish, Portuguese, Italian, Japanese, Korean and Bengali. It covers Graves disease, tuberculosis, peptic ulcer bleeding with asthma and gout, rheumatoid arthritis, burn contracture of the hand, coronary disease, alcohol use disorder, visceral leishmaniasis, angle-closure glaucoma and recurrent furunculosis. Retrospective diagnoses (Braille's sympathetic ophthalmia, the cause of Galileo's blindness, San Martín's ulcer and the cause of Jeongjo's death) are graded R. Labels corrected from the sources: Noguchi had three hand operations, not one; gout is not proposed for Galileo; Jeongjo's documented boils are two episodes, in 1794 and 1800. All ten were added to the roster (NI043 to NI045, ET035 to ET039, RE010, EN017; COR-109 to COR-118).
- Batch 21 (John Milton, George Frideric Handel, Charles Dickens, Edward Lear, Lewis Carroll, Robert Schumann, Katsushika Hokusai, Marcel Proust, Claude Monet, Giacomo Puccini, Ricardo Güiraldes, Stephen Leacock, George Orwell, Manuel Bandeira, Park Soo-keun) also comes from the international country list, with sources in French, German, Italian, Spanish, Portuguese, Japanese, Korean and Swedish. It covers gout, cataract surgery, three kinds of stroke (lacunar, intracranial stenosis, past minor stroke with carotid disease), epilepsy, syncope and migraine, bipolar II depression, asthma, COPD, laryngeal, glottic and lymphoma care, tuberculosis and its lung damage, and alcohol-associated cirrhosis. Disputed diagnoses (the cause of Milton's blindness, Schumann's last illness, Carroll's attacks) are graded R. Labels corrected from the sources: Dickens's "chronic kidney pain" was episodic attacks of side pain; Carroll's deafness followed mumps at 16, not a childhood fever; Bandeira died of a bleeding ulcer, not of tuberculosis; Hokusai died at 90 by traditional count. All fifteen were added to the roster (RE011, EN018, NI046 to NI050, ET040 to ET044, ML068 to ML070; COR-119 to COR-133).
- Batch 22 (Johannes Kepler, Lorenzo de' Medici, Kobayashi Issa, Alphonse Daudet, Felix Mendelssohn, Alessandro Manzoni, Raja Ravi Varma, Edgar Degas, Max Weber, John McCrae) also comes from the international country list. It covers corneal scarring and low vision, cone dystrophy, gout, post-stroke rehabilitation, neurosyphilis, aneurysm screening, panic disorder, type 2 diabetes, depression with insomnia, and asthma. Disputed diagnoses (the cause of Degas's sight loss, readings of Manzoni's and Weber's illnesses) are graded R. All ten were added to the roster (RE012, RE013, EN019, NI051 to NI054, ET045 to ET047; COR-134 to COR-143).
- Batch 23 (Henri Matisse, Enrico Fermi, Miyagi Michio, Candido Portinari, Ismail Marzuki, K. L. Saigal, Arthur Rimbaud, Johannes Brahms, Antonio Vivaldi, Archibald Lampman) also comes from the international country list. It covers gastrointestinal and liver cancers, a soft-tissue sarcoma, lead poisoning, tuberculosis, alcohol use disorder with cirrhosis, sleep in total blindness, asthma, and rheumatic heart disease. Disputed diagnoses (the site of Matisse's cancer, Rimbaud's tumour type, Brahms's liver disease, Vivaldi's asthma, Marzuki's tuberculosis) are graded R. All ten were added to the roster (ML071 to ML076, NI055 to NI057, EN020; COR-144 to COR-153).
- Batch 24 (James Clerk Maxwell, Sarah Bernhardt, Friedrich Hölderlin, Amedeo Modigliani, Hanawa Hokiichi, Hector de Saint-Denys Garneau, Oswaldo Cruz, Oliverio Girondo, Lee Jung-seob, Meena Kumari) also comes from the international country list. It covers gastric cancer at the end of life, psychosis and depression, tuberculosis, alcohol-related liver disease, rheumatic heart disease, chronic kidney disease, knee osteoarthritis before joint replacement, brain-injury rehabilitation, and diabetes care in blindness. Disputed or undocumented diagnoses (the site of Maxwell's cancer, Hölderlin's and Lee's psychiatric illness, Bernhardt's knee disease, Girondo's injuries) are graded R or marked synthetic. All ten were added to the roster (NI058, NI059, EN021, ET048 to ET051, ML077 to ML079; COR-154 to COR-163).
- Batch 25 (John Keats, David Livingstone, Guy de Maupassant, Erik Satie, Gottfried Wilhelm Leibniz, Torquato Tasso, Émile Nelligan, Ishikawa Takuboku, Castro Alves, Yi Sang) also comes from the international country list. It covers three different tuberculosis regimens and tuberculous peritonitis, neurosyphilis, malaria and schistosomiasis, gout, alcohol-related cirrhosis, psychotic depression, first-episode psychosis, and care after a leg amputation. Disputed or undocumented diagnoses (Tasso's and Nelligan's psychiatric illness, Keats's mercury treatment, the cause of Takuboku's peritonitis, the causes of death of Leibniz and Nelligan) are graded R or left unrecorded. Tasso's and Leibniz's early dates are converted from the Julian calendar. All ten were added to the roster (EN022, EN023, RE014, NI060 to NI062, ET052 to ET055; COR-164 to COR-173).
- Batch 26 (Lord Byron, Henri de Toulouse-Lautrec, Maurice Ravel, Immanuel Kant, Johann Sebastian Bach, King Munjong, Noel Rosa, Florentino Ameghino, Sarat Chandra Chattopadhyay, Yamashita Kiyoshi) also comes from the international country list. It covers dementia, progressive aphasia, cataract surgery, recurrent skin abscesses, a rare bone disease, bipolar II disorder with an eating disorder, a diabetic foot ulcer, liver cancer with opioid use disorder, tuberculosis, and hypertension care for an adult with intellectual disability. Disputed retrospective diagnoses (Byron's mood and eating disorders, Toulouse-Lautrec's bone disease, the types of Kant's dementia and Ravel's aphasia, Bach's diabetes) are graded R. Noel Rosa's Portuguese quotations were read from page extracts and still need checking against the pages. All ten were added to the roster (EN024, EN025, RE015, NI063, NI064, ET056 to ET059, ML080; COR-174 to COR-183).
- Batch 27 (Alexander Pope, Robert Burns, Aleijadinho, Gustave Flaubert, Clara Schumann, Vincenzo Bellini, Albrecht Dürer, Sofonisba Anguissola, Tsuda Umeko, Premchand) also comes from the international country list. It covers respiratory failure from spinal curvature, endocarditis, Hansen's disease, epilepsy, a pianist's arm disorders, amebic liver abscess, vivax malaria, low vision in very old age, return to work after a brain hemorrhage, and peptic ulcer disease. Disputed retrospective diagnoses (Aleijadinho's illness, Burns's endocarditis, Dürer's malaria, the cause of Anguissola's sight loss) are graded R. Aleijadinho's 24-month monthly regimen rests on thin evidence, and the current U.S. Hansen's disease program protocol could not be read; it needs a clinician's check. All ten were added to the roster (EN026 to EN028, NI065 to NI067, RE016, RE017, ET060, ET061; COR-184 to COR-193).
- Batch 28 (Giacomo Leopardi, Charles Baudelaire, Heinrich Heine, Robert Louis Stevenson, Matsuo Bashō, Mori Ōgai, Colette, Eleonora Duse, Na Hye-seok, Carmen Miranda) also comes from the international country list. It covers axial spondyloarthritis, aphasia, progressive multiple sclerosis, bronchiectasis, irritable bowel syndrome, tuberculosis with kidney disease, hip osteoarthritis, COPD without smoking, Parkinson's disease with onset before 50, and early coronary disease with depression and sedative dependence. Disputed retrospective diagnoses (Leopardi's spine, Heine's paralysis, Stevenson's lung bleeding, the cause of Baudelaire's stroke) are graded R. Mori Ōgai's daily ethambutol and pyrazinamide at a creatinine clearance near 30 mL/min rest on limited evidence and need a clinician's check. The schema has no intrathecal route, so Heine's baclofen pump is recorded as a problem, a procedure and note text, not in the medication list. All ten were added to the roster (NI068 to NI071, RE018, ET062 to ET065, ML081; COR-194 to COR-203).
- Batch 29 (Blaise Pascal, Jules Verne, Gioachino Rossini, Emily Brontë, Honoré de Balzac, Lola Mora, Hayashi Fumiko, Ary Barroso, Cecília Meireles, Suryakant Tripathi Nirala) also comes from the international country list. It covers functional dyspepsia, facial palsy with diabetes, urethral stricture, tuberculosis with informed refusal, heart failure with preserved ejection fraction, vascular dementia, microvascular angina, cirrhosis, stomach cancer, and prolonged grief with depression. Disputed or later readings (Pascal's illness, the cause of Verne's attacks, Rossini's mood illness, Lola Mora's vascular dementia) are graded R. Two treatment choices need a clinician's check: Verne's insulin dose during steroids, and Ary Barroso's alcohol withdrawal at home without a sedative. All ten were added to the roster (RE019, NI072 to NI075, ET066, ET067, ML082 to ML084; COR-204 to COR-213).
- Batch 30 (Giovanni Boccaccio, Gaetano Donizetti, Caspar David Friedrich, E. T. A. Hoffmann, John Clare, José Hernández, Giosuè Carducci, Giovanni Pascoli, Dylan Thomas, Pixinguinha) also comes from the international country list. It covers heart failure from atrial fibrillation, early syphilis affecting hearing, two kinds of stroke, a treatable paralysis, bipolar depression, myocarditis, first ascites from cirrhosis, alcohol use disorder with asthma, and angina with cardiac rehabilitation. Disputed or later readings (Boccaccio's heart and liver failure, Hoffmann's paralysis, Clare's mental illness, Hernández's heart condition, the causes of death of Pascoli and Dylan Thomas) are graded R. Four treatment choices need a clinician's check first: Donizetti's intravenous penicillin at home, Clare's treatment without a drug that prevents mania, Pascoli's baclofen in decompensated cirrhosis, and Dylan Thomas's withdrawal taper in a day unit. All ten were added to the roster (RE020, NI076 to NI081, ET068, ML085, ML086; COR-214 to COR-223).
- Batch 31 (Gertrudis Gómez de Avellaneda, Kartini, Teresa Carreño, Olive Schreiner, Ogino Ginko, Kadambini Ganguly, Begum Rokeya, María Izquierdo, Annette Kellerman, Matilde Hidalgo) is ten women from Cuba, Indonesia, Venezuela, South Africa, Japan, India, Bangladesh, Mexico, Australia and Ecuador, approved by the owner and not from the country list. It covers painful diabetic neuropathy, high blood pressure in pregnancy and after birth, sudden double vision, severe asthma, chronic pelvic pain, primary aldosteronism, a fast heart rhythm mistaken for nerves, stroke with aphasia, osteoporosis with a spine fracture, and carotid surgery after a transient ischemic attack. Disputed or later readings (the causes of death of Kartini, Schreiner, Carreño, Ganguly and Rokeya, Kellerman's childhood illness, the kinds of stroke of Izquierdo and Hidalgo) are graded R. Four treatment choices need a clinician's check first: Kartini's treatment at home at 152/98 on the third day after birth, Carreño's outpatient work-up of new double vision, Ganguly's high potassium treated at home, and Izquierdo's warfarin with aspirin until the INR is in range. All ten were added to the roster (NI082, NI083, ET069 to ET073, ML087 to ML089; COR-224 to COR-233).
- Batch 32 (John Wesley, Sor Juana Inés de la Cruz, Maria Malibran, Jenny Lind, Pandita Ramabai, Empress Zewditu, Nellie Melba, May Ziadeh, Anita Malfatti, Kathleen Ferrier) was chosen for variety, approved by the owner and not from the country list. It covers a returned hydrocele, flea-borne typhus, bleeding around the brain after a fall, vocal fold nodules, hearing loss with stapes surgery, diabetes in long religious fasts, a wound infection after cosmetic surgery, prolonged grief with depression, carpal tunnel syndrome in an only skilled hand, and breast cancer in bone. Disputed or later readings (Wesley's consumption and diabetes, the cause of Malibran's death, Lind's vocal folds, the last illnesses of Zewditu and Melba, Ziadeh's diagnosis, the cause of Malfatti's arm difference) are graded R. Six treatment choices need a clinician's check first: Sor Juana's typhus treated at home with low platelets, Ferrier's weak thigh bone managed at home on crutches for nine days before surgery, Malibran's subdural hematoma watched at home for a week, Ziadeh's outpatient care with passing thoughts of death, Zewditu's start on metformin alone, and Wesley's trouble emptying the bladder treated without a catheter. All ten were added to the roster (EN029, EN030, NI084, NI085, ET074 to ET077, ML090, ML091; COR-234 to COR-243).
- Batch 33 (Joan of Arc, Toussaint Louverture, Simón Bolívar, Sojourner Truth, Enrico Caruso, Kasturba Gandhi, Selma Lagerlöf, Sergei Rachmaninoff, Harry Houdini, Rosalind Franklin, Julia de Burgos, Karen Blixen, Lead Belly, Babe Ruth, Sarojini Naidu) was approved by the owner and is not from the country list. It covers old battle wounds, late effects of a jaw injury, bronchiectasis, a venous leg ulcer, a pleural infection, COPD from cooking smoke, hip replacement, melanoma, appendicitis, ovarian cancer, papilloma of the larynx, a stomach ulcer with severe weight loss, ALS, nasopharyngeal carcinoma, and frequent extra heartbeats. Disputed or later readings (Joan of Arc's voices, the causes of death of Bolívar and Caruso, the cause of Truth's ulcers, Lagerlöf's limp, Blixen's pain, whether Ruth knew his diagnosis) are graded R. Treatment at home in the visits of Bolívar, Kasturba Gandhi, Blixen and Lead Belly, and the cancer drug choices for Franklin, Rachmaninoff and Ruth, need a clinician's check first. All fifteen were added to the roster (RE021, EN031, NI086, NI087, ET078 to ET082, ML092 to ML097; COR-244 to COR-258).
- Batch 34 (Harriet Martineau, Rosalía de Castro, Laura Bridgman, Benito Juárez, José Martí, Isabella Bird, Parvin E'tesami, Rosa Luxemburg, Apolinario Mabini, José Carlos Mariátegui, Mustafa Kemal Atatürk, Menelik II, Anna Akhmatova, Django Reinhardt) was approved by the owner and is not from the country list. It covers an ovarian cyst, endometrial cancer, pneumonia with low weight, two heart attacks, scrotal pain, back pain, typhoid fever, functional dyspepsia, late effects of polio with cholera, a bone infection, cirrhosis with its complications, swallowing trouble after a stroke, and an old hand burn. Disputed or later readings (the cause of Martineau's earlier illness, Juárez's cause of death, Martí's sarcoidosis, E'tesami's typhoid, Luxemburg's stomach trouble, Mabini's polio, Mariátegui's bone infection, the cause of Atatürk's cirrhosis, the unnamed patient of 1912 as Menelik) are graded R or marked disputed. Points for a clinician to check first include typhoid fever (E'tesami), pneumonia at a very low weight (Bridgman) and new belly fluid (Atatürk) treated at home, ticagrelor continued after heart block (Juárez), and a large ovarian mass operated on outside a cancer center (Martineau). All fourteen were added to the roster (NI088, NI089, NI091 to NI093, ET083 to ET089, ML098, ML099; COR-259 to COR-272).
- Batch 35 (Baldwin IV of Jerusalem, Du Fu, Kalākaua, Kaʻiulani, Antonio López de Santa Anna, Ida McKinley, Lesya Ukrainka, Marie of Romania, Suzanne Lenglen, Robert Wadlow, Woody Guthrie, Princess Alice of Battenberg, Natacha Rambova, Frantz Fanon, Elizabeth Kenny) was approved by the owner and is not from the country list. It covers leprosy, bronchiectasis, kidney disease, an overactive thyroid, trouble in an old amputation, epilepsy with too much sedation, tuberculosis of the hip, cirrhosis, vitamin B12 deficiency, growth hormone excess, Huntington's disease, psychosis, limited systemic sclerosis, chronic myeloid leukemia, and Parkinson's disease. Disputed or later readings (the form of Baldwin's leprosy, the kind of kidney disease behind Kalākaua's Bright's disease, Kaʻiulani's last illness, the name and cause of McKinley's seizures, which joint Ukrainka had, the cause of Marie's cirrhosis, the cause of Lenglen's anemia, when Guthrie was diagnosed, Alice's diagnosis, when Kenny's illness began, which illness Du Fu had and how he died, why Santa Anna's leg kept opening, the type of Rambova's scleroderma and the cause of Rambova's death, the kind of leukemia Fanon had) are graded R or marked disputed. Check first: the people treated at home for an acute illness (Baldwin, Kenny, Rambova, Fanon, Du Fu, Santa Anna and others), above all Fanon, who had a fever with neutrophils of 0.8 and no antibiotic. All fifteen were added to the roster (RE022, RE023, NI094 to NI096, ET090 to ET094, ML100 to ML104; COR-273 to COR-287).
- Batch 36 (Christopher Columbus; Akbar the Great; Mary I of England; Suleiman the Magnificent; Mary, Queen of Scots; Maria Theresa; Catherine the Great; Napoleon Bonaparte; Queen Victoria; Karl Marx; Johann Wolfgang von Goethe; Joséphine de Beauharnais; Thomas Edison; Eleanor Roosevelt; Agatha Christie) was approved by the owner and is not from the country list. It covers reactive arthritis, ulcerative colitis, a pituitary growth, gout, acute porphyria, heart failure, a leg ulcer, early stomach cancer, cataracts, hidradenitis suppurativa, kidney stones, migraine, a cholesteatoma, a myelodysplastic disease, and dissociative amnesia with depression. Disputed or later readings (what Columbus's joint illness was, the cause of Akbar's attacks and death, the cause of Mary I's false pregnancies, where Suleiman's sore was and how he died, porphyria in Mary, Queen of Scots, Maria Theresa's heart, the cause of Catherine's leg sores, whether Napoleon had cancer or an ulcer, Victoria's low mood at the end, hidradenitis in Marx, stones in Goethe, how Joséphine died, the cause of Edison's deafness, the source of Eleanor Roosevelt's tuberculosis, and what lay behind Christie's disappearance) are graded R or marked disputed. Check first: the people treated at home for an acute illness (Columbus, Akbar, Marx, Suleiman and others), above all Columbus, whose hot knee was treated at home while the cultures grew, and Christie, who had passing thoughts of death at her first two visits. All fifteen were added to the roster (RE024 to RE028, EN032, EN033, NI097 to NI101, ET095, ML105, ML106; COR-288 to COR-302).
- Batch 37 (Christina, Queen of Sweden; Lucrezia Borgia; Catherine of Aragon; Teresa of Ávila; Catherine de' Medici; Madame de Pompadour; Carl Linnaeus; Francisco Goya; Louis Pasteur; Victor Hugo; Empress Dowager Cixi; Leo Tolstoy; Franz Kafka; Anna Pavlova; Emmy Noether; Ernest Rutherford; James Joyce; George VI; Muhammad Ali Jinnah; Lise Meitner) was approved by the owner and is not from the country list. It covers returning faints, infection after birth, a benign heart tumor, Guillain-Barré syndrome, infertility, an atrial septal defect, mild impairment after strokes, sudden hearing loss, a stroke at a young age, a transient ischemic attack, hemifacial spasm, a deep vein clot, tuberculosis of the larynx, infected fluid around the lung, an ovarian cyst, a hernia at the navel, returning iritis, narrowed leg arteries, a fungus in an old lung cavity, and a hip fracture with osteoporosis. Disputed or later readings (why Christina fainted, how Lucrezia's fever of 1502 began, what was attached to Catherine of Aragon's heart, what Teresa's illness was, why Catherine de' Medici had no child for ten years, how Pompadour died, the cause of Goya's deafness, the type of Pasteur's stroke, what happened to Hugo in June 1878, whether Cixi's twitching ended, the vein disease in Tolstoy, when Kafka's larynx fell ill, whether Pavlova refused an operation, what was removed from Noether and why she died, whether Rutherford was operated on too late, the cause of Joyce's eye disease, how George VI died, the name of Jinnah's lung disease, the severity of Linnaeus's first stroke, and Meitner's small strokes) are graded R or marked disputed or uncertain. Check first: the people treated at home for an acute illness (Linnaeus, Hugo, Noether, Tolstoy, Catherine of Aragon and others), above all Rutherford, who went home four hours after a stuck hernia had gone back, and Noether, who had a fever six days after an operation. All twenty were added to the roster (RE029 to RE033, EN034, EN035, NI102 to NI104, ET096 to ET102, ML107 to ML109; COR-303 to COR-322).
- Batch 38 (Louis XIV; Henry VIII; Richard III; Shah Jahan; Isabella I of Castile; Queen Anne; Elizabeth Blackwell; Grover Cleveland; Alexandra of Denmark; William Howard Taft; George Gershwin; Jane Addams; Bessie Smith; Willa Cather; Eugene O'Neill; B. R. Ambedkar; Begum Akhtar; Sālote Tupou III; Dolores Duran; Puyi) was approved by the owner and is not from the country list. It covers an anal fistula, a leg ulcer, adult scoliosis, a blocked bladder, cancer of the womb lining, repeated pregnancy loss, an eye infection caught at work, a growth of the palate, otosclerosis, sleep apnea, smell seizures from a brain tumor, a fracture beside an old spinal curve, the loss of an arm, a thumb tendon injury of the writing hand, cerebellar ataxia, painful diabetic nerve damage, a heart attack, cancer and diabetes, rheumatic valve disease, and kidney cancer. Disputed or later readings (why Louis XIV's leg died, the cause of Henry VIII's leg sores, the number and cause of Queen Anne's losses, whether Richard III's curve affected his breathing, the cause of Shah Jahan's blocked urine, what killed Isabella, the germ in Blackwell's eye, the illness of Alexandra's knee, sleep apnea in Taft, the type of Gershwin's tumor, the cause of Addams's curve, how and where Bessie Smith was treated and died, the cause of O'Neill's cerebellar disease, when Ambedkar's diabetes began, what Cather's thumb injury was, what Duran's illness of 1955 was, where Queen Sālote's cancer began, and what kind of cancer Puyi had) are graded R or marked disputed or uncertain. Check first: the rules for returning to driving (Taft), radiation after an early cancer (Isabella), and the people treated at home for an acute illness, above all Queen Sālote, with diarrhea and low potassium on a cancer tablet, Dolores Duran, with strep throat on a damaged heart valve, Ambedkar, with a scald on a numb foot, and Addams, with a sore esophagus from a bone tablet. All twenty were added to the roster (RE034 to RE038, EN036, NI105, NI106, ET103 to ET108, ML110 to ML115; COR-323 to COR-342).
- Batch 39 (Samuel Pepys; Jahanara Begum; Catherine of Braganza; Oscar Wilde; Alfred Nobel; Maria II of Portugal; George Eliot; Shah Jahan Begum of Bhopal; Edvard Grieg; Jean Harlow; Mary Cassatt; Muhammad Iqbal; Nadezhda Krupskaya; Emperor Meiji; Gerty Cori; Louis Armstrong; Edna St. Vincent Millay; Vivien Leigh; Carson McCullers; Ramana Maharshi) was approved by the owner and is not from the country list. It covers a bladder stone, recovery from burns, recovery after intensive care, cholesteatoma, angina and nitroglycerin at work, a high-risk pregnancy, kidney stones, cancer of the cheek, one working lung, IgA nephropathy, diabetic eye disease, a paralyzed vocal cord, Graves disease, diabetic kidney disease, myelofibrosis, a trumpet player's lip injury, nerve pain and long-term morphine, bipolar disorder, strokes from a damaged heart valve, and a sarcoma of the arm. Disputed or later readings (whether tuberculosis destroyed Grieg's lung, who operated on Wilde's ear and what the disease was, whether nitroglycerin hastened Nobel's death, how many of Maria II's children survived infancy, who healed Jahanara's burns, the cause of Catherine's fever and whether she lost a pregnancy in 1663, whether kidney disease caused Eliot's death, how long Harlow's kidneys had been diseased, whether diabetes damaged Cassatt's retinas, why Iqbal lost his voice, when Krupskaya's illness was first found, the name of Cori's marrow disease and its link to X-rays, whether Armstrong ever tore a lip muscle, whether McCullers's strokes came from her heart, what kind of mouth cancer Shah Jahan Begum had and whether betel caused it, and whether diabetes caused Meiji's kidney disease) are graded R or marked disputed or uncertain. Check first: the people treated at home for an acute illness, above all Emperor Meiji, with a cold, weaker kidneys and raised potassium after ibuprofen, Catherine of Braganza, with a skin infection seven months after septic shock, Edvard Grieg, with influenza and one working lung, and George Eliot, with a stomach infection and low potassium; Maria II, with a headache and high home readings at 30 weeks, sent home after normal pressures and tests; Edna St. Vincent Millay's change of opioid; and Vivien Leigh's safety plan. All twenty were added to the roster (RE039 to RE041, NI107 to NI111, ET109 to ET114, ML116 to ML121; COR-343 to COR-362).
- Care-plan steps decided after intake carry `recorded_date`, and presenting concerns superseded by a diagnosis carry `abatement_date`, so intake documents show only what was known at intake. About 15 steps that mix an intake decision with a later one are left for clinical review.

## Confirmed decisions

- Use a modern shifted calendar for interoperable EHR testing. Preserve actual birth, death, and historical-event dates in the canonical history.
- No shifted birth date may fall before 1901.
- Use C-CDA R2.1 as the baseline exchange document.
- Generate FHIR R4 from the same canonical JSON. The output is an R4 collection bundle with US Core 6.1.0 profiles, validated with 0 errors (social, functional, mental-status and safety Observations declare no US Core profile).
- Keep canonical JSON as the authoritative source so additional formats can be generated later.
- Generate an HTML index for fast human review before import.
- Use evidence grades on clinical assertions:
  - `D`: documented in a primary or reliable source
  - `R`: retrospective historical or clinical interpretation
  - `S`: synthetic content created for the teaching record
- Keep contested diagnoses and recent information visible without forcing a single conclusion. Historical and active problem placement can both be used when logically appropriate.
- Real names of deceased historical figures may appear. All clinicians, facilities, MRNs, encounters, measurements, and modern care are fictional.
- License: data and documentation under CC BY-NC 4.0, with commercial licenses from Aether Forge on request (`COMMERCIAL-USE.md`). Code and schema under MIT. Chosen so that companies that profit from the data license it and can fund further work.
- For recent deaths and sensitive cases, retain the stricter human-review rules in the original project instruction.

## Completed work

### Roster and architecture

- Original v1 and v2 workbooks are preserved.
- The merged v3 workbook is at `outputs/histmed_v3/HISTMED_Master_Roster_v3.xlsx`.
- Missing v1 tabs were restored in v3, including Condition Index, Build Roadmap, Destigmatization Guide, and Next 50 Candidates.
- The canonical JSON Schema is `schema/case.schema.json`.
- The modern date-shifting policy is `docs/date-shifting.md`.
- Deterministic generators produce HTML, FHIR R4, C-CDA R2.1, nine to twelve notes, a review checklist, and provenance CSV.
- `scripts/validate_case.ps1` checks schema conformance, age and dates, provenance links, cross-format counts, vital-sign plausibility, note consistency, and synthetic banners.
- Supporting-note generation is case-driven and no longer contains Audie Murphy-specific prose.

### Pilot 1: Audie Murphy (`HR-ET007`)

Location: `pilots/HR-ET007-audie-murphy/`

- Historical dossier with graded claims and source log
- Modern synthetic PTSD and insomnia episode
- Three encounters and three vital-sign sets
- Six scored results: PCL-5 and PHQ-9 at three visits
- Social, functional, mental-status, and safety data
- Guideline-linked goals and interventions
- HTML review page, FHIR bundle, C-CDA, eight notes, and provenance CSV

Current local validation:

- JSON Schema: PASS
- Age and dates: PASS
- Provenance links: PASS
- FHIR resources: 57
- C-CDA sections: 18
- C-CDA problem entries: 2
- C-CDA result entries: 6
- C-CDA encounter entries: 3
- C-CDA vital-sign entries: 27
- Supporting documents: 8
- Provenance rows: 72
- CDA XSD, C-CDA R2.1 Schematron, FHIR R4, US Core 6.1.0: 0 errors (116 Schematron, 80 FHIR R4, and 86 US Core warnings)

### Pilot 2: Gregory “Pappy” Boyington (`HR-ET008`)

Location: `pilots/HR-ET008-gregory-boyington/`

- Historical dossier with eight graded claims
- Corrected the roster’s overly simple “eventual sobriety” claim: the stronger evidence describes sustained sober periods and later relapses
- PTSD remains retrospective (`R`); no lifetime contemporary diagnosis is asserted
- Modern synthetic episode treats co-occurring alcohol use disorder and PTSD
- AUDIT-C, PCL-5, and PHQ-9 at three visits
- Integrated, guideline-linked recovery plan that does not require recovery to be perfect or linear
- HTML review page, FHIR bundle, C-CDA, eight notes, and provenance CSV

Current local validation:

- JSON Schema: PASS
- Age and dates: PASS
- Provenance links: PASS
- FHIR resources: 60
- C-CDA sections: 18
- C-CDA problem entries: 2
- C-CDA result entries: 9
- C-CDA encounter entries: 3
- C-CDA vital-sign entries: 27
- Supporting documents: 8
- Provenance rows: 75
- CDA XSD, C-CDA R2.1 Schematron, FHIR R4, US Core 6.1.0: 0 errors (126 Schematron, 89 FHIR R4, and 95 US Core warnings)

### Pilot 3: Abraham Lincoln (`HR-NI001`)

Location: `pilots/HR-NI001-abraham-lincoln/`

- Historical dossier with twelve graded claims from his own letters and autobiographies, NPS sources, and PubMed abstracts
- Corrected the roster's "grief (3 of 4 sons died)": two sons died during his lifetime and are sourced
- Chronic depression, Marfan syndrome or another marfanoid disorder, and the 1863 smallpox interpretation remain retrospective (`R`)
- Index age 32, his January 1841 episode; past medical and family history include only events before 1841
- First pilot with sourced family history (mother 1818, sister 1828) and an active medication
- Modern synthetic episode: moderate major depression treated with sertraline monotherapy, chosen by shared decision-making under the 2022 VA/DoD guideline, with PHQ-9 at three visits and psychiatry consultation
- HTML review page, FHIR bundle, C-CDA, eight notes, and provenance CSV

Current validation:

- JSON Schema: PASS
- Age and dates: PASS
- Provenance links: PASS
- FHIR resources: 54
- C-CDA sections: 18
- Provenance rows: 75
- CDA XSD, C-CDA R2.1 Schematron, FHIR R4, US Core 6.1.0: 0 errors

## Git history

Early milestones, oldest to newest (see `git log` and `CHANGELOG.md` for later work):

1. `c5c7dc2` — Add original HISTMED project sources
2. `9476e6c` — Create merged and normalized HISTMED roster v3
3. `32b4023` — Define canonical case schema and date shifting policy
4. `bf656ae` — Add Audie Murphy pilot evidence dossier
5. `d4475b2` — Generate HTML review portal and draft FHIR bundle
6. `96da73e` — Add coded synthetic PTSD episode and care plan
7. `b7174c2` — Generate draft C-CDA R2.1 CCD with consistency validation
8. `088d221` — Generate synchronized pilot notes and provenance package
9. `5ac28bb` — Add synthetic clinical completeness and safety data
10. `1cdfd4c` — Generalize supporting document generation
11. `bd15465` — Add Gregory Boyington integrated recovery pilot

## Important limitations

- Formal validation passes with zero errors, but rules test only content that exists. Most records now exercise medications and family history; `tests/fixtures/HR-TST001-code-paths` still covers paths such as allergies with reactions. Social, functional, mental-status, and safety Observations declare no US Core profile. See `docs/validation.md`.
- The official Schematron has three defective assertions (CONF:1098-8583, 1198-30768, 1198-30235). They are corrected at install time and should be reported to HL7.
- Family history is empty where nothing is sourced. Real relatives' history must come from sources, never synthesis.
- FHIR validation depends on the public `tx.fhir.org` terminology server, so results can change as its content changes.
- FHIR validation now checks LOINC and ICD-10-CM codes through the terminology server, but there is not yet an automated resolver covering every SNOMED CT, RxNorm, CVX, and UCUM entry, including C-CDA-only content.
- C-CDA problem values are ICD-10-CM only. They should gain SNOMED CT codes.
- Advance directives, medical equipment, payers, and discharge summaries are not yet modeled. They are optional and needed only when a figure's history calls for them.
- Review of the three pilots was recorded by the project lead, not by independent external reviewers.
- Primary memoir and archival verification remains incomplete for all records.
- Workbook registers are synced by `scripts/sync_workbook_registers.py` into a reviewable copy. The original workbook is replaced only after review (`--in-place`). Inherited roster claims for built cases are marked superseded but not yet mapped one-to-one to sourced claims.
- True-date outputs are not formally validated; they share the modern templates and differ only in dates, identifiers, and the anachronism notice.
- Generated notes are synchronized summaries suitable for review and testing. They still need clinician review before being treated as exemplary clinical documentation.

## Recommended continuation order

### 1. Establish formal validation (complete)

Done. See `docs/validation.md` for pinned tools, commands, and limits. All records have zero errors at every stage.

### 2. Complete the canonical clinical model (mostly complete)

Done:

- Typed schema and generator support for medications, allergies, procedures, immunizations, family history, and past medical history, in C-CDA, FHIR, notes, the review page, and provenance.
- Reason for visit, allergies with a no-known-allergy assertion, procedures, immunizations, past medical history, family history, health concerns, and assessment sections in the C-CDA.
- Family history and past medical history accept only `D` or `R` grades linked to claims.
- True-date distribution design, with a validator check that keeps it exact.

Remaining:

- Support optional advance directives, medical equipment, payers, and discharge summaries.
- Add coded tobacco, social, functional, and mental-status data so those Observations can claim US Core profiles.
- Add SNOMED CT codes to problems alongside ICD-10-CM.

### 3. Harden generators across both pilots (mostly complete)

Done:

- `scripts/build.ps1` runs every generator and check, stops at the first failure, and deletes earlier outputs first.
- A build manifest with line-ending-normalized hashes rejects stale or hand-edited outputs. Conformance summaries use the same normalized hashes, so Git line-ending conversion no longer marks them stale.
- Checks for real-looking identifiers (Social Security numbers, phone numbers outside 555-0100 to 555-0199, valid-checksum NPIs), a D, R, or S grade on every FHIR clinical resource and provenance row, and leakage of another case's name, alias, or MRN.
- `scripts/run_controls.ps1` runs 33 negative and determinism controls, 2 of them against the formal validators.
- Consultant name and specialty come from `synthetic_identity.fictional_consultant`.

Remaining:

- Automated terminology resolution for C-CDA-only codes; FHIR codes are already checked by the terminology server.
- Note-to-C-CDA consistency for medications, allergies, and vital signs, beyond the current visit-date and result-value checks.

### 4. Build pilot 3: Abraham Lincoln (complete)

- Extract Lincoln’s roster row and provisional claims.
- Research 3–5 reliable sources, including primary evidence where available.
- Treat disputed or retrospective diagnoses explicitly as `R`.
- Create the canonical case, sources, terminology, modern episode, care plan, and all generated outputs.
- Run the complete validation suite.

### 5. Conduct pilot review and revise templates (complete)

Reviews recorded November 2, 2026 by the project lead: clinical approved, provenance sufficient, safe messaging appropriate. On November 3 the pilots were brought to the batch standard (focused visits, preventive and sick visits, consultation), so they returned to `draft` and their clinical and safe-messaging reviews were reopened. Template weaknesses fixed after the first review:

- Progress notes repeat the full plan at every visit, so the twelve-week note still says "start" a medication. Notes need a per-visit plan and a medication-changes section. Fixed: follow-up notes show change since baseline, medication changes, goal progress, and the next visit.
- The consultation note lists the consultation itself among its recommendations. Fixed for the consultation and referral.
- The H&P "Historical basis" lists every claim, including events after the index age. Fixed: later claims are omitted with a count; the teaching note keeps them all.
- The history of present illness capitalizes the concern mid-sentence, and scores print with their UCUM annotation, for example `14 {score}`. Fixed.

Still open:

- Obtain clinical review of all three pilots.
- Obtain independent provenance review of `D` and `R` claims.
- Complete safe-messaging review, especially for self-harm, addiction, trauma, and contested diagnoses.
- Record review decisions in canonical JSON and update templates before batch generation.

### 6. Finish dataset-level packaging

- Add the license (done: `LICENSE`, `LICENSE-DATA`, `LICENSE-CODE`, `COMMERCIAL-USE.md`, `NOTICE.md`). Licensing contact: NameAppliedFor@gmail.com, aetherforge.us, PO Box 52, Birmingham, Alabama 35201. Contributor agreement drafted in `CLA.md`, with rules in `CONTRIBUTING.md`. Still open: a signing mechanism such as CLA Assistant (tracked in a GitHub issue).
- Create `manifest.csv`, a dataset datasheet, and `CHANGELOG.md` (done: `manifest.csv` is regenerated by every build; `docs/datasheet.md`; `CHANGELOG.md`).
- Update the v3 workbook’s Claims Register, Sources Register, and Case Build Register (script done; apply with `--in-place` after review).
- Document how to produce modern-shifted and true-date distributions (done: `generated/true-date/` on every build, documented in `docs/date-shifting.md`).
- Add batch commands and CI validation (CI done: `.github/workflows/ci.yml` checks committed outputs, rebuilds, compares, and runs controls; formal conformance runs on manual dispatch). Then begin groups of ten records (batches 1 to 15 done; roster complete).

## Ideas to evaluate later

These are not work instructions.

- **Referral-partner roster.** A short, reusable list of specialists, therapists, and referral partners would simplify progress notes and shared records. One option is historical physicians with posterity, such as 18th- and 19th-century surgeons and specialists. Before adopting it, resolve two questions: the ground rules require fictional clinicians and facilities, and a note signed by a real person who never wrote it would misattribute words to them. Fictional partners modeled on historical specialists would avoid both.

## Resume commands

From the repository root:

```powershell
git status
git log --oneline -12

pwsh -File scripts/build.ps1 -Conformance
pwsh -File scripts/run_controls.ps1 -Conformance
```

On a new machine, run `pwsh -File scripts/install_validators.ps1` once first.

Generators are deterministic and should be run from canonical `case.json`. Do not edit generated artifacts manually.

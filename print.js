const printDocument = document.getElementById("print-document");

function printPage(title, content, subtitle = "") {
  return `<section class="print-page"><header class="print-header">
    <p>The Storyteller’s Forge</p><h1>${title}</h1>${subtitle ? `<div>${subtitle}</div>` : ""}
    </header>${content}</section>`;
}

function printBlock(title, body) {
  return `<section class="print-block"><h2>${title}</h2>${body}</section>`;
}

function printLines(number) {
  return `<div class="write-lines">${"<span></span>".repeat(number)}</div>`;
}

function printStory(story) {
  return printBlock(story.title, `<p>${story.instruction}</p>${story.bank ? wordBank(story.bank) : ""}
    <p class="print-gap-story">${gapText(story.text, (index, cue) =>
      `<span class="print-blank">${index + 1} <span></span>${cue ? ` (${cue})` : ""}</span>`)}</p>`);
}

function printTimeline(scenarios) {
  return scenarios.map(scenario => printBlock(scenario.title, `<div class="print-timeline">
    ${timelineSentences(scenario)}<ul>${tenseRoles.map(({ role }) => `<li>____ ${role}</li>`).join("")}</ul>
    </div>`)).join("");
}

function printChoices(questions, start = 0) {
  return `<ol class="print-choice-list" start="${start + 1}">${questions.map(([question, options]) =>
    `<li><p>${escapeHtml(question)}</p><div class="print-options">${options.map((option, index) =>
      `<span><b>${letters[index]}.</b> ${escapeHtml(option)}</span>`).join("")}</div></li>`).join("")}</ol>`;
}

function printWritingTasks(includeModels) {
  return writingTasks.map(({ title, prompt, model }, index) => printBlock(`${letters[index]}. ${title}`,
    `<p>${escapeHtml(includeModels ? model : prompt)}</p>`)).join("");
}

function printChecklist() {
  return `<ul class="print-checklist">${writingChecklist.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function studentPages() {
  const matchGuide = "Match the bold verb phrases to their jobs. Use A–D once per scene.";
  const gameGuide = "Circle the option that best completes each sentence. For two blanks, choose the correct pair.";
  return [
    printPage("The Secret of the Lighthouse", `
      <div class="name-line">Name _________________________________ <span>Date ________________</span></div>
      <div class="print-story-grid">${lighthouseCards(false)}</div>`,
      "Read each story moment. Answer the four questions before checking the rules."),
    printPage("Identify the Timeline", tenseReference() + printTimeline(timelines.slice(0, 3)), matchGuide),
    printPage("Identify the Timeline · continued", printTimeline(timelines.slice(3)), matchGuide),
    printPage("Tenses in Context", tenseStories.map(printStory).join(""),
      "Put each verb in the correct narrative tense. Some gaps need more than one word."),
    printPage("Repair the Verb", `<ol class="print-repairs">${tenseRepairs.map(([sentence]) =>
      `<li>${emphasis(sentence)}${printLines(1)}</li>`).join("")}</ol>`,
      "Replace the bold verb phrase. Keep the meaning of the sentence."),
    printPage("Bridge the Gap", `
      <dl class="print-toolbox">${connectorGroups.map(({ role, words }) =>
      `<div><dt>${role}</dt><dd>${words.join(" · ")}</dd></div>`).join("")}</dl>
      ${connectorStories.map(printStory).join("")}`,
      "Use the Connector Toolbox and each story’s word bank."),
    printPage("Choose the Connector", printChoices(connectorChoices),
      "Circle the option that best matches the relationship between the ideas."),
    printPage("Connect the Thoughts", `<ol class="print-joins">${joins.map(([word, pair]) =>
      `<li><strong>${word}</strong> · ${escapeHtml(pair)}${printLines(2)}</li>`).join("")}</ol>`,
      "Use the given connector to combine the sentences. If you start with the connector clause, put a comma after it."),
    printPage("Narrative Tense Challenge · 1–12", `<div class="print-game">
      ${printChoices(gameCards.slice(0, 6))}${printChoices(gameCards.slice(6, 12), 6)}</div>`, gameGuide),
    printPage("Narrative Tense Challenge · 13–24", `<div class="print-game">
      ${printChoices(gameCards.slice(12, 18), 12)}${printChoices(gameCards.slice(18), 18)}</div>`, gameGuide),
    printPage("A Folk Tale with a Twist", printWritingTasks(false) + `
      <div class="print-planner">${["Character and setting", "What had already happened?", "What had been going on?", "Twist and ending"].map(prompt =>
      `<div><b>${prompt}</b>${printLines(2)}</div>`).join("")}</div>
      <h2 class="draft-title">Draft</h2>${printLines(12)}<h2 class="draft-title">Review</h2>${printChecklist()}`,
      "Choose A or B. Write 100–140 words. Use all four narrative tenses and a range of connectors."),
  ];
}

function keyList(items) {
  return `<ol class="key-list">${items.map(item => `<li>${item}</li>`).join("")}</ol>`;
}

function keyStory(story) {
  return printBlock(story.title, `<p class="compact-key">${story.answers.map((variants, index) =>
    `<span><b>${index + 1}.</b> ${escapeHtml(variants.join(" / "))}</span>`).join(" · ")}</p>`);
}

function teacherPages() {
  return [
    printPage("Teacher Key · Revision & Timeline", `
      ${printBlock("The Secret of the Lighthouse", keyList(lighthouse.map(({ answer }, index) =>
        `<b>${tenseRoles[index].name}</b> · ${answer}`)))}
      ${printBlock("Identify the Timeline", `<table class="print-table"><thead><tr><th>Scene</th>
        ${tenseRoles.map(({ role }) => `<th scope="col">${role}</th>`).join("")}</tr></thead>
        <tbody>${timelines.map(({ title, sentences }) => `<tr><th scope="row">${title}</th>${tenseRoles.map((_, role) =>
          `<td>${letters[sentences.findIndex(([target]) => target === role)]}</td>`).join("")}</tr>`).join("")}</tbody></table>`)}
      `),
    printPage("Teacher Key · Tenses in Context", tenseStories.map(keyStory).join("") +
      printBlock("Repair the Verb", keyList(tenseRepairs.map(([, answers, reason]) =>
        `<b>${escapeHtml(answers.join(" / "))}</b> · ${reason}`)))),
    printPage("Teacher Key · Connectors", connectorStories.map(keyStory).join("") +
      `<p class="key-note">In The Troll’s Tale, either order is acceptable for <i>Suddenly</i> and <i>Unexpectedly</i>. Use each one once.</p>` +
      printBlock("Choose the Connector", keyList(connectorChoices.map(([, options, correct, reason]) =>
        `<b>${letters[correct]}. ${escapeHtml(options[correct])}</b> · ${reason}`))) +
      printBlock("Connect the Thoughts", keyList(joins.map(([, , model]) => escapeHtml(model))) +
        `<p>Accept other grammatically correct combinations that preserve the meaning.</p>`)),
    printPage("Teacher Key · Narrative Tense Challenge", `<div class="key-columns">${[0, 12].map(start =>
      `<ol class="key-list" start="${start + 1}">${gameCards.slice(start, start + 12).map(([, options, correct, , reason]) =>
        `<li><b>${letters[correct]}. ${escapeHtml(options[correct])}</b><br>${reason}</li>`).join("")}</ol>`).join("")}</div>`),
    printPage("Teacher Key · Writing", printWritingTasks(true) +
      printBlock("Review checklist", printChecklist()),
      "Model excerpts for the two tasks. Students can expand them into complete 100–140 word stories."),
  ];
}

function renderPrint(kind) {
  const pages = kind === "teacher" ? teacherPages() : studentPages();
  printDocument.innerHTML = pages.join("");
  printDocument.querySelectorAll(".print-page").forEach((page, index) => {
    page.insertAdjacentHTML("beforeend", `<footer class="print-footer"><span>${kind === "teacher" ? "Teacher Answer Key" : "Student Practice Pack"}</span>
      <span>${index + 1} / ${pages.length}</span></footer>`);
  });
}

const printKind = new URLSearchParams(window.location.search).get("print");
if (["student", "teacher"].includes(printKind)) {
  document.body.classList.add("print-preview");
  document.querySelectorAll("body > .hero, body > .section-nav, body > .main").forEach(element => { element.hidden = true; });
  const label = printKind === "teacher" ? "Teacher Answer Key" : "Student Practice Pack";
  document.title = `${label} | The Storyteller’s Forge`;
  printDocument.hidden = false;
  renderPrint(printKind);
  printDocument.insertAdjacentHTML("beforebegin", `<nav class="preview-actions" aria-label="Print controls">
    <a class="button button-outline" href="./index.html#print">Back to Print &amp; PDFs</a>
    <button class="button button-primary" type="button">Print / Save as PDF</button></nav>`);
  document.querySelector(".preview-actions button").addEventListener("click", () => window.print());
} else {
  renderLesson();
  renderGame();
  activateSection();
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !sectionIds.includes(link.hash.slice(1)) || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
    activateSection(true);
  });
  window.addEventListener("hashchange", () => activateSection(true));
  window.addEventListener("beforeprint", () => renderPrint("student"));
}

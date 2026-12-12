const letters = "ABCD";
const sectionIds = ["revision", "timeline", "tenses", "connectors", "game", "writing", "print"];
const sectionLinks = [...document.querySelectorAll("[data-section]")];

function escapeHtml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, character => entities[character]);
}

function emphasis(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function sectionHeading(id, title, guide = "") {
  return `<div class="section-heading"><h2 id="${id}-title" tabindex="-1">${title}</h2>
    ${guide ? `<p>${guide}</p>` : ""}</div>`;
}

function tenseReference() {
  return `<dl class="tense-reference">${tenseRoles.map(({ name, role, form }) =>
    `<div><dt>${name}</dt><dd>${role}<small>${form}</small></dd></div>`).join("")}</dl>`;
}

function lighthouseCards(withReveals) {
  return lighthouse.map(({ title, alt, story, question, answer }, index) => {
    const { name, form } = tenseRoles[index];
    return `<article class="story-card" data-tense="${index}">
      <img src="assets/lighthouse-${index + 1}.webp" alt="${escapeHtml(alt)}" width="520" height="275">
      <div class="story-body">
        <h3>${title}</h3><p class="story-text">${emphasis(story)}</p>
        <p class="story-question"><strong>Think</strong> ${question}</p>
        ${withReveals ? `<details><summary>Reveal the rule</summary><div class="reveal-panel">
          <b>${name}</b> · ${form}<p>${answer}</p></div></details>` : '<div class="write-lines"><span></span><span></span></div>'}
      </div>
    </article>`;
  }).join("");
}

function checkForm(id, body) {
  return `<form class="exercise-form" id="${id}" autocomplete="off">${body}
    <div class="form-actions">
      <button class="button button-primary" type="submit">Check answers</button>
      <button class="button button-outline" type="button" data-show>Show answers</button>
      <button class="button button-plain" type="reset">Clear</button>
    </div><p class="feedback" role="status"></p>
  </form>`;
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/[.!?,]+$/, "").trim().replace(/\s+/g, " ");
}

function connectForm(id, answers, explanations = [], distinct = []) {
  const form = document.getElementById(id);
  const fields = [...form.querySelectorAll("[data-answer]")];
  const feedback = form.querySelector(".feedback");

  function clear() {
    for (const field of fields) {
      field.removeAttribute("data-state");
      field.removeAttribute("aria-invalid");
    }
    feedback.textContent = "";
  }

  function show() {
    clear();
    feedback.innerHTML = `<strong>Answer key</strong><ol>${answers.map((variants, index) =>
      `<li><b>${escapeHtml(variants.join(" / "))}</b>${explanations[index] ? ` · ${escapeHtml(explanations[index])}` : ""}</li>`).join("")}</ol>`;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = fields.map(field => normalize(field.value));
    const repeated = distinct.length && values[distinct[0]] && values[distinct[0]] === values[distinct[1]];
    let correct = 0;
    let blank = 0;
    fields.forEach((field, index) => {
      const value = values[index];
      const valid = answers[index].some(answer => normalize(answer) === value)
        && !(repeated && distinct.includes(index));
      field.dataset.state = valid ? "correct" : value ? "incorrect" : "blank";
      if (valid) correct += 1;
      if (!value) blank += 1;
      if (value && !valid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    });
    feedback.textContent = `${correct} of ${fields.length} correct.${blank ? ` ${blank} unanswered.` : ""}${repeated ? " Use each surprise word once." : ""}${correct === fields.length ? " Well done!" : ""}`;
  });
  form.addEventListener("reset", clear);
  form.addEventListener("input", event => {
    if (event.target.matches("[data-answer]")) clear();
  });
  form.querySelector("[data-show]").addEventListener("click", show);
}

function timelineSentences(scenario) {
  return `<ol type="A" class="timeline-sentences">${scenario.sentences.map(([, text]) =>
    `<li>${emphasis(text)}</li>`).join("")}</ol>`;
}

function letterSelect() {
  return `<select data-answer><option value="">—</option>${[...letters].map(letter => `<option>${letter}</option>`).join("")}</select>`;
}

function gapText(text, makeBlank) {
  let index = 0;
  return emphasis(text).replace(/\{([^}]*)\}/g, (_, cue) => makeBlank(index++, cue));
}

function inputGap(index, cue) {
  return `<span class="gap"><input type="text" data-answer spellcheck="false" aria-label="Blank ${index + 1}${cue ? `, ${cue}` : ""}">
    <span class="gap-cue">(${index + 1}${cue ? ` · ${cue}` : ""})</span></span>`;
}

function wordBank(bank) {
  return `<p class="word-bank"><b>Word bank</b> ${bank.join(" · ")}</p>`;
}

function gapExercise(story, id) {
  return `<article class="activity"><h3>${story.title}</h3><p>${story.instruction}</p>
    ${story.bank ? wordBank(story.bank) : ""}
    ${checkForm(id, `<p class="gap-story">${gapText(story.text, inputGap)}</p>`)}</article>`;
}

function choiceSelect(options, index) {
  return `<select data-answer aria-label="Choose an answer for item ${index + 1}">
    <option value="">Choose a connector</option>${options.map((choice, option) =>
      `<option value="${letters[option]}">${letters[option]}. ${escapeHtml(choice)}</option>`).join("")}</select>`;
}

function renderLesson() {
  document.getElementById("revision").innerHTML = `
    ${sectionHeading("revision", "The Secret of the Lighthouse", "Read each story moment. Answer the question before revealing the rule.")}
    <div class="story-grid">${lighthouseCards(true)}</div>
    <p class="next-link"><a class="button button-primary" href="#timeline">Practise the timeline <span aria-hidden="true">→</span></a></p>`;

  document.getElementById("timeline").innerHTML = `
    ${sectionHeading("timeline", "Identify the Timeline", "Read the bold verb phrases. Match each storytelling job to one sentence in the scene. Use A–D once per scene.")}
    ${tenseReference()}<div class="activity-stack">${timelines.map((scenario, index) =>
      `<article class="activity"><h3>${scenario.title}</h3>${checkForm(`timeline-${index}`,
        `<div class="timeline-grid">${timelineSentences(scenario)}<div class="match-fields">${tenseRoles.map(({ role }) =>
        `<label>${letterSelect()} <span>${role}</span></label>`).join("")}</div></div>`)}</article>`).join("")}</div>`;
  timelines.forEach(({ sentences }, index) => connectForm(`timeline-${index}`,
    tenseRoles.map((_, role) => [letters[sentences.findIndex(([target]) => target === role)]]),
    tenseRoles.map(({ name }) => name)));

  document.getElementById("tenses").innerHTML = `
    ${sectionHeading("tenses", "Tenses in Context", "Complete three stories, then repair common mistakes in the four tenses.")}
    <div class="activity-stack">${tenseStories.map((story, index) => gapExercise(story, `tenses-${index}`)).join("")}
    <article class="activity"><h3>Repair the verb</h3><p>Replace only the bold verb phrase. Keep the meaning of the sentence.</p>
    ${checkForm("repairs", `<ol class="repair-list">${tenseRepairs.map(([sentence], index) =>
      `<li><label>${emphasis(sentence)}<input type="text" data-answer spellcheck="false" aria-label="Corrected verb phrase for item ${index + 1}"></label></li>`).join("")}</ol>`)}</article></div>`;
  tenseStories.forEach(({ answers }, index) => connectForm(`tenses-${index}`, answers));
  connectForm("repairs", tenseRepairs.map(([, answers]) => answers), tenseRepairs.map(([, , reason]) => reason));

  document.getElementById("connectors").innerHTML = `
    ${sectionHeading("connectors", "Bridge the Gap", "Use connectors to open a tale, move between events, explain a twist and bring the story to a close.")}
    <h3 class="toolbox-title">Connector Toolbox</h3>
    <dl class="connector-toolbox">${connectorGroups.map(({ role, words, note }) =>
      `<div><dt>${role}</dt><dd><strong>${words.join(" · ")}</strong><small>${note}</small></dd></div>`).join("")}</dl>
    <div class="activity-stack">${connectorStories.map((story, index) => gapExercise(story, `connectors-${index}`)).join("")}
      <article class="activity"><h3>Choose the connector</h3><p>Choose the option that best matches the relationship between the ideas.</p>
        ${checkForm("connector-choices", `<ol class="repair-list">${connectorChoices.map(([sentence, options], index) =>
          `<li><label>${escapeHtml(sentence)}${choiceSelect(options, index)}</label></li>`).join("")}</ol>`)}</article>
      <article class="activity"><h3>Connect the Thoughts</h3>
        <p>Combine the two sentences using the connector provided. If you start with the connector clause, put a comma after that clause.</p>
        <ol class="repair-list">${joins.map(([word, pair, model], index) =>
          `<li><label><b>${word}</b> · ${escapeHtml(pair)}<textarea rows="2" aria-label="Combined sentence for item ${index + 1}"></textarea></label>
            <details><summary>Show one possible answer</summary><p class="reveal-panel">${escapeHtml(model)}</p></details></li>`).join("")}</ol></article>
    </div>`;
  connectorStories.forEach(({ answers, distinct }, index) => connectForm(`connectors-${index}`, answers, [], distinct));
  connectForm("connector-choices", connectorChoices.map(([, , correct]) => [letters[correct]]),
    connectorChoices.map(([, options, correct, reason]) => `${options[correct]}. ${reason}`));

  document.getElementById("writing").innerHTML = `
    ${sectionHeading("writing", "A Folk Tale with a Twist", "Choose one task. Plan the twist, then write a story of 100–140 words using all four narrative tenses.")}
    <div class="activity-stack">${writingTasks.map(({ title, prompt, model }, index) =>
      `<article class="activity"><h3>${title}</h3><p>${prompt}</p>
        <label class="writing-field">Plan your story<textarea rows="3" placeholder="Character and setting · Earlier event · Ongoing activity · Twist and ending"></textarea></label>
        <label class="writing-field">Your draft<textarea rows="9" data-draft aria-describedby="words-${index}"></textarea></label>
        <p class="word-count" id="words-${index}">0 words · target 100–140</p>
        <details><summary>Read a model excerpt</summary><p class="reveal-panel">${escapeHtml(model)}</p></details>
      </article>`).join("")}
    <article class="activity"><h3>Review your draft</h3><ul class="writing-checklist">${writingChecklist.map(item =>
      `<li><label><input type="checkbox"> ${item}</label></li>`).join("")}</ul></article></div>`;
  document.querySelectorAll("[data-draft]").forEach(draft => draft.addEventListener("input", () => {
    const count = draft.value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById(draft.getAttribute("aria-describedby")).textContent = `${count} ${count === 1 ? "word" : "words"} · target 100–140`;
  }));

  document.getElementById("print").innerHTML = `
    ${sectionHeading("print", "Print & PDFs", "Download the A4 student handout and the separate teacher key.")}
    <div class="downloads">
      <article class="activity"><h3>Student Practice Pack</h3>
        <p>The lighthouse revision, all practice sets, the 24 team-game questions and space to plan and write a folk tale.</p>
        <a class="button button-primary" href="assets/Storytellers_Forge_Student_Pack.pdf" download>Download student PDF</a>
        <a class="button button-plain" href="?print=student">Print preview</a>
      </article>
      <article class="activity"><h3>Teacher Answer Key</h3>
        <p>Answers for each practice set, explanations for the team game and models for both writing tasks.</p>
        <a class="button button-primary" href="assets/Storytellers_Forge_Teacher_Key.pdf" download>Download teacher PDF</a>
        <a class="button button-plain" href="?print=teacher">Print preview</a>
      </article>
    </div>`;
}

function renderGame() {
  const game = document.getElementById("game");
  const teamNames = ["Team A", "Team B"];
  const scores = [0, 0];
  const played = new Set();
  let selectedCard = 0;
  let openedTile = null;

  game.innerHTML = `
    ${sectionHeading("game", "Narrative Tense Challenge", "Take turns choosing a tile. Say or select an answer, then reveal it and award the points.")}
    <div class="scoreboard" aria-label="Team scores">${teamNames.map((name, index) =>
      `<div class="team"><input type="text" maxlength="24" value="${name}" aria-label="Team ${letters[index]} name">
        <output aria-label="Team ${letters[index]} score" aria-live="polite">0</output></div>`).join("")}
      <button class="button button-outline" type="button" id="reset-game">Reset game</button></div>
    <div class="game-board">${gameCards.map(([, , , points], index) =>
      `<button class="tile" type="button" data-card="${index}" aria-label="Tile ${index + 1}, ${points} points">
        <b>${index + 1}</b><span>${points} pts</span></button>`).join("")}</div>
    <dialog id="card-dialog" aria-labelledby="card-title"><div class="dialog-inner">
      <div class="dialog-header"><h3 id="card-title"></h3><button class="button button-outline" id="close-card" type="button">Close card</button></div>
      <p class="card-question"></p><fieldset class="game-options"><legend>Choose the best answer</legend></fieldset>
      <button class="button button-primary" id="reveal-card" type="button">Reveal answer</button>
      <p class="reveal-panel game-answer" aria-live="polite" hidden></p>
      <div class="award-controls" hidden>
        <button class="button button-primary" type="button" data-award="0"></button>
        <button class="button button-primary" type="button" data-award="1"></button>
        <button class="button button-outline" type="button" data-award="none">No points</button>
      </div>
    </div></dialog>`;

  const dialog = game.querySelector("dialog");
  const reveal = game.querySelector("#reveal-card");
  const optionsList = game.querySelector(".game-options");
  const answer = game.querySelector(".game-answer");
  const awardControls = game.querySelector(".award-controls");
  const nameFields = [...game.querySelectorAll(".team input")];
  const scoreFields = [...game.querySelectorAll(".team output")];
  const tiles = [...game.querySelectorAll(".tile")];

  function updateScoreboard() {
    scoreFields.forEach((output, index) => {
      output.value = scores[index];
      output.setAttribute("aria-label", `${nameFields[index].value.trim() || teamNames[index]} score`);
    });
  }

  function openCard(index) {
    if (played.has(index)) return;
    selectedCard = index;
    openedTile = tiles[index];
    const [question, options, , points] = gameCards[index];
    game.querySelector("#card-title").textContent = `Tile ${index + 1} · ${points} points`;
    game.querySelector(".card-question").textContent = question;
    optionsList.innerHTML = `<legend>Choose the best answer</legend>${options.map((choice, position) =>
      `<label><input type="radio" name="card-answer" value="${position}"><span><b>${letters[position]}.</b> ${escapeHtml(choice)}</span></label>`).join("")}`;
    optionsList.disabled = false;
    answer.hidden = true;
    answer.textContent = "";
    awardControls.hidden = true;
    reveal.hidden = false;
    dialog.showModal();
    game.querySelector("#close-card").focus();
  }

  function finishCard(team) {
    if (played.has(selectedCard)) return;
    const points = gameCards[selectedCard][3];
    if (team !== "none") scores[Number(team)] += points;
    played.add(selectedCard);
    openedTile.disabled = true;
    openedTile.querySelector("span").textContent = "Played";
    openedTile.setAttribute("aria-label", `Tile ${selectedCard + 1}, played`);
    updateScoreboard();
    dialog.close();
  }

  tiles.forEach((tile, index) => tile.addEventListener("click", () => openCard(index)));
  nameFields.forEach(field => field.addEventListener("input", updateScoreboard));
  reveal.addEventListener("click", () => {
    const [, options, correct, points, reason] = gameCards[selectedCard];
    const choice = optionsList.querySelector("input:checked");
    const result = choice ? (Number(choice.value) === correct ? "Correct. " : "Try a different tense next time. ") : "";
    optionsList.children[correct + 1].classList.add("game-correct");
    optionsList.disabled = true;
    answer.textContent = `${result}${letters[correct]}. ${options[correct]} · ${reason}`;
    answer.hidden = false;
    for (const button of awardControls.querySelectorAll("[data-award]:not([data-award='none'])")) {
      const team = Number(button.dataset.award);
      button.textContent = `+${points} to ${nameFields[team].value.trim() || teamNames[team]}`;
    }
    awardControls.hidden = false;
    reveal.hidden = true;
    answer.tabIndex = -1;
    answer.focus();
  });
  awardControls.addEventListener("click", event => {
    const button = event.target.closest("[data-award]");
    if (button) finishCard(button.dataset.award);
  });
  game.querySelector("#close-card").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    const returnTo = openedTile.disabled ? tiles.find(tile => !tile.disabled) : openedTile;
    (returnTo || game.querySelector("#reset-game")).focus();
  });
  game.querySelector("#reset-game").addEventListener("click", () => {
    played.clear();
    scores.fill(0);
    updateScoreboard();
    tiles.forEach((tile, index) => {
      const points = gameCards[index][3];
      tile.disabled = false;
      tile.querySelector("span").textContent = `${points} pts`;
      tile.setAttribute("aria-label", `Tile ${index + 1}, ${points} points`);
    });
  });
}

function activateSection(moveFocus = false) {
  const hash = window.location.hash.slice(1);
  const current = sectionIds.includes(hash) ? hash : "revision";
  for (const id of sectionIds) document.getElementById(id).hidden = id !== current;
  for (const link of sectionLinks) {
    if (link.dataset.section === current) {
      link.setAttribute("aria-current", "location");
      const nav = link.closest(".nav-inner");
      if (nav && nav.scrollWidth > nav.clientWidth) {
        const offset = link.getBoundingClientRect().left - nav.getBoundingClientRect().left;
        nav.scrollLeft += offset - (nav.clientWidth - link.offsetWidth) / 2;
      }
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (moveFocus) {
    document.getElementById(`${current}-title`).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

'use strict';

const storageKey = 'acct261-study-hub-v1';
const empty = { review: {}, cases: {}, assessments: {} };
let saved = empty;
function storageNotice() {
    document.getElementById('storage-notice').hidden = false;
}
try {
    const raw = localStorage.getItem(storageKey);
    if (raw) saved = { ...empty, ...JSON.parse(raw) };
} catch {
    storageNotice();
}
function save() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
        storageNotice();
    }
}

const el = id => document.getElementById(id);
const buttons = (id, label, secondary = false) =>
    `<button type="button" id="${id}" class="${secondary ? 'secondary' : ''}">${label}</button>`;
const select = (name, label, options, selected = '') =>
    `<label>${label}<select name="${name}" required>
        ${selected === '' ? '<option value="">Choose an option</option>' : ''}
        ${options.map(([value, text]) => `<option value="${value}" ${String(value) === String(selected) ? 'selected' : ''}>${text}</option>`).join('')}
    </select></label>`;
const choices = (name, prompt, options) =>
    `<fieldset><legend>${prompt}</legend>${options.map((option, i) =>
        `<label class="choice"><input type="radio" name="${name}" value="${i}" required> ${option}</label>`).join('')}</fieldset>`;
const headings = (title, description) =>
    `<header><h1 tabindex="-1">${title}</h1><p class="muted">${description}</p></header>`;
const feedback = '<div class="feedback" id="feedback" aria-live="polite"></div>';
const meter = (value, max, label) =>
    `<progress value="${value}" max="${max}" aria-label="${label}"></progress>`;
const digits = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const difficulty = ['Easy', 'Moderate', 'Difficult'];

function formulaOptions(key) {
    const neighbors = {
        0: [1, 2], 1: [0, 2], 2: [0, 1],
        4: [1, 8], 5: [6, 7], 6: [0, 5], 7: [4, 8], 8: [4, 7], 9: [0, 6]
    };
    return [key, ...neighbors[key]].sort((left, right) => left - right)
        .map(i => [i, cards[i][2]]);
}
const formulaField = (key, prompt = 'Which formula applies?') =>
    select('formula', prompt, formulaOptions(key));
const formulaFeedback = (item, correct) =>
    item.formula === undefined ? '' : `<p>${correct ? 'Correct formula' : 'Review the formula'}. ${cards[item.formula][1]} = ${cards[item.formula][2]}. ${cards[item.formula][4]}</p>`;

let chapter = 'all';
let mode = 'cards';
let cardIndex = 0;
let practice = null;
function countMissed() {
    return review.filter((question, id) =>
        (chapter === 'all' || question.chapter === Number(chapter)) && saved.review[id] && !saved.review[id].correct).length;
}
function startPractice(retry) {
    const ids = review.map((_, id) => id).filter(id => {
        const matching = chapter === 'all' || review[id].chapter === Number(chapter);
        return matching && (!retry || (saved.review[id] && !saved.review[id].correct));
    }).sort((left, right) => review[left].level - review[right].level);
    practice = { ids, position: 0, correct: 0, retry, response: null, formula: null };
    mode = 'practice';
    renderTrainer(true);
}
function renderTrainer(focus = false) {
    const root = el('trainer');
    root.innerHTML = headings('Formula Trainer', 'Recall the method, then decide when a business needs it.') +
        `<div class="controls">
            ${select('chapter', 'Chapter', [['all', 'All topics'], ...chapters.map((name, i) => [i, name])], chapter)}
            ${buttons('flashcards', 'Flashcards', mode !== 'cards')}
            ${buttons('practice', 'Start practice', true)}
            ${buttons('retry', `Retry missed (${countMissed()})`, true)}
        </div><section class="panel" id="trainer-panel" aria-labelledby="trainer-heading"></section>`;
    root.querySelector('[name=chapter]').onchange = event => {
        chapter = event.target.value || 'all';
        cardIndex = 0;
        if (mode === 'practice') startPractice(false);
        else {
            renderTrainer();
            root.querySelector('[name=chapter]').focus();
        }
    };
    el('flashcards').onclick = () => { mode = 'cards'; renderTrainer(true); };
    el('practice').onclick = () => startPractice(false);
    el('retry').onclick = () => startPractice(true);
    el('retry').disabled = countMissed() === 0;
    if (mode === 'cards') renderCard();
    else renderPractice();
    if (focus) el('trainer-heading').focus();
}
function renderCard() {
    const deck = cards.filter(card => chapter === 'all' || card[0] === Number(chapter));
    const [topic, name, formula, definition, use] = deck[cardIndex];
    const panel = el('trainer-panel');
    panel.innerHTML = `<p class="eyebrow">${chapters[topic]} · Card ${cardIndex + 1} of ${deck.length}</p>
        <h2 id="trainer-heading" tabindex="-1">${name}</h2>
        <div class="flash"><p id="flash-prompt">Recall the definition and when you would use it.</p>
        <div id="card-answer" hidden><strong>${formula}</strong><p>${definition}</p><p>${use}</p></div></div>
        <div class="controls">${buttons('previous-card', 'Previous', true)}${buttons('flip', 'Reveal answer')}${buttons('next-card', 'Next', true)}</div>`;
    el('flip').setAttribute('aria-controls', 'card-answer');
    el('flip').setAttribute('aria-expanded', 'false');
    el('flip').onclick = () => {
        const reveal = el('card-answer').hidden;
        el('card-answer').hidden = !reveal;
        el('flash-prompt').hidden = reveal;
        el('flip').textContent = reveal ? 'Hide answer' : 'Reveal answer';
        el('flip').setAttribute('aria-expanded', String(reveal));
    };
    for (const [id, offset] of [['previous-card', -1], ['next-card', 1]]) {
        el(id).onclick = () => {
            cardIndex = (cardIndex + offset + deck.length) % deck.length;
            renderCard();
            el(id).focus();
        };
    }
}
function renderPractice() {
    const panel = el('trainer-panel');
    const { ids, position, response, formula, retry, correct } = practice;
    if (position === ids.length) {
        panel.innerHTML = `<h2 id="trainer-heading" tabindex="-1">Practice complete</h2>
            <p>${correct} of ${ids.length} correct.</p><p>Use Retry missed to revisit questions you have yet to answer correctly on your latest attempt.</p>`;
        return;
    }
    const id = ids[position];
    const item = review[id];
    const needsFormula = item.formula !== undefined && formula === null;
    panel.innerHTML = `<p class="eyebrow">${chapters[item.chapter]} · ${difficulty[item.level - 1]}${retry ? ' · Retry' : ''}</p>
        <h2 id="trainer-heading" tabindex="-1">Question ${position + 1} of ${ids.length}</h2>
        ${meter(position + Number(response !== null), ids.length, 'Practice completion')}
        <p class="muted">${correct} correct this session</p>
        <p>${item.prompt}</p>
        <form id="practice-form">${needsFormula
        ? formulaField(item.formula) + '<p><button>Lock formula and continue</button></p>'
        : (formula === null ? '' : `<p>Formula selected: ${cards[formula][2]}</p>`) +
          choices('answer', 'Choose your answer', item.options) + '<button>Check answer</button>'}</form>
        ${feedback}<div id="practice-next"></div>`;
    const form = el('practice-form');
    if (response !== null) {
        form.hidden = true;
        const formulaCorrect = item.formula === undefined || item.formula === formula;
        const numberCorrect = item.key === response;
        el('feedback').innerHTML = `<strong>${formulaCorrect && numberCorrect ? 'Correct' : 'Review this answer'}</strong>
            <p>You chose ${item.options[response]}. ${numberCorrect ? 'That answer is correct.' : `The correct answer is ${item.options[item.key]}.`} ${item.why}</p>
            ${formulaFeedback(item, formulaCorrect)}`;
        el('practice-next').innerHTML = buttons('next-question', position + 1 === ids.length ? 'See score' : 'Next question');
        el('next-question').onclick = () => {
            practice.position++;
            practice.response = null;
            practice.formula = null;
            renderTrainer(true);
        };
        return;
    }
    form.onsubmit = event => {
        event.preventDefault();
        const data = new FormData(form);
        if (needsFormula) {
            practice.formula = Number(data.get('formula'));
            renderPractice();
            panel.querySelector('input').focus();
            return;
        }
        practice.response = Number(data.get('answer'));
        const isCorrect = practice.response === item.key &&
            (item.formula === undefined || formula === item.formula);
        practice.correct += Number(isCorrect);
        const record = saved.review[id];
        saved.review[id] = { attempts: (record?.attempts ?? 0) + 1, correct: isCorrect };
        save();
        renderTrainer();
        el('next-question').focus();
    };
}

function makeTable(headers, rows, interactive = false) {
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="${headers[0]}"><table>
        <caption>${headers[0]}</caption>
        <thead><tr><th scope="col">Line item</th>${headers.slice(1).map(value => `<th scope="col">${value}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([label, ...cells], row) => `<tr><th scope="row">${label}</th>${cells.map((cell, col) => {
        if (typeof cell === 'object' && interactive) {
            return `<td><input aria-label="${label}, ${headers[col + 1]} ($)" name="cell-${row}-${col}" type="number" step=".01" required></td>`;
        }
        const value = typeof cell === 'object' ? cell.answer : cell;
        return `<td>${typeof value === 'number' ? digits.format(value) : value}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;
}
let caseIndex = 0;
function renderCases() {
    const root = el('cases');
    const item = businesses[caseIndex];
    const order = caseIndex % item.relevant.length;
    const relevantOptions = item.relevant.map((_, i) => item.relevant[(i + order) % item.relevant.length]);
    const relevantKey = (item.relevantKey - order + item.relevant.length) % item.relevant.length;
    const fields = item.rows.flatMap(([label, ...cells], row) => cells.flatMap((cell, col) =>
        typeof cell === 'object' ? [[`cell-${row}-${col}`, cell.answer, `${label}, ${item.headers[col + 1]}`]] : []));
    if (item.number !== undefined) fields.push(['amount', item.number, item.numberPrompt]);
    root.innerHTML = headings('Accounting Case Simulator', 'Work as a consultant. Identify the relevant facts, calculate the financial impact, and advise the business.') +
        `<div class="controls">${select('business', 'Business case', businesses.map((business, i) => [i, `${chapters[business.chapter]} · ${business.title}`]), caseIndex)}</div>
        <section class="panel" aria-labelledby="case-title">
            <p class="eyebrow">${chapters[item.chapter]} · Case ${caseIndex + 1} of ${businesses.length}</p>
            <h2 id="case-title" tabindex="-1">${item.title}</h2><p>${item.background}</p>
            <details><summary>Show a hint</summary><p>${item.hint}</p></details>
            <form id="case-form">
                ${item.number === undefined ? '<p>Enter the missing dollar amounts in the income statement.</p>' : ''}
                ${makeTable(item.headers, item.rows, true)}
                ${choices('relevant', 'Which information is relevant to your analysis?', relevantOptions)}
                ${formulaField(item.formula, item.formulaPrompt)}
                ${item.number === undefined ? '' : `<p><label>${item.numberPrompt}<input type="number" name="amount" step=".01" required></label></p>`}
                ${choices('recommendation', 'What do you recommend?', item.recommendations)}
                <button>Submit case</button>
            </form>${feedback}
        </section>`;
    root.querySelector('[name=business]').onchange = event => {
        caseIndex = Number(event.target.value);
        renderCases();
        el('case-title').focus();
    };
    const form = el('case-form');
    form.onsubmit = event => {
        event.preventDefault();
        const data = new FormData(form);
        const relevantCorrect = Number(data.get('relevant')) === relevantKey;
        const formulaCorrect = Number(data.get('formula')) === item.formula;
        const recommendationCorrect = Number(data.get('recommendation')) === item.recommendationKey;
        const checks = fields.map(([name, answer, label]) =>
            [Math.abs(Number(data.get(name)) - answer) < .005, answer, label]);
        const score = [relevantCorrect, formulaCorrect, recommendationCorrect, ...checks.map(([ok]) => ok)].filter(Boolean).length;
        const total = 3 + fields.length;
        const prior = saved.cases[caseIndex];
        saved.cases[caseIndex] = { score, total, best: Math.max(prior?.best ?? 0, score) };
        save();
        [...form.elements].forEach(control => { control.disabled = true; });
        el('feedback').innerHTML = `<h3 id="case-result" tabindex="-1">Case result · ${score} of ${total}</h3>
            <p>${relevantCorrect ? 'Correct information' : 'Review the relevant information'}. ${item.relevant[item.relevantKey]}.</p>
            ${formulaFeedback(item, formulaCorrect)}
            <ul>${checks.map(([ok, answer, label]) => `<li>${label} · ${ok ? 'Correct' : 'Check your calculation'}. Expected ${digits.format(answer)}.</li>`).join('')}</ul>
            <p>${recommendationCorrect ? 'Correct recommendation' : 'Review the recommendation'}. ${item.recommendations[item.recommendationKey]}.</p>
            <h3>Worked solution</h3><ol>${item.steps.map(step => `<li>${step}</li>`).join('')}</ol>
            ${makeTable(item.comparison.headers, item.comparison.rows)}
            ${buttons('retry-case', 'Try this case again', true)}`;
        el('retry-case').onclick = () => { renderCases(); el('case-title').focus(); };
        el('case-result').focus();
    };
}

const assessmentLabel = { baseline: 'Baseline assessment', final: 'Final assessment' };
let activeAssessment = null;
const pct = (n, d) => Math.round(n * 100 / d);
function assessmentSummary(type) {
    const result = saved.assessments[type];
    return result ? `${result.score}/${result.total} (${pct(result.score, result.total)}%)` : 'Awaiting completion';
}
function renderProgress() {
    const attempted = Object.values(saved.review);
    const casesDone = Object.values(saved.cases);
    const baseline = saved.assessments.baseline;
    const final = saved.assessments.final;
    const shift = baseline && final ? Math.round((final.score / final.total - baseline.score / baseline.total) * 1000) / 10 : null;
    el('progress').innerHTML = headings('My Progress', 'Your progress is stored in this browser.') +
        `<div class="tool-grid">
            <article class="panel metric"><h2>Review questions</h2><strong>${attempted.length}/${review.length}</strong>
                ${meter(attempted.length, review.length, 'Review questions attempted')}
                <p>${attempted.filter(record => record.correct).length} correct on latest attempts.</p></article>
            <article class="panel metric"><h2>Business cases</h2><strong>${casesDone.length}/${businesses.length}</strong>
                ${meter(casesDone.length, businesses.length, 'Cases submitted')}
                <p>${casesDone.filter(record => record.best === record.total).length} with full marks.</p></article>
            <article class="panel metric"><h2>Assessment change</h2><strong>${shift === null ? 'Awaiting scores' : `${shift > 0 ? '+' : ''}${shift} pp`}</strong>
                <p>${shift === null ? 'Complete both forms to compare your scores.' : 'Percentage-point change from baseline to final.'}</p></article>
        </div>
        <section class="panel"><h2>Learning assessments</h2>
            <p>Take the baseline before studying and the final after practice. Both forms use six new scenarios and measure the same skills. A question earns one point when all its required selections are correct.</p>
            <div class="tool-grid">${Object.keys(assessmentLabel).map(type => {
                const result = saved.assessments[type];
                const canOpen = result || type === 'baseline' || baseline;
                return `<article class="panel"><h3>${assessmentLabel[type]}</h3><p>${assessmentSummary(type)}</p>
                    ${canOpen ? `<a class="button ${result ? 'secondary' : ''}" href="#assessment/${type}">${result ? 'View result' : 'Start assessment'}</a>` : '<p>Complete the baseline to unlock the final.</p>'}</article>`;
            }).join('')}</div>
        </section>
        <section class="panel"><h2>Review by topic</h2>
            ${chapters.map((name, chapterId) => {
                const ids = review.map((_, id) => id).filter(id => review[id].chapter === chapterId);
                const correct = ids.filter(id => saved.review[id]?.correct).length;
                return `<p><strong>${name}</strong> · ${correct}/${ids.length} correct on latest attempts</p>${meter(correct, ids.length, name + ' correct answers')}`;
            }).join('')}
        </section>`;
}
function renderAssessment(type, focus = false) {
    const root = el('assessment');
    const questions = assessments[type];
    const result = saved.assessments[type];
    const label = assessmentLabel[type];
    if (result) {
        const last = saved.assessments.final;
        root.innerHTML = headings(label, assessmentSummary(type)) +
            `<section class="panel"><h2>Results</h2>
            ${last ? questions.map((item, index) => {
                const response = result.responses[index];
                const formulaCorrect = item.formula === undefined || item.formula === response.formula;
                return `<details><summary>Question ${index + 1} · ${response.answer === item.key && formulaCorrect ? 'Correct' : 'Review'}</summary>
                    <p>${item.prompt}</p><p>You chose ${item.options[response.answer]}. Correct answer: ${item.options[item.key]}. ${item.why}</p>
                    ${formulaFeedback(item, formulaCorrect)}</details>`;
            }).join('') : '<p>Worked answers become available after you complete the final assessment.</p>'}
            <a class="button" href="#progress">Back to My Progress</a></section>`;
        if (focus) root.querySelector('h1').focus();
        return;
    }
    if (activeAssessment?.type !== type) activeAssessment = { type, responses: [], formula: null };
    const session = activeAssessment;
    const index = session.responses.length;
    const item = questions[index];
    const needsFormula = item.formula !== undefined && session.formula === null;
    root.innerHTML = headings(label, 'Complete each question to record your score.') +
        `<section class="panel"><h2 id="assessment-heading" tabindex="-1">Question ${index + 1} of ${questions.length}</h2>
        ${meter(index, questions.length, 'Assessment completion')}<p>${item.prompt}</p>
        <form id="assessment-form">${needsFormula
            ? formulaField(item.formula) + '<p><button>Lock formula and continue</button></p>'
            : choices('answer', 'Choose your answer', item.options) + `<button>${index === questions.length - 1 ? 'Submit assessment' : 'Next question'}</button>`}
        </form></section>`;
    if (focus) el('assessment-heading').focus();
    const form = el('assessment-form');
    form.onsubmit = event => {
        event.preventDefault();
        const data = new FormData(form);
        if (needsFormula) {
            session.formula = Number(data.get('formula'));
            renderAssessment(type);
            el('assessment-form').querySelector('input').focus();
            return;
        }
        session.responses.push({ formula: session.formula, answer: Number(data.get('answer')) });
        session.formula = null;
        if (session.responses.length === questions.length) {
            const score = session.responses.filter((response, i) => response.answer === questions[i].key &&
                (questions[i].formula === undefined || questions[i].formula === response.formula)).length;
            saved.assessments[type] = { score, total: questions.length, responses: session.responses };
            activeAssessment = null;
            save();
        }
        renderAssessment(type, true);
    };
}

function navigate(focus = false) {
    const [requested, type] = location.hash.slice(1).split('/');
    if (requested === 'main') {
        el('main').focus();
        return;
    }
    let page = ['home', 'trainer', 'cases', 'progress', 'assessment'].includes(requested) ? requested : 'home';
    if (page === 'assessment' && (!Object.hasOwn(assessments, type) || (type === 'final' && !saved.assessments.baseline))) {
        page = 'progress';
    }
    document.querySelectorAll('.view').forEach(view => {
        view.hidden = view.id !== page;
        if (view.hidden && view.id !== 'home') view.replaceChildren();
    });
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === '#' + (page === 'assessment' ? 'progress' : page)) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
    if (page === 'trainer') renderTrainer();
    if (page === 'cases') renderCases();
    if (page === 'progress') renderProgress();
    if (page === 'assessment') renderAssessment(type);
    if (focus) {
        const heading = el(page).querySelector('h1');
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }
}
window.addEventListener('hashchange', () => navigate(true));
navigate();

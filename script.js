
// =====================================
// MISSION ARBEITSMARKT
// SPIELMECHANIK
// =====================================


// BUDGET

const measures = [
  "mindestlohn",
  "kurzarbeit",
  "weiterbildung",
  "vermittlung"
];

let budget = {
  mindestlohn: 0,
  kurzarbeit: 0,
  weiterbildung: 0,
  vermittlung: 0
};

let phase = 1;
let seconds = 300;
let timerInterval;


// =====================================
// SPIEL STARTEN
// =====================================

function beginGame() {

  document.getElementById("start")
    .classList.add("hidden");

  document.getElementById("game")
    .classList.remove("hidden");

  phase = 1;

  showPhase();

  startTimer();
}


// =====================================
// PHASEN ANZEIGEN
// =====================================

function showPhase() {

  for (let i = 1; i <= 3; i++) {

    document.getElementById("phase" + i)
      .classList.add("hidden");

  }

  document.getElementById("phase" + phase)
    .classList.remove("hidden");

  document.getElementById("phaseLabel")
    .textContent = `PHASE 0${phase} / 03`;

  const names = [
    "LAGEANALYSE",
    "POLITISCHE ENTSCHEIDUNGEN",
    "FOLGEN UND BEWERTUNG"
  ];

  document.getElementById("phaseName")
    .textContent = names[phase - 1];

  document.getElementById("progress")
    .style.width = ((phase - 1) / 3 * 100) + "%";

}


// =====================================
// TIMER
// =====================================

function startTimer() {

  clearInterval(timerInterval);

  seconds = 300;

  updateTimer();

  timerInterval = setInterval(() => {

    if (seconds > 0) {

      seconds--;

      updateTimer();

    } else {

      clearInterval(timerInterval);

      document.getElementById("timer")
        .textContent = "ZEIT ABGELAUFEN";

    }

  }, 1000);

}


function updateTimer() {

  const min = String(
    Math.floor(seconds / 60)
  ).padStart(2, "0");

  const sec = String(
    seconds % 60
  ).padStart(2, "0");

  const timer = document.getElementById("timer");

  timer.textContent = min + ":" + sec;

  timer.classList.toggle(
    "danger",
    seconds <= 60
  );

}


// =====================================
// ZUR NÄCHSTEN PHASE
// =====================================

function nextPhase(next) {

  if (next === 3) {

    const total = Object.values(budget)
      .reduce((a, b) => a + b, 0);

    if (total !== 100) {

      alert("Ihr müsst genau 100 Budgetpunkte verteilen!");

      return;

    }

    showConsequences();

  }

  phase = next;

  showPhase();

  startTimer();

}


// =====================================
// BUDGET VERTEILEN
// =====================================

function updateBudget() {

  let total = 0;

  measures.forEach(name => {

    const value = Number(
      document.getElementById(name).value
    );

    budget[name] = value;

    document.getElementById(name + "Value")
      .textContent = value;

    total += value;

  });


  const remaining = 100 - total;

  document.getElementById("remaining")
    .textContent = remaining;

  document.getElementById("budgetProgress")
    .style.width = Math.min(total, 100) + "%";


  const message =
    document.getElementById("budgetMessage");

  const button =
    document.getElementById("decisionButton");


  if (total < 100) {

    message.textContent =
      `Ihr habt noch ${remaining} Budgetpunkte übrig.`;

    button.disabled = true;

  } else if (total === 100) {

    message.textContent =
      "Budget vollständig verteilt. Ihr könnt eure Strategie bestätigen.";

    button.disabled = false;

  } else {

    message.textContent =
      `Ihr habt das Budget um ${Math.abs(remaining)} Punkte überschritten!`;

    button.disabled = true;

  }

}


// =====================================
// AUSWIRKUNGEN DER ENTSCHEIDUNGEN
// =====================================

function showConsequences() {

  const result =
    document.getElementById("consequences");

  let content = "";


  // MINDESTLOHN

  if (budget.mindestlohn >= 30) {

    content += `
      <article>
        <h3>Stärkere Mindestlohnkontrollen</h3>
        <p>
          Durch eure hohe Priorisierung können mehr
          Kontrollen stattfinden. Verstöße gegen die
          Lohnuntergrenze könnten häufiger aufgedeckt
          werden. Gleichzeitig bindet die Kontrolle
          personelle und finanzielle Ressourcen.
        </p>
      </article>
    `;

  } else if (budget.mindestlohn > 0) {

    content += `
      <article>
        <h3>Begrenzte Mindestlohnkontrollen</h3>
        <p>
          Ein Teil der Ressourcen fließt in die
          Überprüfung der Lohnuntergrenze. Allerdings
          können nicht alle problematischen Betriebe
          gleichermaßen kontrolliert werden.
        </p>
      </article>
    `;

  } else {

    content += `
      <article>
        <h3>Kaum zusätzliche Mindestlohnkontrollen</h3>
        <p>
          Andere Bereiche werden stärker gefördert.
          Allerdings besteht das Risiko, dass Verstöße
          gegen den Mindestlohn weniger häufig entdeckt
          werden.
        </p>
      </article>
    `;

  }


  // KURZARBEITERGELD

  if (budget.kurzarbeit >= 30) {

    content += `
      <article>
        <h3>Starke Priorisierung des Kurzarbeitergeldes</h3>
        <p>
          Die Beschäftigungssicherung während des
          vorübergehenden Auftragsrückgangs erhält
          hohe Priorität. Entlassungen könnten
          vermieden und Fachkräfte gehalten werden.
          Die Maßnahme löst jedoch keine dauerhaften
          Strukturprobleme.
        </p>
      </article>
    `;

  } else if (budget.kurzarbeit > 0) {

    content += `
      <article>
        <h3>Begrenzte Unterstützung durch Kurzarbeitergeld</h3>
        <p>
          Ein Teil der Ressourcen wird für die
          Beschäftigungssicherung vorgesehen.
          Die Unterstützung fällt jedoch weniger
          umfangreich aus.
        </p>
      </article>
    `;

  } else {

    content += `
      <article>
        <h3>Keine zusätzliche Priorisierung der Kurzarbeit</h3>
        <p>
          Andere Maßnahmen erhalten mehr Gewicht.
          Der Betrieb könnte allerdings stärker unter
          dem Auftragsrückgang leiden und Entlassungen
          könnten wahrscheinlicher werden.
        </p>
      </article>
    `;

  }


  // WEITERBILDUNG

  if (budget.weiterbildung >= 20) {

    content += `
      <article>
        <h3>Investitionen in Weiterbildung</h3>
        <p>
          Beschäftigte können neue Qualifikationen
          erwerben. Das verbessert möglicherweise
          langfristig ihre Beschäftigungschancen und
          hilft beim Strukturwandel.
        </p>
      </article>
    `;

  } else {

    content += `
      <article>
        <h3>Geringe Priorität für Weiterbildung</h3>
        <p>
          Kurzfristige Probleme werden stärker
          berücksichtigt. Langfristige Chancen durch
          neue Qualifikationen bleiben möglicherweise
          ungenutzt.
        </p>
      </article>
    `;

  }


  // ARBEITSVERMITTLUNG

  if (budget.vermittlung >= 20) {

    content += `
      <article>
        <h3>Verstärkte Arbeitsvermittlung</h3>
        <p>
          Arbeitssuchende können gezielter mit
          Unternehmen zusammengebracht werden.
          Offene Stellen könnten schneller besetzt
          und Arbeitslosigkeit reduziert werden.
        </p>
      </article>
    `;

  } else {

    content += `
      <article>
        <h3>Geringere Investitionen in Vermittlung</h3>
        <p>
          Die Vermittlung erhält weniger Ressourcen.
          Dadurch könnten Stellenbesetzungen
          langsamer erfolgen.
        </p>
      </article>
    `;

  }


  result.innerHTML = content;

}


// =====================================
// SPIEL ABSCHLIESSEN
// =====================================

function finishGame() {

  const text =
    document.getElementById("justification").value.trim();

  if (text.length < 30) {

    document.getElementById("textMessage")
      .textContent =
      "Bitte begründet eure Entscheidung ausführlicher (mindestens 30 Zeichen).";

    return;

  }

  clearInterval(timerInterval);

  document.getElementById("game")
    .classList.add("hidden");

  document.getElementById("finish")
    .classList.remove("hidden");


  // BUDGETVERTEILUNG ANZEIGEN

  const labels = {
    mindestlohn: "Mindestlohnkontrollen",
    kurzarbeit: "Kurzarbeitergeld",
    weiterbildung: "Weiterbildung und Umschulung",
    vermittlung: "Arbeitsvermittlung"
  };


  let output = "";

  measures.forEach(name => {

    output += `
      <article>
        <b>${labels[name]}</b>
        <span>${budget[name]} Budgetpunkte</span>
      </article>
    `;

  });


  document.getElementById("finalBudget")
    .innerHTML = output;


  // BEGRÜNDUNG ANZEIGEN

  document.getElementById("finalJustification")
    .textContent = text;


  document.getElementById("headerStatus")
    .textContent = "● EINSATZ ABGESCHLOSSEN";

}

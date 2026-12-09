
const missions = [

    {
      name: "DER LOHN-CHECK",
      tag: "FALLAKTE 01 · LOHNGERECHTIGKEIT",
      title: "Ein Betrieb steht unter Druck",
    
      intro: "Ein Gastronomiebetrieb beschäftigt viele Menschen im Niedriglohnbereich. Beschäftigte berichten, dass ihr Lohn kaum zum Leben reicht. Die Geschäftsführung warnt vor steigenden Personalkosten. Ihr sollt die Einführung und Wirkung des gesetzlichen Mindestlohns beurteilen.",
    
      evidence: [
        ["WAS REGELT DER MINDESTLOHN?",
        "Seit 2015 gibt es in Deutschland eine allgemeine gesetzliche Lohnuntergrenze. Seit dem 1. Januar 2026 beträgt sie 13,90 € brutto je Stunde."],
    
        ["ARGUMENTE DER GEWERKSCHAFTEN",
        "Ein Mindestlohn kann Armut trotz Arbeit begrenzen, die Kaufkraft stärken und Beschäftigten zugutekommen. Die Gewerkschaftsseite verweist auf positive Beschäftigungs- und Konsumentwicklungen."],
    
        ["ARGUMENTE DER ARBEITGEBERVERBÄNDE",
        "Arbeitgeber warnen vor höheren Kosten, möglichem Stellenabbau, Bürokratie und Belastungen besonders für kleinere Betriebe."],
    
        ["AUSNAHMEN",
        "Ausnahmen gelten beispielsweise für unter 18-Jährige ohne Berufsabschluss und bestimmte Praktika."]
      ],
    
      controversy: "Kontroverse: Ein höherer Mindestlohn stärkt Einkommen und Kaufkraft, kann aber gleichzeitig die Kosten der Unternehmen erhöhen.",
    
      questions: [
        {
          q: "Was ist das zentrale Ziel des gesetzlichen Mindestlohns?",
    
          opts: [
            "Der Staat garantiert jedem Unternehmen einen Gewinn.",
            "Eine gesetzliche Lohnuntergrenze soll Beschäftigte vor besonders niedrigen Stundenlöhnen schützen.",
            "Der Staat legt für alle Berufe identische Tarifverträge fest."
          ],
    
          a: 1,
    
          why: "Der Mindestlohn setzt eine verbindliche Untergrenze pro Arbeitsstunde. Er ersetzt keine Tarifverträge."
        },
    
        {
          q: "Welche Position beschreibt die Kontroverse am besten?",
    
          opts: [
            "Gewerkschaften betonen höhere Einkommen und Kaufkraft. Arbeitgeber warnen vor Kosten, Bürokratie und möglichen Beschäftigungsrisiken.",
            "Beide Seiten fordern, dass der Staat alle Löhne einzeln festlegt.",
            "Arbeitgeberverbände wollen grundsätzlich höhere Mindestlöhne als Gewerkschaften."
          ],
    
          a: 0,
    
          why: "Die Gewerkschaften betonen soziale Schutzwirkungen, während Arbeitgeberverbände wirtschaftliche Belastungen hervorheben."
        },
    
        {
          q: "Ein kleiner Betrieb kann die höheren Lohnkosten teilweise auffangen. Beschäftigte verdienen bisher sehr wenig. Welche Empfehlung ist sinnvoll?",
    
          opts: [
            "Den Mindestlohn grundsätzlich abschaffen.",
            "Den Mindestlohn beibehalten, die Einhaltung kontrollieren und Auswirkungen auf kleine Betriebe beobachten.",
            "Den Mindestlohn unbegrenzt erhöhen, ohne wirtschaftliche Folgen zu prüfen."
          ],
    
          a: 1,
    
          why: "Eine differenzierte Bewertung verbindet den Schutz der Beschäftigten mit der wirtschaftlichen Tragfähigkeit der Unternehmen."
        }
      ]
    },
    
    {
      name: "AUFTRAGS-SCHOCK",
      tag: "FALLAKTE 02 · BESCHÄFTIGUNGSSICHERUNG",
      title: "Die Aufträge brechen ein",
    
      intro: "Ein Zulieferbetrieb der Automobilindustrie verliert vorübergehend einen Großauftrag. Die Maschinen könnten in einigen Monaten wieder voll ausgelastet sein. Die Geschäftsführung erwägt Entlassungen. Der Betriebsrat schlägt Kurzarbeit vor.",
    
      evidence: [
        ["WAS IST KURZARBEITERGELD?",
        "Eine Leistung der Agentur für Arbeit. Sie ersetzt einen Teil des Nettoentgelts, das Beschäftigten wegen eines Arbeitsausfalls fehlt."],
    
        ["VORAUSSETZUNGEN",
        "Der Arbeitsausfall muss erheblich, vorübergehend und unvermeidbar sein. Er muss auf wirtschaftlichen Gründen oder einem unabwendbaren Ereignis beruhen."],
    
        ["WIE VIEL GELD?",
        "Grundsätzlich 60 % des ausgefallenen pauschalierten Nettoentgelts. Beschäftigte mit mindestens einem Kind erhalten grundsätzlich 67 %."],
    
        ["GRENZEN DER HILFE",
        "Kurzarbeitergeld ist für vorübergehende Krisen gedacht. Bei dauerhaft fehlender Nachfrage löst es das strukturelle Problem nicht."]
      ],
    
      controversy: "Kontroverse: Kurzarbeitergeld kann Entlassungen verhindern und Fachkräfte sichern. Gleichzeitig entstehen Kosten für die Arbeitslosenversicherung und unrentable Strukturen könnten länger erhalten bleiben.",
    
      questions: [
        {
          q: "Welche Situation passt am besten zum Zweck des Kurzarbeitergeldes?",
    
          opts: [
            "Ein Betrieb schließt dauerhaft.",
            "Ein Betrieb erlebt einen vorübergehenden, erheblichen und unvermeidbaren Auftragsausfall.",
            "Ein Unternehmen möchte saisonübliche Schwankungen ohne Prüfung finanzieren lassen."
          ],
    
          a: 1,
    
          why: "Kurzarbeitergeld soll einen vorübergehenden Arbeitsausfall überbrücken und Entlassungen vermeiden."
        },
    
        {
          q: "Wie hoch ist das Kurzarbeitergeld grundsätzlich?",
    
          opts: [
            "100 % des ausgefallenen Nettoentgelts.",
            "60 %, beziehungsweise 67 % mit mindestens einem Kind im Haushalt.",
            "Immer 500 € unabhängig vom bisherigen Einkommen."
          ],
    
          a: 1,
    
          why: "Grundsätzlich werden 60 % des ausgefallenen pauschalierten Nettoentgelts ersetzt, mit Kind 67 %."
        },
    
        {
          q: "Welche Empfehlung ist für euren Fall am sinnvollsten?",
    
          opts: [
            "Kurzarbeitergeld bei erfüllten Voraussetzungen nutzen und gleichzeitig die Zukunftsfähigkeit des Unternehmens prüfen.",
            "Kurzarbeitergeld unbegrenzt zahlen.",
            "Sofort alle Beschäftigten entlassen."
          ],
    
          a: 0,
    
          why: "Kurzarbeitergeld kann Know-how und Arbeitsplätze sichern. Gleichzeitig sollte der Betrieb seine langfristige Perspektive prüfen."
        }
      ]
    },
    
    {
      name: "DER KRISENRAT",
      tag: "FALLAKTE 03 · WIRTSCHAFTSPOLITIK",
      title: "Zwei Probleme – zwei Instrumente?",
    
      intro: "Ihr beratet die Bundesregierung. In einer Dienstleistungsbranche arbeiten viele Menschen trotz Vollzeit zu niedrigen Löhnen. Gleichzeitig erlebt ein anderer Betrieb einen vorübergehenden Nachfrageeinbruch. Welche Maßnahme ist jeweils sinnvoll?",
    
      evidence: [
        ["INSTRUMENT A · MINDESTLOHN",
        "Legt eine gesetzliche Lohnuntergrenze fest. Ziel ist der Schutz vor besonders niedrigen Stundenlöhnen. Mögliche Nebenwirkungen sind höhere Arbeitskosten und Anpassungsdruck für Betriebe."],
    
        ["INSTRUMENT B · KURZARBEITERGELD",
        "Ersetzt einen Teil des Entgeltausfalls bei vorübergehendem Arbeitsausfall. Ziel ist die Sicherung von Beschäftigung während einer Krise."],
    
        ["PERSPEKTIVE DER BESCHÄFTIGTEN",
        "Beschäftigte achten besonders auf Einkommen, soziale Sicherheit und den Erhalt ihres Arbeitsplatzes."],
    
        ["PERSPEKTIVE DER UNTERNEHMEN UND DES STAATES",
        "Unternehmen achten auf Kosten und Wettbewerbsfähigkeit. Der Staat muss soziale Ziele, Beschäftigung und Finanzierung abwägen."]
      ],
    
      controversy: "Merke: Der Mindestlohn regelt die Lohnuntergrenze. Kurzarbeitergeld federt einen vorübergehenden Arbeitsausfall ab. Beide Maßnahmen verfolgen unterschiedliche Ziele.",
    
      questions: [
        {
          q: "Viele Vollzeitbeschäftigte erhalten sehr niedrige Stundenlöhne. Welches Instrument passt?",
    
          opts: [
            "Kurzarbeitergeld.",
            "Gesetzlicher Mindestlohn.",
            "Beide Instrumente sind gleich gut geeignet."
          ],
    
          a: 1,
    
          why: "Der Mindestlohn setzt an der Höhe des Stundenlohns an. Kurzarbeitergeld ersetzt einen Teil des Entgeltausfalls."
        },
    
        {
          q: "Ein Betrieb hat vorübergehend kaum Aufträge, rechnet aber mit einer Erholung. Welches Instrument passt?",
    
          opts: [
            "Kurzarbeitergeld, sofern die gesetzlichen Voraussetzungen erfüllt sind.",
            "Den Mindestlohn senken.",
            "Den Mindestlohn erhöhen."
          ],
    
          a: 0,
    
          why: "Kurzarbeitergeld ist auf vorübergehende Arbeitsausfälle ausgerichtet."
        },
    
        {
          q: "Welche Gesamtbewertung ist am differenziertesten?",
    
          opts: [
            "Der Staat sollte grundsätzlich nie in den Arbeitsmarkt eingreifen.",
            "Beide Maßnahmen sind immer sinnvoll, unabhängig von der Situation.",
            "Beide Maßnahmen können sinnvoll sein, wenn sie zum Problem passen. Kosten, Nebenwirkungen und langfristige Perspektiven müssen berücksichtigt werden."
          ],
    
          a: 2,
    
          why: "Eine differenzierte Bewertung berücksichtigt Zweck, Nutzen, Risiken und Grenzen beider Instrumente."
        }
      ]
    }
    ];
    
    
    // SPIELVARIABLEN
    
    let mission = 0;
    let step = 0;
    let score = 0;
    let selected = null;
    let answered = false;
    let seconds = 300;
    let interval;
    
    
    // SPIEL STARTEN
    
    function beginGame() {
    
      document.getElementById("start").classList.add("hidden");
    
      document.getElementById("game").classList.remove("hidden");
    
      mission = 0;
      step = 0;
      score = 0;
    
      loadMission();
    }
    
    
    // MISSION LADEN
    
    function loadMission() {
    
      clearInterval(interval);
    
      seconds = 300;
      step = 0;
    
      const m = missions[mission];
    
      document.getElementById("missionLabel").textContent =
        `MISSION 0${mission + 1} / 03`;
    
      document.getElementById("missionName").textContent = m.name;
    
      document.getElementById("caseTag").textContent = m.tag;
    
      document.getElementById("caseTitle").textContent = m.title;
    
      document.getElementById("caseIntro").textContent = m.intro;
    
      document.getElementById("controversy").textContent = m.controversy;
    
      document.getElementById("evidence").innerHTML =
        m.evidence.map(item => `
          <article>
            <h3>${item[0]}</h3>
            <p>${item[1]}</p>
          </article>
        `).join("");
    
      renderStep();
    
      tick();
    
      interval = setInterval(tick, 1000);
    }
    
    
    // FRAGE ANZEIGEN
    
    function renderStep() {
    
      const q = missions[mission].questions[step];
    
      selected = null;
      answered = false;
    
      document.getElementById("questionStep").textContent =
        `ENTSCHEIDUNG ${step + 1} / 3`;
    
      document.getElementById("questionText").textContent = q.q;
    
      document.getElementById("feedback").innerHTML = "";
    
      document.getElementById("nextBtn").disabled = true;
    
      document.getElementById("nextBtn").textContent =
        "ENTSCHEIDUNG BESTÄTIGEN →";
    
      document.getElementById("nextBtn").onclick = nextStep;
    
      document.getElementById("options").innerHTML =
        q.opts.map((option, i) => `
          <button class="option" onclick="choose(${i})">
            <span class="letter">${String.fromCharCode(65+i)}</span>
            <span>${option}</span>
          </button>
        `).join("");
    
      document.getElementById("scoreNow").textContent = score;
    
      document.getElementById("progress").style.width =
        ((mission * 3 + step) / 9 * 100) + "%";
    }
    
    
    // ANTWORT AUSWÄHLEN
    
    function choose(i) {
    
      if (answered) return;
    
      selected = i;
    
      document.querySelectorAll(".option").forEach((el, n) => {
        el.classList.toggle("selected", n === i);
      });
    
      document.getElementById("nextBtn").disabled = false;
    }
    
    
    // ANTWORT AUSWERTEN
    
    function nextStep() {
    
      if (selected === null || answered) return;
    
      answered = true;
    
      const q = missions[mission].questions[step];
    
      const correct = selected === q.a;
    
      // Die letzte Frage jeder Mission ist stärker gewichtet.
      const points = step === 2 ? 20 : 10;
    
      if (correct) {
        score += points;
      }
    
      document.querySelectorAll(".option").forEach((el, n) => {
    
        el.disabled = true;
    
        if (n === q.a) {
          el.classList.add("correct");
        }
    
        if (n === selected && !correct) {
          el.classList.add("wrong");
        }
    
      });
    
      document.getElementById("feedback").innerHTML = `
        <div class="feedback ${correct ? "" : "bad"}">
          <b>${correct ? "✓ RICHTIG" : "↗ NOCH EINMAL ABWÄGEN"}</b>
          <br>
          ${q.why}
        </div>
      `;
    
      document.getElementById("scoreNow").textContent = score;
    
      document.getElementById("nextBtn").textContent =
        step === 2
          ? (mission === 2 ? "ERGEBNIS ANZEIGEN" : "NÄCHSTE MISSION →")
          : "WEITER →";
    
      document.getElementById("nextBtn").onclick = advance;
    }
    
    
    // ZUR NÄCHSTEN FRAGE ODER MISSION
    
    function advance() {
    
      if (!answered) return;
    
      if (step < 2) {
    
        step++;
    
        renderStep();
    
      } else {
    
        clearInterval(interval);
    
        if (mission < 2) {
    
          mission++;
    
          loadMission();
    
        } else {
    
          finish();
    
        }
      }
    }
    
    
    // TIMER
    
    function tick() {
    
      seconds--;
    
      if (seconds < 0) seconds = 0;
    
      const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    
      const sec = String(seconds % 60).padStart(2, "0");
    
      const timer = document.getElementById("timer");
    
      timer.textContent = min + ":" + sec;
    
      timer.classList.toggle("danger", seconds < 60);
    
      if (seconds === 0) {
    
        clearInterval(interval);
    
        document.getElementById("hint").textContent =
          "Zeit abgelaufen! Du kannst deine aktuelle Entscheidung noch bestätigen.";
      }
    }
    
    
    // ENDERGEBNIS
    
    function finish() {
    
      clearInterval(interval);
    
      document.getElementById("game").classList.add("hidden");
    
      document.getElementById("finish").classList.remove("hidden");
    
      document.getElementById("finalScore").textContent =
        score + " / 100";
    
      let rank;
    
      if (score >= 85) {
    
        rank = "EINSATZLEITUNG: HERVORRAGEND!";
    
      } else if (score >= 60) {
    
        rank = "ANALYST: SOLIDE ARBEIT!";
    
      } else {
    
        rank = "TEAM IN AUSBILDUNG – ÜBUNG MACHT DEN MEISTER!";
      }
    
      document.getElementById("rank").textContent = rank;
    
      document.getElementById("finalText").textContent =
        "Du hast alle drei Arbeitsmarktfälle bearbeitet. " +
        "Nutze die Erkenntnisse für eure abschließende Bewertung.";
    
      document.getElementById("headerStatus").textContent =
        "● EINSATZ ABGESCHLOSSEN";
    }
    
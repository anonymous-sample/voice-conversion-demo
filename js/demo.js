(() => {
  "use strict";

  const config = window.DEMO_CONFIG;

  if (!config || !Array.isArray(config.groups)) {
    throw new Error("Demo configuration is missing.");
  }

  const root = document.getElementById("demo-root");

  const citationMap = {
    "FreeVC": "[1]",
    "FreeVC-S": "[1]",
    "kNN-VC": "[2]",
    "LinearVC": "[3]",
    "MKL-VC": "[4]",
    "SSL-GMMVC": "[5]",
    "USCF": "[6]",
    "kDOT": "[7]"
  };

  function pauseOtherAudio(active) {
    document.querySelectorAll("audio").forEach((audio) => {
      if (audio !== active) {
        audio.pause();
      }
    });
  }

  function makeAudio(src) {
    const audio = document.createElement("audio");

    audio.controls = true;
    audio.preload = "metadata";
    audio.src = src;

    audio.addEventListener("play", (event) => {
      pauseOtherAudio(event.target);
    });

    return audio;
  }

  config.groups.forEach((group, idx) => {

    const section = document.createElement("section");
    section.className = "case-section";

    /*
     * Header:
     * keep only SAMPLE 1 / SAMPLE 2 / ...
     * No "Conversion Example 1".
     */
    const header = document.createElement("div");
    header.className = "case-header compact-case-header";

    const pill = document.createElement("div");
    pill.className = "case-index";
    pill.textContent = `Sample ${idx + 1}`;

    header.appendChild(pill);

    /*
     * Target reference
     */
    const referencePanel = document.createElement("div");
    referencePanel.className = "reference-panel";

    const refTitle = document.createElement("div");
    refTitle.className = "reference-title";
    refTitle.textContent = "Target Reference";


    referencePanel.append(
      refTitle,
      makeAudio(group.reference)
    );

    /*
     * Nine systems in one horizontal row.
     */
    const stripWrap = document.createElement("div");
    stripWrap.className = "systems-strip-wrap";

    const strip = document.createElement("div");
    strip.className = "systems-strip";

    group.systems.forEach((system, systemIdx) => {

      const isOurs = system.method === "Proposed";

      const card = document.createElement("div");
      card.className = `method-card theme-${systemIdx % 9}`;

      if (isOurs) {
        card.classList.add("proposed");
      }

      const head = document.createElement("div");
      head.className = "method-head";

      const methodName = document.createElement("span");
      methodName.className = "method-name";
      methodName.textContent = isOurs ? "Ours" : system.method;

      head.appendChild(methodName);

      /*
       * Citation immediately after the method name:
       * FreeVC [1], kNN-VC [2], ...
       *
       * Ours has no citation.
       */
      if (!isOurs && citationMap[system.method]) {
        const cite = document.createElement("span");
        cite.className = "citation-inline";
        cite.textContent = citationMap[system.method];
        head.appendChild(cite);
      }

      const audio = makeAudio(system.audio);

      card.append(
        head,
        audio
      );

      strip.appendChild(card);
    });

    stripWrap.appendChild(strip);

    section.append(
      header,
      referencePanel,
      stripWrap
    );

    root.appendChild(section);
  });

})();

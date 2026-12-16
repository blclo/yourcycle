(function () {
  "use strict";

  // ---------- UI strings ----------
  var UI = {
    en: {
      brand: "Cycle survey - your cycle, your health, your rules",
      title: "Help me understand what the perfect menstrual cycle app looks like for you",
      intro: "Hola! I'm Carol, I'm thinking of building an AI powered app to help my women friends with irregular or painful cycles. This survey is anonymous, takes about 4 minutes, and would help me a lot getting a sense of what you'd find useful and really like for an app helping you achieve a healthy normal cycle. You don't need to have any problem to answer. Thanks so much for your time! ❤️",
      required_note: "Questions marked with * are required.",
      test_banner: "Test mode: the form is not connected to Google yet, so answers are not being saved. See README.md.",
      submit: "Send answers",
      sending: "Sending…",
      privacy: "Your answers are anonymous unless you choose to leave your name or email at the end. They are only used to follow up with you and to invite you to a pilot, and you can ask me to delete them at any time.",
      thanks_title: "Thank you!",
      thanks_text: "Your answers have been sent. If you know someone with irregular cycles, please share this survey with them.",
      err_required: "Please answer this question.",
      err_rows: "Please rate every row.",
      err_form: "Some required questions are missing. Please check the highlighted ones.",
      err_send: "We couldn't send your answers. Check your connection and try again.",
      err_email: "Please enter a valid email or leave it empty.",
      max2: "Choose up to 2.",
      scale_low: "1 = not at all",
      scale_high: "5 = very much",
      choose_all: "Choose all that apply.",
      chip1: "About 4 minutes",
      chip2: "100% anonymous",
      chip3: "No right or wrong answers",
      thanks_calm: "Take a deep breath. You did something kind for yourself and for others."
    },
    es: {
      brand: "Encuesta del ciclo - tu ciclo, tu salud, tus reglas",
      title: "Ayúdame a entender cómo sería para ti la app perfecta para tu ciclo menstrual",
      intro: "¡Hola! Soy Carol y estoy pensando en crear una app con IA para ayudar a mis amigas con ciclos irregulares o dolorosos. Esta encuesta es anónima, dura unos 4 minutos y me ayudaría muchísimo a hacerme una idea de qué te resultaría útil y qué te gustaría de verdad en una app que te ayude a conseguir un ciclo sano y normal. No hace falta tener ningún problema para responder. ¡Muchas gracias por tu tiempo! ❤️",
      required_note: "Las preguntas marcadas con * son obligatorias.",
      test_banner: "Modo de prueba: el formulario aún no está conectado a Google, así que las respuestas no se guardan. Mira el README.md.",
      submit: "Enviar respuestas",
      sending: "Enviando…",
      privacy: "Tus respuestas son anónimas salvo que decidas dejar tu nombre o email al final. Solo se usarán para contactarte y para invitarte a un piloto, y puedes pedirme que los borre cuando quieras.",
      thanks_title: "¡Gracias!",
      thanks_text: "Tus respuestas se han enviado. Si conoces a alguien con ciclos irregulares, compártele esta encuesta.",
      err_required: "Por favor, responde esta pregunta.",
      err_rows: "Por favor, valora todas las filas.",
      err_form: "Faltan algunas preguntas obligatorias. Revisa las marcadas.",
      err_send: "No hemos podido enviar tus respuestas. Revisa tu conexión e inténtalo de nuevo.",
      err_email: "Introduce un email válido o déjalo vacío.",
      max2: "Elige hasta 2.",
      scale_low: "1 = nada",
      scale_high: "5 = muchísimo",
      choose_all: "Elige todas las que apliquen.",
      chip1: "Unos 4 minutos",
      chip2: "100% anónima",
      chip3: "No hay respuestas correctas ni incorrectas",
      thanks_calm: "Respira hondo. Has hecho algo amable por ti y por otras mujeres."
    }
  };

  // ---------- Survey definition ----------
  // `v` is the canonical English value stored in the Google Form, whatever the UI language.
  function o(v, es) { return { v: v, en: v, es: es }; }

  var FEATURES = [
    o("Knowing whether I ovulated this cycle", "Saber si ovulé este ciclo"),
    o("Understanding the cause of my irregular cycle", "Entender la causa de mi irregularidad"),
    o("A weekly habit plan that helps me improve my case", "Un plan semanal de hábitos que me ayuden a mejorar mi caso"),
    o("Uploading my lab results and getting them explained", "Subir mi analítica y que me la expliquen"),
    o("A report to bring to my doctor", "Un informe para llevar a mi médico"),
    o("Safety alerts (e.g. many days without a period)", "Avisos de seguridad (por ejemplo, muchos días sin regla)"),
    o("Online doctor consultation", "Consulta médica online"),
    o("Community with other women", "Comunidad con otras mujeres"),
    o("Predicting my next period", "Predicción de mi próxima regla"),
    o("Symptom tracking (mood, energy, acne)", "Seguimiento de síntomas (ánimo, energía, acné)")
  ];

  var TRUST = [
    o("Definitely yes", "Definitivamente sí"),
    o("Probably yes", "Probablemente sí"),
    o("Not sure", "No estoy segura"),
    o("Probably not", "Probablemente no"),
    o("Definitely not", "Definitivamente no")
  ];

  var SECTIONS = {
    A: { en: "A. About you", es: "A. Sobre ti" },
    B: { en: "B. What you do today", es: "B. Qué haces hoy" },
    C: { en: "C. What would interest you", es: "C. Qué te interesaría" },
    D: { en: "D. Trust and price", es: "D. Confianza y precio" }
  };

  var QUESTIONS = [
    { id: "q1", sec: "A", type: "radio", required: true,
      en: "How old are you?", es: "¿Qué edad tienes?",
      options: [o("Under 20", "Menos de 20"), o("20-24", "20-24"), o("25-29", "25-29"), o("30-34", "30-34"), o("35-39", "35-39"), o("40 or over", "40 o más")] },
    { id: "q2", sec: "A", type: "radio", required: true,
      en: "What is your cycle like?", es: "¿Cómo es tu ciclo?",
      options: [
        o("Always regular", "Siempre regular"),
        o("Sometimes irregular", "A veces irregular"),
        o("Mostly irregular", "Casi siempre irregular"),
        o("I don't have natural periods", "No tengo regla de forma natural"),
        o("I use hormonal contraception and don't know", "Uso anticonceptivo hormonal y no lo sé")] },
    { id: "q3", sec: "A", type: "checkbox",
      en: "Have you had any of these?", es: "¿Has tenido alguno de estos?",
      options: [
        o("Irregular or absent periods", "Reglas irregulares o ausentes"),
        o("Very painful periods", "Reglas muy dolorosas"),
        o("Heavy bleeding", "Sangrado abundante"),
        o("Severe PMS", "SPM intenso"),
        o("Acne or excess hair", "Acné o exceso de vello"),
        o("Difficulty getting pregnant", "Dificultad para quedarte embarazada"),
        o("PCOS diagnosis", "Diagnóstico de SOP"),
        o("None of these", "Ninguno")] },
    { id: "q4", sec: "A", type: "radio", required: true,
      en: "Do you use, or have you used, hormonal contraception?", es: "¿Usas o has usado anticonceptivo hormonal?",
      options: [
        o("Currently using", "Actualmente"),
        o("Stopped less than 1 year ago", "Lo dejé hace menos de 1 año"),
        o("Stopped more than 1 year ago", "Lo dejé hace más de 1 año"),
        o("Never", "Nunca")] },

    { id: "q5", sec: "B", type: "paragraph",
      en: "Do you use a cycle app? Which one, and what frustrates you most about it?",
      es: "¿Usas alguna app para tu ciclo? ¿Cuál, y qué es lo que más te frustra de ella?" },
    { id: "q6", sec: "B", type: "checkbox",
      en: "When your cycle isn't normal, what do you do?", es: "Cuando tu ciclo no es normal, ¿qué haces?",
      options: [
        o("Nothing", "Nada"),
        o("Search online", "Busco en internet"),
        o("See a doctor", "Consulto a un médico"),
        o("Try supplements", "Pruebo suplementos"),
        o("Change habits", "Cambio hábitos")] },
    { id: "q7", sec: "B", type: "radio",
      en: "Have you ever felt a doctor didn't take you seriously about your cycle?",
      es: "¿Has sentido que un médico no te tomó en serio por tu ciclo?",
      options: [o("Yes", "Sí"), o("Somewhat", "Algo"), o("No", "No")] },

    { id: "q8", sec: "C", type: "grid", required: true,
      en: "How much would each feature interest you?", es: "¿Cuánto te interesaría cada función?",
      rows: FEATURES, cols: ["1", "2", "3", "4", "5"] },
    { id: "q9", sec: "C", type: "checkbox", max: 2,
      en: "Which 1 or 2 of those would be essential for you?", es: "De la lista anterior, ¿cuál 1 o 2 serían imprescindibles para ti?",
      options: FEATURES },
    { id: "q10", sec: "C", type: "checkbox",
      en: "Which devices do you use?", es: "¿Qué dispositivos usas?",
      options: [
        o("Apple Watch", "Apple Watch"), o("Oura", "Oura"), o("Garmin", "Garmin"), o("Whoop", "Whoop"),
        o("Basal thermometer", "Termómetro basal"), o("None", "Ninguno")] },
    { id: "q11", sec: "C", type: "radio",
      en: "How much daily effort would you accept?", es: "¿Cuánto esfuerzo diario aceptarías?",
      options: [
        o("Less than 1 minute", "Menos de 1 minuto"),
        o("1-2 minutes", "1-2 minutos"),
        o("3-5 minutes", "3-5 minutos"),
        o("More if it gives me clear answers", "Más si me da respuestas claras")] },
    { id: "q12", sec: "C", type: "radio",
      en: "Would you use urine strips to confirm ovulation if the app explained why?",
      es: "¿Usarías tiras de orina para confirmar la ovulación si te explican por qué?",
      options: [o("Yes", "Sí"), o("Maybe", "Quizá"), o("No", "No")] },

    { id: "q13", sec: "D", type: "checkbox",
      en: "What worries you about sharing your cycle data?", es: "¿Qué te preocupa de compartir datos de tu ciclo?",
      options: [
        o("Privacy", "Privacidad"),
        o("That my data is sold", "Que vendan mis datos"),
        o("That someone I know sees it", "Que lo vea alguien conocido"),
        o("Nothing", "Nada"),
        o("Other", "Otro")] },
    { id: "trust_ai", sec: "D", type: "radio",
      en: "Would you trust an AI's recommendations to try out new habits to help with your cycle?",
      es: "¿Confiarías en las recomendaciones de una IA para probar nuevos hábitos que ayuden con tu ciclo?",
      options: TRUST },
    { id: "trust_doctors", sec: "D", type: "radio",
      en: "What if those recommendations were backed by medical studies and reviewed by doctors? Would you trust them then?",
      es: "¿Y si esas recomendaciones estuvieran respaldadas por estudios médicos y revisadas por médicos? ¿Confiarías entonces?",
      options: TRUST },
    { id: "q14", sec: "D", type: "radio", required: true,
      en: "How much would you pay per month for an app that tells you if you ovulate and what to change?",
      es: "¿Cuánto pagarías al mes por una app que te diga si ovulas y qué cambiar?",
      options: [
        o("€0", "0 €"), o("Less than €5", "Menos de 5 €"), o("€5-10", "5-10 €"),
        o("€10-20", "10-20 €"), o("More than €20", "Más de 20 €")] },
    { id: "q15", sec: "D", type: "radio",
      en: "Would you pay more if it included a doctor consultation?", es: "¿Pagarías más si incluyera consulta con un médico?",
      options: [o("Yes", "Sí"), o("No", "No"), o("It depends", "Depende")] },
    { id: "q16", sec: "D", type: "paragraph",
      en: "If you had a magic wand for your cycle, what would you want it to solve?",
      es: "Si tuvieras una varita mágica para tu ciclo, ¿qué querrías que resolviera?" },
    { id: "name", sec: "D", type: "text",
      en: "Happy to answer a few more questions later? Leave your name (optional).",
      es: "¿Te parece bien que te haga algunas preguntas más más adelante? Deja tu nombre (opcional)." },
    { id: "q17", sec: "D", type: "email",
      en: "Would you like to try a pilot version? Leave your email (optional).",
      es: "¿Te gustaría probar una versión piloto? Deja tu email (opcional)." }
  ];

  // ---------- State ----------
  var lang = "en";
  try {
    var saved = localStorage.getItem("survey_lang");
    if (saved === "en" || saved === "es") lang = saved;
  } catch (e) { /* storage may be blocked */ }

  var CONFIG = window.CONFIG || { formAction: "", entries: {} };
  var testMode = !CONFIG.formAction;

  var $questions = document.getElementById("questions");
  var $form = document.getElementById("survey");
  var $err = document.getElementById("form-error");
  var $submit = document.getElementById("submit");

  // ---------- Rendering ----------
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // bilingual text node: remembers both strings, applyLang() swaps them
  function t(tag, obj, extra) {
    var n = el(tag, extra || {});
    n.dataset.en = obj.en; n.dataset.es = obj.es;
    n.textContent = obj[lang];
    return n;
  }

  function titleNode(q, tag) {
    var n = t(tag, q);
    if (q.required) n.appendChild(el("span", { "class": "req", "aria-hidden": "true", text: " *" }));
    // keep the asterisk when the language changes
    n.dataset.req = q.required ? "1" : "";
    return n;
  }

  function hintNode(key) {
    var n = el("span", { "class": "hint" });
    n.dataset.ui = key;
    n.textContent = UI[lang][key];
    return n;
  }

  function optionInput(q, opt, type) {
    var input = el("input", { type: type, name: q.id, value: opt.v });
    var label = el("label", { "class": "opt" }, [input, t("span", opt)]);
    return label;
  }

  function renderQuestion(q) {
    var box = el("fieldset", { "class": "q", id: "box-" + q.id });
    var legend = titleNode(q, "legend");
    box.appendChild(legend);

    if (q.type === "radio") {
      q.options.forEach(function (opt) { box.appendChild(optionInput(q, opt, "radio")); });
    } else if (q.type === "checkbox") {
      legend.appendChild(hintNode(q.max ? "max2" : "choose_all"));
      q.options.forEach(function (opt) { box.appendChild(optionInput(q, opt, "checkbox")); });
      if (q.max) {
        box.addEventListener("change", function () {
          var boxes = box.querySelectorAll("input[type=checkbox]");
          var n = box.querySelectorAll("input[type=checkbox]:checked").length;
          boxes.forEach(function (b) {
            var lock = n >= q.max && !b.checked;
            b.disabled = lock;
            b.parentNode.classList.toggle("disabled", lock);
          });
        });
      }
    } else if (q.type === "paragraph") {
      box.appendChild(el("textarea", { name: q.id, rows: "3", "aria-label": q.en }));
    } else if (q.type === "text") {
      box.appendChild(el("input", { type: "text", name: q.id, autocomplete: "name", maxlength: "80", "aria-label": q.en }));
    } else if (q.type === "email") {
      box.appendChild(el("input", { type: "email", name: q.id, autocomplete: "email", inputmode: "email", "aria-label": q.en }));
    } else if (q.type === "grid") {
      var scale = el("div", { "class": "grid-scale" });
      var lo = el("span"); lo.dataset.ui = "scale_low"; lo.textContent = UI[lang].scale_low;
      var hi = el("span"); hi.dataset.ui = "scale_high"; hi.textContent = UI[lang].scale_high;
      scale.appendChild(lo); scale.appendChild(hi);
      box.appendChild(scale);
      q.rows.forEach(function (row, i) {
        var r = el("div", { "class": "grid-row", id: "row-" + q.id + "-" + i });
        r.appendChild(t("span", row, { "class": "grid-label" }));
        var sc = el("div", { "class": "scale", role: "radiogroup", "aria-label": row.en });
        q.cols.forEach(function (c) {
          var input = el("input", { type: "radio", name: q.id + "_" + i, value: c });
          sc.appendChild(el("label", {}, [input, el("span", { text: c })]));
        });
        r.appendChild(sc);
        box.appendChild(r);
      });
    }
    box.appendChild(el("p", { "class": "error", hidden: "hidden", role: "alert" }));
    return box;
  }

  function renderAll() {
    var current = null;
    QUESTIONS.forEach(function (q) {
      if (q.sec !== current) {
        current = q.sec;
        $questions.appendChild(t("h2", SECTIONS[q.sec], { "class": "section-title" }));
      }
      $questions.appendChild(renderQuestion(q));
    });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = UI[lang].brand;
    document.querySelectorAll("[data-ui]").forEach(function (n) {
      if (n === $submit && $submit.disabled) return;
      n.textContent = UI[lang][n.dataset.ui];
    });
    document.querySelectorAll("[data-en]").forEach(function (n) {
      // keep child nodes (the required asterisk and hints) intact
      var first = n.firstChild;
      var text = n.dataset[lang];
      if (first && first.nodeType === 3) first.nodeValue = text; else n.insertBefore(document.createTextNode(text), n.firstChild);
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    document.querySelectorAll(".q .error.q-error-text").forEach(function (n) {
      n.textContent = UI[lang][n.dataset.key] || "";
    });
    if (!$err.hidden && $err.dataset.key) $err.textContent = UI[lang][$err.dataset.key];
  }

  // ---------- Validation and submission ----------
  function showQError(box, key) {
    var p = box.querySelector(":scope > .error");
    box.classList.add("invalid");
    p.hidden = false; p.dataset.key = key; p.classList.add("q-error-text");
    p.textContent = UI[lang][key];
  }
  function clearErrors() {
    document.querySelectorAll(".q.invalid").forEach(function (b) { b.classList.remove("invalid"); });
    document.querySelectorAll(".grid-row.invalid").forEach(function (b) { b.classList.remove("invalid"); });
    document.querySelectorAll(".q > .error").forEach(function (p) { p.hidden = true; });
    $err.hidden = true;
  }

  function collect() {
    var fd = new FormData($form);
    var data = {};
    var bad = [];
    QUESTIONS.forEach(function (q) {
      var box = document.getElementById("box-" + q.id);
      if (q.type === "grid") {
        data[q.id] = [];
        var missing = false;
        q.rows.forEach(function (row, i) {
          var v = fd.get(q.id + "_" + i);
          data[q.id].push(v || "");
          if (!v) {
            missing = true;
            document.getElementById("row-" + q.id + "-" + i).classList.add("invalid");
          }
        });
        if (missing && q.required) bad.push({ box: box, key: "err_rows" });
      } else if (q.type === "checkbox") {
        data[q.id] = fd.getAll(q.id);
        if (q.required && !data[q.id].length) bad.push({ box: box, key: "err_required" });
      } else {
        var val = (fd.get(q.id) || "").toString().trim();
        data[q.id] = val;
        if (q.required && !val) bad.push({ box: box, key: "err_required" });
        if (q.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) bad.push({ box: box, key: "err_email" });
      }
    });
    return { data: data, bad: bad };
  }

  function buildBody(data) {
    var entries = CONFIG.entries || {};
    var body = new URLSearchParams();
    QUESTIONS.forEach(function (q) {
      var id = entries[q.id];
      if (!id) return;
      var v = data[q.id];
      if (q.type === "grid") {
        q.rows.forEach(function (row, i) { if (id[i] && v[i]) body.append(id[i], v[i]); });
      } else if (q.type === "checkbox") {
        v.forEach(function (x) { body.append(id, x); });
      } else if (v) {
        body.append(id, v);
      }
    });
    if (entries.lang) body.append(entries.lang, lang === "es" ? "Spanish" : "English");
    return body;
  }

  $form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    clearErrors();

    // honeypot filled in: pretend success, send nothing
    if ($form.elements.website && $form.elements.website.value) { showThanks(); return; }

    var res = collect();
    if (res.bad.length) {
      res.bad.forEach(function (b) { showQError(b.box, b.key); });
      $err.hidden = false; $err.dataset.key = "err_form"; $err.textContent = UI[lang].err_form;
      res.bad[0].box.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (testMode) {
      console.log("[test mode] answers:", res.data, "language:", lang);
      showThanks();
      return;
    }

    $submit.disabled = true;
    $submit.textContent = UI[lang].sending;
    // Google Forms does not send CORS headers: with no-cors the request is sent
    // but the response is opaque, so a resolved fetch means "delivered to the network".
    fetch(CONFIG.formAction, { method: "POST", mode: "no-cors", body: buildBody(res.data) })
      .then(showThanks)
      .catch(function () {
        $submit.disabled = false;
        $submit.textContent = UI[lang].submit;
        $err.hidden = false; $err.dataset.key = "err_send"; $err.textContent = UI[lang].err_send;
      });
  });

  function updateProgress() {
    var done = 0;
    QUESTIONS.forEach(function (q) {
      var fd = new FormData($form);
      if (q.type === "grid") {
        var all = q.rows.every(function (r, i) { return fd.get(q.id + "_" + i); });
        if (all) done++;
      } else if (q.type === "checkbox") {
        if (fd.getAll(q.id).length) done++;
      } else if ((fd.get(q.id) || "").toString().trim()) done++;
    });
    document.getElementById("progress-bar").style.width = Math.round(100 * done / QUESTIONS.length) + "%";
  }
  $form.addEventListener("input", updateProgress);
  $form.addEventListener("change", updateProgress);

  function showThanks() {
    document.getElementById("progress-bar").style.width = "100%";
    document.querySelector(".hero").hidden = true;
    $form.hidden = true;
    document.getElementById("test-banner").hidden = !testMode;
    document.getElementById("thanks").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Init ----------
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("survey_lang", lang); } catch (e) { /* ignore */ }
      applyLang();
    });
  });

  renderAll();
  document.getElementById("test-banner").hidden = !testMode;
  applyLang();
})();

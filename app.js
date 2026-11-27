(() => {
  const $ = id => document.getElementById(id);
  const titleEl = $("title");
  // Frases motivadoras: una por día, siempre la misma para cada fecha.
  const FRASES = ["Hoy es un buen día para empezar.", "Un paso por día también es avanzar.", "Lo que hacés hoy construye tu mañana.", "Sé amable con vos mismo.", "Pequeños cambios, grandes resultados.", "No tenés que ser perfecto para empezar.", "Cada día es una página nueva.", "Respirá. Vas bien.", "La constancia vence al talento.", "Hacé hoy lo que tu yo del futuro te va a agradecer.", "Creé en vos, aunque sea un poquito más que ayer.", "El esfuerzo de hoy es el orgullo de mañana.", "No cuentes los días, hacé que los días cuenten.", "Despacio también se llega.", "Lo difícil no es imposible.", "Tu actitud es tu mejor herramienta.", "Si te caés siete veces, levantate ocho.", "Agradecé lo que tenés mientras vas por lo que querés.", "Todo gran logro empezó con una decisión.", "La disciplina es elegir lo que más querés sobre lo que querés ahora.", "Hacelo con miedo, pero hacelo.", "Sonreí: es gratis y cambia el día.", "Hoy es el primer día del resto de tu vida.", "Los sueños no funcionan si vos no trabajás.", "Nadie camina tu camino por vos.", "Mejor hecho que perfecto.", "El que persevera, alcanza.", "Confiá en el proceso.", "Cada error te enseña algo.", "Elegí lo que te hace bien.", "Tu única competencia sos vos de ayer.", "Las cosas buenas llevan tiempo.", "Hoy, hacé algo que te acerque a tus metas.", "Cuidá tus pensamientos: se vuelven acciones.", "La felicidad está en las cosas simples.", "Un día a la vez.", "Si podés soñarlo, podés hacerlo.", "No esperes el momento perfecto: crealo.", "Lo que no te desafía no te cambia.", "Seguí adelante, aunque sea despacio.", "Valorá lo que ya lograste.", "Hoy es una nueva oportunidad.", "El cambio empieza por dentro.", "Rodeate de gente que sume.", "La paciencia también es fuerza.", "Todo pasa. Lo bueno y lo malo.", "Escuchate más.", "Dale tiempo al tiempo.", "Hacé lo mejor que puedas con lo que tenés.", "Hay días para avanzar y días para descansar.", "El primer paso no te lleva a donde querés, pero te saca de donde estás.", "No te rindas: el comienzo siempre es lo más difícil.", "Lo importante no es caer, es levantarse.", "Disfrutá el camino, no solo la meta.", "Tu tiempo vale: usalo en lo que importa.", "Hoy hacé algo por primera vez.", "Aprendé algo nuevo cada día.", "Una buena mañana empieza con un buen pensamiento.", "La gratitud convierte lo que tenés en suficiente.", "Animate a más.", "Lo que sembrás, cosechás.", "Ponele ganas, que el resto llega.", "Sé la energía que querés atraer.", "Hoy, cuidá tu cuerpo y tu cabeza.", "Escribir aclara la mente.", "Tus hábitos dicen quién vas a ser.", "No compares tu capítulo uno con el capítulo veinte de otro.", "Menos quejas, más acciones.", "Todo esfuerzo suma, aunque no se vea.", "Estás más cerca de lo que creés.", "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", "Hacé de hoy un día que valga la pena recordar.", "Lo que te propongas, empezalo hoy.", "La mejor inversión es en vos mismo.", "Tomate un momento para agradecer.", "Caminá con calma, pero no te detengas.", "La vida es ahora.", "Perdonate y seguí.", "Tu historia todavía se está escribiendo.", "Pensá en grande, empezá en chico.", "Hoy no es un día más: es tu día.", "Cada amanecer es una segunda oportunidad.", "Sé constante, aunque nadie te aplauda.", "No dejes para mañana lo que te hace feliz hoy.", "Las metas claras dan días claros.", "Celebrá los pequeños logros.", "Ser valiente es seguir aunque tengas dudas.", "Donde hay voluntad, hay un camino.", "Lo que no se empieza, nunca se termina.", "La calma también es una forma de avanzar.", "Ordená tu día y ordenás tu cabeza.", "Que tus ganas sean más grandes que tus miedos.", "Hacé lo que amás y amá lo que hacés.", "Nunca es tarde para aprender.", "Tu esfuerzo de hoy no se pierde.", "Hoy elegí ver lo bueno.", "El cansancio pasa, el orgullo queda.", "Escribí tus metas: se vuelven más reales.", "Lo simple también es valioso.", "Vos podés con esto.", "Mirá cuánto avanzaste.", "Las grandes cosas se hacen de a poco.", "Que nada te quite las ganas de crecer.", "Un buen día empieza por una buena decisión.", "Hacé espacio para lo que te importa.", "Mañana vas a agradecer haber empezado hoy.", "Cada día cuenta.", "Sé curioso: preguntá, probá, aprendé.", "El mejor momento para empezar fue ayer. El segundo mejor es hoy.", "La motivación te pone en marcha; el hábito te mantiene.", "Cuidá a los que te cuidan.", "Dormí bien, soñá en grande.", "Hoy tratate con cariño.", "Tus pasos de hoy son tu historia de mañana.", "Confiá en lo que estás construyendo.", "Ningún día es en vano si aprendiste algo.", "Que hoy sea mejor que ayer.", "¡Que tengas un hermoso día!"];
  const PREGUNTAS = ["¿Cómo te levantaste hoy?", "¿Qué vas a hacer hoy?", "¿Cómo te sentís?", "¿Qué te hizo sonreír hoy?", "¿Por qué cosas estás agradecido hoy?", "¿Qué querés lograr esta semana?", "¿Cómo dormiste anoche?", "¿Qué te preocupa y qué podés hacer al respecto?", "¿Qué aprendiste hoy?", "¿Con quién te gustaría hablar hoy?", "¿Qué es lo más importante que tenés que hacer hoy?", "¿Qué te dio energía hoy?", "¿Qué te sacó energía hoy?", "¿Qué harías hoy si no tuvieras miedo?", "¿Qué estás esperando con ganas?", "¿Cómo está tu cuerpo hoy?", "¿Qué te gustaría soltar?", "¿Qué hiciste hoy por vos?", "¿Qué pequeño paso podés dar hoy hacia tus metas?", "¿Qué te gustaría recordar de este día?", "¿Qué te está costando últimamente?", "¿De qué estás orgulloso?", "¿Qué te haría bien hoy?", "¿Qué soñaste anoche?", "¿Cómo te gustaría que termine el día?", "¿Qué cosa simple disfrutaste hoy?", "¿Qué le dirías a tu yo de hace un año?", "¿Qué hábito querés sumar o dejar?", "¿A quién extrañás?", "¿Qué te enojó y por qué?", "¿Qué te hace feliz en esta etapa de tu vida?", "¿Qué decisión estás postergando?", "¿Cómo podés ayudar a alguien hoy?", "¿Qué te gustaría cambiar de tu rutina?", "¿Qué canción describe tu día?", "¿Qué te dijo alguien hoy que te quedó dando vueltas?", "¿Qué esperás de mañana?", "¿Qué hiciste bien hoy?", "¿Qué te gustaría hacer este fin de semana?", "¿Dónde te gustaría estar dentro de cinco años?", "¿Qué te dio paz hoy?", "¿Qué te tiene ilusionado?"];
  function preguntaDe(k) { if (k === "__") return ""; const [y,m,d] = k.split("-").map(Number); const n = Math.floor(Date.UTC(y, m-1, d) / 86400000); return PREGUNTAS[((n * 11) % PREGUNTAS.length + PREGUNTAS.length) % PREGUNTAS.length]; }
  function fraseDe(k) { const [y,m,d] = k.split("-").map(Number); const n = Math.floor(Date.UTC(y, m-1, d) / 86400000); return FRASES[((n * 37) % FRASES.length + FRASES.length) % FRASES.length]; }
  function fitTitle() { titleEl.style.height = "46px"; titleEl.style.height = Math.max(46, titleEl.scrollHeight + 5) + "px"; }
  window.addEventListener("resize", fitTitle);
  const sheet = $("sheet"), text = $("text"), dateEl = $("date"), numEl = $("num"), statusEl = $("status");
  const LS_KEY = "micuaderno.pages.v1";

  const dias = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const pad = n => String(n).padStart(2, "0");
  const todayKey = () => { const d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth()+1) + "-" + pad(d.getDate()); };
  const fromKey = k => { const [y,m,d] = k.split("-").map(Number); return new Date(y, m-1, d); };
  const label = k => { const d = fromKey(k); return dias[d.getDay()] + " " + d.getDate() + " de " + meses[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? " de " + d.getFullYear() : ""); };

  // pages: { "2026-11-27": { text, title, mood, updatedAt } }
  const isDay = k => /^\d{4}-\d{2}-\d{2}$/.test(k);
  const MOODS = [["😄","Muy bien"],["🙂","Bien"],["😐","Normal"],["😔","Bajón"],["😢","Triste"],["😴","Cansado"],["😠","Enojado"]];
  const moodName = e => (MOODS.find(m => m[0] === e) || [,""])[1];
  let pages = {};
  let current = todayKey();
  let db = null, colRef = null, settingsRef = null;
  const APP_URL = location.origin + location.pathname.replace(/index\.html$/, "");
  let saveTimer = null, saving = false, pendingSave = null;

  function lsRead() { try { return JSON.parse(localStorage.getItem(LS_KEY) || "{}") || {}; } catch (e) { return {}; } }
  let lsT = null;
  function lsWrite() { clearTimeout(lsT); lsT = null; try { localStorage.setItem(LS_KEY, JSON.stringify(pages)); } catch (e) {} }
  function lsWriteSoon() { if (!lsT) lsT = setTimeout(lsWrite, 350); }
  window.addEventListener("pagehide", () => { if (lsT) lsWrite(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && lsT) lsWrite(); });

  function setStatus(msg, warn) { statusEl.textContent = msg; statusEl.classList.toggle("warn", !!warn); }

  // Orden: todas las páginas escritas + hoy
  const hasText = k => !!(pages[k] && ((pages[k].text || "").trim() || (pages[k].title || "").trim() || pages[k].mood || (pages[k].photos && pages[k].photos.length)));
  function keyOf(d) { return d.getFullYear() + "-" + pad(d.getMonth()+1) + "-" + pad(d.getDate()); }
  function streakCount() {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    if (!hasText(keyOf(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (hasText(keyOf(d)) && n < 5000) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function streakText(n) { return n === 0 ? "Empezá tu racha hoy" : n === 1 ? "🔥 1 día escribiendo" : "🔥 " + n + " días seguidos"; }
  function renderStreak() { const n = streakCount(), el = $("streak"); el.dataset.n = n; el.textContent = streakText(n); }
  function keys() {
    const s = new Set(Object.keys(pages).filter(k => isDay(k) && hasText(k)));
    s.add(todayKey());
    s.add(current);
    return [...s].sort();
  }

  function render() {
    const ks = keys(), i = ks.indexOf(current);
    const cd = fromKey(current);
    dateEl.textContent = pad(cd.getDate()) + "/" + pad(cd.getMonth() + 1);
    numEl.textContent = label(current) + (current === todayKey() ? " · hoy" : "");
    if (document.activeElement !== titleEl || titleEl.dataset.key !== current) {
      titleEl.value = (pages[current] && pages[current].title) || "";
      titleEl.dataset.key = current;
    }
    fitTitle();
    $("motto").textContent = fraseDe(current);
    if (document.activeElement !== text || text.dataset.key !== current) {
      text.value = (pages[current] && pages[current].text) || "";
      text.dataset.key = current;
      bodyEl.scrollTop = 0;
    }
    paintMirror();
    text.placeholder = "• Escribí lo que se te venga a la cabeza…";
    const mood = (pages[current] && pages[current].mood) || "";
    const mb = $("mood-btn");
    mb.textContent = mood || "ÁNIMO"; mb.classList.toggle("set", !!mood);
    mb.setAttribute("aria-label", mood ? "Ánimo del día: " + moodName(mood) + ". Tocá para cambiarlo" : "¿Cómo estuvo el día?");
    renderStreak();
    $("btn-prev").disabled = i <= 0;
    $("btn-next").disabled = i >= ks.length - 1;
    renderPhotos(); renderMemory();
  }

  function go(dir) {
    const ks = keys(), i = ks.indexOf(current), j = i + dir;
    if (j < 0 || j >= ks.length) return;
    flushSave();
    const next = ks[j];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { current = next; text.blur(); titleEl.blur(); render(); return; }
    text.blur();
    paperSound();
    const outC = dir > 0 ? "out-next" : "out-prev", inC = dir > 0 ? "in-next" : "in-prev";
    $("under").hidden = false;
    sheet.classList.add(outC);
    sheet.addEventListener("animationend", function done() {
      sheet.removeEventListener("animationend", done);
      sheet.classList.remove(outC);
      current = next; render();
      sheet.classList.add(inC);
      sheet.addEventListener("animationend", function d2() {
        sheet.removeEventListener("animationend", d2);
        sheet.classList.remove(inC);
        $("under").hidden = true;
      });
    });
  }

  function jump(k) { flushSave(); current = k; text.blur(); render(); }

  // ---- guardado ----
  function onEdit(k) {
    const prev = pages[k] || {};
    pages[k] = { ...prev, text: text.dataset.key === k ? text.value : (prev.text || ""),
                 title: titleEl.dataset.key === k ? titleEl.value : (prev.title || ""),
                 mood: prev.mood || "",
                 updatedAt: Date.now() };
    lsWriteSoon();
    setStatus("Escribiendo…");
    renderStreak();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => queueSave(k), 900);
  }
  // ---- viñetas: el texto arranca con "• " y dos Enter seguidos abren un tema nuevo ----
  const BUL = "• ";
  const mirror = $("mirror");
  const escHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function paintMirror() {
    prevVal = text.value;
    const v = text.value, c = text.selectionEnd || 0;
    const b = v.slice(0, c), a = v.slice(c);
    const lnk = s => s.replace(/(https?:\/\/|www\.)[^\s<]+/gi, m => '<span class="lnk">' + m + '</span>');
    const bul = s => lnk(s).replace(/(^|\n)•/g, '$1<span class="bul">•</span>');
    let ah = lnk(escHtml(a)).replace(/\n•/g, '\n<span class="bul">•</span>');
    if ((b === "" || b.endsWith("\n")) && ah.startsWith("•")) ah = '<span class="bul">•</span>' + ah.slice(1);
    mirror.innerHTML = bul(escHtml(b)) + '<span class="cm"></span>' + ah + "\n\u200b";
    fitText();
  }
  function setVal(v, caret) { text.value = v; text.setSelectionRange(caret, caret); }
  let prevVal = "";
  function bullets(e) {
    let v = text.value, c = text.selectionStart;
    const t = e && e.inputType || "";
    // ¿Se agregó un solo salto de línea? (se mira el texto, no el tipo de evento, que cambia según el teclado)
    const addedEnter = c > 0 && v[c - 1] === "\n" && v.length === prevVal.length + 1 && v.slice(0, c - 1) + v.slice(c) === prevVal;
    if (addedEnter || t === "insertLineBreak" || t === "insertParagraph") {
      const before = v.slice(0, c), after = v.slice(c);
      if (/(^|\n)• ?\n$/.test(before)) { setVal(before.slice(0, -1) + after, c - 1); }      // Enter en un ítem vacío: no hace nada
      else if (/[^\n]\n\n$/.test(before) && !after.startsWith("•")) { setVal(before + BUL + after, c + 2); } // doble Enter: tema nuevo
      v = text.value; c = text.selectionStart;
    }
    const removedOne = v.length === prevVal.length - 1;
    if (t.startsWith("delete") || removedOne) {
      const before = v.slice(0, c);
      if (/(^|\n)•$/.test(before) && prevVal.slice(c - 1, c + 1) === "• ") { setVal(before.slice(0, -1) + v.slice(c), c - 1); v = text.value; c = text.selectionStart; }
    }
    // Respaldo: toda línea escrita después de un renglón vacío arranca con viñeta (por ejemplo, al pegar texto)
    const fixed = v.replace(/(\n\n)(?!• |•$|\n)(?=[^\n])/g, "$1" + BUL);
    if (fixed !== v) {
      let nc = c, i = 0; const re = /(\n\n)(?!• |•$|\n)(?=[^\n])/g; let m;
      while ((m = re.exec(v))) { if (m.index + 2 <= c) nc += 2; i++; }
      setVal(fixed, nc); v = fixed; c = nc;
    }
    if (v.trim() === "" || v.trim() === "•") { if (v !== "") setVal("", 0); }
    else if (!v.startsWith(BUL)) {
      const strip = v.startsWith("•") ? 1 : 0;
      setVal(BUL + v.slice(strip), Math.max(0, c + 2 - strip));
    }
    prevVal = text.value;
  }
  text.addEventListener("input", e => { bullets(e); paintMirror(); onEdit(text.dataset.key); });
  // La hoja entera (renglones + texto) se desliza junta dentro de .body; el textarea crece con lo escrito.
  const bodyEl = $("body");
  function fitText() {
    const st = bodyEl.scrollTop;
    text.style.height = "0px";
    const h = Math.max(text.scrollHeight, bodyEl.clientHeight - 6);
    text.style.height = h + "px";
    if (bodyEl.scrollTop !== st) bodyEl.scrollTop = st;
  }
  text.addEventListener("scroll", () => { if (text.scrollTop) text.scrollTop = 0; });
  text.addEventListener("input", () => requestAnimationFrame(() => keepCaretVisible(text)));
  // ---- links: si el cursor cae sobre un link, aparece "Abrir link" ----
  const linkChip = $("link-chip"); let linkT = null;
  function checkLink() {
    if (document.activeElement !== text || text.selectionStart !== text.selectionEnd) { linkChip.hidden = true; return; }
    const c = text.selectionStart, re = /(https?:\/\/|www\.)[^\s]+/gi; let m, hit = null;
    while ((m = re.exec(text.value))) { if (c >= m.index && c <= m.index + m[0].length) { hit = m[0].replace(/[.,;:!?)\]]+$/, ""); break; } }
    if (!hit) { linkChip.hidden = true; return; }
    const url = /^www\./i.test(hit) ? "https://" + hit : hit;
    let host = url; try { host = new URL(url).hostname.replace(/^www\./, ""); } catch (e) { linkChip.hidden = true; return; }
    linkChip.href = url; $("link-host").textContent = host; linkChip.hidden = false;
    clearTimeout(linkT); linkT = setTimeout(() => { linkChip.hidden = true; }, 7000);
  }
  document.addEventListener("selectionchange", checkLink);
  text.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== text) linkChip.hidden = true; }, 300));
  window.addEventListener("resize", paintMirror);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paintMirror);
  titleEl.addEventListener("input", () => { titleEl.value = titleEl.value.replace(/\n/g, " "); fitTitle(); onEdit(titleEl.dataset.key); });
  titleEl.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); text.focus(); } });

  function flushSave() { if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; queueSave(text.dataset.key); } }

  async function queueSave(k) {
    saveTimer = null;
    if (!colRef) { setStatus(db === false ? "Guardado en este celular" : "Guardado"); return; }
    if (saving) { pendingSave = k; return; }
    saving = true;
    try {
      await colRef.doc(k).set({ date: k, text: pages[k].text || "", title: pages[k].title || "", mood: pages[k].mood || "", updatedAt: pages[k].updatedAt });
      setStatus("Guardado ✓");
    } catch (e) {
      setStatus("No se pudo guardar en la nube. Queda en este celular.", true);
    } finally {
      saving = false;
      if (pendingSave) { const p = pendingSave; pendingSave = null; queueSave(p); }
    }
  }
  window.addEventListener("pagehide", flushSave);
  document.addEventListener("visibilitychange", () => { if (document.hidden) flushSave(); });

  // ---- navegación ----
  $("btn-prev").onclick = () => go(-1);
  $("btn-next").onclick = () => go(1);
  $("btn-today").onclick = () => jump(todayKey());
  $("btn-index").onclick = openIndex;
  $("date").onclick = openIndex;
  $("btn-close").onclick = () => { $("index").hidden = true; };
  $("index").addEventListener("click", e => { if (e.target.id === "index") $("index").hidden = true; });

  // ---- pasar la hoja con el dedo: la hoja acompaña el dedo y se da vuelta ----
  const stage = $("stage"), under = $("under");
  let drag = null;
  const canGo = dir => { const ks = keys(), j = ks.indexOf(current) + dir; return j >= 0 && j < ks.length; };
  function setDrag(dx) {
    const W = stage.clientWidth;
    if (drag.dir > 0) {
      const ang = Math.max(-178, Math.min(0, dx / W * 150));
      sheet.style.transform = "rotateY(" + ang + "deg)";
      sheet.style.setProperty("--shade", Math.min(.45, -ang / 220));
      drag.ang = ang;
    } else {
      const x = Math.max(0, dx) * .55;
      sheet.style.transform = "translateX(" + x + "px) rotate(" + (x / W * 4) + "deg)";
      drag.x = x;
    }
  }
  function endDrag(commit) {
    const d = drag; drag = null;
    sheet.style.transition = "transform .28s cubic-bezier(.3,.2,.3,1)";
    const clear = () => { sheet.style.transition = ""; sheet.style.transform = ""; sheet.style.removeProperty("--shade"); };
    if (!commit) {
      sheet.style.transform = "";
      sheet.style.setProperty("--shade", 0);
      setTimeout(() => { clear(); under.hidden = true; }, 290);
      return;
    }
    if (d.dir > 0) {
      paperSound();
      sheet.style.transform = "rotateY(-100deg)";
      setTimeout(() => {
        flushSave();
        const ks = keys(); current = ks[ks.indexOf(current) + 1];
        clear(); render();
        sheet.classList.add("in-next");
        sheet.addEventListener("animationend", function d2() { sheet.removeEventListener("animationend", d2); sheet.classList.remove("in-next"); under.hidden = true; });
      }, 280);
    } else {
      clear(); under.hidden = true; go(-1);
    }
  }
  stage.addEventListener("touchstart", e => {
    if (e.touches.length !== 1 || sheet.className.match(/(out|in)-/)) return;
    const t = e.touches[0];
    drag = { x0: t.clientX, y0: t.clientY, t0: Date.now(), mode: null, dir: 0, lastX: t.clientX, lastT: Date.now(), v: 0 };
  }, { passive: true });
  stage.addEventListener("touchmove", e => {
    if (!drag) return;
    const t = e.touches[0], dx = t.clientX - drag.x0, dy = t.clientY - drag.y0;
    if (!drag.mode) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.3) {
        drag.dir = dx < 0 ? 1 : -1;
        if (!canGo(drag.dir)) { drag.mode = "edge"; }
        else { drag.mode = "turn"; text.blur(); titleEl.blur(); $("mood-pop").hidden = true; under.hidden = false; sheet.style.transition = "none"; }
      } else { drag = null; return; }
    }
    const now = Date.now(); drag.v = (t.clientX - drag.lastX) / Math.max(1, now - drag.lastT); drag.lastX = t.clientX; drag.lastT = now;
    if (drag.mode === "edge") { sheet.style.transition = "none"; sheet.style.transform = "translateX(" + dx * .12 + "px)"; return; }
    setDrag(dx);
  }, { passive: true }); // touch-action: pan-y ya evita el desplazamiento horizontal; pasivo = scroll vertical fluido
  const finish = () => {
    if (!drag) return;
    if (drag.mode === "edge") { drag = null; sheet.style.transition = "transform .25s"; sheet.style.transform = ""; setTimeout(() => { sheet.style.transition = ""; }, 260); return; }
    if (drag.mode !== "turn") { drag = null; return; }
    const W = stage.clientWidth, dx = drag.lastX - drag.x0;
    const commit = drag.dir > 0 ? (dx < -W * .3 || drag.v < -.45) : (dx > W * .3 || drag.v > .45);
    endDrag(commit);
  };
  stage.addEventListener("touchend", finish);
  stage.addEventListener("touchcancel", () => { if (drag && drag.mode === "turn") endDrag(false); else drag = null; });

  let calY, calM;

  function renderCal() {
    $("cal-title").textContent = meses[calM] + " " + calY;
    const g = $("cal-grid"); g.textContent = "";
    ["LU","MA","MI","JU","VI","SÁ","DO"].forEach(w => { const s = document.createElement("div"); s.className = "wd"; s.textContent = w; g.appendChild(s); });
    const first = new Date(calY, calM, 1), offset = (first.getDay() + 6) % 7, days = new Date(calY, calM + 1, 0).getDate();
    for (let i = 0; i < offset; i++) g.appendChild(document.createElement("span"));
    const tk = todayKey();
    for (let d = 1; d <= days; d++) {
      const k = calY + "-" + pad(calM + 1) + "-" + pad(d), b = document.createElement("button");
      b.type = "button"; b.textContent = d;
      if (hasText(k)) b.classList.add("has");
      const mo = pages[k] && pages[k].mood;
      if (mo) { b.classList.add("mood"); const sp = document.createElement("span"); sp.className = "mo"; sp.textContent = mo; b.appendChild(sp); }
      if (k === tk) b.classList.add("today");
      if (k === current) b.classList.add("sel");
      if (k > tk) { b.classList.add("future"); b.disabled = true; }
      b.setAttribute("aria-label", label(k) + (hasText(k) ? ", con texto" : ""));
      b.onclick = () => { $("index").hidden = true; jump(k); };
      g.appendChild(b);
    }
    const now = new Date();
    $("cal-next").disabled = calY > now.getFullYear() || (calY === now.getFullYear() && calM >= now.getMonth());
    renderMonthSum();
  }
  $("cal-prev").onclick = () => { calM--; if (calM < 0) { calM = 11; calY--; } renderCal(); };
  $("cal-next").onclick = () => { calM++; if (calM > 11) { calM = 0; calY++; } renderCal(); };

  function openIndex() {
    flushSave();
    const cd = fromKey(current); calY = cd.getFullYear(); calM = cd.getMonth(); renderCal();
    $("cal-streak").textContent = streakText(streakCount());
    const ul = $("index-list"); ul.textContent = "";
    const ks = keys().slice().reverse().filter(k => hasText(k) || k === todayKey()).slice(0, 30);
    if (!ks.length) { const li = document.createElement("li"); li.className = "empty"; li.textContent = "Todavía no escribiste nada."; ul.appendChild(li); }
    ks.forEach(k => {
      const li = document.createElement("li"), b = document.createElement("button"), d = document.createElement("span"), p = document.createElement("span");
      b.type = "button"; d.className = "d"; p.className = "p";
      d.textContent = label(k) + (k === todayKey() ? " (hoy)" : "");
      const first = ((pages[k] && pages[k].title) || "").trim() || ((pages[k] && pages[k].text) || "").trim().split("\n")[0];
      p.textContent = first || "(en blanco)";
      b.append(d, p); b.onclick = () => { $("index").hidden = true; jump(k); };
      li.appendChild(b); ul.appendChild(li);
    });
    $("index").hidden = false;
  }

  // al cambiar de día con la app abierta
  let lastToday = todayKey();
  // Cuando cambia el día (pasó la medianoche, o volvés a abrir la app a la mañana), la hoja pasa sola a la de hoy.
  function checkDay() {
    const t = todayKey();
    if (t === lastToday) return;
    lastToday = t;
    flushSave();
    $("index").hidden = true;
    if (current < t) {
      const ks = keys();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && ks.indexOf(t) === ks.indexOf(current) + 1 && !document.hidden) go(1);
      else jump(t);
    } else render();
  }
  setInterval(checkDay, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDay(); });
  window.addEventListener("focus", checkDay);
  window.addEventListener("pageshow", checkDay);

  // ---- ánimo ----
  const pop = $("mood-pop");
  MOODS.forEach(([e, n]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = e; b.title = n; b.setAttribute("aria-label", n); b.dataset.m = e; pop.appendChild(b); });
  $("mood-btn").onclick = e => {
    e.stopPropagation();
    const cur = (pages[current] && pages[current].mood) || "";
    pop.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === cur)));
    const mbEl = $("mood-btn");
    pop.style.top = (mbEl.offsetTop + mbEl.offsetHeight + 6) + "px";
    pop.hidden = !pop.hidden;
  };
  pop.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const k = current, prev = pages[k] || {};
    const m = prev.mood === b.dataset.m ? "" : b.dataset.m;
    pages[k] = { ...prev, text: text.dataset.key === k ? text.value : (prev.text || ""), title: titleEl.dataset.key === k ? titleEl.value : (prev.title || ""), mood: m, updatedAt: Date.now() };
    lsWrite(); pop.hidden = true; render(); clearTimeout(saveTimer); saveTimer = null; queueSave(k);
  };
  document.addEventListener("click", e => { if (!pop.hidden && !pop.contains(e.target) && e.target.id !== "mood-btn") pop.hidden = true; });

  // ---- buscar ----
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function openSearch() { flushSave(); $("search").hidden = false; $("search-input").value = ""; runSearch(); setTimeout(() => $("search-input").focus(), 50); }
  function runSearch() {
    const q = $("search-input").value.trim(), ul = $("search-results"); ul.textContent = "";
    if (q.length < 2) { const li = document.createElement("li"); li.className = "empty"; li.textContent = "Escribí al menos 2 letras para buscar en todas tus páginas."; ul.appendChild(li); return; }
    const nq = norm(q);
    const hits = Object.keys(pages).filter(isDay).sort().reverse().filter(k => norm((pages[k].title || "") + "\n" + (pages[k].text || "")).includes(nq));
    if (!hits.length) { const li = document.createElement("li"); li.className = "empty"; li.textContent = "No encontré \"" + q + "\" en ninguna página."; ul.appendChild(li); return; }
    hits.slice(0, 100).forEach(k => {
      const full = ((pages[k].title || "") + " — " + (pages[k].text || "")).replace(/\s+/g, " ");
      const nf = norm(full), at = nf.indexOf(nq);
      const from = Math.max(0, at - 40), to = Math.min(full.length, at + nq.length + 60);
      const li = document.createElement("li"), b = document.createElement("button"), d = document.createElement("span"), p = document.createElement("span"), mk = document.createElement("mark");
      b.type = "button"; d.className = "d"; p.className = "p";
      d.textContent = label(k) + (pages[k].mood ? " " + pages[k].mood : "");
      mk.textContent = full.slice(at, at + nq.length);
      p.append((from > 0 ? "…" : "") + full.slice(from, at), mk, full.slice(at + nq.length, to) + (to < full.length ? "…" : ""));
      b.append(d, p); b.onclick = () => { $("search").hidden = true; jump(k); };
      li.appendChild(b); ul.appendChild(li);
    });
  }
  $("btn-search").onclick = openSearch;
  $("search-input").addEventListener("input", runSearch);
  $("search-close").onclick = () => { $("search").hidden = true; };
  $("search").addEventListener("click", e => { if (e.target.id === "search") $("search").hidden = true; });

  // ---- sonido de papel ----
  const SOUND_KEY = "micuaderno.sound";
  let soundOn = true; try { soundOn = localStorage.getItem(SOUND_KEY) !== "off"; } catch (e) {}
  let actx = null;
  function paperSound() {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const dur = .32, n = Math.floor(actx.sampleRate * dur), buf = actx.createBuffer(1, n, actx.sampleRate), ch = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { const t = i / n; const crackle = Math.random() < .02 ? (Math.random() * 2 - 1) * 2 : 0; last = last * .6 + (Math.random() * 2 - 1) * .4; ch[i] = (last + crackle) * Math.sin(Math.PI * t) * (1 - t * .5); }
      const src = actx.createBufferSource(); src.buffer = buf;
      const bp = actx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2400; bp.Q.value = .7;
      const hp = actx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 700;
      const g = actx.createGain(); g.gain.value = .22;
      src.connect(bp).connect(hp).connect(g).connect(actx.destination); src.start();
    } catch (e) {}
  }

  // ---- teclado de micuaderno ----
  // Por pedido de Gino, el teclado del celular es el normal; el propio queda como opción en ⋯.
  const KB_KEY = "micuaderno.keyboard2";
  let kbOn = false; try { kbOn = localStorage.getItem(KB_KEY) === "on"; } catch (e) {}
  const kb = $("kb"), kbRows = $("kb-rows");
  let kbTarget = null, kbLayer = "abc", kbShift = false, kbCaps = false, kbAccent = false, kbHiddenAt = 0;
  const LAYERS = {
    abc: [["q","w","e","r","t","y","u","i","o","p"], ["a","s","d","f","g","h","j","k","l","ñ"], ["⇧","z","x","c","v","b","n","m","⌫"], ["123",",","´","espacio",".","↵"]],
    num: [["1","2","3","4","5","6","7","8","9","0"], ["-","/",":",";","(",")","$","@","\"","'"], ["¿","?","¡","!","%","ü","+","⌫"], ["abc",",","´","espacio",".","↵"]]
  };
  const ACC = { a: "á", e: "é", i: "í", o: "ó", u: "ú", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú" };
  const layerEls = {};
  // Se arma una sola vez: al tipear solo cambian clases, nunca se rehace el teclado.
  Object.keys(LAYERS).forEach(name => {
    const L = document.createElement("div"); L.className = "kb-layer"; L.dataset.layer = name; L.hidden = name !== "abc";
    LAYERS[name].forEach(row => {
      const r = document.createElement("div"); r.className = "kb-row";
      row.forEach(k => {
        const b = document.createElement("div"); b.className = "kb-key"; b.dataset.k = k; b.setAttribute("role", "button");
        if (k === "⇧") { b.classList.add("fn", "wide", "shift-key"); b.setAttribute("aria-label", "Mayúscula"); }
        else if (k === "⌫") { b.classList.add("fn", "wide"); b.setAttribute("aria-label", "Borrar"); }
        else if (k === "123" || k === "abc") b.classList.add("fn", "wide");
        else if (k === "↵") { b.classList.add("fn", "wide"); b.setAttribute("aria-label", "Nueva línea"); }
        else if (k === "espacio") b.classList.add("space");
        else if (k === "´") b.classList.add("acc-key");
        else if (/^[a-zñ]$/.test(k)) b.classList.add("ch");
        b.textContent = k;
        r.appendChild(b);
      });
      L.appendChild(r);
    });
    kbRows.appendChild(L); layerEls[name] = L;
  });
  function applyKbMode() {
    [text, titleEl].forEach(el => { if (kbOn) el.setAttribute("inputmode", "none"); else el.removeAttribute("inputmode"); });
  }
  function syncKb() {
    kb.classList.toggle("shift", kbShift || kbCaps); kb.classList.toggle("caps", kbCaps); kb.classList.toggle("acc", kbAccent);
    Object.keys(layerEls).forEach(n => { layerEls[n].hidden = n !== kbLayer; });
  }
  function atSentenceStart() {
    if (!kbTarget) return false;
    const before = kbTarget.value.slice(0, kbTarget.selectionStart).replace(/(^|\n)• ?$/, "$1");
    return before.trim() === "" || /[.!?¡¿\n]\s+$/.test(before) || /\n$/.test(before);
  }
  function autoShift() { if (kbCaps) return; const s = kbLayer === "abc" && atSentenceStart(); if (s !== kbShift) { kbShift = s; syncKb(); } }
  function fire(el, type, data) { el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: type, data: data == null ? null : data })); }
  function insert(str) {
    const el = kbTarget; if (!el) return;
    if (el === titleEl) str = str.replace(/\n/g, " ");
    const max = el.maxLength > 0 ? el.maxLength : Infinity;
    if (el.value.length - (el.selectionEnd - el.selectionStart) + str.length > max) return;
    el.setRangeText(str, el.selectionStart, el.selectionEnd, "end");
    fire(el, str === "\n" ? "insertLineBreak" : "insertText", str === "\n" ? null : str);
    keepCaretVisible(el);
  }
  function backspace(word) {
    const el = kbTarget; if (!el) return false;
    let s = el.selectionStart, e = el.selectionEnd;
    if (s === e) {
      if (s === 0) return false;
      const prev = el.value.slice(0, s);
      if (word) { const m = prev.match(/(\s*\S+\s*|\s+)$/); s -= m ? m[0].length : 1; }
      else s -= Array.from(prev).pop().length;
    }
    el.setRangeText("", s, e, "end");
    fire(el, "deleteContentBackward");
    keepCaretVisible(el);
    return true;
  }
  function keepCaretVisible(el) {
    if (el !== text) return;
    const m = mirror.querySelector(".cm"); if (!m) return;
    const top = m.offsetTop, line = parseFloat(getComputedStyle(text).lineHeight) || 36;
    const view = bodyEl.clientHeight, cur = bodyEl.scrollTop;
    if (top + line * 1.4 > cur + view) bodyEl.scrollTop = top + line * 1.4 - view;
    else if (top < cur) bodyEl.scrollTop = Math.max(0, top - 6);
  }
  let lastSpaceAt = 0, lastShiftAt = 0;
  function kbPress(k) {
    if (k === "⇧") {
      const now = Date.now();
      if (kbCaps) { kbCaps = false; kbShift = false; }
      else if (kbShift && now - lastShiftAt < 350) kbCaps = true;
      else kbShift = !kbShift;
      lastShiftAt = now; syncKb(); return;
    }
    if (k === "123") { kbLayer = "num"; syncKb(); return; }
    if (k === "abc") { kbLayer = "abc"; syncKb(); autoShift(); return; }
    if (k === "⌫") { kbAccent = false; syncKb(); backspace(); autoShift(); return; }
    if (k === "´") { if (kbAccent) { kbAccent = false; insert("´"); } else kbAccent = true; syncKb(); return; }
    let ch = k === "espacio" ? " " : k === "↵" ? "\n" : k;
    if (ch === " ") {
      const el = kbTarget, c = el.selectionStart, v = el.value, now = Date.now();
      // doble espacio = punto, como en el teclado del celular
      if (el.selectionEnd === c && now - lastSpaceAt < 700 && v[c - 1] === " " && /[\wáéíóúñü]/i.test(v[c - 2] || "")) {
        el.setRangeText(". ", c - 1, c, "end"); fire(el, "insertText", ". "); keepCaretVisible(el);
        lastSpaceAt = 0; kbAccent = false; if (kbLayer === "num") kbLayer = "abc"; syncKb(); autoShift(); return;
      }
      lastSpaceAt = now;
    } else lastSpaceAt = 0;
    if ((kbShift || kbCaps) && kbLayer === "abc" && ch.length === 1) ch = ch.toUpperCase();
    if (kbAccent) { ch = ACC[ch] || ("´" + ch); kbAccent = false; }
    if (ch === "\n" && kbTarget === titleEl) { text.focus(); return; }
    insert(ch);
    if (kbLayer === "num" && (ch === " " || ch === "\n")) kbLayer = "abc";
    if (!kbCaps) kbShift = false;
    syncKb(); autoShift();
  }

  // ---- toques: touchstart con preventDefault = respuesta inmediata, sin perder el foco ni "clicks fantasma" ----
  let keyRects = [];
  function measureKeys() {
    keyRects = Array.from(layerEls[kbLayer].querySelectorAll(".kb-key")).map(b => ({ b, r: b.getBoundingClientRect() }));
  }
  function keyAt(x, y) {
    const hit = document.elementFromPoint(x, y);
    const k = hit && hit.closest && hit.closest(".kb-key");
    if (k && !k.closest(".kb-layer").hidden) return k;
    // tocó el espacio entre teclas: la más cercana
    measureKeys();
    let best = null, bd = Infinity;
    keyRects.forEach(({ b, r }) => {
      const dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = b; }
    });
    return bd < 30 * 30 ? best : null;
  }
  const active = new Map(); // id de dedo -> estado
  function popFor(b) {
    const k = b.dataset.k;
    if (!(k.length === 1 && !"⇧⌫´↵".includes(k))) return null;
    const p = document.createElement("span"); p.className = "pop";
    p.textContent = (kb.classList.contains("shift") && b.classList.contains("ch")) ? k.toUpperCase() : k;
    b.appendChild(p); return p;
  }
  function startKey(id, x, y) {
    const b = keyAt(x, y); if (!b) return;
    const k = b.dataset.k;
    b.classList.add("down");
    const st = { b, k, x, y, pop: popFor(b), t: null, moved: false, n: 0 };
    active.set(id, st);
    try { navigator.vibrate && navigator.vibrate(5); } catch (er) {}
    kbPress(k);
    if (k === "⌫") {
      st.t = setTimeout(function rep() {
        st.n++;
        const ok = backspace(st.n > 14);
        if (!ok) return;
        st.t = setTimeout(rep, st.n > 14 ? 150 : 65);
      }, 400);
    }
  }
  function moveKey(id, x) {
    const st = active.get(id); if (!st || st.k !== "espacio" || !kbTarget) return;
    // deslizar sobre la barra espaciadora mueve el cursor
    if (!st.moved && Math.abs(x - st.x) > 12) {
      st.moved = true; st.b.classList.add("cursor");
      const el = kbTarget, c = el.selectionStart;
      if (el.value[c - 1] === " ") { el.setRangeText("", c - 1, c, "end"); fire(el, "deleteContentBackward"); }
      lastSpaceAt = 0; st.x = x;
    }
    if (st.moved) {
      const steps = Math.trunc((x - st.x) / 11);
      if (steps) {
        const el = kbTarget, c = Math.max(0, Math.min(el.value.length, el.selectionStart + steps));
        el.setSelectionRange(c, c); st.x += steps * 11;
        paintMirror(); keepCaretVisible(el);
      }
    }
  }
  function endKey(id) {
    const st = active.get(id); if (!st) return;
    clearTimeout(st.t); st.b.classList.remove("down", "cursor"); if (st.pop) st.pop.remove();
    active.delete(id);
    if (st.moved) autoShift();
  }
  kb.addEventListener("touchstart", e => {
    if (e.target.closest("#kb-done")) return;
    e.preventDefault();
    for (const t of e.changedTouches) startKey(t.identifier, t.clientX, t.clientY);
  }, { passive: false });
  kb.addEventListener("touchmove", e => { e.preventDefault(); for (const t of e.changedTouches) moveKey(t.identifier, t.clientX); }, { passive: false });
  kb.addEventListener("touchend", e => { e.preventDefault(); for (const t of e.changedTouches) endKey(t.identifier); }, { passive: false });
  kb.addEventListener("touchcancel", e => { for (const t of e.changedTouches) endKey(t.identifier); });
  // mouse (computadora)
  let mouseDown = false;
  kb.addEventListener("mousedown", e => {
    e.preventDefault();
    if (e.target.closest("#kb-done")) return;
    mouseDown = true; startKey("m", e.clientX, e.clientY);
  });
  window.addEventListener("mousemove", e => { if (mouseDown) moveKey("m", e.clientX); });
  window.addEventListener("mouseup", () => { if (mouseDown) { mouseDown = false; endKey("m"); } });

  // "Listo": cierra el teclado y no deja que se vuelva a abrir solo
  function closeKb(e) {
    if (e) e.preventDefault();
    hideKb(); kbHiddenAt = Date.now();
    const el = document.activeElement; if (el === text || el === titleEl) el.blur();
  }
  const done = $("kb-done");
  done.addEventListener("touchend", closeKb, { passive: false });
  done.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
  done.addEventListener("click", closeKb);

  function showKb(el) {
    if (!kbOn) return;
    kbTarget = el;
    const wasHidden = kb.hidden;
    if (wasHidden) { kbLayer = "abc"; kbAccent = false; kbCaps = false; }
    kbShift = false; syncKb(); autoShift();
    if (wasHidden) {
      kb.hidden = false; document.body.classList.add("kb-open");
      requestAnimationFrame(() => { fitTitle(); paintMirror(); keepCaretVisible(el); });
    }
  }
  function hideKb() {
    active.forEach((st, id) => endKey(id));
    kb.hidden = true; document.body.classList.remove("kb-open");
  }
  [text, titleEl].forEach(el => {
    el.addEventListener("focus", () => { if (!kbOn) return; if (Date.now() - kbHiddenAt < 500) { el.blur(); return; } showKb(el); });
    el.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== text && document.activeElement !== titleEl) hideKb(); }, 80));
    el.addEventListener("click", () => { if (!kbOn || Date.now() - kbHiddenAt < 500) return; if (kb.hidden) showKb(el); else { kbTarget = el; autoShift(); } });
  });
  // al mover el cursor tocando el texto, se actualiza la mayúscula automática
  document.addEventListener("selectionchange", () => {
    if (kb.hidden || active.size) return;
    const a = document.activeElement;
    if (a === text || a === titleEl) { kbTarget = a; autoShift(); if (a === text) paintMirror(); }
  });
  applyKbMode();

  // ---- menú Más ----
  function showMore(part) { ["main", "lock", "remind", "install", "about", "cover"].forEach(p => { $("more-" + p).hidden = p !== part; }); }
  function renderMore() {
    $("m-sound-state").textContent = soundOn ? "Prendido" : "Apagado";
    $("m-kb-state").textContent = kbOn ? "Prendido" : "Apagado";
    $("m-lock-state").textContent = settings.pinHash ? "Prendido" : "Apagado";
    let lb = ""; try { lb = localStorage.getItem("micuaderno.lastBackup") || ""; } catch (e) {}
    $("m-backup-sub").textContent = lb ? "Última copia: " + label(lb) + "." : "Un archivo con todo, para no perder nada si cambiás de celular.";
  }
  $("btn-more").onclick = () => { flushSave(); $("m-note").textContent = ""; renderMore(); showMore("main"); $("more").hidden = false; };
  $("more").addEventListener("click", e => { if (e.target.id === "more") $("more").hidden = true; if (e.target.closest("[data-back]")) showMore("main"); });
  $("m-kb").onclick = () => { kbOn = !kbOn; try { localStorage.setItem(KB_KEY, kbOn ? "on" : "off"); } catch (e) {} applyKbMode(); hideKb(); renderMore(); };
  // sin zoom con pellizco (iPhone ignora user-scalable)
  ["gesturestart", "gesturechange"].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  $("m-sound").onclick = () => { soundOn = !soundOn; try { localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off"); } catch (e) {} renderMore(); if (soundOn) paperSound(); };
  $("m-install").onclick = () => { $("install-now").hidden = !deferredInstall; showMore("install"); };
  $("m-about").onclick = () => showMore("about");
  $("install-now").onclick = async () => { if (!deferredInstall) return; deferredInstall.prompt(); try { await deferredInstall.userChoice; } catch (e) {} deferredInstall = null; $("install-now").hidden = true; };
  $("m-remind").onclick = () => { updateGcal(); showMore("remind"); };
  $("remind-time").addEventListener("input", updateGcal);
  function updateGcal() {
    const [h, m] = ($("remind-time").value || "08:00").split(":").map(Number);
    const d = new Date(); d.setDate(d.getDate() + 1);
    const ymd = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    const end = new Date(2000, 0, 1, h, m + 10);
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || "America/Argentina/Buenos_Aires";
    const u = new URL("https://calendar.google.com/calendar/render");
    u.searchParams.set("action", "TEMPLATE");
    u.searchParams.set("text", "Escribir en micuaderno");
    u.searchParams.set("details", "Tu hoja de hoy te espera: " + APP_URL);
    u.searchParams.set("dates", ymd + "T" + pad(h) + pad(m) + "00/" + ymd + "T" + pad(end.getHours()) + pad(end.getMinutes()) + "00");
    u.searchParams.set("ctz", tz);
    u.searchParams.set("recur", "RRULE:FREQ=DAILY");
    $("remind-gcal").href = u.toString();
  }

  $("remind-ics").onclick = () => {
    const [h, m] = ($("remind-time").value || "08:00").split(":").map(Number);
    const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(h, m, 0, 0);
    const e = new Date(d.getTime() + 10 * 60000);
    const f = x => x.getFullYear() + pad(x.getMonth() + 1) + pad(x.getDate()) + "T" + pad(x.getHours()) + pad(x.getMinutes()) + "00";
    const now = new Date(), stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//micuaderno//ES","CALSCALE:GREGORIAN","BEGIN:VEVENT",
      "UID:micuaderno-recordatorio@" + location.hostname, "DTSTAMP:" + stamp, "DTSTART:" + f(d), "DTEND:" + f(e), "RRULE:FREQ=DAILY",
      "SUMMARY:Escribir en micuaderno", "DESCRIPTION:Tu hoja de hoy te espera: " + APP_URL, "URL:" + APP_URL,
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Escribir en micuaderno","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    shareOrSave(new Blob([ics], { type: "text/calendar" }), "recordatorio-micuaderno.ics", "text/calendar");
  };

  // ---- copia de seguridad ----
  $("m-backup").onclick = async () => {
    flushSave();
    const data = { app: "micuaderno", version: 2, exportedAt: new Date().toISOString(), pages: Object.fromEntries(Object.keys(pages).filter(isDay).map(k => [k, pages[k]])), photos: {} };
    for (const k of Object.keys(data.pages)) for (const p of (data.pages[k].photos || [])) { const u = await phUrl(p.id); if (u) data.photos[p.id] = u; }
    const n = Object.keys(data.pages).filter(hasText).length;
    if (!n) { $("m-note").textContent = "Todavía no hay páginas para guardar."; return; }
    const res = await shareOrSave(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }), "micuaderno-copia-" + todayKey() + ".json", "application/json");
    if (res !== "cancel") { try { localStorage.setItem("micuaderno.lastBackup", todayKey()); } catch (e) {} $("m-note").textContent = "Copia guardada (" + n + (n === 1 ? " página" : " páginas") + "). Si cambiás de celular, usá Restaurar copia."; renderMore(); }
  };
  $("m-restore").onclick = () => $("restore-file").click();
  $("restore-file").addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0]; e.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.app !== "micuaderno" || typeof data.pages !== "object") throw 0;
      let added = 0;
      Object.keys(data.pages).filter(isDay).forEach(k => {
        const v = data.pages[k]; if (!v || typeof v.text !== "string") return;
        const mine = pages[k];
        const clean = { text: v.text, title: typeof v.title === "string" ? v.title : "", mood: typeof v.mood === "string" ? v.mood : "", updatedAt: +v.updatedAt || 0 };
        const phs = Array.isArray(v.photos) ? v.photos.filter(p => p && typeof p.id === "string" && data.photos && typeof data.photos[p.id] === "string" && data.photos[p.id].startsWith("data:image/")).slice(0, MAX_PHOTOS) : [];
        if (phs.length) { clean.photos = phs.map(p => ({ id: p.id, r: +p.r || 0 })); phs.forEach(p => { phCache.set(p.id, data.photos[p.id]); phPut(p.id, data.photos[p.id]).catch(() => {}); }); }
        if (!mine || !hasText(k)) { pages[k] = clean; added++; }
        else if ((clean.updatedAt || 0) > (mine.updatedAt || 0)) { pages[k] = clean; added++; }
      });
      lsWrite(); render();
      $("m-note").textContent = added ? "Listo: recuperé " + added + (added === 1 ? " página." : " páginas.") : "Esa copia no tenía páginas nuevas para este celular.";
    } catch (err) { $("m-note").textContent = "Ese archivo no parece una copia de micuaderno."; }
  });

  // ---- PDF ----
  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = filename; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  async function shareOrSave(blob, filename, type) {
    try {
      const file = new File([blob], filename, { type });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|iPod/.test(navigator.userAgent)) { await navigator.share({ files: [file], title: filename }); return "shared"; }
    } catch (e) { if (e && e.name === "AbortError") return "cancel"; }
    saveBlob(blob, filename); return "saved";
  }
  function loadScript(src) { return new Promise((ok, bad) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); }
  const latin1 = s => (s || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/…/g, "...").replace(/•/g, "\xB7").replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, "");
  $("m-pdf").onclick = async () => {
    const note = $("m-note");
    const ks = Object.keys(pages).filter(k => isDay(k) && hasText(k)).sort();
    if (!ks.length) { note.textContent = "Todavía no hay páginas escritas para descargar."; return; }
    note.textContent = "Armando el PDF…";
    for (const k of ks) for (const p of (pages[k].photos || [])) await phUrl(p.id);
    try {
      if (!window.jspdf) await loadScript("vendor/jspdf.umd.min.js");
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      const W = 210, M = 20, maxW = W - 2 * M;
      doc.setFont("helvetica", "bold"); doc.setFontSize(26); doc.text("micuaderno", M, 40);
      doc.setFont("helvetica", "normal"); doc.setFontSize(12); doc.setTextColor(100);
      doc.text(ks.length + (ks.length === 1 ? " página" : " páginas") + ", del " + label(ks[0]) + " al " + label(ks[ks.length - 1]) + ".", M, 50, { maxWidth: maxW });
      doc.text("Copia descargada el " + label(todayKey()) + ".", M, 58);
      ks.forEach(k => {
        const pg = pages[k];
        doc.addPage(); doc.setTextColor(20); let y = 24;
        doc.setFont("helvetica", "bold"); doc.setFontSize(15);
        const fd = fromKey(k);
        doc.text(latin1(label(k)) + (fd.getFullYear() === new Date().getFullYear() ? " de " + fd.getFullYear() : ""), M, y); y += 7;
        doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(110);
        const meta = [pg.mood ? "Ánimo: " + moodName(pg.mood) : "", fraseDe(k)].filter(Boolean).join("   ·   ");
        doc.text(latin1(meta), M, y, { maxWidth: maxW }); y += 9;
        if ((pg.title || "").trim()) { doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(20); const tl = doc.splitTextToSize(latin1(pg.title), maxW); doc.text(tl, M, y); y += tl.length * 6 + 3; }
        doc.setFont("helvetica", "normal"); doc.setFontSize(12); doc.setTextColor(20);
        const lines = doc.splitTextToSize(latin1(pg.text || ""), maxW);
        lines.forEach(line => { if (y > 280) { doc.addPage(); y = 24; } doc.text(line, M, y); y += 6.2; });
        let x = M; const ph = 45;
        for (const p of (pg.photos || [])) {
          const u = phCache.get(p.id); if (!u) continue;
          let w = ph; try { const pr = doc.getImageProperties(u); w = Math.min(maxW, ph * pr.width / pr.height); } catch (e) {}
          if (x + w > W - M) { x = M; y += ph + 6; }
          if (y + ph > 285) { doc.addPage(); y = 24; x = M; }
          try { doc.addImage(u, "JPEG", x, y + 2, w, ph); } catch (e) {}
          x += w + 6;
        }
        if ((pg.photos || []).length) y += ph + 8;
      });
      const blob = doc.output("blob");
      const res = await shareOrSave(blob, "micuaderno-" + todayKey() + ".pdf", "application/pdf");
      note.textContent = res === "cancel" ? "Cancelaste la descarga." : "Listo, tu PDF está en Descargas (o donde lo hayas guardado).";
    } catch (e) {
      note.textContent = "No se pudo armar el PDF. Revisá tu conexión y probá de nuevo.";
    }
  };

  // ---- candado ----
  const SET_KEY = "micuaderno.settings.v1";
  let settings = {}; try { settings = JSON.parse(localStorage.getItem(SET_KEY) || "{}") || {}; } catch (e) {}
  let unlocked = false, lockMode = "unlock", entry = "", firstPin = "", hiddenAt = 0;
  async function hashPin(pin, salt) {
    const data = new TextEncoder().encode(salt + ":" + pin);
    const h = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  function saveSettings() {
    try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) {}
    if (settingsRef) settingsRef.set({ pinHash: settings.pinHash || "", pinSalt: settings.pinSalt || "", updatedAt: Date.now() }).catch(() => {});
  }
  function applySettings(v) {
    if (!v) return;
    if ((v.updatedAt || 0) <= (settings.updatedAt || 0)) return;
    settings = { pinHash: v.pinHash || "", pinSalt: v.pinSalt || "", updatedAt: v.updatedAt || 0 };
    try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) {}
    if (settings.pinHash && !unlocked) showLock("unlock");
  }
  const keypad = $("keypad");
  ["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(k => {
    const b = document.createElement("button"); b.type = "button";
    if (!k) { b.className = "ghost"; b.disabled = true; b.style.visibility = "hidden"; }
    b.textContent = k; if (k === "⌫") { b.className = "ghost"; b.setAttribute("aria-label", "Borrar"); b.style.fontSize = "22px"; }
    b.onclick = () => press(k); keypad.appendChild(b);
  });
  document.addEventListener("keydown", e => { if ($("lock").hidden) return; if (/^\d$/.test(e.key)) press(e.key); else if (e.key === "Backspace") press("⌫"); });
  function paintDots() { $("dots").querySelectorAll("span").forEach((s, i) => s.classList.toggle("on", i < entry.length)); }
  function showLock(mode) {
    lockMode = mode; entry = ""; firstPin = ""; paintDots();
    $("lock-msg").textContent = mode === "unlock" ? "Poné tu PIN" : "Elegí un PIN de 4 números";
    $("lock-cancel").hidden = mode === "unlock";
    $("lock-forgot").hidden = mode !== "unlock"; $("forgot").hidden = true; $("keypad").hidden = false; $("dots").hidden = false;
    text.blur(); titleEl.blur();
    $("lock").hidden = false;
  }
  function shake(msg) { $("lock-msg").textContent = msg; const d = $("dots"); d.classList.remove("shake"); void d.offsetWidth; d.classList.add("shake"); entry = ""; setTimeout(paintDots, 250); }
  async function press(k) {
    if (k === "⌫") { entry = entry.slice(0, -1); paintDots(); return; }
    if (entry.length >= 4) return;
    entry += k; paintDots();
    if (entry.length < 4) return;
    const pin = entry;
    if (lockMode === "unlock") {
      if (await hashPin(pin, settings.pinSalt || "") === settings.pinHash) { unlocked = true; $("lock").hidden = true; }
      else shake("PIN incorrecto, probá de nuevo");
    } else if (!firstPin) {
      firstPin = pin; entry = ""; setTimeout(paintDots, 150); $("lock-msg").textContent = "Repetilo para confirmar";
    } else if (pin !== firstPin) {
      firstPin = ""; shake("No coinciden. Elegí un PIN de nuevo");
    } else {
      const salt = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, "0")).join("");
      settings = { pinHash: await hashPin(pin, salt), pinSalt: salt, updatedAt: Date.now() };
      saveSettings(); unlocked = true; $("lock").hidden = true;
      renderMore(); $("more").hidden = false; showMore("main"); $("m-note").textContent = "Candado prendido. Acordate tu PIN.";
    }
  }
  $("lock-cancel").onclick = () => { $("lock").hidden = true; };
  let wipeArmed = false;
  $("lock-forgot").onclick = () => { $("forgot").hidden = false; $("keypad").hidden = true; $("dots").hidden = true; $("lock-forgot").hidden = true; wipeArmed = false; $("forgot-wipe").textContent = "Borrar el cuaderno"; $("lock-msg").textContent = "¿Olvidaste el PIN?"; };
  $("forgot-back").onclick = () => showLock("unlock");
  $("forgot-wipe").onclick = () => {
    if (!wipeArmed) { wipeArmed = true; $("forgot-wipe").textContent = "Sí, borrar todo"; return; }
    pages = {}; settings = {}; try { localStorage.removeItem(LS_KEY); localStorage.removeItem(SET_KEY); } catch (e) {}
    unlocked = true; $("lock").hidden = true; current = todayKey(); render();
  };
  $("m-lock").onclick = () => { if (settings.pinHash) showMore("lock"); else { $("more").hidden = true; showLock("set"); } };
  $("lock-change").onclick = () => { $("more").hidden = true; showLock("set"); };
  $("lock-off").onclick = () => { settings = { pinHash: "", pinSalt: "", updatedAt: Date.now() }; saveSettings(); renderMore(); showMore("main"); $("m-note").textContent = "Candado apagado."; };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hiddenAt = Date.now();
    else if (settings.pinHash && hiddenAt && Date.now() - hiddenAt > 60000) { unlocked = false; showLock("unlock"); }
  });
  if (settings.pinHash) showLock("unlock");

  // ---- fotos pegadas en la hoja (se guardan en IndexedDB de este celular) ----
  const MAX_PHOTOS = 4;
  let idbP = null;
  function idb() {
    if (!idbP) idbP = new Promise((res, rej) => {
      const r = indexedDB.open("micuaderno-fotos", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("fotos");
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return idbP;
  }
  async function phOp(mode, fn) { const d = await idb(); return new Promise((res, rej) => { const tx = d.transaction("fotos", mode); const st = tx.objectStore("fotos"); const r = fn(st); tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); }); }
  const phPut = (id, v) => phOp("readwrite", st => st.put(v, id));
  const phGet = id => phOp("readonly", st => st.get(id));
  const phDel = id => phOp("readwrite", st => st.delete(id));
  const phCache = new Map();
  async function phUrl(id) { if (phCache.has(id)) return phCache.get(id); const v = await phGet(id).catch(() => null); if (v) phCache.set(id, v); return v; }
  function compress(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const max = 1100, sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc);
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", 0.74));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("img")); };
      img.src = url;
    });
  }
  function touchPage(k, patch) {
    const prev = pages[k] || {};
    pages[k] = Object.assign({}, prev, {
      text: text.dataset.key === k ? text.value : (prev.text || ""),
      title: titleEl.dataset.key === k ? titleEl.value : (prev.title || ""),
      mood: prev.mood || "", updatedAt: Date.now() }, patch);
    lsWrite(); clearTimeout(saveTimer); saveTimer = null; queueSave(k);
  }
  let photosFor = null;
  async function renderPhotos() {
    const k = current, list = (pages[k] && pages[k].photos) || [], box = $("photos");
    photosFor = k;
    if (!list.length) { box.hidden = true; box.textContent = ""; return; }
    const urls = await Promise.all(list.map(p => phUrl(p.id)));
    if (photosFor !== k) return;
    box.textContent = "";
    list.forEach((p, i) => {
      if (!urls[i]) return;
      const w = document.createElement("div"); w.className = "ph-wrap";
      const b = document.createElement("button"); b.type = "button"; b.className = "ph"; b.style.setProperty("--r", (p.r || 0) + "deg");
      b.setAttribute("aria-label", "Ver foto " + (i + 1));
      const im = document.createElement("img"); im.src = urls[i]; im.alt = "";
      const t = document.createElement("i"); t.className = "tape";
      b.append(im, t); b.onclick = () => openViewer(k, p.id, urls[i]);
      // cruz para despegar la foto si te arrepentiste (pide confirmar)
      const x = document.createElement("button"); x.type = "button"; x.className = "ph-x"; x.textContent = "✕"; x.setAttribute("aria-label", "Quitar foto " + (i + 1));
      x.onclick = ev => {
        ev.stopPropagation();
        if (!w.classList.contains("confirm")) {
          box.querySelectorAll(".ph-wrap.confirm").forEach(o => { o.classList.remove("confirm"); o.querySelector(".ph-x").textContent = "✕"; });
          w.classList.add("confirm"); x.textContent = "Quitar";
          setTimeout(() => { if (w.isConnected) { w.classList.remove("confirm"); x.textContent = "✕"; } }, 4000);
          return;
        }
        removePhoto(k, p.id);
      };
      w.append(b, x); box.appendChild(w);
    });
    box.hidden = !box.children.length;
  }
  $("photo-btn").onclick = () => {
    const n = ((pages[current] && pages[current].photos) || []).length;
    if (n >= MAX_PHOTOS) { setStatus("Esta hoja ya tiene " + MAX_PHOTOS + " fotos", true); return; }
    const pp = $("photo-pop"), pb = $("photo-btn");
    pp.style.top = (pb.offsetTop + pb.offsetHeight + 6) + "px";
    pp.hidden = !pp.hidden;
  };
  $("photo-take").onclick = () => { $("photo-pop").hidden = true; $("photo-cam").click(); };
  $("photo-pick").onclick = () => { $("photo-pop").hidden = true; $("photo-file").click(); };
  document.addEventListener("click", e => { const pp = $("photo-pop"); if (!pp.hidden && !pp.contains(e.target) && !e.target.closest("#photo-btn")) pp.hidden = true; });
  async function onPhotoFile(e) {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    const k = current;
    try {
      setStatus("Pegando la foto…");
      const data = await compress(f);
      const id = k + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await phPut(id, data); phCache.set(id, data);
      const list = ((pages[k] && pages[k].photos) || []).concat({ id, r: Math.round((Math.random() * 6 - 3) * 10) / 10 });
      touchPage(k, { photos: list });
      if (current === k) { render(); }
      setStatus("Foto pegada en la hoja");
    } catch (err) { setStatus("No pude pegar esa foto", true); }
  }
  $("photo-file").addEventListener("change", onPhotoFile);
  $("photo-cam").addEventListener("change", onPhotoFile);
  let viewing = null;
  function openViewer(k, id, url) { viewing = { k, id }; $("viewer-img").src = url; $("viewer").hidden = false; $("viewer-del").textContent = "Quitar foto"; }
  $("viewer-close").onclick = () => { $("viewer").hidden = true; viewing = null; };
  $("viewer").addEventListener("click", e => { if (e.target.id === "viewer") $("viewer-close").onclick(); });
  $("viewer-del").onclick = async () => {
    const b = $("viewer-del");
    if (b.textContent !== "Sí, quitarla") { b.textContent = "Sí, quitarla"; return; }
    if (!viewing) return;
    const { k, id } = viewing;
    $("viewer").hidden = true; viewing = null; removePhoto(k, id);
  };
  function removePhoto(k, id) {
    touchPage(k, { photos: ((pages[k] && pages[k].photos) || []).filter(p => p.id !== id) });
    phDel(id).catch(() => {}); phCache.delete(id);
    render(); setStatus("Foto quitada");
  }

  // ---- un día como hoy: hace un año / un mes / una semana ----
  function memoryFor(k) {
    if (k !== todayKey()) return null;
    const d = fromKey(k), cands = [];
    const y = new Date(d); y.setFullYear(d.getFullYear() - 1); if (y.getDate() === d.getDate()) cands.push([keyOf(y), "Hace un año"]);
    const m6 = new Date(d); m6.setMonth(d.getMonth() - 6); if (m6.getDate() === d.getDate()) cands.push([keyOf(m6), "Hace seis meses"]);
    const m1 = new Date(d); m1.setMonth(d.getMonth() - 1); if (m1.getDate() === d.getDate()) cands.push([keyOf(m1), "Hace un mes"]);
    const w = new Date(d); w.setDate(d.getDate() - 7); cands.push([keyOf(w), "Hace una semana"]);
    return cands.find(([kk]) => hasText(kk)) || null;
  }
  const firstLine = k => { const p = pages[k] || {}; return ((p.title || "").trim() || (p.text || "").replace(/^•\s*/, "").trim().split("\n")[0] || (p.mood ? "Ánimo: " + moodName(p.mood) : "")).slice(0, 80); };
  function renderMemory() {
    const m = memoryFor(current), el = $("memory");
    let dismissed = ""; try { dismissed = localStorage.getItem("micuaderno.memoryClosed") || ""; } catch (e) {}
    if (!m || dismissed === current) { el.hidden = true; return; }
    el.textContent = ""; const b = document.createElement("b"); b.textContent = "↺ " + m[1] + ": ";
    el.append(b, document.createTextNode(firstLine(m[0])));
    el.dataset.k = m[0]; el.dataset.lbl = m[1]; el.hidden = false;
  }
  $("memory").onclick = () => {
    const k = $("memory").dataset.k; if (!k) return;
    const p = pages[k] || {};
    $("memo-kicker").textContent = "Un día como hoy · " + $("memory").dataset.lbl.toLowerCase();
    $("memo-date").textContent = label(k) + (fromKey(k).getFullYear() !== new Date().getFullYear() ? "" : "") + (p.mood ? " " + p.mood : "");
    $("memo-title").textContent = p.title || "";
    $("memo-text").innerHTML = escHtml(p.text || "").replace(/(^|\n)•/g, '$1<span class="bul">•</span>');
    const ph = $("memo-photos"); ph.textContent = "";
    ((p.photos) || []).forEach(async x => { const u = await phUrl(x.id); if (u) { const im = document.createElement("img"); im.src = u; im.alt = ""; ph.appendChild(im); } });
    $("memo").dataset.k = k; $("memo").hidden = false;
  };
  $("memo-close").onclick = () => { $("memo").hidden = true; try { localStorage.setItem("micuaderno.memoryClosed", current); } catch (e) {} renderMemory(); };
  $("memo").addEventListener("click", e => { if (e.target.id === "memo") $("memo").hidden = true; });
  $("memo-go").onclick = () => { const k = $("memo").dataset.k; $("memo").hidden = true; if (k) jump(k); };

  // ---- resumen del mes ----
  const STOP = new Set(("que para como pero porque cuando donde esta este esto estos estas esa ese eso esos esas aquel muy mas más todo toda todos todas nada algo hay había habia ser estar fue fueron sido tengo tenía tenia tiene tienen tener hace hacer hice hizo voy vamos van iba ir hoy ayer mañana manana día dia días dias después despues antes ahora entonces también tambien tanto poco mucho mucha muchos muchas otra otro otros otras cada solo sólo bien mal yo vos me mi mis te tu tus se le les lo los la las el un una unos unas del al con sin por sobre entre hasta desde según segun y o ni a de en no si sí es son era eran estoy estaba estaban estuve quiero quería queria puedo podía podia creo siento sentí senti medio casi igual aunque mientras siempre nunca ya aún aun así asi bueno buena buenos buenas cosa cosas vez veces nos nuestro nuestra ellos ellas él ella usted ustedes mío mio tuyo suyo dijo digo decir sea eso esto aca acá ahi ahí alla allá tipo onda re").split(" "));
  function renderMonthSum() {
    const box = $("month-sum"), y = calY, m = calM;
    const days = new Date(y, m + 1, 0).getDate(), tk = todayKey();
    const ks = []; for (let d = 1; d <= days; d++) { const k = y + "-" + pad(m + 1) + "-" + pad(d); if (k <= tk) ks.push(k); }
    const written = ks.filter(hasText);
    box.textContent = "";
    if (!written.length) return;
    let words = 0, best = 0, run = 0; const freq = new Map(), moods = new Map();
    ks.forEach(k => { if (hasText(k)) { run++; best = Math.max(best, run); } else run = 0; });
    written.forEach(k => {
      const p = pages[k];
      const toks = norm(((p.title || "") + " " + (p.text || ""))).match(/[a-zñ]{4,}/g) || [];
      words += ((p.text || "").match(/[\wáéíóúñü]+/gi) || []).length;
      new Set(toks).forEach(t => { if (!STOP.has(t)) freq.set(t, (freq.get(t) || 0) + 1); });
      if (p.mood) moods.set(p.mood, (moods.get(p.mood) || 0) + 1);
    });
    const head = document.createElement("div"); head.className = "ms-head"; head.textContent = "Tu " + meses[m] + " en números";
    const stats = document.createElement("div"); stats.className = "ms-stats";
    [[written.length + "/" + ks.length, "días escritos"], [best, best === 1 ? "día seguido" : "días seguidos"], [words.toLocaleString("es-AR"), "palabras"]].forEach(([v, l]) => {
      const s = document.createElement("div"); s.className = "ms-stat"; const b = document.createElement("b"); b.textContent = v; const sp = document.createElement("span"); sp.textContent = l; s.append(b, sp); stats.appendChild(s);
    });
    box.append(head, stats);
    if (moods.size) {
      const r = document.createElement("div"); r.className = "ms-row";
      const l = document.createElement("span"); l.className = "lbl"; l.textContent = "Ánimo:";
      const mm = document.createElement("span"); mm.className = "ms-moods";
      [...moods].sort((a, b) => b[1] - a[1]).forEach(([e, n]) => { const s = document.createElement("span"); s.textContent = e + " ×" + n; s.title = moodName(e); mm.appendChild(s); });
      const top = [...moods].sort((a, b) => b[1] - a[1])[0];
      const t = document.createElement("div"); t.style.marginTop = "4px"; t.textContent = "Lo que más sentiste: " + moodName(top[0]).toLowerCase() + ".";
      r.append(l, mm, t); box.appendChild(r);
    }
    const top = [...freq].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8);
    if (top.length) {
      const r = document.createElement("div"); r.className = "ms-row";
      const l = document.createElement("span"); l.className = "lbl"; l.textContent = "De lo que más escribiste:";
      const w = document.createElement("div"); w.className = "ms-words";
      top.forEach(([t]) => { const s = document.createElement("span"); s.textContent = t; w.appendChild(s); });
      r.append(l, w); box.appendChild(r);
    }
  }

  // ---- tapa del cuaderno ----
  const COVERS = [["cuero", "Cuero", "#6b4428"], ["azul", "Azul", "#24364f"], ["verde", "Verde", "#2f4a3a"], ["bordo", "Bordó", "#5c2230"], ["negro", "Negro", "#1f1d1c"], ["kraft", "Kraft", "#b08a5a"], ["celeste", "Celeste", "#7fa3b8"], ["rosa", "Rosa", "#c98f8f"]];
  const COVER_KEY = "micuaderno.cover";
  let cover = { c: "cuero", name: "", show: true };
  try { cover = Object.assign(cover, JSON.parse(localStorage.getItem(COVER_KEY) || "{}")); } catch (e) {}
  const saveCover = () => { try { localStorage.setItem(COVER_KEY, JSON.stringify(cover)); } catch (e) {} };
  function paintCover() {
    const c = COVERS.find(x => x[0] === cover.c) || COVERS[0];
    $("cover-book").style.setProperty("--cv", c[2]);
    $("cover-name-out").textContent = cover.name ? "de " + cover.name : "";
    $("cover-year").textContent = String(new Date().getFullYear());
  }
  function showCover() { paintCover(); const cv = $("cover"); cv.classList.remove("opening"); cv.hidden = false; }
  function openCover() {
    const cv = $("cover"); if (cv.hidden || cv.classList.contains("opening")) return;
    paperSound(); cv.classList.add("opening");
    setTimeout(() => { cv.hidden = true; cv.classList.remove("opening"); }, 1200);
  }
  $("cover-book").addEventListener("click", openCover);
  $("cover-book").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCover(); } });
  let cvX = null;
  $("cover").addEventListener("touchstart", e => { cvX = e.touches[0].clientX; }, { passive: true });
  $("cover").addEventListener("touchend", e => { if (cvX != null && cvX - e.changedTouches[0].clientX > 40) openCover(); cvX = null; });
  function renderCoverMenu() {
    const sw = $("cover-swatches"); sw.textContent = "";
    COVERS.forEach(([id, name, col]) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(cover.c === id)); b.setAttribute("aria-label", name);
      b.style.setProperty("--cv", col); const s = document.createElement("span"); s.textContent = name; b.appendChild(s);
      b.onclick = () => { cover.c = id; saveCover(); renderCoverMenu(); };
      sw.appendChild(b);
    });
    $("cover-name").value = cover.name || "";
    $("cover-show-state").textContent = cover.show ? "Prendido" : "Apagado";
  }
  $("m-cover").onclick = () => { renderCoverMenu(); showMore("cover"); };
  $("cover-name").addEventListener("input", e => { cover.name = e.target.value.trim().slice(0, 24); saveCover(); });
  $("cover-show").onclick = () => { cover.show = !cover.show; saveCover(); renderCoverMenu(); };
  $("cover-preview").onclick = () => { $("more").hidden = true; showCover(); };

  // ---- aviso de copia de seguridad ----
  function maybeBackupNudge() {
    const n = Object.keys(pages).filter(k => isDay(k) && hasText(k)).length;
    if (n < 3) return;
    let lb = "", snooze = 0; try { lb = localStorage.getItem("micuaderno.lastBackup") || ""; snooze = +localStorage.getItem("micuaderno.nudgeSnooze") || 0; } catch (e) {}
    if (Date.now() < snooze) return;
    const days = lb ? Math.round((fromKey(todayKey()) - fromKey(lb)) / 86400000) : null;
    if (days !== null && days < 7) return;
    $("toast-msg").textContent = days === null ? "Todavía no guardaste una copia de tu cuaderno. Guardala en Drive o donde quieras." : "Hace " + days + " días que no guardás copia. ¿La guardamos en Drive?";
    $("toast-act").textContent = "Guardar copia";
    $("toast").hidden = false;
  }
  text.addEventListener("focus", () => { $("toast").hidden = true; });
  $("toast-act").onclick = () => { $("toast").hidden = true; $("m-backup").click(); };
  $("toast-x").onclick = () => { $("toast").hidden = true; try { localStorage.setItem("micuaderno.nudgeSnooze", String(Date.now() + 3 * 86400000)); } catch (e) {} };

  // ---- arranque ----
  pages = lsRead();
  render();
  setStatus("Abriendo el cuaderno…");

  db = false;
  setStatus("Guardado en este celular");
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

  // ---- instalar como app ----
  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; });
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  // ---- bienvenida (solo la primera vez) ----
  let welcomed = false; try { welcomed = localStorage.getItem("micuaderno.welcome") === "1"; } catch (e) {}
  if (!welcomed && !Object.keys(pages).filter(hasText).length) $("welcome").hidden = false;
  else { if (cover.show) showCover(); setTimeout(maybeBackupNudge, 2500); }
  $("welcome-go").onclick = () => { $("welcome").hidden = true; try { localStorage.setItem("micuaderno.welcome", "1"); } catch (e) {} setTimeout(() => text.focus(), 50); };
})();

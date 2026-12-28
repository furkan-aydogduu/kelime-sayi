/*
import {isExcludedWord as nt} from "./word-policy.js?v=38";
import {drawVowel as ot, drawConsonant as st, drawNumbers as it, drawTarget as at, solveIslem as rt, islemPoints as lt, kelimePoints as ve, trLower as Ce, trUpper as S, foldTr as V, MIN_WORD_LEN as E, DEFAULT_MODE as Te, modeConfig as xe, RACK_SIZE as m, ADD_SECONDS as le, extraTimeMult as F} from "./engine.js?v=38";
import {getIdentity as dt, getDisplayName as de, setUsername as ct} from "./identity.js?v=38";
import {createAnalytics as ut} from "./analytics.js?v=38";
import {submitSet as ft, fetchLeaderboard as mt} from "./leaderboard.js?v=38";
import {initStickyBanner as pt, showEntryInterstitial as kt, loadRewardedAd as ht, presentRewardedAd as wt, cancelRewardedAd as gt, showRewardedFallbackAd as bt} from "./ads.js?v=38";

*/

const nt = isExcludedWord;
const ot = drawVowel;
const st = drawConsonant;
const it = drawNumbers;
const at = drawTarget;
const rt = solveIslem;
const lt = islemPoints;
const ve = kelimePoints;
const Ce = trLower;
const S = trUpper;
const V = foldTr;
const E = MIN_WORD_LEN;
const Te = DEFAULT_MODE;
const xe = modeConfig;
const m = RACK_SIZE;
const le = ADD_SECONDS;
const F = extraTimeMult;
const dt = getIdentity;
const de = getDisplayName;
const ct = setUsername;
const ft = submitSet;
const mt = fetchLeaderboard;

const o = e => document.getElementById(e)
  , $e = {
    "+": "+",
    "-": "\u2212",
    "*": "\xD7",
    "/": "\xF7"
}
  , yt = "ABC\xC7DEFG\u011EHI\u0130JKLMNO\xD6PRS\u015ETU\xDCVYZ"
  , b = [{
    type: "kelime"
}, {
    type: "islem"
}, {
    type: "kelime"
}, {
    type: "islem"
}, {
    type: "kelime",
    final: !0
}]
  , vt = 1.5
  , Le = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ce(e) {
    return e >= 300 ? 3 : e >= 180 ? 2 : 1
}
let q = null
  //, T = null
  , p = -1
  , G = []
  , y = 0
  , U = !1
  , Se = 0;
const Ee = "ki_mode";
function Ct() {
    try {
        return localStorage.getItem(Ee) || Te
    } catch {
        return Te
    }
}
let k = xe(Ct());
function Tt(e) {
    k = xe(e);
    try {
        localStorage.setItem(Ee, k.key)
    } catch {}
    De()
}
function h(e, t=1600) {
    const n = o("toast");
    n.textContent = e,
    n.hidden = !1,
    n.classList.add("show"),
    clearTimeout(h._t),
    h._t = setTimeout( () => {
        n.classList.remove("show"),
        setTimeout( () => n.hidden = !0, 200)
    }
    , t)
}
const xt = ["startCard", "kelimeSetup", "kelimePlay", "islemPlay"];
function R(e) {
    for (const t of xt) {
        const n = o(t);
        n && (n.hidden = t !== e)
    }
    o("hudBar").hidden = e === "startCard",
    document.body.dataset.phase = e,
    document.body.classList.toggle("is-playing", e !== "startCard")
}
function Me(e) {
    const t = Math.floor(e / 60)
      , n = e % 60;
    return `${String(t).padStart(2, "0")}:${String(n).padStart(2, "0")}`
}
let g = null
  , Y = !1;
function $t(e) {
    if (!(!e || e.state === "closed" || Y))
        try {
            const t = e.createBufferSource();
            t.buffer = e.createBuffer(1, 1, e.sampleRate || 44100),
            t.connect(e.destination),
            t.start(0),
            Y = !0
        } catch {}
}
function $() {
    const e = window.AudioContext || window.webkitAudioContext;
    if (!e)
        return null;
    try {
        (!g || g.state === "closed") && (g = new e,
        Y = !1),
        $t(g),
        g.state !== "running" && g.resume().catch( () => {}
        )
    } catch {
        return null
    }
    return g
}
function w(e, t=.07, n=.025, s=0, a="sine") {
    const r = g;
    if (!(!r || r.state === "closed"))
        try {
            const d = r.currentTime + s
              , c = r.createOscillator()
              , f = r.createGain();
            c.type = a,
            c.frequency.setValueAtTime(e, d),
            f.gain.setValueAtTime(1e-4, d),
            f.gain.exponentialRampToValueAtTime(n, d + .008),
            f.gain.exponentialRampToValueAtTime(1e-4, d + t),
            c.connect(f).connect(r.destination),
            c.start(d),
            c.stop(d + t + .02)
        } catch {}
}
function M(e=.03, t=.02, n=2400, s=1.2, a=0, r="bandpass") {
    const d = g;
    if (!(!d || d.state === "closed"))
        try {
            const c = d.currentTime + a
              , f = Math.max(1, Math.floor(d.sampleRate * e))
              , _ = d.createBuffer(1, f, d.sampleRate)
              , H = _.getChannelData(0);
            for (let re = 0; re < f; re++)
                H[re] = Math.random() * 2 - 1;
            const W = d.createBufferSource();
            W.buffer = _;
            const z = d.createBiquadFilter();
            z.type = r,
            z.frequency.value = n,
            z.Q.value = s;
            const J = d.createGain();
            J.gain.setValueAtTime(1e-4, c),
            J.gain.exponentialRampToValueAtTime(t, c + .003),
            J.gain.exponentialRampToValueAtTime(1e-4, c + e),
            W.connect(z).connect(J).connect(d.destination),
            W.start(c),
            W.stop(c + e + .02)
        } catch {}
}
function Ae(e, t, n=!1) {
    if (g) {
        if (n) {
            M(.045, .03, 620, .8, 0, "lowpass"),
            w(880, .17, .03, .01, "triangle"),
            w(1318.51, .15, .02, .07, "triangle");
            return
        }
        M(.01, .004, 1500, .8, 0, "lowpass")
    }
}
function A(e) {
    if ($()) {
        if (e) {
            M(.018, .009, 2600, 1.1, 0, "bandpass"),
            w(659.25, .095, .026, 0, "sine"),
            w(987.77, .145, .02, .065, "triangle");
            return
        }
        M(.028, .01, 760, .7, 0, "lowpass"),
        w(220, .115, .024, 0, "triangle"),
        w(174.61, .17, .017, .085, "sine")
    }
}
function P(e) {
    if ($()) {
        if (e === "number") {
            w(329.63, .05, .012, 0, "sine");
            return
        }
        if (e === "operator") {
            M(.01, .005, 1800, .9, 0, "bandpass"),
            w(440, .055, .014, .004, "sine");
            return
        }
        M(.014, .007, 2100, 1, 0, "bandpass"),
        w(587.33, .08, .018, .006, "triangle")
    }
}
function Lt(e) {
    if (!g)
        return;
    if (e === 0) {
        w(587.33, .16, .045, 0, "triangle"),
        w(440, .2, .045, .13, "triangle"),
        w(293.66, .34, .04, .26, "triangle"),
        w(146.83, .42, .026, .28, "sine");
        return
    }
    const t = (10 - e) / 9;
    w(520 + t * 180, .075, .032 + t * .012, 0, "sine")
}
let u = null;
function ue() {
    if (u && (u.remaining--,
    fe(),
    u.remaining <= 10 && u.remaining >= 0 && Lt(u.remaining),
    u.remaining <= 0)) {
        const e = u.onEnd;
        B(),
        e && e()
    }
}
function St(e, t) {
    B(),
    u = {
        remaining: e,
        onEnd: t,
        id: null,
        paused: !1
    },
    fe(),
    u.id = setInterval(ue, 1e3)
}
function Et() {
    !u || u.paused || (u.id && clearInterval(u.id),
    u.id = null,
    u.paused = !0)
}
function je() {
    !u || !u.paused || (u.paused = !1,
    u.id = setInterval(ue, 1e3))
}
function B() {
    u && u.id && clearInterval(u.id),
    u = null,
    ie()
}
function Mt() {
    const e = o("roundTimer");
    e.textContent = "haz\u0131r",
    e.classList.remove("low");
    const t = e.closest(".hud-timerwrap");
    t && t.style.setProperty("--timer-progress", "1turn")
}
function At(e) {
    u && (u.remaining += e,
    fe())
}
function fe() {
    ie();
    const e = u ? Math.max(0, u.remaining) : 0
      , t = o("roundTimer");
    t.textContent = Me(e),
    t.classList.toggle("low", e <= 10);
    const n = t.closest(".hud-timerwrap");
    if (n) {
        const s = Math.max(0, Math.min(1, e / k.time));
        n.style.setProperty("--timer-progress", `${s}turn`)
    }
}
function Re() {
    const e = o("roundDots");
    e.innerHTML = "",
    b.forEach( (n, s) => {
        const a = n.final ? "final" : n.type
          , r = s < p ? "done" : s === p ? "current" : "todo"
          , d = n.final ? "Final" : n.type === "kelime" ? "Kelime" : "\u0130\u015Flem"
          , c = document.createElement("span");
        c.className = `rdot ${a} ${r}`,
        c.textContent = `${s + 1}`;
        const f = r === "done" ? " (bitti)" : r === "current" ? " (\u015Fu an)" : "";
        c.title = `Tur ${s + 1} \xB7 ${d}${f}`,
        c.setAttribute("aria-label", c.title),
        e.appendChild(c)
    }
    );
    const t = o("hudRoundLabel");
    t && (t.textContent = `Tur ${Math.max(1, p + 1)} / ${b.length}`),
    o("totalScore").textContent = `${y}`
}
function Pe() {
	
    if (U || p >= 0 && p < b.length)
        return;
	
    U = !0;
	
    const e = ++Se;
	
    //o("startBtn").disabled = !0,
    //o("winNew").disabled = !0,
	
    $(),
	
    p = -1,
	
    G = [],
	
    y = 0,
	
    //T.gameStart(),
    //T.markPlayed(),
    /*kt( () => {
        !U || e !== Se || (U = !1,
        o("startBtn").disabled = !1,
        o("winNew").disabled = !1,
        Be())
    }
    )*/
	
	U = !1;
	
	o("startBtn").disabled = !1;
	
	o("winNew").disabled = !1;
	
	Be();
	
	voiceCommandApi.manageVCStatus();
}

function Be() {
    if (p++,
    p >= b.length) {
        tn();
        return
    }
    Re();
    const e = b[p];
    e.type === "kelime" ? jt(e) : Ft(e)
}
function Ie(e) {
    const t = e.final ? vt : 1;
    e._points = Math.round((e._base || 0) * t * k.scoreMult * F(e.extraTime)),
    y += e._points,
    G.push(e),
    Re()
}
function De() {
    const e = o("modeSelect");
    if (e)
        for (const s of e.querySelectorAll(".mode-opt"))
            s.classList.toggle("sel", s.dataset.mode === k.key);
    const t = o("startRounds");
    if (t) {
        const s = k.time
          , a = `Kelime: ${m} harf + joker`
          , r = `\u0130\u015Flem: 6 say\u0131 (${k.bigCount} b\xFCy\xFCk)`
          , d = [["1", a], ["2", r], ["3", a], ["4", r]];
        t.innerHTML = d.map(c => `<li><span class="sr-no">${c[0]}</span> ${c[1]}, ${s} sn</li>`).join("") + `<li class="sr-final"><span class="sr-no">\u2605</span> Final: Kelime, ${s} sn (\xD71.5)</li>`
    }
    const n = o("startNote");
    if (n) {
        const s = k.scoreMult === 1 ? "standart puan" : `puanlar \xD7${k.scoreMult}`;
        n.innerHTML = `<strong>${k.label}</strong> \xB7 ${s} \xB7 joker a\xE7\u0131k`
    }
}
function Ne(e, t, n, s) {
    o("rrKicker").textContent = e,
    o("rrPoints").textContent = `+${t}`,
    o("rrDetail").innerHTML = n || "";
    const a = o("rrReveal");
    s ? (a.innerHTML = s,
    a.hidden = !1) : a.hidden = !0;
    const r = b[p + 1];
    o("rrNext").textContent = r ? `S\u0131radaki: ${r.final ? "Final" : r.type === "kelime" ? "Kelime" : "\u0130\u015Flem"} \u2192` : "Sonu\xE7lar\u0131 g\xF6r \u2192",
    j("roundResult")
}
let i = null;
function jt(e) {
    //T.kelimeRound(),
    i = {
        slots: [],
        vowels: 0,
        cons: 0,
        drawing: !1,
        preview: null,
        settling: !1,
        pendingCheck: null
    },
    R("kelimeSetup"),
    Mt(),
    o("kelimeSetup").querySelector(".phase-kicker").textContent = e.final ? "Final \xB7 Kelime" : "Kelime Turu",
	o("playKicker").textContent = o("kelimeSetup").querySelector(".phase-kicker").textContent,
    Z(),
    I()
}
function Z() {
    const e = o("letterSlots");
    e.children.length !== m && (e.style.setProperty("--rack-size", String(m)),
    e.replaceChildren(...Array.from({
        length: m
    }, () => {
        const t = document.createElement("span");
        return t.className = "lslot",
        t
    }
    )));
    for (let t = 0; t < m; t++) {
        const n = e.children[t]
          , s = t === i.slots.length && i.preview
          , a = s && !i.settling ? ` roll-${(i.rollStep || 0) % 2 ? "b" : "a"}` : ""
          , r = "lslot" + (i.slots[t] ? " filled" : "") + (s ? i.settling ? " settling" : ` rolling ${i.drawKind === "c" ? "cons" : "vowel"}${a}` : "")
          , d = i.slots[t] || (s ? i.preview : "");
        n.className !== r && (n.className = r),
        n.textContent !== d && (n.textContent = d)
    }
    e.setAttribute("aria-busy", i.drawing ? "true" : "false")
}
const me = 2
  , pe = 3;
function I() {
    const e = i.slots.length
      , t = m - e
      , n = i.drawing || i.autoDrawing
      , s = e < m && i.vowels < m - pe && !(t <= pe - i.cons)
      , a = e < m && i.cons < m - me && !(t <= me - i.vowels);
    o("pickVowel").disabled = n || !s,
    o("pickConsonant").disabled = n || !a;
    const r = o("pickLucky");
    r && (r.disabled = n || e >= m),
    o("vowelLeft").textContent = "",
    o("consLeft").textContent = "",
    o("kelimeDrawCount").textContent = e < m ? `${e}/${m} harf \xB7 ${i.vowels} sesli, ${i.cons} sessiz` : "Haz\u0131r, ba\u015Fl\u0131yoruz\u2026"
}
const D = [56, 68, 82, 98, 118, 142]
  , Oe = e => new Promise(t => setTimeout(t, e));
async function ke(e) {
    if (i.slots.length >= m || i.drawing)
        return;
    $();
    const t = i
      , n = e === "v" ? ot : st
      , s = n();
    if (t.drawing = !0,
    t.drawKind = e,
    I(),
    !Le)
        for (let a = 0; a < D.length; a++) {
            if (i !== t)
                return;
            t.preview = n(),
            t.settling = !1,
            t.rollStep = a,
            Z(),
            Ae(a, D.length),
            await Oe(D[a])
        }
    i === t && (t.preview = s,
    t.settling = !0,
    Z(),
    Ae(D.length, D.length, !0),
    Le || await Oe(320),
    i === t && (t.slots.push(s),
    e === "v" ? i.vowels++ : i.cons++,
    t.preview = null,
    t.settling = !1,
    t.drawing = !1,
    Z(),
    I(),
    i.slots.length >= m && setTimeout( () => Bt(b[p]), 550)))
}
async function Rt() {
    const e = i;
    if (!e || e.drawing || e.autoDrawing || e.slots.length >= m)
        return;
    $(),
    e.autoDrawing = !0,
    I();
    const t = m - e.slots.length
      , n = Math.max(e.vowels, me)
      , s = Math.min(m - pe, m - e.cons)
      , r = Math.max(n, Math.min(m / 2, s)) - e.vowels
      , d = Pt([...Array(r).fill("v"), ...Array(t - r).fill("c")]);
    for (const c of d) {
        if (i !== e || e.slots.length >= m)
            break;
        await ke(c)
    }
    i === e && (e.autoDrawing = !1,
    I())
	
	voiceCommandApi.manageVCStatus()
}
function Pt(e) {
    for (let t = e.length - 1; t > 0; t--) {
        const n = Math.floor(Math.random() * (t + 1));
        [e[t],e[n]] = [e[n], e[t]]
    }
    return e
}
function Bt(e) {
    i.rack = i.slots.map( (t, n) => ({
        id: n,
        ch: t,
        used: !1
    })),
    i.word = [],
    i.best = {
        word: "",
        len: 0,
        base: 0,
        joker: !1,
        points: 0
    },
    i.jokerTile = k.joker ? {
        ch: null,
        used: !1
    } : null,
    R("kelimePlay"),
    o("playKicker").textContent = e.final ? "Final \xB7 Kelime" : "Kelime Turu",
    N(),
    O(),
    o("wordStatus").textContent = "",
    He(),
    Fe(e, Je)
}
function Ke(e) {
    return e === "J" ? i.jokerTile : i.rack[e]
}
function It() {
    return i.word.includes("J")
}
function N() {
    const e = o("kelimeRack");
    e.innerHTML = "",
    i.rack.forEach(t => {
        const n = document.createElement("button");
        n.className = "tile" + (t.used ? " used" : ""),
        n.textContent = t.ch,
        n.disabled = t.used,
        n.addEventListener("click", () => {
            t.used || (t.used = !0,
            i.word.push(t.id),
            N(),
            O(),
            oe())
        }
        ),
        e.appendChild(n)
    }
    ),
    Dt()
}
function Dt() {
    const e = o("kelimeJoker")
      , t = o("kelimeJokerBtn");
    if (!e)
        return;
    if (e.innerHTML = "",
    !i || !i.jokerTile) {
        t && (t.hidden = !0);
        return
    }
    t && (t.hidden = !1);
    const n = i.jokerTile.used
      , s = document.createElement("span");
    s.className = "tile joker" + (n ? " used" : ""),
    s.textContent = n ? S(i.jokerTile.ch) : "?",
    e.appendChild(s),
    t && (t.disabled = n,
    t.setAttribute("aria-label", n ? `Joker: ${S(i.jokerTile.ch)} (kullan\u0131ld\u0131)` : "Joker, istedi\u011Fin harfi se\xE7"))
}
function _e(e) {
    const t = i.word[e];
    t === "J" ? i.jokerTile && (i.jokerTile.used = !1,
    i.jokerTile.ch = null) : i.rack[t] && (i.rack[t].used = !1),
    i.word.splice(e, 1),
    N(),
    O(),
    oe()
}
function O() {
    const e = o("wordRow")
      , t = o("kelimeBackspace");
    if (e.innerHTML = "",
    e.style.setProperty("--word-length", String(Math.max(1, i.word.length))),
    !i.word.length) {
        e.classList.add("empty"),
        e.textContent = "A\u015Fa\u011F\u0131daki harflere dokun\u2026",
        t && (t.hidden = !0);
        return
    }
    e.classList.remove("empty"),
    i.word.forEach( (n, s) => {
        const a = Ke(n)
          , r = document.createElement("button");
        r.className = "wtile" + (n === "J" ? " joker" : ""),
        r.textContent = a.ch,
        r.addEventListener("click", () => _e(s)),
        e.appendChild(r)
    }
    ),
    t && (t.hidden = !1)
}
function Q() {
    return i.word.map(e => Ke(e).ch).join("")
}
let he = null;
function Nt() {
    !i || !i.jokerTile || i.jokerTile.used || (X(),
    j("jokerModal"))
}
function Ot(e) {
    he = e;
    const t = o("jokerGrid");
    if (t)
        for (const n of t.querySelectorAll(".picker-key"))
            n.classList.toggle("sel", n.textContent === e);
    o("jokerConfirm").disabled = !1
}
function X() {
    he = null;
    const e = o("jokerGrid");
    if (e)
        for (const n of e.querySelectorAll(".picker-key"))
            n.classList.remove("sel");
    const t = o("jokerConfirm");
    t && (t.disabled = !0)
}
function Kt() {
    const e = he;
    C("jokerModal"),
    X(),
    !(!e || !i || !i.jokerTile || i.jokerTile.used) && (i.jokerTile.ch = e,
    i.jokerTile.used = !0,
    i.word.push("J"),
    N(),
    O(),
    oe())
}
function _t() {
    const e = o("jokerGrid");
    if (!(!e || e.childElementCount))
        for (const t of yt) {
            const n = document.createElement("button");
            n.className = "picker-key",
            n.type = "button",
            n.textContent = t,
            n.addEventListener("click", () => Ot(t)),
            e.appendChild(n)
        }
}
function He() {
    const e = o("kelimeBestChip")
      , t = !!(i.best && i.best.word);
    e && (e.hidden = !t),
    o("kelimeBestWord").textContent = t ? S(i.best.word) : "\u2026",
    o("kelimeBestPts").textContent = i.best.points ? `+${i.best.points}` : "",
    Ht()
}
function Ht() {
    const e = o("kelimeDone");
    if (!e || !i || !i.best)
        return;
    if (!i.best.word) {
        e.textContent = "Kelime bulamad\u0131m \xB7 Turu ge\xE7 \u2192",
        e.classList.add("is-pass");
        return
    }
    const t = b[p];
    e.textContent = t && t.final ? "Oyunu bitir \u2192" : "Sonraki tur \u2192",
    e.classList.remove("is-pass")
}
let ee = null
  , te = null;
function Wt(e) {
    const t = new Set;
    let n = "";
    for (const s of e.split(`
`)) {
        if (!s)
            continue;
        const a = n.slice(0, s.charCodeAt(0) - 48) + s.slice(1);
        t.add(a),
        n = a
    }
    return t
}
function zt() {
    return te || (te = { WORD_COUNT : WORD_COUNT, PACKED : PACKED}, ee = Wt(PACKED), te)
}
const ne = new Map;
async function Jt(e) {
    const t = Ce(e);
    if (!t || t.length < E || nt(V(t).trim()))
        return !1;
    if (ne.has(t))
        return ne.get(t);
    if (ee && ee.has(V(t)))
        return ne.set(t, !0),
        !0;
    let n = !1;
    /*try {
        const s = await fetch(`./api/kelime?word=${encodeURIComponent(t)}`, {
            headers: {
                Accept: "application/json"
            }
        });
        if (s.ok) {
            const a = await s.json();
            n = !!(a && a.valid)
        } else
            throw new Error("proxy")
    } catch {
        try {
            const s = await fetch(`https://sozluk.gov.tr/gts?ara=${encodeURIComponent(t)}`, {
                headers: {
                    Accept: "application/json"
                }
            });
            if (s.ok) {
                const a = await s.json();
                n = Array.isArray(a) && a.some(r => r && typeof r.madde == "string" && V(r.madde) === V(t))
            }
        } catch {}
    }*/
	
	try{
		
		if(!tdk_sozluk || tdk_sozluk === undefined || tdk_sozluk == null || !Array.isArray(tdk_sozluk) || tdk_sozluk.length === 0){
		
			throw new Error("Incorrect local TDK dictionary structure!");
		}
	
		if(tdk_sozluk.indexOf( V(t) ) > -1){

			n = !0;
		}
		else{
			
			n = !1;
		}		
	}
	finally{}
	
    return ne.set(t, n), n
}
function oe() {
    const e = Q()
      , t = o("wordStatus");
    if (!e.length) {
        t.textContent = "",
        t.className = "word-status";
        return
    }
    if (e.length < E) {
        t.textContent = `en az ${E} harf`,
        t.className = "word-status";
        return
    }
    t.textContent = `${e.length} harf \xB7 ${ve(e.length)} puan`,
    t.className = "word-status pending"
}
async function We() {
    const e = Q();
    if (e.length < E) {
        A(!1),
        h(`En az ${E} harf`);
        return
    }
    const t = i;
    o("wordStatus").textContent = "kontrol ediliyor\u2026",
    o("wordStatus").className = "word-status pending";
    const n = await Jt(e);
    if (i !== t)
        return;
    if (!n) {
        A(!1),
        o("wordStatus").textContent = "\u2717 s\xF6zl\xFCkte yok",
        o("wordStatus").className = "word-status bad",
        h("Bu kelime s\xF6zl\xFCkte yok");
        return
    }
    A(!0);
    //T.wordOk();
    const s = e.length
      , a = It()
      , r = ve(s)
      , d = r;
    d > i.best.points || d === i.best.points && s > i.best.len ? (i.best = {
        word: Ce(e),
        len: s,
        base: r,
        joker: a,
        points: d
    },
    He(),
    et(),
    h(`Ge\xE7erli! En iyin: ${s} harf \xB7 ${d} puan`)) : h(`Ge\xE7erli ama daha az puan (${s} harf)`),
    ze(),
    o("wordStatus").textContent = "",
    o("wordStatus").className = "word-status"
}
function ze() {
    i.word.forEach(e => {
        e === "J" ? i.jokerTile && (i.jokerTile.used = !1,
        i.jokerTile.ch = null) : i.rack[e] && (i.rack[e].used = !1)
    }
    ),
    i.word = [],
    N(),
    O()
}
function Vt() {
    i.word.length && _e(i.word.length - 1)
}

function hasUsedWord(){
	
	return i.word.length > 0;
}

async function Je() {
    qe();
    const e = i;
    if (e && e.pendingCheck)
        try {
            await e.pendingCheck
        } catch {}
    if (i !== e)
        return;
    const t = b[p]
      , n = e.best
      , s = {
        type: "kelime",
        rack: e.rack.map(d => d.ch),
        word: n.word ? S(n.word) : "",
        joker: !!n.joker,
        extraTime: x,
        final: !!t.final,
        _base: n.base
    };
    Ie(s);
    const a = `Tur ${p + 1} \xB7 ${t.final ? "Final" : "Kelime"}`
      , r = n.word ? `En uzun kelimen: <strong>${S(n.word)}</strong>, ${n.len} harf${n.joker ? " \xB7 joker" : ""}${t.final ? " \xD71.5" : ""}${Ue()}` : "Ge\xE7erli kelime bulunamad\u0131.";
    Ne(a, s._points, r, null)
}
let l = null;
function Ft(e) {
    //T.islemRound(),
    qt(e)
}
function qt(e) {
    const t = it(k.bigCount, k.bigPool)
      , n = at();
    l = {
        numbers: t,
        target: n,
        tiles: t.map( (s, a) => ({
            id: a,
            val: s,
            used: !1
        })),
        steps: [],
        pendA: null,
        pendOp: null,
        nextId: t.length
    },
    R("islemPlay"),
    o("playKicker").textContent = e.final ? "Final \xB7 \u0130\u015Flem" : "\u0130\u015Flem Turu",
    o("islemDone").textContent = e.final ? "Oyunu bitir \u2192" : "Sonraki tur \u2192",
    o("islemTarget").textContent = n,
    v(),
    se(),
    Fe(b[p], Ve)
}
function v() {
    const e = o("islemTiles");
    e.innerHTML = "",
    l.tiles.forEach(t => {
        const n = document.createElement("button");
        n.className = "ntile" + (t.used ? " used" : "") + (l.pendA === t.id ? " selA" : "") + (t.id >= l.numbers.length ? " result" : ""),
        n.textContent = t.val,
		n.val = t.val,
        n.disabled = t.used,
        n.addEventListener("click", () => Ut(t.id)),
        e.appendChild(n)
    }
    );
    for (const t of o("opRow").querySelectorAll(".op"))
        t.classList.toggle("sel", l.pendOp === t.dataset.op);
    Gt()
}

function emptyIslemStepHTML(){
	return `<span><strong>></strong></span>`
}

function Gt() {
    const e = o("islemTape");
    e && (/*e.hidden = !l.steps.length,*/
    e.innerHTML = l.steps.map(t => {
        const n = t.op === "+" ? t.a + t.b : t.op === "-" ? t.a - t.b : t.op === "*" ? t.a * t.b : t.a / t.b;
        return `<span>${t.a} ${$e[t.op]} ${t.b} = <strong>${n}</strong></span>`
    })
	.concat(emptyIslemStepHTML())
	.join(""))
}
function K(e) {
    return l.tiles.find(t => t.id === e)
}
function Ut(e) {
    const t = K(e);
    if (!t || t.used)
        return;
    if (l.pendA == null) {
        P("number"),
        l.pendA = e,
        v();
        return
    }
    if (l.pendA === e) {
        P("number"),
        l.pendA = null,
        l.pendOp = null,
        v();
        return
    }
    if (l.pendOp == null) {
        P("number"),
        l.pendA = e,
        v();
        return
    }
    const n = K(l.pendA).val
      , s = t.val
      , a = Math.max(n, s)
      , r = Math.min(n, s);
    let d;
    const c = l.pendOp;
    if (c === "+")
        d = n + s;
    else if (c === "-")
        d = a - r;
    else if (c === "*")
        d = n * s;
    else {
        if (r === 0 || a % r !== 0) {
            A(!1),
            h("Tam b\xF6l\xFCnm\xFCyor"),
            l.pendOp = null,
            v();
            return
        }
        d = a / r
    }
    if (c === "-" && d <= 0) {
        A(!1),
        h("Pozitif olmal\u0131"),
        l.pendOp = null,
        v();
        return
    }
    const f = c === "-" || c === "/" ? a : n
      , _ = c === "-" || c === "/" ? r : s;
    K(l.pendA).used = !0,
    t.used = !0;
    const H = {
        id: l.nextId++,
        val: d,
        used: !1
    };
    l.tiles.push(H),
    l.steps.push({
        op: c,
        a: f,
        b: _,
        aId: l.pendA,
        bId: e,
        resId: H.id
    }),
    l.pendA = null,
    l.pendOp = null,
    v(),
    se(),
    d === l.target ? (A(!0),
    h("Tam isabet!")) : P("result")
}
function Yt(e) {
    if (l.pendA == null) {
        h("\xD6nce bir say\u0131 se\xE7");
        return
    }
    P("operator"),
    l.pendOp = e,
    v()
}
function we() {
    const e = l.tiles.filter(n => !n.used).map(n => n.val);
    if (!e.length)
        return null;
    let t = e[0];
    for (const n of e)
        Math.abs(l.target - n) < Math.abs(l.target - t) && (t = n);
    return t
}
function se() {
    const e = we()
      , t = o("islemBest");
    if (e == null) {
        t.textContent = "";
        return
    }
    const n = Math.abs(l.target - e);
    t.textContent = n === 0 ? "En yak\u0131n: TAM \u0130SABET" : `En yak\u0131n: ${e} (${n} fark)`,
    t.classList.toggle("hit", n === 0)
}
function Zt() {
    const e = l.steps.pop();
    if (!e)
        return;
    const t = l.tiles.findIndex(n => n.id === e.resId);
    t >= 0 && l.tiles.splice(t, 1),
    K(e.aId).used = !1,
    K(e.bId).used = !1,
    l.pendA = null,
    l.pendOp = null,
    v(),
    se()
}
function Qt() {
    l.tiles = l.numbers.map( (e, t) => ({
        id: t,
        val: e,
        used: !1
    })),
    l.steps = [],
    l.pendA = null,
    l.pendOp = null,
    l.nextId = l.numbers.length,
    v(),
    se()
}

function resetIslemSelection() {
	
    l.pendA = null;
	
    l.pendOp = null;
	
    v();
	
    se();
}

function Ve() {
    qe();
    const e = b[p]
      , t = we()
      , n = lt(l.target, t);
    //n.diff === 0 && T.islemExact();
    const s = {
        type: "islem",
        numbers: l.numbers.slice(),
        target: l.target,
        steps: l.steps.map(f => ({
            op: f.op,
            a: f.a,
            b: f.b
        })),
        result: t,
        extraTime: x,
        final: !!e.final,
        _base: n.points
    };
    Ie(s);
    const a = rt(l.numbers, l.target);
    let r = `<div class="reveal-head">En iyi \xE7\xF6z\xFCm (${a.diff === 0 ? "tam isabet" : a.diff + " fark"}):</div>`;
    a.steps.length ? r += '<div class="reveal-steps">' + a.steps.map(f => `<span>${f.a} ${$e[f.op]} ${f.b} = ${f.op === "+" ? f.a + f.b : f.op === "-" ? f.a - f.b : f.op === "*" ? f.a * f.b : f.a / f.b}</span>`).join("") + "</div>" : r += `<div class="reveal-steps"><span>${a.value}</span></div>`;
    const d = `Tur ${p + 1} \xB7 ${e.final ? "Final" : "\u0130\u015Flem"}`
      , c = t == null ? `Hedef ${l.target}, cevap yok` : `Senin: <strong>${t}</strong> \xB7 Hedef: ${l.target} (${n.diff} fark)${e.final ? " \xD71.5" : ""}${Ue()}`;
    Ne(d, s._points, c, r)
}
let x = 0
  , L = !1
  , ge = !1;
function ie() {
    const e = o("timeDock")
      , t = !!u && !L && u.remaining > 0 && u.remaining <= 10
      , n = t && e.hidden;
    if (e.hidden = !t,
    !t) {
        e.classList.remove("time-dock-enter"),
        o("timeDockAnnouncement").textContent = "";
        return
    }
    if (o("timeDockClock").textContent = Me(u.remaining),
    n && !ge && (ge = !0,
    e.classList.add("time-dock-enter"),
    o("timeDockAnnouncement").textContent = "S\xFCre azal\u0131yor. Reklam izleyerek 10 saniye ekleyebilirsin."),
    be(),
    n) {
        const s = document.querySelector(`#${document.body.dataset.phase} .kelime-actions, #${document.body.dataset.phase} .islem-actions`);
       /* if (s) {
            const a = s.getBoundingClientRect().bottom
              , r = e.getBoundingClientRect().top;
            a > r && s.getBoundingClientRect().top < innerHeight && window.scrollBy(0, a - r + 12)
        }*/
    }
}
function be() {
    const e = o("timeDock");
	
    if (e.hidden)
        return;
	
    /*const t = o("stickyAd")
      , n = t.getBoundingClientRect()
      , s = t.querySelector("iframe") && n.top < innerHeight && n.bottom > innerHeight / 2;
    e.style.setProperty("--dock-ad-offset", `${s ? Math.max(0, innerHeight - n.top) : 0}px`)*/
}

function Fe(e, t) {
    x = 0,
    ge = !1,
    L = !1,
    Ge(),
    Xt(),
    o("addTimeBtn").hidden = !1,
    St(k.time, t)
}
function Xt() {
    const e = o("addTimeBtn")
      , t = document.body.dataset.phase
      , n = t === "kelimePlay" ? document.querySelector("#kelimePlay .kelime-actions") : t === "islemPlay" ? document.querySelector("#islemPlay .islem-actions") : null;
    if (!e || !n)
        return;
    const s = o(t === "kelimePlay" ? "kelimeDone" : "islemDone");
    n.insertBefore(e, s)
}
function qe() {
    B(),
    o("addTimeBtn").hidden = !0
}
function en() {
    ie(),
    o("addTimeBtn").hidden = !u || L
}
function Ge() {
    const e = o("addTimeCost")
      , t = Math.round((1 - F(x + 1)) * 100);
    e && (e.textContent = `Bu turun puan\u0131 \u2212%${t}`),
    o("timeDockCost").textContent = `Bu turun puan\u0131 \u2212%${t}`;
    const n = o("addTimeBtn");
    n && (n.title = `${le} saniye ekle. Bedeli: bu turun puan\u0131 \u2212%${t}.`)
}
function Ue() {
    return x ? ` \xB7 ek s\xFCre \u2212%${Math.round((1 - F(x)) * 100)}` : ""
}
async function tn() {
    R("startCard"),
    o("hudBar").hidden = !0;
    //T.setBest(y),
    //T.win();
    const e = ce(y);
    on("Puan\u0131n kaydediliyor\u2026");
    const t = {
        playerId: q.id,
        syncToken: q.syncToken,
        displayName: de(),
        mode: k.key,
        rounds: G.map(d => Object.fromEntries(Object.entries(d).filter( ([c]) => !c.startsWith("_"))))
    }
      , n = await ft(t);
    sn();
    const s = n && n.ok
      , a = s && n.setPoints ? n.setPoints : y
      , r = s && n.stars ? n.stars : e;
    nn({
        total: a,
        stars: r,
        totalPoints: s ? n.totalPoints : null,
        rank: s ? n.rank : null,
        streak: s ? n.streak : null,
        streakBonus: s && n.streakBonus ? n.streakBonus : 0,
        best: s && n.bestScore ? n.bestScore : null,
        rounds: s ? n.rounds : null
    }),
    j("winModal"),
    r >= 2 && et(!0)
}
function nn(e) {
    o("winSub").textContent = `${k.label} modu \xB7 toplam puan\u0131n hesapland\u0131.`,
    o("winPoints").textContent = `${e.total} puan` + (e.streakBonus ? ` \xB7 seri +%${e.streakBonus}` : ""),
    o("winStars").querySelectorAll(".star").forEach( (a, r) => a.classList.toggle("on", r < e.stars)),
    o("winTotal").textContent = e.totalPoints != null ? `${e.totalPoints}` : "\u2026",
    o("winRank").textContent = e.rank != null ? `#${e.rank}` : "\u2026",
    o("winStreak").textContent = e.streak != null ? `${e.streak} g\xFCn` : "\u2026",
    o("winBest").textContent = e.best != null ? `${e.best}` : `${e.total}`;
    const n = o("winBreakdown")
      , s = e.rounds || G.map(a => ({
        type: a.type,
        points: a._points,
        final: a.final,
        detail: {
            joker: a.joker
        }
    }));
    n.innerHTML = s.map( (a, r) => {
        const d = a.final ? "Final" : a.type === "kelime" ? "Kelime" : "\u0130\u015Flem"
          , c = a.final ? "\u2605" : a.type === "kelime" ? "K" : "\u0130"
          , f = a.detail && a.detail.joker ? ' <span class="bd-joker" title="Joker kullan\u0131ld\u0131">Joker</span>' : "";
        return `<div class="bd-row${a.final ? " final" : ""}"><span class="bd-i">${c}</span><span class="bd-l">${r + 1}. ${d}${f}</span><span class="bd-p">+${a.points}</span></div>`
    }
    ).join("")
}
function j(e) { //show dialog
    o(e).hidden = !1,
    document.body.classList.add("modal-open")
}
function C(e) {  //hide dialog
    o(e).hidden = !0,
    document.body.classList.remove("modal-open")
}
function on(e) {
    o("loadingText").textContent = e || "Y\xFCkleniyor\u2026",
    o("loading").hidden = !1
}
function sn() {
    o("loading").hidden = !0
}
/*function Ye() {
    o("nameLabel").textContent = de()
}*/
function an() {
    o("nameInput").value = de(),
    o("nameErr").hidden = !0,
    j("nameModal"),
    setTimeout( () => o("nameInput").focus(), 60)
}
async function Ze() {
    const e = o("nameInput").value.trim()
      , t = o("nameErr");
    t.hidden = !0,
    o("nameSave").disabled = !0;
    const n = await ct(e);
    if (o("nameSave").disabled = !1,
    n.ok) {
        //Ye(),
        C("nameModal"),
        h("Ad\u0131n kaydedildi");
        return
    }
    t.hidden = !1,
    t.textContent = n.taken ? "Bu ad al\u0131nm\u0131\u015F, ba\u015Fka bir ad dene." : n.error || "Ad kaydedilemedi."
}
async function Qe() {
    j("lbModal");
    const e = o("lbList");
    e.innerHTML = '<div class="lb-empty">Y\xFCkleniyor\u2026</div>',
    o("lbMe").hidden = !0;
    const t = await mt(q.id)
      , n = a => String(a ?? "").replace(/[&<>"']/g, r => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[r])
      , s = t.entries || [];
    if (!s.length) {
        e.innerHTML = '<div class="lb-empty">Hen\xFCz kimse yok, ilk sen ol!</div>';
        return
    }
    if (e.innerHTML = s.map(a => `<div class="lb-row${a.isPlayer ? " me" : ""}${a.rank <= 3 ? " top r" + a.rank : ""}"><span class="lb-rank">${a.rank}</span><span class="lb-name">${n(a.displayName)}</span><span class="lb-pts">${a.points}<small>${a.games} oyun</small></span></div>`).join(""),
    t.me && !t.me.inTop) {
        const a = t.me;
        o("lbMe").hidden = !1,
        o("lbMe").innerHTML = `<span class="lb-rank">${a.rank}</span><span class="lb-name">${n(a.displayName)} (sen)</span><span class="lb-pts">${a.points}<small>${a.games} oyun</small></span>`
    }
}
function rn() {
    const e = "\u2605".repeat(ce(y)) + "\u2606".repeat(3 - ce(y))
      , t = `Cumhuriyet 1 Kelime & 1 Say\u0131: ${y} puan ${e}
Sen de oyna:`
      , n = "https://www.cumhuriyet.com.tr/oyun/kelime-sayi/";
    if (navigator.share) {
        navigator.share({
            title: "1 Kelime & 1 Say\u0131",
            text: t,
            url: n
        }).catch( () => {}
        );
        return
    }
    try {
        navigator.clipboard.writeText(`${t} ${n}`),
        h("Sonu\xE7 kopyaland\u0131")
    } catch {
        h("Kopyalanamad\u0131")
    }
}
function ln() {
    x++,
    At(le);
    const e = Math.round((1 - F(x)) * 100);
    Ge(),
    h(`+${le} saniye \xB7 bu turun puan\u0131 \u2212%${e}`)
}
function ae(e) {
    //o("rewardModal").hidden = !0,
    L = !1,
    e && ln(),
    je(),
    en()
}
function Xe() {
    if (L || !u)
        return;
    L = !0,
    ie(),
    Et(),
    o("addTimeBtn").hidden = !0;
	
    //const e = o("rewardModal");
      //, t = o("rewardWatch")
      //, n = o("rewardStatus");
	  
    //n.hidden = !0;
	
    //t.disabled = !0,
    //t.textContent = "Reklam haz\u0131rlan\u0131yor\u2026",
    //e.hidden = !1,
    /*ht( () => {
        t.disabled = !1,
        t.textContent = "Reklam\u0131 izle"
    }
    , s => {
        if (s === "granted") {
            ae(!0);
            return
        }
        if (s === "dismissed") {
            ae(!1);
            return
        }
        e.hidden = !0,
        bt( () => ae(!0))
    }
    )*/
	
	//e.hidden = !0;
	
	ae(!0);
	
	return
}
function et(e=!1) {
    const t = o("confetti")
      , n = e ? 80 : 24
      , s = ["#b3122b", "#e6b422", "#2f6f7a", "#2b8a3e", "#8f0f23"];
    for (let a = 0; a < n; a++) {
        const r = document.createElement("span");
        r.className = "confetti-bit",
        r.style.left = Math.random() * 100 + "%",
        r.style.background = s[a % s.length],
        r.style.animationDelay = Math.random() * .3 + "s",
        r.style.transform = `translateY(0) rotate(${Math.random() * 360}deg)`,
        t.appendChild(r),
        setTimeout( () => r.remove(), 1600)
    }
}
function tt() {
    const e = document.body.dataset.phase || "startCard"
      , t = {
        ui: "DOM controls; tiles are selected by label or element id",
        phase: e,
        mode: k.key,
        round: p >= 0 ? p + 1 : 0,
        roundsTotal: b.length,
        score: y,
        timer: u ? {
            remaining: u.remaining,
            paused: u.paused
        } : null,
        audio: {
            supported: !!(window.AudioContext || window.webkitAudioContext),
            state: g ? g.state : "idle",
            primed: Y
        }
    };
    return e === "kelimeSetup" && i && (t.wordSetup = {
        letters: i.slots.slice(),
        vowels: i.vowels,
        consonants: i.cons,
        drawing: !!(i.drawing || i.autoDrawing)
    }),
    e === "kelimePlay" && i && (t.wordPlay = {
        rack: i.rack.map(n => ({
            letter: n.ch,
            used: n.used
        })),
        currentWord: Q(),
        bestWord: i.best && i.best.word ? S(i.best.word) : "",
        joker: i.jokerTile ? {
            letter: i.jokerTile.ch,
            used: i.jokerTile.used
        } : null,
        canPass: !0
    }),
    e === "islemPlay" && l && (t.mathPlay = {
        target: l.target,
        available: l.tiles.filter(n => !n.used).map(n => ({
            id: n.id,
            value: n.val
        })),
        selectedValueId: l.pendA,
        selectedOperation: l.pendOp,
        steps: l.steps.map(n => ({
            a: n.a,
            op: n.op,
            b: n.b
        })),
        closest: we()
    }),
    JSON.stringify(t)
}
let ye = 0;
window.render_game_to_text = tt,
window.advanceTime = async e => {
    for (ye += Math.max(0, Number(e) || 0); ye >= 1e3 && u; )
        ye -= 1e3,
        ue(),
        await Promise.resolve();
    return tt()
}
;
function dn() {
    q = dt();
    /*T = ut({
        page: "play"
    }),*/
    //Ye();
    try {
        o("dateline").textContent = new Date().toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    } catch {}
    try {
        pt()
    } catch {}
    const e = window.requestIdleCallback || (s => window.setTimeout(s, 1500));
    try {
        e( () => {
            zt()
        }
        , {
            timeout: 4e3
        })
    } catch {}
    const t = "PointerEvent" in window ? "pointerdown" : "touchend";
    document.addEventListener(t, $, {
        once: !0,
        capture: !0,
        passive: !0
    }),
    document.addEventListener("keydown", $, {
        once: !0,
        capture: !0
    });
    //o("nameChip").addEventListener("click", an),
    //o("lbBtn").addEventListener("click", Qe),
    //o("helpBtn").addEventListener("click", () => j("helpModal"));
    const n = o("modeSelect");
    if (n)
        for (const s of n.querySelectorAll(".mode-opt"))
            s.addEventListener("click", () => Tt(s.dataset.mode));
    _t(),
    De(),
    o("startBtn").addEventListener("click", Pe),
    o("pickVowel").addEventListener("click", () => ke("v")),
    o("pickConsonant").addEventListener("click", () => ke("c")),
    o("pickLucky").addEventListener("click", Rt),
    o("kelimeSubmit").addEventListener("click", () => {
        const s = i;
        if (!s)
            return;
        const a = We();
        s.pendingCheck = a,
        a.catch( () => {}
        ).then( () => {
            s.pendingCheck === a && (s.pendingCheck = null)
        }
        )
    }
    ),
    o("kelimeBackspace").addEventListener("click", Vt),
    o("kelimeClear").addEventListener("click", () => {
        ze(),
        oe()
    }
    ),
    o("kelimeDone").addEventListener("click", async () => {
        const s = i;
        if (s) {
            if (B(),
            Q().length >= E) {
                const a = We();
                s.pendingCheck = a;
                try {
                    await a
                } catch {}
                if (i !== s)
                    return;
                s.pendingCheck === a && (s.pendingCheck = null)
            }
            Je()
        }
    }
    ),
    o("kelimeJokerBtn").addEventListener("click", () => {
        i && i.jokerTile && !i.jokerTile.used && Nt()
    }
    ),
    o("jokerConfirm").addEventListener("click", Kt),
    o("jokerCancel").addEventListener("click", () => {
        C("jokerModal"),
        X()
    }
    );
    for (const s of o("opRow").querySelectorAll(".op"))
        s.addEventListener("click", () => Yt(s.dataset.op));
    o("islemUndo").addEventListener("click", Zt),
    o("islemClear").addEventListener("click", Qt),
    o("islemDone").addEventListener("click", () => {
        B(),
        Ve()
    }
    ),
    o("addTimeBtn").addEventListener("click", Xe),
    o("timeDockAdd").addEventListener("click", Xe),
    window.addEventListener("scroll", be, {
        passive: !0
    }),
    window.addEventListener("resize", be);
    /*o("rewardCancel").addEventListener("click", () => {
        gt(),
        ae(!1)
    }
    ),*/
    document.addEventListener("visibilitychange", () => {
        document.visibilityState === "visible" && !L && je()
    }
    );
    /*o("rewardWatch").addEventListener("click", () => {
        wt()
    }
    ),*/
    o("rrNext").addEventListener("click", () => {
        C("roundResult"),
        Be();
		
		if(p < b.length){
			
			voiceCommandApi.manageVCStatus();
		}
    }
    ),
    o("winShare").addEventListener("click", rn),
    o("winLb").addEventListener("click", () => {
        C("winModal"),
        Qe()
    }
    ),
    o("winNew").addEventListener("click", () => {
        C("winModal"),
        Pe()
		
    }
    ),
    o("nameSave").addEventListener("click", Ze),
    o("nameCancel").addEventListener("click", () => C("nameModal")),
    o("nameInput").addEventListener("keydown", s => {
        s.key === "Enter" && Ze()
    }
    ),
    o("lbClose").addEventListener("click", () => C("lbModal")),
    o("helpClose").addEventListener("click", () => C("helpModal"));
    for (const s of ["nameModal", "lbModal", "helpModal", "roundResult", "jokerModal"])
        o(s).addEventListener("click", a => {
            a.target === o(s) && s !== "roundResult" && (C(s),
            s === "jokerModal" && X())
        }
        );
    R("startCard");
}

dn();

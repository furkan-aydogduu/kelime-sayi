function isOfArrayType(array, type){
	
	return array && array !== undefined && array != null && Array.isArray(array) && array.length > 0 
			&& array.every( item => typeof item === type); 
}

function trLower(t) {
    return String(t || "").replace(/İ/g, "i").replace(/I/g, "\u0131").toLocaleLowerCase("tr")
}
 function trUpper(t) {
    return String(t || "").replace(/i/g, "\u0130").replace(/ı/g, "I").toLocaleUpperCase("tr")
}

const letterReductionMap = {
    \u00E2: "a",
    \u00EE: "i",
    \u00FB: "u",
    \u00C2: "a",
    \u00CE: "i",
    \u00DB: "u"
};
 function foldTr(t) {
    return trLower(t).replace(/[âîûÂÎÛ]/g, n => letterReductionMap[n])
}
const alphabetAsString = "abc\xE7defg\u011Fh\u0131ijklmno\xF6prs\u015Ftu\xFCvyz"
  , alphabet = new Set(alphabetAsString.split(""))
  , vowels = {
    A: 12,
    E: 8,
    \u0130: 8,
    I: 6,
    U: 4,
    O: 3,
    \u00DC: 2,
    \u00D6: 1
}
  , consonants = {
    K: 7,
    L: 7,
    R: 6,
    N: 6,
    T: 5,
    M: 4,
    S: 4,
    B: 3,
    D: 3,
    Y: 3,
    \u015E: 2,
    Z: 2,
    \u00C7: 2,
    H: 2,
    G: 1,
    V: 1,
    C: 1,
    P: 1,
    F: 1,
    \u011E: 1,
    J: 1
};
function constructLetterPool(t) {
    const n = [];
    for (const e in t)
        for (let o = 0; o < t[e]; o++)
            n.push(e);
    return n
}
const _ = constructLetterPool(vowels)
  , consonantLetterPool = constructLetterPool(consonants);
function getRandomElementFrom(t) {
    return t[Math.floor(Math.random() * t.length)]
}
 const VOWELS = Object.keys(vowels);
 function drawVowel() {
    return getRandomElementFrom(_)
}
 function drawConsonant() {
    return getRandomElementFrom(consonantLetterPool)
}
 const MIN_WORD_LEN = 3
  , RACK_SIZE = 8
  , KELIME_POINTS = {
    3: 5,
    4: 10,
    5: 18,
    6: 28,
    7: 42,
    8: 60,
    9: 100
};
 function kelimePoints(t) {
    return t < MIN_WORD_LEN ? 0 : KELIME_POINTS[t] || (t > 9 ? 100 : 0)
}
 function canFormWord(t, n) {
    const e = trLower(n);
    if (e.length < 1)
        return !1;
    const o = {};
    for (const c of e) {
        if (!alphabet.has(c))
            return !1;
        o[c] = (o[c] || 0) + 1
    }
    const i = {};
    for (const c of t) {
        const r = trLower(c);
        i[r] = (i[r] || 0) + 1
    }
    for (const c in o)
        if ((i[c] || 0) < o[c])
            return !1;
    return !0
}
 function canFormWordJoker(t, n) {
    const e = trLower(n);
    if (e.length < MIN_WORD_LEN)
        return !1;
    const o = {};
    for (const r of e) {
        if (!alphabet.has(r))
            return !1;
        o[r] = (o[r] || 0) + 1
    }
    const i = {};
    for (const r of t) {
        const s = trLower(r);
        i[s] = (i[s] || 0) + 1
    }
    let c = 0;
    for (const r in o)
        c += Math.max(0, o[r] - (i[r] || 0));
    return c <= 1
}
 const MODES = {
    kolay: {
        key: "kolay",
        label: "Kolay",
        time: 65,
        scoreMult: .8,
        joker: !0,
        bigCount: 2,
        bigPool: null
    },
    orta: {
        key: "orta",
        label: "Orta",
        time: 55,
        scoreMult: 1,
        joker: !0,
        bigCount: 2,
        bigPool: null
    },
    zor: {
        key: "zor",
        label: "Zor",
        time: 45,
        scoreMult: 1.25,
        joker: !0,
        bigCount: 1,
        bigPool: [50, 100]
    }
}
  , DEFAULT_MODE = "orta";
 function modeConfig(t) {
    return MODES[t] || MODES[DEFAULT_MODE]
}
 const ADD_SECONDS = 10
  , EXTRA_TIME_MULT = .9
  , MAX_EXTRA_TIME = 20;
 function extraTimeMult(t) {
    const n = Math.max(0, Math.min(MAX_EXTRA_TIME, Number(t) | 0));
    return Math.pow(EXTRA_TIME_MULT, n)
}
const T = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  , defaultBigPool = [25, 50, 75, 100];
function shuffle(t) {
    const n = t.slice();
    for (let e = n.length - 1; e > 0; e--) {
        const o = Math.floor(Math.random() * (e + 1));
        [n[e],n[o]] = [n[o], n[e]]
    }
    return n
}
 function drawNumbers(t=1, n=null) {
    const e = Array.isArray(n) && n.length ? n : defaultBigPool
      , o = Math.max(0, Math.min(e.length, t | 0))
      , i = shuffle(e).slice(0, o)
      , c = [];
    for (const s of T)
        c.push(s, s);
    const r = shuffle(c).slice(0, 6 - o);
    return shuffle(i.concat(r))
}
 function drawTarget() {
    return 100 + Math.floor(Math.random() * 900)
}
 function solveIslem(t, n) {
    let e = {
        value: t[0],
        diff: Math.abs(n - t[0]),
        steps: []
    }
      , o = 3e6;
    const i = (r, s) => {
        const f = Math.abs(n - r);
        f < e.diff && (e = {
            value: r,
            diff: f,
            steps: s.slice()
        })
    }
    ;
    for (const r of t)
        i(r, []);
    function c(r, s) {
        if (e.diff === 0 || o <= 0)
            return;
        const f = r.length;
        for (let u = 0; u < f; u++)
            for (let a = u + 1; a < f; a++) {
                if (--o <= 0)
                    return;
                const p = Math.max(r[u], r[a])
                  , l = Math.min(r[u], r[a])
                  , M = [];
                for (let h = 0; h < f; h++)
                    h !== u && h !== a && M.push(r[h]);
                const b = [];
                b.push([p + l, {
                    op: "+",
                    a: p,
                    b: l
                }]),
                p > l && b.push([p - l, {
                    op: "-",
                    a: p,
                    b: l
                }]),
                l > 1 && (b.push([p * l, {
                    op: "*",
                    a: p,
                    b: l
                }]),
                p % l === 0 && b.push([p / l, {
                    op: "/",
                    a: p,
                    b: l
                }]));
                for (const [h,N] of b) {
                    if (h <= 0)
                        continue;
                    const d = s.concat([N]);
                    if (i(h, d),
                    e.diff === 0 || (c(M.concat([h]), d),
                    e.diff === 0 || o <= 0))
                        return
                }
            }
    }
    return c(t.slice(), []),
    e
}
 function validateIslem(t, n, e) {
    const o = t.map(Number)
      , i = s => {
        const f = o.indexOf(s);
        return f < 0 ? !1 : (o.splice(f, 1),
        !0)
    }
    ;
    let c = null;
    for (const s of n || []) {
        const f = Number(s && s.a)
          , u = Number(s && s.b);
        if (!Number.isInteger(f) || !Number.isInteger(u))
            return {
                ok: !1
            };
        if (!i(f) || !i(u))
            return {
                ok: !1
            };
        let a;
        switch (s.op) {
        case "+":
            a = f + u;
            break;
        case "*":
            a = f * u;
            break;
        case "-":
            a = f - u;
            break;
        case "/":
            if (u === 0 || f % u !== 0)
                return {
                    ok: !1
                };
            a = f / u;
            break;
        default:
            return {
                ok: !1
            }
        }
        if (!Number.isInteger(a) || a <= 0)
            return {
                ok: !1
            };
        o.push(a),
        c = a
    }
    let r = c;
    if (e != null) {
        const s = Number(e);
        if (!Number.isInteger(s) || o.indexOf(s) < 0)
            return {
                ok: !1
            };
        r = s
    }
    return {
        ok: !0,
        result: r
    }
}
 function islemPoints(t, n) {
    if (n == null)
        return {
            points: 0,
            diff: null
        };
    const e = Math.abs(Number(t) - Number(n));
    let o = 0;
    return e === 0 ? o = 100 : e <= 5 ? o = 60 : e <= 10 && (o = 30),
    {
        points: o,
        diff: e
    }
}

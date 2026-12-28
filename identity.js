const gameStateKey = "world-of-words-state-v1"
  , authLink = "/oyun/kelime-oyunu/api/auth/link";
 const MAX_NAME_LENGTH = 40;
const nickNameTaken = "Nickname is already taken.";
function randomToken() {
    return typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, t => {
        const e = Math.random() * 16 | 0;
        return (t === "x" ? e : e & 3 | 8).toString(16)
    }
    )
}
function getRandomFormattedToken() {
    return `${randomToken()}.${randomToken()}`
}
function getGameStateFromLocalStorage() {
    try {
        const t = localStorage.getItem(gameStateKey);
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}
function d(t) {
    try {
        localStorage.setItem(gameStateKey, JSON.stringify(t))
    } catch {}
}
 function getIdentity() {
    const t = getGameStateFromLocalStorage() || {};
    let e = t.player;
    if (!e || !e.id || !e.syncToken) {
        const a = randomToken();
        e = {
            id: a,
            displayName: e && e.displayName || `Oyuncu ${a.slice(0, 4)}`,
            locale: "tr",
            authState: e && e.authState || "guest",
            inviteCode: e && e.inviteCode || a.slice(0, 6).toUpperCase(),
            syncToken: e && e.syncToken || getRandomFormattedToken(),
            createdAt: e && e.createdAt || new Date().toISOString()
        },
        d({
            ...t,
            locale: t.locale || "tr",
            player: e
        })
    }
    return {
        id: e.id,
        displayName: e.displayName,
        syncToken: e.syncToken,
        authState: e.authState || "guest"
    }
}
 function getDisplayName() {
    return getIdentity().displayName
}
 function hasLinkedName() {
    return getIdentity().authState === "linked"
}
function f(t, e) {
    const a = getGameStateFromLocalStorage() || {}
      , n = {
        ...a.player || {}
    };
    n.displayName = t,
    e && (n.authState = e),
    d({
        ...a,
        player: n
    })
}
 async function setUsername(t) {
    const e = (t || "").trim();
    if (!e)
        return {
            ok: !1,
            error: "Bir ad girin."
        };
    if (e.length > 40)
        return {
            ok: !1,
            error: "En fazla 40 karakter."
        };
    const a = getIdentity();
    let n;
    try {
        n = await fetch(authLink, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Site": "cumhuriyet",
                "X-Player-Id": a.id
            },
            body: JSON.stringify({
                playerId: a.id,
                syncToken: a.syncToken,
                displayName: e,
                locale: "tr"
            })
        })
    } catch {
        return {
            ok: !1,
            error: "Ba\u011Flant\u0131 hatas\u0131. Tekrar deneyin."
        }
    }
    if (n.ok) {
        const o = await n.json().catch( () => ({}))
          , c = o && o.player && o.player.displayName || e;
        return f(c, "linked"),
        {
            ok: !0,
            displayName: c
        }
    }
    const s = await n.json().catch( () => ({}))
      , r = s && s.error || "";
    return r === nickNameTaken ? {
        ok: !1,
        taken: !0
    } : n.status === 422 && r ? {
        ok: !1,
        error: r
    } : {
        ok: !1,
        error: r || "Ad kaydedilemedi."
    }
}

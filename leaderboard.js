 /**
 
 example submit score response from server : 
 
 {
    "ok": true,
    "mode": "zor",
    "setPoints": 0,
    "awarded": 0,
    "stars": 1,
    "streak": 1,
    "streakBonus": 0,
    "totalPoints": 2735,
    "gamesCount": 15,
    "bestScore": 319,
    "rank": 398,
    "rounds": [
        {
            "type": "kelime",
            "final": false,
            "points": 0,
            "detail": {
                "word": "",
                "len": 0,
                "valid": false,
                "joker": false
            }
        },
        {
            "type": "islem",
            "final": false,
            "points": 0,
            "detail": {
                "target": 202,
                "result": 100,
                "diff": 102
            }
        },
        {
            "type": "kelime",
            "final": false,
            "points": 0,
            "detail": {
                "word": "",
                "len": 0,
                "valid": false,
                "joker": false
            }
        },
        {
            "type": "islem",
            "final": false,
            "points": 0,
            "detail": {
                "target": 917,
                "result": 100,
                "diff": 817
            }
        },
        {
            "type": "kelime",
            "final": true,
            "points": 0,
            "detail": {
                "word": "",
                "len": 0,
                "valid": false,
                "joker": false
            }
        }
    ]
}
 
 */
 
 const defaultScoreResponse = {
    "ok": true,
    "setPoints": null,
    "awarded": "Non-calculated",
    "streak": "Non-calculated",
    "streakBonus": "Non-calculated",
    "totalPoints": "Non-calculated",
    "gamesCount": null,
    "bestScore": null,
    "rank": "Non-calculated",
	"rounds" : null
};
 
 async function submitSet(a) {
    try {
        /*const t = JSON.stringify(a);
        for (let e = 0; e < 3; e++) {
            const n = await fetch("./api/score", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: t
            })
              , o = await n.json().catch( () => ({}));
            if (!(n.status === 409 && o.code === "SCORE_CONFLICT" && e < 2))
                return n.ok ? o : {
                    ok: !1,
                    status: n.status,
                    code: o.code
                }
        }*/
		
		const n = defaultScoreResponse;
		n.mode = a.mode;
		
		return n;
    } catch (t) {
        return {
            ok: !1,
            error: String(t && t.message || t)
        }
    }
}
 async function fetchLeaderboard(a) {
    try {
        const t = a ? `?playerId=${encodeURIComponent(a)}` : ""
          , e = await fetch(`./api/leaderboard${t}`, {
            headers: {
                Accept: "application/json"
            }
        });
        return e.ok ? await e.json() : {
            entries: [],
            me: null,
            total: 0
        }
    } catch {
        return {
            entries: [],
            me: null,
            total: 0
        }
    }
}

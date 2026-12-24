export const id = 8;
export const ids = [8];
export const modules = {
  7989: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => Gi,
      j: () => Pi,
      m: () => mi,
      o: () => Di,
      q: () => Zi
    });
    var ei = Ui(1771),
      Ri = Ui(7992);
    const Wi = "skyblock_hub";

    function mi() {
      var ii;
      const ui = (0, ei.b)();
      return ui.gameNameWithVariation !== Wi || null === ui.websocketUrl ? null : `${ui.websocketUrl} ${null!==(ii=ui.lobbyName)&&void 0!==ii?ii:""}`
    }
    const li = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gi = "other",
      Ii = new Map;
    let vi = null,
      Si = new Map;

    function Pi() {
      Ii.clear(), vi = null
    }

    function Di(ii, ui, Ui, ei) {
      var Wi, Pi;
      const Di = mi();
      if (null === Di) return;
      Di !== vi && (Ii.clear(), vi = Di);
      const Zi = (0, Ri.n)(ii, {}),
        Xi = "string" === typeof Zi.opts ? Zi.opts : null,
        Qi = "string" === typeof Zi.top ? Zi.top : null,
        zi = JSON.stringify(null !== (Wi = Zi.around) && void 0 !== Wi ? Wi : null),
        Yi = function(ii) {
          var ui;
          const Ui = null === (ui = (0, Ri.n)(ii, null)) || void 0 === ui ? void 0 : ui.leaderboard;
          return "string" === typeof Ui ? Ui : ""
        }(Xi),
        di = null !== (Pi = li.get(Yi)) && void 0 !== Pi ? Pi : Gi;
      let si = Si.get(di);
      void 0 === si && (si = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Si.set(di, si)), si.rasters++, si.pixels += ui * Ui, si.ms += ei;
      const Oi = Ii.get(Yi);
      void 0 === Oi ? si.first++ : Oi.text === ii ? si.same++ : Oi.top !== Qi ? si.top++ : Oi.around !== zi ? si.around++ : si.opts++, Ii.set(Yi, {
        text: ii,
        top: Qi,
        around: zi
      })
    }

    function Zi() {
      const ii = Si;
      return Si = new Map, ii
    }
  },
  7981: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startBoardRasterDebug: () => Xi
    });
    var ei = Ui(7989);
    const Ri = 6e4,
      Wi = 5,
      mi = [...ei.e.values(), ei.h];
    var li = Ui(1653);
    const Gi = 1e3,
      Ii = [];
    let vi = 0,
      Si = 0,
      Pi = 0,
      Di = 0,
      Zi = !1;

    function Xi() {
      (0, li.u)() && (0, li.B)((() => {
        zi(), Yi()
      })), Di = Date.now(), document.addEventListener("visibilitychange", (() => {
        Zi ||= document.hidden
      })), setInterval(Qi, Gi)
    }

    function Qi() {
      const ii = Date.now(),
        ui = Math.max(0, ii - Di);
      Di = ii;
      const Ui = Zi || document.hidden;
      if (Zi = document.hidden, null === (0, ei.m)()) return zi(), void(0, ei.j)();
      Si += ui, Ui && (Pi += ui), Si >= Ri && zi()
    }

    function zi() {
      const ii = (0, ei.q)();
      if (0 === ii.size && (0 === Si || Pi >= Si)) return Si = 0, void(Pi = 0);
      const ui = function(ii) {
        let {
          minute: ui,
          hubMs: Ui,
          hiddenMs: ei,
          counts: Ri
        } = ii;
        const Wi = [`boards v1 min=${ui} hubS=${Math.round(Ui/1e3)} hidS=${Math.round(ei/1e3)}`];
        for (const li of mi) {
          const ii = Ri.get(li);
          if (void 0 === ii || 0 === ii.rasters) continue;
          const ui = (ii.pixels / 1e6).toFixed(1);
          Wi.push(`${li}=${ii.rasters}/${ii.first}/${ii.same}/${ii.top}/${ii.around}/${ii.opts}/${ui}/${Math.round(ii.ms)}`)
        }
        return 1 === Wi.length && Wi.push("none"), Wi.join(" ")
      }({
        minute: vi,
        hubMs: Si,
        hiddenMs: Pi,
        counts: ii
      });
      vi++, Si = 0, Pi = 0, (0, li.u)() ? (Ii.push(ui), Ii.length >= Wi && Yi()) : (0, li.m)("boards", ui)
    }

    function Yi() {
      for (const ii of Ii.splice(0))(0, li.m)("boards", ii)
    }
  },
  7992: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Zi,
      j: () => Pi,
      n: () => vi,
      q: () => Si
    });
    var ei = Ui(3983),
      Ri = Ui(171);
    const Wi = 1024,
      mi = 1536,
      li = 2 * ei.i + 1,
      Gi = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Ii = 1.5;

    function vi(ii, ui, Ui) {
      if ("string" !== typeof ii) return ui;
      try {
        const Ui = JSON.parse(ii);
        return Ui && "object" === typeof Ui ? Ui : ui
      } catch (ei) {
        return void 0 !== Ui && console.error(`Couldn't parse ${Ui}`, ei), ui
      }
    }

    function Si(ii) {
      return vi(ii, null, "a leaderboard's rows")
    }

    function Pi(ii, ui) {
      var Ui, ei;
      return null !== ui && void 0 !== ui ? ui : {
        status: null !== (Ui = ii.status) && void 0 !== Ui ? Ui : "loading",
        entries: null !== (ei = ii.entries) && void 0 !== ei ? ei : []
      }
    }

    function Di(ii, ui) {
      return "number" === typeof ii && Number.isFinite(ii) && ii > 0 ? ii : ui
    }

    function Zi(ii, ui) {
      const Ui = Di(ii.size, 1);
      let ei = Di(ii.width, Di(2.5 * Ui, 2.5)),
        Ri = Di(ii.height, Di(3.75 * Ui, 3.75));
      Number.isFinite(Wi * Ri / ei) && Number.isFinite(mi * ei / Ri) || (ei = 2.5, Ri = 3.75);
      const li = Ri / ei,
        Gi = Math.max(1, Math.min(Wi, ui / li));
      return {
        width: ei,
        height: Ri,
        layoutWidth: Math.max(Wi, mi / li),
        layoutHeight: Math.max(mi, Wi * li),
        pixelWidth: Math.round(Gi),
        pixelHeight: Math.round(Math.max(1, Math.min(ui, Gi * li)))
      }
    }

    function Xi(ii, ui, Ui, mi, vi, Si) {
      ii.setTransform(1, 0, 0, 1, 0, 0), ii.fillStyle = Ri.v.defaultNameTagBackground, ii.fillRect(0, 0, ui, Ui), ii.scale(ui / mi.layoutWidth, Ui / mi.layoutHeight), ii.translate((mi.layoutWidth - Wi) / 2, 0),
        function(ii, ui, Ui, Wi) {
          var mi, vi, Si, Pi;
          const {
            top: Di,
            around: Zi,
            showPlayerText: Xi,
            localPlayerDbId: Yi
          } = Ui, {
            whiteUiText: di,
            grayUiText: si,
            yellowUiText: Oi
          } = Ri.v;
          ii.textBaseline = "middle";
          const ti = function(ui, Ui, ei, Ri, Wi, mi) {
              let li = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ii.font = `bold ${Ri}px 'Jetbrains Mono', monospace`, ii.fillStyle = Wi, ii.textAlign = li;
              let Gi = ui.replace(/[\r\n\t]/g, " ");
              if (ii.measureText(Gi).width > mi) {
                for (; Gi.length > 0 && ii.measureText(`${Gi}\u2026`).width > mi;) Gi = Gi.slice(0, -1);
                Gi += "\u2026"
              }
              ii.fillText(Gi, Ui, ei)
            },
            Ti = ui => {
              ii.fillStyle = di, ii.globalAlpha = .15, ii.fillRect(24, ui, 976, 2), ii.globalAlpha = 1
            },
            qi = null === Yi ? null : (0, Ri.jc)(Yi),
            gi = ii => null !== qi && ii.playerHash === qi,
            ri = Qi(Di.entries, ei.l),
            ki = "ready" === Di.status && ri.length > 0,
            ji = null === Zi ? [] : Qi(Zi.entries, li),
            ni = ri.some(gi),
            Vi = null === Zi ? null : function(ii) {
              const ui = ii;
              if (!ui || !Number.isFinite(ui.rank) || !Number.isFinite(ui.tied) || !Number.isFinite(ui.total)) return null;
              return ui
            }(Zi.standing),
            Hi = ji.find(gi),
            Ei = ri.find(gi),
            fi = null === Vi || void 0 === Hi ? null : {
              value: Hi.value,
              rank: Vi.rank
            },
            Ni = zi(ri, void 0 === Ei || Ei.value === (null === fi || void 0 === fi ? void 0 : fi.value) ? fi : null),
            yi = zi(ji, fi),
            Ki = (ii, ui) => {
              const Ui = ii.findIndex(gi);
              return Ui >= 0 ? ui[Ui] : null
            },
            ci = null !== (mi = null !== (vi = null === Vi || void 0 === Vi ? void 0 : Vi.rank) && void 0 !== vi ? vi : Ki(ji, yi)) && void 0 !== mi ? mi : Ki(ri, Ni);
          ii.font = "bold 34px 'Jetbrains Mono', monospace";
          const oi = [...ki ? Ni : [], ...ni ? [] : yi],
            Fi = Math.min(280, Math.max(0, ...oi.map((ui => ii.measureText(Gi.format(ui)).width)))),
            xi = Fi <= 80,
            ai = xi ? 80 : 32 + Fi,
            Ai = xi ? 148 : ai + 28,
            Mi = 660 - Ai;
          ti(`TOP ${ei.l}  /  ALL TIME`, 24, 52, 28, si, 976), ti(Xi ? String(null !== (Si = ui.title) && void 0 !== Si ? Si : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, di, 976), ti("RANK", 32, 174, 28, si, Ai - 40), ti("PLAYER", Ai, 174, 28, si, Mi), ti(Xi ? String(null !== (Pi = ui.scoreLabel) && void 0 !== Pi ? Pi : "Score").slice(0, 24) : "Score", 992, 174, 28, si, 304, "right"), Ti(202);
          const bi = (Wi - 232) / (ei.l + Ii + li),
            Ji = 208 + ei.l * bi,
            wi = Ji + Ii * bi,
            Bi = (ui, Ui, ei, Ri) => {
              const Wi = gi(ui);
              ii.fillStyle = Wi ? Oi : di, ii.globalAlpha = Wi ? .15 : Ri ? .035 : 0, ii.fillRect(24, ei - bi / 2 + 1, 976, bi - 2), ii.globalAlpha = 1;
              const mi = Wi ? Oi : di;
              ti(Gi.format(Ui), ai, ei, 34, mi, xi ? 80 : Fi, xi ? "center" : "right"), ti(Xi ? String(ui.name).slice(0, 64) : "Player", Ai, ei, 34, mi, Mi);
              const li = Gi.format(ui.value);
              ti(ii.measureText(li).width > 304 ? ui.value.toExponential(6) : li, 992, ei, 34, mi, 304, "right")
            };
          if (ki)
            for (const [ei, Ri] of ri.entries()) Bi(Ri, Ni[ei], 208 + (ei + .5) * bi, ei % 2 === 0);
          else {
            const ii = "error" === Di.status,
              ui = ii ? "Couldn't load leaderboard" : "ready" === Di.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ui = ii ? "Trying again shortly" : "ready" === Di.status ? "Be the first on the board!" : "Fetching the top players",
              ei = (208 + Ji) / 2;
            ti(ui, 512, ei - 28, 40, ii ? Ri.v.redUiText : di, 960, "center"), ti(Ui, 512, ei + 27, 30, si, 960, "center")
          }
          const Li = Ji + Ii * bi / 2;
          if (null === ci) Ti(Li);
          else {
            const ui = null === Vi ? 0 : Vi.tied - 1,
              Ui = `YOUR RANK #${Gi.format(ci)}${null===Vi?"":` of ${Gi.format(Vi.total)}`}`;
            ii.font = "bold 36px 'Jetbrains Mono', monospace";
            const ei = Math.max(20, Math.min(36, Math.floor(34560 / ii.measureText(Ui).width)));
            ti(Ui, 512, Li - (ui > 0 ? 15 : 0), ei, Oi, 960, "center"), ui > 0 && ti(`Tied with ${Gi.format(ui)} other${1===ui?"":"s"}`, 512, Li + 24, 24, si, 960, "center")
          }
          if (null === Zi) return;
          const Ci = wi + li * bi / 2;
          if (ni) ti(`You're in the top ${ei.l}!`, 512, Ci, 40, Oi, 960, "center");
          else if (0 === ji.length) ti("You're not on this board yet", 512, Ci, 34, si, 960, "center");
          else
            for (const [ei, Ri] of ji.entries()) Bi(Ri, yi[ei], wi + (ei + .5) * bi, ei % 2 === 0)
        }(ii, vi, Si, mi.layoutHeight)
    }

    function Qi(ii, ui) {
      return Array.isArray(ii) ? ii.slice(0, ui).filter((ii => ii && Number.isFinite(ii.rank) && Number.isFinite(ii.value))) : []
    }

    function zi(ii, ui) {
      const Ui = [];
      let ei = !1;
      return ii.forEach(((Ri, Wi) => {
        if (null !== ui && Ri.value === ui.value) return void Ui.push(ui.rank);
        const mi = Wi > 0 && Ri.value === ii[Wi - 1].value;
        mi || (ei = 0 === Wi && 1 !== Ri.rank), Ui.push(mi && !ei ? Ui[Wi - 1] : Ri.rank)
      })), Ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
export const id = 8;
export const ids = [8];
export const modules = {
  8430: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Pm,
      h: () => bm,
      l: () => Dm,
      o: () => am,
      s: () => km
    });
    var dm = Um(1762),
      xm = Um(8435);
    const Am = "skyblock_hub";

    function Dm() {
      var mm;
      const Hm = (0, dm.b)();
      return Hm.gameNameWithVariation !== Am || null === Hm.websocketUrl ? null : `${Hm.websocketUrl} ${null!==(mm=Hm.lobbyName)&&void 0!==mm?mm:""}`
    }
    const Bm = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Pm = "other",
      Lm = new Map;
    let Fm = null,
      hm = new Map;

    function bm() {
      Lm.clear(), Fm = null
    }

    function am(mm, Hm, Um, dm) {
      var Am, bm;
      const am = Dm();
      if (null === am) return;
      am !== Fm && (Lm.clear(), Fm = am);
      const km = (0, xm.l)(mm, {}),
        Rm = "string" === typeof km.opts ? km.opts : null,
        lm = "string" === typeof km.top ? km.top : null,
        Im = JSON.stringify(null !== (Am = km.around) && void 0 !== Am ? Am : null),
        Nm = function(mm) {
          var Hm;
          const Um = null === (Hm = (0, xm.l)(mm, null)) || void 0 === Hm ? void 0 : Hm.leaderboard;
          return "string" === typeof Um ? Um : ""
        }(Rm),
        sm = null !== (bm = Bm.get(Nm)) && void 0 !== bm ? bm : Pm;
      let pm = hm.get(sm);
      void 0 === pm && (pm = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, hm.set(sm, pm)), pm.rasters++, pm.pixels += Hm * Um, pm.ms += dm;
      const Mm = Lm.get(Nm);
      void 0 === Mm ? pm.first++ : Mm.text === mm ? pm.same++ : Mm.top !== lm ? pm.top++ : Mm.around !== Im ? pm.around++ : pm.opts++, Lm.set(Nm, {
        text: mm,
        top: lm,
        around: Im
      })
    }

    function km() {
      const mm = hm;
      return hm = new Map, mm
    }
  },
  8428: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startBoardRasterDebug: () => Rm
    });
    var dm = Um(8430);
    const xm = 6e4,
      Am = 5,
      Dm = [...dm.b.values(), dm.e];
    var Bm = Um(2342);
    const Pm = 1e3,
      Lm = [];
    let Fm = 0,
      hm = 0,
      bm = 0,
      am = 0,
      km = !1;

    function Rm() {
      (0, Bm.s)() && (0, Bm.C)((() => {
        Im(), Nm()
      })), am = Date.now(), document.addEventListener("visibilitychange", (() => {
        km ||= document.hidden
      })), setInterval(lm, Pm)
    }

    function lm() {
      const mm = Date.now(),
        Hm = Math.max(0, mm - am);
      am = mm;
      const Um = km || document.hidden;
      if (km = document.hidden, null === (0, dm.l)()) return Im(), void(0, dm.h)();
      hm += Hm, Um && (bm += Hm), hm >= xm && Im()
    }

    function Im() {
      const mm = (0, dm.s)();
      if (0 === mm.size && (0 === hm || bm >= hm)) return hm = 0, void(bm = 0);
      const Hm = function(mm) {
        let {
          minute: Hm,
          hubMs: Um,
          hiddenMs: dm,
          counts: xm
        } = mm;
        const Am = [`boards v1 min=${Hm} hubS=${Math.round(Um/1e3)} hidS=${Math.round(dm/1e3)}`];
        for (const Bm of Dm) {
          const mm = xm.get(Bm);
          if (void 0 === mm || 0 === mm.rasters) continue;
          const Hm = (mm.pixels / 1e6).toFixed(1);
          Am.push(`${Bm}=${mm.rasters}/${mm.first}/${mm.same}/${mm.top}/${mm.around}/${mm.opts}/${Hm}/${Math.round(mm.ms)}`)
        }
        return 1 === Am.length && Am.push("none"), Am.join(" ")
      }({
        minute: Fm,
        hubMs: hm,
        hiddenMs: bm,
        counts: mm
      });
      Fm++, hm = 0, bm = 0, (0, Bm.s)() ? (Lm.push(Hm), Lm.length >= Am && Nm()) : (0, Bm.j)("boards", Hm)
    }

    function Nm() {
      for (const mm of Lm.splice(0))(0, Bm.j)("boards", mm)
    }
  },
  8435: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      f: () => km,
      h: () => bm,
      l: () => Fm,
      o: () => hm
    });
    var dm = Um(4714),
      xm = Um(151);
    const Am = 1024,
      Dm = 1536,
      Bm = 2 * dm.f + 1,
      Pm = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Lm = 1.5;

    function Fm(mm, Hm, Um) {
      if ("string" !== typeof mm) return Hm;
      try {
        const Um = JSON.parse(mm);
        return Um && "object" === typeof Um ? Um : Hm
      } catch (dm) {
        return void 0 !== Um && console.error(`Couldn't parse ${Um}`, dm), Hm
      }
    }

    function hm(mm) {
      return Fm(mm, null, "a leaderboard's rows")
    }

    function bm(mm, Hm) {
      var Um, dm;
      return null !== Hm && void 0 !== Hm ? Hm : {
        status: null !== (Um = mm.status) && void 0 !== Um ? Um : "loading",
        entries: null !== (dm = mm.entries) && void 0 !== dm ? dm : []
      }
    }

    function am(mm, Hm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? mm : Hm
    }

    function km(mm, Hm) {
      const Um = am(mm.size, 1);
      let dm = am(mm.width, am(2.5 * Um, 2.5)),
        xm = am(mm.height, am(3.75 * Um, 3.75));
      Number.isFinite(Am * xm / dm) && Number.isFinite(Dm * dm / xm) || (dm = 2.5, xm = 3.75);
      const Bm = xm / dm,
        Pm = Math.max(1, Math.min(Am, Hm / Bm));
      return {
        width: dm,
        height: xm,
        layoutWidth: Math.max(Am, Dm / Bm),
        layoutHeight: Math.max(Dm, Am * Bm),
        pixelWidth: Math.round(Pm),
        pixelHeight: Math.round(Math.max(1, Math.min(Hm, Pm * Bm)))
      }
    }

    function Rm(mm, Hm, Um, Dm, Fm, hm) {
      mm.setTransform(1, 0, 0, 1, 0, 0), mm.fillStyle = xm.q.defaultNameTagBackground, mm.fillRect(0, 0, Hm, Um), mm.scale(Hm / Dm.layoutWidth, Um / Dm.layoutHeight), mm.translate((Dm.layoutWidth - Am) / 2, 0),
        function(mm, Hm, Um, Am) {
          var Dm, Fm, hm, bm;
          const {
            top: am,
            around: km,
            showPlayerText: Rm,
            localPlayerDbId: Nm
          } = Um, {
            whiteUiText: sm,
            grayUiText: pm,
            yellowUiText: Mm
          } = xm.q;
          mm.textBaseline = "middle";
          const Km = function(Hm, Um, dm, xm, Am, Dm) {
              let Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              mm.font = `bold ${xm}px 'Jetbrains Mono', monospace`, mm.fillStyle = Am, mm.textAlign = Bm;
              let Pm = Hm.replace(/[\r\n\t]/g, " ");
              if (mm.measureText(Pm).width > Dm) {
                for (; Pm.length > 0 && mm.measureText(`${Pm}\u2026`).width > Dm;) Pm = Pm.slice(0, -1);
                Pm += "\u2026"
              }
              mm.fillText(Pm, Um, dm)
            },
            Qm = Hm => {
              mm.fillStyle = sm, mm.globalAlpha = .15, mm.fillRect(24, Hm, 976, 2), mm.globalAlpha = 1
            },
            qm = null === Nm ? null : (0, xm.ac)(Nm),
            cm = mm => null !== qm && mm.playerHash === qm,
            Xm = lm(am.entries, dm.h),
            tm = "ready" === am.status && Xm.length > 0,
            jm = null === km ? [] : lm(km.entries, Bm),
            Zm = Xm.some(cm),
            Cm = null === km ? null : function(mm) {
              const Hm = mm;
              if (!Hm || !Number.isFinite(Hm.rank) || !Number.isFinite(Hm.tied) || !Number.isFinite(Hm.total)) return null;
              return Hm
            }(km.standing),
            nm = jm.find(cm),
            om = Xm.find(cm),
            zm = null === Cm || void 0 === nm ? null : {
              value: nm.value,
              rank: Cm.rank
            },
            Jm = Im(Xm, void 0 === om || om.value === (null === zm || void 0 === zm ? void 0 : zm.value) ? zm : null),
            um = Im(jm, zm),
            Tm = (mm, Hm) => {
              const Um = mm.findIndex(cm);
              return Um >= 0 ? Hm[Um] : null
            },
            em = null !== (Dm = null !== (Fm = null === Cm || void 0 === Cm ? void 0 : Cm.rank) && void 0 !== Fm ? Fm : Tm(jm, um)) && void 0 !== Dm ? Dm : Tm(Xm, Jm);
          mm.font = "bold 34px 'Jetbrains Mono', monospace";
          const Sm = [...tm ? Jm : [], ...Zm ? [] : um],
            rm = Math.min(280, Math.max(0, ...Sm.map((Hm => mm.measureText(Pm.format(Hm)).width)))),
            gm = rm <= 80,
            ym = gm ? 80 : 32 + rm,
            Em = gm ? 148 : ym + 28,
            Vm = 660 - Em;
          Km(`TOP ${dm.h}  /  ALL TIME`, 24, 52, 28, pm, 976), Km(Rm ? String(null !== (hm = Hm.title) && void 0 !== hm ? hm : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, sm, 976), Km("RANK", 32, 174, 28, pm, Em - 40), Km("PLAYER", Em, 174, 28, pm, Vm), Km(Rm ? String(null !== (bm = Hm.scoreLabel) && void 0 !== bm ? bm : "Score").slice(0, 24) : "Score", 992, 174, 28, pm, 304, "right"), Qm(202);
          const Wm = (Am - 232) / (dm.h + Lm + Bm),
            Om = 208 + dm.h * Wm,
            fm = Om + Lm * Wm,
            Gm = (Hm, Um, dm, xm) => {
              const Am = cm(Hm);
              mm.fillStyle = Am ? Mm : sm, mm.globalAlpha = Am ? .15 : xm ? .035 : 0, mm.fillRect(24, dm - Wm / 2 + 1, 976, Wm - 2), mm.globalAlpha = 1;
              const Dm = Am ? Mm : sm;
              Km(Pm.format(Um), ym, dm, 34, Dm, gm ? 80 : rm, gm ? "center" : "right"), Km(Rm ? String(Hm.name).slice(0, 64) : "Player", Em, dm, 34, Dm, Vm);
              const Bm = Pm.format(Hm.value);
              Km(mm.measureText(Bm).width > 304 ? Hm.value.toExponential(6) : Bm, 992, dm, 34, Dm, 304, "right")
            };
          if (tm)
            for (const [dm, xm] of Xm.entries()) Gm(xm, Jm[dm], 208 + (dm + .5) * Wm, dm % 2 === 0);
          else {
            const mm = "error" === am.status,
              Hm = mm ? "Couldn't load leaderboard" : "ready" === am.status ? "No scores yet" : "Loading leaderboard\u2026",
              Um = mm ? "Trying again shortly" : "ready" === am.status ? "Be the first on the board!" : "Fetching the top players",
              dm = (208 + Om) / 2;
            Km(Hm, 512, dm - 28, 40, mm ? xm.q.redUiText : sm, 960, "center"), Km(Um, 512, dm + 27, 30, pm, 960, "center")
          }
          const wm = Om + Lm * Wm / 2;
          if (null === em) Qm(wm);
          else {
            const Hm = null === Cm ? 0 : Cm.tied - 1,
              Um = `YOUR RANK #${Pm.format(em)}${null===Cm?"":` of ${Pm.format(Cm.total)}`}`;
            mm.font = "bold 36px 'Jetbrains Mono', monospace";
            const dm = Math.max(20, Math.min(36, Math.floor(34560 / mm.measureText(Um).width)));
            Km(Um, 512, wm - (Hm > 0 ? 15 : 0), dm, Mm, 960, "center"), Hm > 0 && Km(`Tied with ${Pm.format(Hm)} other${1===Hm?"":"s"}`, 512, wm + 24, 24, pm, 960, "center")
          }
          if (null === km) return;
          const Ym = fm + Bm * Wm / 2;
          if (Zm) Km(`You're in the top ${dm.h}!`, 512, Ym, 40, Mm, 960, "center");
          else if (0 === jm.length) Km("You're not on this board yet", 512, Ym, 34, pm, 960, "center");
          else
            for (const [dm, xm] of jm.entries()) Gm(xm, um[dm], fm + (dm + .5) * Wm, dm % 2 === 0)
        }(mm, Fm, hm, Dm.layoutHeight)
    }

    function lm(mm, Hm) {
      return Array.isArray(mm) ? mm.slice(0, Hm).filter((mm => mm && Number.isFinite(mm.rank) && Number.isFinite(mm.value))) : []
    }

    function Im(mm, Hm) {
      const Um = [];
      let dm = !1;
      return mm.forEach(((xm, Am) => {
        if (null !== Hm && xm.value === Hm.value) return void Um.push(Hm.rank);
        const Dm = Am > 0 && xm.value === mm[Am - 1].value;
        Dm || (dm = 0 === Am && 1 !== xm.rank), Um.push(Dm && !dm ? Um[Am - 1] : xm.rank)
      })), Um
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
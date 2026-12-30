export const id = 8;
export const ids = [8];
export const modules = {
  8415: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => Ym,
      i: () => em,
      m: () => nm,
      n: () => Fm,
      q: () => bm
    });
    var am = Qm(1747),
      Xm = Qm(8420);
    const Om = "skyblock_hub";

    function nm() {
      var mm;
      const xm = (0, am.e)();
      return xm.gameNameWithVariation !== Om || null === xm.websocketUrl ? null : `${xm.websocketUrl} ${null!==(mm=xm.lobbyName)&&void 0!==mm?mm:""}`
    }
    const gm = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Ym = "other",
      cm = new Map;
    let Km = null,
      ym = new Map;

    function em() {
      cm.clear(), Km = null
    }

    function Fm(mm, xm, Qm, am) {
      var Om, em;
      const Fm = nm();
      if (null === Fm) return;
      Fm !== Km && (cm.clear(), Km = Fm);
      const bm = (0, Xm.l)(mm, {}),
        Vm = "string" === typeof bm.opts ? bm.opts : null,
        Dm = "string" === typeof bm.top ? bm.top : null,
        um = JSON.stringify(null !== (Om = bm.around) && void 0 !== Om ? Om : null),
        Pm = function(mm) {
          var xm;
          const Qm = null === (xm = (0, Xm.l)(mm, null)) || void 0 === xm ? void 0 : xm.leaderboard;
          return "string" === typeof Qm ? Qm : ""
        }(Vm),
        tm = null !== (em = gm.get(Pm)) && void 0 !== em ? em : Ym;
      let Jm = ym.get(tm);
      void 0 === Jm && (Jm = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, ym.set(tm, Jm)), Jm.rasters++, Jm.pixels += xm * Qm, Jm.ms += am;
      const Am = cm.get(Pm);
      void 0 === Am ? Jm.first++ : Am.text === mm ? Jm.same++ : Am.top !== Dm ? Jm.top++ : Am.around !== um ? Jm.around++ : Jm.opts++, cm.set(Pm, {
        text: mm,
        top: Dm,
        around: um
      })
    }

    function bm() {
      const mm = ym;
      return ym = new Map, mm
    }
  },
  8409: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startBoardRasterDebug: () => Vm
    });
    var am = Qm(8415);
    const Xm = 6e4,
      Om = 5,
      nm = [...am.d.values(), am.f];
    var gm = Qm(2338);
    const Ym = 1e3,
      cm = [];
    let Km = 0,
      ym = 0,
      em = 0,
      Fm = 0,
      bm = !1;

    function Vm() {
      (0, gm.q)() && (0, gm.x)((() => {
        um(), Pm()
      })), Fm = Date.now(), document.addEventListener("visibilitychange", (() => {
        bm ||= document.hidden
      })), setInterval(Dm, Ym)
    }

    function Dm() {
      const mm = Date.now(),
        xm = Math.max(0, mm - Fm);
      Fm = mm;
      const Qm = bm || document.hidden;
      if (bm = document.hidden, null === (0, am.m)()) return um(), void(0, am.i)();
      ym += xm, Qm && (em += xm), ym >= Xm && um()
    }

    function um() {
      const mm = (0, am.q)();
      if (0 === mm.size && (0 === ym || em >= ym)) return ym = 0, void(em = 0);
      const xm = function(mm) {
        let {
          minute: xm,
          hubMs: Qm,
          hiddenMs: am,
          counts: Xm
        } = mm;
        const Om = [`boards v1 min=${xm} hubS=${Math.round(Qm/1e3)} hidS=${Math.round(am/1e3)}`];
        for (const gm of nm) {
          const mm = Xm.get(gm);
          if (void 0 === mm || 0 === mm.rasters) continue;
          const xm = (mm.pixels / 1e6).toFixed(1);
          Om.push(`${gm}=${mm.rasters}/${mm.first}/${mm.same}/${mm.top}/${mm.around}/${mm.opts}/${xm}/${Math.round(mm.ms)}`)
        }
        return 1 === Om.length && Om.push("none"), Om.join(" ")
      }({
        minute: Km,
        hubMs: ym,
        hiddenMs: em,
        counts: mm
      });
      Km++, ym = 0, em = 0, (0, gm.q)() ? (cm.push(xm), cm.length >= Om && Pm()) : (0, gm.j)("boards", xm)
    }

    function Pm() {
      for (const mm of cm.splice(0))(0, gm.j)("boards", mm)
    }
  },
  8420: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      g: () => bm,
      k: () => em,
      l: () => Km,
      n: () => ym
    });
    var am = Qm(4797),
      Xm = Qm(135);
    const Om = 1024,
      nm = 1536,
      gm = 2 * am.i + 1,
      Ym = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      cm = 1.5;

    function Km(mm, xm, Qm) {
      if ("string" !== typeof mm) return xm;
      try {
        const Qm = JSON.parse(mm);
        return Qm && "object" === typeof Qm ? Qm : xm
      } catch (am) {
        return void 0 !== Qm && console.error(`Couldn't parse ${Qm}`, am), xm
      }
    }

    function ym(mm) {
      return Km(mm, null, "a leaderboard's rows")
    }

    function em(mm, xm) {
      var Qm, am;
      return null !== xm && void 0 !== xm ? xm : {
        status: null !== (Qm = mm.status) && void 0 !== Qm ? Qm : "loading",
        entries: null !== (am = mm.entries) && void 0 !== am ? am : []
      }
    }

    function Fm(mm, xm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? mm : xm
    }

    function bm(mm, xm) {
      const Qm = Fm(mm.size, 1);
      let am = Fm(mm.width, Fm(2.5 * Qm, 2.5)),
        Xm = Fm(mm.height, Fm(3.75 * Qm, 3.75));
      Number.isFinite(Om * Xm / am) && Number.isFinite(nm * am / Xm) || (am = 2.5, Xm = 3.75);
      const gm = Xm / am,
        Ym = Math.max(1, Math.min(Om, xm / gm));
      return {
        width: am,
        height: Xm,
        layoutWidth: Math.max(Om, nm / gm),
        layoutHeight: Math.max(nm, Om * gm),
        pixelWidth: Math.round(Ym),
        pixelHeight: Math.round(Math.max(1, Math.min(xm, Ym * gm)))
      }
    }

    function Vm(mm, xm, Qm, nm, Km, ym) {
      mm.setTransform(1, 0, 0, 1, 0, 0), mm.fillStyle = Xm.s.defaultNameTagBackground, mm.fillRect(0, 0, xm, Qm), mm.scale(xm / nm.layoutWidth, Qm / nm.layoutHeight), mm.translate((nm.layoutWidth - Om) / 2, 0),
        function(mm, xm, Qm, Om) {
          var nm, Km, ym, em;
          const {
            top: Fm,
            around: bm,
            showPlayerText: Vm,
            localPlayerDbId: Pm
          } = Qm, {
            whiteUiText: tm,
            grayUiText: Jm,
            yellowUiText: Am
          } = Xm.s;
          mm.textBaseline = "middle";
          const Zm = function(xm, Qm, am, Xm, Om, nm) {
              let gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              mm.font = `bold ${Xm}px 'Jetbrains Mono', monospace`, mm.fillStyle = Om, mm.textAlign = gm;
              let Ym = xm.replace(/[\r\n\t]/g, " ");
              if (mm.measureText(Ym).width > nm) {
                for (; Ym.length > 0 && mm.measureText(`${Ym}\u2026`).width > nm;) Ym = Ym.slice(0, -1);
                Ym += "\u2026"
              }
              mm.fillText(Ym, Qm, am)
            },
            km = xm => {
              mm.fillStyle = tm, mm.globalAlpha = .15, mm.fillRect(24, xm, 976, 2), mm.globalAlpha = 1
            },
            om = null === Pm ? null : (0, Xm.Rb)(Pm),
            Sm = mm => null !== om && mm.playerHash === om,
            Tm = Dm(Fm.entries, am.j),
            rm = "ready" === Fm.status && Tm.length > 0,
            dm = null === bm ? [] : Dm(bm.entries, gm),
            sm = Tm.some(Sm),
            Gm = null === bm ? null : function(mm) {
              const xm = mm;
              if (!xm || !Number.isFinite(xm.rank) || !Number.isFinite(xm.tied) || !Number.isFinite(xm.total)) return null;
              return xm
            }(bm.standing),
            fm = dm.find(Sm),
            hm = Tm.find(Sm),
            Um = null === Gm || void 0 === fm ? null : {
              value: fm.value,
              rank: Gm.rank
            },
            Nm = um(Tm, void 0 === hm || hm.value === (null === Um || void 0 === Um ? void 0 : Um.value) ? Um : null),
            wm = um(dm, Um),
            Im = (mm, xm) => {
              const Qm = mm.findIndex(Sm);
              return Qm >= 0 ? xm[Qm] : null
            },
            Em = null !== (nm = null !== (Km = null === Gm || void 0 === Gm ? void 0 : Gm.rank) && void 0 !== Km ? Km : Im(dm, wm)) && void 0 !== nm ? nm : Im(Tm, Nm);
          mm.font = "bold 34px 'Jetbrains Mono', monospace";
          const Bm = [...rm ? Nm : [], ...sm ? [] : wm],
            pm = Math.min(280, Math.max(0, ...Bm.map((xm => mm.measureText(Ym.format(xm)).width)))),
            lm = pm <= 80,
            Mm = lm ? 80 : 32 + pm,
            im = lm ? 148 : Mm + 28,
            Wm = 660 - im;
          Zm(`TOP ${am.j}  /  ALL TIME`, 24, 52, 28, Jm, 976), Zm(Vm ? String(null !== (ym = xm.title) && void 0 !== ym ? ym : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, tm, 976), Zm("RANK", 32, 174, 28, Jm, im - 40), Zm("PLAYER", im, 174, 28, Jm, Wm), Zm(Vm ? String(null !== (em = xm.scoreLabel) && void 0 !== em ? em : "Score").slice(0, 24) : "Score", 992, 174, 28, Jm, 304, "right"), km(202);
          const jm = (Om - 232) / (am.j + cm + gm),
            qm = 208 + am.j * jm,
            zm = qm + cm * jm,
            Lm = (xm, Qm, am, Xm) => {
              const Om = Sm(xm);
              mm.fillStyle = Om ? Am : tm, mm.globalAlpha = Om ? .15 : Xm ? .035 : 0, mm.fillRect(24, am - jm / 2 + 1, 976, jm - 2), mm.globalAlpha = 1;
              const nm = Om ? Am : tm;
              Zm(Ym.format(Qm), Mm, am, 34, nm, lm ? 80 : pm, lm ? "center" : "right"), Zm(Vm ? String(xm.name).slice(0, 64) : "Player", im, am, 34, nm, Wm);
              const gm = Ym.format(xm.value);
              Zm(mm.measureText(gm).width > 304 ? xm.value.toExponential(6) : gm, 992, am, 34, nm, 304, "right")
            };
          if (rm)
            for (const [am, Xm] of Tm.entries()) Lm(Xm, Nm[am], 208 + (am + .5) * jm, am % 2 === 0);
          else {
            const mm = "error" === Fm.status,
              xm = mm ? "Couldn't load leaderboard" : "ready" === Fm.status ? "No scores yet" : "Loading leaderboard\u2026",
              Qm = mm ? "Trying again shortly" : "ready" === Fm.status ? "Be the first on the board!" : "Fetching the top players",
              am = (208 + qm) / 2;
            Zm(xm, 512, am - 28, 40, mm ? Xm.s.redUiText : tm, 960, "center"), Zm(Qm, 512, am + 27, 30, Jm, 960, "center")
          }
          const Cm = qm + cm * jm / 2;
          if (null === Em) km(Cm);
          else {
            const xm = null === Gm ? 0 : Gm.tied - 1,
              Qm = `YOUR RANK #${Ym.format(Em)}${null===Gm?"":` of ${Ym.format(Gm.total)}`}`;
            mm.font = "bold 36px 'Jetbrains Mono', monospace";
            const am = Math.max(20, Math.min(36, Math.floor(34560 / mm.measureText(Qm).width)));
            Zm(Qm, 512, Cm - (xm > 0 ? 15 : 0), am, Am, 960, "center"), xm > 0 && Zm(`Tied with ${Ym.format(xm)} other${1===xm?"":"s"}`, 512, Cm + 24, 24, Jm, 960, "center")
          }
          if (null === bm) return;
          const Rm = zm + gm * jm / 2;
          if (sm) Zm(`You're in the top ${am.j}!`, 512, Rm, 40, Am, 960, "center");
          else if (0 === dm.length) Zm("You're not on this board yet", 512, Rm, 34, Jm, 960, "center");
          else
            for (const [am, Xm] of dm.entries()) Lm(Xm, wm[am], zm + (am + .5) * jm, am % 2 === 0)
        }(mm, Km, ym, nm.layoutHeight)
    }

    function Dm(mm, xm) {
      return Array.isArray(mm) ? mm.slice(0, xm).filter((mm => mm && Number.isFinite(mm.rank) && Number.isFinite(mm.value))) : []
    }

    function um(mm, xm) {
      const Qm = [];
      let am = !1;
      return mm.forEach(((Xm, Om) => {
        if (null !== xm && Xm.value === xm.value) return void Qm.push(xm.rank);
        const nm = Om > 0 && Xm.value === mm[Om - 1].value;
        nm || (am = 0 === Om && 1 !== Xm.rank), Qm.push(nm && !am ? Qm[Om - 1] : Xm.rank)
      })), Qm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
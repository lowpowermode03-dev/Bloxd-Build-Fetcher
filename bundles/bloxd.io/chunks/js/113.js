export const id = 113;
export const ids = [113, 296, 315];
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
  42515: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      f: () => Dm
    });
    var dm = Um(6904);
    let xm = null,
      Am = null;

    function Dm() {
      return Am ??= Um.e(309).then((() => Um(42346))).then((mm => {
        let {
          ITEM_SPRITES: Hm,
          ITEM_SPRITES_WITHOUT_FILE: Um,
          ITEM_FILES_WITHOUT_SPRITE: Am
        } = mm;
        xm = function(mm, Hm, Um) {
          const xm = new Set,
            Am = (0, dm.x)(Hm);
          let Dm = 0;
          for (const [dm, Bm] of mm.entries()) dm === Am[Dm] ? Dm++ : xm.add(Bm);
          if ("" !== Um)
            for (const Bm of Um.split(dm.q)) xm.add(Bm);
          return xm
        }(Hm.split(dm.q), Um, Am)
      }), (mm => {
        throw Am = null, mm
      })), Am
    }

    function Bm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = xm) || void 0 === Um ? void 0 : Um.has(mm)) && void 0 !== Hm && Hm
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
  },
  42419: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Km,
      h: () => tm,
      j: () => jm,
      k: () => Zm
    });
    var dm = Um(42424),
      xm = Um(11470),
      Am = Um(11556),
      Dm = Um(42426),
      Bm = Um(42432),
      Pm = Um(42434),
      Lm = Um(11909),
      Fm = Um(12031),
      hm = Um(42441),
      bm = Um(12258),
      am = Um(11303),
      km = Um(12550),
      Rm = Um(42445),
      lm = Um(42453),
      Im = Um(12575),
      Nm = Um(42456),
      sm = Um(42459),
      pm = Um(151);
    const Mm = {
        redTeam: Am.f,
        blueTeam: lm.g,
        greenTeam: sm.g,
        yellowTeam: Im.e,
        cyanTeam: Pm.c,
        whiteTeam: am.faPlus,
        pinkTeam: Fm.e,
        grayTeam: hm.h,
        blackTeam: Rm.d,
        orangeTeam: Nm.e,
        lilacTeam: Dm.h,
        purpleTeam: bm.h,
        magentaTeam: Bm.d,
        brownTeam: dm.d,
        limeTeam: xm.faBolt,
        lightGrayTeam: Lm.f,
        lightBlueTeam: km.f
      },
      Km = Object.fromEntries(Object.values(Mm).map((mm => [Qm(mm), mm])));

    function Qm(mm) {
      return `team-${mm.iconName}`
    }
    const qm = new Map;
    for (const [Cm, nm] of Object.entries(Mm)) {
      const mm = Qm(nm),
        Hm = pm.q[Cm];
      Hm && qm.set(Hm.toLowerCase(), {
        icon: mm,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let cm = !1;
    const Xm = new Set;

    function tm(mm) {
      if (mm !== cm) {
        cm = mm;
        for (const mm of Xm) mm()
      }
    }

    function jm(mm) {
      var Hm;
      return "string" === typeof mm && cm && null !== (Hm = qm.get(mm.toLowerCase())) && void 0 !== Hm ? Hm : null
    }

    function Zm(mm) {
      return Xm.add(mm), () => {
        Xm.delete(mm)
      }
    }
  },
  42409: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Lm,
      m: () => bm,
      n: () => hm,
      o: () => am
    });
    var dm = Um(12658),
      xm = Um(10451),
      Am = Um(42411),
      Dm = Um(1859);

    function Bm(mm) {
      const [Hm, Um, , , dm] = mm.icon;
      return {
        width: Hm,
        height: Um,
        path: "string" === typeof dm ? dm : dm.join(" ")
      }
    }
    const Pm = new Map([
      ["trophy", Bm(dm.e)]
    ]);

    function Lm(mm) {
      var Hm;
      return null !== (Hm = Pm.get(mm)) && void 0 !== Hm ? Hm : null
    }
    const Fm = new Set(xm.e.filter((mm => mm !== Am.i)));

    function hm(mm, Hm) {
      return Fm.has(mm) && !Hm(mm)
    }

    function bm() {
      return void 0 !== (0, Dm.f)("brands") && void 0 !== (0, Dm.f)("solid")
    }

    function am(mm) {
      const Hm = (0, Dm.d)(mm, (0, Dm.g)(mm));
      return Hm ? Bm(Hm) : null
    }
  },
  42483: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => Pm,
      f: () => Bm,
      g: () => Lm
    });
    var dm = Um(2714);
    let xm = null,
      Am = 0;
    const Dm = new Set;

    function Bm() {
      return xm
    }

    function Pm() {
      return Am
    }

    function Lm(mm) {
      xm = mm, Am++, (0, dm.d)();
      for (const Hm of Dm) Hm()
    }

    function Fm(mm) {
      Dm.add(mm)
    }
  },
  42512: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      f: () => Bm
    });
    var dm = Um(42515);
    let xm = null,
      Am = null;

    function Dm() {
      return xm ??= Um.e(87).then((() => Um(45405))).catch((mm => {
        throw xm = null, mm
      })), xm
    }

    function Bm() {
      return Am ??= Promise.all([Dm(), (0, dm.f)()]).then((mm => {
        let [Hm] = mm;
        return Hm
      }), (mm => {
        throw Am = null, mm
      })), Am
    }
  },
  42476: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => UH,
      f: () => LH,
      j: () => wm,
      l: () => im,
      o: () => AH,
      s: () => mH,
      t: () => HH,
      x: () => bH,
      B: () => Ym,
      C: () => fm
    });
    var dm = Um(8615),
      xm = Um(10457),
      Am = Um(40051),
      Dm = Um(6897),
      Bm = Um(6894),
      Pm = Um(1859),
      Lm = Um(42403),
      Fm = Um(92),
      hm = Um(1526),
      bm = Um(42419),
      am = Um(42483),
      km = Um(151),
      Rm = Um(42488);
    const lm = "Jetbrains Mono",
      Im = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Nm = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function sm(mm) {
      return mm.split(",").map((mm => {
        const [Hm, Um = Hm] = mm.slice(2).split("-");
        return [parseInt(Hm, 16), parseInt(Um, 16)]
      }))
    }
    const pm = {
        latin: sm(Im),
        rest: sm(Nm)
      },
      Mm = new RegExp(`[${pm.rest.map((mm=>{let[Hm,Um]=mm;return`\\u{${Hm.toString(16)}}-\\u{${Um.toString(16)}}`})).join("")}]`, "u");

    function Km(mm) {
      return Hm => {
        console.warn(`[bloxd-wasm-client] the text font's ${mm} file did not load`, Hm)
      }
    }
    const Qm = ["latin", "rest"];
    const qm = new Set,
      cm = new Set;
    let Xm = !1;
    var tm = Um(42512),
      jm = Um(12980),
      Zm = Um(12352),
      Cm = Um(12559),
      nm = Um(12685),
      om = Um(12825),
      zm = Um(12839),
      Jm = Um(12860),
      um = Um(42409);
    const Tm = {
        youtube: jm.i,
        "person-military-pointing": Zm.g,
        sparkle: Cm.g,
        user: nm.e,
        wifi: om.faWifi,
        wrench: zm.f,
        zap: Jm.d,
        ...bm.d
      },
      em = new Map(Object.entries(Tm).map((mm => {
        let [Hm, Um] = mm;
        return [Hm, (0, um.e)(Um)]
      })));
    let Sm = !1;
    const rm = new Set;
    const gm = 397,
      ym = 1,
      Em = {
        translate: mm => [mm],
        keyBindingText: mm => mm,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Vm = null,
      Wm = 0,
      Om = "none";

    function fm() {
      return Wm
    }
    const Gm = new Set;

    function wm(mm) {
      return Gm.add(mm), () => {
        Gm.delete(mm)
      }
    }

    function Ym() {
      Wm++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (qm.clear(), cm.clear(), Xm = !1, Om = "all") : "none" === Om && (Om = "notBoards");
      for (const mm of Gm) mm()
    }(0, bm.k)((() => {
      Ym(!1)
    })), (0, Pm.j)((() => {
      (function() {
        const mm = Sm;
        return Sm = !1, mm
      })() && Ym(!1)
    }));
    const im = new class {
      constructor(mm) {
        this.loaded = mm, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(lm, `url(${(0,Rm.h)()}) format("woff2")`, {
            unicodeRange: Im
          }).load().then((mm => {
            document.fonts.add(mm), this.land("latin")
          }), Km("Latin"));
          const mm = new FontFace(lm, `url(${(0,Rm.l)()}) format("woff2")`, {
            unicodeRange: Nm,
            display: "swap"
          });
          document.fonts.add(mm), mm.loaded.then((() => {
            this.land("rest")
          }), Km("rest")), this.rest = mm, this.restWanted && mm.load()
        }
        return this.latin
      }
      land(mm) {
        this.landed.add(mm), this.loaded(mm)
      }
      drawsWithout(mm, Hm) {
        return !this.landed.has(mm) && ("latin" === mm || Mm.test(Hm) || Hm.includes("\\u"))
      }
      loadRest() {
        var mm;
        this.restWanted || (this.restWanted = !0, null === (mm = this.rest) || void 0 === mm || mm.load())
      }
      async untilLoadedFor(mm) {
        await this.load(), this.loadFor(mm), await document.fonts.load(`16px '${lm}'`, mm).catch((Hm => {
          console.warn("[bloxd-wasm-client] the text font did not load for", mm, Hm)
        }))
      }
      loadFor(mm) {
        !this.restWanted && Mm.test(mm) && this.loadRest()
      }
    }((mm => {
      Ym(function(mm) {
        return qm.has(mm)
      }(mm))
    }));

    function mH(mm) {
      Object.assign(Em, mm), Em.loadsFontRest && im.loadRest(), Ym(!1)
    }

    function HH(mm) {
      if (mm === Vm) return;
      const Hm = Vm;
      Vm = mm,
        function(mm) {
          if (Xm) return !0;
          const Hm = mm.flatMap((mm => null === mm ? [] : [(0, km.ac)(mm)]));
          for (const Um of cm)
            for (const mm of Hm)
              if (Um.includes(mm)) return !0;
          return !1
        }([Hm, mm]) && Ym()
    }

    function UH(mm) {
      if ("none" === Om || null === mm) return;
      mm(gm, "all" === Om ? 0 : ym, new Uint8Array(0)) && (Om = "none")
    }
    const dH = new Map,
      xH = new Map;

    function AH() {
      xH.clear();
      for (const [mm, {
          image: Hm
        }] of dH) null !== Hm && xH.set(mm, Hm);
      dH.clear(), Ym(!1)
    }

    function DH(mm, Hm, Um) {
      var dm;
      const xm = Um ? `${mm}#${Um.join(",")}` : mm,
        Am = dH.get(xm);
      if (Am) return Am.image;
      const Dm = {
        image: null !== (dm = xH.get(xm)) && void 0 !== dm ? dm : null
      };
      return dH.set(xm, Dm), Hm().then((async mm => {
        if (null === mm) return null;
        const Hm = new Image;
        Hm.crossOrigin = "anonymous", Hm.src = mm, await Hm.decode();
        const dm = await createImageBitmap(Hm);
        if (!Um) return dm;
        try {
          return function(mm, Hm) {
            let [Um, dm, xm] = Hm;
            const Am = (0, Lm.h)(mm.width, mm.height),
              {
                canvas: Dm
              } = Am;
            return Am.drawImage(mm, 0, 0), Am.globalCompositeOperation = "multiply", Am.fillStyle = `rgb(${Um}, ${dm}, ${xm})`, Am.fillRect(0, 0, Dm.width, Dm.height), Am.globalCompositeOperation = "destination-in", Am.drawImage(mm, 0, 0), Dm
          }(dm, Um)
        } finally {
          dm.close()
        }
      })).then((mm => {
        dH.get(xm) === Dm && xH.delete(xm), mm !== Dm.image && (Dm.image = mm, Ym(!1))
      }), (Hm => {
        console.warn(`[bloxd-wasm-client] text icon ${mm} did not load`, Hm), dH.get(xm) === Dm && (dH.delete(xm), xH.delete(xm), null !== Dm.image && Ym(!1))
      })), Dm.image
    }(0, am.c)(AH);
    const BH = new Set(dm.b),
      PH = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function LH() {
      (0, tm.f)().catch((() => {}))
    }

    function FH(mm) {
      return BH.has(mm) ? DH(`icon:${mm}`, (async () => {
        var Hm, Um;
        return null !== (Hm = null === (Um = (0, am.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : (await (0, tm.c)()).ingameIconUrl(mm)
      })) : null
    }
    let hH = "unasked";
    const bH = {
      get canSeeRealPlayerNames() {
        return Fm.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Fm.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Vm
      },
      shownPlayerName: mm => (0, hm.f)(mm, Em.hiddenNames),
      translate: (mm, Hm) => {
        const Um = "object" === typeof Hm && null !== Hm ? Hm : void 0;
        return Em.translate(mm, (0, hm.g)(Um, Em.hiddenNames))
      },
      keyBindingText: mm => Em.keyBindingText(mm),
      socialBadge: mm => Em.socialBadge(mm, Em.hiddenNames),
      iconImage: function(mm) {
        if (BH.has(mm)) return FH(mm);
        if ("unasked" === hH && (hH = "loading", (0, Bm.e)().then((() => {
            hH = "in", Ym(!1)
          }), (mm => {
            hH = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", mm)
          }))), "in" !== hH) return null;
        const Hm = (0, Dm.e)(mm),
          Um = void 0 === Hm ? void 0 : (0, Am.itemTypeNameOf)(Hm);
        if ("Gun" === Um) return null;
        const dm = (0, Bm.d)(mm),
          Pm = void 0 !== Um && PH.has(Um);
        if (Pm && void 0 === dm) return null;
        const Lm = void 0 !== Hm && "GrayscaleArmour" === (0, Am.itemTypeOf)(Hm) || Object.hasOwn(xm.d, mm),
          Fm = null !== dm && void 0 !== dm ? dm : mm;
        return DH(Pm ? `block:${Fm}` : `item:${Fm}`, (async () => {
          var mm, Hm;
          const Um = (0, am.f)(),
            dm = await (0, tm.f)();
          return null !== (mm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.textureUrl(Fm)) && void 0 !== Hm ? Hm : dm.itemSpriteUrl(Fm)) && void 0 !== mm ? mm : Pm ? null : dm.notFoundUrl()
        }), Lm ? (0, xm.g)(mm) : void 0)
      },
      effectImage: FH,
      rankIcon: function(mm) {
        const Hm = em.get(mm);
        if (Hm) return Hm;
        const Um = (0, um.o)(mm);
        return Um ? (em.set(mm, Um), Um) : ((0, um.m)() ? rm.has(mm) || (rm.add(mm), console.warn(`[bloxd-wasm-client] unknown rank icon "${mm}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Sm = !0, null)
      },
      isItemName: mm => void 0 !== (0, Dm.e)(mm),
      glyphsShown: mm => {
        im.loadFor(mm)
      },
      boardDrawn: (mm, Hm) => {
        ! function(mm, Hm, Um) {
          for (const dm of Qm) Um.drawsWithout(dm, mm) && qm.add(dm);
          !Hm || Xm || cm.has(mm) || (cm.add(mm), cm.size > 64 && (cm.clear(), Xm = !0))
        }(mm, Hm, im)
      }
    }
  },
  42488: (mm, Hm, Um) => {
    function dm() {
      return Um(42496)
    }

    function xm() {
      return Um(42504)
    }

    function Am(mm) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
    }
    Um.d(Hm, {
      e: () => Am,
      h: () => dm,
      l: () => xm
    })
  },
  42386: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42394: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => fH,
      f: () => JH,
      h: () => eH
    });
    var dm = Um(42467),
      xm = Um(8430),
      Am = Um(2342),
      Dm = Um(42403);
    const Bm = 32;

    function Pm(mm) {
      return Array.from(mm).length
    }

    function Lm(mm) {
      const Hm = [""];
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        dm = "";
      const xm = () => {
        Hm.push(""), Um = 0, dm = ""
      };
      for (const Am of mm.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Am)) xm();
        else if (/^\s+$/.test(Am)) dm += Am;
      else if (Am.length > 0) {
        const mm = Array.from(Am);
        Um > 0 && Um + dm.length + mm.length > Bm && xm(), Hm[Hm.length - 1] += dm, Um += dm.length, dm = "";
        for (const dm of mm) Um >= Bm && xm(), Hm[Hm.length - 1] += dm, Um++
      }
      return Hm[Hm.length - 1] += dm, Hm
    }
    var Fm = Um(451),
      hm = Um(483),
      bm = Um(2940),
      am = Um(2932),
      km = Um(42409);
    const Rm = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      lm = 41;

    function Im(mm) {
      return (0, bm.m)(mm.size, mm.face)
    }

    function Nm(mm) {
      return "object" === typeof mm && null !== mm
    }

    function sm(mm, Hm) {
      const Um = "number" === typeof mm ? mm : "string" === typeof mm ? Number(mm.replace("px", "")) : NaN;
      return Number.isFinite(Um) && Um > 0 ? Um : Hm
    }

    function pm(mm) {
      return Nm(mm) ? mm : void 0
    }

    function Mm(mm) {
      const Hm = "number" === typeof mm ? Fm.x[mm] : mm;
      return "string" === typeof Hm && Object.hasOwn(Fm.k, Hm) ? Fm.k[Hm] : void 0
    }

    function Km(mm, Hm) {
      return "string" === typeof mm ? mm : Nm(mm) ? "string" === typeof mm.translationKey ? Hm.translate(mm.translationKey, mm.params).map((mm => "string" === typeof mm ? mm : mm.icon)).join("") : "string" === typeof mm.entityName ? Hm.shownPlayerName(mm.entityName) : "" : void 0 === mm || null === mm ? "" : String(mm)
    }

    function Qm(mm, Hm, Um, dm) {
      if (!Array.isArray(mm)) return [];
      const xm = [];
      for (const Fm of mm) {
        var Am, Dm, Bm, Pm, Lm;
        if (Nm(Fm) && "chatTag" in Fm) {
          xm.push({
            kind: "rank",
            rank: Fm
          });
          continue
        }
        if (Nm(Fm) && "icon" in Fm && !("mainRGB" in Fm)) {
          const mm = pm(Fm.style);
          xm.push({
            kind: "icon",
            icon: String(Fm.icon),
            size: sm(null === mm || void 0 === mm ? void 0 : mm.fontSize, Rm.DEFAULT_FONT_SIZE),
            colour: (0, hm.Dc)(mm),
            opacity: (0, bm.k)(null === mm || void 0 === mm ? void 0 : mm.opacity)
          });
          continue
        }
        if (Nm(Fm) && (0, hm.Vb)(Fm)) {
          const mm = Fm;
          xm.push({
            kind: "bar",
            bar: mm,
            ...(0, bm.p)(mm, Hm)
          });
          continue
        }
        let mm, am;
        Nm(Fm) && (0, hm.Rb)(Fm) ? (mm = Um.keyBindingText(String(Fm.action)), am = pm(Fm.style)) : Nm(Fm) && "str" in Fm ? (mm = Fm.str, am = pm(Fm.style)) : (mm = Fm, am = Nm(Fm) && "entityName" in Fm ? {
          color: (0, hm.Dc)(pm(Fm.style))
        } : void 0);
        const km = sm(null === (Am = am) || void 0 === Am ? void 0 : Am.fontSize, Hm),
          lm = null !== (Dm = (0, hm.Dc)(am)) && void 0 !== Dm ? Dm : dm,
          Im = {
            fontWeight: null === (Bm = am) || void 0 === Bm ? void 0 : Bm.fontWeight,
            fontStyle: null === (Pm = am) || void 0 === Pm ? void 0 : Pm.fontStyle
          },
          Mm = (0, bm.k)(null === (Lm = am) || void 0 === Lm ? void 0 : Lm.opacity);
        if (Nm(mm) && "string" === typeof mm.translationKey) {
          const Hm = Um.translate(mm.translationKey, mm.params);
          if (Hm.some((mm => "string" !== typeof mm))) {
            for (const mm of Hm) xm.push("string" === typeof mm ? {
              kind: "text",
              text: mm,
              size: km,
              colour: lm,
              face: Im,
              opacity: Mm
            } : {
              kind: "icon",
              icon: mm.icon,
              size: km,
              opacity: Mm
            });
            continue
          }
        }
        xm.push({
          kind: "text",
          text: Km(mm, Um),
          size: km,
          colour: lm,
          face: Im,
          opacity: Mm
        })
      }
      return xm
    }

    function qm(mm) {
      return void 0 !== mm && "rank" !== mm.kind
    }

    function cm(mm, Hm) {
      const Um = qm(mm),
        dm = qm(Hm);
      return void 0 === mm && !dm || !Um && void 0 === Hm ? 0 : Um !== dm ? .5 * Rm.HORIZONTAL_PADDING : 0
    }

    function Xm(mm) {
      return "bar" === mm.kind ? mm.height : "rank" === mm.kind ? Rm.DEFAULT_FONT_SIZE : mm.size
    }

    function tm(mm, Hm, Um) {
      return "icon" === mm.kind ? mm.size : "bar" === mm.kind ? mm.width : "rank" === mm.kind ? mm.rank.icon === Fm.o ? am.e + Rm.HORIZONTAL_PADDING : function(mm, Hm) {
        const Um = Hm.rankIcon(mm.rank.icon);
        return Um ? lm * (Um.width / Um.height) : lm
      }(mm, Um) + Rm.HORIZONTAL_PADDING : (Um.glyphsShown(mm.text), Hm.font = Im(mm), Hm.measureText(mm.text).width)
    }

    function jm(mm, Hm, Um) {
      if (0 === mm.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let dm = 0;
      for (const Dm of mm) dm = Math.max(dm, Xm(Dm));
      const xm = [];
      let Am = cm(void 0, mm[0]);
      for (let Dm = 0; Dm < mm.length; Dm++) {
        const dm = Am;
        Am += tm(mm[Dm], Hm, Um), Am += cm(mm[Dm], mm[Dm + 1]), xm.push({
          x: dm,
          width: Am - dm
        })
      }
      return {
        width: Am,
        height: dm + Rm.VERTICAL_PADDING,
        sizes: xm
      }
    }

    function Zm(mm, Hm, Um, dm, xm, Am, Dm) {
      Hm += cm(void 0, mm[0]);
      for (let Bm = 0; Bm < mm.length; Bm++) {
        const Pm = Cm(mm[Bm], Hm, Um, dm, xm, Am, Dm);
        Hm += 0 === Pm ? 0 : Pm + cm(mm[Bm], mm[Bm + 1])
      }
    }

    function Cm(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
      var Pm;
      if ("icon" === mm.kind) {
        var Lm;
        const dm = Um + Rm.VERTICAL_PADDING / 2,
          Bm = null !== (Lm = mm.opacity) && void 0 !== Lm ? Lm : 1,
          Pm = (0, km.i)(mm.icon);
        var hm;
        if (Pm) return Jm(Pm, Hm, dm, mm.size, null !== (hm = mm.colour) && void 0 !== hm ? hm : "white", Bm, xm), mm.size;
        if ((0, km.n)(mm.icon, Am.isItemName)) {
          const Um = Am.rankIcon(mm.icon);
          var Nm;
          if (Um) Jm(Um, Hm, dm, mm.size, null !== (Nm = mm.colour) && void 0 !== Nm ? Nm : "white", Bm, xm);
          return mm.size
        }
        const Fm = Am.iconImage(mm.icon);
        return Fm && Dm.push({
          image: Fm,
          x: Hm,
          y: dm,
          size: mm.size,
          opacity: Bm
        }), mm.size
      }
      if ("bar" === mm.kind) return (0, bm.n)(xm, mm.bar, {
        x: Hm,
        y: Um + (dm - mm.height) / 2,
        width: mm.width,
        height: mm.height
      }), mm.width;
      if ("rank" === mm.kind) {
        const Dm = null !== Bm && void 0 !== Bm ? Bm : tm(mm, xm, Am);
        return function(mm, Hm, Um, dm, xm, Am, Dm) {
          var Bm, Pm;
          const {
            rank: Lm
          } = mm;
          if (Lm.icon === Fm.o) return void(0, am.i)(Am, Hm, Um, dm, xm, ((mm, Hm, Um, dm, xm, Dm) => {
            um(Am, mm, Hm, Um, dm, xm, Dm)
          }));
          Am.fillStyle = Lm.mainRGB, Am.fillRect(Hm, Um, dm, xm);
          const hm = Dm.rankIcon(Lm.icon);
          if (!hm) return;
          const bm = lm / hm.height,
            km = Hm + (dm - hm.width * bm) / 2,
            Rm = Um + (xm - lm) / 2;
          um(Am, new Path2D(hm.path), km, Rm, bm, (null === (Bm = Lm.nameTag) || void 0 === Bm ? void 0 : Bm.iconRGB) || "white", (null === (Pm = Lm.nameTag) || void 0 === Pm ? void 0 : Pm.iconShadowRGB) || "black")
        }(mm, Hm, Um, Dm, dm, xm, Am), Dm
      }
      if (0 === mm.text.length) return 0;
      const sm = Im(mm);
      xm.font = sm;
      const pm = null !== Bm && void 0 !== Bm ? Bm : xm.measureText(mm.text).width;
      return (0, bm.t)(xm, null !== (Pm = mm.opacity) && void 0 !== Pm ? Pm : 1, (() => {
        var Am;
        ! function(mm, Hm, Um, dm, xm, Am) {
          const Dm = Rm.TEXT_SHADOW_WIDTH;
          Am.font = dm, Am.fillStyle = "black";
          for (const Bm of [-1, 1])
            for (const dm of [-1, 1]) Am.fillText(mm, Hm + Dm * Bm, Um + Dm * dm);
          Am.fillStyle = xm, Am.fillText(mm, Hm, Um)
        }(mm.text, Hm, nm(Um, dm), sm, null !== (Am = mm.colour) && void 0 !== Am ? Am : "white", xm)
      })), pm
    }

    function nm(mm, Hm) {
      return mm + Hm - Rm.VERTICAL_PADDING + 5
    }

    function om(mm, Hm, Um, dm) {
      const xm = nm(Hm, Um);
      let Am = Hm + Um;
      for (const Dm of mm) "text" === Dm.kind && Dm.text.length > 0 && (dm.font = Im(Dm), Am = Math.max(Am, xm + Math.ceil(dm.measureText(Dm.text).actualBoundingBoxDescent) + Rm.TEXT_SHADOW_WIDTH + 1));
      return Am
    }

    function zm(mm, Hm) {
      for (const {
          image: Um,
          x: dm,
          y: xm,
          size: Am,
          opacity: Dm
        }
        of mm) Hm.imageSmoothingEnabled = !1, (0, bm.t)(Hm, Dm, (() => {
        Hm.drawImage(Um, dm, xm, Am, Am)
      }))
    }

    function Jm(mm, Hm, Um, dm, xm, Am, Dm) {
      const Bm = dm / Math.max(mm.width, mm.height);
      (0, bm.t)(Dm, Am, (() => {
        um(Dm, new Path2D(mm.path), Hm + (dm - mm.width * Bm) / 2, Um + (dm - mm.height * Bm) / 2, Bm, xm, "black")
      }))
    }

    function um(mm, Hm, Um, dm, xm, Am, Dm) {
      const Bm = Rm.TEXT_SHADOW_WIDTH;
      for (const Pm of [-1, 1])
        for (const Am of [-1, 1]) Tm(mm, Hm, Um + Bm * Pm, dm + Bm * Am, xm, Dm);
      Tm(mm, Hm, Um, dm, xm, Am)
    }

    function Tm(mm, Hm, Um, dm, xm, Am) {
      mm.save(), mm.translate(Um, dm), mm.scale(xm, xm), mm.fillStyle = Am, mm.fill(Hm), mm.restore()
    }

    function em(mm, Hm, Um) {
      const dm = "object" === typeof mm && null !== mm ? mm : {},
        xm = function(mm, Hm, Um) {
          if (!Array.isArray(mm) || 0 === mm.length) return [];
          const dm = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Am of Qm(mm, Rm.DEFAULT_FONT_SIZE, Um)) {
            if ("text" !== Am.kind) {
              dm[dm.length - 1].items.push({
                content: Am,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Am.text.length) continue;
            const mm = dm[dm.length - 1].items.reduce(((mm, Hm) => mm + ("text" === Hm.content.kind ? Pm(Hm.content.text) : Hm.chars)), 0);
            Lm(Am.text, mm).forEach(((mm, Hm) => {
              Hm > 0 && dm.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), mm.length > 0 && dm[dm.length - 1].items.push({
                content: {
                  ...Am,
                  text: mm
                },
                chars: mm.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let xm = Rm.VERTICAL_PADDING / 2;
          for (const Am of dm) {
            if (0 === Am.items.length) continue;
            const {
              width: mm,
              height: dm,
              sizes: Dm
            } = jm(Am.items.map((mm => mm.content)), Hm, Um);
            Am.items.forEach(((mm, Hm) => {
              mm.size = Dm[Hm]
            })), Am.width = mm, Am.height = dm, Am.y = xm, xm += dm + Rm.LINE_SPACING
          }
          return dm
        }(dm.content, Hm, Um);
      let Am = 0,
        Dm = Rm.VERTICAL_PADDING,
        Bm = 0;
      for (const Pm of xm) {
        Am = Math.max(Am, Pm.width + 2 * Rm.HORIZONTAL_PADDING), Dm += Pm.height + Rm.LINE_SPACING;
        for (const mm of Pm.items) Bm += mm.chars
      }
      const Fm = "string" === typeof dm.backgroundColor ? dm.backgroundColor : "#22283b";
      return {
        width: Am,
        height: Dm,
        chars: Bm,
        draw: (mm, Hm) => {
          const dm = [];
          if (mm.fillStyle = Fm, mm.fillRect(0, 0, Am, Dm), null === Hm)
            for (const Am of xm) Am.items.length > 0 && Zm(Am.items.map((mm => mm.content)), 0, Am.y, Am.height, mm, Um, dm);
          else {
            let Am = 0;
            for (const Dm of xm)
              for (const xm of Dm.items) {
                if (Am >= Hm) break;
                Cm("text" === xm.content.kind ? {
                  ...xm.content,
                  text: xm.content.text.substring(0, Hm - Am)
                } : xm.content, xm.size.x, Dm.y, Dm.height, mm, Um, dm, xm.size.width), Am += xm.chars
              }
          }
          zm(dm, mm)
        }
      }
    }
    const Sm = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function rm(mm, Hm) {
      const Um = null === mm || void 0 === mm ? void 0 : mm.foregroundColour;
      if ("string" === typeof Um) return Um;
      const dm = [...Array.isArray(Um) && Um.length > 0 ? Um : Sm].sort(((mm, Hm) => mm.healthFraction - Hm.healthFraction)),
        xm = dm.find((mm => Hm <= mm.healthFraction));
      return (null !== xm && void 0 !== xm ? xm : dm[dm.length - 1]).colour
    }

    function gm(mm, Hm) {
      const Um = ["#000000", "#ffffff"].map((Um => (Hm.fillStyle = Um, Hm.fillStyle = mm, Hm.fillStyle)));
      return Um[0] === Um[1] && /^#[0-9a-f]{6}$/.test(Um[0]) ? parseInt(`${Um[0].slice(1)}ff`, 16) : null
    }

    function ym(mm) {
      return "number" === typeof mm ? Math.max(0, Math.min(1, mm)) : null
    }
    const Em = '],"health":';
    var Vm = Um(8615),
      Wm = Um(1533),
      Om = Um(2947);
    const fm = "#22283b",
      Gm = "#1a1e2d",
      wm = 10,
      Ym = 3,
      im = 3;
    var mH = Um(2770),
      HH = Um(42419);
    const UH = 64,
      dH = 69;

    function xH(mm) {
      return "object" !== typeof mm || null === mm || Array.isArray(mm) ? void 0 : mm
    }
    const AH = new Set(Vm.b);

    function DH(mm, Hm) {
      return "string" === typeof mm ? sm(mm, Hm) : Hm
    }

    function BH(mm) {
      return DH(mm.width, Ym)
    }

    function PH(mm, Hm) {
      var Um;
      const dm = null !== (Um = mm.applyTo) && void 0 !== Um ? Um : "both";
      return "both" === dm || dm === Hm
    }

    function LH(mm) {
      const Hm = BH(mm);
      return "glow" === mm.style ? Hm * im : Math.ceil(Hm / 2) + 1
    }

    function FH(mm, Hm, Um) {
      var dm, xm;
      const Am = null !== (dm = xH(mm.info)) && void 0 !== dm ? dm : {},
        Dm = "string" === typeof mm.name ? mm.name : "",
        Bm = Am.subtitle;
      if (Array.isArray(Am.content) && 0 === Am.content.length && !(Array.isArray(Bm) && Bm.length > 0)) return null;
      const Pm = "number" === typeof mm.hideNameSeed ? mm.hideNameSeed : null,
        Lm = "" === Dm || !0 === mm.mesh ? Dm : (0, Wm.c)(Dm, !Um.canSeeRealPlayerNames, Pm);
      if (!Lm && !Am.content) return null;
      const hm = "string" === typeof mm.colour ? mm.colour : "default",
        am = Object.hasOwn(Fm.w, hm) ? Fm.w[hm] : void 0,
        km = Am.content ? Qm(Am.content, Rm.DEFAULT_FONT_SIZE, Um, am) : [{
          kind: "text",
          text: Lm,
          size: Rm.DEFAULT_FONT_SIZE,
          colour: am
        }],
        lm = [],
        Im = "boolean" === typeof mm.player ? mm.player : Array.isArray(mm.ranks),
        Nm = Im ? (0, HH.j)(Am.backgroundColor) : null;
      Nm && lm.push({
        kind: "rank",
        rank: Nm
      });
      for (const Fm of Array.isArray(mm.ranks) ? mm.ranks : []) {
        const mm = Mm(Fm);
        null !== mm && void 0 !== mm && mm.nameTag && mm.visible && lm.push({
          kind: "rank",
          rank: mm
        })
      }
      lm.push(...km);
      const sm = Im && "" !== Dm ? Um.socialBadge(Dm) : null;
      null !== sm && lm.push({
        kind: "rank",
        rank: mH.g[sm]
      }), "number" === typeof mm.EB && lm.push({
        kind: "text",
        text: ` ${mm.EB}m`,
        size: Rm.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const pm = Bm ? Qm(Bm, Rm.DEFAULT_SUBTITLE_FONT_SIZE, Um) : null,
        Km = xH(Am.healthbar),
        qm = xH(Am.border),
        cm = Array.isArray(mm.effects) ? mm.effects.filter((mm => "string" === typeof mm && AH.has(mm))) : [],
        Xm = jm(lm, Hm, Um),
        tm = jm(null !== pm && void 0 !== pm ? pm : [], Hm, Um),
        Cm = {
          width: Rm.EFFECT_ICON_SIZE * cm.length,
          height: cm.length > 0 ? Rm.EFFECT_ICON_SIZE : 0
        },
        nm = qm && PH(qm, "nametag") ? LH(qm) : 0,
        Jm = DH(null === Km || void 0 === Km ? void 0 : Km.height, wm),
        um = qm && PH(qm, "healthbar") ? LH(qm) : 0,
        Tm = "never" === (null !== (xm = null === Km || void 0 === Km ? void 0 : Km.display) && void 0 !== xm ? xm : "onDamage") ? 0 : Jm + um,
        em = Math.max(Cm.height, nm),
        Sm = Math.max(Rm.VERTICAL_PADDING, Tm, nm);
      let ym = Math.max(Xm.width, tm.width, Cm.width);
      if (qm) {
        const mm = LH(qm) + Rm.HORIZONTAL_PADDING / 2;
        ym = Math.max(ym, Math.max(Xm.width, tm.width) + Rm.HORIZONTAL_PADDING + 2 * mm)
      }
      const Em = Xm.height + tm.height + em + Sm,
        Vm = Xm.width + Rm.HORIZONTAL_PADDING,
        Ym = tm.width + Rm.HORIZONTAL_PADDING,
        FH = Math.max(Vm, Ym),
        hH = (ym - FH) / 2,
        bH = Math.max(Cm.height, nm),
        aH = {
          y: Em - Jm - um,
          height: Jm
        },
        kH = mm => ({
          filled: Math.round(FH * mm),
          fill: rm(Km, mm),
          back: null === Km || void 0 === Km ? void 0 : Km.backgroundColour
        });
      let RH = !1;
      const lH = mm => (RH &&= null !== mm, mm),
        IH = {
          ...Um,
          iconImage: mm => lH(Um.iconImage(mm)),
          effectImage: mm => lH(Um.effectImage(mm))
        };
      let NH = null;
      return {
        width: ym,
        height: Em,
        draw: (mm, Hm) => {
          RH = !0;
          const Um = [],
            dm = {
              x: hH,
              y: bH,
              width: FH,
              height: Xm.height
            };
          if ((0, bm.o)(mm, Am.backgroundColor, dm, fm), Zm(lm, (ym - Vm) / 2 + Rm.HORIZONTAL_PADDING / 2, bH, Xm.height, mm, IH, Um), pm) {
            const Hm = bH + Xm.height,
              dm = {
                x: hH,
                y: Hm,
                width: FH,
                height: tm.height
              };
            (0, bm.o)(mm, Am.subtitleBackgroundColor, dm, Gm), Zm(pm, (ym - Ym) / 2 + Rm.HORIZONTAL_PADDING / 2, Hm, tm.height, mm, IH, Um)
          }
          let xm = null;
          if (null !== Hm) {
            const {
              filled: Um,
              fill: dm,
              back: Am
            } = kH(Hm);
            Am && (mm.fillStyle = Am, mm.fillRect(hH, aH.y, FH, aH.height)), mm.fillStyle = dm, mm.fillRect(hH, aH.y, Um, aH.height), xm = {
              x: hH,
              y: aH.y,
              width: FH,
              height: aH.height
            }
          }
          if (qm) {
            const Hm = [];
            PH(qm, "nametag") && Hm.push({
              x: hH,
              y: bH,
              width: FH,
              height: Xm.height + (pm ? tm.height : 0)
            }), xm && PH(qm, "healthbar") && Hm.push(xm), Hm.length > 0 && function(mm, Hm, Um) {
              const dm = BH(Hm),
                xm = dm / 2,
                Am = mm => mm.width > 0 && mm.height > 0,
                Dm = Um.map((mm => ({
                  x: mm.x + xm,
                  y: mm.y + xm,
                  width: mm.width - dm,
                  height: mm.height - dm
                }))).filter(Am);
              if (0 === Dm.length) return;
              const Bm = Hm => {
                const Um = Hm.filter(Am);
                if (0 !== Um.length) {
                  mm.beginPath();
                  for (const Hm of Um) mm.rect(Hm.x, Hm.y, Hm.width, Hm.height);
                  mm.stroke()
                }
              };
              if (mm.save(), (0, bm.q)(mm, "strokeStyle", (0, bm.l)(mm, Hm.colour, (0, bm.i)(Dm), "black"), "black"), mm.lineWidth = dm, mm.lineJoin = "round", "glow" === Hm.style) {
                var Pm;
                (0, bm.q)(mm, "shadowColor", null !== (Pm = (0, Om.f)(Hm.colour)) && void 0 !== Pm ? Pm : "black", "black"), mm.shadowBlur = dm * im, Bm(Dm), Bm(Dm)
              } else if ("double" === Hm.style) {
                Bm(Dm);
                const mm = dm + 2;
                Bm(Dm.map((Hm => ({
                  x: Hm.x + mm,
                  y: Hm.y + mm,
                  width: Hm.width - 2 * mm,
                  height: Hm.height - 2 * mm
                }))))
              } else Bm(Dm);
              mm.restore()
            }(mm, qm, Hm)
          }
          zm(Um, mm);
          for (let Am = 0; Am < cm.length; Am++) {
            const Hm = IH.effectImage(cm[Am]);
            Hm && (mm.imageSmoothingEnabled = !1, mm.drawImage(Hm, 5 + dH * Am, 5, UH, UH))
          }
        },
        bar: (mm, Hm) => {
          const {
            y: Um
          } = aH, dm = Math.round(hH);
          if (!RH || qm || "never" === (null === Km || void 0 === Km ? void 0 : Km.display) || Math.abs(dm - hH) > 1e-6 || !Number.isInteger(Um) || !Number.isInteger(Em)) return null;
          if (Jm <= 0 || dm > 0 || dm + FH < Math.ceil(ym)) return null;
          if (NH ??= Math.max(om(lm, bH, Xm.height, Hm), om(null !== pm && void 0 !== pm ? pm : [], bH + Xm.height, tm.height, Hm)), !(NH <= Um)) return null;
          const xm = {
            top: Um,
            rows: Jm
          };
          if (null === mm) return {
            ...xm,
            split: 0,
            fill: 0,
            back: 0
          };
          const Am = kH(mm),
            Dm = gm(Am.fill, Hm),
            Bm = Am.back ? gm(Am.back, Hm) : 0;
          return null === Dm || null === Bm ? null : {
            ...xm,
            split: Math.max(0, dm + Am.filled),
            fill: Dm,
            back: Bm
          }
        }
      }
    }
    var hH = Um(780);

    function bH(mm) {
      const Hm = /(\d*\.?\d+)px/.exec(mm);
      return Hm ? Number(Hm[1]) : null
    }

    function aH(mm) {
      return mm.split(/[\s,]+/).pop()
    }
    let kH = !1;
    const RH = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(mm, Hm, Um, dm, xm, Am) {
          if (xm <= 0 || Am <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: Dm,
            scale: Bm
          } = this.setFont(mm);
          if (1 !== Bm) {
            mm.save();
            try {
              return mm.scale(Bm, Bm), {
                height: this.drawLines(mm, Hm, Um / Bm, dm / Bm, xm / Bm, Am / Bm, Dm).height * Bm
              }
            } finally {
              mm.restore()
            }
          }
          return this.drawLines(mm, Hm, Um, dm, xm, Am, Dm)
        },
        setFont: function(mm) {
          const {
            fontStyle: Hm,
            fontVariant: dm,
            fontWeight: xm,
            fontSize: Am,
            font: Dm
          } = this, Bm = [Hm, dm, xm, `${Am}px`, Dm].filter(Boolean).join(" "), Pm = [
            [xm, `${Am}px`, aH(Dm)].filter(Boolean).join(" "), `${Am}px sans-serif`
          ], Lm = mm.font, Fm = function(mm, Hm, Um) {
            for (const dm of Hm) {
              mm.font = dm;
              const Hm = bH(mm.font),
                xm = aH(dm);
              if (null !== Hm && Math.abs(Hm - Um) <= .5 && mm.font.toLowerCase().includes(xm.toLowerCase())) return dm
            }
            return null
          }(mm, [Bm, ...Pm], Am);
          Fm !== Bm && function(mm, Hm, dm) {
            kH || (kH = !0, Promise.resolve().then((() => Um(1607))).then((Um => {
              let {
                lN: xm
              } = Um;
              xm(new Error("A canvas didn't take canvasTxt's font"), {
                font: mm,
                Gh: Hm,
                drawnWith: null !== dm && void 0 !== dm ? dm : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Bm, Lm, Fm);
          const hm = bH(mm.font);
          return null === Fm && null !== hm && hm > 0 ? {
            contextPx: hm,
            scale: Am / hm
          } : {
            contextPx: Am,
            scale: 1
          }
        },
        shrinkToFit: function(mm, Hm, Um, dm) {
          const {
            scale: xm
          } = this.setFont(mm), Am = Hm => Hm.split("\n").reduce(((Hm, Um) => Math.max(Hm, mm.measureText(Um).width * xm)), 0);
          if (Am((0, hH.N)(Hm)) <= Um) return 1;
          const {
            text: Dm,
            rows: Bm,
            rowHeight: Pm
          } = this.wrapLines(mm, Hm, Um / xm), Lm = Dm.split("\n"), Fm = mm => (mm + 1) * Pm * xm, hm = mm => "" !== mm.trim(), bm = Bm.findIndex(hm), am = [...Bm].reverse().findIndex(hm), km = Fm(Bm.length - 2 * bm) > dm + .8 * this.fontSize, Rm = Fm(Bm.length - 2 * am - 2) > dm - .2 * this.fontSize;
          if (Bm.length === Lm.length || !km && !Rm) return 1;
          const lm = Lm.map((mm => mm.trim()));
          return 1 === new Set(lm.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Um / Am(Dm), dm / Fm(Lm.length)))
        },
        drawLines: function(mm, Hm, Um, dm, xm, Am, Dm) {
          const Bm = Um + xm,
            Pm = dm + Am;
          let Lm, Fm = dm + Am / 2 + Dm / 2;
          "right" === this.align ? (Lm = Bm, mm.textAlign = "right") : "left" === this.align ? (Lm = Um, mm.textAlign = "left") : (Lm = Um + xm / 2, mm.textAlign = "center");
          const {
            rows: hm,
            rowHeight: bm
          } = this.wrapLines(mm, Hm, xm), am = bm * (hm.length - 1), km = am / 2;
          let Rm = dm;
          "top" === this.vAlign ? Fm = dm + Dm : "bottom" === this.vAlign ? (Fm = Pm - am, Rm = Pm) : (Rm = dm + Am / 2, Fm -= km), hm.forEach((Hm => {
            Hm = Hm.trim(), mm.fillText(Hm, Lm, Fm), Fm += bm
          })), this.debug && (mm.lineWidth = 3, mm.strokeStyle = "#00909e", mm.strokeRect(Um, dm, xm, Am), mm.lineWidth = 2, mm.strokeStyle = "#f6d743", mm.beginPath(), mm.moveTo(Lm, dm), mm.lineTo(Lm, Pm), mm.stroke(), mm.strokeStyle = "#ff6363", mm.beginPath(), mm.moveTo(Um, Rm), mm.lineTo(Bm, Rm), mm.stroke());
          return {
            height: am + bm
          }
        },
        wrapLines: function(mm, Hm, Um) {
          for (const Dm of Hm) {
            mm.measureText(Dm).width >= Um && (Hm = Hm.replace(Dm, ""))
          }
          Hm = (0, hH.N)(Hm);
          const dm = [],
            xm = Hm.split("\n"),
            Am = this.justify ? mm.measureText("\u200a").width : 0;
          return xm.forEach((Hm => {
            let xm = mm.measureText(Hm).width;
            if (xm <= Um) dm.push(Hm);
            else {
              let Dm = Hm;
              const Bm = Um;
              let Pm, Lm, Fm;
              for (xm = mm.measureText(Dm).width; xm > Bm;) {
                for (Pm = 0, Lm = 0, Fm = ""; Lm < Bm;) Pm++, Fm = Dm.substr(0, Pm), Lm = mm.measureText(Fm).width;
                Pm--, Fm = Fm.substr(0, Pm);
                const Hm = Pm;
                if (" " !== Dm.substr(Pm, 1)) {
                  for (;
                    " " !== Dm.substr(Pm, 1) && 0 !== Pm;) Pm--;
                  0 === Pm && (Pm = Hm), Fm = Dm.substr(0, Pm)
                }
                Fm = this.justify ? this.justifyLine(mm, Fm, Am, "\u200a", Um) : Fm, Dm = Dm.substr(Pm), xm = mm.measureText(Dm).width, dm.push(Fm)
              }
              xm > 0 && dm.push(Dm)
            }
          })), {
            text: Hm,
            rows: dm,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(mm, Hm)
          }
        },
        getTextHeight: function(mm, Hm) {
          const Um = mm.textBaseline;
          mm.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: dm
          } = mm.measureText(Hm);
          return mm.textBaseline = Um, dm
        },
        justifyLine: function(mm, Hm, Um, dm, xm) {
          const Am = Hm.trim(),
            Dm = mm.measureText(Am).width,
            Bm = Am.split(/\s+/).length - 1,
            Pm = Math.floor((xm - Dm) / Um);
          if (Bm <= 0 || Pm <= 0) return Am;
          const Lm = Math.floor(Pm / Bm);
          let Fm = Pm - Bm * Lm,
            hm = [];
          for (let bm = 0; bm < Lm; bm++) hm.push(dm);
          hm = hm.join("");
          return Am.replace(/\s+/g, (mm => {
            const Hm = Fm > 0 ? hm + dm : hm;
            return Fm--, mm + Hm
          }))
        }
      },
      lH = 256,
      IH = 1024,
      NH = {
        width: 1,
        height: 7 / 8
      };
    var sH = Um(8435);
    const pH = {
      leaderboard: ""
    };
    var MH = Um(42476),
      KH = Um(42386);
    const QH = 2048,
      qH = 256,
      cH = 10,
      vH = 4,
      XH = 65536,
      tH = new TextDecoder;
    let jH = MH.x,
      ZH = -1;
    const CH = new Map,
      nH = new Map;
    let oH = 0;
    const zH = new TextEncoder;

    function JH(mm, Hm) {
      const Um = zH.encode(JSON.stringify(Hm)),
        dm = new Uint8Array(Um.length + 1);
      return dm[0] = mm, dm.set(Um, 1), dm
    }
    const uH = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        EB: null,
        hideNameSeed: null
      },
      TH = [JH(KH.c.Nametag, uH), JH(KH.c.Nametag, {
        ...uH,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), JH(KH.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...dm.c.map(((mm, Hm) => JH(KH.c.Board, {
        shared: {
          text: "Ag",
          textSize: Hm
        },
        w: 0,
        h: 0
      })))];

    function eH(mm) {
      MH.l.load().then((() => {
        if (mm()) return;
        const Hm = "undefined" === typeof document ? (0, Dm.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        Hm && function(mm) {
          const Hm = TH.map((Hm => fH(Hm, mm)));
          YH(TH[0], GH())
        }(Hm.canvas)
      }))
    }
    let SH = MH.C;

    function rH() {
      CH.clear(), nH.clear()
    }

    function gH(mm, Hm) {
      const Um = mm.get(Hm);
      return void 0 !== Um && (mm.delete(Hm), mm.set(Hm, Um)), Um
    }

    function yH(mm, Hm, Um) {
      mm.set(Hm, Um), mm.size > qH && mm.delete(mm.keys().next().value)
    }

    function EH(mm, Hm) {
      const {
        rest: Um,
        health: dm
      } = function(mm) {
        const Hm = mm.lastIndexOf(Em) + Em.length,
          Um = mm.indexOf(",", Hm),
          dm = mm.slice(Hm, Um),
          xm = "null" === dm ? null : Number(dm);
        return Hm < Em.length || Um < 0 || Number.isNaN(xm) ? {
          rest: mm,
          health: ym(JSON.parse(mm).health)
        } : {
          rest: mm.slice(0, Hm) + mm.slice(Um),
          health: ym(xm)
        }
      }(mm);
      let xm = gH(CH, Um);
      return void 0 === xm && (xm = FH(JSON.parse(mm), Hm, jH), yH(CH, Um, xm)), {
        layout: xm,
        health: dm
      }
    }

    function VH(mm, Hm, Um) {
      if (mm === KH.c.Nametag) {
        const {
          layout: mm,
          health: dm
        } = EH(Hm, Um);
        return mm && {
          width: mm.width,
          height: mm.height,
          draw: Hm => {
            mm.draw(Hm, dm)
          }
        }
      }
      if (mm === KH.c.MultilineText) {
        var xm;
        const mm = JSON.parse(Hm),
          dm = JSON.stringify(null !== (xm = mm.box) && void 0 !== xm ? xm : null),
          Am = "number" === typeof mm.shown ? mm.shown : null;
        let Dm = gH(nH, dm);
        void 0 === Dm && (Dm = em(mm.box, Um, jH), yH(nH, dm, Dm));
        const Bm = null === Am ? null : Math.min(Math.max(0, Math.floor(Am)), Dm.chars),
          Pm = Dm;
        return {
          width: Pm.width,
          height: Pm.height,
          draw: mm => {
            Pm.draw(mm, Bm)
          }
        }
      }
      if (mm === KH.c.Board) return function(mm, Hm) {
        var Um;
        if (!Hm.canSeePlayerWrittenText) return null;
        const {
          shared: xm,
          w: Am = 0,
          h: Dm = 0
        } = mm, Bm = !Am;
        let Pm;
        if (Bm) {
          var Lm, Fm;
          Pm = null !== (Lm = null === xm || void 0 === xm || null === (Fm = xm.text) || void 0 === Fm ? void 0 : Fm.toString()) && void 0 !== Lm ? Lm : ""
        } else {
          if ("string" !== typeof(null === xm || void 0 === xm ? void 0 : xm.text)) return null;
          Pm = xm.text
        }
        if ("" === Pm.trim()) return null;
        const hm = null !== (Um = null === xm || void 0 === xm ? void 0 : xm.textSize) && void 0 !== Um ? Um : 0,
          bm = dm.c[hm].ingameFontSize;
        let am = NH,
          km = lH;
        Bm || (Pm = (0, dm.q)(Pm, hm, Am, Dm), am = (0, dm.v)(Am, Dm), km = Math.min(lH, IH / Math.max(am.width, am.height)));
        const Rm = Math.round(km * am.width),
          lm = Math.round(km * am.height),
          Im = km / lH;
        return {
          width: Rm,
          height: lm,
          draw: mm => {
            RH.fontSize = bm * Im, RH.fontWeight = "bold", RH.font = "'Jetbrains Mono', monospace";
            const Hm = Bm ? 1 : RH.shrinkToFit(mm, Pm, Rm, lm),
              Um = Im * Hm;
            RH.fontSize = bm * Um, RH.drawText(mm, Pm, 0, (-10 - 7 * hm) * Um, Rm, lm)
          }
        }
      }(JSON.parse(Hm), jH);
      if (mm === KH.c.Leaderboard) return function(mm, Hm, Um) {
        var dm;
        const xm = (0, sH.l)(mm.opts, pH),
          Am = (0, sH.f)(xm, Um),
          Dm = {
            top: (0, sH.h)(xm, (0, sH.o)(mm.top)),
            around: null !== (dm = mm.around) && void 0 !== dm ? dm : null,
            showPlayerText: Hm.canSeePlayerWrittenText,
            localPlayerDbId: Hm.localPlayerDbId
          };
        return {
          width: Am.pixelWidth,
          height: Am.pixelHeight,
          draw: mm => {
            const {
              a: Hm,
              d: Um
            } = mm.getTransform();
            (0, sH.c)(mm, Math.round(Am.pixelWidth * Hm), Math.round(Am.pixelHeight * Um), Am, xm, Dm)
          }
        }
      }(JSON.parse(Hm), jH, QH);
      throw new Error(`unknown text plane kind ${mm}`)
    }

    function WH(mm, Hm) {
      oH < cH && (oH++, console.warn(`[bloxd-wasm-client] ${mm}`, Hm))
    }
    const OH = 2 ** Math.floor(Math.log2(QH));

    function fH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (mm.length < 2) return [0, 0];
        const Pm = (0, Dm.e)(Hm);
        if (!Pm) return [0, 0];
        const Lm = SH();
        Lm !== ZH && (ZH = Lm, rH());
        const [Fm] = mm, hm = tH.decode(mm.subarray(1));
        Fm !== KH.c.Board && Fm !== KH.c.Leaderboard || (jH.boardDrawn(hm, Fm === KH.c.Leaderboard), jH.canSeePlayerWrittenText && jH.glyphsShown(hm));
        const bm = Fm === KH.c.Leaderboard && (0, Am.q)("boards") ? performance.now() : null;
        let am;
        Pm.save();
        try {
          am = VH(Fm, hm, Pm)
        } finally {
          Pm.restore()
        }
        if (null === am || !(am.width > 0 && am.height > 0)) return [0, 0];
        const km = Math.min(1, QH / am.width, QH / am.height),
          Rm = mm => dm ? function(mm) {
            const Hm = 2 ** Math.ceil(Math.log2(mm));
            return Math.min(OH, Hm - mm > mm - Hm / 2 ? Hm / 2 : Hm)
          }(mm) : Math.min(QH, Math.ceil(mm * km)),
          [lm, Im] = [Rm(am.width), Rm(am.height)];
        ! function(mm, Hm, Um, dm, xm) {
          const Am = Math.max(mm.width, Um),
            Dm = Math.max(mm.height, dm),
            Bm = xm || Am * Dm > Math.max(vH * Um * dm, XH),
            [Pm, Lm] = Bm ? [Um, dm] : [Am, Dm];
          Pm === mm.width && Lm === mm.height ? Hm.clearRect(0, 0, Pm, Lm) : (mm.width = Pm, mm.height = Lm)
        }(Hm, Pm, lm, Im, Um), Pm.save();
        try {
          const [mm, Hm] = dm ? [lm / am.width, Im / am.height] : [km, km];
          1 === mm && 1 === Hm || Pm.scale(mm, Hm), am.draw(Pm)
        } finally {
          Pm.restore()
        }
        if (null !== bm) try {
          (0, xm.o)(hm, lm, Im, performance.now() - bm)
        } catch (Bm) {
          WH("could not count a leaderboard raster", Bm)
        }
        return [lm, Im]
      } catch (Bm) {
        WH("could not raster a text plane", Bm);
        try {
          Hm.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function GH() {
      return SH() >>> 0
    }
    let wH = null;

    function YH(mm, Hm) {
      try {
        if (Hm !== GH() || Hm !== ZH >>> 0) return null;
        if (wH ??= (0, Dm.h)(1, 1), !wH) return null;
        const {
          layout: Um,
          health: dm
        } = EH(tH.decode(mm.subarray(1)), wH);
        if (!Um || Um.width > QH || Um.height > QH) return null;
        const xm = Um.bar(dm, wH);
        return xm && Uint32Array.of(xm.top, xm.rows, xm.split, xm.fill, xm.back)
      } catch (Um) {
        return WH("could not work out a health bar", Um), null
      }
    }
    fH.barRows = YH, fH.textStamp = GH
  },
  10457: (mm, Hm, Um) => {
    function dm(mm) {
      let Hm = Am[mm];
      const Um = mm.split(" ");
      if (Um.splice(Um.length - 2, 2), Um.length > 0) {
        const mm = Um.join(" "),
          dm = xm[mm];
        dm && (Hm = dm)
      }
      return Hm
    }
    Um.d(Hm, {
      d: () => Am,
      g: () => dm
    });
    const xm = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Am = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42467: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Im,
      E: () => Nm,
      H: () => Mm,
      c: () => xm,
      g: () => km,
      k: () => Dm,
      m: () => Rm,
      n: () => pm,
      q: () => bm,
      r: () => Km,
      u: () => Am,
      v: () => Fm,
      w: () => hm,
      y: () => sm
    });
    var dm = Um(2658);
    const xm = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Am(mm) {
      return (0, dm.n)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Dm(mm, Hm) {
      const {
        numLines: Um,
        charsPerLine: dm
      } = xm[Hm];
      return qm(mm, Um, dm, !1)
    }
    const Bm = 7 / 8,
      Pm = .25,
      Lm = 8;

    function Fm(mm, Hm) {
      return {
        width: Math.min(mm, Lm) - 2 * Pm,
        height: Math.min(Hm, Lm) - 2 * Pm
      }
    }

    function hm(mm, Hm, Um) {
      const dm = Fm(mm, Hm),
        {
          numLines: Am,
          charsPerLine: Dm
        } = xm[Um];
      return {
        numLines: Math.max(1, Math.floor(Am / Bm * dm.height)),
        charsPerLine: Math.max(1, Math.floor(Dm * dm.width))
      }
    }

    function bm(mm, Hm, Um, dm) {
      const {
        numLines: xm,
        charsPerLine: Am
      } = hm(Um, dm, Hm);
      return qm(mm, xm, Am, !1)
    }
    const am = Math.max(...xm.map(((mm, Hm) => {
        const {
          numLines: Um,
          charsPerLine: dm
        } = hm(Lm, Lm, Hm);
        return Um * (3 * dm + 1)
      }))),
      km = (Math.max(17e3, am + 1e3), 32e3);

    function Rm(mm) {
      return mm.slice(0, km)
    }
    const lm = 512e3,
      Im = 64,
      Nm = lm;

    function sm(mm) {
      const Hm = Math.max(0, Nm - mm);
      return Math.min(lm, Hm)
    }

    function pm(mm, Hm) {
      return mm.slice(0, sm(Hm))
    }
    const Mm = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      hB: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function Km(mm, Hm) {
      const {
        numLines: Um,
        charsPerLine: dm
      } = Mm[Hm];
      return qm(mm, Um, dm, !1)
    }

    function Qm(mm, Hm) {
      var Um;
      return (null !== (Um = mm.codePointAt(Hm)) && void 0 !== Um ? Um : 0) > 65535
    }

    function qm(mm, Hm, Um, dm, xm) {
      (xm || dm) && (mm = mm.slice(0, null !== xm && void 0 !== xm ? xm : Hm * Um));
      const Am = mm.split("\n");
      if (Am.length > Hm && Am.splice(Hm, Am.length - Hm), !dm)
        for (let Dm = 0; Dm < Am.length; Dm++) {
          const mm = Am[Dm];
          if (mm.length > Um) {
            const dm = Um > 1 && Qm(mm, Um - 1) ? Um - 1 : Um;
            Am[Dm] = mm.substring(0, dm), Am.length < Hm && Am.splice(Dm + 1, 0, mm.substring(dm))
          }
        }
      return Am.join("\n")
    }
  },
  42411: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Rm,
      m: () => km,
      o: () => hm
    });
    var dm = Um(40201);
    const xm = !1,
      Am = 12e3,
      Dm = 101,
      Bm = dm.b,
      Pm = (() => {
        const mm = (Am / 1e3) ** (1 / (Dm - 2)),
          Hm = 1e3 / Bm,
          Um = [0, 0];
        for (let dm = 2; dm <= Dm; dm++) Um.push(Um[dm - 1] + Math.round(Hm * mm ** (dm - 2)) * Bm);
        return Um
      })();

    function Lm(mm) {
      return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
    }

    function Fm(mm) {
      return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
    }

    function hm(mm) {
      let Hm;
      if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
      else
        for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
      return {
        level: Hm,
        xpIntoLevel: mm - Fm(Hm),
        xpForNextLevel: Lm(Hm)
      }
    }
    const bm = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      am = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function km(mm) {
      return am[function(mm) {
        var Hm;
        return (null !== (Hm = bm.findLast((Hm => {
          let [, Um] = Hm;
          return mm >= Um
        }))) && void 0 !== Hm ? Hm : bm[0])[0]
      }(mm)]
    }
    const Rm = "trophy"
  },
  10451: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      g: () => xm
    });
    const dm = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  },
  8615: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42496: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42504: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
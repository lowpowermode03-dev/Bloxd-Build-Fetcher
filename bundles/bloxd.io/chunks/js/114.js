export const id = 114;
export const ids = [114, 298, 317];
export const modules = {
  42086: (mm, xm, Qm) => {
    function am(mm) {
      return "CubeBlock" === mm || "SlabBlock" === mm || "StairsBlock" === mm
    }

    function Xm(mm) {
      return am(mm) || "TwoDBlock" === mm
    }
    Qm.d(xm, {
      e: () => am,
      f: () => Xm
    })
  },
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
  42094: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      d: () => Ym
    });
    var am = Qm(6955),
      Xm = Qm(6959);
    let Om = null,
      nm = null;

    function gm(mm) {
      const xm = mm.startsWith(Xm.h),
        Qm = mm.startsWith(Xm.k),
        [am, Om = am, nm = am] = (xm ? mm.slice(Xm.h.length) : Qm ? mm.slice(Xm.k.length) : mm).split(Xm.g);
      return {
        top: am,
        left: Om,
        right: nm,
        half: xm,
        pane: Qm
      }
    }

    function Ym() {
      return nm ??= Qm.e(0).then((() => Qm(45005))).then((mm => {
        let {
          BLOCK_FACE_RUNS: xm,
          BLOCK_FACES: Qm,
          MAX_FACE_ITEM_ID: am
        } = mm;
        Om = {
          codes: (0, Xm.D)(xm, am + 1),
          pool: Qm.split(Xm.v).map(gm)
        }
      }), (mm => {
        throw nm = null, mm
      })), nm
    }

    function cm(mm) {
      const xm = null === Om ? void 0 : (0, am.e)(mm),
        Qm = void 0 === xm ? 0 : Om.codes[xm];
      return 0 === Qm ? void 0 : Om.pool[Qm - 1]
    }
  },
  42122: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => nm
    });
    var am = Qm(6959);
    let Xm = null,
      Om = null;

    function nm() {
      return Om ??= Qm.e(311).then((() => Qm(41952))).then((mm => {
        let {
          ITEM_SPRITES: xm,
          ITEM_SPRITES_WITHOUT_FILE: Qm,
          ITEM_FILES_WITHOUT_SPRITE: Om
        } = mm;
        Xm = function(mm, xm, Qm) {
          const Xm = new Set,
            Om = (0, am.C)(xm);
          let nm = 0;
          for (const [am, gm] of mm.entries()) am === Om[nm] ? nm++ : Xm.add(gm);
          if ("" !== Qm)
            for (const gm of Qm.split(am.v)) Xm.add(gm);
          return Xm
        }(xm.split(am.v), Qm, Om)
      }), (mm => {
        throw Om = null, mm
      })), Om
    }

    function gm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = Xm) || void 0 === Qm ? void 0 : Qm.has(mm)) && void 0 !== xm && xm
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
  },
  42009: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Zm,
      c: () => rm,
      f: () => dm,
      g: () => sm
    });
    var am = Qm(42015),
      Xm = Qm(11424),
      Om = Qm(11504),
      nm = Qm(42022),
      gm = Qm(42024),
      Ym = Qm(42032),
      cm = Qm(11834),
      Km = Qm(11960),
      ym = Qm(42038),
      em = Qm(12186),
      Fm = Qm(11292),
      bm = Qm(12442),
      Vm = Qm(42047),
      Dm = Qm(42050),
      um = Qm(12472),
      Pm = Qm(42056),
      tm = Qm(42065),
      Jm = Qm(135);
    const Am = {
        redTeam: Om.e,
        blueTeam: Dm.c,
        greenTeam: tm.h,
        yellowTeam: um.g,
        cyanTeam: Ym.i,
        whiteTeam: Fm.faPlus,
        pinkTeam: Km.e,
        grayTeam: ym.e,
        blackTeam: Vm.g,
        orangeTeam: Pm.g,
        lilacTeam: nm.f,
        purpleTeam: em.d,
        magentaTeam: gm.g,
        brownTeam: am.h,
        limeTeam: Xm.faBolt,
        lightGrayTeam: cm.h,
        lightBlueTeam: bm.h
      },
      Zm = Object.fromEntries(Object.values(Am).map((mm => [km(mm), mm])));

    function km(mm) {
      return `team-${mm.iconName}`
    }
    const om = new Map;
    for (const [Gm, fm] of Object.entries(Am)) {
      const mm = km(fm),
        xm = Jm.s[Gm];
      xm && om.set(xm.toLowerCase(), {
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
    let Sm = !1;
    const Tm = new Set;

    function rm(mm) {
      if (mm !== Sm) {
        Sm = mm;
        for (const mm of Tm) mm()
      }
    }

    function dm(mm) {
      var xm;
      return "string" === typeof mm && Sm && null !== (xm = om.get(mm.toLowerCase())) && void 0 !== xm ? xm : null
    }

    function sm(mm) {
      return Tm.add(mm), () => {
        Tm.delete(mm)
      }
    }
  },
  42003: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      g: () => cm,
      k: () => em,
      o: () => ym,
      s: () => Fm
    });
    var am = Qm(12570),
      Xm = Qm(10422),
      Om = Qm(42005),
      nm = Qm(1845);

    function gm(mm) {
      const [xm, Qm, , , am] = mm.icon;
      return {
        width: xm,
        height: Qm,
        path: "string" === typeof am ? am : am.join(" ")
      }
    }
    const Ym = new Map([
      ["trophy", gm(am.d)]
    ]);

    function cm(mm) {
      var xm;
      return null !== (xm = Ym.get(mm)) && void 0 !== xm ? xm : null
    }
    const Km = new Set(Xm.c.filter((mm => mm !== Om.f)));

    function ym(mm, xm) {
      return Km.has(mm) && !xm(mm)
    }

    function em() {
      return void 0 !== (0, nm.f)("brands") && void 0 !== (0, nm.f)("solid")
    }

    function Fm(mm) {
      const xm = (0, nm.d)(mm, (0, nm.j)(mm));
      return xm ? gm(xm) : null
    }
  },
  42097: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      f: () => Ym,
      h: () => gm,
      j: () => cm
    });
    var am = Qm(2705);
    let Xm = null,
      Om = 0;
    const nm = new Set;

    function gm() {
      return Xm
    }

    function Ym() {
      return Om
    }

    function cm(mm) {
      Xm = mm, Om++, (0, am.e)();
      for (const xm of nm) xm()
    }

    function Km(mm) {
      nm.add(mm)
    }
  },
  42114: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm
    });
    var am = Qm(42122);
    let Xm = null,
      Om = null;

    function nm() {
      return Xm ??= Qm.e(87).then((() => Qm(45011))).catch((mm => {
        throw Xm = null, mm
      })), Xm
    }

    function gm() {
      return Om ??= Promise.all([nm(), (0, am.c)()]).then((mm => {
        let [xm] = mm;
        return xm
      }), (mm => {
        throw Om = null, mm
      })), Om
    }
  },
  42078: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xx,
      e: () => Vx,
      i: () => Hm,
      l: () => xx,
      p: () => gx,
      q: () => Qx,
      u: () => ax,
      v: () => Jx,
      w: () => mx,
      z: () => Cm
    });
    var am = Qm(8568),
      Xm = Qm(10431),
      Om = Qm(42086),
      nm = Qm(42094),
      gm = Qm(39771),
      Ym = Qm(6955),
      cm = Qm(6953),
      Km = Qm(1845),
      ym = Qm(42e3),
      em = Qm(89),
      Fm = Qm(1513),
      bm = Qm(42009),
      Vm = Qm(42097),
      Dm = Qm(135),
      um = Qm(42099);
    const Pm = "Jetbrains Mono",
      tm = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Jm = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Am(mm) {
      return mm.split(",").map((mm => {
        const [xm, Qm = xm] = mm.slice(2).split("-");
        return [parseInt(xm, 16), parseInt(Qm, 16)]
      }))
    }
    const Zm = {
        latin: Am(tm),
        rest: Am(Jm)
      },
      km = new RegExp(`[${Zm.rest.map((mm=>{let[xm,Qm]=mm;return`\\u{${xm.toString(16)}}-\\u{${Qm.toString(16)}}`})).join("")}]`, "u");

    function om(mm) {
      return xm => {
        console.warn(`[bloxd-wasm-client] the text font's ${mm} file did not load`, xm)
      }
    }
    const Sm = ["latin", "rest"];
    const Tm = new Set,
      rm = new Set;
    let dm = !1;
    var sm = Qm(42114),
      Gm = Qm(12903),
      fm = Qm(12261),
      hm = Qm(12453),
      Um = Qm(12592),
      Nm = Qm(12739),
      wm = Qm(12753),
      Im = Qm(12775),
      Em = Qm(42003);
    const Bm = {
        youtube: Gm.f,
        "person-military-pointing": fm.h,
        sparkle: hm.h,
        user: Um.i,
        wifi: Nm.faWifi,
        wrench: wm.e,
        zap: Im.f,
        ...bm.b
      },
      pm = new Map(Object.entries(Bm).map((mm => {
        let [xm, Qm] = mm;
        return [xm, (0, Em.c)(Qm)]
      })));
    let lm = !1;
    const Mm = new Set;
    const im = 397,
      Wm = 1,
      jm = {
        translate: mm => [mm],
        keyBindingText: mm => mm,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let qm = null,
      zm = 0,
      Lm = "none";

    function Cm() {
      return zm
    }
    const Rm = new Set;

    function Hm(mm) {
      return Rm.add(mm), () => {
        Rm.delete(mm)
      }
    }

    function mx() {
      zm++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Tm.clear(), rm.clear(), dm = !1, Lm = "all") : "none" === Lm && (Lm = "notBoards");
      for (const mm of Rm) mm()
    }(0, bm.g)((() => {
      mx(!1)
    })), (0, Km.t)((() => {
      (function() {
        const mm = lm;
        return lm = !1, mm
      })() && mx(!1)
    }));
    const xx = new class {
      constructor(mm) {
        this.loaded = mm, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Pm, `url(${(0,um.h)()}) format("woff2")`, {
            unicodeRange: tm
          }).load().then((mm => {
            document.fonts.add(mm), this.land("latin")
          }), om("Latin"));
          const mm = new FontFace(Pm, `url(${(0,um.i)()}) format("woff2")`, {
            unicodeRange: Jm,
            display: "swap"
          });
          document.fonts.add(mm), mm.loaded.then((() => {
            this.land("rest")
          }), om("rest")), this.rest = mm, this.restWanted && mm.load()
        }
        return this.latin
      }
      land(mm) {
        this.landed.add(mm), this.loaded(mm)
      }
      drawsWithout(mm, xm) {
        return !this.landed.has(mm) && ("latin" === mm || km.test(xm) || xm.includes("\\u"))
      }
      loadRest() {
        var mm;
        this.restWanted || (this.restWanted = !0, null === (mm = this.rest) || void 0 === mm || mm.load())
      }
      async untilLoadedFor(mm) {
        await this.load(), this.loadFor(mm), await document.fonts.load(`16px '${Pm}'`, mm).catch((xm => {
          console.warn("[bloxd-wasm-client] the text font did not load for", mm, xm)
        }))
      }
      loadFor(mm) {
        !this.restWanted && km.test(mm) && this.loadRest()
      }
    }((mm => {
      mx(function(mm) {
        return Tm.has(mm)
      }(mm))
    }));

    function Qx(mm) {
      Object.assign(jm, mm), jm.loadsFontRest && xx.loadRest(), mx(!1)
    }

    function ax(mm) {
      if (mm === qm) return;
      const xm = qm;
      qm = mm,
        function(mm) {
          if (dm) return !0;
          const xm = mm.flatMap((mm => null === mm ? [] : [(0, Dm.Rb)(mm)]));
          for (const Qm of rm)
            for (const mm of xm)
              if (Qm.includes(mm)) return !0;
          return !1
        }([xm, mm]) && mx()
    }

    function Xx(mm) {
      if ("none" === Lm || null === mm) return;
      mm(im, "all" === Lm ? 0 : Wm, new Uint8Array(0)) && (Lm = "none")
    }
    const Ox = new Map,
      nx = new Map;

    function gx() {
      nx.clear();
      for (const [mm, {
          image: xm
        }] of Ox) null !== xm && nx.set(mm, xm);
      Ox.clear(), mx(!1)
    }

    function Yx(mm, xm, Qm) {
      var am;
      const Xm = Qm ? `${mm}#${Qm.join(",")}` : mm,
        Om = Ox.get(Xm);
      if (Om) return Om.image;
      const nm = {
        image: null !== (am = nx.get(Xm)) && void 0 !== am ? am : null
      };
      return Ox.set(Xm, nm), xm().then((async mm => {
        if (null === mm) return null;
        const xm = new Image;
        xm.crossOrigin = "anonymous", xm.src = mm, await xm.decode();
        const am = await createImageBitmap(xm);
        if (!Qm) return am;
        try {
          return function(mm, xm) {
            let [Qm, am, Xm] = xm;
            const Om = (0, ym.h)(mm.width, mm.height),
              {
                canvas: nm
              } = Om;
            return Om.drawImage(mm, 0, 0), Om.globalCompositeOperation = "multiply", Om.fillStyle = `rgb(${Qm}, ${am}, ${Xm})`, Om.fillRect(0, 0, nm.width, nm.height), Om.globalCompositeOperation = "destination-in", Om.drawImage(mm, 0, 0), nm
          }(am, Qm)
        } finally {
          am.close()
        }
      })).then((mm => {
        Ox.get(Xm) === nm && nx.delete(Xm), mm !== nm.image && (nm.image = mm, mx(!1))
      }), (xm => {
        console.warn(`[bloxd-wasm-client] text icon ${mm} did not load`, xm), Ox.get(Xm) === nm && (Ox.delete(Xm), bx(), nx.delete(Xm), null !== nm.image && mx(!1))
      })), nm.image
    }(0, Vm.e)(gx);
    const vx = new Set(am.c),
      cx = 2e3,
      Kx = 6e4;
    let yx, ex = cx,
      Fx = -1 / 0;

    function bx() {
      const mm = performance.now();
      mm - Fx > 2 * Kx && (ex = cx), Fx = mm, void 0 === yx && (yx = setTimeout((() => {
        yx = void 0;
        for (const mm of [ux, Px]) "failed" === mm.state && (mm.state = "unasked");
        mx(!1)
      }), ex), ex = Math.min(2 * ex, Kx))
    }

    function Vx() {
      (0, sm.c)().catch((() => {}))
    }

    function Dx(mm) {
      return vx.has(mm) ? Yx(`icon:${mm}`, (async () => {
        var xm, Qm;
        return null !== (xm = null === (Qm = (0, Vm.h)()) || void 0 === Qm ? void 0 : Qm.textureUrl(mm)) && void 0 !== xm ? xm : (await (0, sm.b)()).ingameIconUrl(mm)
      })) : null
    }
    const ux = {
        state: "unasked",
        load: cm.e
      },
      Px = {
        state: "unasked",
        load: nm.d
      };

    function tx(mm) {
      return "unasked" === mm.state && (mm.state = "loading", mm.load().then((() => {
        mm.state = "in", mx(!1)
      }), (xm => {
        mm.state = "failed", bx(), console.warn("[bloxd-wasm-client] an item icon table did not load, so text icons that need it are blank until it does", xm)
      }))), "in" === mm.state
    }
    const Jx = {
      get canSeeRealPlayerNames() {
        return em.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return em.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return qm
      },
      shownPlayerName: mm => (0, Fm.h)(mm, jm.hiddenNames),
      translate: (mm, xm) => {
        const Qm = "object" === typeof xm && null !== xm ? xm : void 0;
        return jm.translate(mm, (0, Fm.k)(Qm, jm.hiddenNames))
      },
      keyBindingText: mm => jm.keyBindingText(mm),
      socialBadge: mm => jm.socialBadge(mm, jm.hiddenNames),
      iconImage: function(mm, xm) {
        if (vx.has(mm)) return Dx(mm);
        const am = (0, Ym.e)(mm),
          Km = void 0 === am ? void 0 : (0, gm.itemTypeNameOf)(am);
        if ("Gun" === Km) return null;
        const ym = (0, Om.e)(Km);
        if (ym) {
          if (!tx(Px)) return null;
          const am = (0, nm.b)(mm);
          if (void 0 !== am && !am.pane) return function(mm, xm) {
            const am = Math.min(256, Math.max(1, Math.round(xm)));
            return Yx(`block:${am}|${mm}`, (async () => {
              const {
                wasmIconQueries: xm
              } = await Promise.all([Qm.e(103), Qm.e(264)]).then((() => Qm(44779))), Xm = await xm.blockIcon({
                name: mm,
                size: am,
                lineWidth: 1
              });
              if ("" === Xm) throw new Error("the page's item tables or the block atlas did not load");
              return Xm
            }))
          }(mm, xm)
        }
        if (!tx(ux)) return null;
        const em = (0, cm.d)(mm);
        if (ym && void 0 === em) return null;
        const Fm = void 0 !== am && "GrayscaleArmour" === (0, gm.itemTypeOf)(am) || Object.hasOwn(Xm.e, mm),
          bm = null !== em && void 0 !== em ? em : mm;
        return Yx(`item:${bm}`, (async () => {
          var mm, xm;
          const Qm = (0, Vm.h)(),
            am = await (0, sm.c)();
          return null !== (mm = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.textureUrl(bm)) && void 0 !== xm ? xm : am.itemSpriteUrl(bm)) && void 0 !== mm ? mm : am.notFoundUrl()
        }), Fm ? (0, Xm.f)(mm) : void 0)
      },
      effectImage: Dx,
      rankIcon: function(mm) {
        const xm = pm.get(mm);
        if (xm) return xm;
        const Qm = (0, Em.s)(mm);
        return Qm ? (pm.set(mm, Qm), Qm) : ((0, Em.k)() ? Mm.has(mm) || (Mm.add(mm), console.warn(`[bloxd-wasm-client] unknown rank icon "${mm}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : lm = !0, null)
      },
      isItemName: mm => void 0 !== (0, Ym.e)(mm),
      glyphsShown: mm => {
        xx.loadFor(mm)
      },
      boardDrawn: (mm, xm) => {
        ! function(mm, xm, Qm) {
          for (const am of Sm) Qm.drawsWithout(am, mm) && Tm.add(am);
          !xm || dm || rm.has(mm) || (rm.add(mm), rm.size > 64 && (rm.clear(), dm = !0))
        }(mm, xm, xx)
      }
    }
  },
  42099: (mm, xm, Qm) => {
    function am() {
      return Qm(42103)
    }

    function Xm() {
      return Qm(42112)
    }

    function Om(mm) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
    }
    Qm.d(xm, {
      d: () => Om,
      h: () => am,
      i: () => Xm
    })
  },
  41993: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41997: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => zx,
      d: () => Nx,
      g: () => Ex
    });
    var am = Qm(42073),
      Xm = Qm(8415),
      Om = Qm(2338),
      nm = Qm(42e3);
    const gm = 32;

    function Ym(mm) {
      return Array.from(mm).length
    }

    function cm(mm) {
      const xm = [""];
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        am = "";
      const Xm = () => {
        xm.push(""), Qm = 0, am = ""
      };
      for (const Om of mm.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Om)) Xm();
        else if (/^\s+$/.test(Om)) am += Om;
      else if (Om.length > 0) {
        const mm = Array.from(Om);
        Qm > 0 && Qm + am.length + mm.length > gm && Xm(), xm[xm.length - 1] += am, Qm += am.length, am = "";
        for (const am of mm) Qm >= gm && Xm(), xm[xm.length - 1] += am, Qm++
      }
      return xm[xm.length - 1] += am, xm
    }
    var Km = Qm(428),
      ym = Qm(454),
      em = Qm(2909),
      Fm = Qm(2903),
      bm = Qm(42003);
    const Vm = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Dm = 41;

    function um(mm) {
      return (0, em.n)(mm.size, mm.face)
    }

    function Pm(mm) {
      return "object" === typeof mm && null !== mm
    }

    function tm(mm, xm) {
      const Qm = "number" === typeof mm ? mm : "string" === typeof mm ? Number(mm.replace("px", "")) : NaN;
      return Number.isFinite(Qm) && Qm > 0 ? Qm : xm
    }

    function Jm(mm) {
      return Pm(mm) ? mm : void 0
    }

    function Am(mm) {
      const xm = "number" === typeof mm ? Km.B[mm] : mm;
      return "string" === typeof xm && Object.hasOwn(Km.k, xm) ? Km.k[xm] : void 0
    }

    function Zm(mm, xm) {
      return "string" === typeof mm ? mm : Pm(mm) ? "string" === typeof mm.translationKey ? xm.translate(mm.translationKey, mm.params).map((mm => "string" === typeof mm ? mm : mm.icon)).join("") : "string" === typeof mm.entityName ? xm.shownPlayerName(mm.entityName) : "" : void 0 === mm || null === mm ? "" : String(mm)
    }

    function km(mm, xm, Qm, am) {
      if (!Array.isArray(mm)) return [];
      const Xm = [];
      for (const Km of mm) {
        var Om, nm, gm, Ym, cm;
        if (Pm(Km) && "chatTag" in Km) {
          Xm.push({
            kind: "rank",
            rank: Km
          });
          continue
        }
        if (Pm(Km) && "icon" in Km && !("mainRGB" in Km)) {
          const mm = Jm(Km.style);
          Xm.push({
            kind: "icon",
            icon: String(Km.icon),
            size: tm(null === mm || void 0 === mm ? void 0 : mm.fontSize, Vm.DEFAULT_FONT_SIZE),
            colour: (0, ym.Bc)(mm),
            opacity: (0, em.j)(null === mm || void 0 === mm ? void 0 : mm.opacity)
          });
          continue
        }
        if (Pm(Km) && (0, ym.Ub)(Km)) {
          const mm = Km;
          Xm.push({
            kind: "bar",
            bar: mm,
            ...(0, em.r)(mm, xm)
          });
          continue
        }
        let mm, Fm;
        Pm(Km) && (0, ym.Rb)(Km) ? (mm = Qm.keyBindingText(String(Km.action)), Fm = Jm(Km.style)) : Pm(Km) && "str" in Km ? (mm = Km.str, Fm = Jm(Km.style)) : (mm = Km, Fm = Pm(Km) && "entityName" in Km ? {
          color: (0, ym.Bc)(Jm(Km.style))
        } : void 0);
        const bm = tm(null === (Om = Fm) || void 0 === Om ? void 0 : Om.fontSize, xm),
          Dm = null !== (nm = (0, ym.Bc)(Fm)) && void 0 !== nm ? nm : am,
          um = {
            fontWeight: null === (gm = Fm) || void 0 === gm ? void 0 : gm.fontWeight,
            fontStyle: null === (Ym = Fm) || void 0 === Ym ? void 0 : Ym.fontStyle
          },
          Am = (0, em.j)(null === (cm = Fm) || void 0 === cm ? void 0 : cm.opacity);
        if (Pm(mm) && "string" === typeof mm.translationKey) {
          const xm = Qm.translate(mm.translationKey, mm.params);
          if (xm.some((mm => "string" !== typeof mm))) {
            for (const mm of xm) Xm.push("string" === typeof mm ? {
              kind: "text",
              text: mm,
              size: bm,
              colour: Dm,
              face: um,
              opacity: Am
            } : {
              kind: "icon",
              icon: mm.icon,
              size: bm,
              opacity: Am
            });
            continue
          }
        }
        Xm.push({
          kind: "text",
          text: Zm(mm, Qm),
          size: bm,
          colour: Dm,
          face: um,
          opacity: Am
        })
      }
      return Xm
    }

    function om(mm) {
      return void 0 !== mm && "rank" !== mm.kind
    }

    function Sm(mm, xm) {
      const Qm = om(mm),
        am = om(xm);
      return void 0 === mm && !am || !Qm && void 0 === xm ? 0 : Qm !== am ? .5 * Vm.HORIZONTAL_PADDING : 0
    }

    function Tm(mm) {
      return "bar" === mm.kind ? mm.height : "rank" === mm.kind ? Vm.DEFAULT_FONT_SIZE : mm.size
    }

    function rm(mm, xm, Qm) {
      return "icon" === mm.kind ? mm.size : "bar" === mm.kind ? mm.width : "rank" === mm.kind ? mm.rank.icon === Km.n ? Fm.b + Vm.HORIZONTAL_PADDING : function(mm, xm) {
        const Qm = xm.rankIcon(mm.rank.icon);
        return Qm ? Dm * (Qm.width / Qm.height) : Dm
      }(mm, Qm) + Vm.HORIZONTAL_PADDING : (Qm.glyphsShown(mm.text), xm.font = um(mm), xm.measureText(mm.text).width)
    }

    function dm(mm, xm, Qm) {
      if (0 === mm.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let am = 0;
      for (const nm of mm) am = Math.max(am, Tm(nm));
      const Xm = [];
      let Om = Sm(void 0, mm[0]);
      for (let nm = 0; nm < mm.length; nm++) {
        const am = Om;
        Om += rm(mm[nm], xm, Qm), Om += Sm(mm[nm], mm[nm + 1]), Xm.push({
          x: am,
          width: Om - am
        })
      }
      return {
        width: Om,
        height: am + Vm.VERTICAL_PADDING,
        sizes: Xm
      }
    }

    function sm(mm, xm, Qm, am, Xm, Om, nm) {
      xm += Sm(void 0, mm[0]);
      for (let gm = 0; gm < mm.length; gm++) {
        const Ym = Gm(mm[gm], xm, Qm, am, Xm, Om, nm);
        xm += 0 === Ym ? 0 : Ym + Sm(mm[gm], mm[gm + 1])
      }
    }

    function Gm(mm, xm, Qm, am, Xm, Om, nm, gm) {
      var Ym;
      if ("icon" === mm.kind) {
        var cm;
        const am = Qm + Vm.VERTICAL_PADDING / 2,
          gm = null !== (cm = mm.opacity) && void 0 !== cm ? cm : 1,
          Ym = (0, bm.g)(mm.icon);
        var ym;
        if (Ym) return Nm(Ym, xm, am, mm.size, null !== (ym = mm.colour) && void 0 !== ym ? ym : "white", gm, Xm), mm.size;
        if ((0, bm.o)(mm.icon, Om.isItemName)) {
          const Qm = Om.rankIcon(mm.icon);
          var Pm;
          if (Qm) Nm(Qm, xm, am, mm.size, null !== (Pm = mm.colour) && void 0 !== Pm ? Pm : "white", gm, Xm);
          return mm.size
        }
        const Km = Om.iconImage(mm.icon, mm.size);
        return Km && nm.push({
          image: Km,
          x: xm,
          y: am,
          size: mm.size,
          opacity: gm
        }), mm.size
      }
      if ("bar" === mm.kind) return (0, em.o)(Xm, mm.bar, {
        x: xm,
        y: Qm + (am - mm.height) / 2,
        width: mm.width,
        height: mm.height
      }), mm.width;
      if ("rank" === mm.kind) {
        const nm = null !== gm && void 0 !== gm ? gm : rm(mm, Xm, Om);
        return function(mm, xm, Qm, am, Xm, Om, nm) {
          var gm, Ym;
          const {
            rank: cm
          } = mm;
          if (cm.icon === Km.n) return void(0, Fm.i)(Om, xm, Qm, am, Xm, ((mm, xm, Qm, am, Xm, nm) => {
            wm(Om, mm, xm, Qm, am, Xm, nm)
          }));
          Om.fillStyle = cm.mainRGB, Om.fillRect(xm, Qm, am, Xm);
          const ym = nm.rankIcon(cm.icon);
          if (!ym) return;
          const em = Dm / ym.height,
            bm = xm + (am - ym.width * em) / 2,
            Vm = Qm + (Xm - Dm) / 2;
          wm(Om, new Path2D(ym.path), bm, Vm, em, (null === (gm = cm.nameTag) || void 0 === gm ? void 0 : gm.iconRGB) || "white", (null === (Ym = cm.nameTag) || void 0 === Ym ? void 0 : Ym.iconShadowRGB) || "black")
        }(mm, xm, Qm, nm, am, Xm, Om), nm
      }
      if (0 === mm.text.length) return 0;
      const tm = um(mm);
      Xm.font = tm;
      const Jm = null !== gm && void 0 !== gm ? gm : Xm.measureText(mm.text).width;
      return (0, em.w)(Xm, null !== (Ym = mm.opacity) && void 0 !== Ym ? Ym : 1, (() => {
        var Om;
        ! function(mm, xm, Qm, am, Xm, Om) {
          const nm = Vm.TEXT_SHADOW_WIDTH;
          Om.font = am, Om.fillStyle = "black";
          for (const gm of [-1, 1])
            for (const am of [-1, 1]) Om.fillText(mm, xm + nm * gm, Qm + nm * am);
          Om.fillStyle = Xm, Om.fillText(mm, xm, Qm)
        }(mm.text, xm, fm(Qm, am), tm, null !== (Om = mm.colour) && void 0 !== Om ? Om : "white", Xm)
      })), Jm
    }

    function fm(mm, xm) {
      return mm + xm - Vm.VERTICAL_PADDING + 5
    }

    function hm(mm, xm, Qm, am) {
      const Xm = fm(xm, Qm);
      let Om = xm + Qm;
      for (const nm of mm) "text" === nm.kind && nm.text.length > 0 && (am.font = um(nm), Om = Math.max(Om, Xm + Math.ceil(am.measureText(nm.text).actualBoundingBoxDescent) + Vm.TEXT_SHADOW_WIDTH + 1));
      return Om
    }

    function Um(mm, xm) {
      for (const {
          image: Qm,
          x: am,
          y: Xm,
          size: Om,
          opacity: nm
        }
        of mm) xm.imageSmoothingEnabled = !1, (0, em.w)(xm, nm, (() => {
        xm.drawImage(Qm, am, Xm, Om, Om)
      }))
    }

    function Nm(mm, xm, Qm, am, Xm, Om, nm) {
      const gm = am / Math.max(mm.width, mm.height);
      (0, em.w)(nm, Om, (() => {
        wm(nm, new Path2D(mm.path), xm + (am - mm.width * gm) / 2, Qm + (am - mm.height * gm) / 2, gm, Xm, "black")
      }))
    }

    function wm(mm, xm, Qm, am, Xm, Om, nm) {
      const gm = Vm.TEXT_SHADOW_WIDTH;
      for (const Ym of [-1, 1])
        for (const Om of [-1, 1]) Im(mm, xm, Qm + gm * Ym, am + gm * Om, Xm, nm);
      Im(mm, xm, Qm, am, Xm, Om)
    }

    function Im(mm, xm, Qm, am, Xm, Om) {
      mm.save(), mm.translate(Qm, am), mm.scale(Xm, Xm), mm.fillStyle = Om, mm.fill(xm), mm.restore()
    }

    function Em(mm, xm, Qm) {
      const am = "object" === typeof mm && null !== mm ? mm : {},
        Xm = function(mm, xm, Qm) {
          if (!Array.isArray(mm) || 0 === mm.length) return [];
          const am = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Om of km(mm, Vm.DEFAULT_FONT_SIZE, Qm)) {
            if ("text" !== Om.kind) {
              am[am.length - 1].items.push({
                content: Om,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Om.text.length) continue;
            const mm = am[am.length - 1].items.reduce(((mm, xm) => mm + ("text" === xm.content.kind ? Ym(xm.content.text) : xm.chars)), 0);
            cm(Om.text, mm).forEach(((mm, xm) => {
              xm > 0 && am.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), mm.length > 0 && am[am.length - 1].items.push({
                content: {
                  ...Om,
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
          let Xm = Vm.VERTICAL_PADDING / 2;
          for (const Om of am) {
            if (0 === Om.items.length) continue;
            const {
              width: mm,
              height: am,
              sizes: nm
            } = dm(Om.items.map((mm => mm.content)), xm, Qm);
            Om.items.forEach(((mm, xm) => {
              mm.size = nm[xm]
            })), Om.width = mm, Om.height = am, Om.y = Xm, Xm += am + Vm.LINE_SPACING
          }
          return am
        }(am.content, xm, Qm);
      let Om = 0,
        nm = Vm.VERTICAL_PADDING,
        gm = 0;
      for (const Ym of Xm) {
        Om = Math.max(Om, Ym.width + 2 * Vm.HORIZONTAL_PADDING), nm += Ym.height + Vm.LINE_SPACING;
        for (const mm of Ym.items) gm += mm.chars
      }
      const Km = "string" === typeof am.backgroundColor ? am.backgroundColor : "#22283b";
      return {
        width: Om,
        height: nm,
        chars: gm,
        draw: (mm, xm) => {
          const am = [];
          if (mm.fillStyle = Km, mm.fillRect(0, 0, Om, nm), null === xm)
            for (const Om of Xm) Om.items.length > 0 && sm(Om.items.map((mm => mm.content)), 0, Om.y, Om.height, mm, Qm, am);
          else {
            let Om = 0;
            for (const nm of Xm)
              for (const Xm of nm.items) {
                if (Om >= xm) break;
                Gm("text" === Xm.content.kind ? {
                  ...Xm.content,
                  text: Xm.content.text.substring(0, xm - Om)
                } : Xm.content, Xm.size.x, nm.y, nm.height, mm, Qm, am, Xm.size.width), Om += Xm.chars
              }
          }
          Um(am, mm)
        }
      }
    }
    const Bm = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function pm(mm, xm) {
      const Qm = null === mm || void 0 === mm ? void 0 : mm.foregroundColour;
      if ("string" === typeof Qm) return Qm;
      const am = [...Array.isArray(Qm) && Qm.length > 0 ? Qm : Bm].sort(((mm, xm) => mm.healthFraction - xm.healthFraction)),
        Xm = am.find((mm => xm <= mm.healthFraction));
      return (null !== Xm && void 0 !== Xm ? Xm : am[am.length - 1]).colour
    }

    function lm(mm, xm) {
      const Qm = ["#000000", "#ffffff"].map((Qm => (xm.fillStyle = Qm, xm.fillStyle = mm, xm.fillStyle)));
      return Qm[0] === Qm[1] && /^#[0-9a-f]{6}$/.test(Qm[0]) ? parseInt(`${Qm[0].slice(1)}ff`, 16) : null
    }

    function Mm(mm) {
      return "number" === typeof mm ? Math.max(0, Math.min(1, mm)) : null
    }
    const im = '],"health":';
    var Wm = Qm(8568),
      jm = Qm(1518),
      qm = Qm(2911);
    const zm = "#22283b",
      Lm = "#1a1e2d",
      Cm = 10,
      Rm = 3,
      Hm = 3;
    var mx = Qm(2769),
      xx = Qm(42009);
    const Qx = 64,
      ax = 69;

    function Xx(mm) {
      return "object" !== typeof mm || null === mm || Array.isArray(mm) ? void 0 : mm
    }
    const Ox = new Set(Wm.c);

    function nx(mm, xm) {
      return "string" === typeof mm ? tm(mm, xm) : xm
    }

    function gx(mm) {
      return nx(mm.width, Rm)
    }

    function Yx(mm, xm) {
      var Qm;
      const am = null !== (Qm = mm.applyTo) && void 0 !== Qm ? Qm : "both";
      return "both" === am || am === xm
    }

    function vx(mm) {
      const xm = gx(mm);
      return "glow" === mm.style ? xm * Hm : Math.ceil(xm / 2) + 1
    }

    function cx(mm, xm, Qm) {
      var am, Xm;
      const Om = null !== (am = Xx(mm.info)) && void 0 !== am ? am : {},
        nm = "string" === typeof mm.name ? mm.name : "",
        gm = Om.subtitle;
      if (Array.isArray(Om.content) && 0 === Om.content.length && !(Array.isArray(gm) && gm.length > 0)) return null;
      const Ym = "number" === typeof mm.hideNameSeed ? mm.hideNameSeed : null,
        cm = "" === nm || !0 === mm.mesh ? nm : (0, jm.b)(nm, !Qm.canSeeRealPlayerNames, Ym);
      if (!cm && !Om.content) return null;
      const ym = "string" === typeof mm.colour ? mm.colour : "default",
        Fm = Object.hasOwn(Km.y, ym) ? Km.y[ym] : void 0,
        bm = Om.content ? km(Om.content, Vm.DEFAULT_FONT_SIZE, Qm, Fm) : [{
          kind: "text",
          text: cm,
          size: Vm.DEFAULT_FONT_SIZE,
          colour: Fm
        }],
        Dm = [],
        um = "boolean" === typeof mm.player ? mm.player : Array.isArray(mm.ranks),
        Pm = um ? (0, xx.f)(Om.backgroundColor) : null;
      Pm && Dm.push({
        kind: "rank",
        rank: Pm
      });
      for (const Km of Array.isArray(mm.ranks) ? mm.ranks : []) {
        const mm = Am(Km);
        null !== mm && void 0 !== mm && mm.nameTag && mm.visible && Dm.push({
          kind: "rank",
          rank: mm
        })
      }
      Dm.push(...bm);
      const tm = um && "" !== nm ? Qm.socialBadge(nm) : null;
      null !== tm && Dm.push({
        kind: "rank",
        rank: mx.h[tm]
      }), "number" === typeof mm.Ig && Dm.push({
        kind: "text",
        text: ` ${mm.Ig}m`,
        size: Vm.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Jm = gm ? km(gm, Vm.DEFAULT_SUBTITLE_FONT_SIZE, Qm) : null,
        Zm = Xx(Om.healthbar),
        om = Xx(Om.border),
        Sm = Array.isArray(mm.effects) ? mm.effects.filter((mm => "string" === typeof mm && Ox.has(mm))) : [],
        Tm = dm(Dm, xm, Qm),
        rm = dm(null !== Jm && void 0 !== Jm ? Jm : [], xm, Qm),
        Gm = {
          width: Vm.EFFECT_ICON_SIZE * Sm.length,
          height: Sm.length > 0 ? Vm.EFFECT_ICON_SIZE : 0
        },
        fm = om && Yx(om, "nametag") ? vx(om) : 0,
        Nm = nx(null === Zm || void 0 === Zm ? void 0 : Zm.height, Cm),
        wm = om && Yx(om, "healthbar") ? vx(om) : 0,
        Im = "never" === (null !== (Xm = null === Zm || void 0 === Zm ? void 0 : Zm.display) && void 0 !== Xm ? Xm : "onDamage") ? 0 : Nm + wm,
        Em = Math.max(Gm.height, fm),
        Bm = Math.max(Vm.VERTICAL_PADDING, Im, fm);
      let Mm = Math.max(Tm.width, rm.width, Gm.width);
      if (om) {
        const mm = vx(om) + Vm.HORIZONTAL_PADDING / 2;
        Mm = Math.max(Mm, Math.max(Tm.width, rm.width) + Vm.HORIZONTAL_PADDING + 2 * mm)
      }
      const im = Tm.height + rm.height + Em + Bm,
        Wm = Tm.width + Vm.HORIZONTAL_PADDING,
        Rm = rm.width + Vm.HORIZONTAL_PADDING,
        cx = Math.max(Wm, Rm),
        Kx = (Mm - cx) / 2,
        yx = Math.max(Gm.height, fm),
        ex = {
          y: im - Nm - wm,
          height: Nm
        },
        Fx = mm => ({
          filled: Math.round(cx * mm),
          fill: pm(Zm, mm),
          back: null === Zm || void 0 === Zm ? void 0 : Zm.backgroundColour
        });
      let bx = !1;
      const Vx = mm => (bx &&= null !== mm, mm),
        Dx = {
          ...Qm,
          iconImage: (mm, xm) => Vx(Qm.iconImage(mm, xm)),
          effectImage: mm => Vx(Qm.effectImage(mm))
        };
      let ux = null;
      return {
        width: Mm,
        height: im,
        draw: (mm, xm) => {
          bx = !0;
          const Qm = [],
            am = {
              x: Kx,
              y: yx,
              width: cx,
              height: Tm.height
            };
          if ((0, em.q)(mm, Om.backgroundColor, am, zm), sm(Dm, (Mm - Wm) / 2 + Vm.HORIZONTAL_PADDING / 2, yx, Tm.height, mm, Dx, Qm), Jm) {
            const xm = yx + Tm.height,
              am = {
                x: Kx,
                y: xm,
                width: cx,
                height: rm.height
              };
            (0, em.q)(mm, Om.subtitleBackgroundColor, am, Lm), sm(Jm, (Mm - Rm) / 2 + Vm.HORIZONTAL_PADDING / 2, xm, rm.height, mm, Dx, Qm)
          }
          let Xm = null;
          if (null !== xm) {
            const {
              filled: Qm,
              fill: am,
              back: Om
            } = Fx(xm);
            Om && (mm.fillStyle = Om, mm.fillRect(Kx, ex.y, cx, ex.height)), mm.fillStyle = am, mm.fillRect(Kx, ex.y, Qm, ex.height), Xm = {
              x: Kx,
              y: ex.y,
              width: cx,
              height: ex.height
            }
          }
          if (om) {
            const xm = [];
            Yx(om, "nametag") && xm.push({
              x: Kx,
              y: yx,
              width: cx,
              height: Tm.height + (Jm ? rm.height : 0)
            }), Xm && Yx(om, "healthbar") && xm.push(Xm), xm.length > 0 && function(mm, xm, Qm) {
              const am = gx(xm),
                Xm = am / 2,
                Om = mm => mm.width > 0 && mm.height > 0,
                nm = Qm.map((mm => ({
                  x: mm.x + Xm,
                  y: mm.y + Xm,
                  width: mm.width - am,
                  height: mm.height - am
                }))).filter(Om);
              if (0 === nm.length) return;
              const gm = xm => {
                const Qm = xm.filter(Om);
                if (0 !== Qm.length) {
                  mm.beginPath();
                  for (const xm of Qm) mm.rect(xm.x, xm.y, xm.width, xm.height);
                  mm.stroke()
                }
              };
              if (mm.save(), (0, em.v)(mm, "strokeStyle", (0, em.m)(mm, xm.colour, (0, em.f)(nm), "black"), "black"), mm.lineWidth = am, mm.lineJoin = "round", "glow" === xm.style) {
                var Ym;
                (0, em.v)(mm, "shadowColor", null !== (Ym = (0, qm.d)(xm.colour)) && void 0 !== Ym ? Ym : "black", "black"), mm.shadowBlur = am * Hm, gm(nm), gm(nm)
              } else if ("double" === xm.style) {
                gm(nm);
                const mm = am + 2;
                gm(nm.map((xm => ({
                  x: xm.x + mm,
                  y: xm.y + mm,
                  width: xm.width - 2 * mm,
                  height: xm.height - 2 * mm
                }))))
              } else gm(nm);
              mm.restore()
            }(mm, om, xm)
          }
          Um(Qm, mm);
          for (let Om = 0; Om < Sm.length; Om++) {
            const xm = Dx.effectImage(Sm[Om]);
            xm && (mm.imageSmoothingEnabled = !1, mm.drawImage(xm, 5 + ax * Om, 5, Qx, Qx))
          }
        },
        bar: (mm, xm) => {
          const {
            y: Qm
          } = ex, am = Math.round(Kx);
          if (!bx || om || "never" === (null === Zm || void 0 === Zm ? void 0 : Zm.display) || Math.abs(am - Kx) > 1e-6 || !Number.isInteger(Qm) || !Number.isInteger(im)) return null;
          if (Nm <= 0 || am > 0 || am + cx < Math.ceil(Mm)) return null;
          if (ux ??= Math.max(hm(Dm, yx, Tm.height, xm), hm(null !== Jm && void 0 !== Jm ? Jm : [], yx + Tm.height, rm.height, xm)), !(ux <= Qm)) return null;
          const Xm = {
            top: Qm,
            rows: Nm
          };
          if (null === mm) return {
            ...Xm,
            split: 0,
            fill: 0,
            back: 0
          };
          const Om = Fx(mm),
            nm = lm(Om.fill, xm),
            gm = Om.back ? lm(Om.back, xm) : 0;
          return null === nm || null === gm ? null : {
            ...Xm,
            split: Math.max(0, am + Om.filled),
            fill: nm,
            back: gm
          }
        }
      }
    }
    var Kx = Qm(715);

    function yx(mm) {
      const xm = /(\d*\.?\d+)px/.exec(mm);
      return xm ? Number(xm[1]) : null
    }

    function ex(mm) {
      return mm.split(/[\s,]+/).pop()
    }
    let Fx = !1;
    const bx = {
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
        drawText: function(mm, xm, Qm, am, Xm, Om) {
          if (Xm <= 0 || Om <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: nm,
            scale: gm
          } = this.setFont(mm);
          if (1 !== gm) {
            mm.save();
            try {
              return mm.scale(gm, gm), {
                height: this.drawLines(mm, xm, Qm / gm, am / gm, Xm / gm, Om / gm, nm).height * gm
              }
            } finally {
              mm.restore()
            }
          }
          return this.drawLines(mm, xm, Qm, am, Xm, Om, nm)
        },
        setFont: function(mm) {
          const {
            fontStyle: xm,
            fontVariant: am,
            fontWeight: Xm,
            fontSize: Om,
            font: nm
          } = this, gm = [xm, am, Xm, `${Om}px`, nm].filter(Boolean).join(" "), Ym = [
            [Xm, `${Om}px`, ex(nm)].filter(Boolean).join(" "), `${Om}px sans-serif`
          ], cm = mm.font, Km = function(mm, xm, Qm) {
            for (const am of xm) {
              mm.font = am;
              const xm = yx(mm.font),
                Xm = ex(am);
              if (null !== xm && Math.abs(xm - Qm) <= .5 && mm.font.toLowerCase().includes(Xm.toLowerCase())) return am
            }
            return null
          }(mm, [gm, ...Ym], Om);
          Km !== gm && function(mm, xm, am) {
            Fx || (Fx = !0, Promise.resolve().then((() => Qm(1595))).then((Qm => {
              let {
                zD: Xm
              } = Qm;
              Xm(new Error("A canvas didn't take canvasTxt's font"), {
                font: mm,
                RK: xm,
                drawnWith: null !== am && void 0 !== am ? am : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(gm, cm, Km);
          const ym = yx(mm.font);
          return null === Km && null !== ym && ym > 0 ? {
            contextPx: ym,
            scale: Om / ym
          } : {
            contextPx: Om,
            scale: 1
          }
        },
        shrinkToFit: function(mm, xm, Qm, am) {
          const {
            scale: Xm
          } = this.setFont(mm), Om = xm => xm.split("\n").reduce(((xm, Qm) => Math.max(xm, mm.measureText(Qm).width * Xm)), 0);
          if (Om((0, Kx.I)(xm)) <= Qm) return 1;
          const {
            text: nm,
            rows: gm,
            rowHeight: Ym
          } = this.wrapLines(mm, xm, Qm / Xm), cm = nm.split("\n"), Km = mm => (mm + 1) * Ym * Xm, ym = mm => "" !== mm.trim(), em = gm.findIndex(ym), Fm = [...gm].reverse().findIndex(ym), bm = Km(gm.length - 2 * em) > am + .8 * this.fontSize, Vm = Km(gm.length - 2 * Fm - 2) > am - .2 * this.fontSize;
          if (gm.length === cm.length || !bm && !Vm) return 1;
          const Dm = cm.map((mm => mm.trim()));
          return 1 === new Set(Dm.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Qm / Om(nm), am / Km(cm.length)))
        },
        drawLines: function(mm, xm, Qm, am, Xm, Om, nm) {
          const gm = Qm + Xm,
            Ym = am + Om;
          let cm, Km = am + Om / 2 + nm / 2;
          "right" === this.align ? (cm = gm, mm.textAlign = "right") : "left" === this.align ? (cm = Qm, mm.textAlign = "left") : (cm = Qm + Xm / 2, mm.textAlign = "center");
          const {
            rows: ym,
            rowHeight: em
          } = this.wrapLines(mm, xm, Xm), Fm = em * (ym.length - 1), bm = Fm / 2;
          let Vm = am;
          "top" === this.vAlign ? Km = am + nm : "bottom" === this.vAlign ? (Km = Ym - Fm, Vm = Ym) : (Vm = am + Om / 2, Km -= bm), ym.forEach((xm => {
            xm = xm.trim(), mm.fillText(xm, cm, Km), Km += em
          })), this.debug && (mm.lineWidth = 3, mm.strokeStyle = "#00909e", mm.strokeRect(Qm, am, Xm, Om), mm.lineWidth = 2, mm.strokeStyle = "#f6d743", mm.beginPath(), mm.moveTo(cm, am), mm.lineTo(cm, Ym), mm.stroke(), mm.strokeStyle = "#ff6363", mm.beginPath(), mm.moveTo(Qm, Vm), mm.lineTo(gm, Vm), mm.stroke());
          return {
            height: Fm + em
          }
        },
        wrapLines: function(mm, xm, Qm) {
          for (const nm of xm) {
            mm.measureText(nm).width >= Qm && (xm = xm.replace(nm, ""))
          }
          xm = (0, Kx.I)(xm);
          const am = [],
            Xm = xm.split("\n"),
            Om = this.justify ? mm.measureText("\u200a").width : 0;
          return Xm.forEach((xm => {
            let Xm = mm.measureText(xm).width;
            if (Xm <= Qm) am.push(xm);
            else {
              let nm = xm;
              const gm = Qm;
              let Ym, cm, Km;
              for (Xm = mm.measureText(nm).width; Xm > gm;) {
                for (Ym = 0, cm = 0, Km = ""; cm < gm;) Ym++, Km = nm.substr(0, Ym), cm = mm.measureText(Km).width;
                Ym--, Km = Km.substr(0, Ym);
                const xm = Ym;
                if (" " !== nm.substr(Ym, 1)) {
                  for (;
                    " " !== nm.substr(Ym, 1) && 0 !== Ym;) Ym--;
                  0 === Ym && (Ym = xm), Km = nm.substr(0, Ym)
                }
                Km = this.justify ? this.justifyLine(mm, Km, Om, "\u200a", Qm) : Km, nm = nm.substr(Ym), Xm = mm.measureText(nm).width, am.push(Km)
              }
              Xm > 0 && am.push(nm)
            }
          })), {
            text: xm,
            rows: am,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(mm, xm)
          }
        },
        getTextHeight: function(mm, xm) {
          const Qm = mm.textBaseline;
          mm.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: am
          } = mm.measureText(xm);
          return mm.textBaseline = Qm, am
        },
        justifyLine: function(mm, xm, Qm, am, Xm) {
          const Om = xm.trim(),
            nm = mm.measureText(Om).width,
            gm = Om.split(/\s+/).length - 1,
            Ym = Math.floor((Xm - nm) / Qm);
          if (gm <= 0 || Ym <= 0) return Om;
          const cm = Math.floor(Ym / gm);
          let Km = Ym - gm * cm,
            ym = [];
          for (let em = 0; em < cm; em++) ym.push(am);
          ym = ym.join("");
          return Om.replace(/\s+/g, (mm => {
            const xm = Km > 0 ? ym + am : ym;
            return Km--, mm + xm
          }))
        }
      },
      Vx = 256,
      Dx = 1024,
      ux = {
        width: 1,
        height: 7 / 8
      };
    var Px = Qm(8420);
    const tx = {
      leaderboard: ""
    };
    var Jx = Qm(42078),
      Ax = Qm(41993);
    const Zx = 2048,
      kx = 256,
      ox = 10,
      Sx = 4,
      Tx = 65536,
      rx = new TextDecoder;
    let dx = Jx.v,
      sx = -1;
    const Gx = new Map,
      fx = new Map;
    let hx = 0;
    const Ux = new TextEncoder;

    function Nx(mm, xm) {
      const Qm = Ux.encode(JSON.stringify(xm)),
        am = new Uint8Array(Qm.length + 1);
      return am[0] = mm, am.set(Qm, 1), am
    }
    const wx = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Ig: null,
        hideNameSeed: null
      },
      Ix = [Nx(Ax.e.Nametag, wx), Nx(Ax.e.Nametag, {
        ...wx,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Nx(Ax.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...am.c.map(((mm, xm) => Nx(Ax.e.Board, {
        shared: {
          text: "Ag",
          textSize: xm
        },
        w: 0,
        h: 0
      })))];

    function Ex(mm) {
      Jx.l.load().then((() => {
        if (mm()) return;
        const xm = "undefined" === typeof document ? (0, nm.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        xm && function(mm) {
          const xm = Ix.map((xm => zx(xm, mm)));
          Rx(Ix[0], Lx())
        }(xm.canvas)
      }))
    }
    let Bx = Jx.z;

    function px() {
      Gx.clear(), fx.clear()
    }

    function lx(mm, xm) {
      const Qm = mm.get(xm);
      return void 0 !== Qm && (mm.delete(xm), mm.set(xm, Qm)), Qm
    }

    function Mx(mm, xm, Qm) {
      mm.set(xm, Qm), mm.size > kx && mm.delete(mm.keys().next().value)
    }

    function ix(mm, xm) {
      const {
        rest: Qm,
        health: am
      } = function(mm) {
        const xm = mm.lastIndexOf(im) + im.length,
          Qm = mm.indexOf(",", xm),
          am = mm.slice(xm, Qm),
          Xm = "null" === am ? null : Number(am);
        return xm < im.length || Qm < 0 || Number.isNaN(Xm) ? {
          rest: mm,
          health: Mm(JSON.parse(mm).health)
        } : {
          rest: mm.slice(0, xm) + mm.slice(Qm),
          health: Mm(Xm)
        }
      }(mm);
      let Xm = lx(Gx, Qm);
      return void 0 === Xm && (Xm = cx(JSON.parse(mm), xm, dx), Mx(Gx, Qm, Xm)), {
        layout: Xm,
        health: am
      }
    }

    function Wx(mm, xm, Qm) {
      if (mm === Ax.e.Nametag) {
        const {
          layout: mm,
          health: am
        } = ix(xm, Qm);
        return mm && {
          width: mm.width,
          height: mm.height,
          draw: xm => {
            mm.draw(xm, am)
          }
        }
      }
      if (mm === Ax.e.MultilineText) {
        var Xm;
        const mm = JSON.parse(xm),
          am = JSON.stringify(null !== (Xm = mm.box) && void 0 !== Xm ? Xm : null),
          Om = "number" === typeof mm.shown ? mm.shown : null;
        let nm = lx(fx, am);
        void 0 === nm && (nm = Em(mm.box, Qm, dx), Mx(fx, am, nm));
        const gm = null === Om ? null : Math.min(Math.max(0, Math.floor(Om)), nm.chars),
          Ym = nm;
        return {
          width: Ym.width,
          height: Ym.height,
          draw: mm => {
            Ym.draw(mm, gm)
          }
        }
      }
      if (mm === Ax.e.Board) return function(mm, xm) {
        var Qm;
        if (!xm.canSeePlayerWrittenText) return null;
        const {
          shared: Xm,
          w: Om = 0,
          h: nm = 0
        } = mm, gm = !Om;
        let Ym;
        if (gm) {
          var cm, Km;
          Ym = null !== (cm = null === Xm || void 0 === Xm || null === (Km = Xm.text) || void 0 === Km ? void 0 : Km.toString()) && void 0 !== cm ? cm : ""
        } else {
          if ("string" !== typeof(null === Xm || void 0 === Xm ? void 0 : Xm.text)) return null;
          Ym = Xm.text
        }
        if ("" === Ym.trim()) return null;
        const ym = null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.textSize) && void 0 !== Qm ? Qm : 0,
          em = am.c[ym].ingameFontSize;
        let Fm = ux,
          bm = Vx;
        gm || (Ym = (0, am.r)(Ym, ym, Om, nm), Fm = (0, am.A)(Om, nm), bm = Math.min(Vx, Dx / Math.max(Fm.width, Fm.height)));
        const Vm = Math.round(bm * Fm.width),
          Dm = Math.round(bm * Fm.height),
          um = bm / Vx;
        return {
          width: Vm,
          height: Dm,
          draw: mm => {
            bx.fontSize = em * um, bx.fontWeight = "bold", bx.font = "'Jetbrains Mono', monospace";
            const xm = gm ? 1 : bx.shrinkToFit(mm, Ym, Vm, Dm),
              Qm = um * xm;
            bx.fontSize = em * Qm, bx.drawText(mm, Ym, 0, (-10 - 7 * ym) * Qm, Vm, Dm)
          }
        }
      }(JSON.parse(xm), dx);
      if (mm === Ax.e.Leaderboard) return function(mm, xm, Qm) {
        var am;
        const Xm = (0, Px.l)(mm.opts, tx),
          Om = (0, Px.g)(Xm, Qm),
          nm = {
            top: (0, Px.k)(Xm, (0, Px.n)(mm.top)),
            around: null !== (am = mm.around) && void 0 !== am ? am : null,
            showPlayerText: xm.canSeePlayerWrittenText,
            localPlayerDbId: xm.localPlayerDbId
          };
        return {
          width: Om.pixelWidth,
          height: Om.pixelHeight,
          draw: mm => {
            const {
              a: xm,
              d: Qm
            } = mm.getTransform();
            (0, Px.d)(mm, Math.round(Om.pixelWidth * xm), Math.round(Om.pixelHeight * Qm), Om, Xm, nm)
          }
        }
      }(JSON.parse(xm), dx, Zx);
      throw new Error(`unknown text plane kind ${mm}`)
    }

    function jx(mm, xm) {
      hx < ox && (hx++, console.warn(`[bloxd-wasm-client] ${mm}`, xm))
    }
    const qx = 2 ** Math.floor(Math.log2(Zx));

    function zx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (mm.length < 2) return [0, 0];
        const Ym = (0, nm.e)(xm);
        if (!Ym) return [0, 0];
        const cm = Bx();
        cm !== sx && (sx = cm, px());
        const [Km] = mm, ym = rx.decode(mm.subarray(1));
        Km !== Ax.e.Board && Km !== Ax.e.Leaderboard || (dx.boardDrawn(ym, Km === Ax.e.Leaderboard), dx.canSeePlayerWrittenText && dx.glyphsShown(ym));
        const em = Km === Ax.e.Leaderboard && (0, Om.o)("boards") ? performance.now() : null;
        let Fm;
        Ym.save();
        try {
          Fm = Wx(Km, ym, Ym)
        } finally {
          Ym.restore()
        }
        if (null === Fm || !(Fm.width > 0 && Fm.height > 0)) return [0, 0];
        const bm = Math.min(1, Zx / Fm.width, Zx / Fm.height),
          Vm = mm => am ? function(mm) {
            const xm = 2 ** Math.ceil(Math.log2(mm));
            return Math.min(qx, xm - mm > mm - xm / 2 ? xm / 2 : xm)
          }(mm) : Math.min(Zx, Math.ceil(mm * bm)),
          [Dm, um] = [Vm(Fm.width), Vm(Fm.height)];
        ! function(mm, xm, Qm, am, Xm) {
          const Om = Math.max(mm.width, Qm),
            nm = Math.max(mm.height, am),
            gm = Xm || Om * nm > Math.max(Sx * Qm * am, Tx),
            [Ym, cm] = gm ? [Qm, am] : [Om, nm];
          Ym === mm.width && cm === mm.height ? xm.clearRect(0, 0, Ym, cm) : (mm.width = Ym, mm.height = cm)
        }(xm, Ym, Dm, um, Qm), Ym.save();
        try {
          const [mm, xm] = am ? [Dm / Fm.width, um / Fm.height] : [bm, bm];
          1 === mm && 1 === xm || Ym.scale(mm, xm), Fm.draw(Ym)
        } finally {
          Ym.restore()
        }
        if (null !== em) try {
          (0, Xm.n)(ym, Dm, um, performance.now() - em)
        } catch (gm) {
          jx("could not count a leaderboard raster", gm)
        }
        return [Dm, um]
      } catch (gm) {
        jx("could not raster a text plane", gm);
        try {
          xm.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function Lx() {
      return Bx() >>> 0
    }
    let Cx = null;

    function Rx(mm, xm) {
      try {
        if (xm !== Lx() || xm !== sx >>> 0) return null;
        if (Cx ??= (0, nm.h)(1, 1), !Cx) return null;
        const {
          layout: Qm,
          health: am
        } = ix(rx.decode(mm.subarray(1)), Cx);
        if (!Qm || Qm.width > Zx || Qm.height > Zx) return null;
        const Xm = Qm.bar(am, Cx);
        return Xm && Uint32Array.of(Xm.top, Xm.rows, Xm.split, Xm.fill, Xm.back)
      } catch (Qm) {
        return jx("could not work out a health bar", Qm), null
      }
    }
    zx.barRows = Rx, zx.textStamp = Lx
  },
  10431: (mm, xm, Qm) => {
    function am(mm) {
      let xm = Om[mm];
      const Qm = mm.split(" ");
      if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
        const mm = Qm.join(" "),
          am = Xm[mm];
        am && (xm = am)
      }
      return xm
    }
    Qm.d(xm, {
      e: () => Om,
      f: () => am
    });
    const Xm = {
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
      Om = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42073: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Km,
      B: () => ym,
      E: () => tm,
      H: () => um,
      I: () => Pm,
      K: () => Am,
      c: () => Xm,
      g: () => bm,
      j: () => nm,
      l: () => Vm,
      p: () => Jm,
      r: () => em,
      u: () => Zm,
      x: () => Om
    });
    var am = Qm(2651);
    const Xm = [{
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

    function Om(mm) {
      return (0, am.l)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function nm(mm, xm) {
      const {
        numLines: Qm,
        charsPerLine: am
      } = Xm[xm];
      return om(mm, Qm, am, !1)
    }
    const gm = 7 / 8,
      Ym = .25,
      cm = 8;

    function Km(mm, xm) {
      return {
        width: Math.min(mm, cm) - 2 * Ym,
        height: Math.min(xm, cm) - 2 * Ym
      }
    }

    function ym(mm, xm, Qm) {
      const am = Km(mm, xm),
        {
          numLines: Om,
          charsPerLine: nm
        } = Xm[Qm];
      return {
        numLines: Math.max(1, Math.floor(Om / gm * am.height)),
        charsPerLine: Math.max(1, Math.floor(nm * am.width))
      }
    }

    function em(mm, xm, Qm, am) {
      const {
        numLines: Xm,
        charsPerLine: Om
      } = ym(Qm, am, xm);
      return om(mm, Xm, Om, !1)
    }
    const Fm = Math.max(...Xm.map(((mm, xm) => {
        const {
          numLines: Qm,
          charsPerLine: am
        } = ym(cm, cm, xm);
        return Qm * (3 * am + 1)
      }))),
      bm = (Math.max(17e3, Fm + 1e3), 32e3);

    function Vm(mm) {
      return mm.slice(0, bm)
    }
    const Dm = 512e3,
      um = 64,
      Pm = Dm;

    function tm(mm) {
      const xm = Math.max(0, Pm - mm);
      return Math.min(Dm, xm)
    }

    function Jm(mm, xm) {
      return mm.slice(0, tm(xm))
    }
    const Am = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      BK: {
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

    function Zm(mm, xm) {
      const {
        numLines: Qm,
        charsPerLine: am
      } = Am[xm];
      return om(mm, Qm, am, !1)
    }

    function km(mm, xm) {
      var Qm;
      return (null !== (Qm = mm.codePointAt(xm)) && void 0 !== Qm ? Qm : 0) > 65535
    }

    function om(mm, xm, Qm, am, Xm) {
      (Xm || am) && (mm = mm.slice(0, null !== Xm && void 0 !== Xm ? Xm : xm * Qm));
      const Om = mm.split("\n");
      if (Om.length > xm && Om.splice(xm, Om.length - xm), !am)
        for (let nm = 0; nm < Om.length; nm++) {
          const mm = Om[nm];
          if (mm.length > Qm) {
            const am = Qm > 1 && km(mm, Qm - 1) ? Qm - 1 : Qm;
            Om[nm] = mm.substring(0, am), Om.length < xm && Om.splice(nm + 1, 0, mm.substring(am))
          }
        }
      return Om.join("\n")
    }
  },
  42005: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      f: () => Vm,
      j: () => bm,
      n: () => ym
    });
    var am = Qm(39912);
    const Xm = !1,
      Om = 12e3,
      nm = 101,
      gm = am.c,
      Ym = (() => {
        const mm = (Om / 1e3) ** (1 / (nm - 2)),
          xm = 1e3 / gm,
          Qm = [0, 0];
        for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
        return Qm
      })();

    function cm(mm) {
      return mm < nm ? Ym[mm + 1] - Ym[mm] : Om
    }

    function Km(mm) {
      return mm <= nm ? Ym[Math.max(mm, 1)] : Ym[nm] + (mm - nm) * Om
    }

    function ym(mm) {
      let xm;
      if (mm >= Ym[nm]) xm = nm + Math.floor((mm - Ym[nm]) / Om);
      else
        for (xm = 1; Ym[xm + 1] <= mm;) xm++;
      return {
        level: xm,
        xpIntoLevel: mm - Km(xm),
        xpForNextLevel: cm(xm)
      }
    }
    const em = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Fm = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function bm(mm) {
      return Fm[function(mm) {
        var xm;
        return (null !== (xm = em.findLast((xm => {
          let [, Qm] = xm;
          return mm >= Qm
        }))) && void 0 !== xm ? xm : em[0])[0]
      }(mm)]
    }
    const Vm = "trophy"
  },
  10422: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      f: () => Xm
    });
    const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  },
  8568: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42103: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42112: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
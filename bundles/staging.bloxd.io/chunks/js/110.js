export const id = 110;
export const ids = [110, 293, 309];
export const modules = {
  7563: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => fI,
      e: () => TI,
      g: () => KI,
      j: () => HI,
      k: () => vI
    });
    var AI = eI(1713),
      XI = eI(7569);
    const aI = "skyblock_hub";

    function KI() {
      var II;
      const LI = (0, AI.d)();
      return LI.gameNameWithVariation !== aI || null === LI.websocketUrl ? null : `${LI.websocketUrl} ${null!==(II=LI.lobbyName)&&void 0!==II?II:""}`
    }
    const SI = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      fI = "other",
      GI = new Map;
    let uI = null,
      yI = new Map;

    function TI() {
      GI.clear(), uI = null
    }

    function HI(II, LI, eI, AI) {
      var aI, TI;
      const HI = KI();
      if (null === HI) return;
      HI !== uI && (GI.clear(), uI = HI);
      const vI = (0, XI.m)(II, {}),
        cI = "string" === typeof vI.opts ? vI.opts : null,
        JI = "string" === typeof vI.top ? vI.top : null,
        BI = JSON.stringify(null !== (aI = vI.around) && void 0 !== aI ? aI : null),
        hI = function(II) {
          var LI;
          const eI = null === (LI = (0, XI.m)(II, null)) || void 0 === LI ? void 0 : LI.leaderboard;
          return "string" === typeof eI ? eI : ""
        }(cI),
        pI = null !== (TI = SI.get(hI)) && void 0 !== TI ? TI : fI;
      let zI = yI.get(pI);
      void 0 === zI && (zI = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, yI.set(pI, zI)), zI.rasters++, zI.pixels += LI * eI, zI.ms += AI;
      const dI = GI.get(hI);
      void 0 === dI ? zI.first++ : dI.text === II ? zI.same++ : dI.top !== JI ? zI.top++ : dI.around !== BI ? zI.around++ : zI.opts++, GI.set(hI, {
        text: II,
        top: JI,
        around: BI
      })
    }

    function vI() {
      const II = yI;
      return yI = new Map, II
    }
  },
  41634: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI
    });
    var AI = eI(6126);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= eI.e(304).then((() => eI(41466))).then((II => {
        let {
          ITEM_SPRITES: LI,
          ITEM_SPRITES_WITHOUT_FILE: eI,
          ITEM_FILES_WITHOUT_SPRITE: aI
        } = II;
        XI = function(II, LI, eI) {
          const XI = new Set,
            aI = (0, AI.u)(LI);
          let KI = 0;
          for (const [AI, SI] of II.entries()) AI === aI[KI] ? KI++ : XI.add(SI);
          if ("" !== eI)
            for (const SI of eI.split(AI.p)) XI.add(SI);
          return XI
        }(LI.split(AI.p), eI, aI)
      }), (II => {
        throw aI = null, II
      })), aI
    }

    function SI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = XI) || void 0 === eI ? void 0 : eI.has(II)) && void 0 !== LI && LI
    }
  },
  7569: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      f: () => vI,
      i: () => TI,
      m: () => uI,
      o: () => yI
    });
    var AI = eI(3831),
      XI = eI(441);
    const aI = 1024,
      KI = 1536,
      SI = 2 * AI.k + 1,
      fI = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      GI = 1.5;

    function uI(II, LI, eI) {
      if ("string" !== typeof II) return LI;
      try {
        const eI = JSON.parse(II);
        return eI && "object" === typeof eI ? eI : LI
      } catch (AI) {
        return void 0 !== eI && console.error(`Couldn't parse ${eI}`, AI), LI
      }
    }

    function yI(II) {
      return uI(II, null, "a leaderboard's rows")
    }

    function TI(II, LI) {
      var eI, AI;
      return null !== LI && void 0 !== LI ? LI : {
        status: null !== (eI = II.status) && void 0 !== eI ? eI : "loading",
        entries: null !== (AI = II.entries) && void 0 !== AI ? AI : []
      }
    }

    function HI(II, LI) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? II : LI
    }

    function vI(II, LI) {
      const eI = HI(II.size, 1);
      let AI = HI(II.width, HI(2.5 * eI, 2.5)),
        XI = HI(II.height, HI(3.75 * eI, 3.75));
      Number.isFinite(aI * XI / AI) && Number.isFinite(KI * AI / XI) || (AI = 2.5, XI = 3.75);
      const SI = XI / AI,
        fI = Math.max(1, Math.min(aI, LI / SI));
      return {
        width: AI,
        height: XI,
        layoutWidth: Math.max(aI, KI / SI),
        layoutHeight: Math.max(KI, aI * SI),
        pixelWidth: Math.round(fI),
        pixelHeight: Math.round(Math.max(1, Math.min(LI, fI * SI)))
      }
    }

    function cI(II, LI, eI, KI, uI, yI) {
      II.setTransform(1, 0, 0, 1, 0, 0), II.fillStyle = XI.x.defaultNameTagBackground, II.fillRect(0, 0, LI, eI), II.scale(LI / KI.layoutWidth, eI / KI.layoutHeight), II.translate((KI.layoutWidth - aI) / 2, 0),
        function(II, LI, eI, aI) {
          var KI, uI, yI, TI;
          const {
            top: HI,
            around: vI,
            showPlayerText: cI,
            localPlayerDbId: hI
          } = eI, {
            whiteUiText: pI,
            grayUiText: zI,
            yellowUiText: dI
          } = XI.x;
          II.textBaseline = "middle";
          const CI = function(LI, eI, AI, XI, aI, KI) {
              let SI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              II.font = `bold ${XI}px 'Jetbrains Mono', monospace`, II.fillStyle = aI, II.textAlign = SI;
              let fI = LI.replace(/[\r\n\t]/g, " ");
              if (II.measureText(fI).width > KI) {
                for (; fI.length > 0 && II.measureText(`${fI}\u2026`).width > KI;) fI = fI.slice(0, -1);
                fI += "\u2026"
              }
              II.fillText(fI, eI, AI)
            },
            wI = LI => {
              II.fillStyle = pI, II.globalAlpha = .15, II.fillRect(24, LI, 976, 2), II.globalAlpha = 1
            },
            mI = null === hI ? null : (0, XI.oc)(hI),
            UI = II => null !== mI && II.playerHash === mI,
            sI = JI(HI.entries, AI.n),
            WI = "ready" === HI.status && sI.length > 0,
            FI = null === vI ? [] : JI(vI.entries, SI),
            lI = sI.some(UI),
            nI = null === vI ? null : function(II) {
              const LI = II;
              if (!LI || !Number.isFinite(LI.rank) || !Number.isFinite(LI.tied) || !Number.isFinite(LI.total)) return null;
              return LI
            }(vI.standing),
            DI = FI.find(UI),
            OI = sI.find(UI),
            MI = null === nI || void 0 === DI ? null : {
              value: DI.value,
              rank: nI.rank
            },
            NI = BI(sI, void 0 === OI || OI.value === (null === MI || void 0 === MI ? void 0 : MI.value) ? MI : null),
            ZI = BI(FI, MI),
            jI = (II, LI) => {
              const eI = II.findIndex(UI);
              return eI >= 0 ? LI[eI] : null
            },
            QI = null !== (KI = null !== (uI = null === nI || void 0 === nI ? void 0 : nI.rank) && void 0 !== uI ? uI : jI(FI, ZI)) && void 0 !== KI ? KI : jI(sI, NI);
          II.font = "bold 34px 'Jetbrains Mono', monospace";
          const iI = [...WI ? NI : [], ...lI ? [] : ZI],
            VI = Math.min(280, Math.max(0, ...iI.map((LI => II.measureText(fI.format(LI)).width)))),
            EI = VI <= 80,
            xI = EI ? 80 : 32 + VI,
            YI = EI ? 148 : xI + 28,
            rI = 660 - YI;
          CI(`TOP ${AI.n}  /  ALL TIME`, 24, 52, 28, zI, 976), CI(cI ? String(null !== (yI = LI.title) && void 0 !== yI ? yI : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, pI, 976), CI("RANK", 32, 174, 28, zI, YI - 40), CI("PLAYER", YI, 174, 28, zI, rI), CI(cI ? String(null !== (TI = LI.scoreLabel) && void 0 !== TI ? TI : "Score").slice(0, 24) : "Score", 992, 174, 28, zI, 304, "right"), wI(202);
          const RI = (aI - 232) / (AI.n + GI + SI),
            qI = 208 + AI.n * RI,
            tI = qI + GI * RI,
            gI = (LI, eI, AI, XI) => {
              const aI = UI(LI);
              II.fillStyle = aI ? dI : pI, II.globalAlpha = aI ? .15 : XI ? .035 : 0, II.fillRect(24, AI - RI / 2 + 1, 976, RI - 2), II.globalAlpha = 1;
              const KI = aI ? dI : pI;
              CI(fI.format(eI), xI, AI, 34, KI, EI ? 80 : VI, EI ? "center" : "right"), CI(cI ? String(LI.name).slice(0, 64) : "Player", YI, AI, 34, KI, rI);
              const SI = fI.format(LI.value);
              CI(II.measureText(SI).width > 304 ? LI.value.toExponential(6) : SI, 992, AI, 34, KI, 304, "right")
            };
          if (WI)
            for (const [AI, XI] of sI.entries()) gI(XI, NI[AI], 208 + (AI + .5) * RI, AI % 2 === 0);
          else {
            const II = "error" === HI.status,
              LI = II ? "Couldn't load leaderboard" : "ready" === HI.status ? "No scores yet" : "Loading leaderboard\u2026",
              eI = II ? "Trying again shortly" : "ready" === HI.status ? "Be the first on the board!" : "Fetching the top players",
              AI = (208 + qI) / 2;
            CI(LI, 512, AI - 28, 40, II ? XI.x.redUiText : pI, 960, "center"), CI(eI, 512, AI + 27, 30, zI, 960, "center")
          }
          const PI = qI + GI * RI / 2;
          if (null === QI) wI(PI);
          else {
            const LI = null === nI ? 0 : nI.tied - 1,
              eI = `YOUR RANK #${fI.format(QI)}${null===nI?"":` of ${fI.format(nI.total)}`}`;
            II.font = "bold 36px 'Jetbrains Mono', monospace";
            const AI = Math.max(20, Math.min(36, Math.floor(34560 / II.measureText(eI).width)));
            CI(eI, 512, PI - (LI > 0 ? 15 : 0), AI, dI, 960, "center"), LI > 0 && CI(`Tied with ${fI.format(LI)} other${1===LI?"":"s"}`, 512, PI + 24, 24, zI, 960, "center")
          }
          if (null === vI) return;
          const bI = tI + SI * RI / 2;
          if (lI) CI(`You're in the top ${AI.n}!`, 512, bI, 40, dI, 960, "center");
          else if (0 === FI.length) CI("You're not on this board yet", 512, bI, 34, zI, 960, "center");
          else
            for (const [AI, XI] of FI.entries()) gI(XI, ZI[AI], tI + (AI + .5) * RI, AI % 2 === 0)
        }(II, uI, yI, KI.layoutHeight)
    }

    function JI(II, LI) {
      return Array.isArray(II) ? II.slice(0, LI).filter((II => II && Number.isFinite(II.rank) && Number.isFinite(II.value))) : []
    }

    function BI(II, LI) {
      const eI = [];
      let AI = !1;
      return II.forEach(((XI, aI) => {
        if (null !== LI && XI.value === LI.value) return void eI.push(LI.rank);
        const KI = aI > 0 && XI.value === II[aI - 1].value;
        KI || (AI = 0 === aI && 1 !== XI.rank), eI.push(KI && !AI ? eI[aI - 1] : XI.rank)
      })), eI
    }
  },
  41541: (II, LI, eI) => {
    eI.d(LI, {
      e: () => CI,
      h: () => WI,
      i: () => FI,
      k: () => lI
    });
    var AI = eI(41545),
      XI = eI(10503),
      aI = eI(10599),
      KI = eI(41549),
      SI = eI(41555),
      fI = eI(41564),
      GI = eI(10931),
      uI = eI(11060),
      yI = eI(41571),
      TI = eI(11277),
      HI = eI(10356),
      vI = eI(11551),
      cI = eI(41575),
      JI = eI(41577),
      BI = eI(11586),
      hI = eI(41585),
      pI = eI(41587),
      zI = eI(441);
    const dI = {
        redTeam: aI.f,
        blueTeam: JI.f,
        greenTeam: pI.h,
        yellowTeam: BI.h,
        cyanTeam: fI.g,
        whiteTeam: HI.faPlus,
        pinkTeam: uI.c,
        grayTeam: yI.g,
        blackTeam: cI.f,
        orangeTeam: hI.g,
        lilacTeam: KI.f,
        purpleTeam: TI.f,
        magentaTeam: SI.g,
        brownTeam: AI.e,
        limeTeam: XI.faBolt,
        lightGrayTeam: GI.c,
        lightBlueTeam: vI.h
      },
      CI = Object.fromEntries(Object.values(dI).map((II => [wI(II), II])));

    function wI(II) {
      return `team-${II.iconName}`
    }
    const mI = new Map;
    for (const [nI, DI] of Object.entries(dI)) {
      const II = wI(DI),
        LI = zI.x[nI];
      LI && mI.set(LI.toLowerCase(), {
        icon: II,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let UI = !1;
    const sI = new Set;

    function WI(II) {
      if (II !== UI) {
        UI = II;
        for (const II of sI) II()
      }
    }

    function FI(II) {
      var LI;
      return "string" === typeof II && UI && null !== (LI = mI.get(II.toLowerCase())) && void 0 !== LI ? LI : null
    }

    function lI(II) {
      return sI.add(II), () => {
        sI.delete(II)
      }
    }
  },
  41526: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      d: () => GI,
      g: () => TI,
      h: () => yI,
      i: () => HI
    });
    var AI = eI(11681),
      XI = eI(9528),
      aI = eI(41534),
      KI = eI(1778);

    function SI(II) {
      const [LI, eI, , , AI] = II.icon;
      return {
        width: LI,
        height: eI,
        path: "string" === typeof AI ? AI : AI.join(" ")
      }
    }
    const fI = new Map([
      ["trophy", SI(AI.d)]
    ]);

    function GI(II) {
      var LI;
      return null !== (LI = fI.get(II)) && void 0 !== LI ? LI : null
    }
    const uI = new Set(XI.e.filter((II => II !== aI.c)));

    function yI(II, LI) {
      return uI.has(II) && !LI(II)
    }

    function TI() {
      return void 0 !== (0, KI.j)("brands") && void 0 !== (0, KI.j)("solid")
    }

    function HI(II) {
      const LI = (0, KI.h)(II, (0, KI.l)(II));
      return LI ? SI(LI) : null
    }
  },
  41602: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      g: () => fI,
      j: () => SI,
      k: () => GI
    });
    var AI = eI(2544);
    let XI = null,
      aI = 0;
    const KI = new Set;

    function SI() {
      return XI
    }

    function fI() {
      return aI
    }

    function GI(II) {
      XI = II, aI++, (0, AI.c)();
      for (const LI of KI) LI()
    }

    function uI(II) {
      KI.add(II)
    }
  },
  41629: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => SI
    });
    var AI = eI(41634);
    let XI = null,
      aI = null;

    function KI() {
      return XI ??= eI.e(85).then((() => eI(44516))).catch((II => {
        throw XI = null, II
      })), XI
    }

    function SI() {
      return aI ??= Promise.all([KI(), (0, AI.g)()]).then((II => {
        let [LI] = II;
        return LI
      }), (II => {
        throw aI = null, II
      })), aI
    }
  },
  41598: (II, LI, eI) => {
    eI.d(LI, {
      d: () => LL,
      e: () => SL,
      f: () => PI,
      j: () => kI,
      k: () => oI,
      o: () => IL,
      p: () => uL,
      s: () => bI,
      t: () => tI
    });
    var AI = eI(7716),
      XI = eI(9533),
      aI = eI(39211),
      KI = eI(6120),
      SI = eI(6112),
      fI = eI(1778),
      GI = eI(41517),
      uI = eI(121),
      yI = eI(1509),
      TI = eI(41541),
      HI = eI(41602),
      vI = eI(441),
      cI = eI(41608);
    const JI = "Jetbrains Mono",
      BI = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      hI = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function pI(II) {
      return II.split(",").map((II => {
        const [LI, eI = LI] = II.slice(2).split("-");
        return [parseInt(LI, 16), parseInt(eI, 16)]
      }))
    }
    const zI = {
        latin: pI(BI),
        rest: pI(hI)
      },
      dI = new RegExp(`[${zI.rest.map((II=>{let[LI,eI]=II;return`\\u{${LI.toString(16)}}-\\u{${eI.toString(16)}}`})).join("")}]`, "u");

    function CI(II) {
      return LI => {
        console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, LI)
      }
    }
    const wI = ["latin", "rest"];
    const mI = new Set,
      UI = new Set;
    let sI = !1;
    var WI = eI(41629),
      FI = eI(12001),
      lI = eI(11379),
      nI = eI(11569),
      DI = eI(11703),
      OI = eI(11841),
      MI = eI(11858),
      NI = eI(11866),
      ZI = eI(41526);
    const jI = {
        youtube: FI.g,
        "person-military-pointing": lI.h,
        sparkle: nI.f,
        user: DI.f,
        wifi: OI.faWifi,
        wrench: MI.f,
        zap: NI.h,
        ...TI.e
      },
      QI = new Map(Object.entries(jI).map((II => {
        let [LI, eI] = II;
        return [LI, (0, ZI.b)(eI)]
      })));
    let iI = !1;
    const VI = new Set;
    const EI = 397,
      xI = 1,
      YI = {
        translate: II => [II],
        keyBindingText: II => II,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let rI = null,
      RI = 0,
      qI = "none";

    function tI() {
      return RI
    }
    const gI = new Set;

    function PI(II) {
      return gI.add(II), () => {
        gI.delete(II)
      }
    }

    function bI() {
      RI++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (mI.clear(), UI.clear(), sI = !1, qI = "all") : "none" === qI && (qI = "notBoards");
      for (const II of gI) II()
    }(0, TI.k)((() => {
      bI(!1)
    })), (0, fI.p)((() => {
      (function() {
        const II = iI;
        return iI = !1, II
      })() && bI(!1)
    }));
    const kI = new class {
      constructor(II) {
        this.loaded = II, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(JI, `url(${(0,cI.g)()}) format("woff2")`, {
            unicodeRange: BI
          }).load().then((II => {
            document.fonts.add(II), this.land("latin")
          }), CI("Latin"));
          const II = new FontFace(JI, `url(${(0,cI.k)()}) format("woff2")`, {
            unicodeRange: hI,
            display: "swap"
          });
          document.fonts.add(II), II.loaded.then((() => {
            this.land("rest")
          }), CI("rest")), this.rest = II, this.restWanted && II.load()
        }
        return this.latin
      }
      land(II) {
        this.landed.add(II), this.loaded(II)
      }
      drawsWithout(II, LI) {
        return !this.landed.has(II) && ("latin" === II || dI.test(LI) || LI.includes("\\u"))
      }
      loadRest() {
        var II;
        this.restWanted || (this.restWanted = !0, null === (II = this.rest) || void 0 === II || II.load())
      }
      async untilLoadedFor(II) {
        await this.load(), this.loadFor(II), await document.fonts.load(`16px '${JI}'`, II).catch((LI => {
          console.warn("[bloxd-wasm-client] the text font did not load for", II, LI)
        }))
      }
      loadFor(II) {
        !this.restWanted && dI.test(II) && this.loadRest()
      }
    }((II => {
      bI(function(II) {
        return mI.has(II)
      }(II))
    }));

    function oI(II) {
      Object.assign(YI, II), YI.loadsFontRest && kI.loadRest(), bI(!1)
    }

    function IL(II) {
      if (II === rI) return;
      const LI = rI;
      rI = II,
        function(II) {
          if (sI) return !0;
          const LI = II.flatMap((II => null === II ? [] : [(0, vI.oc)(II)]));
          for (const eI of UI)
            for (const II of LI)
              if (eI.includes(II)) return !0;
          return !1
        }([LI, II]) && bI()
    }

    function LL(II) {
      if ("none" === qI || null === II) return;
      II(EI, "all" === qI ? 0 : xI, new Uint8Array(0)) && (qI = "none")
    }
    const eL = new Map,
      AL = new Map;

    function XL(II, LI, eI) {
      var AI;
      const XI = eI ? `${II}#${eI.join(",")}` : II,
        aI = eL.get(XI);
      if (aI) return aI.image;
      const KI = {
        image: null !== (AI = AL.get(XI)) && void 0 !== AI ? AI : null
      };
      return eL.set(XI, KI), LI().then((async II => {
        if (null === II) return null;
        const LI = new Image;
        LI.crossOrigin = "anonymous", LI.src = II, await LI.decode();
        const AI = await createImageBitmap(LI);
        if (!eI) return AI;
        try {
          return function(II, LI) {
            let [eI, AI, XI] = LI;
            const aI = (0, GI.f)(II.width, II.height),
              {
                canvas: KI
              } = aI;
            return aI.drawImage(II, 0, 0), aI.globalCompositeOperation = "multiply", aI.fillStyle = `rgb(${eI}, ${AI}, ${XI})`, aI.fillRect(0, 0, KI.width, KI.height), aI.globalCompositeOperation = "destination-in", aI.drawImage(II, 0, 0), KI
          }(AI, eI)
        } finally {
          AI.close()
        }
      })).then((II => {
        eL.get(XI) === KI && AL.delete(XI), II !== KI.image && (KI.image = II, bI(!1))
      }), (LI => {
        console.warn(`[bloxd-wasm-client] text icon ${II} did not load`, LI), eL.get(XI) === KI && (eL.delete(XI), AL.delete(XI), null !== KI.image && bI(!1))
      })), KI.image
    }(0, HI.e)((() => {
      AL.clear();
      for (const [II, {
          image: LI
        }] of eL) null !== LI && AL.set(II, LI);
      eL.clear(), bI(!1)
    }));
    const aL = new Set(AI.e),
      KL = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function SL() {
      (0, WI.e)().catch((() => {}))
    }

    function fL(II) {
      return aL.has(II) ? XL(`icon:${II}`, (async () => {
        var LI, eI;
        return null !== (LI = null === (eI = (0, HI.j)()) || void 0 === eI ? void 0 : eI.textureUrl(II)) && void 0 !== LI ? LI : (await (0, WI.b)()).ingameIconUrl(II)
      })) : null
    }
    let GL = "unasked";
    const uL = {
      get canSeeRealPlayerNames() {
        return uI.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return uI.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return rI
      },
      shownPlayerName: II => (0, yI.e)(II, YI.hiddenNames),
      translate: (II, LI) => {
        const eI = "object" === typeof LI && null !== LI ? LI : void 0;
        return YI.translate(II, (0, yI.f)(eI, YI.hiddenNames))
      },
      keyBindingText: II => YI.keyBindingText(II),
      socialBadge: II => YI.socialBadge(II, YI.hiddenNames),
      iconImage: function(II) {
        if (aL.has(II)) return fL(II);
        if ("unasked" === GL && (GL = "loading", (0, SI.c)().then((() => {
            GL = "in", bI(!1)
          }), (II => {
            GL = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", II)
          }))), "in" !== GL) return null;
        const LI = (0, KI.d)(II),
          eI = void 0 === LI ? void 0 : (0, aI.itemTypeNameOf)(LI);
        if ("Gun" === eI) return null;
        const AI = (0, SI.b)(II),
          fI = void 0 !== eI && KL.has(eI);
        if (fI && void 0 === AI) return null;
        const GI = void 0 !== LI && "GrayscaleArmour" === (0, aI.itemTypeOf)(LI) || Object.hasOwn(XI.b, II),
          uI = null !== AI && void 0 !== AI ? AI : II;
        return XL(fI ? `block:${uI}` : `item:${uI}`, (async () => {
          var II, LI;
          const eI = (0, HI.j)(),
            AI = await (0, WI.e)();
          return null !== (II = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.textureUrl(uI)) && void 0 !== LI ? LI : AI.itemSpriteUrl(uI)) && void 0 !== II ? II : fI ? null : AI.notFoundUrl()
        }), GI ? (0, XI.f)(II) : void 0)
      },
      effectImage: fL,
      rankIcon: function(II) {
        const LI = QI.get(II);
        if (LI) return LI;
        const eI = (0, ZI.i)(II);
        return eI ? (QI.set(II, eI), eI) : ((0, ZI.g)() ? VI.has(II) || (VI.add(II), console.warn(`[bloxd-wasm-client] unknown rank icon "${II}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : iI = !0, null)
      },
      isItemName: II => void 0 !== (0, KI.d)(II),
      glyphsShown: II => {
        kI.loadFor(II)
      },
      boardDrawn: (II, LI) => {
        ! function(II, LI, eI) {
          for (const AI of wI) eI.drawsWithout(AI, II) && mI.add(AI);
          !LI || sI || UI.has(II) || (UI.add(II), UI.size > 64 && (UI.clear(), sI = !0))
        }(II, LI, kI)
      }
    }
  },
  41608: (II, LI, eI) => {
    function AI() {
      return eI(41616)
    }

    function XI() {
      return eI(41624)
    }

    function aI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    eI.d(LI, {
      c: () => aI,
      g: () => AI,
      k: () => XI
    })
  },
  41503: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41510: (II, LI, eI) => {
    eI.d(LI, {
      e: () => VL,
      i: () => FL,
      m: () => DL
    });
    var AI = eI(41590),
      XI = eI(7563),
      aI = eI(1615),
      KI = eI(41517);
    const SI = 32;

    function fI(II) {
      return Array.from(II).length
    }

    function GI(II) {
      const LI = [""];
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        AI = "";
      const XI = () => {
        LI.push(""), eI = 0, AI = ""
      };
      for (const aI of II.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(aI)) XI();
        else if (/^\s+$/.test(aI)) AI += aI;
      else if (aI.length > 0) {
        const II = Array.from(aI);
        eI > 0 && eI + AI.length + II.length > SI && XI(), LI[LI.length - 1] += AI, eI += AI.length, AI = "";
        for (const AI of II) eI >= SI && XI(), LI[LI.length - 1] += AI, eI++
      }
      return LI[LI.length - 1] += AI, LI
    }
    var uI = eI(703),
      yI = eI(435),
      TI = eI(2750),
      HI = eI(2742),
      vI = eI(41526);
    const cI = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      JI = 41;

    function BI(II) {
      return (0, TI.m)(II.size, II.face)
    }

    function hI(II) {
      return "object" === typeof II && null !== II
    }

    function pI(II, LI) {
      const eI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
      return Number.isFinite(eI) && eI > 0 ? eI : LI
    }

    function zI(II) {
      return hI(II) ? II : void 0
    }

    function dI(II) {
      const LI = "number" === typeof II ? uI.w[II] : II;
      return "string" === typeof LI && Object.hasOwn(uI.g, LI) ? uI.g[LI] : void 0
    }

    function CI(II, LI) {
      return "string" === typeof II ? II : hI(II) ? "string" === typeof II.translationKey ? LI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? LI.shownPlayerName(II.entityName) : "" : void 0 === II || null === II ? "" : String(II)
    }

    function wI(II, LI, eI, AI) {
      if (!Array.isArray(II)) return [];
      const XI = [];
      for (const uI of II) {
        var aI, KI, SI, fI, GI;
        if (hI(uI) && "chatTag" in uI) {
          XI.push({
            kind: "rank",
            rank: uI
          });
          continue
        }
        if (hI(uI) && "icon" in uI && !("mainRGB" in uI)) {
          const II = zI(uI.style);
          XI.push({
            kind: "icon",
            icon: String(uI.icon),
            size: pI(null === II || void 0 === II ? void 0 : II.fontSize, cI.DEFAULT_FONT_SIZE),
            colour: (0, yI.Hc)(II),
            opacity: (0, TI.g)(null === II || void 0 === II ? void 0 : II.opacity)
          });
          continue
        }
        if (hI(uI) && (0, yI.Vb)(uI)) {
          const II = uI;
          XI.push({
            kind: "bar",
            bar: II,
            ...(0, TI.u)(II, LI)
          });
          continue
        }
        let II, HI;
        hI(uI) && (0, yI.Tb)(uI) ? (II = eI.keyBindingText(String(uI.action)), HI = zI(uI.style)) : hI(uI) && "str" in uI ? (II = uI.str, HI = zI(uI.style)) : (II = uI, HI = hI(uI) && "entityName" in uI ? {
          color: (0, yI.Hc)(zI(uI.style))
        } : void 0);
        const vI = pI(null === (aI = HI) || void 0 === aI ? void 0 : aI.fontSize, LI),
          JI = null !== (KI = (0, yI.Hc)(HI)) && void 0 !== KI ? KI : AI,
          BI = {
            fontWeight: null === (SI = HI) || void 0 === SI ? void 0 : SI.fontWeight,
            fontStyle: null === (fI = HI) || void 0 === fI ? void 0 : fI.fontStyle
          },
          dI = (0, TI.g)(null === (GI = HI) || void 0 === GI ? void 0 : GI.opacity);
        if (hI(II) && "string" === typeof II.translationKey) {
          const LI = eI.translate(II.translationKey, II.params);
          if (LI.some((II => "string" !== typeof II))) {
            for (const II of LI) XI.push("string" === typeof II ? {
              kind: "text",
              text: II,
              size: vI,
              colour: JI,
              face: BI,
              opacity: dI
            } : {
              kind: "icon",
              icon: II.icon,
              size: vI,
              opacity: dI
            });
            continue
          }
        }
        XI.push({
          kind: "text",
          text: CI(II, eI),
          size: vI,
          colour: JI,
          face: BI,
          opacity: dI
        })
      }
      return XI
    }

    function mI(II) {
      return void 0 !== II && "rank" !== II.kind
    }

    function UI(II, LI) {
      const eI = mI(II),
        AI = mI(LI);
      return void 0 === II && !AI || !eI && void 0 === LI ? 0 : eI !== AI ? .5 * cI.HORIZONTAL_PADDING : 0
    }

    function sI(II) {
      return "bar" === II.kind ? II.height : "rank" === II.kind ? cI.DEFAULT_FONT_SIZE : II.size
    }

    function WI(II, LI, eI) {
      return "icon" === II.kind ? II.size : "bar" === II.kind ? II.width : "rank" === II.kind ? II.rank.icon === uI.k ? HI.e + cI.HORIZONTAL_PADDING : function(II, LI) {
        const eI = LI.rankIcon(II.rank.icon);
        return eI ? JI * (eI.width / eI.height) : JI
      }(II, eI) + cI.HORIZONTAL_PADDING : (eI.glyphsShown(II.text), LI.font = BI(II), LI.measureText(II.text).width)
    }

    function FI(II, LI, eI) {
      if (0 === II.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let AI = 0;
      for (const KI of II) AI = Math.max(AI, sI(KI));
      const XI = [];
      let aI = UI(void 0, II[0]);
      for (let KI = 0; KI < II.length; KI++) {
        const AI = aI;
        aI += WI(II[KI], LI, eI), aI += UI(II[KI], II[KI + 1]), XI.push({
          x: AI,
          width: aI - AI
        })
      }
      return {
        width: aI,
        height: AI + cI.VERTICAL_PADDING,
        sizes: XI
      }
    }

    function lI(II, LI, eI, AI, XI, aI, KI) {
      LI += UI(void 0, II[0]);
      for (let SI = 0; SI < II.length; SI++) {
        const fI = nI(II[SI], LI, eI, AI, XI, aI, KI);
        LI += 0 === fI ? 0 : fI + UI(II[SI], II[SI + 1])
      }
    }

    function nI(II, LI, eI, AI, XI, aI, KI, SI) {
      var fI;
      if ("icon" === II.kind) {
        var GI;
        const AI = eI + cI.VERTICAL_PADDING / 2,
          SI = null !== (GI = II.opacity) && void 0 !== GI ? GI : 1,
          fI = (0, vI.d)(II.icon);
        var yI;
        if (fI) return OI(fI, LI, AI, II.size, null !== (yI = II.colour) && void 0 !== yI ? yI : "white", SI, XI), II.size;
        if ((0, vI.h)(II.icon, aI.isItemName)) {
          const eI = aI.rankIcon(II.icon);
          var hI;
          if (eI) OI(eI, LI, AI, II.size, null !== (hI = II.colour) && void 0 !== hI ? hI : "white", SI, XI);
          return II.size
        }
        const uI = aI.iconImage(II.icon);
        return uI && KI.push({
          image: uI,
          x: LI,
          y: AI,
          size: II.size,
          opacity: SI
        }), II.size
      }
      if ("bar" === II.kind) return (0, TI.q)(XI, II.bar, {
        x: LI,
        y: eI + (AI - II.height) / 2,
        width: II.width,
        height: II.height
      }), II.width;
      if ("rank" === II.kind) {
        const KI = null !== SI && void 0 !== SI ? SI : WI(II, XI, aI);
        return function(II, LI, eI, AI, XI, aI, KI) {
          var SI, fI;
          const {
            rank: GI
          } = II;
          if (GI.icon === uI.k) return void(0, HI.i)(aI, LI, eI, AI, XI, ((II, LI, eI, AI, XI, KI) => {
            MI(aI, II, LI, eI, AI, XI, KI)
          }));
          aI.fillStyle = GI.mainRGB, aI.fillRect(LI, eI, AI, XI);
          const yI = KI.rankIcon(GI.icon);
          if (!yI) return;
          const TI = JI / yI.height,
            vI = LI + (AI - yI.width * TI) / 2,
            cI = eI + (XI - JI) / 2;
          MI(aI, new Path2D(yI.path), vI, cI, TI, (null === (SI = GI.nameTag) || void 0 === SI ? void 0 : SI.iconRGB) || "white", (null === (fI = GI.nameTag) || void 0 === fI ? void 0 : fI.iconShadowRGB) || "black")
        }(II, LI, eI, KI, AI, XI, aI), KI
      }
      if (0 === II.text.length) return 0;
      const pI = BI(II);
      XI.font = pI;
      const zI = null !== SI && void 0 !== SI ? SI : XI.measureText(II.text).width;
      return (0, TI.A)(XI, null !== (fI = II.opacity) && void 0 !== fI ? fI : 1, (() => {
        var aI;
        ! function(II, LI, eI, AI, XI, aI) {
          const KI = cI.TEXT_SHADOW_WIDTH;
          aI.font = AI, aI.fillStyle = "black";
          for (const SI of [-1, 1])
            for (const AI of [-1, 1]) aI.fillText(II, LI + KI * SI, eI + KI * AI);
          aI.fillStyle = XI, aI.fillText(II, LI, eI)
        }(II.text, LI, eI + AI - cI.VERTICAL_PADDING + 5, pI, null !== (aI = II.colour) && void 0 !== aI ? aI : "white", XI)
      })), zI
    }

    function DI(II, LI) {
      for (const {
          image: eI,
          x: AI,
          y: XI,
          size: aI,
          opacity: KI
        }
        of II) LI.imageSmoothingEnabled = !1, (0, TI.A)(LI, KI, (() => {
        LI.drawImage(eI, AI, XI, aI, aI)
      }))
    }

    function OI(II, LI, eI, AI, XI, aI, KI) {
      const SI = AI / Math.max(II.width, II.height);
      (0, TI.A)(KI, aI, (() => {
        MI(KI, new Path2D(II.path), LI + (AI - II.width * SI) / 2, eI + (AI - II.height * SI) / 2, SI, XI, "black")
      }))
    }

    function MI(II, LI, eI, AI, XI, aI, KI) {
      const SI = cI.TEXT_SHADOW_WIDTH;
      for (const fI of [-1, 1])
        for (const aI of [-1, 1]) NI(II, LI, eI + SI * fI, AI + SI * aI, XI, KI);
      NI(II, LI, eI, AI, XI, aI)
    }

    function NI(II, LI, eI, AI, XI, aI) {
      II.save(), II.translate(eI, AI), II.scale(XI, XI), II.fillStyle = aI, II.fill(LI), II.restore()
    }

    function ZI(II, LI, eI) {
      const AI = "object" === typeof II && null !== II ? II : {},
        XI = function(II, LI, eI) {
          if (!Array.isArray(II) || 0 === II.length) return [];
          const AI = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const aI of wI(II, cI.DEFAULT_FONT_SIZE, eI)) {
            if ("text" !== aI.kind) {
              AI[AI.length - 1].items.push({
                content: aI,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === aI.text.length) continue;
            const II = AI[AI.length - 1].items.reduce(((II, LI) => II + ("text" === LI.content.kind ? fI(LI.content.text) : LI.chars)), 0);
            GI(aI.text, II).forEach(((II, LI) => {
              LI > 0 && AI.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), II.length > 0 && AI[AI.length - 1].items.push({
                content: {
                  ...aI,
                  text: II
                },
                chars: II.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let XI = cI.VERTICAL_PADDING / 2;
          for (const aI of AI) {
            if (0 === aI.items.length) continue;
            const {
              width: II,
              height: AI,
              sizes: KI
            } = FI(aI.items.map((II => II.content)), LI, eI);
            aI.items.forEach(((II, LI) => {
              II.size = KI[LI]
            })), aI.width = II, aI.height = AI, aI.y = XI, XI += AI + cI.LINE_SPACING
          }
          return AI
        }(AI.content, LI, eI);
      let aI = 0,
        KI = cI.VERTICAL_PADDING,
        SI = 0;
      for (const fI of XI) {
        aI = Math.max(aI, fI.width + 2 * cI.HORIZONTAL_PADDING), KI += fI.height + cI.LINE_SPACING;
        for (const II of fI.items) SI += II.chars
      }
      const uI = "string" === typeof AI.backgroundColor ? AI.backgroundColor : "#22283b";
      return {
        width: aI,
        height: KI,
        chars: SI,
        draw: (II, LI) => {
          const AI = [];
          if (II.fillStyle = uI, II.fillRect(0, 0, aI, KI), null === LI)
            for (const aI of XI) aI.items.length > 0 && lI(aI.items.map((II => II.content)), 0, aI.y, aI.height, II, eI, AI);
          else {
            let aI = 0;
            for (const KI of XI)
              for (const XI of KI.items) {
                if (aI >= LI) break;
                nI("text" === XI.content.kind ? {
                  ...XI.content,
                  text: XI.content.text.substring(0, LI - aI)
                } : XI.content, XI.size.x, KI.y, KI.height, II, eI, AI, XI.size.width), aI += XI.chars
              }
          }
          DI(AI, II)
        }
      }
    }
    var jI = eI(7716),
      QI = eI(1518),
      iI = eI(2759);
    const VI = "#22283b",
      EI = "#1a1e2d",
      xI = 10,
      YI = 3,
      rI = 3;
    var RI = eI(2602),
      qI = eI(41541);
    const tI = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      gI = 64,
      PI = 69;

    function bI(II) {
      return "object" !== typeof II || null === II || Array.isArray(II) ? void 0 : II
    }
    const kI = new Set(jI.e);

    function oI(II, LI) {
      return "string" === typeof II ? pI(II, LI) : LI
    }

    function IL(II) {
      return oI(II.width, YI)
    }

    function LL(II, LI) {
      var eI;
      const AI = null !== (eI = II.applyTo) && void 0 !== eI ? eI : "both";
      return "both" === AI || AI === LI
    }

    function eL(II) {
      const LI = IL(II);
      return "glow" === II.style ? LI * rI : Math.ceil(LI / 2) + 1
    }

    function AL(II, LI, eI) {
      var AI, XI;
      const aI = null !== (AI = bI(II.info)) && void 0 !== AI ? AI : {},
        KI = "string" === typeof II.name ? II.name : "",
        SI = aI.subtitle;
      if (Array.isArray(aI.content) && 0 === aI.content.length && !(Array.isArray(SI) && SI.length > 0)) return null;
      const fI = "number" === typeof II.hideNameSeed ? II.hideNameSeed : null,
        GI = "" === KI || !0 === II.mesh ? KI : (0, QI.d)(KI, !eI.canSeeRealPlayerNames, fI);
      if (!GI && !aI.content) return null;
      const yI = "string" === typeof II.colour ? II.colour : "default",
        HI = Object.hasOwn(uI.s, yI) ? uI.s[yI] : void 0,
        vI = aI.content ? wI(aI.content, cI.DEFAULT_FONT_SIZE, eI, HI) : [{
          kind: "text",
          text: GI,
          size: cI.DEFAULT_FONT_SIZE,
          colour: HI
        }],
        JI = [],
        BI = "boolean" === typeof II.player ? II.player : Array.isArray(II.ranks),
        hI = BI ? (0, qI.i)(aI.backgroundColor) : null;
      hI && JI.push({
        kind: "rank",
        rank: hI
      });
      for (const uI of Array.isArray(II.ranks) ? II.ranks : []) {
        const II = dI(uI);
        null !== II && void 0 !== II && II.nameTag && II.visible && JI.push({
          kind: "rank",
          rank: II
        })
      }
      JI.push(...vI);
      const pI = BI && "" !== KI ? eI.socialBadge(KI) : null;
      null !== pI && JI.push({
        kind: "rank",
        rank: RI.i[pI]
      }), "number" === typeof II.ku && JI.push({
        kind: "text",
        text: ` ${II.ku}m`,
        size: cI.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const zI = SI ? wI(SI, cI.DEFAULT_SUBTITLE_FONT_SIZE, eI) : null,
        CI = bI(aI.healthbar),
        mI = bI(aI.border),
        UI = Array.isArray(II.effects) ? II.effects.filter((II => "string" === typeof II && kI.has(II))) : [],
        sI = "number" === typeof II.health ? Math.max(0, Math.min(1, II.health)) : null,
        WI = FI(JI, LI, eI),
        nI = FI(null !== zI && void 0 !== zI ? zI : [], LI, eI),
        OI = {
          width: cI.EFFECT_ICON_SIZE * UI.length,
          height: UI.length > 0 ? cI.EFFECT_ICON_SIZE : 0
        },
        MI = mI && LL(mI, "nametag") ? eL(mI) : 0,
        NI = oI(null === CI || void 0 === CI ? void 0 : CI.height, xI),
        ZI = mI && LL(mI, "healthbar") ? eL(mI) : 0,
        jI = "never" === (null !== (XI = null === CI || void 0 === CI ? void 0 : CI.display) && void 0 !== XI ? XI : "onDamage") ? 0 : NI + ZI,
        YI = Math.max(OI.height, MI),
        AL = Math.max(cI.VERTICAL_PADDING, jI, MI);
      let XL = Math.max(WI.width, nI.width, OI.width);
      if (mI) {
        const II = eL(mI) + cI.HORIZONTAL_PADDING / 2;
        XL = Math.max(XL, Math.max(WI.width, nI.width) + cI.HORIZONTAL_PADDING + 2 * II)
      }
      const aL = WI.height + nI.height + YI + AL,
        KL = WI.width + cI.HORIZONTAL_PADDING,
        SL = nI.width + cI.HORIZONTAL_PADDING,
        fL = Math.max(KL, SL),
        GL = (XL - fL) / 2,
        uL = Math.max(OI.height, MI);
      return {
        width: XL,
        height: aL,
        draw: II => {
          const LI = [],
            AI = {
              x: GL,
              y: uL,
              width: fL,
              height: WI.height
            };
          if ((0, TI.s)(II, aI.backgroundColor, AI, VI), lI(JI, (XL - KL) / 2 + cI.HORIZONTAL_PADDING / 2, uL, WI.height, II, eI, LI), zI) {
            const AI = uL + WI.height,
              XI = {
                x: GL,
                y: AI,
                width: fL,
                height: nI.height
              };
            (0, TI.s)(II, aI.subtitleBackgroundColor, XI, EI), lI(zI, (XL - SL) / 2 + cI.HORIZONTAL_PADDING / 2, AI, nI.height, II, eI, LI)
          }
          let XI = null;
          if (null !== sI) {
            const LI = aL - NI - ZI;
            null !== CI && void 0 !== CI && CI.backgroundColour && (II.fillStyle = CI.backgroundColour, II.fillRect(GL, LI, fL, NI)), II.fillStyle = function(II, LI) {
              const eI = null === II || void 0 === II ? void 0 : II.foregroundColour;
              if ("string" === typeof eI) return eI;
              const AI = [...Array.isArray(eI) && eI.length > 0 ? eI : tI].sort(((II, LI) => II.healthFraction - LI.healthFraction)),
                XI = AI.find((II => LI <= II.healthFraction));
              return (null !== XI && void 0 !== XI ? XI : AI[AI.length - 1]).colour
            }(CI, sI), II.fillRect(GL, LI, Math.round(fL * sI), NI), XI = {
              x: GL,
              y: LI,
              width: fL,
              height: NI
            }
          }
          if (mI) {
            const LI = [];
            LL(mI, "nametag") && LI.push({
              x: GL,
              y: uL,
              width: fL,
              height: WI.height + (zI ? nI.height : 0)
            }), XI && LL(mI, "healthbar") && LI.push(XI), LI.length > 0 && function(II, LI, eI) {
              const AI = IL(LI),
                XI = AI / 2,
                aI = II => II.width > 0 && II.height > 0,
                KI = eI.map((II => ({
                  x: II.x + XI,
                  y: II.y + XI,
                  width: II.width - AI,
                  height: II.height - AI
                }))).filter(aI);
              if (0 === KI.length) return;
              const SI = LI => {
                const eI = LI.filter(aI);
                if (0 !== eI.length) {
                  II.beginPath();
                  for (const LI of eI) II.rect(LI.x, LI.y, LI.width, LI.height);
                  II.stroke()
                }
              };
              if (II.save(), (0, TI.y)(II, "strokeStyle", (0, TI.i)(II, LI.colour, (0, TI.c)(KI), "black"), "black"), II.lineWidth = AI, II.lineJoin = "round", "glow" === LI.style) {
                var fI;
                (0, TI.y)(II, "shadowColor", null !== (fI = (0, iI.f)(LI.colour)) && void 0 !== fI ? fI : "black", "black"), II.shadowBlur = AI * rI, SI(KI), SI(KI)
              } else if ("double" === LI.style) {
                SI(KI);
                const II = AI + 2;
                SI(KI.map((LI => ({
                  x: LI.x + II,
                  y: LI.y + II,
                  width: LI.width - 2 * II,
                  height: LI.height - 2 * II
                }))))
              } else SI(KI);
              II.restore()
            }(II, mI, LI)
          }
          DI(LI, II);
          for (let aI = 0; aI < UI.length; aI++) {
            const LI = eI.effectImage(UI[aI]);
            LI && (II.imageSmoothingEnabled = !1, II.drawImage(LI, 5 + PI * aI, 5, gI, gI))
          }
        }
      }
    }
    var XL = eI(424);

    function aL(II) {
      const LI = /(\d*\.?\d+)px/.exec(II);
      return LI ? Number(LI[1]) : null
    }

    function KL(II) {
      return II.split(/[\s,]+/).pop()
    }
    let SL = !1;
    const fL = {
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
        drawText: function(II, LI, AI, XI, aI, KI) {
          if (aI <= 0 || KI <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: SI,
            fontVariant: fI,
            fontWeight: GI,
            fontSize: uI,
            font: yI
          } = this, TI = [SI, fI, GI, `${uI}px`, yI].filter(Boolean).join(" "), HI = [
            [GI, `${uI}px`, KL(yI)].filter(Boolean).join(" "), `${uI}px sans-serif`
          ], vI = II.font, cI = function(II, LI, eI) {
            for (const AI of LI) {
              II.font = AI;
              const LI = aL(II.font),
                XI = KL(AI);
              if (null !== LI && Math.abs(LI - eI) <= .5 && II.font.toLowerCase().includes(XI.toLowerCase())) return AI
            }
            return null
          }(II, [TI, ...HI], uI);
          cI !== TI && function(II, LI, AI) {
            SL || (SL = !0, Promise.resolve().then((() => eI(1584))).then((eI => {
              let {
                Qp: XI
              } = eI;
              XI(new Error("A canvas didn't take canvasTxt's font"), {
                font: II,
                my: LI,
                drawnWith: null !== AI && void 0 !== AI ? AI : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(TI, vI, cI);
          const JI = aL(II.font);
          if (null === cI && null !== JI && JI > 0) {
            const eI = uI / JI;
            II.save();
            try {
              return II.scale(eI, eI), {
                height: this.drawLines(II, LI, AI / eI, XI / eI, aI / eI, KI / eI, JI).height * eI
              }
            } finally {
              II.restore()
            }
          }
          return this.drawLines(II, LI, AI, XI, aI, KI, uI)
        },
        drawLines: function(II, LI, eI, AI, XI, aI, KI) {
          const SI = eI + XI,
            fI = AI + aI;
          let GI, uI = AI + aI / 2 + KI / 2;
          "right" === this.align ? (GI = SI, II.textAlign = "right") : "left" === this.align ? (GI = eI, II.textAlign = "left") : (GI = eI + XI / 2, II.textAlign = "center");
          for (const hI of LI) {
            II.measureText(hI).width >= XI && (LI = LI.replace(hI, ""))
          }
          LI = (0, XL.H)(LI);
          const yI = [],
            TI = LI.split("\n"),
            HI = this.justify ? II.measureText("\u200a").width : 0;
          TI.forEach((LI => {
            let eI = II.measureText(LI).width;
            if (eI <= XI) yI.push(LI);
            else {
              let AI = LI;
              const aI = XI;
              let KI, SI, fI;
              for (eI = II.measureText(AI).width; eI > aI;) {
                for (KI = 0, SI = 0, fI = ""; SI < aI;) KI++, fI = AI.substr(0, KI), SI = II.measureText(fI).width;
                KI--, fI = fI.substr(0, KI);
                const LI = KI;
                if (" " !== AI.substr(KI, 1)) {
                  for (;
                    " " !== AI.substr(KI, 1) && 0 !== KI;) KI--;
                  0 === KI && (KI = LI), fI = AI.substr(0, KI)
                }
                fI = this.justify ? this.justifyLine(II, fI, HI, "\u200a", XI) : fI, AI = AI.substr(KI), eI = II.measureText(AI).width, yI.push(fI)
              }
              eI > 0 && yI.push(AI)
            }
          }));
          const vI = this.lineHeight ? this.lineHeight : this.getTextHeight(II, LI),
            cI = vI * (yI.length - 1),
            JI = cI / 2;
          let BI = AI;
          "top" === this.vAlign ? uI = AI + KI : "bottom" === this.vAlign ? (uI = fI - cI, BI = fI) : (BI = AI + aI / 2, uI -= JI), yI.forEach((LI => {
            LI = LI.trim(), II.fillText(LI, GI, uI), uI += vI
          })), this.debug && (II.lineWidth = 3, II.strokeStyle = "#00909e", II.strokeRect(eI, AI, XI, aI), II.lineWidth = 2, II.strokeStyle = "#f6d743", II.beginPath(), II.moveTo(GI, AI), II.lineTo(GI, fI), II.stroke(), II.strokeStyle = "#ff6363", II.beginPath(), II.moveTo(eI, BI), II.lineTo(SI, BI), II.stroke());
          return {
            height: cI + vI
          }
        },
        getTextHeight: function(II, LI) {
          const eI = II.textBaseline;
          II.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: AI
          } = II.measureText(LI);
          return II.textBaseline = eI, AI
        },
        justifyLine: function(II, LI, eI, AI, XI) {
          const aI = LI.trim(),
            KI = II.measureText(aI).width,
            SI = aI.split(/\s+/).length - 1,
            fI = Math.floor((XI - KI) / eI);
          if (SI <= 0 || fI <= 0) return aI;
          const GI = Math.floor(fI / SI);
          let uI = fI - SI * GI,
            yI = [];
          for (let TI = 0; TI < GI; TI++) yI.push(AI);
          yI = yI.join("");
          return aI.replace(/\s+/g, (II => {
            const LI = uI > 0 ? yI + AI : yI;
            return uI--, II + LI
          }))
        }
      },
      GL = 256,
      uL = 1024,
      yL = {
        width: 1,
        height: 7 / 8
      };
    var TL = eI(7569);
    const HL = {
      leaderboard: ""
    };
    var vL = eI(41598),
      cL = eI(41503);
    const JL = 2048,
      BL = 256,
      hL = 10,
      pL = 4,
      zL = 65536,
      dL = new TextDecoder;
    let CL = vL.p,
      wL = -1;
    const mL = new Map,
      UL = new Map;
    let sL = 0;
    const WL = new TextEncoder;

    function FL(II, LI) {
      const eI = WL.encode(JSON.stringify(LI)),
        AI = new Uint8Array(eI.length + 1);
      return AI[0] = II, AI.set(eI, 1), AI
    }
    const lL = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        ku: null,
        hideNameSeed: null
      },
      nL = [FL(cL.e.Nametag, lL), FL(cL.e.Nametag, {
        ...lL,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), FL(cL.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...AI.e.map(((II, LI) => FL(cL.e.Board, {
        shared: {
          text: "Ag",
          textSize: LI
        },
        w: 0,
        h: 0
      })))];

    function DL(II) {
      vL.j.load().then((() => {
        if (II()) return;
        const LI = "undefined" === typeof document ? (0, KI.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var eI;
        LI && (eI = LI.canvas, nL.map((II => VL(II, eI))))
      }))
    }
    let OL = vL.t;

    function ML() {
      mL.clear(), UL.clear()
    }

    function NL(II, LI) {
      const eI = II.get(LI);
      return void 0 !== eI && (II.delete(LI), II.set(LI, eI)), eI
    }

    function ZL(II, LI, eI) {
      II.set(LI, eI), II.size > BL && II.delete(II.keys().next().value)
    }

    function jL(II, LI, eI) {
      if (II === cL.e.Nametag) {
        let II = NL(mL, LI);
        return void 0 === II && (II = AL(JSON.parse(LI), eI, CL), ZL(mL, LI, II)), II
      }
      if (II === cL.e.MultilineText) {
        var XI;
        const II = JSON.parse(LI),
          AI = JSON.stringify(null !== (XI = II.box) && void 0 !== XI ? XI : null),
          aI = "number" === typeof II.shown ? II.shown : null;
        let KI = NL(UL, AI);
        void 0 === KI && (KI = ZI(II.box, eI, CL), ZL(UL, AI, KI));
        const SI = null === aI ? null : Math.min(Math.max(0, Math.floor(aI)), KI.chars),
          fI = KI;
        return {
          width: fI.width,
          height: fI.height,
          draw: II => {
            fI.draw(II, SI)
          }
        }
      }
      if (II === cL.e.Board) return function(II, LI) {
        var eI;
        if (!LI.canSeePlayerWrittenText) return null;
        const {
          shared: XI,
          w: aI = 0,
          h: KI = 0
        } = II, SI = !aI;
        let fI;
        if (SI) {
          var GI, uI;
          fI = null !== (GI = null === XI || void 0 === XI || null === (uI = XI.text) || void 0 === uI ? void 0 : uI.toString()) && void 0 !== GI ? GI : ""
        } else {
          if ("string" !== typeof(null === XI || void 0 === XI ? void 0 : XI.text)) return null;
          fI = XI.text
        }
        if ("" === fI.trim()) return null;
        const yI = null !== (eI = null === XI || void 0 === XI ? void 0 : XI.textSize) && void 0 !== eI ? eI : 0,
          TI = AI.e[yI].ingameFontSize;
        let HI = yL,
          vI = GL;
        SI || (fI = (0, AI.p)(fI, yI, aI, KI), HI = (0, AI.B)(aI, KI), vI = Math.min(GL, uL / Math.max(HI.width, HI.height)));
        const cI = Math.round(vI * HI.width),
          JI = Math.round(vI * HI.height),
          BI = vI / GL;
        return {
          width: cI,
          height: JI,
          draw: II => {
            fL.fontSize = TI * BI, fL.fontWeight = "bold", fL.font = "'Jetbrains Mono', monospace", fL.drawText(II, fI, 0, (-10 - 7 * yI) * BI, cI, JI)
          }
        }
      }(JSON.parse(LI), CL);
      if (II === cL.e.Leaderboard) return function(II, LI, eI) {
        var AI;
        const XI = (0, TL.m)(II.opts, HL),
          aI = (0, TL.f)(XI, eI),
          KI = {
            top: (0, TL.i)(XI, (0, TL.o)(II.top)),
            around: null !== (AI = II.around) && void 0 !== AI ? AI : null,
            showPlayerText: LI.canSeePlayerWrittenText,
            localPlayerDbId: LI.localPlayerDbId
          };
        return {
          width: aI.pixelWidth,
          height: aI.pixelHeight,
          draw: II => {
            const {
              a: LI,
              d: eI
            } = II.getTransform();
            (0, TL.e)(II, Math.round(aI.pixelWidth * LI), Math.round(aI.pixelHeight * eI), aI, XI, KI)
          }
        }
      }(JSON.parse(LI), CL, JL);
      throw new Error(`unknown text plane kind ${II}`)
    }

    function QL(II, LI) {
      sL < hL && (sL++, console.warn(`[bloxd-wasm-client] ${II}`, LI))
    }
    const iL = 2 ** Math.floor(Math.log2(JL));

    function VL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (II.length < 2) return [0, 0];
        const fI = (0, KI.e)(LI);
        if (!fI) return [0, 0];
        const GI = OL();
        GI !== wL && (wL = GI, ML());
        const [uI] = II, yI = dL.decode(II.subarray(1));
        uI !== cL.e.Board && uI !== cL.e.Leaderboard || (CL.boardDrawn(yI, uI === cL.e.Leaderboard), CL.canSeePlayerWrittenText && CL.glyphsShown(yI));
        const TI = uI === cL.e.Leaderboard && (0, aI.q)("boards") ? performance.now() : null;
        let HI;
        fI.save();
        try {
          HI = jL(uI, yI, fI)
        } finally {
          fI.restore()
        }
        if (null === HI || !(HI.width > 0 && HI.height > 0)) return [0, 0];
        const vI = Math.min(1, JL / HI.width, JL / HI.height),
          cI = II => AI ? function(II) {
            const LI = 2 ** Math.ceil(Math.log2(II));
            return Math.min(iL, LI - II > II - LI / 2 ? LI / 2 : LI)
          }(II) : Math.min(JL, Math.ceil(II * vI)),
          [JI, BI] = [cI(HI.width), cI(HI.height)];
        ! function(II, LI, eI, AI, XI) {
          const aI = Math.max(II.width, eI),
            KI = Math.max(II.height, AI),
            SI = XI || aI * KI > Math.max(pL * eI * AI, zL),
            [fI, GI] = SI ? [eI, AI] : [aI, KI];
          fI === II.width && GI === II.height ? LI.clearRect(0, 0, fI, GI) : (II.width = fI, II.height = GI)
        }(LI, fI, JI, BI, eI), fI.save();
        try {
          const [II, LI] = AI ? [JI / HI.width, BI / HI.height] : [vI, vI];
          1 === II && 1 === LI || fI.scale(II, LI), HI.draw(fI)
        } finally {
          fI.restore()
        }
        if (null !== TI) try {
          (0, XI.j)(yI, JI, BI, performance.now() - TI)
        } catch (SI) {
          QL("could not count a leaderboard raster", SI)
        }
        return [JI, BI]
      } catch (SI) {
        QL("could not raster a text plane", SI);
        try {
          LI.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9533: (II, LI, eI) => {
    function AI(II) {
      let LI = aI[II];
      const eI = II.split(" ");
      if (eI.splice(eI.length - 2, 2), eI.length > 0) {
        const II = eI.join(" "),
          AI = XI[II];
        AI && (LI = AI)
      }
      return LI
    }
    eI.d(LI, {
      b: () => aI,
      f: () => AI
    });
    const XI = {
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
      aI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41590: (II, LI, eI) => {
    eI.d(LI, {
      B: () => uI,
      C: () => yI,
      E: () => pI,
      H: () => BI,
      J: () => hI,
      L: () => dI,
      e: () => XI,
      h: () => vI,
      l: () => KI,
      m: () => cI,
      o: () => zI,
      p: () => TI,
      t: () => CI,
      x: () => aI
    });
    var AI = eI(2487);
    const XI = [{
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

    function aI(II) {
      return (0, AI.j)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function KI(II, LI) {
      const {
        numLines: eI,
        charsPerLine: AI
      } = XI[LI];
      return wI(II, eI, AI, !1)
    }
    const SI = 7 / 8,
      fI = .25,
      GI = 8;

    function uI(II, LI) {
      return {
        width: Math.min(II, GI) - 2 * fI,
        height: Math.min(LI, GI) - 2 * fI
      }
    }

    function yI(II, LI, eI) {
      const AI = uI(II, LI),
        {
          numLines: aI,
          charsPerLine: KI
        } = XI[eI];
      return {
        numLines: Math.max(1, Math.floor(aI / SI * AI.height)),
        charsPerLine: Math.max(1, Math.floor(KI * AI.width))
      }
    }

    function TI(II, LI, eI, AI) {
      const {
        numLines: XI,
        charsPerLine: aI
      } = yI(eI, AI, LI);
      return wI(II, XI, aI, !1)
    }
    const HI = Math.max(...XI.map(((II, LI) => {
        const {
          numLines: eI,
          charsPerLine: AI
        } = yI(GI, GI, LI);
        return eI * (3 * AI + 1)
      }))),
      vI = (Math.max(17e3, HI + 1e3), 32e3);

    function cI(II) {
      return II.slice(0, vI)
    }
    const JI = 512e3,
      BI = 64,
      hI = JI;

    function pI(II) {
      const LI = Math.max(0, hI - II);
      return Math.min(JI, LI)
    }

    function zI(II, LI) {
      return II.slice(0, pI(LI))
    }
    const dI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Ly: {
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

    function CI(II, LI) {
      const {
        numLines: eI,
        charsPerLine: AI
      } = dI[LI];
      return wI(II, eI, AI, !1)
    }

    function wI(II, LI, eI, AI, XI) {
      (XI || AI) && (II = II.slice(0, null !== XI && void 0 !== XI ? XI : LI * eI));
      const aI = II.split("\n");
      if (aI.length > LI && aI.splice(LI, aI.length - LI), !AI)
        for (let KI = 0; KI < aI.length; KI++) {
          const II = aI[KI];
          II.length > eI && (aI[KI] = II.substring(0, eI), aI.length < LI && aI.splice(KI + 1, 0, II.substring(eI)))
        }
      return aI.join("\n")
    }
  },
  41534: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => cI,
      d: () => vI,
      e: () => yI
    });
    var AI = eI(39339);
    const XI = !1,
      aI = 12e3,
      KI = 101,
      SI = AI.d,
      fI = (() => {
        const II = (aI / 1e3) ** (1 / (KI - 2)),
          LI = 1e3 / SI,
          eI = [0, 0];
        for (let AI = 2; AI <= KI; AI++) eI.push(eI[AI - 1] + Math.round(LI * II ** (AI - 2)) * SI);
        return eI
      })();

    function GI(II) {
      return II < KI ? fI[II + 1] - fI[II] : aI
    }

    function uI(II) {
      return II <= KI ? fI[Math.max(II, 1)] : fI[KI] + (II - KI) * aI
    }

    function yI(II) {
      let LI;
      if (II >= fI[KI]) LI = KI + Math.floor((II - fI[KI]) / aI);
      else
        for (LI = 1; fI[LI + 1] <= II;) LI++;
      return {
        level: LI,
        xpIntoLevel: II - uI(LI),
        xpForNextLevel: GI(LI)
      }
    }
    const TI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      HI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vI(II) {
      return HI[function(II) {
        var LI;
        return (null !== (LI = TI.findLast((LI => {
          let [, eI] = LI;
          return II >= eI
        }))) && void 0 !== LI ? LI : TI[0])[0]
      }(II)]
    }
    const cI = "trophy"
  },
  9528: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      g: () => XI
    });
    const AI = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      XI = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  },
  7716: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41616: (II, LI, eI) => {
    II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41624: (II, LI, eI) => {
    II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
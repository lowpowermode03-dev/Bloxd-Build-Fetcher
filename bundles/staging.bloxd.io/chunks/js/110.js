export const id = 110;
export const ids = [110, 287, 302];
export const modules = {
  7715: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      e: () => DE,
      g: () => cE,
      k: () => lE,
      l: () => LE,
      o: () => ME
    });
    var uE = XE(1817),
      OE = XE(7718);
    const pE = "skyblock_hub";

    function lE() {
      var EE;
      const mE = (0, uE.d)();
      return mE.gameNameWithVariation !== pE || null === mE.websocketUrl ? null : `${mE.websocketUrl} ${null!==(EE=mE.lobbyName)&&void 0!==EE?EE:""}`
    }
    const UE = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      DE = "other",
      qE = new Map;
    let CE = null,
      IE = new Map;

    function cE() {
      qE.clear(), CE = null
    }

    function LE(EE, mE, XE, uE) {
      var pE, cE;
      const LE = lE();
      if (null === LE) return;
      LE !== CE && (qE.clear(), CE = LE);
      const ME = (0, OE.j)(EE, {}),
        eE = "string" === typeof ME.opts ? ME.opts : null,
        AE = "string" === typeof ME.top ? ME.top : null,
        PE = JSON.stringify(null !== (pE = ME.around) && void 0 !== pE ? pE : null),
        oE = function(EE) {
          var mE;
          const XE = null === (mE = (0, OE.j)(EE, null)) || void 0 === mE ? void 0 : mE.leaderboard;
          return "string" === typeof XE ? XE : ""
        }(eE),
        JE = null !== (cE = UE.get(oE)) && void 0 !== cE ? cE : DE;
      let TE = IE.get(JE);
      void 0 === TE && (TE = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, IE.set(JE, TE)), TE.rasters++, TE.pixels += mE * XE, TE.ms += uE;
      const yE = qE.get(oE);
      void 0 === yE ? TE.first++ : yE.text === EE ? TE.same++ : yE.top !== AE ? TE.top++ : yE.around !== PE ? TE.around++ : TE.opts++, qE.set(oE, {
        text: EE,
        top: AE,
        around: PE
      })
    }

    function ME() {
      const EE = IE;
      return IE = new Map, EE
    }
  },
  41255: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      f: () => lE
    });
    var uE = XE(6343);
    let OE = null,
      pE = null;

    function lE() {
      return pE ??= XE.e(297).then((() => XE(41107))).then((EE => {
        let {
          ITEM_SPRITES: mE,
          ITEM_SPRITES_WITHOUT_FILE: XE,
          ITEM_FILES_WITHOUT_SPRITE: pE
        } = EE;
        OE = function(EE, mE, XE) {
          const OE = new Set,
            pE = (0, uE.p)(mE);
          let lE = 0;
          for (const [uE, UE] of EE.entries()) uE === pE[lE] ? lE++ : OE.add(UE);
          if ("" !== XE)
            for (const UE of XE.split(uE.m)) OE.add(UE);
          return OE
        }(mE.split(uE.m), XE, pE)
      }), (EE => {
        throw pE = null, EE
      })), pE
    }

    function UE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = OE) || void 0 === XE ? void 0 : XE.has(EE)) && void 0 !== mE && mE
    }
  },
  7718: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      f: () => ME,
      g: () => cE,
      j: () => CE,
      n: () => IE
    });
    var uE = XE(3930),
      OE = XE(460);
    const pE = 1024,
      lE = 1536,
      UE = 2 * uE.f + 1,
      DE = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      qE = 1.5;

    function CE(EE, mE, XE) {
      if ("string" !== typeof EE) return mE;
      try {
        const XE = JSON.parse(EE);
        return XE && "object" === typeof XE ? XE : mE
      } catch (uE) {
        return void 0 !== XE && console.error(`Couldn't parse ${XE}`, uE), mE
      }
    }

    function IE(EE) {
      return CE(EE, null, "a leaderboard's rows")
    }

    function cE(EE, mE) {
      var XE, uE;
      return null !== mE && void 0 !== mE ? mE : {
        status: null !== (XE = EE.status) && void 0 !== XE ? XE : "loading",
        entries: null !== (uE = EE.entries) && void 0 !== uE ? uE : []
      }
    }

    function LE(EE, mE) {
      return "number" === typeof EE && Number.isFinite(EE) && EE > 0 ? EE : mE
    }

    function ME(EE, mE) {
      const XE = LE(EE.size, 1);
      let uE = LE(EE.width, LE(2.5 * XE, 2.5)),
        OE = LE(EE.height, LE(3.75 * XE, 3.75));
      Number.isFinite(pE * OE / uE) && Number.isFinite(lE * uE / OE) || (uE = 2.5, OE = 3.75);
      const UE = OE / uE,
        DE = Math.max(1, Math.min(pE, mE / UE));
      return {
        width: uE,
        height: OE,
        layoutWidth: Math.max(pE, lE / UE),
        layoutHeight: Math.max(lE, pE * UE),
        pixelWidth: Math.round(DE),
        pixelHeight: Math.round(Math.max(1, Math.min(mE, DE * UE)))
      }
    }

    function eE(EE, mE, XE, lE, CE, IE) {
      EE.setTransform(1, 0, 0, 1, 0, 0), EE.fillStyle = OE.r.defaultNameTagBackground, EE.fillRect(0, 0, mE, XE), EE.scale(mE / lE.layoutWidth, XE / lE.layoutHeight), EE.translate((lE.layoutWidth - pE) / 2, 0),
        function(EE, mE, XE, pE) {
          var lE, CE, IE, cE;
          const {
            top: LE,
            around: ME,
            showPlayerText: eE,
            localPlayerDbId: oE
          } = XE, {
            whiteUiText: JE,
            grayUiText: TE,
            yellowUiText: yE
          } = OE.r;
          EE.textBaseline = "middle";
          const bE = function(mE, XE, uE, OE, pE, lE) {
              let UE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              EE.font = `bold ${OE}px 'Jetbrains Mono', monospace`, EE.fillStyle = pE, EE.textAlign = UE;
              let DE = mE.replace(/[\r\n\t]/g, " ");
              if (EE.measureText(DE).width > lE) {
                for (; DE.length > 0 && EE.measureText(`${DE}\u2026`).width > lE;) DE = DE.slice(0, -1);
                DE += "\u2026"
              }
              EE.fillText(DE, XE, uE)
            },
            HE = mE => {
              EE.fillStyle = JE, EE.globalAlpha = .15, EE.fillRect(24, mE, 976, 2), EE.globalAlpha = 1
            },
            hE = null === oE ? null : (0, OE.Yb)(oE),
            jE = EE => null !== hE && EE.playerHash === hE,
            zE = AE(LE.entries, uE.j),
            QE = "ready" === LE.status && zE.length > 0,
            SE = null === ME ? [] : AE(ME.entries, UE),
            iE = zE.some(jE),
            sE = null === ME ? null : function(EE) {
              const mE = EE;
              if (!mE || !Number.isFinite(mE.rank) || !Number.isFinite(mE.tied) || !Number.isFinite(mE.total)) return null;
              return mE
            }(ME.standing),
            RE = SE.find(jE),
            BE = zE.find(jE),
            fE = null === sE || void 0 === RE ? null : {
              value: RE.value,
              rank: sE.rank
            },
            KE = PE(zE, void 0 === BE || BE.value === (null === fE || void 0 === fE ? void 0 : fE.value) ? fE : null),
            gE = PE(SE, fE),
            WE = (EE, mE) => {
              const XE = EE.findIndex(jE);
              return XE >= 0 ? mE[XE] : null
            },
            xE = null !== (lE = null !== (CE = null === sE || void 0 === sE ? void 0 : sE.rank) && void 0 !== CE ? CE : WE(SE, gE)) && void 0 !== lE ? lE : WE(zE, KE);
          EE.font = "bold 34px 'Jetbrains Mono', monospace";
          const NE = [...QE ? KE : [], ...iE ? [] : gE],
            FE = Math.min(280, Math.max(0, ...NE.map((mE => EE.measureText(DE.format(mE)).width)))),
            wE = FE <= 80,
            GE = wE ? 80 : 32 + FE,
            vE = wE ? 148 : GE + 28,
            nE = 660 - vE;
          bE(`TOP ${uE.j}  /  ALL TIME`, 24, 52, 28, TE, 976), bE(eE ? String(null !== (IE = mE.title) && void 0 !== IE ? IE : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, JE, 976), bE("RANK", 32, 174, 28, TE, vE - 40), bE("PLAYER", vE, 174, 28, TE, nE), bE(eE ? String(null !== (cE = mE.scoreLabel) && void 0 !== cE ? cE : "Score").slice(0, 24) : "Score", 992, 174, 28, TE, 304, "right"), HE(202);
          const VE = (pE - 232) / (uE.j + qE + UE),
            YE = 208 + uE.j * VE,
            kE = YE + qE * VE,
            rE = (mE, XE, uE, OE) => {
              const pE = jE(mE);
              EE.fillStyle = pE ? yE : JE, EE.globalAlpha = pE ? .15 : OE ? .035 : 0, EE.fillRect(24, uE - VE / 2 + 1, 976, VE - 2), EE.globalAlpha = 1;
              const lE = pE ? yE : JE;
              bE(DE.format(XE), GE, uE, 34, lE, wE ? 80 : FE, wE ? "center" : "right"), bE(eE ? String(mE.name).slice(0, 64) : "Player", vE, uE, 34, lE, nE);
              const UE = DE.format(mE.value);
              bE(EE.measureText(UE).width > 304 ? mE.value.toExponential(6) : UE, 992, uE, 34, lE, 304, "right")
            };
          if (QE)
            for (const [uE, OE] of zE.entries()) rE(OE, KE[uE], 208 + (uE + .5) * VE, uE % 2 === 0);
          else {
            const EE = "error" === LE.status,
              mE = EE ? "Couldn't load leaderboard" : "ready" === LE.status ? "No scores yet" : "Loading leaderboard\u2026",
              XE = EE ? "Trying again shortly" : "ready" === LE.status ? "Be the first on the board!" : "Fetching the top players",
              uE = (208 + YE) / 2;
            bE(mE, 512, uE - 28, 40, EE ? OE.r.redUiText : JE, 960, "center"), bE(XE, 512, uE + 27, 30, TE, 960, "center")
          }
          const ZE = YE + qE * VE / 2;
          if (null === xE) HE(ZE);
          else {
            const mE = null === sE ? 0 : sE.tied - 1,
              XE = `YOUR RANK #${DE.format(xE)}${null===sE?"":` of ${DE.format(sE.total)}`}`;
            EE.font = "bold 36px 'Jetbrains Mono', monospace";
            const uE = Math.max(20, Math.min(36, Math.floor(34560 / EE.measureText(XE).width)));
            bE(XE, 512, ZE - (mE > 0 ? 15 : 0), uE, yE, 960, "center"), mE > 0 && bE(`Tied with ${DE.format(mE)} other${1===mE?"":"s"}`, 512, ZE + 24, 24, TE, 960, "center")
          }
          if (null === ME) return;
          const dE = kE + UE * VE / 2;
          if (iE) bE(`You're in the top ${uE.j}!`, 512, dE, 40, yE, 960, "center");
          else if (0 === SE.length) bE("You're not on this board yet", 512, dE, 34, TE, 960, "center");
          else
            for (const [uE, OE] of SE.entries()) rE(OE, gE[uE], kE + (uE + .5) * VE, uE % 2 === 0)
        }(EE, CE, IE, lE.layoutHeight)
    }

    function AE(EE, mE) {
      return Array.isArray(EE) ? EE.slice(0, mE).filter((EE => EE && Number.isFinite(EE.rank) && Number.isFinite(EE.value))) : []
    }

    function PE(EE, mE) {
      const XE = [];
      let uE = !1;
      return EE.forEach(((OE, pE) => {
        if (null !== mE && OE.value === mE.value) return void XE.push(mE.rank);
        const lE = pE > 0 && OE.value === EE[pE - 1].value;
        lE || (uE = 0 === pE && 1 !== OE.rank), XE.push(lE && !uE ? XE[pE - 1] : OE.rank)
      })), XE
    }
  },
  41171: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => bE,
      h: () => QE,
      l: () => SE,
      m: () => iE
    });
    var uE = XE(41179),
      OE = XE(10471),
      pE = XE(10548),
      lE = XE(41181),
      UE = XE(41183),
      DE = XE(41190),
      qE = XE(10872),
      CE = XE(11013),
      IE = XE(41198),
      cE = XE(11243),
      LE = XE(10325),
      ME = XE(11528),
      eE = XE(41200),
      AE = XE(41208),
      PE = XE(11557),
      oE = XE(41210),
      JE = XE(41214),
      TE = XE(460);
    const yE = {
        redTeam: pE.d,
        blueTeam: AE.e,
        greenTeam: JE.h,
        yellowTeam: PE.d,
        cyanTeam: DE.g,
        whiteTeam: LE.faPlus,
        pinkTeam: CE.h,
        grayTeam: IE.f,
        blackTeam: eE.c,
        orangeTeam: oE.e,
        lilacTeam: lE.e,
        purpleTeam: cE.i,
        magentaTeam: UE.f,
        brownTeam: uE.f,
        limeTeam: OE.faBolt,
        lightGrayTeam: qE.h,
        lightBlueTeam: ME.d
      },
      bE = Object.fromEntries(Object.values(yE).map((EE => [HE(EE), EE])));

    function HE(EE) {
      return `team-${EE.iconName}`
    }
    const hE = new Map;
    for (const [sE, RE] of Object.entries(yE)) {
      const EE = HE(RE),
        mE = TE.r[sE];
      mE && hE.set(mE.toLowerCase(), {
        icon: EE,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jE = !1;
    const zE = new Set;

    function QE(EE) {
      if (EE !== jE) {
        jE = EE;
        for (const EE of zE) EE()
      }
    }

    function SE(EE) {
      var mE;
      return "string" === typeof EE && jE && null !== (mE = hE.get(EE.toLowerCase())) && void 0 !== mE ? mE : null
    }

    function iE(EE) {
      return zE.add(EE), () => {
        zE.delete(EE)
      }
    }
  },
  41157: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => qE,
      g: () => cE,
      k: () => IE,
      o: () => LE
    });
    var uE = XE(11636),
      OE = XE(9691),
      pE = XE(41164),
      lE = XE(1905);

    function UE(EE) {
      const [mE, XE, , , uE] = EE.icon;
      return {
        width: mE,
        height: XE,
        path: "string" === typeof uE ? uE : uE.join(" ")
      }
    }
    const DE = new Map([
      ["trophy", UE(uE.f)]
    ]);

    function qE(EE) {
      var mE;
      return null !== (mE = DE.get(EE)) && void 0 !== mE ? mE : null
    }
    const CE = new Set(OE.e.filter((EE => EE !== pE.i)));

    function IE(EE, mE) {
      return CE.has(EE) && !mE(EE)
    }

    function cE() {
      return void 0 !== (0, lE.i)("brands") && void 0 !== (0, lE.i)("solid")
    }

    function LE(EE) {
      const mE = (0, lE.h)(EE, (0, lE.m)(EE));
      return mE ? UE(mE) : null
    }
  },
  41223: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      g: () => DE,
      h: () => UE,
      i: () => qE
    });
    var uE = XE(2642);
    let OE = null,
      pE = 0;
    const lE = new Set;

    function UE() {
      return OE
    }

    function DE() {
      return pE
    }

    function qE(EE) {
      OE = EE, pE++, (0, uE.d)();
      for (const mE of lE) mE()
    }

    function CE(EE) {
      lE.add(EE)
    }
  },
  41249: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => UE
    });
    var uE = XE(41255);
    let OE = null,
      pE = null;

    function lE() {
      return OE ??= XE.e(85).then((() => XE(44127))).catch((EE => {
        throw OE = null, EE
      })), OE
    }

    function UE() {
      return pE ??= Promise.all([lE(), (0, uE.f)()]).then((EE => {
        let [mE] = EE;
        return mE
      }), (EE => {
        throw pE = null, EE
      })), pE
    }
  },
  41221: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => mm,
      g: () => Um,
      k: () => ZE,
      n: () => aE,
      p: () => tE,
      t: () => Em,
      x: () => Cm,
      B: () => dE,
      F: () => kE
    });
    var uE = XE(7889),
      OE = XE(9696),
      pE = XE(38848),
      lE = XE(6334),
      UE = XE(6328),
      DE = XE(1905),
      qE = XE(41155),
      CE = XE(129),
      IE = XE(1593),
      cE = XE(41171),
      LE = XE(41223),
      ME = XE(460),
      eE = XE(41229);
    const AE = "Jetbrains Mono",
      PE = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      oE = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function JE(EE) {
      return EE.split(",").map((EE => {
        const [mE, XE = mE] = EE.slice(2).split("-");
        return [parseInt(mE, 16), parseInt(XE, 16)]
      }))
    }
    const TE = {
        latin: JE(PE),
        rest: JE(oE)
      },
      yE = new RegExp(`[${TE.rest.map((EE=>{let[mE,XE]=EE;return`\\u{${mE.toString(16)}}-\\u{${XE.toString(16)}}`})).join("")}]`, "u");

    function bE(EE) {
      return mE => {
        console.warn(`[bloxd-wasm-client] the text font's ${EE} file did not load`, mE)
      }
    }
    const HE = ["latin", "rest"];
    const hE = new Set,
      jE = new Set;
    let zE = !1;
    var QE = XE(41249),
      SE = XE(11954),
      iE = XE(11345),
      sE = XE(11534),
      RE = XE(11667),
      BE = XE(11787),
      fE = XE(11805),
      KE = XE(11820),
      gE = XE(41157);
    const WE = {
        youtube: SE.d,
        "person-military-pointing": iE.g,
        sparkle: sE.c,
        user: RE.d,
        wifi: BE.faWifi,
        wrench: fE.f,
        zap: KE.d,
        ...cE.e
      },
      xE = new Map(Object.entries(WE).map((EE => {
        let [mE, XE] = EE;
        return [mE, (0, gE.b)(XE)]
      })));
    let NE = !1;
    const FE = new Set;
    const wE = 397,
      GE = 1,
      vE = {
        translate: EE => [EE],
        keyBindingText: EE => EE,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let nE = null,
      VE = 0,
      YE = "none";

    function kE() {
      return VE
    }
    const rE = new Set;

    function ZE(EE) {
      return rE.add(EE), () => {
        rE.delete(EE)
      }
    }

    function dE() {
      VE++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (hE.clear(), jE.clear(), zE = !1, YE = "all") : "none" === YE && (YE = "notBoards");
      for (const EE of rE) EE()
    }(0, cE.m)((() => {
      dE(!1)
    })), (0, DE.t)((() => {
      (function() {
        const EE = NE;
        return NE = !1, EE
      })() && dE(!1)
    }));
    const aE = new class {
      constructor(EE) {
        this.loaded = EE, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(AE, `url(${(0,eE.f)()}) format("woff2")`, {
            unicodeRange: PE
          }).load().then((EE => {
            document.fonts.add(EE), this.land("latin")
          }), bE("Latin"));
          const EE = new FontFace(AE, `url(${(0,eE.j)()}) format("woff2")`, {
            unicodeRange: oE,
            display: "swap"
          });
          document.fonts.add(EE), EE.loaded.then((() => {
            this.land("rest")
          }), bE("rest")), this.rest = EE, this.restWanted && EE.load()
        }
        return this.latin
      }
      land(EE) {
        this.landed.add(EE), this.loaded(EE)
      }
      drawsWithout(EE, mE) {
        return !this.landed.has(EE) && ("latin" === EE || yE.test(mE) || mE.includes("\\u"))
      }
      loadRest() {
        var EE;
        this.restWanted || (this.restWanted = !0, null === (EE = this.rest) || void 0 === EE || EE.load())
      }
      async untilLoadedFor(EE) {
        await this.load(), this.loadFor(EE), await document.fonts.load(`16px '${AE}'`, EE).catch((mE => {
          console.warn("[bloxd-wasm-client] the text font did not load for", EE, mE)
        }))
      }
      loadFor(EE) {
        !this.restWanted && yE.test(EE) && this.loadRest()
      }
    }((EE => {
      dE(function(EE) {
        return hE.has(EE)
      }(EE))
    }));

    function tE(EE) {
      Object.assign(vE, EE), vE.loadsFontRest && aE.loadRest(), dE(!1)
    }

    function Em(EE) {
      if (EE === nE) return;
      const mE = nE;
      nE = EE,
        function(EE) {
          if (zE) return !0;
          const mE = EE.flatMap((EE => null === EE ? [] : [(0, ME.Yb)(EE)]));
          for (const XE of jE)
            for (const EE of mE)
              if (XE.includes(EE)) return !0;
          return !1
        }([mE, EE]) && dE()
    }

    function mm(EE) {
      if ("none" === YE || null === EE) return;
      EE(wE, "all" === YE ? 0 : GE, new Uint8Array(0)) && (YE = "none")
    }
    const Xm = new Map,
      um = new Map;

    function Om(EE, mE, XE) {
      var uE;
      const OE = XE ? `${EE}#${XE.join(",")}` : EE,
        pE = Xm.get(OE);
      if (pE) return pE.image;
      const lE = {
        image: null !== (uE = um.get(OE)) && void 0 !== uE ? uE : null
      };
      return Xm.set(OE, lE), mE().then((async EE => {
        if (null === EE) return null;
        const mE = new Image;
        mE.crossOrigin = "anonymous", mE.src = EE, await mE.decode();
        const uE = await createImageBitmap(mE);
        if (!XE) return uE;
        try {
          return function(EE, mE) {
            let [XE, uE, OE] = mE;
            const pE = (0, qE.h)(EE.width, EE.height),
              {
                canvas: lE
              } = pE;
            return pE.drawImage(EE, 0, 0), pE.globalCompositeOperation = "multiply", pE.fillStyle = `rgb(${XE}, ${uE}, ${OE})`, pE.fillRect(0, 0, lE.width, lE.height), pE.globalCompositeOperation = "destination-in", pE.drawImage(EE, 0, 0), lE
          }(uE, XE)
        } finally {
          uE.close()
        }
      })).then((EE => {
        Xm.get(OE) === lE && um.delete(OE), EE !== lE.image && (lE.image = EE, dE(!1))
      }), (mE => {
        console.warn(`[bloxd-wasm-client] text icon ${EE} did not load`, mE), Xm.get(OE) === lE && (Xm.delete(OE), um.delete(OE), null !== lE.image && dE(!1))
      })), lE.image
    }(0, LE.d)((() => {
      um.clear();
      for (const [EE, {
          image: mE
        }] of Xm) null !== mE && um.set(EE, mE);
      Xm.clear(), dE(!1)
    }));
    const pm = new Set(uE.e),
      lm = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Um() {
      (0, QE.g)().catch((() => {}))
    }

    function Dm(EE) {
      return pm.has(EE) ? Om(`icon:${EE}`, (async () => {
        var mE, XE;
        return null !== (mE = null === (XE = (0, LE.h)()) || void 0 === XE ? void 0 : XE.textureUrl(EE)) && void 0 !== mE ? mE : (await (0, QE.e)()).ingameIconUrl(EE)
      })) : null
    }
    let qm = "unasked";
    const Cm = {
      get canSeeRealPlayerNames() {
        return CE.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return CE.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return nE
      },
      shownPlayerName: EE => (0, IE.f)(EE, vE.hiddenNames),
      translate: (EE, mE) => {
        const XE = "object" === typeof mE && null !== mE ? mE : void 0;
        return vE.translate(EE, (0, IE.h)(XE, vE.hiddenNames))
      },
      keyBindingText: EE => vE.keyBindingText(EE),
      socialBadge: EE => vE.socialBadge(EE, vE.hiddenNames),
      iconImage: function(EE) {
        if (pm.has(EE)) return Dm(EE);
        if ("unasked" === qm && (qm = "loading", (0, UE.d)().then((() => {
            qm = "in", dE(!1)
          }), (EE => {
            qm = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", EE)
          }))), "in" !== qm) return null;
        const mE = (0, lE.c)(EE),
          XE = void 0 === mE ? void 0 : (0, pE.itemTypeNameOf)(mE);
        if ("Gun" === XE) return null;
        const uE = (0, UE.c)(EE),
          DE = void 0 !== XE && lm.has(XE);
        if (DE && void 0 === uE) return null;
        const qE = void 0 !== mE && "GrayscaleArmour" === (0, pE.itemTypeOf)(mE) || Object.hasOwn(OE.d, EE),
          CE = null !== uE && void 0 !== uE ? uE : EE;
        return Om(DE ? `block:${CE}` : `item:${CE}`, (async () => {
          var EE, mE;
          const XE = (0, LE.h)(),
            uE = await (0, QE.g)();
          return null !== (EE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.textureUrl(CE)) && void 0 !== mE ? mE : uE.itemSpriteUrl(CE)) && void 0 !== EE ? EE : DE ? null : uE.notFoundUrl()
        }), qE ? (0, OE.f)(EE) : void 0)
      },
      effectImage: Dm,
      rankIcon: function(EE) {
        const mE = xE.get(EE);
        if (mE) return mE;
        const XE = (0, gE.o)(EE);
        return XE ? (xE.set(EE, XE), XE) : ((0, gE.g)() ? FE.has(EE) || (FE.add(EE), console.warn(`[bloxd-wasm-client] unknown rank icon "${EE}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : NE = !0, null)
      },
      isItemName: EE => void 0 !== (0, lE.c)(EE),
      glyphsShown: EE => {
        aE.loadFor(EE)
      },
      boardDrawn: (EE, mE) => {
        ! function(EE, mE, XE) {
          for (const uE of HE) XE.drawsWithout(uE, EE) && hE.add(uE);
          !mE || zE || jE.has(EE) || (jE.add(EE), jE.size > 64 && (jE.clear(), zE = !0))
        }(EE, mE, aE)
      }
    }
  },
  41229: (EE, mE, XE) => {
    function uE() {
      return XE(41234)
    }

    function OE() {
      return XE(41240)
    }

    function pE(EE) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(EE)
    }
    XE.d(mE, {
      b: () => pE,
      f: () => uE,
      j: () => OE
    })
  },
  41148: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41151: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => Fm,
      h: () => Sm,
      j: () => Rm
    });
    var uE = XE(41218),
      OE = XE(7715),
      pE = XE(1726),
      lE = XE(41155);
    const UE = 32;

    function DE(EE) {
      return Array.from(EE).length
    }

    function qE(EE) {
      const mE = [""];
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        uE = "";
      const OE = () => {
        mE.push(""), XE = 0, uE = ""
      };
      for (const pE of EE.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(pE)) OE();
        else if (/^\s+$/.test(pE)) uE += pE;
      else if (pE.length > 0) {
        const EE = Array.from(pE);
        XE > 0 && XE + uE.length + EE.length > UE && OE(), mE[mE.length - 1] += uE, XE += uE.length, uE = "";
        for (const uE of EE) XE >= UE && OE(), mE[mE.length - 1] += uE, XE++
      }
      return mE[mE.length - 1] += uE, mE
    }
    var CE = XE(735),
      IE = XE(452),
      cE = XE(2814),
      LE = XE(2812),
      ME = XE(41157);
    const eE = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      AE = 41;

    function PE(EE) {
      return (0, cE.o)(EE.size, EE.face)
    }

    function oE(EE) {
      return "object" === typeof EE && null !== EE
    }

    function JE(EE, mE) {
      const XE = "number" === typeof EE ? EE : "string" === typeof EE ? Number(EE.replace("px", "")) : NaN;
      return Number.isFinite(XE) && XE > 0 ? XE : mE
    }

    function TE(EE) {
      return oE(EE) ? EE : void 0
    }

    function yE(EE) {
      const mE = "number" === typeof EE ? CE.z[EE] : EE;
      return "string" === typeof mE && Object.hasOwn(CE.k, mE) ? CE.k[mE] : void 0
    }

    function bE(EE, mE) {
      return "string" === typeof EE ? EE : oE(EE) ? "string" === typeof EE.translationKey ? mE.translate(EE.translationKey, EE.params).map((EE => "string" === typeof EE ? EE : EE.icon)).join("") : "string" === typeof EE.entityName ? mE.shownPlayerName(EE.entityName) : "" : void 0 === EE || null === EE ? "" : String(EE)
    }

    function HE(EE, mE, XE, uE) {
      if (!Array.isArray(EE)) return [];
      const OE = [];
      for (const CE of EE) {
        var pE, lE, UE, DE, qE;
        if (oE(CE) && "chatTag" in CE) {
          OE.push({
            kind: "rank",
            rank: CE
          });
          continue
        }
        if (oE(CE) && "icon" in CE && !("mainRGB" in CE)) {
          const EE = TE(CE.style);
          OE.push({
            kind: "icon",
            icon: String(CE.icon),
            size: JE(null === EE || void 0 === EE ? void 0 : EE.fontSize, eE.DEFAULT_FONT_SIZE),
            colour: (0, IE.Ac)(EE),
            opacity: (0, cE.i)(null === EE || void 0 === EE ? void 0 : EE.opacity)
          });
          continue
        }
        if (oE(CE) && (0, IE.Wb)(CE)) {
          const EE = CE;
          OE.push({
            kind: "bar",
            bar: EE,
            ...(0, cE.x)(EE, mE)
          });
          continue
        }
        let EE, LE;
        oE(CE) && (0, IE.Tb)(CE) ? (EE = XE.keyBindingText(String(CE.action)), LE = TE(CE.style)) : oE(CE) && "str" in CE ? (EE = CE.str, LE = TE(CE.style)) : (EE = CE, LE = oE(CE) && "entityName" in CE ? {
          color: (0, IE.Ac)(TE(CE.style))
        } : void 0);
        const ME = JE(null === (pE = LE) || void 0 === pE ? void 0 : pE.fontSize, mE),
          AE = null !== (lE = (0, IE.Ac)(LE)) && void 0 !== lE ? lE : uE,
          PE = {
            fontWeight: null === (UE = LE) || void 0 === UE ? void 0 : UE.fontWeight,
            fontStyle: null === (DE = LE) || void 0 === DE ? void 0 : DE.fontStyle
          },
          yE = (0, cE.i)(null === (qE = LE) || void 0 === qE ? void 0 : qE.opacity);
        if (oE(EE) && "string" === typeof EE.translationKey) {
          const mE = XE.translate(EE.translationKey, EE.params);
          if (mE.some((EE => "string" !== typeof EE))) {
            for (const EE of mE) OE.push("string" === typeof EE ? {
              kind: "text",
              text: EE,
              size: ME,
              colour: AE,
              face: PE,
              opacity: yE
            } : {
              kind: "icon",
              icon: EE.icon,
              size: ME,
              opacity: yE
            });
            continue
          }
        }
        OE.push({
          kind: "text",
          text: bE(EE, XE),
          size: ME,
          colour: AE,
          face: PE,
          opacity: yE
        })
      }
      return OE
    }

    function hE(EE) {
      return void 0 !== EE && "rank" !== EE.kind
    }

    function jE(EE, mE) {
      const XE = hE(EE),
        uE = hE(mE);
      return void 0 === EE && !uE || !XE && void 0 === mE ? 0 : XE !== uE ? .5 * eE.HORIZONTAL_PADDING : 0
    }

    function zE(EE) {
      return "bar" === EE.kind ? EE.height : "rank" === EE.kind ? eE.DEFAULT_FONT_SIZE : EE.size
    }

    function QE(EE, mE, XE) {
      return "icon" === EE.kind ? EE.size : "bar" === EE.kind ? EE.width : "rank" === EE.kind ? EE.rank.icon === CE.o ? LE.b + eE.HORIZONTAL_PADDING : function(EE, mE) {
        const XE = mE.rankIcon(EE.rank.icon);
        return XE ? AE * (XE.width / XE.height) : AE
      }(EE, XE) + eE.HORIZONTAL_PADDING : (XE.glyphsShown(EE.text), mE.font = PE(EE), mE.measureText(EE.text).width)
    }

    function SE(EE, mE, XE) {
      if (0 === EE.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let uE = 0;
      for (const lE of EE) uE = Math.max(uE, zE(lE));
      const OE = [];
      let pE = jE(void 0, EE[0]);
      for (let lE = 0; lE < EE.length; lE++) {
        const uE = pE;
        pE += QE(EE[lE], mE, XE), pE += jE(EE[lE], EE[lE + 1]), OE.push({
          x: uE,
          width: pE - uE
        })
      }
      return {
        width: pE,
        height: uE + eE.VERTICAL_PADDING,
        sizes: OE
      }
    }

    function iE(EE, mE, XE, uE, OE, pE, lE) {
      mE += jE(void 0, EE[0]);
      for (let UE = 0; UE < EE.length; UE++) {
        const DE = sE(EE[UE], mE, XE, uE, OE, pE, lE);
        mE += 0 === DE ? 0 : DE + jE(EE[UE], EE[UE + 1])
      }
    }

    function sE(EE, mE, XE, uE, OE, pE, lE, UE) {
      var DE;
      if ("icon" === EE.kind) {
        var qE;
        const uE = XE + eE.VERTICAL_PADDING / 2,
          UE = null !== (qE = EE.opacity) && void 0 !== qE ? qE : 1,
          DE = (0, ME.f)(EE.icon);
        var IE;
        if (DE) return BE(DE, mE, uE, EE.size, null !== (IE = EE.colour) && void 0 !== IE ? IE : "white", UE, OE), EE.size;
        if ((0, ME.k)(EE.icon, pE.isItemName)) {
          const XE = pE.rankIcon(EE.icon);
          var oE;
          if (XE) BE(XE, mE, uE, EE.size, null !== (oE = EE.colour) && void 0 !== oE ? oE : "white", UE, OE);
          return EE.size
        }
        const CE = pE.iconImage(EE.icon);
        return CE && lE.push({
          image: CE,
          x: mE,
          y: uE,
          size: EE.size,
          opacity: UE
        }), EE.size
      }
      if ("bar" === EE.kind) return (0, cE.s)(OE, EE.bar, {
        x: mE,
        y: XE + (uE - EE.height) / 2,
        width: EE.width,
        height: EE.height
      }), EE.width;
      if ("rank" === EE.kind) {
        const lE = null !== UE && void 0 !== UE ? UE : QE(EE, OE, pE);
        return function(EE, mE, XE, uE, OE, pE, lE) {
          var UE, DE;
          const {
            rank: qE
          } = EE;
          if (qE.icon === CE.o) return void(0, LE.f)(pE, mE, XE, uE, OE, ((EE, mE, XE, uE, OE, lE) => {
            fE(pE, EE, mE, XE, uE, OE, lE)
          }));
          pE.fillStyle = qE.mainRGB, pE.fillRect(mE, XE, uE, OE);
          const IE = lE.rankIcon(qE.icon);
          if (!IE) return;
          const cE = AE / IE.height,
            ME = mE + (uE - IE.width * cE) / 2,
            eE = XE + (OE - AE) / 2;
          fE(pE, new Path2D(IE.path), ME, eE, cE, (null === (UE = qE.nameTag) || void 0 === UE ? void 0 : UE.iconRGB) || "white", (null === (DE = qE.nameTag) || void 0 === DE ? void 0 : DE.iconShadowRGB) || "black")
        }(EE, mE, XE, lE, uE, OE, pE), lE
      }
      if (0 === EE.text.length) return 0;
      const JE = PE(EE);
      OE.font = JE;
      const TE = null !== UE && void 0 !== UE ? UE : OE.measureText(EE.text).width;
      return (0, cE.F)(OE, null !== (DE = EE.opacity) && void 0 !== DE ? DE : 1, (() => {
        var pE;
        ! function(EE, mE, XE, uE, OE, pE) {
          const lE = eE.TEXT_SHADOW_WIDTH;
          pE.font = uE, pE.fillStyle = "black";
          for (const UE of [-1, 1])
            for (const uE of [-1, 1]) pE.fillText(EE, mE + lE * UE, XE + lE * uE);
          pE.fillStyle = OE, pE.fillText(EE, mE, XE)
        }(EE.text, mE, XE + uE - eE.VERTICAL_PADDING + 5, JE, null !== (pE = EE.colour) && void 0 !== pE ? pE : "white", OE)
      })), TE
    }

    function RE(EE, mE) {
      for (const {
          image: XE,
          x: uE,
          y: OE,
          size: pE,
          opacity: lE
        }
        of EE) mE.imageSmoothingEnabled = !1, (0, cE.F)(mE, lE, (() => {
        mE.drawImage(XE, uE, OE, pE, pE)
      }))
    }

    function BE(EE, mE, XE, uE, OE, pE, lE) {
      const UE = uE / Math.max(EE.width, EE.height);
      (0, cE.F)(lE, pE, (() => {
        fE(lE, new Path2D(EE.path), mE + (uE - EE.width * UE) / 2, XE + (uE - EE.height * UE) / 2, UE, OE, "black")
      }))
    }

    function fE(EE, mE, XE, uE, OE, pE, lE) {
      const UE = eE.TEXT_SHADOW_WIDTH;
      for (const DE of [-1, 1])
        for (const pE of [-1, 1]) KE(EE, mE, XE + UE * DE, uE + UE * pE, OE, lE);
      KE(EE, mE, XE, uE, OE, pE)
    }

    function KE(EE, mE, XE, uE, OE, pE) {
      EE.save(), EE.translate(XE, uE), EE.scale(OE, OE), EE.fillStyle = pE, EE.fill(mE), EE.restore()
    }

    function gE(EE, mE, XE) {
      const uE = "object" === typeof EE && null !== EE ? EE : {},
        OE = function(EE, mE, XE) {
          if (!Array.isArray(EE) || 0 === EE.length) return [];
          const uE = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const pE of HE(EE, eE.DEFAULT_FONT_SIZE, XE)) {
            if ("text" !== pE.kind) {
              uE[uE.length - 1].items.push({
                content: pE,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === pE.text.length) continue;
            const EE = uE[uE.length - 1].items.reduce(((EE, mE) => EE + ("text" === mE.content.kind ? DE(mE.content.text) : mE.chars)), 0);
            qE(pE.text, EE).forEach(((EE, mE) => {
              mE > 0 && uE.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), EE.length > 0 && uE[uE.length - 1].items.push({
                content: {
                  ...pE,
                  text: EE
                },
                chars: EE.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let OE = eE.VERTICAL_PADDING / 2;
          for (const pE of uE) {
            if (0 === pE.items.length) continue;
            const {
              width: EE,
              height: uE,
              sizes: lE
            } = SE(pE.items.map((EE => EE.content)), mE, XE);
            pE.items.forEach(((EE, mE) => {
              EE.size = lE[mE]
            })), pE.width = EE, pE.height = uE, pE.y = OE, OE += uE + eE.LINE_SPACING
          }
          return uE
        }(uE.content, mE, XE);
      let pE = 0,
        lE = eE.VERTICAL_PADDING,
        UE = 0;
      for (const DE of OE) {
        pE = Math.max(pE, DE.width + 2 * eE.HORIZONTAL_PADDING), lE += DE.height + eE.LINE_SPACING;
        for (const EE of DE.items) UE += EE.chars
      }
      const CE = "string" === typeof uE.backgroundColor ? uE.backgroundColor : "#22283b";
      return {
        width: pE,
        height: lE,
        chars: UE,
        draw: (EE, mE) => {
          const uE = [];
          if (EE.fillStyle = CE, EE.fillRect(0, 0, pE, lE), null === mE)
            for (const pE of OE) pE.items.length > 0 && iE(pE.items.map((EE => EE.content)), 0, pE.y, pE.height, EE, XE, uE);
          else {
            let pE = 0;
            for (const lE of OE)
              for (const OE of lE.items) {
                if (pE >= mE) break;
                sE("text" === OE.content.kind ? {
                  ...OE.content,
                  text: OE.content.text.substring(0, mE - pE)
                } : OE.content, OE.size.x, lE.y, lE.height, EE, XE, uE, OE.size.width), pE += OE.chars
              }
          }
          RE(uE, EE)
        }
      }
    }
    var WE = XE(7889),
      xE = XE(1595),
      NE = XE(2819);
    const FE = "#22283b",
      wE = "#1a1e2d",
      GE = 10,
      vE = 3,
      nE = 3;
    var VE = XE(2691),
      YE = XE(41171);
    const kE = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      rE = 64,
      ZE = 69;

    function dE(EE) {
      return "object" !== typeof EE || null === EE || Array.isArray(EE) ? void 0 : EE
    }
    const aE = new Set(WE.e);

    function tE(EE, mE) {
      return "string" === typeof EE ? JE(EE, mE) : mE
    }

    function Em(EE) {
      return tE(EE.width, vE)
    }

    function mm(EE, mE) {
      var XE;
      const uE = null !== (XE = EE.applyTo) && void 0 !== XE ? XE : "both";
      return "both" === uE || uE === mE
    }

    function Xm(EE) {
      const mE = Em(EE);
      return "glow" === EE.style ? mE * nE : Math.ceil(mE / 2) + 1
    }

    function um(EE, mE, XE) {
      var uE, OE;
      const pE = null !== (uE = dE(EE.info)) && void 0 !== uE ? uE : {},
        lE = "string" === typeof EE.name ? EE.name : "",
        UE = pE.subtitle;
      if (Array.isArray(pE.content) && 0 === pE.content.length && !(Array.isArray(UE) && UE.length > 0)) return null;
      const DE = "number" === typeof EE.hideNameSeed ? EE.hideNameSeed : null,
        qE = "" === lE || !0 === EE.mesh ? lE : (0, xE.e)(lE, !XE.canSeeRealPlayerNames, DE);
      if (!qE && !pE.content) return null;
      const IE = "string" === typeof EE.colour ? EE.colour : "default",
        LE = Object.hasOwn(CE.x, IE) ? CE.x[IE] : void 0,
        ME = pE.content ? HE(pE.content, eE.DEFAULT_FONT_SIZE, XE, LE) : [{
          kind: "text",
          text: qE,
          size: eE.DEFAULT_FONT_SIZE,
          colour: LE
        }],
        AE = [],
        PE = "boolean" === typeof EE.player ? EE.player : Array.isArray(EE.ranks),
        oE = PE ? (0, YE.l)(pE.backgroundColor) : null;
      oE && AE.push({
        kind: "rank",
        rank: oE
      });
      for (const CE of Array.isArray(EE.ranks) ? EE.ranks : []) {
        const EE = yE(CE);
        null !== EE && void 0 !== EE && EE.nameTag && EE.visible && AE.push({
          kind: "rank",
          rank: EE
        })
      }
      AE.push(...ME);
      const JE = PE && "" !== lE ? XE.socialBadge(lE) : null;
      null !== JE && AE.push({
        kind: "rank",
        rank: VE.i[JE]
      }), "number" === typeof EE.YD && AE.push({
        kind: "text",
        text: ` ${EE.YD}m`,
        size: eE.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const TE = UE ? HE(UE, eE.DEFAULT_SUBTITLE_FONT_SIZE, XE) : null,
        bE = dE(pE.healthbar),
        hE = dE(pE.border),
        jE = Array.isArray(EE.effects) ? EE.effects.filter((EE => "string" === typeof EE && aE.has(EE))) : [],
        zE = "number" === typeof EE.health ? Math.max(0, Math.min(1, EE.health)) : null,
        QE = SE(AE, mE, XE),
        sE = SE(null !== TE && void 0 !== TE ? TE : [], mE, XE),
        BE = {
          width: eE.EFFECT_ICON_SIZE * jE.length,
          height: jE.length > 0 ? eE.EFFECT_ICON_SIZE : 0
        },
        fE = hE && mm(hE, "nametag") ? Xm(hE) : 0,
        KE = tE(null === bE || void 0 === bE ? void 0 : bE.height, GE),
        gE = hE && mm(hE, "healthbar") ? Xm(hE) : 0,
        WE = "never" === (null !== (OE = null === bE || void 0 === bE ? void 0 : bE.display) && void 0 !== OE ? OE : "onDamage") ? 0 : KE + gE,
        vE = Math.max(BE.height, fE),
        um = Math.max(eE.VERTICAL_PADDING, WE, fE);
      let Om = Math.max(QE.width, sE.width, BE.width);
      if (hE) {
        const EE = Xm(hE) + eE.HORIZONTAL_PADDING / 2;
        Om = Math.max(Om, Math.max(QE.width, sE.width) + eE.HORIZONTAL_PADDING + 2 * EE)
      }
      const pm = QE.height + sE.height + vE + um,
        lm = QE.width + eE.HORIZONTAL_PADDING,
        Um = sE.width + eE.HORIZONTAL_PADDING,
        Dm = Math.max(lm, Um),
        qm = (Om - Dm) / 2,
        Cm = Math.max(BE.height, fE);
      return {
        width: Om,
        height: pm,
        draw: EE => {
          const mE = [],
            uE = {
              x: qm,
              y: Cm,
              width: Dm,
              height: QE.height
            };
          if ((0, cE.u)(EE, pE.backgroundColor, uE, FE), iE(AE, (Om - lm) / 2 + eE.HORIZONTAL_PADDING / 2, Cm, QE.height, EE, XE, mE), TE) {
            const uE = Cm + QE.height,
              OE = {
                x: qm,
                y: uE,
                width: Dm,
                height: sE.height
              };
            (0, cE.u)(EE, pE.subtitleBackgroundColor, OE, wE), iE(TE, (Om - Um) / 2 + eE.HORIZONTAL_PADDING / 2, uE, sE.height, EE, XE, mE)
          }
          let OE = null;
          if (null !== zE) {
            const mE = pm - KE - gE;
            null !== bE && void 0 !== bE && bE.backgroundColour && (EE.fillStyle = bE.backgroundColour, EE.fillRect(qm, mE, Dm, KE)), EE.fillStyle = function(EE, mE) {
              const XE = null === EE || void 0 === EE ? void 0 : EE.foregroundColour;
              if ("string" === typeof XE) return XE;
              const uE = [...Array.isArray(XE) && XE.length > 0 ? XE : kE].sort(((EE, mE) => EE.healthFraction - mE.healthFraction)),
                OE = uE.find((EE => mE <= EE.healthFraction));
              return (null !== OE && void 0 !== OE ? OE : uE[uE.length - 1]).colour
            }(bE, zE), EE.fillRect(qm, mE, Math.round(Dm * zE), KE), OE = {
              x: qm,
              y: mE,
              width: Dm,
              height: KE
            }
          }
          if (hE) {
            const mE = [];
            mm(hE, "nametag") && mE.push({
              x: qm,
              y: Cm,
              width: Dm,
              height: QE.height + (TE ? sE.height : 0)
            }), OE && mm(hE, "healthbar") && mE.push(OE), mE.length > 0 && function(EE, mE, XE) {
              const uE = Em(mE),
                OE = uE / 2,
                pE = EE => EE.width > 0 && EE.height > 0,
                lE = XE.map((EE => ({
                  x: EE.x + OE,
                  y: EE.y + OE,
                  width: EE.width - uE,
                  height: EE.height - uE
                }))).filter(pE);
              if (0 === lE.length) return;
              const UE = mE => {
                const XE = mE.filter(pE);
                if (0 !== XE.length) {
                  EE.beginPath();
                  for (const mE of XE) EE.rect(mE.x, mE.y, mE.width, mE.height);
                  EE.stroke()
                }
              };
              if (EE.save(), (0, cE.B)(EE, "strokeStyle", (0, cE.m)(EE, mE.colour, (0, cE.f)(lE), "black"), "black"), EE.lineWidth = uE, EE.lineJoin = "round", "glow" === mE.style) {
                var DE;
                (0, cE.B)(EE, "shadowColor", null !== (DE = (0, NE.d)(mE.colour)) && void 0 !== DE ? DE : "black", "black"), EE.shadowBlur = uE * nE, UE(lE), UE(lE)
              } else if ("double" === mE.style) {
                UE(lE);
                const EE = uE + 2;
                UE(lE.map((mE => ({
                  x: mE.x + EE,
                  y: mE.y + EE,
                  width: mE.width - 2 * EE,
                  height: mE.height - 2 * EE
                }))))
              } else UE(lE);
              EE.restore()
            }(EE, hE, mE)
          }
          RE(mE, EE);
          for (let pE = 0; pE < jE.length; pE++) {
            const mE = XE.effectImage(jE[pE]);
            mE && (EE.imageSmoothingEnabled = !1, EE.drawImage(mE, 5 + ZE * pE, 5, rE, rE))
          }
        }
      }
    }
    var Om = XE(441);

    function pm(EE) {
      const mE = /(\d*\.?\d+)px/.exec(EE);
      return mE ? Number(mE[1]) : null
    }

    function lm(EE) {
      return EE.split(/[\s,]+/).pop()
    }
    let Um = !1;
    const Dm = {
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
        drawText: function(EE, mE, uE, OE, pE, lE) {
          if (pE <= 0 || lE <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: UE,
            fontVariant: DE,
            fontWeight: qE,
            fontSize: CE,
            font: IE
          } = this, cE = [UE, DE, qE, `${CE}px`, IE].filter(Boolean).join(" "), LE = [
            [qE, `${CE}px`, lm(IE)].filter(Boolean).join(" "), `${CE}px sans-serif`
          ], ME = EE.font, eE = function(EE, mE, XE) {
            for (const uE of mE) {
              EE.font = uE;
              const mE = pm(EE.font),
                OE = lm(uE);
              if (null !== mE && Math.abs(mE - XE) <= .5 && EE.font.toLowerCase().includes(OE.toLowerCase())) return uE
            }
            return null
          }(EE, [cE, ...LE], CE);
          eE !== cE && function(EE, mE, uE) {
            Um || (Um = !0, Promise.resolve().then((() => XE(1663))).then((XE => {
              let {
                Qy: OE
              } = XE;
              OE(new Error("A canvas didn't take canvasTxt's font"), {
                font: EE,
                II: mE,
                drawnWith: null !== uE && void 0 !== uE ? uE : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(cE, ME, eE);
          const AE = pm(EE.font);
          if (null === eE && null !== AE && AE > 0) {
            const XE = CE / AE;
            EE.save();
            try {
              return EE.scale(XE, XE), {
                height: this.drawLines(EE, mE, uE / XE, OE / XE, pE / XE, lE / XE, AE).height * XE
              }
            } finally {
              EE.restore()
            }
          }
          return this.drawLines(EE, mE, uE, OE, pE, lE, CE)
        },
        drawLines: function(EE, mE, XE, uE, OE, pE, lE) {
          const UE = XE + OE,
            DE = uE + pE;
          let qE, CE = uE + pE / 2 + lE / 2;
          "right" === this.align ? (qE = UE, EE.textAlign = "right") : "left" === this.align ? (qE = XE, EE.textAlign = "left") : (qE = XE + OE / 2, EE.textAlign = "center");
          for (const oE of mE) {
            EE.measureText(oE).width >= OE && (mE = mE.replace(oE, ""))
          }
          mE = (0, Om.G)(mE);
          const IE = [],
            cE = mE.split("\n"),
            LE = this.justify ? EE.measureText("\u200a").width : 0;
          cE.forEach((mE => {
            let XE = EE.measureText(mE).width;
            if (XE <= OE) IE.push(mE);
            else {
              let uE = mE;
              const pE = OE;
              let lE, UE, DE;
              for (XE = EE.measureText(uE).width; XE > pE;) {
                for (lE = 0, UE = 0, DE = ""; UE < pE;) lE++, DE = uE.substr(0, lE), UE = EE.measureText(DE).width;
                lE--, DE = DE.substr(0, lE);
                const mE = lE;
                if (" " !== uE.substr(lE, 1)) {
                  for (;
                    " " !== uE.substr(lE, 1) && 0 !== lE;) lE--;
                  0 === lE && (lE = mE), DE = uE.substr(0, lE)
                }
                DE = this.justify ? this.justifyLine(EE, DE, LE, "\u200a", OE) : DE, uE = uE.substr(lE), XE = EE.measureText(uE).width, IE.push(DE)
              }
              XE > 0 && IE.push(uE)
            }
          }));
          const ME = this.lineHeight ? this.lineHeight : this.getTextHeight(EE, mE),
            eE = ME * (IE.length - 1),
            AE = eE / 2;
          let PE = uE;
          "top" === this.vAlign ? CE = uE + lE : "bottom" === this.vAlign ? (CE = DE - eE, PE = DE) : (PE = uE + pE / 2, CE -= AE), IE.forEach((mE => {
            mE = mE.trim(), EE.fillText(mE, qE, CE), CE += ME
          })), this.debug && (EE.lineWidth = 3, EE.strokeStyle = "#00909e", EE.strokeRect(XE, uE, OE, pE), EE.lineWidth = 2, EE.strokeStyle = "#f6d743", EE.beginPath(), EE.moveTo(qE, uE), EE.lineTo(qE, DE), EE.stroke(), EE.strokeStyle = "#ff6363", EE.beginPath(), EE.moveTo(XE, PE), EE.lineTo(UE, PE), EE.stroke());
          return {
            height: eE + ME
          }
        },
        getTextHeight: function(EE, mE) {
          const XE = EE.textBaseline;
          EE.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: uE
          } = EE.measureText(mE);
          return EE.textBaseline = XE, uE
        },
        justifyLine: function(EE, mE, XE, uE, OE) {
          const pE = mE.trim(),
            lE = EE.measureText(pE).width,
            UE = pE.split(/\s+/).length - 1,
            DE = Math.floor((OE - lE) / XE);
          if (UE <= 0 || DE <= 0) return pE;
          const qE = Math.floor(DE / UE);
          let CE = DE - UE * qE,
            IE = [];
          for (let cE = 0; cE < qE; cE++) IE.push(uE);
          IE = IE.join("");
          return pE.replace(/\s+/g, (EE => {
            const mE = CE > 0 ? IE + uE : IE;
            return CE--, EE + mE
          }))
        }
      },
      qm = 256,
      Cm = 1024,
      Im = {
        width: 1,
        height: 7 / 8
      };
    var cm = XE(7718);
    const Lm = {
      leaderboard: ""
    };
    var Mm = XE(41221),
      em = XE(41148);
    const Am = 2048,
      Pm = 256,
      om = 10,
      Jm = 4,
      Tm = 65536,
      ym = new TextDecoder;
    let bm = Mm.x,
      Hm = -1;
    const hm = new Map,
      jm = new Map;
    let zm = 0;
    const Qm = new TextEncoder;

    function Sm(EE, mE) {
      const XE = Qm.encode(JSON.stringify(mE)),
        uE = new Uint8Array(XE.length + 1);
      return uE[0] = EE, uE.set(XE, 1), uE
    }
    const im = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        YD: null,
        hideNameSeed: null
      },
      sm = [Sm(em.e.Nametag, im), Sm(em.e.Nametag, {
        ...im,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Sm(em.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...uE.b.map(((EE, mE) => Sm(em.e.Board, {
        shared: {
          text: "Ag",
          textSize: mE
        },
        w: 0,
        h: 0
      })))];

    function Rm(EE) {
      Mm.n.load().then((() => {
        if (EE()) return;
        const mE = "undefined" === typeof document ? (0, lE.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var XE;
        mE && (XE = mE.canvas, sm.map((EE => Fm(EE, XE))))
      }))
    }
    let Bm = Mm.F;

    function fm() {
      hm.clear(), jm.clear()
    }

    function Km(EE, mE) {
      const XE = EE.get(mE);
      return void 0 !== XE && (EE.delete(mE), EE.set(mE, XE)), XE
    }

    function gm(EE, mE, XE) {
      EE.set(mE, XE), EE.size > Pm && EE.delete(EE.keys().next().value)
    }

    function Wm(EE, mE, XE) {
      if (EE === em.e.Nametag) {
        let EE = Km(hm, mE);
        return void 0 === EE && (EE = um(JSON.parse(mE), XE, bm), gm(hm, mE, EE)), EE
      }
      if (EE === em.e.MultilineText) {
        var OE;
        const EE = JSON.parse(mE),
          uE = JSON.stringify(null !== (OE = EE.box) && void 0 !== OE ? OE : null),
          pE = "number" === typeof EE.shown ? EE.shown : null;
        let lE = Km(jm, uE);
        void 0 === lE && (lE = gE(EE.box, XE, bm), gm(jm, uE, lE));
        const UE = null === pE ? null : Math.min(Math.max(0, Math.floor(pE)), lE.chars),
          DE = lE;
        return {
          width: DE.width,
          height: DE.height,
          draw: EE => {
            DE.draw(EE, UE)
          }
        }
      }
      if (EE === em.e.Board) return function(EE, mE) {
        var XE;
        if (!mE.canSeePlayerWrittenText) return null;
        const {
          shared: OE,
          w: pE = 0,
          h: lE = 0
        } = EE, UE = !pE;
        let DE;
        if (UE) {
          var qE, CE;
          DE = null !== (qE = null === OE || void 0 === OE || null === (CE = OE.text) || void 0 === CE ? void 0 : CE.toString()) && void 0 !== qE ? qE : ""
        } else {
          if ("string" !== typeof(null === OE || void 0 === OE ? void 0 : OE.text)) return null;
          DE = OE.text
        }
        if ("" === DE.trim()) return null;
        const IE = null !== (XE = null === OE || void 0 === OE ? void 0 : OE.textSize) && void 0 !== XE ? XE : 0,
          cE = uE.b[IE].ingameFontSize;
        let LE = Im,
          ME = qm;
        UE || (DE = (0, uE.m)(DE, IE, pE, lE), LE = (0, uE.v)(pE, lE), ME = Math.min(qm, Cm / Math.max(LE.width, LE.height)));
        const eE = Math.round(ME * LE.width),
          AE = Math.round(ME * LE.height),
          PE = ME / qm;
        return {
          width: eE,
          height: AE,
          draw: EE => {
            Dm.fontSize = cE * PE, Dm.fontWeight = "bold", Dm.font = "'Jetbrains Mono', monospace", Dm.drawText(EE, DE, 0, (-10 - 7 * IE) * PE, eE, AE)
          }
        }
      }(JSON.parse(mE), bm);
      if (EE === em.e.Leaderboard) return function(EE, mE, XE) {
        var uE;
        const OE = (0, cm.j)(EE.opts, Lm),
          pE = (0, cm.f)(OE, XE),
          lE = {
            top: (0, cm.g)(OE, (0, cm.n)(EE.top)),
            around: null !== (uE = EE.around) && void 0 !== uE ? uE : null,
            showPlayerText: mE.canSeePlayerWrittenText,
            localPlayerDbId: mE.localPlayerDbId
          };
        return {
          width: pE.pixelWidth,
          height: pE.pixelHeight,
          draw: EE => {
            const {
              a: mE,
              d: XE
            } = EE.getTransform();
            (0, cm.b)(EE, Math.round(pE.pixelWidth * mE), Math.round(pE.pixelHeight * XE), pE, OE, lE)
          }
        }
      }(JSON.parse(mE), bm, Am);
      throw new Error(`unknown text plane kind ${EE}`)
    }

    function xm(EE, mE) {
      zm < om && (zm++, console.warn(`[bloxd-wasm-client] ${EE}`, mE))
    }
    const Nm = 2 ** Math.floor(Math.log2(Am));

    function Fm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (EE.length < 2) return [0, 0];
        const DE = (0, lE.d)(mE);
        if (!DE) return [0, 0];
        const qE = Bm();
        qE !== Hm && (Hm = qE, fm());
        const [CE] = EE, IE = ym.decode(EE.subarray(1));
        CE !== em.e.Board && CE !== em.e.Leaderboard || (bm.boardDrawn(IE, CE === em.e.Leaderboard), bm.canSeePlayerWrittenText && bm.glyphsShown(IE));
        const cE = CE === em.e.Leaderboard && (0, pE.k)("boards") ? performance.now() : null;
        let LE;
        DE.save();
        try {
          LE = Wm(CE, IE, DE)
        } finally {
          DE.restore()
        }
        if (null === LE || !(LE.width > 0 && LE.height > 0)) return [0, 0];
        const ME = Math.min(1, Am / LE.width, Am / LE.height),
          eE = EE => uE ? function(EE) {
            const mE = 2 ** Math.ceil(Math.log2(EE));
            return Math.min(Nm, mE - EE > EE - mE / 2 ? mE / 2 : mE)
          }(EE) : Math.min(Am, Math.ceil(EE * ME)),
          [AE, PE] = [eE(LE.width), eE(LE.height)];
        ! function(EE, mE, XE, uE, OE) {
          const pE = Math.max(EE.width, XE),
            lE = Math.max(EE.height, uE),
            UE = OE || pE * lE > Math.max(Jm * XE * uE, Tm),
            [DE, qE] = UE ? [XE, uE] : [pE, lE];
          DE === EE.width && qE === EE.height ? mE.clearRect(0, 0, DE, qE) : (EE.width = DE, EE.height = qE)
        }(mE, DE, AE, PE, XE), DE.save();
        try {
          const [EE, mE] = uE ? [AE / LE.width, PE / LE.height] : [ME, ME];
          1 === EE && 1 === mE || DE.scale(EE, mE), LE.draw(DE)
        } finally {
          DE.restore()
        }
        if (null !== cE) try {
          (0, OE.l)(IE, AE, PE, performance.now() - cE)
        } catch (UE) {
          xm("could not count a leaderboard raster", UE)
        }
        return [AE, PE]
      } catch (UE) {
        xm("could not raster a text plane", UE);
        try {
          mE.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9696: (EE, mE, XE) => {
    function uE(EE) {
      let mE = pE[EE];
      const XE = EE.split(" ");
      if (XE.splice(XE.length - 2, 2), XE.length > 0) {
        const EE = XE.join(" "),
          uE = OE[EE];
        uE && (mE = uE)
      }
      return mE
    }
    XE.d(mE, {
      d: () => pE,
      f: () => uE
    });
    const OE = {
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
      pE = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41218: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => JE,
      E: () => PE,
      I: () => oE,
      K: () => yE,
      b: () => OE,
      c: () => ME,
      f: () => lE,
      h: () => eE,
      j: () => TE,
      m: () => cE,
      p: () => bE,
      s: () => pE,
      v: () => CE,
      z: () => IE
    });
    var uE = XE(2595);
    const OE = [{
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

    function pE(EE) {
      return (0, uE.o)(EE.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function lE(EE, mE) {
      const {
        numLines: XE,
        charsPerLine: uE
      } = OE[mE];
      return HE(EE, XE, uE, !1)
    }
    const UE = 7 / 8,
      DE = .25,
      qE = 8;

    function CE(EE, mE) {
      return {
        width: Math.min(EE, qE) - 2 * DE,
        height: Math.min(mE, qE) - 2 * DE
      }
    }

    function IE(EE, mE, XE) {
      const uE = CE(EE, mE),
        {
          numLines: pE,
          charsPerLine: lE
        } = OE[XE];
      return {
        numLines: Math.max(1, Math.floor(pE / UE * uE.height)),
        charsPerLine: Math.max(1, Math.floor(lE * uE.width))
      }
    }

    function cE(EE, mE, XE, uE) {
      const {
        numLines: OE,
        charsPerLine: pE
      } = IE(XE, uE, mE);
      return HE(EE, OE, pE, !1)
    }
    const LE = Math.max(...OE.map(((EE, mE) => {
        const {
          numLines: XE,
          charsPerLine: uE
        } = IE(qE, qE, mE);
        return XE * (3 * uE + 1)
      }))),
      ME = (Math.max(17e3, LE + 1e3), 32e3);

    function eE(EE) {
      return EE.slice(0, ME)
    }
    const AE = 512e3,
      PE = 64,
      oE = AE;

    function JE(EE) {
      const mE = Math.max(0, oE - EE);
      return Math.min(AE, mE)
    }

    function TE(EE, mE) {
      return EE.slice(0, JE(mE))
    }
    const yE = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      PD: {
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

    function bE(EE, mE) {
      const {
        numLines: XE,
        charsPerLine: uE
      } = yE[mE];
      return HE(EE, XE, uE, !1)
    }

    function HE(EE, mE, XE, uE, OE) {
      (OE || uE) && (EE = EE.slice(0, null !== OE && void 0 !== OE ? OE : mE * XE));
      const pE = EE.split("\n");
      if (pE.length > mE && pE.splice(mE, pE.length - mE), !uE)
        for (let lE = 0; lE < pE.length; lE++) {
          const EE = pE[lE];
          EE.length > XE && (pE[lE] = EE.substring(0, XE), pE.length < mE && pE.splice(lE + 1, 0, EE.substring(XE)))
        }
      return pE.join("\n")
    }
  },
  41164: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      i: () => eE,
      l: () => ME,
      p: () => IE
    });
    var uE = XE(38971);
    const OE = !1,
      pE = 12e3,
      lE = 101,
      UE = uE.b,
      DE = (() => {
        const EE = (pE / 1e3) ** (1 / (lE - 2)),
          mE = 1e3 / UE,
          XE = [0, 0];
        for (let uE = 2; uE <= lE; uE++) XE.push(XE[uE - 1] + Math.round(mE * EE ** (uE - 2)) * UE);
        return XE
      })();

    function qE(EE) {
      return EE < lE ? DE[EE + 1] - DE[EE] : pE
    }

    function CE(EE) {
      return EE <= lE ? DE[Math.max(EE, 1)] : DE[lE] + (EE - lE) * pE
    }

    function IE(EE) {
      let mE;
      if (EE >= DE[lE]) mE = lE + Math.floor((EE - DE[lE]) / pE);
      else
        for (mE = 1; DE[mE + 1] <= EE;) mE++;
      return {
        level: mE,
        xpIntoLevel: EE - CE(mE),
        xpForNextLevel: qE(mE)
      }
    }
    const cE = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LE = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ME(EE) {
      return LE[function(EE) {
        var mE;
        return (null !== (mE = cE.findLast((mE => {
          let [, XE] = mE;
          return EE >= XE
        }))) && void 0 !== mE ? mE : cE[0])[0]
      }(EE)]
    }
    const eE = "trophy"
  },
  9691: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  },
  7889: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41234: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41240: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
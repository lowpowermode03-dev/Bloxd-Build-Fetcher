export const id = 114;
export const ids = [114, 299];
export const modules = {
  42670: (UU, pU, aU) => {
    function EU(UU) {
      return "CubeBlock" === UU || "SlabBlock" === UU || "StairsBlock" === UU
    }

    function cU(UU) {
      return EU(UU) || "TwoDBlock" === UU
    }
    aU.d(pU, {
      c: () => EU,
      e: () => cU
    })
  },
  8565: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      e: () => sU,
      h: () => nU,
      k: () => dU,
      n: () => MU,
      q: () => KU
    });
    var EU = aU(1846),
      cU = aU(8573);
    const XU = "skyblock_hub";

    function dU() {
      var UU;
      const pU = (0, EU.b)();
      return pU.gameNameWithVariation !== XU || null === pU.websocketUrl ? null : `${pU.websocketUrl} ${null!==(UU=pU.lobbyName)&&void 0!==UU?UU:""}`
    }
    const HU = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      sU = "other",
      hU = new Map;
    let DU = null,
      vU = new Map;

    function AU(UU) {
      var pU;
      const aU = null === (pU = (0, cU.l)(UU, null)) || void 0 === pU ? void 0 : pU.leaderboard;
      return "string" === typeof aU ? aU : ""
    }

    function nU() {
      hU.clear(), DU = null
    }

    function MU(UU, pU, aU, EU) {
      var XU, nU;
      const MU = dU();
      if (null === MU) return;
      MU !== DU && (hU.clear(), DU = MU);
      const KU = (0, cU.l)(UU, {}),
        VU = "string" === typeof KU.opts ? KU.opts : null,
        bU = "string" === typeof KU.top ? KU.top : null,
        CU = JSON.stringify(null !== (XU = KU.around) && void 0 !== XU ? XU : null),
        rU = AU(VU),
        TU = null !== (nU = HU.get(rU)) && void 0 !== nU ? nU : sU;
      let fU = vU.get(TU);
      void 0 === fU && (fU = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, vU.set(TU, fU)), fU.rasters++, fU.pixels += pU * aU, fU.ms += EU;
      const WU = hU.get(rU);
      void 0 === WU ? fU.first++ : WU.text === UU ? fU.same++ : WU.top !== bU ? fU.top++ : WU.around !== CU ? fU.around++ : fU.opts++, hU.set(rU, {
        text: UU,
        top: bU,
        around: CU
      })
    }

    function KU() {
      const UU = vU;
      return vU = new Map, UU
    }
  },
  42673: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => sU
    });
    var EU = aU(7096),
      cU = aU(7104);
    let XU = null,
      dU = null;

    function HU(UU) {
      const pU = UU.startsWith(cU.o),
        aU = UU.startsWith(cU.q),
        [EU, XU = EU, dU = EU] = (pU ? UU.slice(cU.o.length) : aU ? UU.slice(cU.q.length) : UU).split(cU.l);
      return {
        top: EU,
        left: XU,
        right: dU,
        half: pU,
        pane: aU
      }
    }

    function sU() {
      return dU ??= aU.e(0).then((() => aU(45597))).then((UU => {
        let {
          BLOCK_FACE_RUNS: pU,
          BLOCK_FACES: aU,
          MAX_FACE_ITEM_ID: EU
        } = UU;
        XU = {
          codes: (0, cU.H)(pU, EU + 1),
          pool: aU.split(cU.y).map(HU)
        }
      }), (UU => {
        throw dU = null, UU
      })), dU
    }

    function hU(UU) {
      const pU = null === XU ? void 0 : (0, EU.e)(UU),
        aU = void 0 === pU ? 0 : XU.codes[pU];
      return 0 === aU ? void 0 : XU.pool[aU - 1]
    }
  },
  42707: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => HU
    });
    var EU = aU(7104);
    let cU = null,
      XU = null;

    function dU(UU, pU, aU) {
      const cU = new Set,
        XU = (0, EU.D)(pU);
      let dU = 0;
      for (const [EU, HU] of UU.entries()) EU === XU[dU] ? dU++ : cU.add(HU);
      if ("" !== aU)
        for (const HU of aU.split(EU.y)) cU.add(HU);
      return cU
    }

    function HU() {
      return XU ??= aU.e(312).then((() => aU(42538))).then((UU => {
        let {
          ITEM_SPRITES: pU,
          ITEM_SPRITES_WITHOUT_FILE: aU,
          ITEM_FILES_WITHOUT_SPRITE: XU
        } = UU;
        cU = dU(pU.split(EU.y), aU, XU)
      }), (UU => {
        throw XU = null, UU
      })), XU
    }

    function sU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = cU) || void 0 === aU ? void 0 : aU.has(UU)) && void 0 !== pU && pU
    }
  },
  8573: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      g: () => MU,
      h: () => AU,
      l: () => DU,
      m: () => vU
    });
    var EU = aU(4816),
      cU = aU(153);
    const XU = 1024,
      dU = 1536,
      HU = 2 * EU.j + 1,
      sU = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      hU = 1.5;

    function DU(UU, pU, aU) {
      if ("string" !== typeof UU) return pU;
      try {
        const aU = JSON.parse(UU);
        return aU && "object" === typeof aU ? aU : pU
      } catch (EU) {
        return void 0 !== aU && console.error(`Couldn't parse ${aU}`, EU), pU
      }
    }

    function vU(UU) {
      return DU(UU, null, "a leaderboard's rows")
    }

    function AU(UU, pU) {
      var aU, EU;
      return null !== pU && void 0 !== pU ? pU : {
        status: null !== (aU = UU.status) && void 0 !== aU ? aU : "loading",
        entries: null !== (EU = UU.entries) && void 0 !== EU ? EU : []
      }
    }

    function nU(UU, pU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? UU : pU
    }

    function MU(UU, pU) {
      const aU = nU(UU.size, 1);
      let EU = nU(UU.width, nU(2.5 * aU, 2.5)),
        cU = nU(UU.height, nU(3.75 * aU, 3.75));
      Number.isFinite(XU * cU / EU) && Number.isFinite(dU * EU / cU) || (EU = 2.5, cU = 3.75);
      const HU = cU / EU,
        sU = Math.max(1, Math.min(XU, pU / HU));
      return {
        width: EU,
        height: cU,
        layoutWidth: Math.max(XU, dU / HU),
        layoutHeight: Math.max(dU, XU * HU),
        pixelWidth: Math.round(sU),
        pixelHeight: Math.round(Math.max(1, Math.min(pU, sU * HU)))
      }
    }

    function KU(UU, pU, aU, EU, dU, HU) {
      UU.setTransform(1, 0, 0, 1, 0, 0), UU.fillStyle = cU.y.defaultNameTagBackground, UU.fillRect(0, 0, pU, aU), UU.scale(pU / EU.layoutWidth, aU / EU.layoutHeight), UU.translate((EU.layoutWidth - XU) / 2, 0), rU(UU, dU, HU, EU.layoutHeight)
    }

    function VU(UU, pU) {
      return Array.isArray(UU) ? UU.slice(0, pU).filter((UU => UU && Number.isFinite(UU.rank) && Number.isFinite(UU.value))) : []
    }

    function bU(UU) {
      const pU = UU;
      return pU && Number.isFinite(pU.rank) && Number.isFinite(pU.tied) && Number.isFinite(pU.total) ? pU : null
    }

    function CU(UU, pU) {
      const aU = [];
      let EU = !1;
      return UU.forEach(((cU, XU) => {
        if (null !== pU && cU.value === pU.value) return void aU.push(pU.rank);
        const dU = XU > 0 && cU.value === UU[XU - 1].value;
        dU || (EU = 0 === XU && 1 !== cU.rank), aU.push(dU && !EU ? aU[XU - 1] : cU.rank)
      })), aU
    }

    function rU(UU, pU, aU, XU) {
      var dU, DU, vU, AU;
      const {
        top: nU,
        around: MU,
        showPlayerText: KU,
        localPlayerDbId: rU
      } = aU, {
        whiteUiText: TU,
        grayUiText: fU,
        yellowUiText: WU
      } = cU.y;
      UU.textBaseline = "middle";
      const qU = function(pU, aU, EU, cU, XU, dU) {
          let HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
          UU.font = `bold ${cU}px 'Jetbrains Mono', monospace`, UU.fillStyle = XU, UU.textAlign = HU;
          let sU = pU.replace(/[\r\n\t]/g, " ");
          if (UU.measureText(sU).width > dU) {
            for (; sU.length > 0 && UU.measureText(`${sU}\u2026`).width > dU;) sU = sU.slice(0, -1);
            sU += "\u2026"
          }
          UU.fillText(sU, aU, EU)
        },
        lU = pU => {
          UU.fillStyle = TU, UU.globalAlpha = .15, UU.fillRect(24, pU, 976, 2), UU.globalAlpha = 1
        },
        RU = null === rU ? null : (0, cU.qc)(rU),
        FU = UU => null !== RU && UU.playerHash === RU,
        PU = VU(nU.entries, EU.k),
        IU = "ready" === nU.status && PU.length > 0,
        ZU = null === MU ? [] : VU(MU.entries, HU),
        xU = PU.some(FU),
        zU = null === MU ? null : bU(MU.standing),
        BU = ZU.find(FU),
        uU = PU.find(FU),
        YU = null === zU || void 0 === BU ? null : {
          value: BU.value,
          rank: zU.rank
        },
        NU = CU(PU, void 0 === uU || uU.value === (null === YU || void 0 === YU ? void 0 : YU.value) ? YU : null),
        LU = CU(ZU, YU),
        GU = (UU, pU) => {
          const aU = UU.findIndex(FU);
          return aU >= 0 ? pU[aU] : null
        },
        SU = null !== (dU = null !== (DU = null === zU || void 0 === zU ? void 0 : zU.rank) && void 0 !== DU ? DU : GU(ZU, LU)) && void 0 !== dU ? dU : GU(PU, NU);
      UU.font = "bold 34px 'Jetbrains Mono', monospace";
      const iU = [...IU ? NU : [], ...xU ? [] : LU],
        jU = Math.min(280, Math.max(0, ...iU.map((pU => UU.measureText(sU.format(pU)).width)))),
        eU = jU <= 80,
        QU = eU ? 80 : 32 + jU,
        tU = eU ? 148 : QU + 28,
        JU = 660 - tU;
      qU(`TOP ${EU.k}  /  ALL TIME`, 24, 52, 28, fU, 976), qU(KU ? String(null !== (vU = pU.title) && void 0 !== vU ? vU : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, TU, 976), qU("RANK", 32, 174, 28, fU, tU - 40), qU("PLAYER", tU, 174, 28, fU, JU), qU(KU ? String(null !== (AU = pU.scoreLabel) && void 0 !== AU ? AU : "Score").slice(0, 24) : "Score", 992, 174, 28, fU, 304, "right"), lU(202);
      const yU = (XU - 232) / (EU.k + hU + HU),
        kU = 208 + EU.k * yU,
        oU = kU + hU * yU,
        gU = (pU, aU, EU, cU) => {
          const XU = FU(pU);
          UU.fillStyle = XU ? WU : TU, UU.globalAlpha = XU ? .15 : cU ? .035 : 0, UU.fillRect(24, EU - yU / 2 + 1, 976, yU - 2), UU.globalAlpha = 1;
          const dU = XU ? WU : TU;
          qU(sU.format(aU), QU, EU, 34, dU, eU ? 80 : jU, eU ? "center" : "right"), qU(KU ? String(pU.name).slice(0, 64) : "Player", tU, EU, 34, dU, JU);
          const HU = sU.format(pU.value);
          qU(UU.measureText(HU).width > 304 ? pU.value.toExponential(6) : HU, 992, EU, 34, dU, 304, "right")
        };
      if (IU)
        for (const [EU, cU] of PU.entries()) gU(cU, NU[EU], 208 + (EU + .5) * yU, EU % 2 === 0);
      else {
        const UU = "error" === nU.status,
          pU = UU ? "Couldn't load leaderboard" : "ready" === nU.status ? "No scores yet" : "Loading leaderboard\u2026",
          aU = UU ? "Trying again shortly" : "ready" === nU.status ? "Be the first on the board!" : "Fetching the top players",
          EU = (208 + kU) / 2;
        qU(pU, 512, EU - 28, 40, UU ? cU.y.redUiText : TU, 960, "center"), qU(aU, 512, EU + 27, 30, fU, 960, "center")
      }
      const mU = kU + hU * yU / 2;
      if (null === SU) lU(mU);
      else {
        const pU = null === zU ? 0 : zU.tied - 1,
          aU = `YOUR RANK #${sU.format(SU)}${null===zU?"":` of ${sU.format(zU.total)}`}`;
        UU.font = "bold 36px 'Jetbrains Mono', monospace";
        const EU = Math.max(20, Math.min(36, Math.floor(34560 / UU.measureText(aU).width)));
        qU(aU, 512, mU - (pU > 0 ? 15 : 0), EU, WU, 960, "center"), pU > 0 && qU(`Tied with ${sU.format(pU)} other${1===pU?"":"s"}`, 512, mU + 24, 24, fU, 960, "center")
      }
      if (null === MU) return;
      const wU = oU + HU * yU / 2;
      if (xU) qU(`You're in the top ${EU.k}!`, 512, wU, 40, WU, 960, "center");
      else if (0 === ZU.length) qU("You're not on this board yet", 512, wU, 34, fU, 960, "center");
      else
        for (const [EU, cU] of ZU.entries()) gU(cU, LU[EU], oU + (EU + .5) * yU, EU % 2 === 0)
    }
  },
  42612: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU,
      d: () => PU,
      f: () => IU,
      i: () => ZU
    });
    var EU = aU(42620),
      cU = aU(11620),
      XU = aU(11708),
      dU = aU(42627),
      HU = aU(42630),
      sU = aU(42637),
      hU = aU(12067),
      DU = aU(12204),
      vU = aU(42643),
      AU = aU(12446),
      nU = aU(11465),
      MU = aU(12744),
      KU = aU(42645),
      VU = aU(42648),
      bU = aU(12764),
      CU = aU(42652),
      rU = aU(42656),
      TU = aU(153);
    const fU = {
        redTeam: XU.d,
        blueTeam: VU.f,
        greenTeam: rU.f,
        yellowTeam: bU.i,
        cyanTeam: sU.h,
        whiteTeam: nU.faPlus,
        pinkTeam: DU.c,
        grayTeam: vU.e,
        blackTeam: KU.g,
        orangeTeam: CU.f,
        lilacTeam: dU.f,
        purpleTeam: AU.e,
        magentaTeam: HU.f,
        brownTeam: EU.h,
        limeTeam: cU.faBolt,
        lightGrayTeam: hU.f,
        lightBlueTeam: MU.g
      },
      WU = Object.fromEntries(Object.values(fU).map((UU => [qU(UU), UU])));

    function qU(UU) {
      return `team-${UU.iconName}`
    }
    const lU = new Map;
    for (const [xU, zU] of Object.entries(fU)) {
      const UU = qU(zU),
        pU = TU.y[xU];
      pU && lU.set(pU.toLowerCase(), {
        icon: UU,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let RU = !1;
    const FU = new Set;

    function PU(UU) {
      if (UU !== RU) {
        RU = UU;
        for (const UU of FU) UU()
      }
    }

    function IU(UU) {
      var pU;
      return "string" === typeof UU && RU && null !== (pU = lU.get(UU.toLowerCase())) && void 0 !== pU ? pU : null
    }

    function ZU(UU) {
      return FU.add(UU), () => {
        FU.delete(UU)
      }
    }
  },
  42599: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => hU,
      h: () => AU,
      i: () => vU,
      l: () => nU
    });
    var EU = aU(12865),
      cU = aU(10591),
      XU = aU(42606),
      dU = aU(1942);

    function HU(UU) {
      const [pU, aU, , , EU] = UU.icon;
      return {
        width: pU,
        height: aU,
        path: "string" === typeof EU ? EU : EU.join(" ")
      }
    }
    const sU = new Map([
      ["trophy", HU(EU.f)]
    ]);

    function hU(UU) {
      var pU;
      return null !== (pU = sU.get(UU)) && void 0 !== pU ? pU : null
    }
    const DU = new Set(cU.c.filter((UU => UU !== XU.g)));

    function vU(UU, pU) {
      return DU.has(UU) && !pU(UU)
    }

    function AU() {
      return void 0 !== (0, dU.h)("brands") && void 0 !== (0, dU.h)("solid")
    }

    function nU(UU) {
      const pU = (0, dU.f)(UU, (0, dU.i)(UU));
      return pU ? HU(pU) : null
    }
  },
  42680: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => sU,
      h: () => HU,
      l: () => hU
    });
    var EU = aU(2770);
    let cU = null,
      XU = 0;
    const dU = new Set;

    function HU() {
      return cU
    }

    function sU() {
      return XU
    }

    function hU(UU) {
      cU = UU, XU++, (0, EU.c)();
      for (const pU of dU) pU()
    }

    function DU(UU) {
      dU.add(UU)
    }
  },
  42700: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => HU
    });
    var EU = aU(42707);
    let cU = null,
      XU = null;

    function dU() {
      return cU ??= aU.e(87).then((() => aU(45602))).catch((UU => {
        throw cU = null, UU
      })), cU
    }

    function HU() {
      return XU ??= Promise.all([dU(), (0, EU.h)()]).then((UU => {
        let [pU] = UU;
        return pU
      }), (UU => {
        throw XU = null, UU
      })), XU
    }
  },
  42668: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => Hp,
      c: () => Tp,
      f: () => ap,
      i: () => cp,
      k: () => Dp,
      o: () => Xp,
      p: () => dp,
      t: () => Fp,
      x: () => Ep,
      y: () => Up
    });
    var EU = aU(8705),
      cU = aU(10594),
      XU = aU(42670),
      dU = aU(42673),
      HU = aU(40373),
      sU = aU(7096),
      hU = aU(7092),
      DU = aU(1942),
      vU = aU(42591),
      AU = aU(106),
      nU = aU(1639),
      MU = aU(42612),
      KU = aU(42680),
      VU = aU(153),
      bU = aU(42682);
    const CU = "Jetbrains Mono",
      rU = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      TU = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function fU(UU) {
      return UU.split(",").map((UU => {
        const [pU, aU = pU] = UU.slice(2).split("-");
        return [parseInt(pU, 16), parseInt(aU, 16)]
      }))
    }
    const WU = {
        latin: fU(rU),
        rest: fU(TU)
      },
      qU = new RegExp(`[${WU.rest.map((UU=>{let[pU,aU]=UU;return`\\u{${pU.toString(16)}}-\\u{${aU.toString(16)}}`})).join("")}]`, "u");

    function lU(UU) {
      return pU => {
        console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, pU)
      }
    }
    const RU = ["latin", "rest"];
    const FU = new Set,
      PU = new Set;
    let IU = !1;

    function ZU(UU, pU, aU) {
      for (const EU of RU) aU.drawsWithout(EU, UU) && FU.add(EU);
      !pU || IU || PU.has(UU) || (PU.add(UU), PU.size > 64 && (PU.clear(), IU = !0))
    }

    function xU(UU) {
      return FU.has(UU)
    }

    function zU(UU) {
      if (IU) return !0;
      const pU = UU.flatMap((UU => null === UU ? [] : [(0, VU.qc)(UU)]));
      for (const aU of PU)
        for (const UU of pU)
          if (aU.includes(UU)) return !0;
      return !1
    }
    var BU = aU(42700),
      uU = aU(13188),
      YU = aU(12540),
      NU = aU(12750),
      LU = aU(12888),
      GU = aU(13014),
      SU = aU(13036),
      iU = aU(13057),
      jU = aU(42599);
    const eU = {
        youtube: uU.d,
        "person-military-pointing": YU.h,
        sparkle: NU.d,
        user: LU.f,
        wifi: GU.faWifi,
        wrench: SU.d,
        zap: iU.e,
        ...MU.c
      },
      QU = new Map(Object.entries(eU).map((UU => {
        let [pU, aU] = UU;
        return [pU, (0, jU.c)(aU)]
      })));
    let tU = !1;

    function JU() {
      const UU = tU;
      return tU = !1, UU
    }
    const yU = new Set;
    const kU = 397,
      oU = 1,
      gU = {
        translate: UU => [UU],
        keyBindingText: UU => UU,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let mU = null,
      wU = 0,
      OU = "none";

    function Up() {
      return wU
    }
    const pp = new Set;

    function ap(UU) {
      return pp.add(UU), () => {
        pp.delete(UU)
      }
    }

    function Ep() {
      wU++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (FU.clear(), PU.clear(), IU = !1, OU = "all") : "none" === OU && (OU = "notBoards");
      for (const UU of pp) UU()
    }(0, MU.i)((() => {
      Ep(!1)
    })), (0, DU.o)((() => {
      JU() && Ep(!1)
    }));
    const cp = new class {
      constructor(UU) {
        this.loaded = UU, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(CU, `url(${(0,bU.e)()}) format("woff2")`, {
            unicodeRange: rU
          }).load().then((UU => {
            document.fonts.add(UU), this.land("latin")
          }), lU("Latin"));
          const UU = new FontFace(CU, `url(${(0,bU.h)()}) format("woff2")`, {
            unicodeRange: TU,
            display: "swap"
          });
          document.fonts.add(UU), UU.loaded.then((() => {
            this.land("rest")
          }), lU("rest")), this.rest = UU, this.restWanted && UU.load()
        }
        return this.latin
      }
      land(UU) {
        this.landed.add(UU), this.loaded(UU)
      }
      drawsWithout(UU, pU) {
        return !this.landed.has(UU) && ("latin" === UU || qU.test(pU) || pU.includes("\\u"))
      }
      loadRest() {
        var UU;
        this.restWanted || (this.restWanted = !0, null === (UU = this.rest) || void 0 === UU || UU.load())
      }
      async untilLoadedFor(UU) {
        await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${CU}'`, UU).catch((pU => {
          console.warn("[bloxd-wasm-client] the text font did not load for", UU, pU)
        }))
      }
      loadFor(UU) {
        !this.restWanted && qU.test(UU) && this.loadRest()
      }
    }((UU => {
      Ep(xU(UU))
    }));

    function Xp(UU) {
      Object.assign(gU, UU), gU.loadsFontRest && cp.loadRest(), Ep(!1)
    }

    function dp(UU) {
      if (UU === mU) return;
      const pU = mU;
      mU = UU, zU([pU, UU]) && Ep()
    }

    function Hp(UU) {
      if ("none" === OU || null === UU) return;
      UU(kU, "all" === OU ? 0 : oU, new Uint8Array(0)) && (OU = "none")
    }
    const sp = new Map,
      hp = new Map;

    function Dp() {
      hp.clear();
      for (const [UU, {
          image: pU
        }] of sp) null !== pU && hp.set(UU, pU);
      sp.clear(), Ep(!1)
    }

    function vp(UU, pU, aU) {
      var EU;
      const cU = aU ? `${UU}#${aU.join(",")}` : UU,
        XU = sp.get(cU);
      if (XU) return XU.image;
      const dU = {
        image: null !== (EU = hp.get(cU)) && void 0 !== EU ? EU : null
      };
      return sp.set(cU, dU), pU().then((async UU => {
        if (null === UU) return null;
        const pU = new Image;
        pU.crossOrigin = "anonymous", pU.src = UU, await pU.decode();
        const EU = await createImageBitmap(pU);
        if (!aU) return EU;
        try {
          return Ap(EU, aU)
        } finally {
          EU.close()
        }
      })).then((UU => {
        sp.get(cU) === dU && hp.delete(cU), UU !== dU.image && (dU.image = UU, Ep(!1))
      }), (pU => {
        console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, pU), sp.get(cU) === dU && (sp.delete(cU), rp(), hp.delete(cU), null !== dU.image && Ep(!1))
      })), dU.image
    }

    function Ap(UU, pU) {
      let [aU, EU, cU] = pU;
      const XU = (0, vU.f)(UU.width, UU.height),
        {
          canvas: dU
        } = XU;
      return XU.drawImage(UU, 0, 0), XU.globalCompositeOperation = "multiply", XU.fillStyle = `rgb(${aU}, ${EU}, ${cU})`, XU.fillRect(0, 0, dU.width, dU.height), XU.globalCompositeOperation = "destination-in", XU.drawImage(UU, 0, 0), dU
    }(0, KU.c)(Dp);
    const np = new Set(EU.c),
      Mp = 2e3,
      Kp = 6e4;
    let Vp, bp = Mp,
      Cp = -1 / 0;

    function rp() {
      const UU = performance.now();
      UU - Cp > 2 * Kp && (bp = Mp), Cp = UU, void 0 === Vp && (Vp = setTimeout((() => {
        Vp = void 0;
        for (const UU of [Wp, qp]) "failed" === UU.state && (UU.state = "unasked");
        Ep(!1)
      }), bp), bp = Math.min(2 * bp, Kp))
    }

    function Tp() {
      (0, BU.c)().catch((() => {}))
    }

    function fp(UU) {
      return np.has(UU) ? vp(`icon:${UU}`, (async () => {
        var pU, aU;
        return null !== (pU = null === (aU = (0, KU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : (await (0, BU.b)()).ingameIconUrl(UU)
      })) : null
    }
    const Wp = {
        state: "unasked",
        load: hU.d
      },
      qp = {
        state: "unasked",
        load: dU.g
      };

    function lp(UU) {
      return "unasked" === UU.state && (UU.state = "loading", UU.load().then((() => {
        UU.state = "in", Ep(!1)
      }), (pU => {
        UU.state = "failed", rp(), console.warn("[bloxd-wasm-client] an item icon table did not load, so text icons that need it are blank until it does", pU)
      }))), "in" === UU.state
    }

    function Rp(UU, pU) {
      const EU = Math.min(256, Math.max(1, Math.round(pU)));
      return vp(`block:${EU}|${UU}`, (async () => {
        const {
          wasmIconQueries: pU
        } = await Promise.all([aU.e(103), aU.e(265)]).then((() => aU(45360))), cU = await pU.blockIcon({
          name: UU,
          size: EU,
          lineWidth: 1
        });
        if ("" === cU) throw new Error("the page's item tables or the block atlas did not load");
        return cU
      }))
    }
    const Fp = {
      get canSeeRealPlayerNames() {
        return AU.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return AU.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return mU
      },
      shownPlayerName: UU => (0, nU.d)(UU, gU.hiddenNames),
      translate: (UU, pU) => {
        const aU = "object" === typeof pU && null !== pU ? pU : void 0;
        return gU.translate(UU, (0, nU.g)(aU, gU.hiddenNames))
      },
      keyBindingText: UU => gU.keyBindingText(UU),
      socialBadge: UU => gU.socialBadge(UU, gU.hiddenNames),
      iconImage: function(UU, pU) {
        if (np.has(UU)) return fp(UU);
        const aU = (0, sU.e)(UU),
          EU = void 0 === aU ? void 0 : (0, HU.itemTypeNameOf)(aU);
        if ("Gun" === EU) return null;
        const DU = (0, XU.c)(EU);
        if (DU) {
          if (!lp(qp)) return null;
          const aU = (0, dU.e)(UU);
          if (void 0 !== aU && !aU.pane) return Rp(UU, pU)
        }
        if (!lp(Wp)) return null;
        const vU = (0, hU.c)(UU);
        if (DU && void 0 === vU) return null;
        const AU = void 0 !== aU && "GrayscaleArmour" === (0, HU.itemTypeOf)(aU) || Object.hasOwn(cU.b, UU),
          nU = null !== vU && void 0 !== vU ? vU : UU;
        return vp(`item:${nU}`, (async () => {
          var UU, pU;
          const aU = (0, KU.h)(),
            EU = await (0, BU.c)();
          return null !== (UU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.textureUrl(nU)) && void 0 !== pU ? pU : EU.itemSpriteUrl(nU)) && void 0 !== UU ? UU : EU.notFoundUrl()
        }), AU ? (0, cU.c)(UU) : void 0)
      },
      effectImage: fp,
      rankIcon: function(UU) {
        const pU = QU.get(UU);
        if (pU) return pU;
        const aU = (0, jU.l)(UU);
        return aU ? (QU.set(UU, aU), aU) : ((0, jU.h)() ? yU.has(UU) || (yU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tU = !0, null)
      },
      isItemName: UU => void 0 !== (0, sU.e)(UU),
      glyphsShown: UU => {
        cp.loadFor(UU)
      },
      boardDrawn: (UU, pU) => {
        ZU(UU, pU, cp)
      }
    }
  },
  42682: (UU, pU, aU) => {
    function EU() {
      return aU(42688)
    }

    function cU() {
      return aU(42693)
    }

    function XU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    aU.d(pU, {
      d: () => XU,
      e: () => EU,
      h: () => cU
    })
  },
  42582: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42588: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => la,
      f: () => ha,
      h: () => na
    });
    var EU = aU(42664),
      cU = aU(8565),
      XU = aU(2387),
      dU = aU(42591);
    const HU = 32;

    function sU(UU) {
      const pU = [""];
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EU = "";
      const cU = () => {
        pU.push(""), aU = 0, EU = ""
      };
      for (const XU of UU.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(XU)) cU();
        else if (/^\s+$/.test(XU)) EU += XU;
      else if (XU.length > 0) {
        const UU = Array.from(XU);
        aU > 0 && aU + EU.length + UU.length > HU && cU(), pU[pU.length - 1] += EU, aU += EU.length, EU = "";
        for (const EU of UU) aU >= HU && cU(), pU[pU.length - 1] += EU, aU++
      }
      return pU[pU.length - 1] += EU, pU
    }
    var hU = aU(428),
      DU = aU(467),
      vU = aU(2962),
      AU = aU(2960),
      nU = aU(42599);
    const MU = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      KU = 41;

    function VU(UU) {
      return (0, vU.j)(UU.size, UU.face)
    }

    function bU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function CU(UU, pU) {
      const aU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
      return Number.isFinite(aU) && aU > 0 ? aU : pU
    }

    function rU(UU) {
      return bU(UU) ? UU : void 0
    }

    function TU(UU) {
      const pU = "number" === typeof UU ? hU.p[UU] : UU;
      return "string" === typeof pU && Object.hasOwn(hU.f, pU) ? hU.f[pU] : void 0
    }

    function fU(UU, pU) {
      return "string" === typeof UU ? UU : bU(UU) ? "string" === typeof UU.translationKey ? pU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? pU.shownPlayerName(UU.entityName) : "" : void 0 === UU || null === UU ? "" : String(UU)
    }

    function WU(UU, pU, aU, EU) {
      if (!Array.isArray(UU)) return [];
      const cU = [];
      for (const AU of UU) {
        var XU, dU, HU, sU, hU;
        if (bU(AU) && "chatTag" in AU) {
          cU.push({
            kind: "rank",
            rank: AU
          });
          continue
        }
        if (bU(AU) && "icon" in AU && !("mainRGB" in AU)) {
          const UU = rU(AU.style);
          cU.push({
            kind: "icon",
            icon: String(AU.icon),
            size: CU(null === UU || void 0 === UU ? void 0 : UU.fontSize, MU.DEFAULT_FONT_SIZE),
            colour: (0, DU.zc)(UU),
            opacity: (0, vU.f)(null === UU || void 0 === UU ? void 0 : UU.opacity)
          });
          continue
        }
        if (bU(AU) && (0, DU.Yb)(AU)) {
          const UU = AU;
          cU.push({
            kind: "bar",
            bar: UU,
            ...(0, vU.t)(UU, pU)
          });
          continue
        }
        let UU, nU;
        bU(AU) && (0, DU.Wb)(AU) ? (UU = aU.keyBindingText(String(AU.action)), nU = rU(AU.style)) : bU(AU) && "str" in AU ? (UU = AU.str, nU = rU(AU.style)) : (UU = AU, nU = bU(AU) && "entityName" in AU ? {
          color: (0, DU.zc)(rU(AU.style))
        } : void 0);
        const KU = CU(null === (XU = nU) || void 0 === XU ? void 0 : XU.fontSize, pU),
          VU = null !== (dU = (0, DU.zc)(nU)) && void 0 !== dU ? dU : EU,
          TU = {
            fontWeight: null === (HU = nU) || void 0 === HU ? void 0 : HU.fontWeight,
            fontStyle: null === (sU = nU) || void 0 === sU ? void 0 : sU.fontStyle
          },
          WU = (0, vU.f)(null === (hU = nU) || void 0 === hU ? void 0 : hU.opacity);
        if (bU(UU) && "string" === typeof UU.translationKey) {
          const pU = aU.translate(UU.translationKey, UU.params);
          if (pU.some((UU => "string" !== typeof UU))) {
            for (const UU of pU) cU.push("string" === typeof UU ? {
              kind: "text",
              text: UU,
              size: KU,
              colour: VU,
              face: TU,
              opacity: WU
            } : {
              kind: "icon",
              icon: UU.icon,
              size: KU,
              opacity: WU
            });
            continue
          }
        }
        cU.push({
          kind: "text",
          text: fU(UU, aU),
          size: KU,
          colour: VU,
          face: TU,
          opacity: WU
        })
      }
      return cU
    }

    function qU(UU) {
      return void 0 !== UU && "rank" !== UU.kind
    }

    function lU(UU, pU) {
      const aU = qU(UU),
        EU = qU(pU);
      return void 0 === UU && !EU || !aU && void 0 === pU ? 0 : aU !== EU ? .5 * MU.HORIZONTAL_PADDING : 0
    }

    function RU(UU) {
      return "bar" === UU.kind ? UU.height : "rank" === UU.kind ? MU.DEFAULT_FONT_SIZE : UU.size
    }

    function FU(UU, pU) {
      const aU = pU.rankIcon(UU.rank.icon);
      return aU ? KU * (aU.width / aU.height) : KU
    }

    function PU(UU, pU, aU) {
      return "icon" === UU.kind ? UU.size : "bar" === UU.kind ? UU.width : "rank" === UU.kind ? UU.rank.icon === hU.i ? AU.c + MU.HORIZONTAL_PADDING : FU(UU, aU) + MU.HORIZONTAL_PADDING : (aU.glyphsShown(UU.text), pU.font = VU(UU), pU.measureText(UU.text).width)
    }

    function IU(UU, pU, aU) {
      if (0 === UU.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let EU = 0;
      for (const dU of UU) EU = Math.max(EU, RU(dU));
      const cU = [];
      let XU = lU(void 0, UU[0]);
      for (let dU = 0; dU < UU.length; dU++) {
        const EU = XU;
        XU += PU(UU[dU], pU, aU), XU += lU(UU[dU], UU[dU + 1]), cU.push({
          x: EU,
          width: XU - EU
        })
      }
      return {
        width: XU,
        height: EU + MU.VERTICAL_PADDING,
        sizes: cU
      }
    }

    function ZU(UU, pU, aU, EU, cU, XU, dU) {
      pU += lU(void 0, UU[0]);
      for (let HU = 0; HU < UU.length; HU++) {
        const sU = xU(UU[HU], pU, aU, EU, cU, XU, dU);
        pU += 0 === sU ? 0 : sU + lU(UU[HU], UU[HU + 1])
      }
    }

    function xU(UU, pU, aU, EU, cU, XU, dU, HU) {
      var sU;
      if ("icon" === UU.kind) {
        var hU;
        const EU = aU + MU.VERTICAL_PADDING / 2,
          HU = null !== (hU = UU.opacity) && void 0 !== hU ? hU : 1,
          sU = (0, nU.e)(UU.icon);
        var DU;
        if (sU) return LU(sU, pU, EU, UU.size, null !== (DU = UU.colour) && void 0 !== DU ? DU : "white", HU, cU), UU.size;
        if ((0, nU.i)(UU.icon, XU.isItemName)) {
          const aU = XU.rankIcon(UU.icon);
          var AU;
          if (aU) LU(aU, pU, EU, UU.size, null !== (AU = UU.colour) && void 0 !== AU ? AU : "white", HU, cU);
          return UU.size
        }
        const vU = XU.iconImage(UU.icon, UU.size);
        return vU && dU.push({
          image: vU,
          x: pU,
          y: EU,
          size: UU.size,
          opacity: HU
        }), UU.size
      }
      if ("bar" === UU.kind) return (0, vU.n)(cU, UU.bar, {
        x: pU,
        y: aU + (EU - UU.height) / 2,
        width: UU.width,
        height: UU.height
      }), UU.width;
      if ("rank" === UU.kind) {
        const dU = null !== HU && void 0 !== HU ? HU : PU(UU, cU, XU);
        return NU(UU, pU, aU, dU, EU, cU, XU), dU
      }
      if (0 === UU.text.length) return 0;
      const KU = VU(UU);
      cU.font = KU;
      const bU = null !== HU && void 0 !== HU ? HU : cU.measureText(UU.text).width;
      return (0, vU.x)(cU, null !== (sU = UU.opacity) && void 0 !== sU ? sU : 1, (() => {
        var XU;
        YU(UU.text, pU, zU(aU, EU), KU, null !== (XU = UU.colour) && void 0 !== XU ? XU : "white", cU)
      })), bU
    }

    function zU(UU, pU) {
      return UU + pU - MU.VERTICAL_PADDING + 5
    }

    function BU(UU, pU, aU, EU) {
      const cU = zU(pU, aU);
      let XU = pU + aU;
      for (const dU of UU) "text" === dU.kind && dU.text.length > 0 && (EU.font = VU(dU), XU = Math.max(XU, cU + Math.ceil(EU.measureText(dU.text).actualBoundingBoxDescent) + MU.TEXT_SHADOW_WIDTH + 1));
      return XU
    }

    function uU(UU, pU) {
      for (const {
          image: aU,
          x: EU,
          y: cU,
          size: XU,
          opacity: dU
        }
        of UU) pU.imageSmoothingEnabled = !1, (0, vU.x)(pU, dU, (() => {
        pU.drawImage(aU, EU, cU, XU, XU)
      }))
    }

    function YU(UU, pU, aU, EU, cU, XU) {
      const dU = MU.TEXT_SHADOW_WIDTH;
      XU.font = EU, XU.fillStyle = "black";
      for (const HU of [-1, 1])
        for (const EU of [-1, 1]) XU.fillText(UU, pU + dU * HU, aU + dU * EU);
      XU.fillStyle = cU, XU.fillText(UU, pU, aU)
    }

    function NU(UU, pU, aU, EU, cU, XU, dU) {
      var HU, sU;
      const {
        rank: DU
      } = UU;
      if (DU.icon === hU.i) return void(0, AU.h)(XU, pU, aU, EU, cU, ((UU, pU, aU, EU, cU, dU) => {
        GU(XU, UU, pU, aU, EU, cU, dU)
      }));
      XU.fillStyle = DU.mainRGB, XU.fillRect(pU, aU, EU, cU);
      const vU = dU.rankIcon(DU.icon);
      if (!vU) return;
      const nU = KU / vU.height,
        MU = pU + (EU - vU.width * nU) / 2,
        VU = aU + (cU - KU) / 2;
      GU(XU, new Path2D(vU.path), MU, VU, nU, (null === (HU = DU.nameTag) || void 0 === HU ? void 0 : HU.iconRGB) || "white", (null === (sU = DU.nameTag) || void 0 === sU ? void 0 : sU.iconShadowRGB) || "black")
    }

    function LU(UU, pU, aU, EU, cU, XU, dU) {
      const HU = EU / Math.max(UU.width, UU.height);
      (0, vU.x)(dU, XU, (() => {
        GU(dU, new Path2D(UU.path), pU + (EU - UU.width * HU) / 2, aU + (EU - UU.height * HU) / 2, HU, cU, "black")
      }))
    }

    function GU(UU, pU, aU, EU, cU, XU, dU) {
      const HU = MU.TEXT_SHADOW_WIDTH;
      for (const sU of [-1, 1])
        for (const XU of [-1, 1]) SU(UU, pU, aU + HU * sU, EU + HU * XU, cU, dU);
      SU(UU, pU, aU, EU, cU, XU)
    }

    function SU(UU, pU, aU, EU, cU, XU) {
      UU.save(), UU.translate(aU, EU), UU.scale(cU, cU), UU.fillStyle = XU, UU.fill(pU), UU.restore()
    }

    function iU(UU, pU, aU) {
      const EU = "object" === typeof UU && null !== UU ? UU : {},
        cU = jU(EU.content, pU, aU);
      let XU = 0,
        dU = MU.VERTICAL_PADDING,
        HU = 0;
      for (const hU of cU) {
        XU = Math.max(XU, hU.width + 2 * MU.HORIZONTAL_PADDING), dU += hU.height + MU.LINE_SPACING;
        for (const UU of hU.items) HU += UU.chars
      }
      const sU = "string" === typeof EU.backgroundColor ? EU.backgroundColor : "#22283b";
      return {
        width: XU,
        height: dU,
        chars: HU,
        draw: (UU, pU) => {
          const EU = [];
          if (UU.fillStyle = sU, UU.fillRect(0, 0, XU, dU), null === pU)
            for (const XU of cU) XU.items.length > 0 && ZU(XU.items.map((UU => UU.content)), 0, XU.y, XU.height, UU, aU, EU);
          else {
            let XU = 0;
            for (const dU of cU)
              for (const cU of dU.items) {
                if (XU >= pU) break;
                xU("text" === cU.content.kind ? {
                  ...cU.content,
                  text: cU.content.text.substring(0, pU - XU)
                } : cU.content, cU.size.x, dU.y, dU.height, UU, aU, EU, cU.size.width), XU += cU.chars
              }
          }
          uU(EU, UU)
        }
      }
    }

    function jU(UU, pU, aU) {
      if (!Array.isArray(UU) || 0 === UU.length) return [];
      const EU = [{
        width: 0,
        height: 0,
        y: 0,
        items: []
      }];
      for (const XU of WU(UU, MU.DEFAULT_FONT_SIZE, aU)) {
        if ("text" !== XU.kind) {
          EU[EU.length - 1].items.push({
            content: XU,
            chars: 1,
            size: {
              x: 0,
              width: 0
            }
          });
          continue
        }
        if (0 === XU.text.length) continue;
        const UU = EU[EU.length - 1].items.reduce(((UU, pU) => {
          return UU + ("text" === pU.content.kind ? (aU = pU.content.text, Array.from(aU).length) : pU.chars);
          var aU
        }), 0);
        sU(XU.text, UU).forEach(((UU, pU) => {
          pU > 0 && EU.push({
            width: 0,
            height: 0,
            y: 0,
            items: []
          }), UU.length > 0 && EU[EU.length - 1].items.push({
            content: {
              ...XU,
              text: UU
            },
            chars: UU.length,
            size: {
              x: 0,
              width: 0
            }
          })
        }))
      }
      let cU = MU.VERTICAL_PADDING / 2;
      for (const XU of EU) {
        if (0 === XU.items.length) continue;
        const {
          width: UU,
          height: EU,
          sizes: dU
        } = IU(XU.items.map((UU => UU.content)), pU, aU);
        XU.items.forEach(((UU, pU) => {
          UU.size = dU[pU]
        })), XU.width = UU, XU.height = EU, XU.y = cU, cU += EU + MU.LINE_SPACING
      }
      return EU
    }
    const eU = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function QU(UU, pU) {
      const aU = null === UU || void 0 === UU ? void 0 : UU.foregroundColour;
      if ("string" === typeof aU) return aU;
      const EU = [...Array.isArray(aU) && aU.length > 0 ? aU : eU].sort(((UU, pU) => UU.healthFraction - pU.healthFraction)),
        cU = EU.find((UU => pU <= UU.healthFraction));
      return (null !== cU && void 0 !== cU ? cU : EU[EU.length - 1]).colour
    }

    function tU(UU, pU) {
      const aU = ["#000000", "#ffffff"].map((aU => (pU.fillStyle = aU, pU.fillStyle = UU, pU.fillStyle)));
      return aU[0] === aU[1] && /^#[0-9a-f]{6}$/.test(aU[0]) ? parseInt(`${aU[0].slice(1)}ff`, 16) : null
    }

    function JU(UU) {
      return "number" === typeof UU ? Math.max(0, Math.min(1, UU)) : null
    }
    const yU = '],"health":';

    function kU(UU) {
      const pU = UU.lastIndexOf(yU) + yU.length,
        aU = UU.indexOf(",", pU),
        EU = UU.slice(pU, aU),
        cU = "null" === EU ? null : Number(EU);
      return pU < yU.length || aU < 0 || Number.isNaN(cU) ? {
        rest: UU,
        health: JU(JSON.parse(UU).health)
      } : {
        rest: UU.slice(0, pU) + UU.slice(aU),
        health: JU(cU)
      }
    }
    var oU = aU(8705),
      gU = aU(1641),
      mU = aU(2969);
    const wU = "#22283b",
      OU = "#1a1e2d",
      Up = 10,
      pp = 3,
      ap = 3;
    var Ep = aU(2834),
      cp = aU(42612);
    const Xp = 64,
      dp = 69;

    function Hp(UU) {
      return "object" !== typeof UU || null === UU || Array.isArray(UU) ? void 0 : UU
    }
    const sp = new Set(oU.c);

    function hp(UU, pU) {
      return "string" === typeof UU ? CU(UU, pU) : pU
    }

    function Dp(UU) {
      return hp(UU.width, pp)
    }

    function vp(UU, pU) {
      var aU;
      const EU = null !== (aU = UU.applyTo) && void 0 !== aU ? aU : "both";
      return "both" === EU || EU === pU
    }

    function Ap(UU) {
      const pU = Dp(UU);
      return "glow" === UU.style ? pU * ap : Math.ceil(pU / 2) + 1
    }

    function np(UU, pU, aU) {
      var EU, cU;
      const XU = null !== (EU = Hp(UU.info)) && void 0 !== EU ? EU : {},
        dU = "string" === typeof UU.name ? UU.name : "",
        HU = XU.subtitle;
      if (Array.isArray(XU.content) && 0 === XU.content.length && !(Array.isArray(HU) && HU.length > 0)) return null;
      const sU = "number" === typeof UU.hideNameSeed ? UU.hideNameSeed : null,
        DU = "" === dU || !0 === UU.mesh ? dU : (0, gU.b)(dU, !aU.canSeeRealPlayerNames, sU);
      if (!DU && !XU.content) return null;
      const AU = "string" === typeof UU.colour ? UU.colour : "default",
        nU = Object.hasOwn(hU.o, AU) ? hU.o[AU] : void 0,
        KU = XU.content ? WU(XU.content, MU.DEFAULT_FONT_SIZE, aU, nU) : [{
          kind: "text",
          text: DU,
          size: MU.DEFAULT_FONT_SIZE,
          colour: nU
        }],
        VU = [],
        bU = "boolean" === typeof UU.player ? UU.player : Array.isArray(UU.ranks),
        CU = bU ? (0, cp.f)(XU.backgroundColor) : null;
      CU && VU.push({
        kind: "rank",
        rank: CU
      });
      for (const hU of Array.isArray(UU.ranks) ? UU.ranks : []) {
        const UU = TU(hU);
        null !== UU && void 0 !== UU && UU.nameTag && UU.visible && VU.push({
          kind: "rank",
          rank: UU
        })
      }
      VU.push(...KU);
      const rU = bU && "" !== dU ? aU.socialBadge(dU) : null;
      null !== rU && VU.push({
        kind: "rank",
        rank: Ep.g[rU]
      }), "number" === typeof UU.bs && VU.push({
        kind: "text",
        text: ` ${UU.bs}m`,
        size: MU.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const fU = HU ? WU(HU, MU.DEFAULT_SUBTITLE_FONT_SIZE, aU) : null,
        qU = Hp(XU.healthbar),
        lU = Hp(XU.border),
        RU = Array.isArray(UU.effects) ? UU.effects.filter((UU => "string" === typeof UU && sp.has(UU))) : [],
        FU = IU(VU, pU, aU),
        PU = IU(null !== fU && void 0 !== fU ? fU : [], pU, aU),
        xU = {
          width: MU.EFFECT_ICON_SIZE * RU.length,
          height: RU.length > 0 ? MU.EFFECT_ICON_SIZE : 0
        },
        zU = lU && vp(lU, "nametag") ? Ap(lU) : 0,
        YU = hp(null === qU || void 0 === qU ? void 0 : qU.height, Up),
        NU = lU && vp(lU, "healthbar") ? Ap(lU) : 0,
        LU = "never" === (null !== (cU = null === qU || void 0 === qU ? void 0 : qU.display) && void 0 !== cU ? cU : "onDamage") ? 0 : YU + NU,
        GU = Math.max(xU.height, zU),
        SU = Math.max(MU.VERTICAL_PADDING, LU, zU);
      let iU = Math.max(FU.width, PU.width, xU.width);
      if (lU) {
        const UU = Ap(lU) + MU.HORIZONTAL_PADDING / 2;
        iU = Math.max(iU, Math.max(FU.width, PU.width) + MU.HORIZONTAL_PADDING + 2 * UU)
      }
      const jU = FU.height + PU.height + GU + SU,
        eU = FU.width + MU.HORIZONTAL_PADDING,
        JU = PU.width + MU.HORIZONTAL_PADDING,
        yU = Math.max(eU, JU),
        kU = (iU - yU) / 2,
        oU = Math.max(xU.height, zU),
        mU = {
          y: jU - YU - NU,
          height: YU
        },
        pp = UU => ({
          filled: Math.round(yU * UU),
          fill: QU(qU, UU),
          back: null === qU || void 0 === qU ? void 0 : qU.backgroundColour
        });
      let ap = !1;
      const Dp = UU => (ap &&= null !== UU, UU),
        np = {
          ...aU,
          iconImage: (UU, pU) => Dp(aU.iconImage(UU, pU)),
          effectImage: UU => Dp(aU.effectImage(UU))
        };
      let Kp = null;
      return {
        width: iU,
        height: jU,
        draw: (UU, pU) => {
          ap = !0;
          const aU = [],
            EU = {
              x: kU,
              y: oU,
              width: yU,
              height: FU.height
            };
          if ((0, vU.q)(UU, XU.backgroundColor, EU, wU), ZU(VU, (iU - eU) / 2 + MU.HORIZONTAL_PADDING / 2, oU, FU.height, UU, np, aU), fU) {
            const pU = oU + FU.height,
              EU = {
                x: kU,
                y: pU,
                width: yU,
                height: PU.height
              };
            (0, vU.q)(UU, XU.subtitleBackgroundColor, EU, OU), ZU(fU, (iU - JU) / 2 + MU.HORIZONTAL_PADDING / 2, pU, PU.height, UU, np, aU)
          }
          let cU = null;
          if (null !== pU) {
            const {
              filled: aU,
              fill: EU,
              back: XU
            } = pp(pU);
            XU && (UU.fillStyle = XU, UU.fillRect(kU, mU.y, yU, mU.height)), UU.fillStyle = EU, UU.fillRect(kU, mU.y, aU, mU.height), cU = {
              x: kU,
              y: mU.y,
              width: yU,
              height: mU.height
            }
          }
          if (lU) {
            const pU = [];
            vp(lU, "nametag") && pU.push({
              x: kU,
              y: oU,
              width: yU,
              height: FU.height + (fU ? PU.height : 0)
            }), cU && vp(lU, "healthbar") && pU.push(cU), pU.length > 0 && Mp(UU, lU, pU)
          }
          uU(aU, UU);
          for (let XU = 0; XU < RU.length; XU++) {
            const pU = np.effectImage(RU[XU]);
            pU && (UU.imageSmoothingEnabled = !1, UU.drawImage(pU, 5 + dp * XU, 5, Xp, Xp))
          }
        },
        bar: (UU, pU) => {
          const {
            y: aU
          } = mU, EU = Math.round(kU);
          if (!ap || lU || "never" === (null === qU || void 0 === qU ? void 0 : qU.display) || Math.abs(EU - kU) > 1e-6 || !Number.isInteger(aU) || !Number.isInteger(jU)) return null;
          if (YU <= 0 || EU > 0 || EU + yU < Math.ceil(iU)) return null;
          if (Kp ??= Math.max(BU(VU, oU, FU.height, pU), BU(null !== fU && void 0 !== fU ? fU : [], oU + FU.height, PU.height, pU)), !(Kp <= aU)) return null;
          const cU = {
            top: aU,
            rows: YU
          };
          if (null === UU) return {
            ...cU,
            split: 0,
            fill: 0,
            back: 0
          };
          const XU = pp(UU),
            dU = tU(XU.fill, pU),
            HU = XU.back ? tU(XU.back, pU) : 0;
          return null === dU || null === HU ? null : {
            ...cU,
            split: Math.max(0, EU + XU.filled),
            fill: dU,
            back: HU
          }
        }
      }
    }

    function Mp(UU, pU, aU) {
      const EU = Dp(pU),
        cU = EU / 2,
        XU = UU => UU.width > 0 && UU.height > 0,
        dU = aU.map((UU => ({
          x: UU.x + cU,
          y: UU.y + cU,
          width: UU.width - EU,
          height: UU.height - EU
        }))).filter(XU);
      if (0 === dU.length) return;
      const HU = pU => {
        const aU = pU.filter(XU);
        if (0 !== aU.length) {
          UU.beginPath();
          for (const pU of aU) UU.rect(pU.x, pU.y, pU.width, pU.height);
          UU.stroke()
        }
      };
      var sU;
      if (UU.save(), (0, vU.w)(UU, "strokeStyle", (0, vU.i)(UU, pU.colour, (0, vU.e)(dU), "black"), "black"), UU.lineWidth = EU, UU.lineJoin = "round", "glow" === pU.style)(0, vU.w)(UU, "shadowColor", null !== (sU = (0, mU.h)(pU.colour)) && void 0 !== sU ? sU : "black", "black"), UU.shadowBlur = EU * ap, HU(dU), HU(dU);
      else if ("double" === pU.style) {
        HU(dU);
        const UU = EU + 2;
        HU(dU.map((pU => ({
          x: pU.x + UU,
          y: pU.y + UU,
          width: pU.width - 2 * UU,
          height: pU.height - 2 * UU
        }))))
      } else HU(dU);
      UU.restore()
    }
    var Kp = aU(768);
    const Vp = /[\u3041-\u3096\u30a1-\u30fa\uff66-\uff6f\uff71-\uff9d]/g,
      bp = 3,
      Cp = "\u3001\u3002\uff0c\uff0e\uff64\uff61\u300d\u300f\u3011\uff09\uff3d\uff5d\u3015\u3009\u300b\uff63)\u30fc\uff70\uff9e\uff9f\u309b\u309c\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308e\u3095\u3096\u30a1\u30a3\u30a5\u30a7\u30a9\u30c3\u30e3\u30e5\u30e7\u30ee\u30f5\u30f6\uff67\uff68\uff69\uff6a\uff6b\uff6c\uff6d\uff6e\uff6f",
      rp = new RegExp(`^(?:[${Cp}\u30fb\uff1a\uff1b\uff01\uff1f?!,.:;\\]}\uff65\u30fd\u30fe\u309d\u309e\u3005\uff5e\u301c\u2026\u2025\\udc00-\\udfff]|\\u200d|\\p{M}|\\p{Emoji_Modifier})`, "u"),
      Tp = /[\uff08\uff3b\uff5b\u3014\u3008\u300a\u300c\u300e\u3010([{\uff62]|\u200d/,
      fp = /[0-9A-Za-z\u00c0-\u024f'\u2019_@#$%\uff10-\uff19\uff21-\uff3a\uff41-\uff5a]/,
      Wp = new RegExp(`${fp.source}[.,:/&=+-]{0,3}$`),
      qp = new RegExp(`^(?:${fp.source}|[/&=+-])`),
      lp = /[\u3041-\u3096\u30a1-\u30fa\uff66-\uff6f\uff71-\uff9d]|\p{Script=Han}/u,
      Rp = new RegExp(`^[${Cp}]{1,2}(?![${Cp}])`),
      Fp = /(?:^|\P{RI})(?:\p{RI}{2})*\p{RI}$/u;

    function Pp(UU) {
      return UU.split("\n").some((UU => new Set(UU.match(Vp)).size >= bp))
    }

    function Ip(UU, pU) {
      const [aU, EU] = [UU[pU - 1], UU[pU]];
      return aU === EU && aU === UU[pU - 2] && aU === UU[pU - 3] && !fp.test(EU) || !rp.test(UU.slice(pU, pU + 2)) && !Tp.test(aU) && !(qp.test(EU) && Wp.test(UU.slice(Math.max(0, pU - 4), pU))) && !Fp.test(UU.slice(0, pU))
    }

    function Zp(UU, pU) {
      const aU = Math.max(UU.lastIndexOf(" ", pU), UU.lastIndexOf("\u3000", pU));
      if (aU >= .6 * pU) return aU;
      for (let EU = pU; EU > 0; EU--)
        if (Ip(UU, EU)) return EU;
      return pU > 1 && /[\udc00-\udfff]/.test(UU[pU]) ? pU - 1 : pU
    }

    function xp(UU, pU) {
      const aU = [];
      let EU = UU.trim();
      for (;
        "" !== EU && !pU(EU);) {
        let UU = 1;
        for (; UU < EU.length && pU(EU.slice(0, UU + 1).trimEnd());) UU++;
        const cU = Zp(EU, UU);
        aU.push(EU.slice(0, cU).trimEnd()), EU = EU.slice(cU).trimStart()
      }
      return "" === EU && aU.length > 0 ? aU : [...aU, EU]
    }

    function zp(UU, pU) {
      if (!Pp(UU)) return UU;
      const aU = UU.split("\n");
      return aU.map(((UU, EU) => {
        var cU;
        const XU = EU > 0 && aU[EU - 1].length === pU && (null === (cU = Rp.exec(UU)) || void 0 === cU ? void 0 : cU[0]) || "",
          dU = UU.slice(XU.length);
        return 0 === EU ? UU : `${XU}${""!==XU&&""===dU?"":"\n"}${dU}`
      })).join("")
    }

    function Bp(UU) {
      const pU = /(\d*\.?\d+)px/.exec(UU);
      return pU ? Number(pU[1]) : null
    }

    function Yp(UU, pU, aU) {
      for (const EU of pU) {
        UU.font = EU;
        const pU = Bp(UU.font),
          cU = Np(EU);
        if (null !== pU && Math.abs(pU - aU) <= .5 && UU.font.toLowerCase().includes(cU.toLowerCase())) return EU
      }
      return null
    }

    function Np(UU) {
      return UU.split(/[\s,]+/).pop()
    }
    let Lp = !1;

    function Gp(UU, pU, EU) {
      Lp || (Lp = !0, Promise.resolve().then((() => aU(1718))).then((aU => {
        let {
          bC: cU
        } = aU;
        cU(new Error("A canvas didn't take canvasTxt's font"), {
          font: UU,
          pA: pU,
          drawnWith: null !== EU && void 0 !== EU ? EU : "the kept font, scaled"
        })
      })).catch((() => {})))
    }
    const Sp = /^[^\P{Emoji_Presentation}\p{Regional_Indicator}\p{Emoji_Modifier}]+$/u,
      ip = {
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
        drawText: function(UU, pU, aU, EU, cU, XU) {
          if (cU <= 0 || XU <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: dU,
            scale: HU
          } = this.setFont(UU);
          if (1 !== HU) {
            UU.save();
            try {
              return UU.scale(HU, HU), {
                height: this.drawLines(UU, pU, aU / HU, EU / HU, cU / HU, XU / HU, dU).height * HU
              }
            } finally {
              UU.restore()
            }
          }
          return this.drawLines(UU, pU, aU, EU, cU, XU, dU)
        },
        setFont: function(UU) {
          const {
            fontStyle: pU,
            fontVariant: aU,
            fontWeight: EU,
            fontSize: cU,
            font: XU
          } = this, dU = [pU, aU, EU, `${cU}px`, XU].filter(Boolean).join(" "), HU = [
            [EU, `${cU}px`, Np(XU)].filter(Boolean).join(" "), `${cU}px sans-serif`
          ], sU = UU.font, hU = Yp(UU, [dU, ...HU], cU);
          hU !== dU && Gp(dU, sU, hU);
          const DU = Bp(UU.font);
          return null === hU && null !== DU && DU > 0 ? {
            contextPx: DU,
            scale: cU / DU
          } : {
            contextPx: cU,
            scale: 1
          }
        },
        shrinkToFit: function(UU, pU, aU, EU) {
          let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const {
            scale: XU
          } = this.setFont(UU), dU = pU => pU.split("\n").reduce(((pU, aU) => Math.max(pU, UU.measureText(aU).width * XU)), 0);
          if (dU((0, Kp.K)(pU)) <= aU) return 1;
          const {
            text: HU,
            rows: sU,
            rowHeight: hU
          } = this.wrapLines(UU, pU, aU / XU), DU = HU.split("\n"), vU = UU => (UU + 1) * hU * XU, AU = UU => "" !== UU.trim(), nU = sU.findIndex(AU), MU = [...sU].reverse().findIndex(AU), KU = vU(sU.length - 2 * nU) > EU + .8 * this.fontSize, VU = vU(sU.length - 2 * MU - 2) > EU - .2 * this.fontSize;
          if (sU.length === DU.length || !KU && !VU) return 1;
          const bU = DU.map((UU => UU.trim()));
          if (1 === new Set(bU.join("").replaceAll("\ufe0f", "")).size) return 1;
          const CU = Math.max(.4, Math.min(.99 * aU / dU(HU), EU / vU(DU.length)));
          if (cU && HU.length <= 200)
            for (let rU = .98; rU >= 1.25 * CU; rU -= .02) {
              if (vU(this.wrapLines(UU, HU, .99 * aU / XU / rU).rows.length) * rU <= EU) return rU
            }
          return CU
        },
        evenEmojiRows: function(UU, pU, aU, EU, cU, XU) {
          const dU = {
              text: pU,
              shrink: 1
            },
            {
              fontSize: HU
            } = this,
            {
              scale: sU
            } = this.setFont(UU),
            hU = pU => UU.measureText(pU).width * sU / EU,
            DU = Math.ceil(XU / 2),
            vU = [],
            AU = pU.split("\n").map((UU => {
              var pU;
              if (!(UU.length === XU || UU.length === XU - 1 && /[\udc00-\udfff]$/.test(UU)) || !Sp.test(UU) || hU(UU) <= 1) return UU;
              const aU = null !== (pU = UU.match(new RegExp(`.{1,${DU}}`, "gu"))) && void 0 !== pU ? pU : [];
              return vU.push(...aU), aU.join("\n")
            })).join("\n");
          if (0 === vU.length) return dU;
          const nU = Math.max(...vU.map(hU)),
            MU = nU > 1 ? .99 / nU : 1;
          if (MU < .85) return dU;
          const KU = this.measureRows(UU, pU, aU, EU, cU);
          this.fontSize = HU * MU;
          const VU = this.measureRows(UU, AU, aU * MU, EU, cU),
            {
              scale: bU
            } = this.setFont(UU),
            CU = vU.every((pU => UU.measureText(pU).width * bU <= EU));
          if (this.fontSize = HU, !CU) return dU;
          const rU = VU.numRows < KU.numRows,
            TU = 1 === MU && VU.numRows === KU.numRows,
            fU = TU ? Math.max(1, .01 * KU.numInView) : 0;
          return !rU && !TU || VU.unevenness >= KU.unevenness || VU.numInView < KU.numInView - fU ? dU : {
            text: AU,
            shrink: MU
          }
        },
        measureRows: function(UU, pU, aU, EU, cU) {
          const {
            scale: XU
          } = this.setFont(UU), {
            rows: dU,
            rowHeight: HU
          } = this.wrapLines(UU, pU, EU / XU), sU = aU + (cU + this.fontSize - HU * XU * (dU.length - 1)) / 2;
          let hU = 0,
            DU = 0,
            vU = null;
          for (const [AU, nU] of dU.entries()) {
            const pU = nU.trim(),
              {
                width: aU,
                actualBoundingBoxAscent: EU,
                actualBoundingBoxDescent: dU
              } = UU.measureText(pU),
              MU = sU + AU * HU * XU;
            MU - EU * XU > -1 && MU + dU * XU < cU + 1 && (hU += pU.replace(/[\udc00-\udfff]|\ufe0f/g, "").length), DU += null === vU ? 0 : Math.abs(aU - vU) * XU / this.fontSize, vU = aU
          }
          return {
            numRows: dU.length,
            numInView: hU,
            unevenness: DU
          }
        },
        drawLines: function(UU, pU, aU, EU, cU, XU, dU) {
          const HU = aU + cU,
            sU = EU + XU;
          let hU, DU = EU + XU / 2 + dU / 2;
          "right" === this.align ? (hU = HU, UU.textAlign = "right") : "left" === this.align ? (hU = aU, UU.textAlign = "left") : (hU = aU + cU / 2, UU.textAlign = "center");
          const {
            rows: vU,
            rowHeight: AU
          } = this.wrapLines(UU, pU, cU), nU = AU * (vU.length - 1), MU = nU / 2;
          let KU = EU;
          "top" === this.vAlign ? DU = EU + dU : "bottom" === this.vAlign ? (DU = sU - nU, KU = sU) : (KU = EU + XU / 2, DU -= MU), vU.forEach((pU => {
            pU = pU.trim(), UU.fillText(pU, hU, DU), DU += AU
          })), this.debug && (UU.lineWidth = 3, UU.strokeStyle = "#00909e", UU.strokeRect(aU, EU, cU, XU), UU.lineWidth = 2, UU.strokeStyle = "#f6d743", UU.beginPath(), UU.moveTo(hU, EU), UU.lineTo(hU, sU), UU.stroke(), UU.strokeStyle = "#ff6363", UU.beginPath(), UU.moveTo(aU, KU), UU.lineTo(HU, KU), UU.stroke());
          return {
            height: nU + AU
          }
        },
        wrapLines: function(UU, pU, aU) {
          for (const HU of new Set(pU)) {
            UU.measureText(HU).width >= aU && (pU = pU.replaceAll(HU, ""))
          }
          pU = (0, Kp.K)(pU);
          const EU = [],
            cU = pU.split("\n"),
            XU = this.justify ? UU.measureText("\u200a").width : 0,
            dU = Pp(pU);
          return cU.forEach((pU => {
            let cU = UU.measureText(pU).width;
            if (cU <= aU) EU.push(pU);
            else if (dU && (HU = pU, lp.test(HU))) EU.push(...xp(pU, (pU => UU.measureText(pU).width <= aU)));
            else {
              let dU = pU;
              const HU = aU;
              let sU, hU, DU;
              for (cU = UU.measureText(dU).width; cU > HU;) {
                for (sU = 0, hU = 0, DU = ""; hU < HU;) sU++, DU = dU.substr(0, sU), hU = UU.measureText(DU).width;
                sU--, DU = DU.substr(0, sU);
                const pU = sU;
                if (" " !== dU.substr(sU, 1)) {
                  for (;
                    " " !== dU.substr(sU, 1) && 0 !== sU;) sU--;
                  0 === sU && (sU = pU), DU = dU.substr(0, sU)
                }
                DU = this.justify ? this.justifyLine(UU, DU, XU, "\u200a", aU) : DU, dU = dU.substr(sU), cU = UU.measureText(dU).width, EU.push(DU)
              }
              cU > 0 && EU.push(dU)
            }
            var HU
          })), {
            text: pU,
            rows: EU,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(UU, pU)
          }
        },
        getTextHeight: function(UU, pU) {
          const aU = UU.textBaseline;
          UU.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: EU
          } = UU.measureText(pU);
          return UU.textBaseline = aU, EU
        },
        justifyLine: function(UU, pU, aU, EU, cU) {
          const XU = pU.trim(),
            dU = UU.measureText(XU).width,
            HU = XU.split(/\s+/).length - 1,
            sU = Math.floor((cU - dU) / aU);
          if (HU <= 0 || sU <= 0) return XU;
          const hU = Math.floor(sU / HU);
          let DU = sU - HU * hU,
            vU = [];
          for (let AU = 0; AU < hU; AU++) vU.push(EU);
          vU = vU.join("");
          return XU.replace(/\s+/g, (UU => {
            const pU = DU > 0 ? vU + EU : vU;
            return DU--, UU + pU
          }))
        }
      },
      jp = 256,
      ep = 1024,
      Qp = {
        width: 1,
        height: 7 / 8
      };

    function tp(UU, pU) {
      var aU;
      if (!pU.canSeePlayerWrittenText) return null;
      const {
        shared: cU,
        w: XU = 0,
        h: dU = 0
      } = UU, HU = !XU;
      let sU;
      if (HU) {
        var hU, DU;
        sU = null !== (hU = null === cU || void 0 === cU || null === (DU = cU.text) || void 0 === DU ? void 0 : DU.toString()) && void 0 !== hU ? hU : ""
      } else {
        if ("string" !== typeof(null === cU || void 0 === cU ? void 0 : cU.text)) return null;
        sU = cU.text
      }
      if ("" === sU.trim()) return null;
      const vU = null !== (aU = null === cU || void 0 === cU ? void 0 : cU.textSize) && void 0 !== aU ? aU : 0,
        AU = EU.c[vU].ingameFontSize;
      let nU = Qp,
        MU = jp;
      HU || (sU = (0, EU.t)(sU, vU, XU, dU), nU = (0, EU.A)(XU, dU), MU = Math.min(jp, ep / Math.max(nU.width, nU.height)));
      const KU = Math.round(MU * nU.width),
        VU = Math.round(MU * nU.height),
        bU = MU / jp,
        {
          charsPerLine: CU
        } = HU ? EU.c[vU] : (0, EU.C)(XU, dU, vU);
      sU = zp(sU, CU);
      const rU = !HU || Pp(sU);
      return {
        width: KU,
        height: VU,
        draw: UU => {
          ip.fontSize = AU * bU, ip.fontWeight = "bold", ip.font = "'Jetbrains Mono', monospace";
          let pU = rU ? ip.shrinkToFit(UU, sU, KU, VU, HU) : 1;
          const aU = (-10 - 7 * vU) * bU;
          let EU = sU;
          if (!HU && 1 === pU) {
            const cU = ip.evenEmojiRows(UU, sU, aU, KU, VU, CU);
            EU = cU.text, pU = cU.shrink
          }
          ip.fontSize = AU * bU * pU, ip.drawText(UU, EU, 0, aU * pU, KU, VU)
        }
      }
    }
    var Jp = aU(8573);
    const yp = {
      leaderboard: ""
    };

    function kp(UU, pU, aU) {
      var EU;
      const cU = (0, Jp.l)(UU.opts, yp),
        XU = (0, Jp.g)(cU, aU),
        dU = {
          top: (0, Jp.h)(cU, (0, Jp.m)(UU.top)),
          around: null !== (EU = UU.around) && void 0 !== EU ? EU : null,
          showPlayerText: pU.canSeePlayerWrittenText,
          localPlayerDbId: pU.localPlayerDbId
        };
      return {
        width: XU.pixelWidth,
        height: XU.pixelHeight,
        draw: UU => {
          const {
            a: pU,
            d: aU
          } = UU.getTransform();
          (0, Jp.d)(UU, Math.round(XU.pixelWidth * pU), Math.round(XU.pixelHeight * aU), XU, cU, dU)
        }
      }
    }
    var op = aU(42668),
      gp = aU(42582);
    const mp = 2048,
      wp = 256,
      Op = 10,
      Ua = 4,
      pa = 65536,
      aa = new TextDecoder;
    let Ea = op.t,
      ca = -1;
    const Xa = new Map,
      da = new Map;
    let Ha = 0;
    const sa = new TextEncoder;

    function ha(UU, pU) {
      const aU = sa.encode(JSON.stringify(pU)),
        EU = new Uint8Array(aU.length + 1);
      return EU[0] = UU, EU.set(aU, 1), EU
    }
    const Da = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        bs: null,
        hideNameSeed: null
      },
      va = [ha(gp.d.Nametag, Da), ha(gp.d.Nametag, {
        ...Da,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ha(gp.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...EU.c.map(((UU, pU) => ha(gp.d.Board, {
        shared: {
          text: "Ag",
          textSize: pU
        },
        w: 0,
        h: 0
      })))];

    function Aa(UU) {
      const pU = va.map((pU => la(pU, UU)));
      return Pa(va[0], Ra()), pU
    }

    function na(UU) {
      op.i.load().then((() => {
        if (UU()) return;
        const pU = "undefined" === typeof document ? (0, dU.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        pU && Aa(pU.canvas)
      }))
    }
    let Ma = op.y;

    function Ka() {
      Xa.clear(), da.clear()
    }

    function Va(UU, pU) {
      const aU = UU.get(pU);
      return void 0 !== aU && (UU.delete(pU), UU.set(pU, aU)), aU
    }

    function ba(UU, pU, aU) {
      UU.set(pU, aU), UU.size > wp && UU.delete(UU.keys().next().value)
    }

    function Ca(UU, pU) {
      const {
        rest: aU,
        health: EU
      } = kU(UU);
      let cU = Va(Xa, aU);
      return void 0 === cU && (cU = np(JSON.parse(UU), pU, Ea), ba(Xa, aU, cU)), {
        layout: cU,
        health: EU
      }
    }

    function ra(UU, pU, aU) {
      if (UU === gp.d.Nametag) {
        const {
          layout: UU,
          health: EU
        } = Ca(pU, aU);
        return UU && {
          width: UU.width,
          height: UU.height,
          draw: pU => {
            UU.draw(pU, EU)
          }
        }
      }
      if (UU === gp.d.MultilineText) {
        var EU;
        const UU = JSON.parse(pU),
          cU = JSON.stringify(null !== (EU = UU.box) && void 0 !== EU ? EU : null),
          XU = "number" === typeof UU.shown ? UU.shown : null;
        let dU = Va(da, cU);
        void 0 === dU && (dU = iU(UU.box, aU, Ea), ba(da, cU, dU));
        const HU = null === XU ? null : Math.min(Math.max(0, Math.floor(XU)), dU.chars),
          sU = dU;
        return {
          width: sU.width,
          height: sU.height,
          draw: UU => {
            sU.draw(UU, HU)
          }
        }
      }
      if (UU === gp.d.Board) return tp(JSON.parse(pU), Ea);
      if (UU === gp.d.Leaderboard) return kp(JSON.parse(pU), Ea, mp);
      throw new Error(`unknown text plane kind ${UU}`)
    }

    function Ta(UU, pU) {
      Ha < Op && (Ha++, console.warn(`[bloxd-wasm-client] ${UU}`, pU))
    }
    const fa = 2 ** Math.floor(Math.log2(mp));

    function Wa(UU) {
      const pU = 2 ** Math.ceil(Math.log2(UU));
      return Math.min(fa, pU - UU > UU - pU / 2 ? pU / 2 : pU)
    }

    function qa(UU, pU, aU, EU, cU) {
      const XU = Math.max(UU.width, aU),
        dU = Math.max(UU.height, EU),
        HU = cU || XU * dU > Math.max(Ua * aU * EU, pa),
        [sU, hU] = HU ? [aU, EU] : [XU, dU];
      sU === UU.width && hU === UU.height ? pU.clearRect(0, 0, sU, hU) : (UU.width = sU, UU.height = hU)
    }

    function la(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (UU.length < 2) return [0, 0];
        const sU = (0, dU.b)(pU);
        if (!sU) return [0, 0];
        const hU = Ma();
        hU !== ca && (ca = hU, Ka());
        const [DU] = UU, vU = aa.decode(UU.subarray(1));
        DU !== gp.d.Board && DU !== gp.d.Leaderboard || (Ea.boardDrawn(vU, DU === gp.d.Leaderboard), Ea.canSeePlayerWrittenText && Ea.glyphsShown(vU));
        const AU = DU === gp.d.Leaderboard && (0, XU.m)("boards") ? performance.now() : null;
        let nU;
        sU.save();
        try {
          nU = ra(DU, vU, sU)
        } finally {
          sU.restore()
        }
        if (null === nU || !(nU.width > 0 && nU.height > 0)) return [0, 0];
        const MU = Math.min(1, mp / nU.width, mp / nU.height),
          KU = UU => EU ? Wa(UU) : Math.min(mp, Math.ceil(UU * MU)),
          [VU, bU] = [KU(nU.width), KU(nU.height)];
        qa(pU, sU, VU, bU, aU), sU.save();
        try {
          const [UU, pU] = EU ? [VU / nU.width, bU / nU.height] : [MU, MU];
          1 === UU && 1 === pU || sU.scale(UU, pU), nU.draw(sU)
        } finally {
          sU.restore()
        }
        if (null !== AU) try {
          (0, cU.n)(vU, VU, bU, performance.now() - AU)
        } catch (HU) {
          Ta("could not count a leaderboard raster", HU)
        }
        return [VU, bU]
      } catch (HU) {
        Ta("could not raster a text plane", HU);
        try {
          pU.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function Ra() {
      return Ma() >>> 0
    }
    let Fa = null;

    function Pa(UU, pU) {
      try {
        if (pU !== Ra() || pU !== ca >>> 0) return null;
        if (Fa ??= (0, dU.f)(1, 1), !Fa) return null;
        const {
          layout: aU,
          health: EU
        } = Ca(aa.decode(UU.subarray(1)), Fa);
        if (!aU || aU.width > mp || aU.height > mp) return null;
        const cU = aU.bar(EU, Fa);
        return cU && Uint32Array.of(cU.top, cU.rows, cU.split, cU.fill, cU.back)
      } catch (aU) {
        return Ta("could not work out a health bar", aU), null
      }
    }
    la.barRows = Pa, la.textStamp = Ra
  },
  10594: (UU, pU, aU) => {
    function EU(UU) {
      let pU = XU[UU];
      const aU = UU.split(" ");
      if (aU.splice(aU.length - 2, 2), aU.length > 0) {
        const UU = aU.join(" "),
          EU = cU[UU];
        EU && (pU = EU)
      }
      return pU
    }
    aU.d(pU, {
      b: () => XU,
      c: () => EU
    });
    const cU = {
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
      XU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42664: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => KU,
      C: () => VU,
      G: () => lU,
      H: () => WU,
      J: () => qU,
      L: () => FU,
      c: () => cU,
      f: () => rU,
      j: () => dU,
      n: () => TU,
      p: () => RU,
      t: () => bU,
      u: () => PU,
      x: () => XU
    });
    var EU = aU(2708);
    const cU = [{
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

    function XU(UU) {
      return (0, EU.r)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function dU(UU, pU) {
      return vU(UU, cU[pU])
    }
    const HU = "\v",
      sU = `${HU}\n`;

    function hU(UU) {
      return UU.replaceAll(sU, "").replaceAll(HU, "")
    }
    const DU = 2;

    function vU(UU, pU) {
      let {
        numLines: aU,
        charsPerLine: EU
      } = pU;
      const cU = hU(UU);
      if (cU === UU || "" === cU.trim()) return ZU(cU, aU, EU, !1);
      const XU = UU => ZU(UU, 1 / 0, EU, !1).split("\n"),
        dU = UU.split(sU).map((UU => UU.replaceAll(HU, ""))).join(HU).split("\n").flatMap((UU => UU.includes(HU) ? UU.replaceAll(HU, sU) : XU(UU))).join("\n"),
        vU = dU.split("\n").map(hU),
        AU = XU(cU).length <= aU,
        nU = vU.length <= DU * aU && vU.every((UU => UU.length <= DU * EU));
      return AU && nU ? dU : ZU(cU, aU, EU, !1)
    }
    const AU = 7 / 8,
      nU = .25,
      MU = 8;

    function KU(UU, pU) {
      return {
        width: Math.min(UU, MU) - 2 * nU,
        height: Math.min(pU, MU) - 2 * nU
      }
    }

    function VU(UU, pU, aU) {
      const EU = KU(UU, pU),
        {
          numLines: XU,
          charsPerLine: dU
        } = cU[aU];
      return {
        numLines: Math.max(1, Math.floor(XU / AU * EU.height)),
        charsPerLine: Math.max(1, Math.floor(dU * EU.width))
      }
    }

    function bU(UU, pU, aU, EU) {
      return vU(UU, VU(aU, EU, pU))
    }
    const CU = Math.max(...cU.map(((UU, pU) => {
        const {
          numLines: aU,
          charsPerLine: EU
        } = VU(MU, MU, pU);
        return aU * (3 * EU + DU * sU.length)
      }))),
      rU = (Math.max(17e3, CU + 1e3), 32e3);

    function TU(UU) {
      return UU.slice(0, rU)
    }
    const fU = 512e3,
      WU = 64,
      qU = fU;

    function lU(UU) {
      const pU = Math.max(0, qU - UU);
      return Math.min(fU, pU)
    }

    function RU(UU, pU) {
      return UU.slice(0, lU(pU))
    }
    const FU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      DH: {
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

    function PU(UU, pU) {
      const {
        numLines: aU,
        charsPerLine: EU
      } = FU[pU];
      return ZU(UU, aU, EU, !1)
    }

    function IU(UU, pU) {
      var aU;
      return (null !== (aU = UU.codePointAt(pU)) && void 0 !== aU ? aU : 0) > 65535
    }

    function ZU(UU, pU, aU, EU, cU) {
      (cU || EU) && (UU = UU.slice(0, null !== cU && void 0 !== cU ? cU : pU * aU));
      const XU = UU.split("\n");
      if (XU.length > pU && XU.splice(pU, XU.length - pU), !EU)
        for (let dU = 0; dU < XU.length; dU++) {
          const UU = XU[dU];
          if (UU.length > aU) {
            const EU = aU > 1 && IU(UU, aU - 1) ? aU - 1 : aU;
            XU[dU] = UU.substring(0, EU), XU.length < pU && XU.splice(dU + 1, 0, UU.substring(EU))
          }
        }
      return XU.join("\n")
    }
  },
  42606: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => VU,
      j: () => KU,
      m: () => vU
    });
    var EU = aU(40494);
    const cU = !1,
      XU = 12e3,
      dU = 101,
      HU = EU.d,
      sU = (() => {
        const UU = (XU / 1e3) ** (1 / (dU - 2)),
          pU = 1e3 / HU,
          aU = [0, 0];
        for (let EU = 2; EU <= dU; EU++) aU.push(aU[EU - 1] + Math.round(pU * UU ** (EU - 2)) * HU);
        return aU
      })();

    function hU(UU) {
      return UU < dU ? sU[UU + 1] - sU[UU] : XU
    }

    function DU(UU) {
      return UU <= dU ? sU[Math.max(UU, 1)] : sU[dU] + (UU - dU) * XU
    }

    function vU(UU) {
      let pU;
      if (UU >= sU[dU]) pU = dU + Math.floor((UU - sU[dU]) / XU);
      else
        for (pU = 1; sU[pU + 1] <= UU;) pU++;
      return {
        level: pU,
        xpIntoLevel: UU - DU(pU),
        xpForNextLevel: hU(pU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function MU(UU) {
      var pU;
      return (null !== (pU = AU.findLast((pU => {
        let [, aU] = pU;
        return UU >= aU
      }))) && void 0 !== pU ? pU : AU[0])[0]
    }

    function KU(UU) {
      return nU[MU(UU)]
    }
    const VU = "trophy"
  },
  10591: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => cU
    });
    const EU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      cU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  },
  8705: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42688: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42693: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
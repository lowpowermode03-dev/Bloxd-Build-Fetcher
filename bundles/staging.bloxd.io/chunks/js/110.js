export const id = 110;
export const ids = [110, 292, 308];
export const modules = {
  7742: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => yV,
      l: () => MV,
      m: () => fV,
      o: () => LV,
      q: () => jV
    });
    var kV = FV(1837),
      iV = FV(7746);
    const lV = "skyblock_hub";

    function fV() {
      var VV;
      const GV = (0, kV.b)();
      return GV.gameNameWithVariation !== lV || null === GV.websocketUrl ? null : `${GV.websocketUrl} ${null!==(VV=GV.lobbyName)&&void 0!==VV?VV:""}`
    }
    const KV = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      yV = "other",
      IV = new Map;
    let dV = null,
      XV = new Map;

    function MV() {
      IV.clear(), dV = null
    }

    function LV(VV, GV, FV, kV) {
      var lV, MV;
      const LV = fV();
      if (null === LV) return;
      LV !== dV && (IV.clear(), dV = LV);
      const jV = (0, iV.n)(VV, {}),
        RV = "string" === typeof jV.opts ? jV.opts : null,
        eV = "string" === typeof jV.top ? jV.top : null,
        gV = JSON.stringify(null !== (lV = jV.around) && void 0 !== lV ? lV : null),
        YV = function(VV) {
          var GV;
          const FV = null === (GV = (0, iV.n)(VV, null)) || void 0 === GV ? void 0 : GV.leaderboard;
          return "string" === typeof FV ? FV : ""
        }(RV),
        wV = null !== (MV = KV.get(YV)) && void 0 !== MV ? MV : yV;
      let oV = XV.get(wV);
      void 0 === oV && (oV = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, XV.set(wV, oV)), oV.rasters++, oV.pixels += GV * FV, oV.ms += kV;
      const OV = IV.get(YV);
      void 0 === OV ? oV.first++ : OV.text === VV ? oV.same++ : OV.top !== eV ? oV.top++ : OV.around !== gV ? oV.around++ : oV.opts++, IV.set(YV, {
        text: VV,
        top: eV,
        around: gV
      })
    }

    function jV() {
      const VV = XV;
      return XV = new Map, VV
    }
  },
  41633: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      g: () => fV
    });
    var kV = FV(6319);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= FV.e(303).then((() => FV(41476))).then((VV => {
        let {
          ITEM_SPRITES: GV,
          ITEM_SPRITES_WITHOUT_FILE: FV,
          ITEM_FILES_WITHOUT_SPRITE: lV
        } = VV;
        iV = function(VV, GV, FV) {
          const iV = new Set,
            lV = (0, kV.B)(GV);
          let fV = 0;
          for (const [kV, KV] of VV.entries()) kV === lV[fV] ? fV++ : iV.add(KV);
          if ("" !== FV)
            for (const KV of FV.split(kV.w)) iV.add(KV);
          return iV
        }(GV.split(kV.w), FV, lV)
      }), (VV => {
        throw lV = null, VV
      })), lV
    }

    function KV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = iV) || void 0 === FV ? void 0 : FV.has(VV)) && void 0 !== GV && GV
    }
  },
  7746: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      g: () => jV,
      j: () => MV,
      n: () => dV,
      p: () => XV
    });
    var kV = FV(3972),
      iV = FV(169);
    const lV = 1024,
      fV = 1536,
      KV = 2 * kV.e + 1,
      yV = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      IV = 1.5;

    function dV(VV, GV, FV) {
      if ("string" !== typeof VV) return GV;
      try {
        const FV = JSON.parse(VV);
        return FV && "object" === typeof FV ? FV : GV
      } catch (kV) {
        return void 0 !== FV && console.error(`Couldn't parse ${FV}`, kV), GV
      }
    }

    function XV(VV) {
      return dV(VV, null, "a leaderboard's rows")
    }

    function MV(VV, GV) {
      var FV, kV;
      return null !== GV && void 0 !== GV ? GV : {
        status: null !== (FV = VV.status) && void 0 !== FV ? FV : "loading",
        entries: null !== (kV = VV.entries) && void 0 !== kV ? kV : []
      }
    }

    function LV(VV, GV) {
      return "number" === typeof VV && Number.isFinite(VV) && VV > 0 ? VV : GV
    }

    function jV(VV, GV) {
      const FV = LV(VV.size, 1);
      let kV = LV(VV.width, LV(2.5 * FV, 2.5)),
        iV = LV(VV.height, LV(3.75 * FV, 3.75));
      Number.isFinite(lV * iV / kV) && Number.isFinite(fV * kV / iV) || (kV = 2.5, iV = 3.75);
      const KV = iV / kV,
        yV = Math.max(1, Math.min(lV, GV / KV));
      return {
        width: kV,
        height: iV,
        layoutWidth: Math.max(lV, fV / KV),
        layoutHeight: Math.max(fV, lV * KV),
        pixelWidth: Math.round(yV),
        pixelHeight: Math.round(Math.max(1, Math.min(GV, yV * KV)))
      }
    }

    function RV(VV, GV, FV, fV, dV, XV) {
      VV.setTransform(1, 0, 0, 1, 0, 0), VV.fillStyle = iV.s.defaultNameTagBackground, VV.fillRect(0, 0, GV, FV), VV.scale(GV / fV.layoutWidth, FV / fV.layoutHeight), VV.translate((fV.layoutWidth - lV) / 2, 0),
        function(VV, GV, FV, lV) {
          var fV, dV, XV, MV;
          const {
            top: LV,
            around: jV,
            showPlayerText: RV,
            localPlayerDbId: YV
          } = FV, {
            whiteUiText: wV,
            grayUiText: oV,
            yellowUiText: OV
          } = iV.s;
          VV.textBaseline = "middle";
          const tV = function(GV, FV, kV, iV, lV, fV) {
              let KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              VV.font = `bold ${iV}px 'Jetbrains Mono', monospace`, VV.fillStyle = lV, VV.textAlign = KV;
              let yV = GV.replace(/[\r\n\t]/g, " ");
              if (VV.measureText(yV).width > fV) {
                for (; yV.length > 0 && VV.measureText(`${yV}\u2026`).width > fV;) yV = yV.slice(0, -1);
                yV += "\u2026"
              }
              VV.fillText(yV, FV, kV)
            },
            qV = GV => {
              VV.fillStyle = wV, VV.globalAlpha = .15, VV.fillRect(24, GV, 976, 2), VV.globalAlpha = 1
            },
            AV = null === YV ? null : (0, iV.$b)(YV),
            TV = VV => null !== AV && VV.playerHash === AV,
            cV = eV(LV.entries, kV.g),
            pV = "ready" === LV.status && cV.length > 0,
            aV = null === jV ? [] : eV(jV.entries, KV),
            BV = cV.some(TV),
            mV = null === jV ? null : function(VV) {
              const GV = VV;
              if (!GV || !Number.isFinite(GV.rank) || !Number.isFinite(GV.tied) || !Number.isFinite(GV.total)) return null;
              return GV
            }(jV.standing),
            DV = aV.find(TV),
            CV = cV.find(TV),
            UV = null === mV || void 0 === DV ? null : {
              value: DV.value,
              rank: mV.rank
            },
            JV = gV(cV, void 0 === CV || CV.value === (null === UV || void 0 === UV ? void 0 : UV.value) ? UV : null),
            EV = gV(aV, UV),
            uV = (VV, GV) => {
              const FV = VV.findIndex(TV);
              return FV >= 0 ? GV[FV] : null
            },
            rV = null !== (fV = null !== (dV = null === mV || void 0 === mV ? void 0 : mV.rank) && void 0 !== dV ? dV : uV(aV, EV)) && void 0 !== fV ? fV : uV(cV, JV);
          VV.font = "bold 34px 'Jetbrains Mono', monospace";
          const ZV = [...pV ? JV : [], ...BV ? [] : EV],
            WV = Math.min(280, Math.max(0, ...ZV.map((GV => VV.measureText(yV.format(GV)).width)))),
            vV = WV <= 80,
            SV = vV ? 80 : 32 + WV,
            PV = vV ? 148 : SV + 28,
            HV = 660 - PV;
          tV(`TOP ${kV.g}  /  ALL TIME`, 24, 52, 28, oV, 976), tV(RV ? String(null !== (XV = GV.title) && void 0 !== XV ? XV : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, wV, 976), tV("RANK", 32, 174, 28, oV, PV - 40), tV("PLAYER", PV, 174, 28, oV, HV), tV(RV ? String(null !== (MV = GV.scoreLabel) && void 0 !== MV ? MV : "Score").slice(0, 24) : "Score", 992, 174, 28, oV, 304, "right"), qV(202);
          const nV = (lV - 232) / (kV.g + IV + KV),
            xV = 208 + kV.g * nV,
            sV = xV + IV * nV,
            NV = (GV, FV, kV, iV) => {
              const lV = TV(GV);
              VV.fillStyle = lV ? OV : wV, VV.globalAlpha = lV ? .15 : iV ? .035 : 0, VV.fillRect(24, kV - nV / 2 + 1, 976, nV - 2), VV.globalAlpha = 1;
              const fV = lV ? OV : wV;
              tV(yV.format(FV), SV, kV, 34, fV, vV ? 80 : WV, vV ? "center" : "right"), tV(RV ? String(GV.name).slice(0, 64) : "Player", PV, kV, 34, fV, HV);
              const KV = yV.format(GV.value);
              tV(VV.measureText(KV).width > 304 ? GV.value.toExponential(6) : KV, 992, kV, 34, fV, 304, "right")
            };
          if (pV)
            for (const [kV, iV] of cV.entries()) NV(iV, JV[kV], 208 + (kV + .5) * nV, kV % 2 === 0);
          else {
            const VV = "error" === LV.status,
              GV = VV ? "Couldn't load leaderboard" : "ready" === LV.status ? "No scores yet" : "Loading leaderboard\u2026",
              FV = VV ? "Trying again shortly" : "ready" === LV.status ? "Be the first on the board!" : "Fetching the top players",
              kV = (208 + xV) / 2;
            tV(GV, 512, kV - 28, 40, VV ? iV.s.redUiText : wV, 960, "center"), tV(FV, 512, kV + 27, 30, oV, 960, "center")
          }
          const zV = xV + IV * nV / 2;
          if (null === rV) qV(zV);
          else {
            const GV = null === mV ? 0 : mV.tied - 1,
              FV = `YOUR RANK #${yV.format(rV)}${null===mV?"":` of ${yV.format(mV.total)}`}`;
            VV.font = "bold 36px 'Jetbrains Mono', monospace";
            const kV = Math.max(20, Math.min(36, Math.floor(34560 / VV.measureText(FV).width)));
            tV(FV, 512, zV - (GV > 0 ? 15 : 0), kV, OV, 960, "center"), GV > 0 && tV(`Tied with ${yV.format(GV)} other${1===GV?"":"s"}`, 512, zV + 24, 24, oV, 960, "center")
          }
          if (null === jV) return;
          const bV = sV + KV * nV / 2;
          if (BV) tV(`You're in the top ${kV.g}!`, 512, bV, 40, OV, 960, "center");
          else if (0 === aV.length) tV("You're not on this board yet", 512, bV, 34, oV, 960, "center");
          else
            for (const [kV, iV] of aV.entries()) NV(iV, EV[kV], sV + (kV + .5) * nV, kV % 2 === 0)
        }(VV, dV, XV, fV.layoutHeight)
    }

    function eV(VV, GV) {
      return Array.isArray(VV) ? VV.slice(0, GV).filter((VV => VV && Number.isFinite(VV.rank) && Number.isFinite(VV.value))) : []
    }

    function gV(VV, GV) {
      const FV = [];
      let kV = !1;
      return VV.forEach(((iV, lV) => {
        if (null !== GV && iV.value === GV.value) return void FV.push(GV.rank);
        const fV = lV > 0 && iV.value === VV[lV - 1].value;
        fV || (kV = 0 === lV && 1 !== iV.rank), FV.push(fV && !kV ? FV[lV - 1] : iV.rank)
      })), FV
    }
  },
  41548: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => tV,
      h: () => pV,
      l: () => aV,
      p: () => BV
    });
    var kV = FV(41553),
      iV = FV(10735),
      lV = FV(10825),
      fV = FV(41556),
      KV = FV(41559),
      yV = FV(41562),
      IV = FV(11174),
      dV = FV(11293),
      XV = FV(41566),
      MV = FV(11505),
      LV = FV(10590),
      jV = FV(11773),
      RV = FV(41575),
      eV = FV(41579),
      gV = FV(11797),
      YV = FV(41584),
      wV = FV(41590),
      oV = FV(169);
    const OV = {
        redTeam: lV.c,
        blueTeam: eV.i,
        greenTeam: wV.i,
        yellowTeam: gV.e,
        cyanTeam: yV.e,
        whiteTeam: LV.faPlus,
        pinkTeam: dV.e,
        grayTeam: XV.d,
        blackTeam: RV.f,
        orangeTeam: YV.g,
        lilacTeam: fV.g,
        purpleTeam: MV.i,
        magentaTeam: KV.f,
        brownTeam: kV.g,
        limeTeam: iV.faBolt,
        lightGrayTeam: IV.f,
        lightBlueTeam: jV.f
      },
      tV = Object.fromEntries(Object.values(OV).map((VV => [qV(VV), VV])));

    function qV(VV) {
      return `team-${VV.iconName}`
    }
    const AV = new Map;
    for (const [mV, DV] of Object.entries(OV)) {
      const VV = qV(DV),
        GV = oV.s[mV];
      GV && AV.set(GV.toLowerCase(), {
        icon: VV,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let TV = !1;
    const cV = new Set;

    function pV(VV) {
      if (VV !== TV) {
        TV = VV;
        for (const VV of cV) VV()
      }
    }

    function aV(VV) {
      var GV;
      return "string" === typeof VV && TV && null !== (GV = AV.get(VV.toLowerCase())) && void 0 !== GV ? GV : null
    }

    function BV(VV) {
      return cV.add(VV), () => {
        cV.delete(VV)
      }
    }
  },
  41538: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      f: () => IV,
      i: () => MV,
      l: () => XV,
      o: () => LV
    });
    var kV = FV(11903),
      iV = FV(9778),
      lV = FV(41541),
      fV = FV(1907);

    function KV(VV) {
      const [GV, FV, , , kV] = VV.icon;
      return {
        width: GV,
        height: FV,
        path: "string" === typeof kV ? kV : kV.join(" ")
      }
    }
    const yV = new Map([
      ["trophy", KV(kV.f)]
    ]);

    function IV(VV) {
      var GV;
      return null !== (GV = yV.get(VV)) && void 0 !== GV ? GV : null
    }
    const dV = new Set(iV.b.filter((VV => VV !== lV.c)));

    function XV(VV, GV) {
      return dV.has(VV) && !GV(VV)
    }

    function MV() {
      return void 0 !== (0, fV.j)("brands") && void 0 !== (0, fV.j)("solid")
    }

    function LV(VV) {
      const GV = (0, fV.h)(VV, (0, fV.k)(VV));
      return GV ? KV(GV) : null
    }
  },
  41607: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => yV,
      g: () => KV,
      j: () => IV
    });
    var kV = FV(2657);
    let iV = null,
      lV = 0;
    const fV = new Set;

    function KV() {
      return iV
    }

    function yV() {
      return lV
    }

    function IV(VV) {
      iV = VV, lV++, (0, kV.c)();
      for (const GV of fV) GV()
    }

    function dV(VV) {
      fV.add(VV)
    }
  },
  41630: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => KV
    });
    var kV = FV(41633);
    let iV = null,
      lV = null;

    function fV() {
      return iV ??= FV.e(85).then((() => FV(44587))).catch((VV => {
        throw iV = null, VV
      })), iV
    }

    function KV() {
      return lV ??= Promise.all([fV(), (0, kV.g)()]).then((VV => {
        let [GV] = VV;
        return GV
      }), (VV => {
        throw lV = null, VV
      })), lV
    }
  },
  41602: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => GG,
      f: () => yG,
      h: () => zV,
      i: () => hV,
      j: () => iG,
      m: () => QV,
      n: () => VG,
      q: () => XG,
      r: () => bV,
      u: () => sV
    });
    var kV = FV(7916),
      iV = FV(9784),
      lV = FV(39271),
      fV = FV(6317),
      KV = FV(6310),
      yV = FV(1907),
      IV = FV(41535),
      dV = FV(116),
      XV = FV(1628),
      MV = FV(41548),
      LV = FV(41607),
      jV = FV(169),
      RV = FV(41610);
    const eV = "Jetbrains Mono",
      gV = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      YV = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function wV(VV) {
      return VV.split(",").map((VV => {
        const [GV, FV = GV] = VV.slice(2).split("-");
        return [parseInt(GV, 16), parseInt(FV, 16)]
      }))
    }
    const oV = {
        latin: wV(gV),
        rest: wV(YV)
      },
      OV = new RegExp(`[${oV.rest.map((VV=>{let[GV,FV]=VV;return`\\u{${GV.toString(16)}}-\\u{${FV.toString(16)}}`})).join("")}]`, "u");

    function tV(VV) {
      return GV => {
        console.warn(`[bloxd-wasm-client] the text font's ${VV} file did not load`, GV)
      }
    }
    const qV = ["latin", "rest"];
    const AV = new Set,
      TV = new Set;
    let cV = !1;
    var pV = FV(41630),
      aV = FV(12210),
      BV = FV(11588),
      mV = FV(11783),
      DV = FV(11929),
      CV = FV(12049),
      UV = FV(12068),
      JV = FV(12082),
      EV = FV(41538);
    const uV = {
        youtube: aV.f,
        "person-military-pointing": BV.f,
        sparkle: mV.e,
        user: DV.f,
        wifi: CV.faWifi,
        wrench: UV.f,
        zap: JV.h,
        ...MV.e
      },
      rV = new Map(Object.entries(uV).map((VV => {
        let [GV, FV] = VV;
        return [GV, (0, EV.c)(FV)]
      })));
    let ZV = !1;
    const WV = new Set;
    const vV = 397,
      SV = 1,
      PV = {
        translate: VV => [VV],
        keyBindingText: VV => VV,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let HV = null,
      nV = 0,
      xV = "none";

    function sV() {
      return nV
    }
    const NV = new Set;

    function zV(VV) {
      return NV.add(VV), () => {
        NV.delete(VV)
      }
    }

    function bV() {
      nV++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (AV.clear(), TV.clear(), cV = !1, xV = "all") : "none" === xV && (xV = "notBoards");
      for (const VV of NV) VV()
    }(0, MV.p)((() => {
      bV(!1)
    })), (0, yV.r)((() => {
      (function() {
        const VV = ZV;
        return ZV = !1, VV
      })() && bV(!1)
    }));
    const hV = new class {
      constructor(VV) {
        this.loaded = VV, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(eV, `url(${(0,RV.h)()}) format("woff2")`, {
            unicodeRange: gV
          }).load().then((VV => {
            document.fonts.add(VV), this.land("latin")
          }), tV("Latin"));
          const VV = new FontFace(eV, `url(${(0,RV.j)()}) format("woff2")`, {
            unicodeRange: YV,
            display: "swap"
          });
          document.fonts.add(VV), VV.loaded.then((() => {
            this.land("rest")
          }), tV("rest")), this.rest = VV, this.restWanted && VV.load()
        }
        return this.latin
      }
      land(VV) {
        this.landed.add(VV), this.loaded(VV)
      }
      drawsWithout(VV, GV) {
        return !this.landed.has(VV) && ("latin" === VV || OV.test(GV) || GV.includes("\\u"))
      }
      loadRest() {
        var VV;
        this.restWanted || (this.restWanted = !0, null === (VV = this.rest) || void 0 === VV || VV.load())
      }
      async untilLoadedFor(VV) {
        await this.load(), this.loadFor(VV), await document.fonts.load(`16px '${eV}'`, VV).catch((GV => {
          console.warn("[bloxd-wasm-client] the text font did not load for", VV, GV)
        }))
      }
      loadFor(VV) {
        !this.restWanted && OV.test(VV) && this.loadRest()
      }
    }((VV => {
      bV(function(VV) {
        return AV.has(VV)
      }(VV))
    }));

    function QV(VV) {
      Object.assign(PV, VV), PV.loadsFontRest && hV.loadRest(), bV(!1)
    }

    function VG(VV) {
      if (VV === HV) return;
      const GV = HV;
      HV = VV,
        function(VV) {
          if (cV) return !0;
          const GV = VV.flatMap((VV => null === VV ? [] : [(0, jV.$b)(VV)]));
          for (const FV of TV)
            for (const VV of GV)
              if (FV.includes(VV)) return !0;
          return !1
        }([GV, VV]) && bV()
    }

    function GG(VV) {
      if ("none" === xV || null === VV) return;
      VV(vV, "all" === xV ? 0 : SV, new Uint8Array(0)) && (xV = "none")
    }
    const FG = new Map,
      kG = new Map;

    function iG() {
      kG.clear();
      for (const [VV, {
          image: GV
        }] of FG) null !== GV && kG.set(VV, GV);
      FG.clear(), bV(!1)
    }

    function lG(VV, GV, FV) {
      var kV;
      const iV = FV ? `${VV}#${FV.join(",")}` : VV,
        lV = FG.get(iV);
      if (lV) return lV.image;
      const fV = {
        image: null !== (kV = kG.get(iV)) && void 0 !== kV ? kV : null
      };
      return FG.set(iV, fV), GV().then((async VV => {
        if (null === VV) return null;
        const GV = new Image;
        GV.crossOrigin = "anonymous", GV.src = VV, await GV.decode();
        const kV = await createImageBitmap(GV);
        if (!FV) return kV;
        try {
          return function(VV, GV) {
            let [FV, kV, iV] = GV;
            const lV = (0, IV.d)(VV.width, VV.height),
              {
                canvas: fV
              } = lV;
            return lV.drawImage(VV, 0, 0), lV.globalCompositeOperation = "multiply", lV.fillStyle = `rgb(${FV}, ${kV}, ${iV})`, lV.fillRect(0, 0, fV.width, fV.height), lV.globalCompositeOperation = "destination-in", lV.drawImage(VV, 0, 0), fV
          }(kV, FV)
        } finally {
          kV.close()
        }
      })).then((VV => {
        FG.get(iV) === fV && kG.delete(iV), VV !== fV.image && (fV.image = VV, bV(!1))
      }), (GV => {
        console.warn(`[bloxd-wasm-client] text icon ${VV} did not load`, GV), FG.get(iV) === fV && (FG.delete(iV), kG.delete(iV), null !== fV.image && bV(!1))
      })), fV.image
    }(0, LV.d)(iG);
    const fG = new Set(kV.e),
      KG = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function yG() {
      (0, pV.f)().catch((() => {}))
    }

    function IG(VV) {
      return fG.has(VV) ? lG(`icon:${VV}`, (async () => {
        var GV, FV;
        return null !== (GV = null === (FV = (0, LV.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : (await (0, pV.e)()).ingameIconUrl(VV)
      })) : null
    }
    let dG = "unasked";
    const XG = {
      get canSeeRealPlayerNames() {
        return dV.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return dV.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return HV
      },
      shownPlayerName: VV => (0, XV.g)(VV, PV.hiddenNames),
      translate: (VV, GV) => {
        const FV = "object" === typeof GV && null !== GV ? GV : void 0;
        return PV.translate(VV, (0, XV.h)(FV, PV.hiddenNames))
      },
      keyBindingText: VV => PV.keyBindingText(VV),
      socialBadge: VV => PV.socialBadge(VV, PV.hiddenNames),
      iconImage: function(VV) {
        if (fG.has(VV)) return IG(VV);
        if ("unasked" === dG && (dG = "loading", (0, KV.f)().then((() => {
            dG = "in", bV(!1)
          }), (VV => {
            dG = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", VV)
          }))), "in" !== dG) return null;
        const GV = (0, fV.b)(VV),
          FV = void 0 === GV ? void 0 : (0, lV.itemTypeNameOf)(GV);
        if ("Gun" === FV) return null;
        const kV = (0, KV.c)(VV),
          yV = void 0 !== FV && KG.has(FV);
        if (yV && void 0 === kV) return null;
        const IV = void 0 !== GV && "GrayscaleArmour" === (0, lV.itemTypeOf)(GV) || Object.hasOwn(iV.b, VV),
          dV = null !== kV && void 0 !== kV ? kV : VV;
        return lG(yV ? `block:${dV}` : `item:${dV}`, (async () => {
          var VV, GV;
          const FV = (0, LV.g)(),
            kV = await (0, pV.f)();
          return null !== (VV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.textureUrl(dV)) && void 0 !== GV ? GV : kV.itemSpriteUrl(dV)) && void 0 !== VV ? VV : yV ? null : kV.notFoundUrl()
        }), IV ? (0, iV.d)(VV) : void 0)
      },
      effectImage: IG,
      rankIcon: function(VV) {
        const GV = rV.get(VV);
        if (GV) return GV;
        const FV = (0, EV.o)(VV);
        return FV ? (rV.set(VV, FV), FV) : ((0, EV.i)() ? WV.has(VV) || (WV.add(VV), console.warn(`[bloxd-wasm-client] unknown rank icon "${VV}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ZV = !0, null)
      },
      isItemName: VV => void 0 !== (0, fV.b)(VV),
      glyphsShown: VV => {
        hV.loadFor(VV)
      },
      boardDrawn: (VV, GV) => {
        ! function(VV, GV, FV) {
          for (const kV of qV) FV.drawsWithout(kV, VV) && AV.add(kV);
          !GV || cV || TV.has(VV) || (TV.add(VV), TV.size > 64 && (TV.clear(), cV = !0))
        }(VV, GV, hV)
      }
    }
  },
  41610: (VV, GV, FV) => {
    function kV() {
      return FV(41617)
    }

    function iV() {
      return FV(41624)
    }

    function lV(VV) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
    }
    FV.d(GV, {
      d: () => lV,
      h: () => kV,
      j: () => iV
    })
  },
  41527: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41531: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => WG,
      f: () => aG,
      i: () => DG
    });
    var kV = FV(41595),
      iV = FV(7742),
      lV = FV(1754),
      fV = FV(41535);
    const KV = 32;

    function yV(VV) {
      return Array.from(VV).length
    }

    function IV(VV) {
      const GV = [""];
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        kV = "";
      const iV = () => {
        GV.push(""), FV = 0, kV = ""
      };
      for (const lV of VV.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(lV)) iV();
        else if (/^\s+$/.test(lV)) kV += lV;
      else if (lV.length > 0) {
        const VV = Array.from(lV);
        FV > 0 && FV + kV.length + VV.length > KV && iV(), GV[GV.length - 1] += kV, FV += kV.length, kV = "";
        for (const kV of VV) FV >= KV && iV(), GV[GV.length - 1] += kV, FV++
      }
      return GV[GV.length - 1] += kV, GV
    }
    var dV = FV(448),
      XV = FV(481),
      MV = FV(2852),
      LV = FV(2849),
      jV = FV(41538);
    const RV = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      eV = 41;

    function gV(VV) {
      return (0, MV.p)(VV.size, VV.face)
    }

    function YV(VV) {
      return "object" === typeof VV && null !== VV
    }

    function wV(VV, GV) {
      const FV = "number" === typeof VV ? VV : "string" === typeof VV ? Number(VV.replace("px", "")) : NaN;
      return Number.isFinite(FV) && FV > 0 ? FV : GV
    }

    function oV(VV) {
      return YV(VV) ? VV : void 0
    }

    function OV(VV) {
      const GV = "number" === typeof VV ? dV.F[VV] : VV;
      return "string" === typeof GV && Object.hasOwn(dV.o, GV) ? dV.o[GV] : void 0
    }

    function tV(VV, GV) {
      return "string" === typeof VV ? VV : YV(VV) ? "string" === typeof VV.translationKey ? GV.translate(VV.translationKey, VV.params).map((VV => "string" === typeof VV ? VV : VV.icon)).join("") : "string" === typeof VV.entityName ? GV.shownPlayerName(VV.entityName) : "" : void 0 === VV || null === VV ? "" : String(VV)
    }

    function qV(VV, GV, FV, kV) {
      if (!Array.isArray(VV)) return [];
      const iV = [];
      for (const dV of VV) {
        var lV, fV, KV, yV, IV;
        if (YV(dV) && "chatTag" in dV) {
          iV.push({
            kind: "rank",
            rank: dV
          });
          continue
        }
        if (YV(dV) && "icon" in dV && !("mainRGB" in dV)) {
          const VV = oV(dV.style);
          iV.push({
            kind: "icon",
            icon: String(dV.icon),
            size: wV(null === VV || void 0 === VV ? void 0 : VV.fontSize, RV.DEFAULT_FONT_SIZE),
            colour: (0, XV.Oc)(VV),
            opacity: (0, MV.i)(null === VV || void 0 === VV ? void 0 : VV.opacity)
          });
          continue
        }
        if (YV(dV) && (0, XV.ac)(dV)) {
          const VV = dV;
          iV.push({
            kind: "bar",
            bar: VV,
            ...(0, MV.w)(VV, GV)
          });
          continue
        }
        let VV, LV;
        YV(dV) && (0, XV.Zb)(dV) ? (VV = FV.keyBindingText(String(dV.action)), LV = oV(dV.style)) : YV(dV) && "str" in dV ? (VV = dV.str, LV = oV(dV.style)) : (VV = dV, LV = YV(dV) && "entityName" in dV ? {
          color: (0, XV.Oc)(oV(dV.style))
        } : void 0);
        const jV = wV(null === (lV = LV) || void 0 === lV ? void 0 : lV.fontSize, GV),
          eV = null !== (fV = (0, XV.Oc)(LV)) && void 0 !== fV ? fV : kV,
          gV = {
            fontWeight: null === (KV = LV) || void 0 === KV ? void 0 : KV.fontWeight,
            fontStyle: null === (yV = LV) || void 0 === yV ? void 0 : yV.fontStyle
          },
          OV = (0, MV.i)(null === (IV = LV) || void 0 === IV ? void 0 : IV.opacity);
        if (YV(VV) && "string" === typeof VV.translationKey) {
          const GV = FV.translate(VV.translationKey, VV.params);
          if (GV.some((VV => "string" !== typeof VV))) {
            for (const VV of GV) iV.push("string" === typeof VV ? {
              kind: "text",
              text: VV,
              size: jV,
              colour: eV,
              face: gV,
              opacity: OV
            } : {
              kind: "icon",
              icon: VV.icon,
              size: jV,
              opacity: OV
            });
            continue
          }
        }
        iV.push({
          kind: "text",
          text: tV(VV, FV),
          size: jV,
          colour: eV,
          face: gV,
          opacity: OV
        })
      }
      return iV
    }

    function AV(VV) {
      return void 0 !== VV && "rank" !== VV.kind
    }

    function TV(VV, GV) {
      const FV = AV(VV),
        kV = AV(GV);
      return void 0 === VV && !kV || !FV && void 0 === GV ? 0 : FV !== kV ? .5 * RV.HORIZONTAL_PADDING : 0
    }

    function cV(VV) {
      return "bar" === VV.kind ? VV.height : "rank" === VV.kind ? RV.DEFAULT_FONT_SIZE : VV.size
    }

    function pV(VV, GV, FV) {
      return "icon" === VV.kind ? VV.size : "bar" === VV.kind ? VV.width : "rank" === VV.kind ? VV.rank.icon === dV.p ? LV.b + RV.HORIZONTAL_PADDING : function(VV, GV) {
        const FV = GV.rankIcon(VV.rank.icon);
        return FV ? eV * (FV.width / FV.height) : eV
      }(VV, FV) + RV.HORIZONTAL_PADDING : (FV.glyphsShown(VV.text), GV.font = gV(VV), GV.measureText(VV.text).width)
    }

    function aV(VV, GV, FV) {
      if (0 === VV.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let kV = 0;
      for (const fV of VV) kV = Math.max(kV, cV(fV));
      const iV = [];
      let lV = TV(void 0, VV[0]);
      for (let fV = 0; fV < VV.length; fV++) {
        const kV = lV;
        lV += pV(VV[fV], GV, FV), lV += TV(VV[fV], VV[fV + 1]), iV.push({
          x: kV,
          width: lV - kV
        })
      }
      return {
        width: lV,
        height: kV + RV.VERTICAL_PADDING,
        sizes: iV
      }
    }

    function BV(VV, GV, FV, kV, iV, lV, fV) {
      GV += TV(void 0, VV[0]);
      for (let KV = 0; KV < VV.length; KV++) {
        const yV = mV(VV[KV], GV, FV, kV, iV, lV, fV);
        GV += 0 === yV ? 0 : yV + TV(VV[KV], VV[KV + 1])
      }
    }

    function mV(VV, GV, FV, kV, iV, lV, fV, KV) {
      var yV;
      if ("icon" === VV.kind) {
        var IV;
        const kV = FV + RV.VERTICAL_PADDING / 2,
          KV = null !== (IV = VV.opacity) && void 0 !== IV ? IV : 1,
          yV = (0, jV.f)(VV.icon);
        var XV;
        if (yV) return CV(yV, GV, kV, VV.size, null !== (XV = VV.colour) && void 0 !== XV ? XV : "white", KV, iV), VV.size;
        if ((0, jV.l)(VV.icon, lV.isItemName)) {
          const FV = lV.rankIcon(VV.icon);
          var YV;
          if (FV) CV(FV, GV, kV, VV.size, null !== (YV = VV.colour) && void 0 !== YV ? YV : "white", KV, iV);
          return VV.size
        }
        const dV = lV.iconImage(VV.icon);
        return dV && fV.push({
          image: dV,
          x: GV,
          y: kV,
          size: VV.size,
          opacity: KV
        }), VV.size
      }
      if ("bar" === VV.kind) return (0, MV.s)(iV, VV.bar, {
        x: GV,
        y: FV + (kV - VV.height) / 2,
        width: VV.width,
        height: VV.height
      }), VV.width;
      if ("rank" === VV.kind) {
        const fV = null !== KV && void 0 !== KV ? KV : pV(VV, iV, lV);
        return function(VV, GV, FV, kV, iV, lV, fV) {
          var KV, yV;
          const {
            rank: IV
          } = VV;
          if (IV.icon === dV.p) return void(0, LV.f)(lV, GV, FV, kV, iV, ((VV, GV, FV, kV, iV, fV) => {
            UV(lV, VV, GV, FV, kV, iV, fV)
          }));
          lV.fillStyle = IV.mainRGB, lV.fillRect(GV, FV, kV, iV);
          const XV = fV.rankIcon(IV.icon);
          if (!XV) return;
          const MV = eV / XV.height,
            jV = GV + (kV - XV.width * MV) / 2,
            RV = FV + (iV - eV) / 2;
          UV(lV, new Path2D(XV.path), jV, RV, MV, (null === (KV = IV.nameTag) || void 0 === KV ? void 0 : KV.iconRGB) || "white", (null === (yV = IV.nameTag) || void 0 === yV ? void 0 : yV.iconShadowRGB) || "black")
        }(VV, GV, FV, fV, kV, iV, lV), fV
      }
      if (0 === VV.text.length) return 0;
      const wV = gV(VV);
      iV.font = wV;
      const oV = null !== KV && void 0 !== KV ? KV : iV.measureText(VV.text).width;
      return (0, MV.A)(iV, null !== (yV = VV.opacity) && void 0 !== yV ? yV : 1, (() => {
        var lV;
        ! function(VV, GV, FV, kV, iV, lV) {
          const fV = RV.TEXT_SHADOW_WIDTH;
          lV.font = kV, lV.fillStyle = "black";
          for (const KV of [-1, 1])
            for (const kV of [-1, 1]) lV.fillText(VV, GV + fV * KV, FV + fV * kV);
          lV.fillStyle = iV, lV.fillText(VV, GV, FV)
        }(VV.text, GV, FV + kV - RV.VERTICAL_PADDING + 5, wV, null !== (lV = VV.colour) && void 0 !== lV ? lV : "white", iV)
      })), oV
    }

    function DV(VV, GV) {
      for (const {
          image: FV,
          x: kV,
          y: iV,
          size: lV,
          opacity: fV
        }
        of VV) GV.imageSmoothingEnabled = !1, (0, MV.A)(GV, fV, (() => {
        GV.drawImage(FV, kV, iV, lV, lV)
      }))
    }

    function CV(VV, GV, FV, kV, iV, lV, fV) {
      const KV = kV / Math.max(VV.width, VV.height);
      (0, MV.A)(fV, lV, (() => {
        UV(fV, new Path2D(VV.path), GV + (kV - VV.width * KV) / 2, FV + (kV - VV.height * KV) / 2, KV, iV, "black")
      }))
    }

    function UV(VV, GV, FV, kV, iV, lV, fV) {
      const KV = RV.TEXT_SHADOW_WIDTH;
      for (const yV of [-1, 1])
        for (const lV of [-1, 1]) JV(VV, GV, FV + KV * yV, kV + KV * lV, iV, fV);
      JV(VV, GV, FV, kV, iV, lV)
    }

    function JV(VV, GV, FV, kV, iV, lV) {
      VV.save(), VV.translate(FV, kV), VV.scale(iV, iV), VV.fillStyle = lV, VV.fill(GV), VV.restore()
    }

    function EV(VV, GV, FV) {
      const kV = "object" === typeof VV && null !== VV ? VV : {},
        iV = function(VV, GV, FV) {
          if (!Array.isArray(VV) || 0 === VV.length) return [];
          const kV = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const lV of qV(VV, RV.DEFAULT_FONT_SIZE, FV)) {
            if ("text" !== lV.kind) {
              kV[kV.length - 1].items.push({
                content: lV,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === lV.text.length) continue;
            const VV = kV[kV.length - 1].items.reduce(((VV, GV) => VV + ("text" === GV.content.kind ? yV(GV.content.text) : GV.chars)), 0);
            IV(lV.text, VV).forEach(((VV, GV) => {
              GV > 0 && kV.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), VV.length > 0 && kV[kV.length - 1].items.push({
                content: {
                  ...lV,
                  text: VV
                },
                chars: VV.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let iV = RV.VERTICAL_PADDING / 2;
          for (const lV of kV) {
            if (0 === lV.items.length) continue;
            const {
              width: VV,
              height: kV,
              sizes: fV
            } = aV(lV.items.map((VV => VV.content)), GV, FV);
            lV.items.forEach(((VV, GV) => {
              VV.size = fV[GV]
            })), lV.width = VV, lV.height = kV, lV.y = iV, iV += kV + RV.LINE_SPACING
          }
          return kV
        }(kV.content, GV, FV);
      let lV = 0,
        fV = RV.VERTICAL_PADDING,
        KV = 0;
      for (const yV of iV) {
        lV = Math.max(lV, yV.width + 2 * RV.HORIZONTAL_PADDING), fV += yV.height + RV.LINE_SPACING;
        for (const VV of yV.items) KV += VV.chars
      }
      const dV = "string" === typeof kV.backgroundColor ? kV.backgroundColor : "#22283b";
      return {
        width: lV,
        height: fV,
        chars: KV,
        draw: (VV, GV) => {
          const kV = [];
          if (VV.fillStyle = dV, VV.fillRect(0, 0, lV, fV), null === GV)
            for (const lV of iV) lV.items.length > 0 && BV(lV.items.map((VV => VV.content)), 0, lV.y, lV.height, VV, FV, kV);
          else {
            let lV = 0;
            for (const fV of iV)
              for (const iV of fV.items) {
                if (lV >= GV) break;
                mV("text" === iV.content.kind ? {
                  ...iV.content,
                  text: iV.content.text.substring(0, GV - lV)
                } : iV.content, iV.size.x, fV.y, fV.height, VV, FV, kV, iV.size.width), lV += iV.chars
              }
          }
          DV(kV, VV)
        }
      }
    }
    var uV = FV(7916),
      rV = FV(1634),
      ZV = FV(2857);
    const WV = "#22283b",
      vV = "#1a1e2d",
      SV = 10,
      PV = 3,
      HV = 3;
    var nV = FV(2703),
      xV = FV(41548);
    const sV = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      NV = 64,
      zV = 69;

    function bV(VV) {
      return "object" !== typeof VV || null === VV || Array.isArray(VV) ? void 0 : VV
    }
    const hV = new Set(uV.e);

    function QV(VV, GV) {
      return "string" === typeof VV ? wV(VV, GV) : GV
    }

    function VG(VV) {
      return QV(VV.width, PV)
    }

    function GG(VV, GV) {
      var FV;
      const kV = null !== (FV = VV.applyTo) && void 0 !== FV ? FV : "both";
      return "both" === kV || kV === GV
    }

    function FG(VV) {
      const GV = VG(VV);
      return "glow" === VV.style ? GV * HV : Math.ceil(GV / 2) + 1
    }

    function kG(VV, GV, FV) {
      var kV, iV;
      const lV = null !== (kV = bV(VV.info)) && void 0 !== kV ? kV : {},
        fV = "string" === typeof VV.name ? VV.name : "",
        KV = lV.subtitle;
      if (Array.isArray(lV.content) && 0 === lV.content.length && !(Array.isArray(KV) && KV.length > 0)) return null;
      const yV = "number" === typeof VV.hideNameSeed ? VV.hideNameSeed : null,
        IV = "" === fV || !0 === VV.mesh ? fV : (0, rV.d)(fV, !FV.canSeeRealPlayerNames, yV);
      if (!IV && !lV.content) return null;
      const XV = "string" === typeof VV.colour ? VV.colour : "default",
        LV = Object.hasOwn(dV.B, XV) ? dV.B[XV] : void 0,
        jV = lV.content ? qV(lV.content, RV.DEFAULT_FONT_SIZE, FV, LV) : [{
          kind: "text",
          text: IV,
          size: RV.DEFAULT_FONT_SIZE,
          colour: LV
        }],
        eV = [],
        gV = "boolean" === typeof VV.player ? VV.player : Array.isArray(VV.ranks),
        YV = gV ? (0, xV.l)(lV.backgroundColor) : null;
      YV && eV.push({
        kind: "rank",
        rank: YV
      });
      for (const dV of Array.isArray(VV.ranks) ? VV.ranks : []) {
        const VV = OV(dV);
        null !== VV && void 0 !== VV && VV.nameTag && VV.visible && eV.push({
          kind: "rank",
          rank: VV
        })
      }
      eV.push(...jV);
      const wV = gV && "" !== fV ? FV.socialBadge(fV) : null;
      null !== wV && eV.push({
        kind: "rank",
        rank: nV.i[wV]
      }), "number" === typeof VV.By && eV.push({
        kind: "text",
        text: ` ${VV.By}m`,
        size: RV.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const oV = KV ? qV(KV, RV.DEFAULT_SUBTITLE_FONT_SIZE, FV) : null,
        tV = bV(lV.healthbar),
        AV = bV(lV.border),
        TV = Array.isArray(VV.effects) ? VV.effects.filter((VV => "string" === typeof VV && hV.has(VV))) : [],
        cV = "number" === typeof VV.health ? Math.max(0, Math.min(1, VV.health)) : null,
        pV = aV(eV, GV, FV),
        mV = aV(null !== oV && void 0 !== oV ? oV : [], GV, FV),
        CV = {
          width: RV.EFFECT_ICON_SIZE * TV.length,
          height: TV.length > 0 ? RV.EFFECT_ICON_SIZE : 0
        },
        UV = AV && GG(AV, "nametag") ? FG(AV) : 0,
        JV = QV(null === tV || void 0 === tV ? void 0 : tV.height, SV),
        EV = AV && GG(AV, "healthbar") ? FG(AV) : 0,
        uV = "never" === (null !== (iV = null === tV || void 0 === tV ? void 0 : tV.display) && void 0 !== iV ? iV : "onDamage") ? 0 : JV + EV,
        PV = Math.max(CV.height, UV),
        kG = Math.max(RV.VERTICAL_PADDING, uV, UV);
      let iG = Math.max(pV.width, mV.width, CV.width);
      if (AV) {
        const VV = FG(AV) + RV.HORIZONTAL_PADDING / 2;
        iG = Math.max(iG, Math.max(pV.width, mV.width) + RV.HORIZONTAL_PADDING + 2 * VV)
      }
      const lG = pV.height + mV.height + PV + kG,
        fG = pV.width + RV.HORIZONTAL_PADDING,
        KG = mV.width + RV.HORIZONTAL_PADDING,
        yG = Math.max(fG, KG),
        IG = (iG - yG) / 2,
        dG = Math.max(CV.height, UV);
      return {
        width: iG,
        height: lG,
        draw: VV => {
          const GV = [],
            kV = {
              x: IG,
              y: dG,
              width: yG,
              height: pV.height
            };
          if ((0, MV.t)(VV, lV.backgroundColor, kV, WV), BV(eV, (iG - fG) / 2 + RV.HORIZONTAL_PADDING / 2, dG, pV.height, VV, FV, GV), oV) {
            const kV = dG + pV.height,
              iV = {
                x: IG,
                y: kV,
                width: yG,
                height: mV.height
              };
            (0, MV.t)(VV, lV.subtitleBackgroundColor, iV, vV), BV(oV, (iG - KG) / 2 + RV.HORIZONTAL_PADDING / 2, kV, mV.height, VV, FV, GV)
          }
          let iV = null;
          if (null !== cV) {
            const GV = lG - JV - EV;
            null !== tV && void 0 !== tV && tV.backgroundColour && (VV.fillStyle = tV.backgroundColour, VV.fillRect(IG, GV, yG, JV)), VV.fillStyle = function(VV, GV) {
              const FV = null === VV || void 0 === VV ? void 0 : VV.foregroundColour;
              if ("string" === typeof FV) return FV;
              const kV = [...Array.isArray(FV) && FV.length > 0 ? FV : sV].sort(((VV, GV) => VV.healthFraction - GV.healthFraction)),
                iV = kV.find((VV => GV <= VV.healthFraction));
              return (null !== iV && void 0 !== iV ? iV : kV[kV.length - 1]).colour
            }(tV, cV), VV.fillRect(IG, GV, Math.round(yG * cV), JV), iV = {
              x: IG,
              y: GV,
              width: yG,
              height: JV
            }
          }
          if (AV) {
            const GV = [];
            GG(AV, "nametag") && GV.push({
              x: IG,
              y: dG,
              width: yG,
              height: pV.height + (oV ? mV.height : 0)
            }), iV && GG(AV, "healthbar") && GV.push(iV), GV.length > 0 && function(VV, GV, FV) {
              const kV = VG(GV),
                iV = kV / 2,
                lV = VV => VV.width > 0 && VV.height > 0,
                fV = FV.map((VV => ({
                  x: VV.x + iV,
                  y: VV.y + iV,
                  width: VV.width - kV,
                  height: VV.height - kV
                }))).filter(lV);
              if (0 === fV.length) return;
              const KV = GV => {
                const FV = GV.filter(lV);
                if (0 !== FV.length) {
                  VV.beginPath();
                  for (const GV of FV) VV.rect(GV.x, GV.y, GV.width, GV.height);
                  VV.stroke()
                }
              };
              if (VV.save(), (0, MV.z)(VV, "strokeStyle", (0, MV.l)(VV, GV.colour, (0, MV.h)(fV), "black"), "black"), VV.lineWidth = kV, VV.lineJoin = "round", "glow" === GV.style) {
                var yV;
                (0, MV.z)(VV, "shadowColor", null !== (yV = (0, ZV.c)(GV.colour)) && void 0 !== yV ? yV : "black", "black"), VV.shadowBlur = kV * HV, KV(fV), KV(fV)
              } else if ("double" === GV.style) {
                KV(fV);
                const VV = kV + 2;
                KV(fV.map((GV => ({
                  x: GV.x + VV,
                  y: GV.y + VV,
                  width: GV.width - 2 * VV,
                  height: GV.height - 2 * VV
                }))))
              } else KV(fV);
              VV.restore()
            }(VV, AV, GV)
          }
          DV(GV, VV);
          for (let lV = 0; lV < TV.length; lV++) {
            const GV = FV.effectImage(TV[lV]);
            GV && (VV.imageSmoothingEnabled = !1, VV.drawImage(GV, 5 + zV * lV, 5, NV, NV))
          }
        }
      }
    }
    var iG = FV(786);

    function lG(VV) {
      const GV = /(\d*\.?\d+)px/.exec(VV);
      return GV ? Number(GV[1]) : null
    }

    function fG(VV) {
      return VV.split(/[\s,]+/).pop()
    }
    let KG = !1;
    const yG = {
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
        drawText: function(VV, GV, kV, iV, lV, fV) {
          if (lV <= 0 || fV <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: KV,
            fontVariant: yV,
            fontWeight: IV,
            fontSize: dV,
            font: XV
          } = this, MV = [KV, yV, IV, `${dV}px`, XV].filter(Boolean).join(" "), LV = [
            [IV, `${dV}px`, fG(XV)].filter(Boolean).join(" "), `${dV}px sans-serif`
          ], jV = VV.font, RV = function(VV, GV, FV) {
            for (const kV of GV) {
              VV.font = kV;
              const GV = lG(VV.font),
                iV = fG(kV);
              if (null !== GV && Math.abs(GV - FV) <= .5 && VV.font.toLowerCase().includes(iV.toLowerCase())) return kV
            }
            return null
          }(VV, [MV, ...LV], dV);
          RV !== MV && function(VV, GV, kV) {
            KG || (KG = !0, Promise.resolve().then((() => FV(1699))).then((FV => {
              let {
                Mw: iV
              } = FV;
              iV(new Error("A canvas didn't take canvasTxt's font"), {
                font: VV,
                tX: GV,
                drawnWith: null !== kV && void 0 !== kV ? kV : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(MV, jV, RV);
          const eV = lG(VV.font);
          if (null === RV && null !== eV && eV > 0) {
            const FV = dV / eV;
            VV.save();
            try {
              return VV.scale(FV, FV), {
                height: this.drawLines(VV, GV, kV / FV, iV / FV, lV / FV, fV / FV, eV).height * FV
              }
            } finally {
              VV.restore()
            }
          }
          return this.drawLines(VV, GV, kV, iV, lV, fV, dV)
        },
        drawLines: function(VV, GV, FV, kV, iV, lV, fV) {
          const KV = FV + iV,
            yV = kV + lV;
          let IV, dV = kV + lV / 2 + fV / 2;
          "right" === this.align ? (IV = KV, VV.textAlign = "right") : "left" === this.align ? (IV = FV, VV.textAlign = "left") : (IV = FV + iV / 2, VV.textAlign = "center");
          for (const YV of GV) {
            VV.measureText(YV).width >= iV && (GV = GV.replace(YV, ""))
          }
          GV = (0, iG.M)(GV);
          const XV = [],
            MV = GV.split("\n"),
            LV = this.justify ? VV.measureText("\u200a").width : 0;
          MV.forEach((GV => {
            let FV = VV.measureText(GV).width;
            if (FV <= iV) XV.push(GV);
            else {
              let kV = GV;
              const lV = iV;
              let fV, KV, yV;
              for (FV = VV.measureText(kV).width; FV > lV;) {
                for (fV = 0, KV = 0, yV = ""; KV < lV;) fV++, yV = kV.substr(0, fV), KV = VV.measureText(yV).width;
                fV--, yV = yV.substr(0, fV);
                const GV = fV;
                if (" " !== kV.substr(fV, 1)) {
                  for (;
                    " " !== kV.substr(fV, 1) && 0 !== fV;) fV--;
                  0 === fV && (fV = GV), yV = kV.substr(0, fV)
                }
                yV = this.justify ? this.justifyLine(VV, yV, LV, "\u200a", iV) : yV, kV = kV.substr(fV), FV = VV.measureText(kV).width, XV.push(yV)
              }
              FV > 0 && XV.push(kV)
            }
          }));
          const jV = this.lineHeight ? this.lineHeight : this.getTextHeight(VV, GV),
            RV = jV * (XV.length - 1),
            eV = RV / 2;
          let gV = kV;
          "top" === this.vAlign ? dV = kV + fV : "bottom" === this.vAlign ? (dV = yV - RV, gV = yV) : (gV = kV + lV / 2, dV -= eV), XV.forEach((GV => {
            GV = GV.trim(), VV.fillText(GV, IV, dV), dV += jV
          })), this.debug && (VV.lineWidth = 3, VV.strokeStyle = "#00909e", VV.strokeRect(FV, kV, iV, lV), VV.lineWidth = 2, VV.strokeStyle = "#f6d743", VV.beginPath(), VV.moveTo(IV, kV), VV.lineTo(IV, yV), VV.stroke(), VV.strokeStyle = "#ff6363", VV.beginPath(), VV.moveTo(FV, gV), VV.lineTo(KV, gV), VV.stroke());
          return {
            height: RV + jV
          }
        },
        getTextHeight: function(VV, GV) {
          const FV = VV.textBaseline;
          VV.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: kV
          } = VV.measureText(GV);
          return VV.textBaseline = FV, kV
        },
        justifyLine: function(VV, GV, FV, kV, iV) {
          const lV = GV.trim(),
            fV = VV.measureText(lV).width,
            KV = lV.split(/\s+/).length - 1,
            yV = Math.floor((iV - fV) / FV);
          if (KV <= 0 || yV <= 0) return lV;
          const IV = Math.floor(yV / KV);
          let dV = yV - KV * IV,
            XV = [];
          for (let MV = 0; MV < IV; MV++) XV.push(kV);
          XV = XV.join("");
          return lV.replace(/\s+/g, (VV => {
            const GV = dV > 0 ? XV + kV : XV;
            return dV--, VV + GV
          }))
        }
      },
      IG = 256,
      dG = 1024,
      XG = {
        width: 1,
        height: 7 / 8
      };
    var MG = FV(7746);
    const LG = {
      leaderboard: ""
    };
    var jG = FV(41602),
      RG = FV(41527);
    const eG = 2048,
      gG = 256,
      YG = 10,
      wG = 4,
      oG = 65536,
      OG = new TextDecoder;
    let tG = jG.q,
      qG = -1;
    const AG = new Map,
      TG = new Map;
    let cG = 0;
    const pG = new TextEncoder;

    function aG(VV, GV) {
      const FV = pG.encode(JSON.stringify(GV)),
        kV = new Uint8Array(FV.length + 1);
      return kV[0] = VV, kV.set(FV, 1), kV
    }
    const BG = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        By: null,
        hideNameSeed: null
      },
      mG = [aG(RG.c.Nametag, BG), aG(RG.c.Nametag, {
        ...BG,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), aG(RG.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...kV.e.map(((VV, GV) => aG(RG.c.Board, {
        shared: {
          text: "Ag",
          textSize: GV
        },
        w: 0,
        h: 0
      })))];

    function DG(VV) {
      jG.i.load().then((() => {
        if (VV()) return;
        const GV = "undefined" === typeof document ? (0, fV.d)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var FV;
        GV && (FV = GV.canvas, mG.map((VV => WG(VV, FV))))
      }))
    }
    let CG = jG.u;

    function UG() {
      AG.clear(), TG.clear()
    }

    function JG(VV, GV) {
      const FV = VV.get(GV);
      return void 0 !== FV && (VV.delete(GV), VV.set(GV, FV)), FV
    }

    function EG(VV, GV, FV) {
      VV.set(GV, FV), VV.size > gG && VV.delete(VV.keys().next().value)
    }

    function uG(VV, GV, FV) {
      if (VV === RG.c.Nametag) {
        let VV = JG(AG, GV);
        return void 0 === VV && (VV = kG(JSON.parse(GV), FV, tG), EG(AG, GV, VV)), VV
      }
      if (VV === RG.c.MultilineText) {
        var iV;
        const VV = JSON.parse(GV),
          kV = JSON.stringify(null !== (iV = VV.box) && void 0 !== iV ? iV : null),
          lV = "number" === typeof VV.shown ? VV.shown : null;
        let fV = JG(TG, kV);
        void 0 === fV && (fV = EV(VV.box, FV, tG), EG(TG, kV, fV));
        const KV = null === lV ? null : Math.min(Math.max(0, Math.floor(lV)), fV.chars),
          yV = fV;
        return {
          width: yV.width,
          height: yV.height,
          draw: VV => {
            yV.draw(VV, KV)
          }
        }
      }
      if (VV === RG.c.Board) return function(VV, GV) {
        var FV;
        if (!GV.canSeePlayerWrittenText) return null;
        const {
          shared: iV,
          w: lV = 0,
          h: fV = 0
        } = VV, KV = !lV;
        let yV;
        if (KV) {
          var IV, dV;
          yV = null !== (IV = null === iV || void 0 === iV || null === (dV = iV.text) || void 0 === dV ? void 0 : dV.toString()) && void 0 !== IV ? IV : ""
        } else {
          if ("string" !== typeof(null === iV || void 0 === iV ? void 0 : iV.text)) return null;
          yV = iV.text
        }
        if ("" === yV.trim()) return null;
        const XV = null !== (FV = null === iV || void 0 === iV ? void 0 : iV.textSize) && void 0 !== FV ? FV : 0,
          MV = kV.e[XV].ingameFontSize;
        let LV = XG,
          jV = IG;
        KV || (yV = (0, kV.r)(yV, XV, lV, fV), LV = (0, kV.w)(lV, fV), jV = Math.min(IG, dG / Math.max(LV.width, LV.height)));
        const RV = Math.round(jV * LV.width),
          eV = Math.round(jV * LV.height),
          gV = jV / IG;
        return {
          width: RV,
          height: eV,
          draw: VV => {
            yG.fontSize = MV * gV, yG.fontWeight = "bold", yG.font = "'Jetbrains Mono', monospace", yG.drawText(VV, yV, 0, (-10 - 7 * XV) * gV, RV, eV)
          }
        }
      }(JSON.parse(GV), tG);
      if (VV === RG.c.Leaderboard) return function(VV, GV, FV) {
        var kV;
        const iV = (0, MG.n)(VV.opts, LG),
          lV = (0, MG.g)(iV, FV),
          fV = {
            top: (0, MG.j)(iV, (0, MG.p)(VV.top)),
            around: null !== (kV = VV.around) && void 0 !== kV ? kV : null,
            showPlayerText: GV.canSeePlayerWrittenText,
            localPlayerDbId: GV.localPlayerDbId
          };
        return {
          width: lV.pixelWidth,
          height: lV.pixelHeight,
          draw: VV => {
            const {
              a: GV,
              d: FV
            } = VV.getTransform();
            (0, MG.d)(VV, Math.round(lV.pixelWidth * GV), Math.round(lV.pixelHeight * FV), lV, iV, fV)
          }
        }
      }(JSON.parse(GV), tG, eG);
      throw new Error(`unknown text plane kind ${VV}`)
    }

    function rG(VV, GV) {
      cG < YG && (cG++, console.warn(`[bloxd-wasm-client] ${VV}`, GV))
    }
    const ZG = 2 ** Math.floor(Math.log2(eG));

    function WG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (VV.length < 2) return [0, 0];
        const yV = (0, fV.b)(GV);
        if (!yV) return [0, 0];
        const IV = CG();
        IV !== qG && (qG = IV, UG());
        const [dV] = VV, XV = OG.decode(VV.subarray(1));
        dV !== RG.c.Board && dV !== RG.c.Leaderboard || (tG.boardDrawn(XV, dV === RG.c.Leaderboard), tG.canSeePlayerWrittenText && tG.glyphsShown(XV));
        const MV = dV === RG.c.Leaderboard && (0, lV.o)("boards") ? performance.now() : null;
        let LV;
        yV.save();
        try {
          LV = uG(dV, XV, yV)
        } finally {
          yV.restore()
        }
        if (null === LV || !(LV.width > 0 && LV.height > 0)) return [0, 0];
        const jV = Math.min(1, eG / LV.width, eG / LV.height),
          RV = VV => kV ? function(VV) {
            const GV = 2 ** Math.ceil(Math.log2(VV));
            return Math.min(ZG, GV - VV > VV - GV / 2 ? GV / 2 : GV)
          }(VV) : Math.min(eG, Math.ceil(VV * jV)),
          [eV, gV] = [RV(LV.width), RV(LV.height)];
        ! function(VV, GV, FV, kV, iV) {
          const lV = Math.max(VV.width, FV),
            fV = Math.max(VV.height, kV),
            KV = iV || lV * fV > Math.max(wG * FV * kV, oG),
            [yV, IV] = KV ? [FV, kV] : [lV, fV];
          yV === VV.width && IV === VV.height ? GV.clearRect(0, 0, yV, IV) : (VV.width = yV, VV.height = IV)
        }(GV, yV, eV, gV, FV), yV.save();
        try {
          const [VV, GV] = kV ? [eV / LV.width, gV / LV.height] : [jV, jV];
          1 === VV && 1 === GV || yV.scale(VV, GV), LV.draw(yV)
        } finally {
          yV.restore()
        }
        if (null !== MV) try {
          (0, iV.o)(XV, eV, gV, performance.now() - MV)
        } catch (KV) {
          rG("could not count a leaderboard raster", KV)
        }
        return [eV, gV]
      } catch (KV) {
        rG("could not raster a text plane", KV);
        try {
          GV.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9784: (VV, GV, FV) => {
    function kV(VV) {
      let GV = lV[VV];
      const FV = VV.split(" ");
      if (FV.splice(FV.length - 2, 2), FV.length > 0) {
        const VV = FV.join(" "),
          kV = iV[VV];
        kV && (GV = kV)
      }
      return GV
    }
    FV.d(GV, {
      b: () => lV,
      d: () => kV
    });
    const iV = {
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
      lV = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41595: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => XV,
      E: () => wV,
      G: () => gV,
      K: () => YV,
      O: () => OV,
      e: () => iV,
      f: () => jV,
      i: () => fV,
      m: () => RV,
      p: () => oV,
      r: () => MV,
      t: () => tV,
      v: () => lV,
      w: () => dV
    });
    var kV = FV(2603);
    const iV = [{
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

    function lV(VV) {
      return (0, kV.p)(VV.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function fV(VV, GV) {
      const {
        numLines: FV,
        charsPerLine: kV
      } = iV[GV];
      return qV(VV, FV, kV, !1)
    }
    const KV = 7 / 8,
      yV = .25,
      IV = 8;

    function dV(VV, GV) {
      return {
        width: Math.min(VV, IV) - 2 * yV,
        height: Math.min(GV, IV) - 2 * yV
      }
    }

    function XV(VV, GV, FV) {
      const kV = dV(VV, GV),
        {
          numLines: lV,
          charsPerLine: fV
        } = iV[FV];
      return {
        numLines: Math.max(1, Math.floor(lV / KV * kV.height)),
        charsPerLine: Math.max(1, Math.floor(fV * kV.width))
      }
    }

    function MV(VV, GV, FV, kV) {
      const {
        numLines: iV,
        charsPerLine: lV
      } = XV(FV, kV, GV);
      return qV(VV, iV, lV, !1)
    }
    const LV = Math.max(...iV.map(((VV, GV) => {
        const {
          numLines: FV,
          charsPerLine: kV
        } = XV(IV, IV, GV);
        return FV * (3 * kV + 1)
      }))),
      jV = (Math.max(17e3, LV + 1e3), 32e3);

    function RV(VV) {
      return VV.slice(0, jV)
    }
    const eV = 512e3,
      gV = 64,
      YV = eV;

    function wV(VV) {
      const GV = Math.max(0, YV - VV);
      return Math.min(eV, GV)
    }

    function oV(VV, GV) {
      return VV.slice(0, wV(GV))
    }
    const OV = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Hf: {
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

    function tV(VV, GV) {
      const {
        numLines: FV,
        charsPerLine: kV
      } = OV[GV];
      return qV(VV, FV, kV, !1)
    }

    function qV(VV, GV, FV, kV, iV) {
      (iV || kV) && (VV = VV.slice(0, null !== iV && void 0 !== iV ? iV : GV * FV));
      const lV = VV.split("\n");
      if (lV.length > GV && lV.splice(GV, lV.length - GV), !kV)
        for (let fV = 0; fV < lV.length; fV++) {
          const VV = lV[fV];
          VV.length > FV && (lV[fV] = VV.substring(0, FV), lV.length < GV && lV.splice(fV + 1, 0, VV.substring(FV)))
        }
      return lV.join("\n")
    }
  },
  41541: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => RV,
      e: () => jV,
      h: () => XV
    });
    var kV = FV(39427);
    const iV = !1,
      lV = 12e3,
      fV = 101,
      KV = kV.d,
      yV = (() => {
        const VV = (lV / 1e3) ** (1 / (fV - 2)),
          GV = 1e3 / KV,
          FV = [0, 0];
        for (let kV = 2; kV <= fV; kV++) FV.push(FV[kV - 1] + Math.round(GV * VV ** (kV - 2)) * KV);
        return FV
      })();

    function IV(VV) {
      return VV < fV ? yV[VV + 1] - yV[VV] : lV
    }

    function dV(VV) {
      return VV <= fV ? yV[Math.max(VV, 1)] : yV[fV] + (VV - fV) * lV
    }

    function XV(VV) {
      let GV;
      if (VV >= yV[fV]) GV = fV + Math.floor((VV - yV[fV]) / lV);
      else
        for (GV = 1; yV[GV + 1] <= VV;) GV++;
      return {
        level: GV,
        xpIntoLevel: VV - dV(GV),
        xpForNextLevel: IV(GV)
      }
    }
    const MV = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LV = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jV(VV) {
      return LV[function(VV) {
        var GV;
        return (null !== (GV = MV.findLast((GV => {
          let [, FV] = GV;
          return VV >= FV
        }))) && void 0 !== GV ? GV : MV[0])[0]
      }(VV)]
    }
    const RV = "trophy"
  },
  9778: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => iV
    });
    const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  },
  7916: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41617: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41624: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
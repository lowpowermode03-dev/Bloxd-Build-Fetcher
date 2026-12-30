export const id = 113;
export const ids = [113, 296, 315];
export const modules = {
  8505: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => rK,
      e: () => vK,
      g: () => XK,
      j: () => sK,
      k: () => jK
    });
    var pK = iK(1787),
      aK = iK(8514);
    const AK = "skyblock_hub";

    function XK() {
      var KK;
      const wK = (0, pK.b)();
      return wK.gameNameWithVariation !== AK || null === wK.websocketUrl ? null : `${wK.websocketUrl} ${null!==(KK=wK.lobbyName)&&void 0!==KK?KK:""}`
    }
    const VK = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      rK = "other",
      QK = new Map;
    let WK = null,
      UK = new Map;

    function vK() {
      QK.clear(), WK = null
    }

    function sK(KK, wK, iK, pK) {
      var AK, vK;
      const sK = XK();
      if (null === sK) return;
      sK !== WK && (QK.clear(), WK = sK);
      const jK = (0, aK.m)(KK, {}),
        tK = "string" === typeof jK.opts ? jK.opts : null,
        RK = "string" === typeof jK.top ? jK.top : null,
        cK = JSON.stringify(null !== (AK = jK.around) && void 0 !== AK ? AK : null),
        PK = function(KK) {
          var wK;
          const iK = null === (wK = (0, aK.m)(KK, null)) || void 0 === wK ? void 0 : wK.leaderboard;
          return "string" === typeof iK ? iK : ""
        }(tK),
        uK = null !== (vK = VK.get(PK)) && void 0 !== vK ? vK : rK;
      let YK = UK.get(uK);
      void 0 === YK && (YK = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, UK.set(uK, YK)), YK.rasters++, YK.pixels += wK * iK, YK.ms += pK;
      const qK = QK.get(PK);
      void 0 === qK ? YK.first++ : qK.text === KK ? YK.same++ : qK.top !== RK ? YK.top++ : qK.around !== cK ? YK.around++ : YK.opts++, QK.set(PK, {
        text: KK,
        top: RK,
        around: cK
      })
    }

    function jK() {
      const KK = UK;
      return UK = new Map, KK
    }
  },
  42192: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      g: () => XK
    });
    var pK = iK(6927);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= iK.e(309).then((() => iK(42044))).then((KK => {
        let {
          ITEM_SPRITES: wK,
          ITEM_SPRITES_WITHOUT_FILE: iK,
          ITEM_FILES_WITHOUT_SPRITE: AK
        } = KK;
        aK = function(KK, wK, iK) {
          const aK = new Set,
            AK = (0, pK.w)(wK);
          let XK = 0;
          for (const [pK, VK] of KK.entries()) pK === AK[XK] ? XK++ : aK.add(VK);
          if ("" !== iK)
            for (const VK of iK.split(pK.u)) aK.add(VK);
          return aK
        }(wK.split(pK.u), iK, AK)
      }), (KK => {
        throw AK = null, KK
      })), AK
    }

    function VK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = aK) || void 0 === iK ? void 0 : iK.has(KK)) && void 0 !== wK && wK
    }
  },
  8514: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      i: () => jK,
      l: () => vK,
      m: () => WK,
      p: () => UK
    });
    var pK = iK(4738),
      aK = iK(146);
    const AK = 1024,
      XK = 1536,
      VK = 2 * pK.k + 1,
      rK = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      QK = 1.5;

    function WK(KK, wK, iK) {
      if ("string" !== typeof KK) return wK;
      try {
        const iK = JSON.parse(KK);
        return iK && "object" === typeof iK ? iK : wK
      } catch (pK) {
        return void 0 !== iK && console.error(`Couldn't parse ${iK}`, pK), wK
      }
    }

    function UK(KK) {
      return WK(KK, null, "a leaderboard's rows")
    }

    function vK(KK, wK) {
      var iK, pK;
      return null !== wK && void 0 !== wK ? wK : {
        status: null !== (iK = KK.status) && void 0 !== iK ? iK : "loading",
        entries: null !== (pK = KK.entries) && void 0 !== pK ? pK : []
      }
    }

    function sK(KK, wK) {
      return "number" === typeof KK && Number.isFinite(KK) && KK > 0 ? KK : wK
    }

    function jK(KK, wK) {
      const iK = sK(KK.size, 1);
      let pK = sK(KK.width, sK(2.5 * iK, 2.5)),
        aK = sK(KK.height, sK(3.75 * iK, 3.75));
      Number.isFinite(AK * aK / pK) && Number.isFinite(XK * pK / aK) || (pK = 2.5, aK = 3.75);
      const VK = aK / pK,
        rK = Math.max(1, Math.min(AK, wK / VK));
      return {
        width: pK,
        height: aK,
        layoutWidth: Math.max(AK, XK / VK),
        layoutHeight: Math.max(XK, AK * VK),
        pixelWidth: Math.round(rK),
        pixelHeight: Math.round(Math.max(1, Math.min(wK, rK * VK)))
      }
    }

    function tK(KK, wK, iK, XK, WK, UK) {
      KK.setTransform(1, 0, 0, 1, 0, 0), KK.fillStyle = aK.r.defaultNameTagBackground, KK.fillRect(0, 0, wK, iK), KK.scale(wK / XK.layoutWidth, iK / XK.layoutHeight), KK.translate((XK.layoutWidth - AK) / 2, 0),
        function(KK, wK, iK, AK) {
          var XK, WK, UK, vK;
          const {
            top: sK,
            around: jK,
            showPlayerText: tK,
            localPlayerDbId: PK
          } = iK, {
            whiteUiText: uK,
            grayUiText: YK,
            yellowUiText: qK
          } = aK.r;
          KK.textBaseline = "middle";
          const gK = function(wK, iK, pK, aK, AK, XK) {
              let VK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              KK.font = `bold ${aK}px 'Jetbrains Mono', monospace`, KK.fillStyle = AK, KK.textAlign = VK;
              let rK = wK.replace(/[\r\n\t]/g, " ");
              if (KK.measureText(rK).width > XK) {
                for (; rK.length > 0 && KK.measureText(`${rK}\u2026`).width > XK;) rK = rK.slice(0, -1);
                rK += "\u2026"
              }
              KK.fillText(rK, iK, pK)
            },
            IK = wK => {
              KK.fillStyle = uK, KK.globalAlpha = .15, KK.fillRect(24, wK, 976, 2), KK.globalAlpha = 1
            },
            LK = null === PK ? null : (0, aK.Wb)(PK),
            HK = KK => null !== LK && KK.playerHash === LK,
            hK = RK(sK.entries, pK.m),
            NK = "ready" === sK.status && hK.length > 0,
            bK = null === jK ? [] : RK(jK.entries, VK),
            CK = hK.some(HK),
            DK = null === jK ? null : function(KK) {
              const wK = KK;
              if (!wK || !Number.isFinite(wK.rank) || !Number.isFinite(wK.tied) || !Number.isFinite(wK.total)) return null;
              return wK
            }(jK.standing),
            JK = bK.find(HK),
            MK = hK.find(HK),
            OK = null === DK || void 0 === JK ? null : {
              value: JK.value,
              rank: DK.rank
            },
            dK = cK(hK, void 0 === MK || MK.value === (null === OK || void 0 === OK ? void 0 : OK.value) ? OK : null),
            fK = cK(bK, OK),
            eK = (KK, wK) => {
              const iK = KK.findIndex(HK);
              return iK >= 0 ? wK[iK] : null
            },
            oK = null !== (XK = null !== (WK = null === DK || void 0 === DK ? void 0 : DK.rank) && void 0 !== WK ? WK : eK(bK, fK)) && void 0 !== XK ? XK : eK(hK, dK);
          KK.font = "bold 34px 'Jetbrains Mono', monospace";
          const FK = [...NK ? dK : [], ...CK ? [] : fK],
            ZK = Math.min(280, Math.max(0, ...FK.map((wK => KK.measureText(rK.format(wK)).width)))),
            xK = ZK <= 80,
            yK = xK ? 80 : 32 + ZK,
            zK = xK ? 148 : yK + 28,
            SK = 660 - zK;
          gK(`TOP ${pK.m}  /  ALL TIME`, 24, 52, 28, YK, 976), gK(tK ? String(null !== (UK = wK.title) && void 0 !== UK ? UK : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, uK, 976), gK("RANK", 32, 174, 28, YK, zK - 40), gK("PLAYER", zK, 174, 28, YK, SK), gK(tK ? String(null !== (vK = wK.scoreLabel) && void 0 !== vK ? vK : "Score").slice(0, 24) : "Score", 992, 174, 28, YK, 304, "right"), IK(202);
          const mK = (AK - 232) / (pK.m + QK + VK),
            TK = 208 + pK.m * mK,
            GK = TK + QK * mK,
            EK = (wK, iK, pK, aK) => {
              const AK = HK(wK);
              KK.fillStyle = AK ? qK : uK, KK.globalAlpha = AK ? .15 : aK ? .035 : 0, KK.fillRect(24, pK - mK / 2 + 1, 976, mK - 2), KK.globalAlpha = 1;
              const XK = AK ? qK : uK;
              gK(rK.format(iK), yK, pK, 34, XK, xK ? 80 : ZK, xK ? "center" : "right"), gK(tK ? String(wK.name).slice(0, 64) : "Player", zK, pK, 34, XK, SK);
              const VK = rK.format(wK.value);
              gK(KK.measureText(VK).width > 304 ? wK.value.toExponential(6) : VK, 992, pK, 34, XK, 304, "right")
            };
          if (NK)
            for (const [pK, aK] of hK.entries()) EK(aK, dK[pK], 208 + (pK + .5) * mK, pK % 2 === 0);
          else {
            const KK = "error" === sK.status,
              wK = KK ? "Couldn't load leaderboard" : "ready" === sK.status ? "No scores yet" : "Loading leaderboard\u2026",
              iK = KK ? "Trying again shortly" : "ready" === sK.status ? "Be the first on the board!" : "Fetching the top players",
              pK = (208 + TK) / 2;
            gK(wK, 512, pK - 28, 40, KK ? aK.r.redUiText : uK, 960, "center"), gK(iK, 512, pK + 27, 30, YK, 960, "center")
          }
          const kK = TK + QK * mK / 2;
          if (null === oK) IK(kK);
          else {
            const wK = null === DK ? 0 : DK.tied - 1,
              iK = `YOUR RANK #${rK.format(oK)}${null===DK?"":` of ${rK.format(DK.total)}`}`;
            KK.font = "bold 36px 'Jetbrains Mono', monospace";
            const pK = Math.max(20, Math.min(36, Math.floor(34560 / KK.measureText(iK).width)));
            gK(iK, 512, kK - (wK > 0 ? 15 : 0), pK, qK, 960, "center"), wK > 0 && gK(`Tied with ${rK.format(wK)} other${1===wK?"":"s"}`, 512, kK + 24, 24, YK, 960, "center")
          }
          if (null === jK) return;
          const lK = GK + VK * mK / 2;
          if (CK) gK(`You're in the top ${pK.m}!`, 512, lK, 40, qK, 960, "center");
          else if (0 === bK.length) gK("You're not on this board yet", 512, lK, 34, YK, 960, "center");
          else
            for (const [pK, aK] of bK.entries()) EK(aK, fK[pK], GK + (pK + .5) * mK, pK % 2 === 0)
        }(KK, WK, UK, XK.layoutHeight)
    }

    function RK(KK, wK) {
      return Array.isArray(KK) ? KK.slice(0, wK).filter((KK => KK && Number.isFinite(KK.rank) && Number.isFinite(KK.value))) : []
    }

    function cK(KK, wK) {
      const iK = [];
      let pK = !1;
      return KK.forEach(((aK, AK) => {
        if (null !== wK && aK.value === wK.value) return void iK.push(wK.rank);
        const XK = AK > 0 && aK.value === KK[AK - 1].value;
        XK || (pK = 0 === AK && 1 !== aK.rank), iK.push(XK && !pK ? iK[AK - 1] : aK.rank)
      })), iK
    }
  },
  42105: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => gK,
      f: () => NK,
      h: () => bK,
      i: () => CK
    });
    var pK = iK(42108),
      aK = iK(11592),
      AK = iK(11674),
      XK = iK(42113),
      VK = iK(42117),
      rK = iK(42121),
      QK = iK(12030),
      WK = iK(12177),
      UK = iK(42124),
      vK = iK(12432),
      sK = iK(11426),
      jK = iK(12712),
      tK = iK(42127),
      RK = iK(42133),
      cK = iK(12743),
      PK = iK(42139),
      uK = iK(42144),
      YK = iK(146);
    const qK = {
        redTeam: AK.e,
        blueTeam: RK.f,
        greenTeam: uK.f,
        yellowTeam: cK.g,
        cyanTeam: rK.g,
        whiteTeam: sK.faPlus,
        pinkTeam: WK.f,
        grayTeam: UK.d,
        blackTeam: tK.d,
        orangeTeam: PK.c,
        lilacTeam: XK.c,
        purpleTeam: vK.c,
        magentaTeam: VK.d,
        brownTeam: pK.e,
        limeTeam: aK.faBolt,
        lightGrayTeam: QK.c,
        lightBlueTeam: jK.h
      },
      gK = Object.fromEntries(Object.values(qK).map((KK => [IK(KK), KK])));

    function IK(KK) {
      return `team-${KK.iconName}`
    }
    const LK = new Map;
    for (const [DK, JK] of Object.entries(qK)) {
      const KK = IK(JK),
        wK = YK.r[DK];
      wK && LK.set(wK.toLowerCase(), {
        icon: KK,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let HK = !1;
    const hK = new Set;

    function NK(KK) {
      if (KK !== HK) {
        HK = KK;
        for (const KK of hK) KK()
      }
    }

    function bK(KK) {
      var wK;
      return "string" === typeof KK && HK && null !== (wK = LK.get(KK.toLowerCase())) && void 0 !== wK ? wK : null
    }

    function CK(KK) {
      return hK.add(KK), () => {
        hK.delete(KK)
      }
    }
  },
  42096: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => QK,
      d: () => vK,
      e: () => UK,
      h: () => sK
    });
    var pK = iK(12838),
      aK = iK(10577),
      AK = iK(42099),
      XK = iK(1899);

    function VK(KK) {
      const [wK, iK, , , pK] = KK.icon;
      return {
        width: wK,
        height: iK,
        path: "string" === typeof pK ? pK : pK.join(" ")
      }
    }
    const rK = new Map([
      ["trophy", VK(pK.i)]
    ]);

    function QK(KK) {
      var wK;
      return null !== (wK = rK.get(KK)) && void 0 !== wK ? wK : null
    }
    const WK = new Set(aK.c.filter((KK => KK !== AK.d)));

    function UK(KK, wK) {
      return WK.has(KK) && !wK(KK)
    }

    function vK() {
      return void 0 !== (0, XK.g)("brands") && void 0 !== (0, XK.g)("solid")
    }

    function sK(KK) {
      const wK = (0, XK.e)(KK, (0, XK.h)(KK));
      return wK ? VK(wK) : null
    }
  },
  42161: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => rK,
      l: () => VK,
      o: () => QK
    });
    var pK = iK(2751);
    let aK = null,
      AK = 0;
    const XK = new Set;

    function VK() {
      return aK
    }

    function rK() {
      return AK
    }

    function QK(KK) {
      aK = KK, AK++, (0, pK.b)();
      for (const wK of XK) wK()
    }

    function WK(KK) {
      XK.add(KK)
    }
  },
  42187: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      d: () => VK
    });
    var pK = iK(42192);
    let aK = null,
      AK = null;

    function XK() {
      return aK ??= iK.e(87).then((() => iK(45065))).catch((KK => {
        throw aK = null, KK
      })), aK
    }

    function VK() {
      return AK ??= Promise.all([XK(), (0, pK.g)()]).then((KK => {
        let [wK] = KK;
        return wK
      }), (KK => {
        throw AK = null, KK
      })), AK
    }
  },
  42159: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => ww,
      f: () => rw,
      j: () => kK,
      m: () => nK,
      q: () => aw,
      u: () => BK,
      y: () => Kw,
      C: () => Uw,
      G: () => lK,
      K: () => GK
    });
    var pK = iK(8681),
      aK = iK(10580),
      AK = iK(39822),
      XK = iK(6918),
      VK = iK(6916),
      rK = iK(1899),
      QK = iK(42090),
      WK = iK(96),
      UK = iK(1552),
      vK = iK(42105),
      sK = iK(42161),
      jK = iK(146),
      tK = iK(42168);
    const RK = "Jetbrains Mono",
      cK = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      PK = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function uK(KK) {
      return KK.split(",").map((KK => {
        const [wK, iK = wK] = KK.slice(2).split("-");
        return [parseInt(wK, 16), parseInt(iK, 16)]
      }))
    }
    const YK = {
        latin: uK(cK),
        rest: uK(PK)
      },
      qK = new RegExp(`[${YK.rest.map((KK=>{let[wK,iK]=KK;return`\\u{${wK.toString(16)}}-\\u{${iK.toString(16)}}`})).join("")}]`, "u");

    function gK(KK) {
      return wK => {
        console.warn(`[bloxd-wasm-client] the text font's ${KK} file did not load`, wK)
      }
    }
    const IK = ["latin", "rest"];
    const LK = new Set,
      HK = new Set;
    let hK = !1;
    var NK = iK(42187),
      bK = iK(13161),
      CK = iK(12537),
      DK = iK(12725),
      JK = iK(12855),
      MK = iK(12988),
      OK = iK(13003),
      dK = iK(13026),
      fK = iK(42096);
    const eK = {
        youtube: bK.h,
        "person-military-pointing": CK.e,
        sparkle: DK.f,
        user: JK.g,
        wifi: MK.faWifi,
        wrench: OK.h,
        zap: dK.f,
        ...vK.d
      },
      oK = new Map(Object.entries(eK).map((KK => {
        let [wK, iK] = KK;
        return [wK, (0, fK.b)(iK)]
      })));
    let FK = !1;
    const ZK = new Set;
    const xK = 397,
      yK = 1,
      zK = {
        translate: KK => [KK],
        keyBindingText: KK => KK,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let SK = null,
      mK = 0,
      TK = "none";

    function GK() {
      return mK
    }
    const EK = new Set;

    function kK(KK) {
      return EK.add(KK), () => {
        EK.delete(KK)
      }
    }

    function lK() {
      mK++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (LK.clear(), HK.clear(), hK = !1, TK = "all") : "none" === TK && (TK = "notBoards");
      for (const KK of EK) KK()
    }(0, vK.i)((() => {
      lK(!1)
    })), (0, rK.p)((() => {
      (function() {
        const KK = FK;
        return FK = !1, KK
      })() && lK(!1)
    }));
    const nK = new class {
      constructor(KK) {
        this.loaded = KK, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(RK, `url(${(0,tK.i)()}) format("woff2")`, {
            unicodeRange: cK
          }).load().then((KK => {
            document.fonts.add(KK), this.land("latin")
          }), gK("Latin"));
          const KK = new FontFace(RK, `url(${(0,tK.k)()}) format("woff2")`, {
            unicodeRange: PK,
            display: "swap"
          });
          document.fonts.add(KK), KK.loaded.then((() => {
            this.land("rest")
          }), gK("rest")), this.rest = KK, this.restWanted && KK.load()
        }
        return this.latin
      }
      land(KK) {
        this.landed.add(KK), this.loaded(KK)
      }
      drawsWithout(KK, wK) {
        return !this.landed.has(KK) && ("latin" === KK || qK.test(wK) || wK.includes("\\u"))
      }
      loadRest() {
        var KK;
        this.restWanted || (this.restWanted = !0, null === (KK = this.rest) || void 0 === KK || KK.load())
      }
      async untilLoadedFor(KK) {
        await this.load(), this.loadFor(KK), await document.fonts.load(`16px '${RK}'`, KK).catch((wK => {
          console.warn("[bloxd-wasm-client] the text font did not load for", KK, wK)
        }))
      }
      loadFor(KK) {
        !this.restWanted && qK.test(KK) && this.loadRest()
      }
    }((KK => {
      lK(function(KK) {
        return LK.has(KK)
      }(KK))
    }));

    function BK(KK) {
      Object.assign(zK, KK), zK.loadsFontRest && nK.loadRest(), lK(!1)
    }

    function Kw(KK) {
      if (KK === SK) return;
      const wK = SK;
      SK = KK,
        function(KK) {
          if (hK) return !0;
          const wK = KK.flatMap((KK => null === KK ? [] : [(0, jK.Wb)(KK)]));
          for (const iK of HK)
            for (const KK of wK)
              if (iK.includes(KK)) return !0;
          return !1
        }([wK, KK]) && lK()
    }

    function ww(KK) {
      if ("none" === TK || null === KK) return;
      KK(xK, "all" === TK ? 0 : yK, new Uint8Array(0)) && (TK = "none")
    }
    const iw = new Map,
      pw = new Map;

    function aw() {
      pw.clear();
      for (const [KK, {
          image: wK
        }] of iw) null !== wK && pw.set(KK, wK);
      iw.clear(), lK(!1)
    }

    function Aw(KK, wK, iK) {
      var pK;
      const aK = iK ? `${KK}#${iK.join(",")}` : KK,
        AK = iw.get(aK);
      if (AK) return AK.image;
      const XK = {
        image: null !== (pK = pw.get(aK)) && void 0 !== pK ? pK : null
      };
      return iw.set(aK, XK), wK().then((async KK => {
        if (null === KK) return null;
        const wK = new Image;
        wK.crossOrigin = "anonymous", wK.src = KK, await wK.decode();
        const pK = await createImageBitmap(wK);
        if (!iK) return pK;
        try {
          return function(KK, wK) {
            let [iK, pK, aK] = wK;
            const AK = (0, QK.g)(KK.width, KK.height),
              {
                canvas: XK
              } = AK;
            return AK.drawImage(KK, 0, 0), AK.globalCompositeOperation = "multiply", AK.fillStyle = `rgb(${iK}, ${pK}, ${aK})`, AK.fillRect(0, 0, XK.width, XK.height), AK.globalCompositeOperation = "destination-in", AK.drawImage(KK, 0, 0), XK
          }(pK, iK)
        } finally {
          pK.close()
        }
      })).then((KK => {
        iw.get(aK) === XK && pw.delete(aK), KK !== XK.image && (XK.image = KK, lK(!1))
      }), (wK => {
        console.warn(`[bloxd-wasm-client] text icon ${KK} did not load`, wK), iw.get(aK) === XK && (iw.delete(aK), pw.delete(aK), null !== XK.image && lK(!1))
      })), XK.image
    }(0, sK.d)(aw);
    const Xw = new Set(pK.d),
      Vw = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function rw() {
      (0, NK.d)().catch((() => {}))
    }

    function Qw(KK) {
      return Xw.has(KK) ? Aw(`icon:${KK}`, (async () => {
        var wK, iK;
        return null !== (wK = null === (iK = (0, sK.l)()) || void 0 === iK ? void 0 : iK.textureUrl(KK)) && void 0 !== wK ? wK : (await (0, NK.c)()).ingameIconUrl(KK)
      })) : null
    }
    let Ww = "unasked";
    const Uw = {
      get canSeeRealPlayerNames() {
        return WK.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return WK.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return SK
      },
      shownPlayerName: KK => (0, UK.g)(KK, zK.hiddenNames),
      translate: (KK, wK) => {
        const iK = "object" === typeof wK && null !== wK ? wK : void 0;
        return zK.translate(KK, (0, UK.k)(iK, zK.hiddenNames))
      },
      keyBindingText: KK => zK.keyBindingText(KK),
      socialBadge: KK => zK.socialBadge(KK, zK.hiddenNames),
      iconImage: function(KK) {
        if (Xw.has(KK)) return Qw(KK);
        if ("unasked" === Ww && (Ww = "loading", (0, VK.e)().then((() => {
            Ww = "in", lK(!1)
          }), (KK => {
            Ww = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", KK)
          }))), "in" !== Ww) return null;
        const wK = (0, XK.b)(KK),
          iK = void 0 === wK ? void 0 : (0, AK.itemTypeNameOf)(wK);
        if ("Gun" === iK) return null;
        const pK = (0, VK.c)(KK),
          rK = void 0 !== iK && Vw.has(iK);
        if (rK && void 0 === pK) return null;
        const QK = void 0 !== wK && "GrayscaleArmour" === (0, AK.itemTypeOf)(wK) || Object.hasOwn(aK.c, KK),
          WK = null !== pK && void 0 !== pK ? pK : KK;
        return Aw(rK ? `block:${WK}` : `item:${WK}`, (async () => {
          var KK, wK;
          const iK = (0, sK.l)(),
            pK = await (0, NK.d)();
          return null !== (KK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.textureUrl(WK)) && void 0 !== wK ? wK : pK.itemSpriteUrl(WK)) && void 0 !== KK ? KK : rK ? null : pK.notFoundUrl()
        }), QK ? (0, aK.d)(KK) : void 0)
      },
      effectImage: Qw,
      rankIcon: function(KK) {
        const wK = oK.get(KK);
        if (wK) return wK;
        const iK = (0, fK.h)(KK);
        return iK ? (oK.set(KK, iK), iK) : ((0, fK.d)() ? ZK.has(KK) || (ZK.add(KK), console.warn(`[bloxd-wasm-client] unknown rank icon "${KK}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : FK = !0, null)
      },
      isItemName: KK => void 0 !== (0, XK.b)(KK),
      glyphsShown: KK => {
        nK.loadFor(KK)
      },
      boardDrawn: (KK, wK) => {
        ! function(KK, wK, iK) {
          for (const pK of IK) iK.drawsWithout(pK, KK) && LK.add(pK);
          !wK || hK || HK.has(KK) || (HK.add(KK), HK.size > 64 && (HK.clear(), hK = !0))
        }(KK, wK, nK)
      }
    }
  },
  42168: (KK, wK, iK) => {
    function pK() {
      return iK(42176)
    }

    function aK() {
      return iK(42182)
    }

    function AK(KK) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(KK)
    }
    iK.d(wK, {
      e: () => AK,
      i: () => pK,
      k: () => aK
    })
  },
  42080: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42084: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => Ew,
      h: () => fw,
      i: () => Fw
    });
    var pK = iK(42153),
      aK = iK(8505),
      AK = iK(2373),
      XK = iK(42090);
    const VK = 32;

    function rK(KK) {
      return Array.from(KK).length
    }

    function QK(KK) {
      const wK = [""];
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pK = "";
      const aK = () => {
        wK.push(""), iK = 0, pK = ""
      };
      for (const AK of KK.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(AK)) aK();
        else if (/^\s+$/.test(AK)) pK += AK;
      else if (AK.length > 0) {
        const KK = Array.from(AK);
        iK > 0 && iK + pK.length + KK.length > VK && aK(), wK[wK.length - 1] += pK, iK += pK.length, pK = "";
        for (const pK of KK) iK >= VK && aK(), wK[wK.length - 1] += pK, iK++
      }
      return wK[wK.length - 1] += pK, wK
    }
    var WK = iK(407),
      UK = iK(438),
      vK = iK(2951),
      sK = iK(2942),
      jK = iK(42096);
    const tK = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      RK = 41;

    function cK(KK) {
      return (0, vK.h)(KK.size, KK.face)
    }

    function PK(KK) {
      return "object" === typeof KK && null !== KK
    }

    function uK(KK, wK) {
      const iK = "number" === typeof KK ? KK : "string" === typeof KK ? Number(KK.replace("px", "")) : NaN;
      return Number.isFinite(iK) && iK > 0 ? iK : wK
    }

    function YK(KK) {
      return PK(KK) ? KK : void 0
    }

    function qK(KK) {
      const wK = "number" === typeof KK ? WK.u[KK] : KK;
      return "string" === typeof wK && Object.hasOwn(WK.k, wK) ? WK.k[wK] : void 0
    }

    function gK(KK, wK) {
      return "string" === typeof KK ? KK : PK(KK) ? "string" === typeof KK.translationKey ? wK.translate(KK.translationKey, KK.params).map((KK => "string" === typeof KK ? KK : KK.icon)).join("") : "string" === typeof KK.entityName ? wK.shownPlayerName(KK.entityName) : "" : void 0 === KK || null === KK ? "" : String(KK)
    }

    function IK(KK, wK, iK, pK) {
      if (!Array.isArray(KK)) return [];
      const aK = [];
      for (const WK of KK) {
        var AK, XK, VK, rK, QK;
        if (PK(WK) && "chatTag" in WK) {
          aK.push({
            kind: "rank",
            rank: WK
          });
          continue
        }
        if (PK(WK) && "icon" in WK && !("mainRGB" in WK)) {
          const KK = YK(WK.style);
          aK.push({
            kind: "icon",
            icon: String(WK.icon),
            size: uK(null === KK || void 0 === KK ? void 0 : KK.fontSize, tK.DEFAULT_FONT_SIZE),
            colour: (0, UK.Hc)(KK),
            opacity: (0, vK.e)(null === KK || void 0 === KK ? void 0 : KK.opacity)
          });
          continue
        }
        if (PK(WK) && (0, UK.ec)(WK)) {
          const KK = WK;
          aK.push({
            kind: "bar",
            bar: KK,
            ...(0, vK.q)(KK, wK)
          });
          continue
        }
        let KK, sK;
        PK(WK) && (0, UK.ac)(WK) ? (KK = iK.keyBindingText(String(WK.action)), sK = YK(WK.style)) : PK(WK) && "str" in WK ? (KK = WK.str, sK = YK(WK.style)) : (KK = WK, sK = PK(WK) && "entityName" in WK ? {
          color: (0, UK.Hc)(YK(WK.style))
        } : void 0);
        const jK = uK(null === (AK = sK) || void 0 === AK ? void 0 : AK.fontSize, wK),
          RK = null !== (XK = (0, UK.Hc)(sK)) && void 0 !== XK ? XK : pK,
          cK = {
            fontWeight: null === (VK = sK) || void 0 === VK ? void 0 : VK.fontWeight,
            fontStyle: null === (rK = sK) || void 0 === rK ? void 0 : rK.fontStyle
          },
          qK = (0, vK.e)(null === (QK = sK) || void 0 === QK ? void 0 : QK.opacity);
        if (PK(KK) && "string" === typeof KK.translationKey) {
          const wK = iK.translate(KK.translationKey, KK.params);
          if (wK.some((KK => "string" !== typeof KK))) {
            for (const KK of wK) aK.push("string" === typeof KK ? {
              kind: "text",
              text: KK,
              size: jK,
              colour: RK,
              face: cK,
              opacity: qK
            } : {
              kind: "icon",
              icon: KK.icon,
              size: jK,
              opacity: qK
            });
            continue
          }
        }
        aK.push({
          kind: "text",
          text: gK(KK, iK),
          size: jK,
          colour: RK,
          face: cK,
          opacity: qK
        })
      }
      return aK
    }

    function LK(KK) {
      return void 0 !== KK && "rank" !== KK.kind
    }

    function HK(KK, wK) {
      const iK = LK(KK),
        pK = LK(wK);
      return void 0 === KK && !pK || !iK && void 0 === wK ? 0 : iK !== pK ? .5 * tK.HORIZONTAL_PADDING : 0
    }

    function hK(KK) {
      return "bar" === KK.kind ? KK.height : "rank" === KK.kind ? tK.DEFAULT_FONT_SIZE : KK.size
    }

    function NK(KK, wK, iK) {
      return "icon" === KK.kind ? KK.size : "bar" === KK.kind ? KK.width : "rank" === KK.kind ? KK.rank.icon === WK.n ? sK.b + tK.HORIZONTAL_PADDING : function(KK, wK) {
        const iK = wK.rankIcon(KK.rank.icon);
        return iK ? RK * (iK.width / iK.height) : RK
      }(KK, iK) + tK.HORIZONTAL_PADDING : (iK.glyphsShown(KK.text), wK.font = cK(KK), wK.measureText(KK.text).width)
    }

    function bK(KK, wK, iK) {
      if (0 === KK.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let pK = 0;
      for (const XK of KK) pK = Math.max(pK, hK(XK));
      const aK = [];
      let AK = HK(void 0, KK[0]);
      for (let XK = 0; XK < KK.length; XK++) {
        const pK = AK;
        AK += NK(KK[XK], wK, iK), AK += HK(KK[XK], KK[XK + 1]), aK.push({
          x: pK,
          width: AK - pK
        })
      }
      return {
        width: AK,
        height: pK + tK.VERTICAL_PADDING,
        sizes: aK
      }
    }

    function CK(KK, wK, iK, pK, aK, AK, XK) {
      wK += HK(void 0, KK[0]);
      for (let VK = 0; VK < KK.length; VK++) {
        const rK = DK(KK[VK], wK, iK, pK, aK, AK, XK);
        wK += 0 === rK ? 0 : rK + HK(KK[VK], KK[VK + 1])
      }
    }

    function DK(KK, wK, iK, pK, aK, AK, XK, VK) {
      var rK;
      if ("icon" === KK.kind) {
        var QK;
        const pK = iK + tK.VERTICAL_PADDING / 2,
          VK = null !== (QK = KK.opacity) && void 0 !== QK ? QK : 1,
          rK = (0, jK.c)(KK.icon);
        var UK;
        if (rK) return dK(rK, wK, pK, KK.size, null !== (UK = KK.colour) && void 0 !== UK ? UK : "white", VK, aK), KK.size;
        if ((0, jK.e)(KK.icon, AK.isItemName)) {
          const iK = AK.rankIcon(KK.icon);
          var PK;
          if (iK) dK(iK, wK, pK, KK.size, null !== (PK = KK.colour) && void 0 !== PK ? PK : "white", VK, aK);
          return KK.size
        }
        const WK = AK.iconImage(KK.icon);
        return WK && XK.push({
          image: WK,
          x: wK,
          y: pK,
          size: KK.size,
          opacity: VK
        }), KK.size
      }
      if ("bar" === KK.kind) return (0, vK.l)(aK, KK.bar, {
        x: wK,
        y: iK + (pK - KK.height) / 2,
        width: KK.width,
        height: KK.height
      }), KK.width;
      if ("rank" === KK.kind) {
        const XK = null !== VK && void 0 !== VK ? VK : NK(KK, aK, AK);
        return function(KK, wK, iK, pK, aK, AK, XK) {
          var VK, rK;
          const {
            rank: QK
          } = KK;
          if (QK.icon === WK.n) return void(0, sK.h)(AK, wK, iK, pK, aK, ((KK, wK, iK, pK, aK, XK) => {
            fK(AK, KK, wK, iK, pK, aK, XK)
          }));
          AK.fillStyle = QK.mainRGB, AK.fillRect(wK, iK, pK, aK);
          const UK = XK.rankIcon(QK.icon);
          if (!UK) return;
          const vK = RK / UK.height,
            jK = wK + (pK - UK.width * vK) / 2,
            tK = iK + (aK - RK) / 2;
          fK(AK, new Path2D(UK.path), jK, tK, vK, (null === (VK = QK.nameTag) || void 0 === VK ? void 0 : VK.iconRGB) || "white", (null === (rK = QK.nameTag) || void 0 === rK ? void 0 : rK.iconShadowRGB) || "black")
        }(KK, wK, iK, XK, pK, aK, AK), XK
      }
      if (0 === KK.text.length) return 0;
      const uK = cK(KK);
      aK.font = uK;
      const YK = null !== VK && void 0 !== VK ? VK : aK.measureText(KK.text).width;
      return (0, vK.x)(aK, null !== (rK = KK.opacity) && void 0 !== rK ? rK : 1, (() => {
        var AK;
        ! function(KK, wK, iK, pK, aK, AK) {
          const XK = tK.TEXT_SHADOW_WIDTH;
          AK.font = pK, AK.fillStyle = "black";
          for (const VK of [-1, 1])
            for (const pK of [-1, 1]) AK.fillText(KK, wK + XK * VK, iK + XK * pK);
          AK.fillStyle = aK, AK.fillText(KK, wK, iK)
        }(KK.text, wK, JK(iK, pK), uK, null !== (AK = KK.colour) && void 0 !== AK ? AK : "white", aK)
      })), YK
    }

    function JK(KK, wK) {
      return KK + wK - tK.VERTICAL_PADDING + 5
    }

    function MK(KK, wK, iK, pK) {
      const aK = JK(wK, iK);
      let AK = wK + iK;
      for (const XK of KK) "text" === XK.kind && XK.text.length > 0 && (pK.font = cK(XK), AK = Math.max(AK, aK + Math.ceil(pK.measureText(XK.text).actualBoundingBoxDescent) + tK.TEXT_SHADOW_WIDTH + 1));
      return AK
    }

    function OK(KK, wK) {
      for (const {
          image: iK,
          x: pK,
          y: aK,
          size: AK,
          opacity: XK
        }
        of KK) wK.imageSmoothingEnabled = !1, (0, vK.x)(wK, XK, (() => {
        wK.drawImage(iK, pK, aK, AK, AK)
      }))
    }

    function dK(KK, wK, iK, pK, aK, AK, XK) {
      const VK = pK / Math.max(KK.width, KK.height);
      (0, vK.x)(XK, AK, (() => {
        fK(XK, new Path2D(KK.path), wK + (pK - KK.width * VK) / 2, iK + (pK - KK.height * VK) / 2, VK, aK, "black")
      }))
    }

    function fK(KK, wK, iK, pK, aK, AK, XK) {
      const VK = tK.TEXT_SHADOW_WIDTH;
      for (const rK of [-1, 1])
        for (const AK of [-1, 1]) eK(KK, wK, iK + VK * rK, pK + VK * AK, aK, XK);
      eK(KK, wK, iK, pK, aK, AK)
    }

    function eK(KK, wK, iK, pK, aK, AK) {
      KK.save(), KK.translate(iK, pK), KK.scale(aK, aK), KK.fillStyle = AK, KK.fill(wK), KK.restore()
    }

    function oK(KK, wK, iK) {
      const pK = "object" === typeof KK && null !== KK ? KK : {},
        aK = function(KK, wK, iK) {
          if (!Array.isArray(KK) || 0 === KK.length) return [];
          const pK = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const AK of IK(KK, tK.DEFAULT_FONT_SIZE, iK)) {
            if ("text" !== AK.kind) {
              pK[pK.length - 1].items.push({
                content: AK,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === AK.text.length) continue;
            const KK = pK[pK.length - 1].items.reduce(((KK, wK) => KK + ("text" === wK.content.kind ? rK(wK.content.text) : wK.chars)), 0);
            QK(AK.text, KK).forEach(((KK, wK) => {
              wK > 0 && pK.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), KK.length > 0 && pK[pK.length - 1].items.push({
                content: {
                  ...AK,
                  text: KK
                },
                chars: KK.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let aK = tK.VERTICAL_PADDING / 2;
          for (const AK of pK) {
            if (0 === AK.items.length) continue;
            const {
              width: KK,
              height: pK,
              sizes: XK
            } = bK(AK.items.map((KK => KK.content)), wK, iK);
            AK.items.forEach(((KK, wK) => {
              KK.size = XK[wK]
            })), AK.width = KK, AK.height = pK, AK.y = aK, aK += pK + tK.LINE_SPACING
          }
          return pK
        }(pK.content, wK, iK);
      let AK = 0,
        XK = tK.VERTICAL_PADDING,
        VK = 0;
      for (const rK of aK) {
        AK = Math.max(AK, rK.width + 2 * tK.HORIZONTAL_PADDING), XK += rK.height + tK.LINE_SPACING;
        for (const KK of rK.items) VK += KK.chars
      }
      const WK = "string" === typeof pK.backgroundColor ? pK.backgroundColor : "#22283b";
      return {
        width: AK,
        height: XK,
        chars: VK,
        draw: (KK, wK) => {
          const pK = [];
          if (KK.fillStyle = WK, KK.fillRect(0, 0, AK, XK), null === wK)
            for (const AK of aK) AK.items.length > 0 && CK(AK.items.map((KK => KK.content)), 0, AK.y, AK.height, KK, iK, pK);
          else {
            let AK = 0;
            for (const XK of aK)
              for (const aK of XK.items) {
                if (AK >= wK) break;
                DK("text" === aK.content.kind ? {
                  ...aK.content,
                  text: aK.content.text.substring(0, wK - AK)
                } : aK.content, aK.size.x, XK.y, XK.height, KK, iK, pK, aK.size.width), AK += aK.chars
              }
          }
          OK(pK, KK)
        }
      }
    }
    const FK = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function ZK(KK, wK) {
      const iK = null === KK || void 0 === KK ? void 0 : KK.foregroundColour;
      if ("string" === typeof iK) return iK;
      const pK = [...Array.isArray(iK) && iK.length > 0 ? iK : FK].sort(((KK, wK) => KK.healthFraction - wK.healthFraction)),
        aK = pK.find((KK => wK <= KK.healthFraction));
      return (null !== aK && void 0 !== aK ? aK : pK[pK.length - 1]).colour
    }

    function xK(KK, wK) {
      const iK = ["#000000", "#ffffff"].map((iK => (wK.fillStyle = iK, wK.fillStyle = KK, wK.fillStyle)));
      return iK[0] === iK[1] && /^#[0-9a-f]{6}$/.test(iK[0]) ? parseInt(`${iK[0].slice(1)}ff`, 16) : null
    }

    function yK(KK) {
      return "number" === typeof KK ? Math.max(0, Math.min(1, KK)) : null
    }
    const zK = '],"health":';
    var SK = iK(8681),
      mK = iK(1561),
      TK = iK(2953);
    const GK = "#22283b",
      EK = "#1a1e2d",
      kK = 10,
      lK = 3,
      nK = 3;
    var BK = iK(2809),
      Kw = iK(42105);
    const ww = 64,
      iw = 69;

    function pw(KK) {
      return "object" !== typeof KK || null === KK || Array.isArray(KK) ? void 0 : KK
    }
    const aw = new Set(SK.d);

    function Aw(KK, wK) {
      return "string" === typeof KK ? uK(KK, wK) : wK
    }

    function Xw(KK) {
      return Aw(KK.width, lK)
    }

    function Vw(KK, wK) {
      var iK;
      const pK = null !== (iK = KK.applyTo) && void 0 !== iK ? iK : "both";
      return "both" === pK || pK === wK
    }

    function rw(KK) {
      const wK = Xw(KK);
      return "glow" === KK.style ? wK * nK : Math.ceil(wK / 2) + 1
    }

    function Qw(KK, wK, iK) {
      var pK, aK;
      const AK = null !== (pK = pw(KK.info)) && void 0 !== pK ? pK : {},
        XK = "string" === typeof KK.name ? KK.name : "",
        VK = AK.subtitle;
      if (Array.isArray(AK.content) && 0 === AK.content.length && !(Array.isArray(VK) && VK.length > 0)) return null;
      const rK = "number" === typeof KK.hideNameSeed ? KK.hideNameSeed : null,
        QK = "" === XK || !0 === KK.mesh ? XK : (0, mK.c)(XK, !iK.canSeeRealPlayerNames, rK);
      if (!QK && !AK.content) return null;
      const UK = "string" === typeof KK.colour ? KK.colour : "default",
        sK = Object.hasOwn(WK.s, UK) ? WK.s[UK] : void 0,
        jK = AK.content ? IK(AK.content, tK.DEFAULT_FONT_SIZE, iK, sK) : [{
          kind: "text",
          text: QK,
          size: tK.DEFAULT_FONT_SIZE,
          colour: sK
        }],
        RK = [],
        cK = "boolean" === typeof KK.player ? KK.player : Array.isArray(KK.ranks),
        PK = cK ? (0, Kw.h)(AK.backgroundColor) : null;
      PK && RK.push({
        kind: "rank",
        rank: PK
      });
      for (const WK of Array.isArray(KK.ranks) ? KK.ranks : []) {
        const KK = qK(WK);
        null !== KK && void 0 !== KK && KK.nameTag && KK.visible && RK.push({
          kind: "rank",
          rank: KK
        })
      }
      RK.push(...jK);
      const uK = cK && "" !== XK ? iK.socialBadge(XK) : null;
      null !== uK && RK.push({
        kind: "rank",
        rank: BK.h[uK]
      }), "number" === typeof KK.DV && RK.push({
        kind: "text",
        text: ` ${KK.DV}m`,
        size: tK.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const YK = VK ? IK(VK, tK.DEFAULT_SUBTITLE_FONT_SIZE, iK) : null,
        gK = pw(AK.healthbar),
        LK = pw(AK.border),
        HK = Array.isArray(KK.effects) ? KK.effects.filter((KK => "string" === typeof KK && aw.has(KK))) : [],
        hK = bK(RK, wK, iK),
        NK = bK(null !== YK && void 0 !== YK ? YK : [], wK, iK),
        DK = {
          width: tK.EFFECT_ICON_SIZE * HK.length,
          height: HK.length > 0 ? tK.EFFECT_ICON_SIZE : 0
        },
        JK = LK && Vw(LK, "nametag") ? rw(LK) : 0,
        dK = Aw(null === gK || void 0 === gK ? void 0 : gK.height, kK),
        fK = LK && Vw(LK, "healthbar") ? rw(LK) : 0,
        eK = "never" === (null !== (aK = null === gK || void 0 === gK ? void 0 : gK.display) && void 0 !== aK ? aK : "onDamage") ? 0 : dK + fK,
        oK = Math.max(DK.height, JK),
        FK = Math.max(tK.VERTICAL_PADDING, eK, JK);
      let yK = Math.max(hK.width, NK.width, DK.width);
      if (LK) {
        const KK = rw(LK) + tK.HORIZONTAL_PADDING / 2;
        yK = Math.max(yK, Math.max(hK.width, NK.width) + tK.HORIZONTAL_PADDING + 2 * KK)
      }
      const zK = hK.height + NK.height + oK + FK,
        SK = hK.width + tK.HORIZONTAL_PADDING,
        lK = NK.width + tK.HORIZONTAL_PADDING,
        Qw = Math.max(SK, lK),
        Ww = (yK - Qw) / 2,
        Uw = Math.max(DK.height, JK),
        vw = {
          y: zK - dK - fK,
          height: dK
        },
        sw = KK => ({
          filled: Math.round(Qw * KK),
          fill: ZK(gK, KK),
          back: null === gK || void 0 === gK ? void 0 : gK.backgroundColour
        });
      let jw = !1;
      const tw = KK => (jw &&= null !== KK, KK),
        Rw = {
          ...iK,
          iconImage: KK => tw(iK.iconImage(KK)),
          effectImage: KK => tw(iK.effectImage(KK))
        };
      let Pw = null;
      return {
        width: yK,
        height: zK,
        draw: (KK, wK) => {
          jw = !0;
          const iK = [],
            pK = {
              x: Ww,
              y: Uw,
              width: Qw,
              height: hK.height
            };
          if ((0, vK.p)(KK, AK.backgroundColor, pK, GK), CK(RK, (yK - SK) / 2 + tK.HORIZONTAL_PADDING / 2, Uw, hK.height, KK, Rw, iK), YK) {
            const wK = Uw + hK.height,
              pK = {
                x: Ww,
                y: wK,
                width: Qw,
                height: NK.height
              };
            (0, vK.p)(KK, AK.subtitleBackgroundColor, pK, EK), CK(YK, (yK - lK) / 2 + tK.HORIZONTAL_PADDING / 2, wK, NK.height, KK, Rw, iK)
          }
          let aK = null;
          if (null !== wK) {
            const {
              filled: iK,
              fill: pK,
              back: AK
            } = sw(wK);
            AK && (KK.fillStyle = AK, KK.fillRect(Ww, vw.y, Qw, vw.height)), KK.fillStyle = pK, KK.fillRect(Ww, vw.y, iK, vw.height), aK = {
              x: Ww,
              y: vw.y,
              width: Qw,
              height: vw.height
            }
          }
          if (LK) {
            const wK = [];
            Vw(LK, "nametag") && wK.push({
              x: Ww,
              y: Uw,
              width: Qw,
              height: hK.height + (YK ? NK.height : 0)
            }), aK && Vw(LK, "healthbar") && wK.push(aK), wK.length > 0 && function(KK, wK, iK) {
              const pK = Xw(wK),
                aK = pK / 2,
                AK = KK => KK.width > 0 && KK.height > 0,
                XK = iK.map((KK => ({
                  x: KK.x + aK,
                  y: KK.y + aK,
                  width: KK.width - pK,
                  height: KK.height - pK
                }))).filter(AK);
              if (0 === XK.length) return;
              const VK = wK => {
                const iK = wK.filter(AK);
                if (0 !== iK.length) {
                  KK.beginPath();
                  for (const wK of iK) KK.rect(wK.x, wK.y, wK.width, wK.height);
                  KK.stroke()
                }
              };
              if (KK.save(), (0, vK.t)(KK, "strokeStyle", (0, vK.f)(KK, wK.colour, (0, vK.d)(XK), "black"), "black"), KK.lineWidth = pK, KK.lineJoin = "round", "glow" === wK.style) {
                var rK;
                (0, vK.t)(KK, "shadowColor", null !== (rK = (0, TK.f)(wK.colour)) && void 0 !== rK ? rK : "black", "black"), KK.shadowBlur = pK * nK, VK(XK), VK(XK)
              } else if ("double" === wK.style) {
                VK(XK);
                const KK = pK + 2;
                VK(XK.map((wK => ({
                  x: wK.x + KK,
                  y: wK.y + KK,
                  width: wK.width - 2 * KK,
                  height: wK.height - 2 * KK
                }))))
              } else VK(XK);
              KK.restore()
            }(KK, LK, wK)
          }
          OK(iK, KK);
          for (let AK = 0; AK < HK.length; AK++) {
            const wK = Rw.effectImage(HK[AK]);
            wK && (KK.imageSmoothingEnabled = !1, KK.drawImage(wK, 5 + iw * AK, 5, ww, ww))
          }
        },
        bar: (KK, wK) => {
          const {
            y: iK
          } = vw, pK = Math.round(Ww);
          if (!jw || LK || "never" === (null === gK || void 0 === gK ? void 0 : gK.display) || Math.abs(pK - Ww) > 1e-6 || !Number.isInteger(iK) || !Number.isInteger(zK)) return null;
          if (dK <= 0 || pK > 0 || pK + Qw < Math.ceil(yK)) return null;
          if (Pw ??= Math.max(MK(RK, Uw, hK.height, wK), MK(null !== YK && void 0 !== YK ? YK : [], Uw + hK.height, NK.height, wK)), !(Pw <= iK)) return null;
          const aK = {
            top: iK,
            rows: dK
          };
          if (null === KK) return {
            ...aK,
            split: 0,
            fill: 0,
            back: 0
          };
          const AK = sw(KK),
            XK = xK(AK.fill, wK),
            VK = AK.back ? xK(AK.back, wK) : 0;
          return null === XK || null === VK ? null : {
            ...aK,
            split: Math.max(0, pK + AK.filled),
            fill: XK,
            back: VK
          }
        }
      }
    }
    var Ww = iK(710);

    function Uw(KK) {
      const wK = /(\d*\.?\d+)px/.exec(KK);
      return wK ? Number(wK[1]) : null
    }

    function vw(KK) {
      return KK.split(/[\s,]+/).pop()
    }
    let sw = !1;
    const jw = {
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
        drawText: function(KK, wK, iK, pK, aK, AK) {
          if (aK <= 0 || AK <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: XK,
            scale: VK
          } = this.setFont(KK);
          if (1 !== VK) {
            KK.save();
            try {
              return KK.scale(VK, VK), {
                height: this.drawLines(KK, wK, iK / VK, pK / VK, aK / VK, AK / VK, XK).height * VK
              }
            } finally {
              KK.restore()
            }
          }
          return this.drawLines(KK, wK, iK, pK, aK, AK, XK)
        },
        setFont: function(KK) {
          const {
            fontStyle: wK,
            fontVariant: pK,
            fontWeight: aK,
            fontSize: AK,
            font: XK
          } = this, VK = [wK, pK, aK, `${AK}px`, XK].filter(Boolean).join(" "), rK = [
            [aK, `${AK}px`, vw(XK)].filter(Boolean).join(" "), `${AK}px sans-serif`
          ], QK = KK.font, WK = function(KK, wK, iK) {
            for (const pK of wK) {
              KK.font = pK;
              const wK = Uw(KK.font),
                aK = vw(pK);
              if (null !== wK && Math.abs(wK - iK) <= .5 && KK.font.toLowerCase().includes(aK.toLowerCase())) return pK
            }
            return null
          }(KK, [VK, ...rK], AK);
          WK !== VK && function(KK, wK, pK) {
            sw || (sw = !0, Promise.resolve().then((() => iK(1625))).then((iK => {
              let {
                Zq: aK
              } = iK;
              aK(new Error("A canvas didn't take canvasTxt's font"), {
                font: KK,
                fU: wK,
                drawnWith: null !== pK && void 0 !== pK ? pK : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(VK, QK, WK);
          const UK = Uw(KK.font);
          return null === WK && null !== UK && UK > 0 ? {
            contextPx: UK,
            scale: AK / UK
          } : {
            contextPx: AK,
            scale: 1
          }
        },
        shrinkToFit: function(KK, wK, iK, pK) {
          const {
            scale: aK
          } = this.setFont(KK), AK = wK => wK.split("\n").reduce(((wK, iK) => Math.max(wK, KK.measureText(iK).width * aK)), 0);
          if (AK((0, Ww.J)(wK)) <= iK) return 1;
          const {
            text: XK,
            rows: VK,
            rowHeight: rK
          } = this.wrapLines(KK, wK, iK / aK), QK = XK.split("\n"), WK = KK => (KK + 1) * rK * aK, UK = KK => "" !== KK.trim(), vK = VK.findIndex(UK), sK = [...VK].reverse().findIndex(UK), jK = WK(VK.length - 2 * vK) > pK + .8 * this.fontSize, tK = WK(VK.length - 2 * sK - 2) > pK - .2 * this.fontSize;
          if (VK.length === QK.length || !jK && !tK) return 1;
          const RK = QK.map((KK => KK.trim()));
          return 1 === new Set(RK.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * iK / AK(XK), pK / WK(QK.length)))
        },
        drawLines: function(KK, wK, iK, pK, aK, AK, XK) {
          const VK = iK + aK,
            rK = pK + AK;
          let QK, WK = pK + AK / 2 + XK / 2;
          "right" === this.align ? (QK = VK, KK.textAlign = "right") : "left" === this.align ? (QK = iK, KK.textAlign = "left") : (QK = iK + aK / 2, KK.textAlign = "center");
          const {
            rows: UK,
            rowHeight: vK
          } = this.wrapLines(KK, wK, aK), sK = vK * (UK.length - 1), jK = sK / 2;
          let tK = pK;
          "top" === this.vAlign ? WK = pK + XK : "bottom" === this.vAlign ? (WK = rK - sK, tK = rK) : (tK = pK + AK / 2, WK -= jK), UK.forEach((wK => {
            wK = wK.trim(), KK.fillText(wK, QK, WK), WK += vK
          })), this.debug && (KK.lineWidth = 3, KK.strokeStyle = "#00909e", KK.strokeRect(iK, pK, aK, AK), KK.lineWidth = 2, KK.strokeStyle = "#f6d743", KK.beginPath(), KK.moveTo(QK, pK), KK.lineTo(QK, rK), KK.stroke(), KK.strokeStyle = "#ff6363", KK.beginPath(), KK.moveTo(iK, tK), KK.lineTo(VK, tK), KK.stroke());
          return {
            height: sK + vK
          }
        },
        wrapLines: function(KK, wK, iK) {
          for (const XK of wK) {
            KK.measureText(XK).width >= iK && (wK = wK.replace(XK, ""))
          }
          wK = (0, Ww.J)(wK);
          const pK = [],
            aK = wK.split("\n"),
            AK = this.justify ? KK.measureText("\u200a").width : 0;
          return aK.forEach((wK => {
            let aK = KK.measureText(wK).width;
            if (aK <= iK) pK.push(wK);
            else {
              let XK = wK;
              const VK = iK;
              let rK, QK, WK;
              for (aK = KK.measureText(XK).width; aK > VK;) {
                for (rK = 0, QK = 0, WK = ""; QK < VK;) rK++, WK = XK.substr(0, rK), QK = KK.measureText(WK).width;
                rK--, WK = WK.substr(0, rK);
                const wK = rK;
                if (" " !== XK.substr(rK, 1)) {
                  for (;
                    " " !== XK.substr(rK, 1) && 0 !== rK;) rK--;
                  0 === rK && (rK = wK), WK = XK.substr(0, rK)
                }
                WK = this.justify ? this.justifyLine(KK, WK, AK, "\u200a", iK) : WK, XK = XK.substr(rK), aK = KK.measureText(XK).width, pK.push(WK)
              }
              aK > 0 && pK.push(XK)
            }
          })), {
            text: wK,
            rows: pK,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(KK, wK)
          }
        },
        getTextHeight: function(KK, wK) {
          const iK = KK.textBaseline;
          KK.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: pK
          } = KK.measureText(wK);
          return KK.textBaseline = iK, pK
        },
        justifyLine: function(KK, wK, iK, pK, aK) {
          const AK = wK.trim(),
            XK = KK.measureText(AK).width,
            VK = AK.split(/\s+/).length - 1,
            rK = Math.floor((aK - XK) / iK);
          if (VK <= 0 || rK <= 0) return AK;
          const QK = Math.floor(rK / VK);
          let WK = rK - VK * QK,
            UK = [];
          for (let vK = 0; vK < QK; vK++) UK.push(pK);
          UK = UK.join("");
          return AK.replace(/\s+/g, (KK => {
            const wK = WK > 0 ? UK + pK : UK;
            return WK--, KK + wK
          }))
        }
      },
      tw = 256,
      Rw = 1024,
      Pw = {
        width: 1,
        height: 7 / 8
      };
    var uw = iK(8514);
    const Yw = {
      leaderboard: ""
    };
    var qw = iK(42159),
      gw = iK(42080);
    const Iw = 2048,
      Lw = 256,
      Hw = 10,
      hw = 4,
      Nw = 65536,
      bw = new TextDecoder;
    let Cw = qw.C,
      Dw = -1;
    const Jw = new Map,
      Mw = new Map;
    let Ow = 0;
    const dw = new TextEncoder;

    function fw(KK, wK) {
      const iK = dw.encode(JSON.stringify(wK)),
        pK = new Uint8Array(iK.length + 1);
      return pK[0] = KK, pK.set(iK, 1), pK
    }
    const ew = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        DV: null,
        hideNameSeed: null
      },
      ow = [fw(gw.d.Nametag, ew), fw(gw.d.Nametag, {
        ...ew,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), fw(gw.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...pK.c.map(((KK, wK) => fw(gw.d.Board, {
        shared: {
          text: "Ag",
          textSize: wK
        },
        w: 0,
        h: 0
      })))];

    function Fw(KK) {
      qw.m.load().then((() => {
        if (KK()) return;
        const wK = "undefined" === typeof document ? (0, XK.g)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        wK && function(KK) {
          const wK = ow.map((wK => Ew(wK, KK)));
          nw(ow[0], kw())
        }(wK.canvas)
      }))
    }
    let Zw = qw.K;

    function xw() {
      Jw.clear(), Mw.clear()
    }

    function yw(KK, wK) {
      const iK = KK.get(wK);
      return void 0 !== iK && (KK.delete(wK), KK.set(wK, iK)), iK
    }

    function zw(KK, wK, iK) {
      KK.set(wK, iK), KK.size > Lw && KK.delete(KK.keys().next().value)
    }

    function Sw(KK, wK) {
      const {
        rest: iK,
        health: pK
      } = function(KK) {
        const wK = KK.lastIndexOf(zK) + zK.length,
          iK = KK.indexOf(",", wK),
          pK = KK.slice(wK, iK),
          aK = "null" === pK ? null : Number(pK);
        return wK < zK.length || iK < 0 || Number.isNaN(aK) ? {
          rest: KK,
          health: yK(JSON.parse(KK).health)
        } : {
          rest: KK.slice(0, wK) + KK.slice(iK),
          health: yK(aK)
        }
      }(KK);
      let aK = yw(Jw, iK);
      return void 0 === aK && (aK = Qw(JSON.parse(KK), wK, Cw), zw(Jw, iK, aK)), {
        layout: aK,
        health: pK
      }
    }

    function mw(KK, wK, iK) {
      if (KK === gw.d.Nametag) {
        const {
          layout: KK,
          health: pK
        } = Sw(wK, iK);
        return KK && {
          width: KK.width,
          height: KK.height,
          draw: wK => {
            KK.draw(wK, pK)
          }
        }
      }
      if (KK === gw.d.MultilineText) {
        var aK;
        const KK = JSON.parse(wK),
          pK = JSON.stringify(null !== (aK = KK.box) && void 0 !== aK ? aK : null),
          AK = "number" === typeof KK.shown ? KK.shown : null;
        let XK = yw(Mw, pK);
        void 0 === XK && (XK = oK(KK.box, iK, Cw), zw(Mw, pK, XK));
        const VK = null === AK ? null : Math.min(Math.max(0, Math.floor(AK)), XK.chars),
          rK = XK;
        return {
          width: rK.width,
          height: rK.height,
          draw: KK => {
            rK.draw(KK, VK)
          }
        }
      }
      if (KK === gw.d.Board) return function(KK, wK) {
        var iK;
        if (!wK.canSeePlayerWrittenText) return null;
        const {
          shared: aK,
          w: AK = 0,
          h: XK = 0
        } = KK, VK = !AK;
        let rK;
        if (VK) {
          var QK, WK;
          rK = null !== (QK = null === aK || void 0 === aK || null === (WK = aK.text) || void 0 === WK ? void 0 : WK.toString()) && void 0 !== QK ? QK : ""
        } else {
          if ("string" !== typeof(null === aK || void 0 === aK ? void 0 : aK.text)) return null;
          rK = aK.text
        }
        if ("" === rK.trim()) return null;
        const UK = null !== (iK = null === aK || void 0 === aK ? void 0 : aK.textSize) && void 0 !== iK ? iK : 0,
          vK = pK.c[UK].ingameFontSize;
        let sK = Pw,
          jK = tw;
        VK || (rK = (0, pK.q)(rK, UK, AK, XK), sK = (0, pK.A)(AK, XK), jK = Math.min(tw, Rw / Math.max(sK.width, sK.height)));
        const tK = Math.round(jK * sK.width),
          RK = Math.round(jK * sK.height),
          cK = jK / tw;
        return {
          width: tK,
          height: RK,
          draw: KK => {
            jw.fontSize = vK * cK, jw.fontWeight = "bold", jw.font = "'Jetbrains Mono', monospace";
            const wK = VK ? 1 : jw.shrinkToFit(KK, rK, tK, RK),
              iK = cK * wK;
            jw.fontSize = vK * iK, jw.drawText(KK, rK, 0, (-10 - 7 * UK) * iK, tK, RK)
          }
        }
      }(JSON.parse(wK), Cw);
      if (KK === gw.d.Leaderboard) return function(KK, wK, iK) {
        var pK;
        const aK = (0, uw.m)(KK.opts, Yw),
          AK = (0, uw.i)(aK, iK),
          XK = {
            top: (0, uw.l)(aK, (0, uw.p)(KK.top)),
            around: null !== (pK = KK.around) && void 0 !== pK ? pK : null,
            showPlayerText: wK.canSeePlayerWrittenText,
            localPlayerDbId: wK.localPlayerDbId
          };
        return {
          width: AK.pixelWidth,
          height: AK.pixelHeight,
          draw: KK => {
            const {
              a: wK,
              d: iK
            } = KK.getTransform();
            (0, uw.e)(KK, Math.round(AK.pixelWidth * wK), Math.round(AK.pixelHeight * iK), AK, aK, XK)
          }
        }
      }(JSON.parse(wK), Cw, Iw);
      throw new Error(`unknown text plane kind ${KK}`)
    }

    function Tw(KK, wK) {
      Ow < Hw && (Ow++, console.warn(`[bloxd-wasm-client] ${KK}`, wK))
    }
    const Gw = 2 ** Math.floor(Math.log2(Iw));

    function Ew(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (KK.length < 2) return [0, 0];
        const rK = (0, XK.e)(wK);
        if (!rK) return [0, 0];
        const QK = Zw();
        QK !== Dw && (Dw = QK, xw());
        const [WK] = KK, UK = bw.decode(KK.subarray(1));
        WK !== gw.d.Board && WK !== gw.d.Leaderboard || (Cw.boardDrawn(UK, WK === gw.d.Leaderboard), Cw.canSeePlayerWrittenText && Cw.glyphsShown(UK));
        const vK = WK === gw.d.Leaderboard && (0, AK.p)("boards") ? performance.now() : null;
        let sK;
        rK.save();
        try {
          sK = mw(WK, UK, rK)
        } finally {
          rK.restore()
        }
        if (null === sK || !(sK.width > 0 && sK.height > 0)) return [0, 0];
        const jK = Math.min(1, Iw / sK.width, Iw / sK.height),
          tK = KK => pK ? function(KK) {
            const wK = 2 ** Math.ceil(Math.log2(KK));
            return Math.min(Gw, wK - KK > KK - wK / 2 ? wK / 2 : wK)
          }(KK) : Math.min(Iw, Math.ceil(KK * jK)),
          [RK, cK] = [tK(sK.width), tK(sK.height)];
        ! function(KK, wK, iK, pK, aK) {
          const AK = Math.max(KK.width, iK),
            XK = Math.max(KK.height, pK),
            VK = aK || AK * XK > Math.max(hw * iK * pK, Nw),
            [rK, QK] = VK ? [iK, pK] : [AK, XK];
          rK === KK.width && QK === KK.height ? wK.clearRect(0, 0, rK, QK) : (KK.width = rK, KK.height = QK)
        }(wK, rK, RK, cK, iK), rK.save();
        try {
          const [KK, wK] = pK ? [RK / sK.width, cK / sK.height] : [jK, jK];
          1 === KK && 1 === wK || rK.scale(KK, wK), sK.draw(rK)
        } finally {
          rK.restore()
        }
        if (null !== vK) try {
          (0, aK.j)(UK, RK, cK, performance.now() - vK)
        } catch (VK) {
          Tw("could not count a leaderboard raster", VK)
        }
        return [RK, cK]
      } catch (VK) {
        Tw("could not raster a text plane", VK);
        try {
          wK.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function kw() {
      return Zw() >>> 0
    }
    let lw = null;

    function nw(KK, wK) {
      try {
        if (wK !== kw() || wK !== Dw >>> 0) return null;
        if (lw ??= (0, XK.g)(1, 1), !lw) return null;
        const {
          layout: iK,
          health: pK
        } = Sw(bw.decode(KK.subarray(1)), lw);
        if (!iK || iK.width > Iw || iK.height > Iw) return null;
        const aK = iK.bar(pK, lw);
        return aK && Uint32Array.of(aK.top, aK.rows, aK.split, aK.fill, aK.back)
      } catch (iK) {
        return Tw("could not work out a health bar", iK), null
      }
    }
    Ew.barRows = nw, Ew.textStamp = kw
  },
  10580: (KK, wK, iK) => {
    function pK(KK) {
      let wK = AK[KK];
      const iK = KK.split(" ");
      if (iK.splice(iK.length - 2, 2), iK.length > 0) {
        const KK = iK.join(" "),
          pK = aK[KK];
        pK && (wK = pK)
      }
      return wK
    }
    iK.d(wK, {
      c: () => AK,
      d: () => pK
    });
    const aK = {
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
      AK = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42153: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => WK,
      B: () => UK,
      D: () => uK,
      F: () => cK,
      G: () => PK,
      I: () => qK,
      c: () => aK,
      f: () => jK,
      g: () => XK,
      k: () => tK,
      o: () => YK,
      q: () => vK,
      s: () => gK,
      w: () => AK
    });
    var pK = iK(2708);
    const aK = [{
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

    function AK(KK) {
      return (0, pK.k)(KK.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function XK(KK, wK) {
      const {
        numLines: iK,
        charsPerLine: pK
      } = aK[wK];
      return LK(KK, iK, pK, !1)
    }
    const VK = 7 / 8,
      rK = .25,
      QK = 8;

    function WK(KK, wK) {
      return {
        width: Math.min(KK, QK) - 2 * rK,
        height: Math.min(wK, QK) - 2 * rK
      }
    }

    function UK(KK, wK, iK) {
      const pK = WK(KK, wK),
        {
          numLines: AK,
          charsPerLine: XK
        } = aK[iK];
      return {
        numLines: Math.max(1, Math.floor(AK / VK * pK.height)),
        charsPerLine: Math.max(1, Math.floor(XK * pK.width))
      }
    }

    function vK(KK, wK, iK, pK) {
      const {
        numLines: aK,
        charsPerLine: AK
      } = UK(iK, pK, wK);
      return LK(KK, aK, AK, !1)
    }
    const sK = Math.max(...aK.map(((KK, wK) => {
        const {
          numLines: iK,
          charsPerLine: pK
        } = UK(QK, QK, wK);
        return iK * (3 * pK + 1)
      }))),
      jK = (Math.max(17e3, sK + 1e3), 32e3);

    function tK(KK) {
      return KK.slice(0, jK)
    }
    const RK = 512e3,
      cK = 64,
      PK = RK;

    function uK(KK) {
      const wK = Math.max(0, PK - KK);
      return Math.min(RK, wK)
    }

    function YK(KK, wK) {
      return KK.slice(0, uK(wK))
    }
    const qK = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      BX: {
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

    function gK(KK, wK) {
      const {
        numLines: iK,
        charsPerLine: pK
      } = qK[wK];
      return LK(KK, iK, pK, !1)
    }

    function IK(KK, wK) {
      var iK;
      return (null !== (iK = KK.codePointAt(wK)) && void 0 !== iK ? iK : 0) > 65535
    }

    function LK(KK, wK, iK, pK, aK) {
      (aK || pK) && (KK = KK.slice(0, null !== aK && void 0 !== aK ? aK : wK * iK));
      const AK = KK.split("\n");
      if (AK.length > wK && AK.splice(wK, AK.length - wK), !pK)
        for (let XK = 0; XK < AK.length; XK++) {
          const KK = AK[XK];
          if (KK.length > iK) {
            const pK = iK > 1 && IK(KK, iK - 1) ? iK - 1 : iK;
            AK[XK] = KK.substring(0, pK), AK.length < wK && AK.splice(XK + 1, 0, KK.substring(pK))
          }
        }
      return AK.join("\n")
    }
  },
  42099: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      d: () => tK,
      e: () => jK,
      f: () => UK
    });
    var pK = iK(39971);
    const aK = !1,
      AK = 12e3,
      XK = 101,
      VK = pK.d,
      rK = (() => {
        const KK = (AK / 1e3) ** (1 / (XK - 2)),
          wK = 1e3 / VK,
          iK = [0, 0];
        for (let pK = 2; pK <= XK; pK++) iK.push(iK[pK - 1] + Math.round(wK * KK ** (pK - 2)) * VK);
        return iK
      })();

    function QK(KK) {
      return KK < XK ? rK[KK + 1] - rK[KK] : AK
    }

    function WK(KK) {
      return KK <= XK ? rK[Math.max(KK, 1)] : rK[XK] + (KK - XK) * AK
    }

    function UK(KK) {
      let wK;
      if (KK >= rK[XK]) wK = XK + Math.floor((KK - rK[XK]) / AK);
      else
        for (wK = 1; rK[wK + 1] <= KK;) wK++;
      return {
        level: wK,
        xpIntoLevel: KK - WK(wK),
        xpForNextLevel: QK(wK)
      }
    }
    const vK = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      sK = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jK(KK) {
      return sK[function(KK) {
        var wK;
        return (null !== (wK = vK.findLast((wK => {
          let [, iK] = wK;
          return KK >= iK
        }))) && void 0 !== wK ? wK : vK[0])[0]
      }(KK)]
    }
    const tK = "trophy"
  },
  10577: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => aK
    });
    const pK = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      aK = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  },
  8681: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42176: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42182: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
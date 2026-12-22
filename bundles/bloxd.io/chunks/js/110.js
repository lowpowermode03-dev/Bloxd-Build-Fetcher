export const id = 110;
export const ids = [110, 293, 309];
export const modules = {
  7646: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      e: () => uF,
      g: () => AF,
      h: () => ZF,
      l: () => CF,
      n: () => JF
    });
    var EF = yF(1765),
      VF = yF(7654);
    const UF = "skyblock_hub";

    function ZF() {
      var FF;
      const LF = (0, EF.b)();
      return LF.gameNameWithVariation !== UF || null === LF.websocketUrl ? null : `${LF.websocketUrl} ${null!==(FF=LF.lobbyName)&&void 0!==FF?FF:""}`
    }
    const pF = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      uF = "other",
      HF = new Map;
    let NF = null,
      rF = new Map;

    function AF() {
      HF.clear(), NF = null
    }

    function CF(FF, LF, yF, EF) {
      var UF, AF;
      const CF = ZF();
      if (null === CF) return;
      CF !== NF && (HF.clear(), NF = CF);
      const JF = (0, VF.l)(FF, {}),
        GF = "string" === typeof JF.opts ? JF.opts : null,
        eF = "string" === typeof JF.top ? JF.top : null,
        bF = JSON.stringify(null !== (UF = JF.around) && void 0 !== UF ? UF : null),
        vF = function(FF) {
          var LF;
          const yF = null === (LF = (0, VF.l)(FF, null)) || void 0 === LF ? void 0 : LF.leaderboard;
          return "string" === typeof yF ? yF : ""
        }(GF),
        QF = null !== (AF = pF.get(vF)) && void 0 !== AF ? AF : uF;
      let MF = rF.get(QF);
      void 0 === MF && (MF = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, rF.set(QF, MF)), MF.rasters++, MF.pixels += LF * yF, MF.ms += EF;
      const wF = HF.get(vF);
      void 0 === wF ? MF.first++ : wF.text === FF ? MF.same++ : wF.top !== eF ? MF.top++ : wF.around !== bF ? MF.around++ : MF.opts++, HF.set(vF, {
        text: FF,
        top: eF,
        around: bF
      })
    }

    function JF() {
      const FF = rF;
      return rF = new Map, FF
    }
  },
  41735: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => ZF
    });
    var EF = yF(6290);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= yF.e(304).then((() => yF(41578))).then((FF => {
        let {
          ITEM_SPRITES: LF,
          ITEM_SPRITES_WITHOUT_FILE: yF,
          ITEM_FILES_WITHOUT_SPRITE: UF
        } = FF;
        VF = function(FF, LF, yF) {
          const VF = new Set,
            UF = (0, EF.B)(LF);
          let ZF = 0;
          for (const [EF, pF] of FF.entries()) EF === UF[ZF] ? ZF++ : VF.add(pF);
          if ("" !== yF)
            for (const pF of yF.split(EF.v)) VF.add(pF);
          return VF
        }(LF.split(EF.v), yF, UF)
      }), (FF => {
        throw UF = null, FF
      })), UF
    }

    function pF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = VF) || void 0 === yF ? void 0 : yF.has(FF)) && void 0 !== LF && LF
    }
  },
  7654: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      e: () => JF,
      h: () => AF,
      l: () => NF,
      n: () => rF
    });
    var EF = yF(3889),
      VF = yF(439);
    const UF = 1024,
      ZF = 1536,
      pF = 2 * EF.i + 1,
      uF = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      HF = 1.5;

    function NF(FF, LF, yF) {
      if ("string" !== typeof FF) return LF;
      try {
        const yF = JSON.parse(FF);
        return yF && "object" === typeof yF ? yF : LF
      } catch (EF) {
        return void 0 !== yF && console.error(`Couldn't parse ${yF}`, EF), LF
      }
    }

    function rF(FF) {
      return NF(FF, null, "a leaderboard's rows")
    }

    function AF(FF, LF) {
      var yF, EF;
      return null !== LF && void 0 !== LF ? LF : {
        status: null !== (yF = FF.status) && void 0 !== yF ? yF : "loading",
        entries: null !== (EF = FF.entries) && void 0 !== EF ? EF : []
      }
    }

    function CF(FF, LF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? FF : LF
    }

    function JF(FF, LF) {
      const yF = CF(FF.size, 1);
      let EF = CF(FF.width, CF(2.5 * yF, 2.5)),
        VF = CF(FF.height, CF(3.75 * yF, 3.75));
      Number.isFinite(UF * VF / EF) && Number.isFinite(ZF * EF / VF) || (EF = 2.5, VF = 3.75);
      const pF = VF / EF,
        uF = Math.max(1, Math.min(UF, LF / pF));
      return {
        width: EF,
        height: VF,
        layoutWidth: Math.max(UF, ZF / pF),
        layoutHeight: Math.max(ZF, UF * pF),
        pixelWidth: Math.round(uF),
        pixelHeight: Math.round(Math.max(1, Math.min(LF, uF * pF)))
      }
    }

    function GF(FF, LF, yF, ZF, NF, rF) {
      FF.setTransform(1, 0, 0, 1, 0, 0), FF.fillStyle = VF.u.defaultNameTagBackground, FF.fillRect(0, 0, LF, yF), FF.scale(LF / ZF.layoutWidth, yF / ZF.layoutHeight), FF.translate((ZF.layoutWidth - UF) / 2, 0),
        function(FF, LF, yF, UF) {
          var ZF, NF, rF, AF;
          const {
            top: CF,
            around: JF,
            showPlayerText: GF,
            localPlayerDbId: vF
          } = yF, {
            whiteUiText: QF,
            grayUiText: MF,
            yellowUiText: wF
          } = VF.u;
          FF.textBaseline = "middle";
          const aF = function(LF, yF, EF, VF, UF, ZF) {
              let pF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              FF.font = `bold ${VF}px 'Jetbrains Mono', monospace`, FF.fillStyle = UF, FF.textAlign = pF;
              let uF = LF.replace(/[\r\n\t]/g, " ");
              if (FF.measureText(uF).width > ZF) {
                for (; uF.length > 0 && FF.measureText(`${uF}\u2026`).width > ZF;) uF = uF.slice(0, -1);
                uF += "\u2026"
              }
              FF.fillText(uF, yF, EF)
            },
            RF = LF => {
              FF.fillStyle = QF, FF.globalAlpha = .15, FF.fillRect(24, LF, 976, 2), FF.globalAlpha = 1
            },
            qF = null === vF ? null : (0, VF.dc)(vF),
            gF = FF => null !== qF && FF.playerHash === qF,
            fF = eF(CF.entries, EF.j),
            tF = "ready" === CF.status && fF.length > 0,
            XF = null === JF ? [] : eF(JF.entries, pF),
            kF = fF.some(gF),
            PF = null === JF ? null : function(FF) {
              const LF = FF;
              if (!LF || !Number.isFinite(LF.rank) || !Number.isFinite(LF.tied) || !Number.isFinite(LF.total)) return null;
              return LF
            }(JF.standing),
            nF = XF.find(gF),
            IF = fF.find(gF),
            DF = null === PF || void 0 === nF ? null : {
              value: nF.value,
              rank: PF.rank
            },
            WF = bF(fF, void 0 === IF || IF.value === (null === DF || void 0 === DF ? void 0 : DF.value) ? DF : null),
            KF = bF(XF, DF),
            cF = (FF, LF) => {
              const yF = FF.findIndex(gF);
              return yF >= 0 ? LF[yF] : null
            },
            mF = null !== (ZF = null !== (NF = null === PF || void 0 === PF ? void 0 : PF.rank) && void 0 !== NF ? NF : cF(XF, KF)) && void 0 !== ZF ? ZF : cF(fF, WF);
          FF.font = "bold 34px 'Jetbrains Mono', monospace";
          const hF = [...tF ? WF : [], ...kF ? [] : KF],
            zF = Math.min(280, Math.max(0, ...hF.map((LF => FF.measureText(uF.format(LF)).width)))),
            BF = zF <= 80,
            oF = BF ? 80 : 32 + zF,
            sF = BF ? 148 : oF + 28,
            SF = 660 - sF;
          aF(`TOP ${EF.j}  /  ALL TIME`, 24, 52, 28, MF, 976), aF(GF ? String(null !== (rF = LF.title) && void 0 !== rF ? rF : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, QF, 976), aF("RANK", 32, 174, 28, MF, sF - 40), aF("PLAYER", sF, 174, 28, MF, SF), aF(GF ? String(null !== (AF = LF.scoreLabel) && void 0 !== AF ? AF : "Score").slice(0, 24) : "Score", 992, 174, 28, MF, 304, "right"), RF(202);
          const lF = (UF - 232) / (EF.j + HF + pF),
            OF = 208 + EF.j * lF,
            jF = OF + HF * lF,
            YF = (LF, yF, EF, VF) => {
              const UF = gF(LF);
              FF.fillStyle = UF ? wF : QF, FF.globalAlpha = UF ? .15 : VF ? .035 : 0, FF.fillRect(24, EF - lF / 2 + 1, 976, lF - 2), FF.globalAlpha = 1;
              const ZF = UF ? wF : QF;
              aF(uF.format(yF), oF, EF, 34, ZF, BF ? 80 : zF, BF ? "center" : "right"), aF(GF ? String(LF.name).slice(0, 64) : "Player", sF, EF, 34, ZF, SF);
              const pF = uF.format(LF.value);
              aF(FF.measureText(pF).width > 304 ? LF.value.toExponential(6) : pF, 992, EF, 34, ZF, 304, "right")
            };
          if (tF)
            for (const [EF, VF] of fF.entries()) YF(VF, WF[EF], 208 + (EF + .5) * lF, EF % 2 === 0);
          else {
            const FF = "error" === CF.status,
              LF = FF ? "Couldn't load leaderboard" : "ready" === CF.status ? "No scores yet" : "Loading leaderboard\u2026",
              yF = FF ? "Trying again shortly" : "ready" === CF.status ? "Be the first on the board!" : "Fetching the top players",
              EF = (208 + OF) / 2;
            aF(LF, 512, EF - 28, 40, FF ? VF.u.redUiText : QF, 960, "center"), aF(yF, 512, EF + 27, 30, MF, 960, "center")
          }
          const xF = OF + HF * lF / 2;
          if (null === mF) RF(xF);
          else {
            const LF = null === PF ? 0 : PF.tied - 1,
              yF = `YOUR RANK #${uF.format(mF)}${null===PF?"":` of ${uF.format(PF.total)}`}`;
            FF.font = "bold 36px 'Jetbrains Mono', monospace";
            const EF = Math.max(20, Math.min(36, Math.floor(34560 / FF.measureText(yF).width)));
            aF(yF, 512, xF - (LF > 0 ? 15 : 0), EF, wF, 960, "center"), LF > 0 && aF(`Tied with ${uF.format(LF)} other${1===LF?"":"s"}`, 512, xF + 24, 24, MF, 960, "center")
          }
          if (null === JF) return;
          const TF = jF + pF * lF / 2;
          if (kF) aF(`You're in the top ${EF.j}!`, 512, TF, 40, wF, 960, "center");
          else if (0 === XF.length) aF("You're not on this board yet", 512, TF, 34, MF, 960, "center");
          else
            for (const [EF, VF] of XF.entries()) YF(VF, KF[EF], jF + (EF + .5) * lF, EF % 2 === 0)
        }(FF, NF, rF, ZF.layoutHeight)
    }

    function eF(FF, LF) {
      return Array.isArray(FF) ? FF.slice(0, LF).filter((FF => FF && Number.isFinite(FF.rank) && Number.isFinite(FF.value))) : []
    }

    function bF(FF, LF) {
      const yF = [];
      let EF = !1;
      return FF.forEach(((VF, UF) => {
        if (null !== LF && VF.value === LF.value) return void yF.push(LF.rank);
        const ZF = UF > 0 && VF.value === FF[UF - 1].value;
        ZF || (EF = 0 === UF && 1 !== VF.rank), yF.push(ZF && !EF ? yF[UF - 1] : VF.rank)
      })), yF
    }
  },
  41661: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => aF,
      d: () => tF,
      g: () => XF,
      i: () => kF
    });
    var EF = yF(41664),
      VF = yF(10650),
      UF = yF(10730),
      ZF = yF(41667),
      pF = yF(41673),
      uF = yF(41675),
      HF = yF(11074),
      NF = yF(11222),
      rF = yF(41677),
      AF = yF(11447),
      CF = yF(10508),
      JF = yF(11722),
      GF = yF(41679),
      eF = yF(41688),
      bF = yF(11748),
      vF = yF(41691),
      QF = yF(41694),
      MF = yF(439);
    const wF = {
        redTeam: UF.d,
        blueTeam: eF.d,
        greenTeam: QF.d,
        yellowTeam: bF.d,
        cyanTeam: uF.f,
        whiteTeam: CF.faPlus,
        pinkTeam: NF.f,
        grayTeam: rF.h,
        blackTeam: GF.e,
        orangeTeam: vF.g,
        lilacTeam: ZF.e,
        purpleTeam: AF.h,
        magentaTeam: pF.f,
        brownTeam: EF.f,
        limeTeam: VF.faBolt,
        lightGrayTeam: HF.g,
        lightBlueTeam: JF.g
      },
      aF = Object.fromEntries(Object.values(wF).map((FF => [RF(FF), FF])));

    function RF(FF) {
      return `team-${FF.iconName}`
    }
    const qF = new Map;
    for (const [PF, nF] of Object.entries(wF)) {
      const FF = RF(nF),
        LF = MF.u[PF];
      LF && qF.set(LF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let gF = !1;
    const fF = new Set;

    function tF(FF) {
      if (FF !== gF) {
        gF = FF;
        for (const FF of fF) FF()
      }
    }

    function XF(FF) {
      var LF;
      return "string" === typeof FF && gF && null !== (LF = qF.get(FF.toLowerCase())) && void 0 !== LF ? LF : null
    }

    function kF(FF) {
      return fF.add(FF), () => {
        fF.delete(FF)
      }
    }
  },
  41647: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      f: () => HF,
      h: () => AF,
      i: () => rF,
      j: () => CF
    });
    var EF = yF(11851),
      VF = yF(9676),
      UF = yF(41653),
      ZF = yF(1833);

    function pF(FF) {
      const [LF, yF, , , EF] = FF.icon;
      return {
        width: LF,
        height: yF,
        path: "string" === typeof EF ? EF : EF.join(" ")
      }
    }
    const uF = new Map([
      ["trophy", pF(EF.g)]
    ]);

    function HF(FF) {
      var LF;
      return null !== (LF = uF.get(FF)) && void 0 !== LF ? LF : null
    }
    const NF = new Set(VF.d.filter((FF => FF !== UF.e)));

    function rF(FF, LF) {
      return NF.has(FF) && !LF(FF)
    }

    function AF() {
      return void 0 !== (0, ZF.i)("brands") && void 0 !== (0, ZF.i)("solid")
    }

    function CF(FF) {
      const LF = (0, ZF.e)(FF, (0, ZF.l)(FF));
      return LF ? pF(LF) : null
    }
  },
  41706: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => uF,
      g: () => pF,
      j: () => HF
    });
    var EF = yF(2651);
    let VF = null,
      UF = 0;
    const ZF = new Set;

    function pF() {
      return VF
    }

    function uF() {
      return UF
    }

    function HF(FF) {
      VF = FF, UF++, (0, EF.c)();
      for (const LF of ZF) LF()
    }

    function NF(FF) {
      ZF.add(FF)
    }
  },
  41727: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(41735);
    let VF = null,
      UF = null;

    function ZF() {
      return VF ??= yF.e(85).then((() => yF(44671))).catch((FF => {
        throw VF = null, FF
      })), VF
    }

    function pF() {
      return UF ??= Promise.all([ZF(), (0, EF.f)()]).then((FF => {
        let [LF] = FF;
        return LF
      }), (FF => {
        throw UF = null, FF
      })), UF
    }
  },
  41704: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => LL,
      e: () => pL,
      i: () => xF,
      m: () => iF,
      q: () => dF,
      t: () => FL,
      v: () => NL,
      x: () => TF,
      z: () => jF
    });
    var EF = yF(7795),
      VF = yF(9684),
      UF = yF(39312),
      ZF = yF(6283),
      pF = yF(6279),
      uF = yF(1833),
      HF = yF(41643),
      NF = yF(104),
      rF = yF(1527),
      AF = yF(41661),
      CF = yF(41706),
      JF = yF(439),
      GF = yF(41715);
    const eF = "Jetbrains Mono",
      bF = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      vF = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function QF(FF) {
      return FF.split(",").map((FF => {
        const [LF, yF = LF] = FF.slice(2).split("-");
        return [parseInt(LF, 16), parseInt(yF, 16)]
      }))
    }
    const MF = {
        latin: QF(bF),
        rest: QF(vF)
      },
      wF = new RegExp(`[${MF.rest.map((FF=>{let[LF,yF]=FF;return`\\u{${LF.toString(16)}}-\\u{${yF.toString(16)}}`})).join("")}]`, "u");

    function aF(FF) {
      return LF => {
        console.warn(`[bloxd-wasm-client] the text font's ${FF} file did not load`, LF)
      }
    }
    const RF = ["latin", "rest"];
    const qF = new Set,
      gF = new Set;
    let fF = !1;
    var tF = yF(41727),
      XF = yF(12179),
      kF = yF(11545),
      PF = yF(11734),
      nF = yF(11876),
      IF = yF(12002),
      DF = yF(12019),
      WF = yF(12038),
      KF = yF(41647);
    const cF = {
        youtube: XF.e,
        "person-military-pointing": kF.f,
        sparkle: PF.f,
        user: nF.e,
        wifi: IF.faWifi,
        wrench: DF.h,
        zap: WF.f,
        ...AF.b
      },
      mF = new Map(Object.entries(cF).map((FF => {
        let [LF, yF] = FF;
        return [LF, (0, KF.e)(yF)]
      })));
    let hF = !1;
    const zF = new Set;
    const BF = 397,
      oF = 1,
      sF = {
        translate: FF => [FF],
        keyBindingText: FF => FF,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let SF = null,
      lF = 0,
      OF = "none";

    function jF() {
      return lF
    }
    const YF = new Set;

    function xF(FF) {
      return YF.add(FF), () => {
        YF.delete(FF)
      }
    }

    function TF() {
      lF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (qF.clear(), gF.clear(), fF = !1, OF = "all") : "none" === OF && (OF = "notBoards");
      for (const FF of YF) FF()
    }(0, AF.i)((() => {
      TF(!1)
    })), (0, uF.u)((() => {
      (function() {
        const FF = hF;
        return hF = !1, FF
      })() && TF(!1)
    }));
    const iF = new class {
      constructor(FF) {
        this.loaded = FF, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(eF, `url(${(0,GF.e)()}) format("woff2")`, {
            unicodeRange: bF
          }).load().then((FF => {
            document.fonts.add(FF), this.land("latin")
          }), aF("Latin"));
          const FF = new FontFace(eF, `url(${(0,GF.h)()}) format("woff2")`, {
            unicodeRange: vF,
            display: "swap"
          });
          document.fonts.add(FF), FF.loaded.then((() => {
            this.land("rest")
          }), aF("rest")), this.rest = FF, this.restWanted && FF.load()
        }
        return this.latin
      }
      land(FF) {
        this.landed.add(FF), this.loaded(FF)
      }
      drawsWithout(FF, LF) {
        return !this.landed.has(FF) && ("latin" === FF || wF.test(LF) || LF.includes("\\u"))
      }
      loadRest() {
        var FF;
        this.restWanted || (this.restWanted = !0, null === (FF = this.rest) || void 0 === FF || FF.load())
      }
      async untilLoadedFor(FF) {
        await this.load(), this.loadFor(FF), await document.fonts.load(`16px '${eF}'`, FF).catch((LF => {
          console.warn("[bloxd-wasm-client] the text font did not load for", FF, LF)
        }))
      }
      loadFor(FF) {
        !this.restWanted && wF.test(FF) && this.loadRest()
      }
    }((FF => {
      TF(function(FF) {
        return qF.has(FF)
      }(FF))
    }));

    function dF(FF) {
      Object.assign(sF, FF), sF.loadsFontRest && iF.loadRest(), TF(!1)
    }

    function FL(FF) {
      if (FF === SF) return;
      const LF = SF;
      SF = FF,
        function(FF) {
          if (fF) return !0;
          const LF = FF.flatMap((FF => null === FF ? [] : [(0, JF.dc)(FF)]));
          for (const yF of gF)
            for (const FF of LF)
              if (yF.includes(FF)) return !0;
          return !1
        }([LF, FF]) && TF()
    }

    function LL(FF) {
      if ("none" === OF || null === FF) return;
      FF(BF, "all" === OF ? 0 : oF, new Uint8Array(0)) && (OF = "none")
    }
    const yL = new Map,
      EL = new Map;

    function VL(FF, LF, yF) {
      var EF;
      const VF = yF ? `${FF}#${yF.join(",")}` : FF,
        UF = yL.get(VF);
      if (UF) return UF.image;
      const ZF = {
        image: null !== (EF = EL.get(VF)) && void 0 !== EF ? EF : null
      };
      return yL.set(VF, ZF), LF().then((async FF => {
        if (null === FF) return null;
        const LF = new Image;
        LF.crossOrigin = "anonymous", LF.src = FF, await LF.decode();
        const EF = await createImageBitmap(LF);
        if (!yF) return EF;
        try {
          return function(FF, LF) {
            let [yF, EF, VF] = LF;
            const UF = (0, HF.e)(FF.width, FF.height),
              {
                canvas: ZF
              } = UF;
            return UF.drawImage(FF, 0, 0), UF.globalCompositeOperation = "multiply", UF.fillStyle = `rgb(${yF}, ${EF}, ${VF})`, UF.fillRect(0, 0, ZF.width, ZF.height), UF.globalCompositeOperation = "destination-in", UF.drawImage(FF, 0, 0), ZF
          }(EF, yF)
        } finally {
          EF.close()
        }
      })).then((FF => {
        yL.get(VF) === ZF && EL.delete(VF), FF !== ZF.image && (ZF.image = FF, TF(!1))
      }), (LF => {
        console.warn(`[bloxd-wasm-client] text icon ${FF} did not load`, LF), yL.get(VF) === ZF && (yL.delete(VF), EL.delete(VF), null !== ZF.image && TF(!1))
      })), ZF.image
    }(0, CF.b)((() => {
      EL.clear();
      for (const [FF, {
          image: LF
        }] of yL) null !== LF && EL.set(FF, LF);
      yL.clear(), TF(!1)
    }));
    const UL = new Set(EF.d),
      ZL = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function pL() {
      (0, tF.e)().catch((() => {}))
    }

    function uL(FF) {
      return UL.has(FF) ? VL(`icon:${FF}`, (async () => {
        var LF, yF;
        return null !== (LF = null === (yF = (0, CF.g)()) || void 0 === yF ? void 0 : yF.textureUrl(FF)) && void 0 !== LF ? LF : (await (0, tF.b)()).ingameIconUrl(FF)
      })) : null
    }
    let HL = "unasked";
    const NL = {
      get canSeeRealPlayerNames() {
        return NF.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return NF.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return SF
      },
      shownPlayerName: FF => (0, rF.g)(FF, sF.hiddenNames),
      translate: (FF, LF) => {
        const yF = "object" === typeof LF && null !== LF ? LF : void 0;
        return sF.translate(FF, (0, rF.h)(yF, sF.hiddenNames))
      },
      keyBindingText: FF => sF.keyBindingText(FF),
      socialBadge: FF => sF.socialBadge(FF, sF.hiddenNames),
      iconImage: function(FF) {
        if (UL.has(FF)) return uL(FF);
        if ("unasked" === HL && (HL = "loading", (0, pF.e)().then((() => {
            HL = "in", TF(!1)
          }), (FF => {
            HL = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", FF)
          }))), "in" !== HL) return null;
        const LF = (0, ZF.e)(FF),
          yF = void 0 === LF ? void 0 : (0, UF.itemTypeNameOf)(LF);
        if ("Gun" === yF) return null;
        const EF = (0, pF.c)(FF),
          uF = void 0 !== yF && ZL.has(yF);
        if (uF && void 0 === EF) return null;
        const HF = void 0 !== LF && "GrayscaleArmour" === (0, UF.itemTypeOf)(LF) || Object.hasOwn(VF.e, FF),
          NF = null !== EF && void 0 !== EF ? EF : FF;
        return VL(uF ? `block:${NF}` : `item:${NF}`, (async () => {
          var FF, LF;
          const yF = (0, CF.g)(),
            EF = await (0, tF.e)();
          return null !== (FF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.textureUrl(NF)) && void 0 !== LF ? LF : EF.itemSpriteUrl(NF)) && void 0 !== FF ? FF : uF ? null : EF.notFoundUrl()
        }), HF ? (0, VF.f)(FF) : void 0)
      },
      effectImage: uL,
      rankIcon: function(FF) {
        const LF = mF.get(FF);
        if (LF) return LF;
        const yF = (0, KF.j)(FF);
        return yF ? (mF.set(FF, yF), yF) : ((0, KF.h)() ? zF.has(FF) || (zF.add(FF), console.warn(`[bloxd-wasm-client] unknown rank icon "${FF}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : hF = !0, null)
      },
      isItemName: FF => void 0 !== (0, ZF.e)(FF),
      glyphsShown: FF => {
        iF.loadFor(FF)
      },
      boardDrawn: (FF, LF) => {
        ! function(FF, LF, yF) {
          for (const EF of RF) yF.drawsWithout(EF, FF) && qF.add(EF);
          !LF || fF || gF.has(FF) || (gF.add(FF), gF.size > 64 && (gF.clear(), fF = !0))
        }(FF, LF, iF)
      }
    }
  },
  41715: (FF, LF, yF) => {
    function EF() {
      return yF(41718)
    }

    function VF() {
      return yF(41721)
    }

    function UF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    yF.d(LF, {
      d: () => UF,
      e: () => EF,
      h: () => VF
    })
  },
  41634: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41636: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => zL,
      g: () => XL,
      i: () => nL
    });
    var EF = yF(41697),
      VF = yF(7646),
      UF = yF(1669),
      ZF = yF(41643);
    const pF = 32;

    function uF(FF) {
      return Array.from(FF).length
    }

    function HF(FF) {
      const LF = [""];
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EF = "";
      const VF = () => {
        LF.push(""), yF = 0, EF = ""
      };
      for (const UF of FF.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(UF)) VF();
        else if (/^\s+$/.test(UF)) EF += UF;
      else if (UF.length > 0) {
        const FF = Array.from(UF);
        yF > 0 && yF + EF.length + FF.length > pF && VF(), LF[LF.length - 1] += EF, yF += EF.length, EF = "";
        for (const EF of FF) yF >= pF && VF(), LF[LF.length - 1] += EF, yF++
      }
      return LF[LF.length - 1] += EF, LF
    }
    var NF = yF(681),
      rF = yF(430),
      AF = yF(2819),
      CF = yF(2815),
      JF = yF(41647);
    const GF = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      eF = 41;

    function bF(FF) {
      return (0, AF.o)(FF.size, FF.face)
    }

    function vF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function QF(FF, LF) {
      const yF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
      return Number.isFinite(yF) && yF > 0 ? yF : LF
    }

    function MF(FF) {
      return vF(FF) ? FF : void 0
    }

    function wF(FF) {
      const LF = "number" === typeof FF ? NF.s[FF] : FF;
      return "string" === typeof LF && Object.hasOwn(NF.g, LF) ? NF.g[LF] : void 0
    }

    function aF(FF, LF) {
      return "string" === typeof FF ? FF : vF(FF) ? "string" === typeof FF.translationKey ? LF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? LF.shownPlayerName(FF.entityName) : "" : void 0 === FF || null === FF ? "" : String(FF)
    }

    function RF(FF, LF, yF, EF) {
      if (!Array.isArray(FF)) return [];
      const VF = [];
      for (const NF of FF) {
        var UF, ZF, pF, uF, HF;
        if (vF(NF) && "chatTag" in NF) {
          VF.push({
            kind: "rank",
            rank: NF
          });
          continue
        }
        if (vF(NF) && "icon" in NF && !("mainRGB" in NF)) {
          const FF = MF(NF.style);
          VF.push({
            kind: "icon",
            icon: String(NF.icon),
            size: QF(null === FF || void 0 === FF ? void 0 : FF.fontSize, GF.DEFAULT_FONT_SIZE),
            colour: (0, rF.uc)(FF),
            opacity: (0, AF.h)(null === FF || void 0 === FF ? void 0 : FF.opacity)
          });
          continue
        }
        if (vF(NF) && (0, rF.Jb)(NF)) {
          const FF = NF;
          VF.push({
            kind: "bar",
            bar: FF,
            ...(0, AF.v)(FF, LF)
          });
          continue
        }
        let FF, CF;
        vF(NF) && (0, rF.Ib)(NF) ? (FF = yF.keyBindingText(String(NF.action)), CF = MF(NF.style)) : vF(NF) && "str" in NF ? (FF = NF.str, CF = MF(NF.style)) : (FF = NF, CF = vF(NF) && "entityName" in NF ? {
          color: (0, rF.uc)(MF(NF.style))
        } : void 0);
        const JF = QF(null === (UF = CF) || void 0 === UF ? void 0 : UF.fontSize, LF),
          eF = null !== (ZF = (0, rF.uc)(CF)) && void 0 !== ZF ? ZF : EF,
          bF = {
            fontWeight: null === (pF = CF) || void 0 === pF ? void 0 : pF.fontWeight,
            fontStyle: null === (uF = CF) || void 0 === uF ? void 0 : uF.fontStyle
          },
          wF = (0, AF.h)(null === (HF = CF) || void 0 === HF ? void 0 : HF.opacity);
        if (vF(FF) && "string" === typeof FF.translationKey) {
          const LF = yF.translate(FF.translationKey, FF.params);
          if (LF.some((FF => "string" !== typeof FF))) {
            for (const FF of LF) VF.push("string" === typeof FF ? {
              kind: "text",
              text: FF,
              size: JF,
              colour: eF,
              face: bF,
              opacity: wF
            } : {
              kind: "icon",
              icon: FF.icon,
              size: JF,
              opacity: wF
            });
            continue
          }
        }
        VF.push({
          kind: "text",
          text: aF(FF, yF),
          size: JF,
          colour: eF,
          face: bF,
          opacity: wF
        })
      }
      return VF
    }

    function qF(FF) {
      return void 0 !== FF && "rank" !== FF.kind
    }

    function gF(FF, LF) {
      const yF = qF(FF),
        EF = qF(LF);
      return void 0 === FF && !EF || !yF && void 0 === LF ? 0 : yF !== EF ? .5 * GF.HORIZONTAL_PADDING : 0
    }

    function fF(FF) {
      return "bar" === FF.kind ? FF.height : "rank" === FF.kind ? GF.DEFAULT_FONT_SIZE : FF.size
    }

    function tF(FF, LF, yF) {
      return "icon" === FF.kind ? FF.size : "bar" === FF.kind ? FF.width : "rank" === FF.kind ? FF.rank.icon === NF.k ? CF.b + GF.HORIZONTAL_PADDING : function(FF, LF) {
        const yF = LF.rankIcon(FF.rank.icon);
        return yF ? eF * (yF.width / yF.height) : eF
      }(FF, yF) + GF.HORIZONTAL_PADDING : (yF.glyphsShown(FF.text), LF.font = bF(FF), LF.measureText(FF.text).width)
    }

    function XF(FF, LF, yF) {
      if (0 === FF.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let EF = 0;
      for (const ZF of FF) EF = Math.max(EF, fF(ZF));
      const VF = [];
      let UF = gF(void 0, FF[0]);
      for (let ZF = 0; ZF < FF.length; ZF++) {
        const EF = UF;
        UF += tF(FF[ZF], LF, yF), UF += gF(FF[ZF], FF[ZF + 1]), VF.push({
          x: EF,
          width: UF - EF
        })
      }
      return {
        width: UF,
        height: EF + GF.VERTICAL_PADDING,
        sizes: VF
      }
    }

    function kF(FF, LF, yF, EF, VF, UF, ZF) {
      LF += gF(void 0, FF[0]);
      for (let pF = 0; pF < FF.length; pF++) {
        const uF = PF(FF[pF], LF, yF, EF, VF, UF, ZF);
        LF += 0 === uF ? 0 : uF + gF(FF[pF], FF[pF + 1])
      }
    }

    function PF(FF, LF, yF, EF, VF, UF, ZF, pF) {
      var uF;
      if ("icon" === FF.kind) {
        var HF;
        const EF = yF + GF.VERTICAL_PADDING / 2,
          pF = null !== (HF = FF.opacity) && void 0 !== HF ? HF : 1,
          uF = (0, JF.f)(FF.icon);
        var rF;
        if (uF) return IF(uF, LF, EF, FF.size, null !== (rF = FF.colour) && void 0 !== rF ? rF : "white", pF, VF), FF.size;
        if ((0, JF.i)(FF.icon, UF.isItemName)) {
          const yF = UF.rankIcon(FF.icon);
          var vF;
          if (yF) IF(yF, LF, EF, FF.size, null !== (vF = FF.colour) && void 0 !== vF ? vF : "white", pF, VF);
          return FF.size
        }
        const NF = UF.iconImage(FF.icon);
        return NF && ZF.push({
          image: NF,
          x: LF,
          y: EF,
          size: FF.size,
          opacity: pF
        }), FF.size
      }
      if ("bar" === FF.kind) return (0, AF.r)(VF, FF.bar, {
        x: LF,
        y: yF + (EF - FF.height) / 2,
        width: FF.width,
        height: FF.height
      }), FF.width;
      if ("rank" === FF.kind) {
        const ZF = null !== pF && void 0 !== pF ? pF : tF(FF, VF, UF);
        return function(FF, LF, yF, EF, VF, UF, ZF) {
          var pF, uF;
          const {
            rank: HF
          } = FF;
          if (HF.icon === NF.k) return void(0, CF.h)(UF, LF, yF, EF, VF, ((FF, LF, yF, EF, VF, ZF) => {
            DF(UF, FF, LF, yF, EF, VF, ZF)
          }));
          UF.fillStyle = HF.mainRGB, UF.fillRect(LF, yF, EF, VF);
          const rF = ZF.rankIcon(HF.icon);
          if (!rF) return;
          const AF = eF / rF.height,
            JF = LF + (EF - rF.width * AF) / 2,
            GF = yF + (VF - eF) / 2;
          DF(UF, new Path2D(rF.path), JF, GF, AF, (null === (pF = HF.nameTag) || void 0 === pF ? void 0 : pF.iconRGB) || "white", (null === (uF = HF.nameTag) || void 0 === uF ? void 0 : uF.iconShadowRGB) || "black")
        }(FF, LF, yF, ZF, EF, VF, UF), ZF
      }
      if (0 === FF.text.length) return 0;
      const QF = bF(FF);
      VF.font = QF;
      const MF = null !== pF && void 0 !== pF ? pF : VF.measureText(FF.text).width;
      return (0, AF.B)(VF, null !== (uF = FF.opacity) && void 0 !== uF ? uF : 1, (() => {
        var UF;
        ! function(FF, LF, yF, EF, VF, UF) {
          const ZF = GF.TEXT_SHADOW_WIDTH;
          UF.font = EF, UF.fillStyle = "black";
          for (const pF of [-1, 1])
            for (const EF of [-1, 1]) UF.fillText(FF, LF + ZF * pF, yF + ZF * EF);
          UF.fillStyle = VF, UF.fillText(FF, LF, yF)
        }(FF.text, LF, yF + EF - GF.VERTICAL_PADDING + 5, QF, null !== (UF = FF.colour) && void 0 !== UF ? UF : "white", VF)
      })), MF
    }

    function nF(FF, LF) {
      for (const {
          image: yF,
          x: EF,
          y: VF,
          size: UF,
          opacity: ZF
        }
        of FF) LF.imageSmoothingEnabled = !1, (0, AF.B)(LF, ZF, (() => {
        LF.drawImage(yF, EF, VF, UF, UF)
      }))
    }

    function IF(FF, LF, yF, EF, VF, UF, ZF) {
      const pF = EF / Math.max(FF.width, FF.height);
      (0, AF.B)(ZF, UF, (() => {
        DF(ZF, new Path2D(FF.path), LF + (EF - FF.width * pF) / 2, yF + (EF - FF.height * pF) / 2, pF, VF, "black")
      }))
    }

    function DF(FF, LF, yF, EF, VF, UF, ZF) {
      const pF = GF.TEXT_SHADOW_WIDTH;
      for (const uF of [-1, 1])
        for (const UF of [-1, 1]) WF(FF, LF, yF + pF * uF, EF + pF * UF, VF, ZF);
      WF(FF, LF, yF, EF, VF, UF)
    }

    function WF(FF, LF, yF, EF, VF, UF) {
      FF.save(), FF.translate(yF, EF), FF.scale(VF, VF), FF.fillStyle = UF, FF.fill(LF), FF.restore()
    }

    function KF(FF, LF, yF) {
      const EF = "object" === typeof FF && null !== FF ? FF : {},
        VF = function(FF, LF, yF) {
          if (!Array.isArray(FF) || 0 === FF.length) return [];
          const EF = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const UF of RF(FF, GF.DEFAULT_FONT_SIZE, yF)) {
            if ("text" !== UF.kind) {
              EF[EF.length - 1].items.push({
                content: UF,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === UF.text.length) continue;
            const FF = EF[EF.length - 1].items.reduce(((FF, LF) => FF + ("text" === LF.content.kind ? uF(LF.content.text) : LF.chars)), 0);
            HF(UF.text, FF).forEach(((FF, LF) => {
              LF > 0 && EF.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), FF.length > 0 && EF[EF.length - 1].items.push({
                content: {
                  ...UF,
                  text: FF
                },
                chars: FF.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let VF = GF.VERTICAL_PADDING / 2;
          for (const UF of EF) {
            if (0 === UF.items.length) continue;
            const {
              width: FF,
              height: EF,
              sizes: ZF
            } = XF(UF.items.map((FF => FF.content)), LF, yF);
            UF.items.forEach(((FF, LF) => {
              FF.size = ZF[LF]
            })), UF.width = FF, UF.height = EF, UF.y = VF, VF += EF + GF.LINE_SPACING
          }
          return EF
        }(EF.content, LF, yF);
      let UF = 0,
        ZF = GF.VERTICAL_PADDING,
        pF = 0;
      for (const uF of VF) {
        UF = Math.max(UF, uF.width + 2 * GF.HORIZONTAL_PADDING), ZF += uF.height + GF.LINE_SPACING;
        for (const FF of uF.items) pF += FF.chars
      }
      const NF = "string" === typeof EF.backgroundColor ? EF.backgroundColor : "#22283b";
      return {
        width: UF,
        height: ZF,
        chars: pF,
        draw: (FF, LF) => {
          const EF = [];
          if (FF.fillStyle = NF, FF.fillRect(0, 0, UF, ZF), null === LF)
            for (const UF of VF) UF.items.length > 0 && kF(UF.items.map((FF => FF.content)), 0, UF.y, UF.height, FF, yF, EF);
          else {
            let UF = 0;
            for (const ZF of VF)
              for (const VF of ZF.items) {
                if (UF >= LF) break;
                PF("text" === VF.content.kind ? {
                  ...VF.content,
                  text: VF.content.text.substring(0, LF - UF)
                } : VF.content, VF.size.x, ZF.y, ZF.height, FF, yF, EF, VF.size.width), UF += VF.chars
              }
          }
          nF(EF, FF)
        }
      }
    }
    var cF = yF(7795),
      mF = yF(1533),
      hF = yF(2823);
    const zF = "#22283b",
      BF = "#1a1e2d",
      oF = 10,
      sF = 3,
      SF = 3;
    var lF = yF(2698),
      OF = yF(41661);
    const jF = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      YF = 64,
      xF = 69;

    function TF(FF) {
      return "object" !== typeof FF || null === FF || Array.isArray(FF) ? void 0 : FF
    }
    const iF = new Set(cF.d);

    function dF(FF, LF) {
      return "string" === typeof FF ? QF(FF, LF) : LF
    }

    function FL(FF) {
      return dF(FF.width, sF)
    }

    function LL(FF, LF) {
      var yF;
      const EF = null !== (yF = FF.applyTo) && void 0 !== yF ? yF : "both";
      return "both" === EF || EF === LF
    }

    function yL(FF) {
      const LF = FL(FF);
      return "glow" === FF.style ? LF * SF : Math.ceil(LF / 2) + 1
    }

    function EL(FF, LF, yF) {
      var EF, VF;
      const UF = null !== (EF = TF(FF.info)) && void 0 !== EF ? EF : {},
        ZF = "string" === typeof FF.name ? FF.name : "",
        pF = UF.subtitle;
      if (Array.isArray(UF.content) && 0 === UF.content.length && !(Array.isArray(pF) && pF.length > 0)) return null;
      const uF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
        HF = "" === ZF || !0 === FF.mesh ? ZF : (0, mF.e)(ZF, !yF.canSeeRealPlayerNames, uF);
      if (!HF && !UF.content) return null;
      const rF = "string" === typeof FF.colour ? FF.colour : "default",
        CF = Object.hasOwn(NF.q, rF) ? NF.q[rF] : void 0,
        JF = UF.content ? RF(UF.content, GF.DEFAULT_FONT_SIZE, yF, CF) : [{
          kind: "text",
          text: HF,
          size: GF.DEFAULT_FONT_SIZE,
          colour: CF
        }],
        eF = [],
        bF = "boolean" === typeof FF.player ? FF.player : Array.isArray(FF.ranks),
        vF = bF ? (0, OF.g)(UF.backgroundColor) : null;
      vF && eF.push({
        kind: "rank",
        rank: vF
      });
      for (const NF of Array.isArray(FF.ranks) ? FF.ranks : []) {
        const FF = wF(NF);
        null !== FF && void 0 !== FF && FF.nameTag && FF.visible && eF.push({
          kind: "rank",
          rank: FF
        })
      }
      eF.push(...JF);
      const QF = bF && "" !== ZF ? yF.socialBadge(ZF) : null;
      null !== QF && eF.push({
        kind: "rank",
        rank: lF.i[QF]
      }), "number" === typeof FF.sN && eF.push({
        kind: "text",
        text: ` ${FF.sN}m`,
        size: GF.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const MF = pF ? RF(pF, GF.DEFAULT_SUBTITLE_FONT_SIZE, yF) : null,
        aF = TF(UF.healthbar),
        qF = TF(UF.border),
        gF = Array.isArray(FF.effects) ? FF.effects.filter((FF => "string" === typeof FF && iF.has(FF))) : [],
        fF = "number" === typeof FF.health ? Math.max(0, Math.min(1, FF.health)) : null,
        tF = XF(eF, LF, yF),
        PF = XF(null !== MF && void 0 !== MF ? MF : [], LF, yF),
        IF = {
          width: GF.EFFECT_ICON_SIZE * gF.length,
          height: gF.length > 0 ? GF.EFFECT_ICON_SIZE : 0
        },
        DF = qF && LL(qF, "nametag") ? yL(qF) : 0,
        WF = dF(null === aF || void 0 === aF ? void 0 : aF.height, oF),
        KF = qF && LL(qF, "healthbar") ? yL(qF) : 0,
        cF = "never" === (null !== (VF = null === aF || void 0 === aF ? void 0 : aF.display) && void 0 !== VF ? VF : "onDamage") ? 0 : WF + KF,
        sF = Math.max(IF.height, DF),
        EL = Math.max(GF.VERTICAL_PADDING, cF, DF);
      let VL = Math.max(tF.width, PF.width, IF.width);
      if (qF) {
        const FF = yL(qF) + GF.HORIZONTAL_PADDING / 2;
        VL = Math.max(VL, Math.max(tF.width, PF.width) + GF.HORIZONTAL_PADDING + 2 * FF)
      }
      const UL = tF.height + PF.height + sF + EL,
        ZL = tF.width + GF.HORIZONTAL_PADDING,
        pL = PF.width + GF.HORIZONTAL_PADDING,
        uL = Math.max(ZL, pL),
        HL = (VL - uL) / 2,
        NL = Math.max(IF.height, DF);
      return {
        width: VL,
        height: UL,
        draw: FF => {
          const LF = [],
            EF = {
              x: HL,
              y: NL,
              width: uL,
              height: tF.height
            };
          if ((0, AF.t)(FF, UF.backgroundColor, EF, zF), kF(eF, (VL - ZL) / 2 + GF.HORIZONTAL_PADDING / 2, NL, tF.height, FF, yF, LF), MF) {
            const EF = NL + tF.height,
              VF = {
                x: HL,
                y: EF,
                width: uL,
                height: PF.height
              };
            (0, AF.t)(FF, UF.subtitleBackgroundColor, VF, BF), kF(MF, (VL - pL) / 2 + GF.HORIZONTAL_PADDING / 2, EF, PF.height, FF, yF, LF)
          }
          let VF = null;
          if (null !== fF) {
            const LF = UL - WF - KF;
            null !== aF && void 0 !== aF && aF.backgroundColour && (FF.fillStyle = aF.backgroundColour, FF.fillRect(HL, LF, uL, WF)), FF.fillStyle = function(FF, LF) {
              const yF = null === FF || void 0 === FF ? void 0 : FF.foregroundColour;
              if ("string" === typeof yF) return yF;
              const EF = [...Array.isArray(yF) && yF.length > 0 ? yF : jF].sort(((FF, LF) => FF.healthFraction - LF.healthFraction)),
                VF = EF.find((FF => LF <= FF.healthFraction));
              return (null !== VF && void 0 !== VF ? VF : EF[EF.length - 1]).colour
            }(aF, fF), FF.fillRect(HL, LF, Math.round(uL * fF), WF), VF = {
              x: HL,
              y: LF,
              width: uL,
              height: WF
            }
          }
          if (qF) {
            const LF = [];
            LL(qF, "nametag") && LF.push({
              x: HL,
              y: NL,
              width: uL,
              height: tF.height + (MF ? PF.height : 0)
            }), VF && LL(qF, "healthbar") && LF.push(VF), LF.length > 0 && function(FF, LF, yF) {
              const EF = FL(LF),
                VF = EF / 2,
                UF = FF => FF.width > 0 && FF.height > 0,
                ZF = yF.map((FF => ({
                  x: FF.x + VF,
                  y: FF.y + VF,
                  width: FF.width - EF,
                  height: FF.height - EF
                }))).filter(UF);
              if (0 === ZF.length) return;
              const pF = LF => {
                const yF = LF.filter(UF);
                if (0 !== yF.length) {
                  FF.beginPath();
                  for (const LF of yF) FF.rect(LF.x, LF.y, LF.width, LF.height);
                  FF.stroke()
                }
              };
              if (FF.save(), (0, AF.y)(FF, "strokeStyle", (0, AF.l)(FF, LF.colour, (0, AF.d)(ZF), "black"), "black"), FF.lineWidth = EF, FF.lineJoin = "round", "glow" === LF.style) {
                var uF;
                (0, AF.y)(FF, "shadowColor", null !== (uF = (0, hF.i)(LF.colour)) && void 0 !== uF ? uF : "black", "black"), FF.shadowBlur = EF * SF, pF(ZF), pF(ZF)
              } else if ("double" === LF.style) {
                pF(ZF);
                const FF = EF + 2;
                pF(ZF.map((LF => ({
                  x: LF.x + FF,
                  y: LF.y + FF,
                  width: LF.width - 2 * FF,
                  height: LF.height - 2 * FF
                }))))
              } else pF(ZF);
              FF.restore()
            }(FF, qF, LF)
          }
          nF(LF, FF);
          for (let UF = 0; UF < gF.length; UF++) {
            const LF = yF.effectImage(gF[UF]);
            LF && (FF.imageSmoothingEnabled = !1, FF.drawImage(LF, 5 + xF * UF, 5, YF, YF))
          }
        }
      }
    }
    var VL = yF(419);

    function UL(FF) {
      const LF = /(\d*\.?\d+)px/.exec(FF);
      return LF ? Number(LF[1]) : null
    }

    function ZL(FF) {
      return FF.split(/[\s,]+/).pop()
    }
    let pL = !1;
    const uL = {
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
        drawText: function(FF, LF, EF, VF, UF, ZF) {
          if (UF <= 0 || ZF <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: pF,
            fontVariant: uF,
            fontWeight: HF,
            fontSize: NF,
            font: rF
          } = this, AF = [pF, uF, HF, `${NF}px`, rF].filter(Boolean).join(" "), CF = [
            [HF, `${NF}px`, ZL(rF)].filter(Boolean).join(" "), `${NF}px sans-serif`
          ], JF = FF.font, GF = function(FF, LF, yF) {
            for (const EF of LF) {
              FF.font = EF;
              const LF = UL(FF.font),
                VF = ZL(EF);
              if (null !== LF && Math.abs(LF - yF) <= .5 && FF.font.toLowerCase().includes(VF.toLowerCase())) return EF
            }
            return null
          }(FF, [AF, ...CF], NF);
          GF !== AF && function(FF, LF, EF) {
            pL || (pL = !0, Promise.resolve().then((() => yF(1616))).then((yF => {
              let {
                JQ: VF
              } = yF;
              VF(new Error("A canvas didn't take canvasTxt's font"), {
                font: FF,
                Ar: LF,
                drawnWith: null !== EF && void 0 !== EF ? EF : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(AF, JF, GF);
          const eF = UL(FF.font);
          if (null === GF && null !== eF && eF > 0) {
            const yF = NF / eF;
            FF.save();
            try {
              return FF.scale(yF, yF), {
                height: this.drawLines(FF, LF, EF / yF, VF / yF, UF / yF, ZF / yF, eF).height * yF
              }
            } finally {
              FF.restore()
            }
          }
          return this.drawLines(FF, LF, EF, VF, UF, ZF, NF)
        },
        drawLines: function(FF, LF, yF, EF, VF, UF, ZF) {
          const pF = yF + VF,
            uF = EF + UF;
          let HF, NF = EF + UF / 2 + ZF / 2;
          "right" === this.align ? (HF = pF, FF.textAlign = "right") : "left" === this.align ? (HF = yF, FF.textAlign = "left") : (HF = yF + VF / 2, FF.textAlign = "center");
          for (const vF of LF) {
            FF.measureText(vF).width >= VF && (LF = LF.replace(vF, ""))
          }
          LF = (0, VL.G)(LF);
          const rF = [],
            AF = LF.split("\n"),
            CF = this.justify ? FF.measureText("\u200a").width : 0;
          AF.forEach((LF => {
            let yF = FF.measureText(LF).width;
            if (yF <= VF) rF.push(LF);
            else {
              let EF = LF;
              const UF = VF;
              let ZF, pF, uF;
              for (yF = FF.measureText(EF).width; yF > UF;) {
                for (ZF = 0, pF = 0, uF = ""; pF < UF;) ZF++, uF = EF.substr(0, ZF), pF = FF.measureText(uF).width;
                ZF--, uF = uF.substr(0, ZF);
                const LF = ZF;
                if (" " !== EF.substr(ZF, 1)) {
                  for (;
                    " " !== EF.substr(ZF, 1) && 0 !== ZF;) ZF--;
                  0 === ZF && (ZF = LF), uF = EF.substr(0, ZF)
                }
                uF = this.justify ? this.justifyLine(FF, uF, CF, "\u200a", VF) : uF, EF = EF.substr(ZF), yF = FF.measureText(EF).width, rF.push(uF)
              }
              yF > 0 && rF.push(EF)
            }
          }));
          const JF = this.lineHeight ? this.lineHeight : this.getTextHeight(FF, LF),
            GF = JF * (rF.length - 1),
            eF = GF / 2;
          let bF = EF;
          "top" === this.vAlign ? NF = EF + ZF : "bottom" === this.vAlign ? (NF = uF - GF, bF = uF) : (bF = EF + UF / 2, NF -= eF), rF.forEach((LF => {
            LF = LF.trim(), FF.fillText(LF, HF, NF), NF += JF
          })), this.debug && (FF.lineWidth = 3, FF.strokeStyle = "#00909e", FF.strokeRect(yF, EF, VF, UF), FF.lineWidth = 2, FF.strokeStyle = "#f6d743", FF.beginPath(), FF.moveTo(HF, EF), FF.lineTo(HF, uF), FF.stroke(), FF.strokeStyle = "#ff6363", FF.beginPath(), FF.moveTo(yF, bF), FF.lineTo(pF, bF), FF.stroke());
          return {
            height: GF + JF
          }
        },
        getTextHeight: function(FF, LF) {
          const yF = FF.textBaseline;
          FF.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: EF
          } = FF.measureText(LF);
          return FF.textBaseline = yF, EF
        },
        justifyLine: function(FF, LF, yF, EF, VF) {
          const UF = LF.trim(),
            ZF = FF.measureText(UF).width,
            pF = UF.split(/\s+/).length - 1,
            uF = Math.floor((VF - ZF) / yF);
          if (pF <= 0 || uF <= 0) return UF;
          const HF = Math.floor(uF / pF);
          let NF = uF - pF * HF,
            rF = [];
          for (let AF = 0; AF < HF; AF++) rF.push(EF);
          rF = rF.join("");
          return UF.replace(/\s+/g, (FF => {
            const LF = NF > 0 ? rF + EF : rF;
            return NF--, FF + LF
          }))
        }
      },
      HL = 256,
      NL = 1024,
      rL = {
        width: 1,
        height: 7 / 8
      };
    var AL = yF(7654);
    const CL = {
      leaderboard: ""
    };
    var JL = yF(41704),
      GL = yF(41634);
    const eL = 2048,
      bL = 256,
      vL = 10,
      QL = 4,
      ML = 65536,
      wL = new TextDecoder;
    let aL = JL.v,
      RL = -1;
    const qL = new Map,
      gL = new Map;
    let fL = 0;
    const tL = new TextEncoder;

    function XL(FF, LF) {
      const yF = tL.encode(JSON.stringify(LF)),
        EF = new Uint8Array(yF.length + 1);
      return EF[0] = FF, EF.set(yF, 1), EF
    }
    const kL = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        sN: null,
        hideNameSeed: null
      },
      PL = [XL(GL.b.Nametag, kL), XL(GL.b.Nametag, {
        ...kL,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), XL(GL.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...EF.c.map(((FF, LF) => XL(GL.b.Board, {
        shared: {
          text: "Ag",
          textSize: LF
        },
        w: 0,
        h: 0
      })))];

    function nL(FF) {
      JL.m.load().then((() => {
        if (FF()) return;
        const LF = "undefined" === typeof document ? (0, ZF.e)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var yF;
        LF && (yF = LF.canvas, PL.map((FF => zL(FF, yF))))
      }))
    }
    let IL = JL.z;

    function DL() {
      qL.clear(), gL.clear()
    }

    function WL(FF, LF) {
      const yF = FF.get(LF);
      return void 0 !== yF && (FF.delete(LF), FF.set(LF, yF)), yF
    }

    function KL(FF, LF, yF) {
      FF.set(LF, yF), FF.size > bL && FF.delete(FF.keys().next().value)
    }

    function cL(FF, LF, yF) {
      if (FF === GL.b.Nametag) {
        let FF = WL(qL, LF);
        return void 0 === FF && (FF = EL(JSON.parse(LF), yF, aL), KL(qL, LF, FF)), FF
      }
      if (FF === GL.b.MultilineText) {
        var VF;
        const FF = JSON.parse(LF),
          EF = JSON.stringify(null !== (VF = FF.box) && void 0 !== VF ? VF : null),
          UF = "number" === typeof FF.shown ? FF.shown : null;
        let ZF = WL(gL, EF);
        void 0 === ZF && (ZF = KF(FF.box, yF, aL), KL(gL, EF, ZF));
        const pF = null === UF ? null : Math.min(Math.max(0, Math.floor(UF)), ZF.chars),
          uF = ZF;
        return {
          width: uF.width,
          height: uF.height,
          draw: FF => {
            uF.draw(FF, pF)
          }
        }
      }
      if (FF === GL.b.Board) return function(FF, LF) {
        var yF;
        if (!LF.canSeePlayerWrittenText) return null;
        const {
          shared: VF,
          w: UF = 0,
          h: ZF = 0
        } = FF, pF = !UF;
        let uF;
        if (pF) {
          var HF, NF;
          uF = null !== (HF = null === VF || void 0 === VF || null === (NF = VF.text) || void 0 === NF ? void 0 : NF.toString()) && void 0 !== HF ? HF : ""
        } else {
          if ("string" !== typeof(null === VF || void 0 === VF ? void 0 : VF.text)) return null;
          uF = VF.text
        }
        if ("" === uF.trim()) return null;
        const rF = null !== (yF = null === VF || void 0 === VF ? void 0 : VF.textSize) && void 0 !== yF ? yF : 0,
          AF = EF.c[rF].ingameFontSize;
        let CF = rL,
          JF = HL;
        pF || (uF = (0, EF.q)(uF, rF, UF, ZF), CF = (0, EF.w)(UF, ZF), JF = Math.min(HL, NL / Math.max(CF.width, CF.height)));
        const GF = Math.round(JF * CF.width),
          eF = Math.round(JF * CF.height),
          bF = JF / HL;
        return {
          width: GF,
          height: eF,
          draw: FF => {
            uL.fontSize = AF * bF, uL.fontWeight = "bold", uL.font = "'Jetbrains Mono', monospace", uL.drawText(FF, uF, 0, (-10 - 7 * rF) * bF, GF, eF)
          }
        }
      }(JSON.parse(LF), aL);
      if (FF === GL.b.Leaderboard) return function(FF, LF, yF) {
        var EF;
        const VF = (0, AL.l)(FF.opts, CL),
          UF = (0, AL.e)(VF, yF),
          ZF = {
            top: (0, AL.h)(VF, (0, AL.n)(FF.top)),
            around: null !== (EF = FF.around) && void 0 !== EF ? EF : null,
            showPlayerText: LF.canSeePlayerWrittenText,
            localPlayerDbId: LF.localPlayerDbId
          };
        return {
          width: UF.pixelWidth,
          height: UF.pixelHeight,
          draw: FF => {
            const {
              a: LF,
              d: yF
            } = FF.getTransform();
            (0, AL.b)(FF, Math.round(UF.pixelWidth * LF), Math.round(UF.pixelHeight * yF), UF, VF, ZF)
          }
        }
      }(JSON.parse(LF), aL, eL);
      throw new Error(`unknown text plane kind ${FF}`)
    }

    function mL(FF, LF) {
      fL < vL && (fL++, console.warn(`[bloxd-wasm-client] ${FF}`, LF))
    }
    const hL = 2 ** Math.floor(Math.log2(eL));

    function zL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (FF.length < 2) return [0, 0];
        const uF = (0, ZF.b)(LF);
        if (!uF) return [0, 0];
        const HF = IL();
        HF !== RL && (RL = HF, DL());
        const [NF] = FF, rF = wL.decode(FF.subarray(1));
        NF !== GL.b.Board && NF !== GL.b.Leaderboard || (aL.boardDrawn(rF, NF === GL.b.Leaderboard), aL.canSeePlayerWrittenText && aL.glyphsShown(rF));
        const AF = NF === GL.b.Leaderboard && (0, UF.o)("boards") ? performance.now() : null;
        let CF;
        uF.save();
        try {
          CF = cL(NF, rF, uF)
        } finally {
          uF.restore()
        }
        if (null === CF || !(CF.width > 0 && CF.height > 0)) return [0, 0];
        const JF = Math.min(1, eL / CF.width, eL / CF.height),
          GF = FF => EF ? function(FF) {
            const LF = 2 ** Math.ceil(Math.log2(FF));
            return Math.min(hL, LF - FF > FF - LF / 2 ? LF / 2 : LF)
          }(FF) : Math.min(eL, Math.ceil(FF * JF)),
          [eF, bF] = [GF(CF.width), GF(CF.height)];
        ! function(FF, LF, yF, EF, VF) {
          const UF = Math.max(FF.width, yF),
            ZF = Math.max(FF.height, EF),
            pF = VF || UF * ZF > Math.max(QL * yF * EF, ML),
            [uF, HF] = pF ? [yF, EF] : [UF, ZF];
          uF === FF.width && HF === FF.height ? LF.clearRect(0, 0, uF, HF) : (FF.width = uF, FF.height = HF)
        }(LF, uF, eF, bF, yF), uF.save();
        try {
          const [FF, LF] = EF ? [eF / CF.width, bF / CF.height] : [JF, JF];
          1 === FF && 1 === LF || uF.scale(FF, LF), CF.draw(uF)
        } finally {
          uF.restore()
        }
        if (null !== AF) try {
          (0, VF.l)(rF, eF, bF, performance.now() - AF)
        } catch (pF) {
          mL("could not count a leaderboard raster", pF)
        }
        return [eF, bF]
      } catch (pF) {
        mL("could not raster a text plane", pF);
        try {
          LF.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9684: (FF, LF, yF) => {
    function EF(FF) {
      let LF = UF[FF];
      const yF = FF.split(" ");
      if (yF.splice(yF.length - 2, 2), yF.length > 0) {
        const FF = yF.join(" "),
          EF = VF[FF];
        EF && (LF = EF)
      }
      return LF
    }
    yF.d(LF, {
      e: () => UF,
      f: () => EF
    });
    const VF = {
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
      UF = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41697: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => QF,
      E: () => bF,
      H: () => vF,
      I: () => wF,
      c: () => VF,
      e: () => JF,
      i: () => ZF,
      m: () => GF,
      o: () => MF,
      q: () => AF,
      r: () => aF,
      v: () => UF,
      w: () => NF,
      y: () => rF
    });
    var EF = yF(2589);
    const VF = [{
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

    function UF(FF) {
      return (0, EF.m)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function ZF(FF, LF) {
      const {
        numLines: yF,
        charsPerLine: EF
      } = VF[LF];
      return RF(FF, yF, EF, !1)
    }
    const pF = 7 / 8,
      uF = .25,
      HF = 8;

    function NF(FF, LF) {
      return {
        width: Math.min(FF, HF) - 2 * uF,
        height: Math.min(LF, HF) - 2 * uF
      }
    }

    function rF(FF, LF, yF) {
      const EF = NF(FF, LF),
        {
          numLines: UF,
          charsPerLine: ZF
        } = VF[yF];
      return {
        numLines: Math.max(1, Math.floor(UF / pF * EF.height)),
        charsPerLine: Math.max(1, Math.floor(ZF * EF.width))
      }
    }

    function AF(FF, LF, yF, EF) {
      const {
        numLines: VF,
        charsPerLine: UF
      } = rF(yF, EF, LF);
      return RF(FF, VF, UF, !1)
    }
    const CF = Math.max(...VF.map(((FF, LF) => {
        const {
          numLines: yF,
          charsPerLine: EF
        } = rF(HF, HF, LF);
        return yF * (3 * EF + 1)
      }))),
      JF = (Math.max(17e3, CF + 1e3), 32e3);

    function GF(FF) {
      return FF.slice(0, JF)
    }
    const eF = 512e3,
      bF = 64,
      vF = eF;

    function QF(FF) {
      const LF = Math.max(0, vF - FF);
      return Math.min(eF, LF)
    }

    function MF(FF, LF) {
      return FF.slice(0, QF(LF))
    }
    const wF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ON: {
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

    function aF(FF, LF) {
      const {
        numLines: yF,
        charsPerLine: EF
      } = wF[LF];
      return RF(FF, yF, EF, !1)
    }

    function RF(FF, LF, yF, EF, VF) {
      (VF || EF) && (FF = FF.slice(0, null !== VF && void 0 !== VF ? VF : LF * yF));
      const UF = FF.split("\n");
      if (UF.length > LF && UF.splice(LF, UF.length - LF), !EF)
        for (let ZF = 0; ZF < UF.length; ZF++) {
          const FF = UF[ZF];
          FF.length > yF && (UF[ZF] = FF.substring(0, yF), UF.length < LF && UF.splice(ZF + 1, 0, FF.substring(yF)))
        }
      return UF.join("\n")
    }
  },
  41653: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => GF,
      f: () => JF,
      j: () => rF
    });
    var EF = yF(39442);
    const VF = !1,
      UF = 12e3,
      ZF = 101,
      pF = EF.c,
      uF = (() => {
        const FF = (UF / 1e3) ** (1 / (ZF - 2)),
          LF = 1e3 / pF,
          yF = [0, 0];
        for (let EF = 2; EF <= ZF; EF++) yF.push(yF[EF - 1] + Math.round(LF * FF ** (EF - 2)) * pF);
        return yF
      })();

    function HF(FF) {
      return FF < ZF ? uF[FF + 1] - uF[FF] : UF
    }

    function NF(FF) {
      return FF <= ZF ? uF[Math.max(FF, 1)] : uF[ZF] + (FF - ZF) * UF
    }

    function rF(FF) {
      let LF;
      if (FF >= uF[ZF]) LF = ZF + Math.floor((FF - uF[ZF]) / UF);
      else
        for (LF = 1; uF[LF + 1] <= FF;) LF++;
      return {
        level: LF,
        xpIntoLevel: FF - NF(LF),
        xpForNextLevel: HF(LF)
      }
    }
    const AF = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      CF = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JF(FF) {
      return CF[function(FF) {
        var LF;
        return (null !== (LF = AF.findLast((LF => {
          let [, yF] = LF;
          return FF >= yF
        }))) && void 0 !== LF ? LF : AF[0])[0]
      }(FF)]
    }
    const GF = "trophy"
  },
  9676: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      VF = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  },
  7795: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41718: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41721: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
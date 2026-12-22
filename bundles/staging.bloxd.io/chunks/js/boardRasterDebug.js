export const id = 8;
export const ids = [8];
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
  7642: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startBoardRasterDebug: () => GF
    });
    var EF = yF(7646);
    const VF = 6e4,
      UF = 5,
      ZF = [...EF.c.values(), EF.e];
    var pF = yF(1669);
    const uF = 1e3,
      HF = [];
    let NF = 0,
      rF = 0,
      AF = 0,
      CF = 0,
      JF = !1;

    function GF() {
      (0, pF.s)() && (0, pF.A)((() => {
        bF(), vF()
      })), CF = Date.now(), document.addEventListener("visibilitychange", (() => {
        JF ||= document.hidden
      })), setInterval(eF, uF)
    }

    function eF() {
      const FF = Date.now(),
        LF = Math.max(0, FF - CF);
      CF = FF;
      const yF = JF || document.hidden;
      if (JF = document.hidden, null === (0, EF.h)()) return bF(), void(0, EF.g)();
      rF += LF, yF && (AF += LF), rF >= VF && bF()
    }

    function bF() {
      const FF = (0, EF.n)();
      if (0 === FF.size && (0 === rF || AF >= rF)) return rF = 0, void(AF = 0);
      const LF = function(FF) {
        let {
          minute: LF,
          hubMs: yF,
          hiddenMs: EF,
          counts: VF
        } = FF;
        const UF = [`boards v1 min=${LF} hubS=${Math.round(yF/1e3)} hidS=${Math.round(EF/1e3)}`];
        for (const pF of ZF) {
          const FF = VF.get(pF);
          if (void 0 === FF || 0 === FF.rasters) continue;
          const LF = (FF.pixels / 1e6).toFixed(1);
          UF.push(`${pF}=${FF.rasters}/${FF.first}/${FF.same}/${FF.top}/${FF.around}/${FF.opts}/${LF}/${Math.round(FF.ms)}`)
        }
        return 1 === UF.length && UF.push("none"), UF.join(" ")
      }({
        minute: NF,
        hubMs: rF,
        hiddenMs: AF,
        counts: FF
      });
      NF++, rF = 0, AF = 0, (0, pF.s)() ? (HF.push(LF), HF.length >= UF && vF()) : (0, pF.i)("boards", LF)
    }

    function vF() {
      for (const FF of HF.splice(0))(0, pF.i)("boards", FF)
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
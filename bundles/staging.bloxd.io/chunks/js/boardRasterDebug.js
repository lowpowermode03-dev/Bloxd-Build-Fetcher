export const id = 8;
export const ids = [8];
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
  7555: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startBoardRasterDebug: () => cI
    });
    var AI = eI(7563);
    const XI = 6e4,
      aI = 5,
      KI = [...AI.c.values(), AI.d];
    var SI = eI(1615);
    const fI = 1e3,
      GI = [];
    let uI = 0,
      yI = 0,
      TI = 0,
      HI = 0,
      vI = !1;

    function cI() {
      (0, SI.u)() && (0, SI.A)((() => {
        BI(), hI()
      })), HI = Date.now(), document.addEventListener("visibilitychange", (() => {
        vI ||= document.hidden
      })), setInterval(JI, fI)
    }

    function JI() {
      const II = Date.now(),
        LI = Math.max(0, II - HI);
      HI = II;
      const eI = vI || document.hidden;
      if (vI = document.hidden, null === (0, AI.g)()) return BI(), void(0, AI.e)();
      yI += LI, eI && (TI += LI), yI >= XI && BI()
    }

    function BI() {
      const II = (0, AI.k)();
      if (0 === II.size && (0 === yI || TI >= yI)) return yI = 0, void(TI = 0);
      const LI = function(II) {
        let {
          minute: LI,
          hubMs: eI,
          hiddenMs: AI,
          counts: XI
        } = II;
        const aI = [`boards v1 min=${LI} hubS=${Math.round(eI/1e3)} hidS=${Math.round(AI/1e3)}`];
        for (const SI of KI) {
          const II = XI.get(SI);
          if (void 0 === II || 0 === II.rasters) continue;
          const LI = (II.pixels / 1e6).toFixed(1);
          aI.push(`${SI}=${II.rasters}/${II.first}/${II.same}/${II.top}/${II.around}/${II.opts}/${LI}/${Math.round(II.ms)}`)
        }
        return 1 === aI.length && aI.push("none"), aI.join(" ")
      }({
        minute: uI,
        hubMs: yI,
        hiddenMs: TI,
        counts: II
      });
      uI++, yI = 0, TI = 0, (0, SI.u)() ? (GI.push(LI), GI.length >= aI && hI()) : (0, SI.l)("boards", LI)
    }

    function hI() {
      for (const II of GI.splice(0))(0, SI.l)("boards", II)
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
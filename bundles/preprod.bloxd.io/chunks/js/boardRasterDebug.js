export const id = 8;
export const ids = [8];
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
  7713: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startBoardRasterDebug: () => eE
    });
    var uE = XE(7715);
    const OE = 6e4,
      pE = 5,
      lE = [...uE.b.values(), uE.e];
    var UE = XE(1726);
    const DE = 1e3,
      qE = [];
    let CE = 0,
      IE = 0,
      cE = 0,
      LE = 0,
      ME = !1;

    function eE() {
      (0, UE.m)() && (0, UE.x)((() => {
        PE(), oE()
      })), LE = Date.now(), document.addEventListener("visibilitychange", (() => {
        ME ||= document.hidden
      })), setInterval(AE, DE)
    }

    function AE() {
      const EE = Date.now(),
        mE = Math.max(0, EE - LE);
      LE = EE;
      const XE = ME || document.hidden;
      if (ME = document.hidden, null === (0, uE.k)()) return PE(), void(0, uE.g)();
      IE += mE, XE && (cE += mE), IE >= OE && PE()
    }

    function PE() {
      const EE = (0, uE.o)();
      if (0 === EE.size && (0 === IE || cE >= IE)) return IE = 0, void(cE = 0);
      const mE = function(EE) {
        let {
          minute: mE,
          hubMs: XE,
          hiddenMs: uE,
          counts: OE
        } = EE;
        const pE = [`boards v1 min=${mE} hubS=${Math.round(XE/1e3)} hidS=${Math.round(uE/1e3)}`];
        for (const UE of lE) {
          const EE = OE.get(UE);
          if (void 0 === EE || 0 === EE.rasters) continue;
          const mE = (EE.pixels / 1e6).toFixed(1);
          pE.push(`${UE}=${EE.rasters}/${EE.first}/${EE.same}/${EE.top}/${EE.around}/${EE.opts}/${mE}/${Math.round(EE.ms)}`)
        }
        return 1 === pE.length && pE.push("none"), pE.join(" ")
      }({
        minute: CE,
        hubMs: IE,
        hiddenMs: cE,
        counts: EE
      });
      CE++, IE = 0, cE = 0, (0, UE.m)() ? (qE.push(mE), qE.length >= pE && oE()) : (0, UE.f)("boards", mE)
    }

    function oE() {
      for (const EE of qE.splice(0))(0, UE.f)("boards", EE)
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
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
export const id = 8;
export const ids = [8];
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
  7738: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startBoardRasterDebug: () => RV
    });
    var kV = FV(7742);
    const iV = 6e4,
      lV = 5,
      fV = [...kV.e.values(), kV.i];
    var KV = FV(1754);
    const yV = 1e3,
      IV = [];
    let dV = 0,
      XV = 0,
      MV = 0,
      LV = 0,
      jV = !1;

    function RV() {
      (0, KV.s)() && (0, KV.y)((() => {
        gV(), YV()
      })), LV = Date.now(), document.addEventListener("visibilitychange", (() => {
        jV ||= document.hidden
      })), setInterval(eV, yV)
    }

    function eV() {
      const VV = Date.now(),
        GV = Math.max(0, VV - LV);
      LV = VV;
      const FV = jV || document.hidden;
      if (jV = document.hidden, null === (0, kV.m)()) return gV(), void(0, kV.l)();
      XV += GV, FV && (MV += GV), XV >= iV && gV()
    }

    function gV() {
      const VV = (0, kV.q)();
      if (0 === VV.size && (0 === XV || MV >= XV)) return XV = 0, void(MV = 0);
      const GV = function(VV) {
        let {
          minute: GV,
          hubMs: FV,
          hiddenMs: kV,
          counts: iV
        } = VV;
        const lV = [`boards v1 min=${GV} hubS=${Math.round(FV/1e3)} hidS=${Math.round(kV/1e3)}`];
        for (const KV of fV) {
          const VV = iV.get(KV);
          if (void 0 === VV || 0 === VV.rasters) continue;
          const GV = (VV.pixels / 1e6).toFixed(1);
          lV.push(`${KV}=${VV.rasters}/${VV.first}/${VV.same}/${VV.top}/${VV.around}/${VV.opts}/${GV}/${Math.round(VV.ms)}`)
        }
        return 1 === lV.length && lV.push("none"), lV.join(" ")
      }({
        minute: dV,
        hubMs: XV,
        hiddenMs: MV,
        counts: VV
      });
      dV++, XV = 0, MV = 0, (0, KV.s)() ? (IV.push(GV), IV.length >= lV && YV()) : (0, KV.l)("boards", GV)
    }

    function YV() {
      for (const VV of IV.splice(0))(0, KV.l)("boards", VV)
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
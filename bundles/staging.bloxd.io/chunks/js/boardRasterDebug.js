export const id = 8;
export const ids = [8];
export const modules = {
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
  8557: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startBoardRasterDebug: () => VU
    });
    var EU = aU(8565);
    const cU = 6e4,
      XU = 5,
      dU = [...EU.d.values(), EU.e];

    function HU(UU) {
      let {
        minute: pU,
        hubMs: aU,
        hiddenMs: EU,
        counts: cU
      } = UU;
      const XU = [`boards v1 min=${pU} hubS=${Math.round(aU/1e3)} hidS=${Math.round(EU/1e3)}`];
      for (const HU of dU) {
        const UU = cU.get(HU);
        if (void 0 === UU || 0 === UU.rasters) continue;
        const pU = (UU.pixels / 1e6).toFixed(1);
        XU.push(`${HU}=${UU.rasters}/${UU.first}/${UU.same}/${UU.top}/${UU.around}/${UU.opts}/${pU}/${Math.round(UU.ms)}`)
      }
      return 1 === XU.length && XU.push("none"), XU.join(" ")
    }
    var sU = aU(2387);
    const hU = 1e3,
      DU = [];
    let vU = 0,
      AU = 0,
      nU = 0,
      MU = 0,
      KU = !1;

    function VU() {
      (0, sU.o)() && (0, sU.t)((() => {
        CU(), rU()
      })), MU = Date.now(), document.addEventListener("visibilitychange", (() => {
        KU ||= document.hidden
      })), setInterval(bU, hU)
    }

    function bU() {
      const UU = Date.now(),
        pU = Math.max(0, UU - MU);
      MU = UU;
      const aU = KU || document.hidden;
      if (KU = document.hidden, null === (0, EU.k)()) return CU(), void(0, EU.h)();
      AU += pU, aU && (nU += pU), AU >= cU && CU()
    }

    function CU() {
      const UU = (0, EU.q)();
      if (0 === UU.size && (0 === AU || nU >= AU)) return AU = 0, void(nU = 0);
      const pU = HU({
        minute: vU,
        hubMs: AU,
        hiddenMs: nU,
        counts: UU
      });
      vU++, AU = 0, nU = 0, (0, sU.o)() ? (DU.push(pU), DU.length >= XU && rU()) : (0, sU.h)("boards", pU)
    }

    function rU() {
      for (const UU of DU.splice(0))(0, sU.h)("boards", UU)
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
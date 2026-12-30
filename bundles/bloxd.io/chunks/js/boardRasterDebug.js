export const id = 8;
export const ids = [8];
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
  8496: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startBoardRasterDebug: () => tK
    });
    var pK = iK(8505);
    const aK = 6e4,
      AK = 5,
      XK = [...pK.b.values(), pK.c];
    var VK = iK(2373);
    const rK = 1e3,
      QK = [];
    let WK = 0,
      UK = 0,
      vK = 0,
      sK = 0,
      jK = !1;

    function tK() {
      (0, VK.r)() && (0, VK.A)((() => {
        cK(), PK()
      })), sK = Date.now(), document.addEventListener("visibilitychange", (() => {
        jK ||= document.hidden
      })), setInterval(RK, rK)
    }

    function RK() {
      const KK = Date.now(),
        wK = Math.max(0, KK - sK);
      sK = KK;
      const iK = jK || document.hidden;
      if (jK = document.hidden, null === (0, pK.g)()) return cK(), void(0, pK.e)();
      UK += wK, iK && (vK += wK), UK >= aK && cK()
    }

    function cK() {
      const KK = (0, pK.k)();
      if (0 === KK.size && (0 === UK || vK >= UK)) return UK = 0, void(vK = 0);
      const wK = function(KK) {
        let {
          minute: wK,
          hubMs: iK,
          hiddenMs: pK,
          counts: aK
        } = KK;
        const AK = [`boards v1 min=${wK} hubS=${Math.round(iK/1e3)} hidS=${Math.round(pK/1e3)}`];
        for (const VK of XK) {
          const KK = aK.get(VK);
          if (void 0 === KK || 0 === KK.rasters) continue;
          const wK = (KK.pixels / 1e6).toFixed(1);
          AK.push(`${VK}=${KK.rasters}/${KK.first}/${KK.same}/${KK.top}/${KK.around}/${KK.opts}/${wK}/${Math.round(KK.ms)}`)
        }
        return 1 === AK.length && AK.push("none"), AK.join(" ")
      }({
        minute: WK,
        hubMs: UK,
        hiddenMs: vK,
        counts: KK
      });
      WK++, UK = 0, vK = 0, (0, VK.r)() ? (QK.push(wK), QK.length >= AK && PK()) : (0, VK.l)("boards", wK)
    }

    function PK() {
      for (const KK of QK.splice(0))(0, VK.l)("boards", KK)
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
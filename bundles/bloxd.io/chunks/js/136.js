export const id = 136;
export const ids = [136];
export const modules = {
  10245: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      d: () => CF,
      e: () => rF,
      f: () => JF
    });
    var EF = yF(70),
      VF = yF(7857),
      UF = yF(1984),
      ZF = yF(7848),
      pF = yF(10250),
      uF = yF(1374);
    const HF = "shaderPackListingView",
      NF = "shaderPackListingFilterOpen";

    function rF() {
      var FF;
      const [LF, yF] = (0, pF.c)(HF, VF.L[0]);
      return [null !== (FF = VF.L.find((FF => FF === LF))) && void 0 !== FF ? FF : VF.L[0], yF]
    }

    function AF() {
      (0, EF.useEffect)((() => () => {
        window.location.pathname.startsWith(ZF._) || (0, ZF.o)()
      }), [])
    }

    function CF() {
      return (0, pF.c)(NF, !1)
    }

    function JF() {
      const {
        userContext: FF,
        isUserContextUpdating: LF
      } = (0, uF.e)(), [yF, VF] = (0, EF.useState)(null), ZF = (0, EF.useRef)(new Set);

      function pF(FF, LF) {
        VF((yF => {
          const EF = new Set(yF);
          return LF ? EF.add(FF) : EF.delete(FF), EF
        }))
      }
      return (0, EF.useEffect)((() => {
        if (LF) return;
        let yF = !1;
        return UF.b.getFavouriteShaderPacks(FF).then((FF => {
          yF || VF(new Set(FF))
        })).catch((FF => {
          console.error("Failed to get favourite shader packs", FF), yF || VF(new Set)
        })), () => {
          yF = !0
        }
      }), [FF, LF]), {
        isFavourite: FF => null === yF ? null : yF.has(FF),
        toggle: function(LF) {
          if (null === yF || ZF.current.has(LF)) return;
          ZF.current.add(LF);
          const EF = !yF.has(LF);
          pF(LF, EF), (EF ? UF.b.favouriteShaderPack(FF, LF) : UF.b.unfavouriteShaderPack(FF, LF)).catch((FF => {
            console.error("Failed to change a favourite shader pack", FF), pF(LF, !EF)
          })).finally((() => {
            ZF.current.delete(LF)
          }))
        }
      }
    }
  },
  7848: (FF, LF, yF) => {
    yF.d(LF, {
      $: () => mF,
      B: () => zF,
      E: () => GF,
      I: () => vF,
      J: () => XF,
      K: () => rF,
      M: () => PF,
      Q: () => eF,
      U: () => hF,
      Y: () => cF,
      _: () => ZF,
      c: () => uF,
      db: () => HF,
      g: () => QF,
      gb: () => pF,
      h: () => fF,
      ib: () => WF,
      kb: () => KF,
      l: () => bF,
      lb: () => MF,
      o: () => CF,
      ob: () => kF,
      p: () => AF,
      s: () => nF,
      u: () => JF,
      x: () => IF
    });
    var EF = yF(7857),
      VF = yF(683),
      UF = yF(7029);
    const ZF = "/shader-packs",
      pF = `${ZF}/publish`,
      uF = "/docs/shaders";

    function HF(FF) {
      return `${ZF}/${encodeURIComponent(FF)}`
    }
    let NF = null;

    function rF(FF) {
      NF = {
        path: FF,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function AF() {
      return NF
    }

    function CF() {
      NF = null
    }

    function JF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const GF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      eF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bF(FF, LF) {
      return FF.withFeatures.includes(LF) ? "with" : FF.withoutFeatures.includes(LF) ? "without" : null
    }

    function vF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function QF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function MF(FF, LF) {
      const yF = bF(FF, LF),
        EF = FF => FF.filter((FF => FF !== LF));
      return {
        withFeatures: null === yF ? [...FF.withFeatures, LF] : EF(FF.withFeatures),
        withoutFeatures: "with" === yF ? [...FF.withoutFeatures, LF] : EF(FF.withoutFeatures)
      }
    }
    const wF = "section",
      aF = "sort",
      RF = "filters",
      qF = "q",
      gF = "banned",
      fF = "popular",
      tF = "strict";

    function XF(FF) {
      var LF, yF, VF;
      const ZF = FF.get(wF),
        pF = (null !== (LF = FF.get(RF)) && void 0 !== LF ? LF : tF).split(","),
        uF = FF.get(gF);
      return {
        section: "favourites" === ZF || "mine" === ZF ? ZF : "explore",
        sort: null !== (yF = EF.F.find((LF => LF === FF.get(aF)))) && void 0 !== yF ? yF : fF,
        withFeatures: GF.filter((FF => pF.includes(FF) && !pF.includes(`-${FF}`))),
        withoutFeatures: GF.filter((FF => pF.includes(`-${FF}`))),
        searchQuery: (null === (VF = FF.get(qF)) || void 0 === VF ? void 0 : VF.slice(0, EF.R)) || null,
        pageNumber: (0, UF.f)(FF.get(UF.c)),
        banned: "only" === uF ? "with" : "include" === uF ? null : "without"
      }
    }

    function kF(FF, LF) {
      var yF;
      const EF = DF(LF);
      (0, UF.g)(FF, wF, "explore" === LF.section ? null : LF.section), (0, UF.g)(FF, aF, LF.sort === fF ? null : LF.sort), (0, UF.g)(FF, RF, EF === tF ? null : EF), (0, UF.g)(FF, qF, LF.searchQuery), (0, UF.g)(FF, gF, null !== (yF = QF(LF.banned)) && void 0 !== yF ? yF : null), (0, UF.j)(FF, LF.pageNumber)
    }

    function PF(FF) {
      const LF = new URLSearchParams;
      return kF(LF, {
        section: "explore",
        sort: fF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${ZF}?${LF.toString()}`
    }

    function nF(FF) {
      return DF(FF) === tF
    }

    function IF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || DF(FF) !== tF
    }

    function DF(FF) {
      return GF.flatMap((LF => {
        const yF = bF(FF, LF);
        return "with" === yF ? [LF] : "without" === yF ? [`-${LF}`] : []
      })).join(",")
    }
    const WF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      KF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function cF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function mF(FF, LF, yF, VF) {
      const UF = [];
      FF.isBanned && UF.push({
        tone: "warning",
        text: VF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: ZF
      } = FF;
      if (null === FF.brokenError || ZF && !ZF.error || UF.push({
          tone: "warning",
          text: VF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== ZF && void 0 !== ZF && ZF.error) UF.push({
        tone: "warning",
        text: VF(LF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, EF.m)(ZF.error) ? null : ZF.error
      });
      else if (ZF) {
        const FF = null === ZF.renderNotBefore ? 0 : ZF.renderNotBefore - yF,
          EF = String(Math.ceil(FF / 6e4)),
          pF = VF(LF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: EF
          });
        UF.push({
          tone: "info",
          text: pF,
          detail: null
        })
      }
      return FF.listed || UF.push({
        tone: "info",
        text: VF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), UF
    }

    function hF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function zF(FF, LF, yF) {
      return FF instanceof VF.d && FF.errorMessageForUser ? FF.errorMessageForUser : LF(yF)
    }
  },
  10250: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(70),
      VF = yF(36);

    function UF(FF, LF) {
      var yF;
      const [UF, ZF] = (0, EF.useState)(null !== (yF = VF.g.getItem(FF)) && void 0 !== yF ? yF : LF);
      return [UF, LF => {
        VF.g.setItem(FF, LF), ZF(LF)
      }]
    }
  },
  7857: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => aF,
      F: () => UF,
      I: () => pF,
      K: () => ZF,
      L: () => EF,
      P: () => AF,
      R: () => NF,
      T: () => wF,
      V: () => rF,
      X: () => HF,
      e: () => GF,
      f: () => bF,
      h: () => eF,
      l: () => CF,
      m: () => MF,
      q: () => JF,
      u: () => RF,
      v: () => uF,
      z: () => VF
    });
    const EF = ["forest", "desert", "water", "night", "cave"];
    const VF = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      UF = ["popular", "updated", "newest"],
      ZF = 3,
      pF = 32,
      uF = 300;

    function HF(FF, LF) {
      return FF.slice(0, LF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const NF = 64,
      rF = 512,
      AF = 18e5;

    function CF(FF) {
      const LF = FF,
        yF = null === LF || void 0 === LF ? void 0 : LF.files;
      return "number" === typeof(null === LF || void 0 === LF ? void 0 : LF.apiVersion) && "string" === typeof LF.name && (null === LF.author || "string" === typeof LF.author) && (void 0 === LF.keepCircleShadows || "boolean" === typeof LF.keepCircleShadows) && "object" === typeof yF && null !== yF && Object.values(yF).every((FF => "string" === typeof FF))
    }

    function JF(FF, LF) {
      return {
        apiVersion: LF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === LF.keepCircleShadows
      }
    }
    const GF = "Bloxdhub",
      eF = "https://bloxdhub.com/shaders";

    function bF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const vF = "Screenshot generation failed.",
      QF = "Its screenshots couldn't be generated:";

    function MF(FF) {
      var LF;
      return FF === vF || null !== (LF = null === FF || void 0 === FF ? void 0 : FF.startsWith(QF)) && void 0 !== LF && LF
    }

    function wF(FF, LF) {
      return `shaderPacks/${FF}/${LF}.json`
    }

    function aF(FF, LF, yF, EF) {
      return null === LF.renderId ? RF(FF, LF.baselineVersion, yF, EF) : `${FF}/${function(FF,LF,yF,EF){return`shaderPacks/${FF}/${LF}/${yF}-${EF}.webp`}(LF.packId,LF.renderId,yF,EF)}`
    }

    function RF(FF, LF, yF, EF) {
      return `${FF}/${function(FF,LF,yF){return`shaderPacks/baseline/${FF}/${LF}-${yF}.webp`}(LF,yF,EF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
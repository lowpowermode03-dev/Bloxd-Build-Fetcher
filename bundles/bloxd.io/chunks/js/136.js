export const id = 136;
export const ids = [136];
export const modules = {
  10056: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      e: () => HI,
      i: () => yI,
      j: () => vI
    });
    var AI = eI(73),
      XI = eI(7750),
      aI = eI(1905),
      KI = eI(7748),
      SI = eI(10065),
      fI = eI(1367);
    const GI = "shaderPackListingView",
      uI = "shaderPackListingFilterOpen";

    function yI() {
      var II;
      const [LI, eI] = (0, SI.b)(GI, XI.M[0]);
      return [null !== (II = XI.M.find((II => II === LI))) && void 0 !== II ? II : XI.M[0], eI]
    }

    function TI() {
      (0, AI.useEffect)((() => () => {
        window.location.pathname.startsWith(KI.V) || (0, KI.l)()
      }), [])
    }

    function HI() {
      return (0, SI.b)(uI, !1)
    }

    function vI() {
      const {
        userContext: II,
        isUserContextUpdating: LI
      } = (0, fI.d)(), [eI, XI] = (0, AI.useState)(null), KI = (0, AI.useRef)(new Set);

      function SI(II, LI) {
        XI((eI => {
          const AI = new Set(eI);
          return LI ? AI.add(II) : AI.delete(II), AI
        }))
      }
      return (0, AI.useEffect)((() => {
        if (LI) return;
        let eI = !1;
        return aI.b.getFavouriteShaderPacks(II).then((II => {
          eI || XI(new Set(II))
        })).catch((II => {
          console.error("Failed to get favourite shader packs", II), eI || XI(new Set)
        })), () => {
          eI = !0
        }
      }), [II, LI]), {
        isFavourite: II => null === eI ? null : eI.has(II),
        toggle: function(LI) {
          if (null === eI || KI.current.has(LI)) return;
          KI.current.add(LI);
          const AI = !eI.has(LI);
          SI(LI, AI), (AI ? aI.b.favouriteShaderPack(II, LI) : aI.b.unfavouriteShaderPack(II, LI)).catch((II => {
            console.error("Failed to change a favourite shader pack", II), SI(LI, !AI)
          })).finally((() => {
            KI.current.delete(LI)
          }))
        }
      }
    }
  },
  7748: (II, LI, eI) => {
    eI.d(LI, {
      $: () => SI,
      B: () => hI,
      E: () => FI,
      G: () => yI,
      K: () => nI,
      N: () => JI,
      P: () => iI,
      T: () => jI,
      V: () => KI,
      Z: () => QI,
      _: () => GI,
      cb: () => NI,
      e: () => fI,
      f: () => pI,
      fb: () => ZI,
      h: () => sI,
      ib: () => zI,
      j: () => BI,
      kb: () => lI,
      l: () => HI,
      n: () => TI,
      r: () => DI,
      s: () => vI,
      t: () => OI,
      x: () => VI,
      y: () => cI
    });
    var AI = eI(7750),
      XI = eI(707),
      aI = eI(6863);
    const KI = "/shader-packs",
      SI = `${KI}/publish`,
      fI = "/docs/shaders";

    function GI(II) {
      return `${KI}/${encodeURIComponent(II)}`
    }
    let uI = null;

    function yI(II) {
      uI = {
        path: II,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function TI() {
      return uI
    }

    function HI() {
      uI = null
    }

    function vI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const cI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      JI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function BI(II, LI) {
      return II.withFeatures.includes(LI) ? "with" : II.withoutFeatures.includes(LI) ? "without" : null
    }

    function hI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function pI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function zI(II, LI) {
      const eI = BI(II, LI),
        AI = II => II.filter((II => II !== LI));
      return {
        withFeatures: null === eI ? [...II.withFeatures, LI] : AI(II.withFeatures),
        withoutFeatures: "with" === eI ? [...II.withoutFeatures, LI] : AI(II.withoutFeatures)
      }
    }
    const dI = "section",
      CI = "sort",
      wI = "filters",
      mI = "q",
      UI = "banned",
      sI = "popular",
      WI = "strict";

    function FI(II) {
      var LI, eI, XI;
      const KI = II.get(dI),
        SI = (null !== (LI = II.get(wI)) && void 0 !== LI ? LI : WI).split(","),
        fI = II.get(UI);
      return {
        section: "favourites" === KI || "mine" === KI ? KI : "explore",
        sort: null !== (eI = AI.F.find((LI => LI === II.get(CI)))) && void 0 !== eI ? eI : sI,
        withFeatures: cI.filter((II => SI.includes(II) && !SI.includes(`-${II}`))),
        withoutFeatures: cI.filter((II => SI.includes(`-${II}`))),
        searchQuery: (null === (XI = II.get(mI)) || void 0 === XI ? void 0 : XI.slice(0, AI.P)) || null,
        pageNumber: (0, aI.i)(II.get(aI.e)),
        banned: "only" === fI ? "with" : "include" === fI ? null : "without"
      }
    }

    function lI(II, LI) {
      var eI;
      const AI = MI(LI);
      (0, aI.j)(II, dI, "explore" === LI.section ? null : LI.section), (0, aI.j)(II, CI, LI.sort === sI ? null : LI.sort), (0, aI.j)(II, wI, AI === WI ? null : AI), (0, aI.j)(II, mI, LI.searchQuery), (0, aI.j)(II, UI, null !== (eI = pI(LI.banned)) && void 0 !== eI ? eI : null), (0, aI.n)(II, LI.pageNumber)
    }

    function nI(II) {
      const LI = new URLSearchParams;
      return lI(LI, {
        section: "explore",
        sort: sI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${KI}?${LI.toString()}`
    }

    function DI(II) {
      return MI(II) === WI
    }

    function OI(II) {
      return null !== II.searchQuery || "with" === II.banned || MI(II) !== WI
    }

    function MI(II) {
      return cI.flatMap((LI => {
        const eI = BI(II, LI);
        return "with" === eI ? [LI] : "without" === eI ? [`-${LI}`] : []
      })).join(",")
    }
    const NI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      ZI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function jI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function QI(II, LI, eI, XI) {
      const aI = [];
      II.isBanned && aI.push({
        tone: "warning",
        text: XI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: KI
      } = II;
      if (null === II.brokenError || KI && !KI.error || aI.push({
          tone: "warning",
          text: XI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== KI && void 0 !== KI && KI.error) aI.push({
        tone: "warning",
        text: XI(LI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, AI.l)(KI.error) ? null : KI.error
      });
      else if (KI) {
        const II = null === KI.renderNotBefore ? 0 : KI.renderNotBefore - eI,
          AI = String(Math.ceil(II / 6e4)),
          SI = XI(LI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: AI
          });
        aI.push({
          tone: "info",
          text: SI,
          detail: null
        })
      }
      return II.listed || aI.push({
        tone: "info",
        text: XI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), aI
    }

    function iI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function VI(II, LI, eI) {
      return II instanceof XI.d && II.errorMessageForUser ? II.errorMessageForUser : LI(eI)
    }
  },
  10065: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI = eI(73),
      XI = eI(42);

    function aI(II, LI) {
      var eI;
      const [aI, KI] = (0, AI.useState)(null !== (eI = XI.g.getItem(II)) && void 0 !== eI ? eI : LI);
      return [aI, LI => {
        XI.g.setItem(II, LI), KI(LI)
      }]
    }
  },
  7750: (II, LI, eI) => {
    eI.d(LI, {
      D: () => CI,
      F: () => aI,
      H: () => SI,
      I: () => KI,
      M: () => AI,
      O: () => TI,
      P: () => uI,
      R: () => dI,
      S: () => yI,
      V: () => GI,
      d: () => cI,
      f: () => BI,
      g: () => JI,
      i: () => HI,
      l: () => zI,
      p: () => vI,
      s: () => wI,
      v: () => fI,
      z: () => XI
    });
    const AI = ["forest", "desert", "water", "night", "cave"];
    const XI = {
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
      aI = ["popular", "updated", "newest"],
      KI = 3,
      SI = 32,
      fI = 300;

    function GI(II, LI) {
      return II.slice(0, LI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      yI = 512,
      TI = 18e5;

    function HI(II) {
      const LI = II,
        eI = null === LI || void 0 === LI ? void 0 : LI.files;
      return "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.apiVersion) && "string" === typeof LI.name && (null === LI.author || "string" === typeof LI.author) && (void 0 === LI.keepCircleShadows || "boolean" === typeof LI.keepCircleShadows) && "object" === typeof eI && null !== eI && Object.values(eI).every((II => "string" === typeof II))
    }

    function vI(II, LI) {
      return {
        apiVersion: LI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === LI.keepCircleShadows
      }
    }
    const cI = "Bloxdhub",
      JI = "https://bloxdhub.com/shaders";

    function BI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const hI = "Screenshot generation failed.",
      pI = "Its screenshots couldn't be generated:";

    function zI(II) {
      var LI;
      return II === hI || null !== (LI = null === II || void 0 === II ? void 0 : II.startsWith(pI)) && void 0 !== LI && LI
    }

    function dI(II, LI) {
      return `shaderPacks/${II}/${LI}.json`
    }

    function CI(II, LI, eI, AI) {
      return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
    }

    function wI(II, LI, eI, AI) {
      return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
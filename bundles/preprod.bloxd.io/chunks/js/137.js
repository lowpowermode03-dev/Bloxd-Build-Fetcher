export const id = 137;
export const ids = [137];
export const modules = {
  10331: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      e: () => LV,
      i: () => XV,
      m: () => jV
    });
    var kV = FV(76),
      iV = FV(7961),
      lV = FV(2019),
      fV = FV(7957),
      KV = FV(10336),
      yV = FV(1472);
    const IV = "shaderPackListingView",
      dV = "shaderPackListingFilterOpen";

    function XV() {
      var VV;
      const [GV, FV] = (0, KV.c)(IV, iV.O[0]);
      return [null !== (VV = iV.O.find((VV => VV === GV))) && void 0 !== VV ? VV : iV.O[0], FV]
    }

    function MV() {
      (0, kV.useEffect)((() => () => {
        window.location.pathname.startsWith(fV.N) || (0, fV.k)()
      }), [])
    }

    function LV() {
      return (0, KV.c)(dV, !1)
    }

    function jV() {
      const {
        userContext: VV,
        isUserContextUpdating: GV
      } = (0, yV.e)(), [FV, iV] = (0, kV.useState)(null), fV = (0, kV.useRef)(new Set);

      function KV(VV, GV) {
        iV((FV => {
          const kV = new Set(FV);
          return GV ? kV.add(VV) : kV.delete(VV), kV
        }))
      }
      return (0, kV.useEffect)((() => {
        if (GV) return;
        let FV = !1;
        return lV.e.getFavouriteShaderPacks(VV).then((VV => {
          FV || iV(new Set(VV))
        })).catch((VV => {
          console.error("Failed to get favourite shader packs", VV), FV || iV(new Set)
        })), () => {
          FV = !0
        }
      }), [VV, GV]), {
        isFavourite: VV => null === FV ? null : FV.has(VV),
        toggle: function(GV) {
          if (null === FV || fV.current.has(GV)) return;
          fV.current.add(GV);
          const kV = !FV.has(GV);
          KV(GV, kV), (kV ? lV.e.favouriteShaderPack(VV, GV) : lV.e.unfavouriteShaderPack(VV, GV)).catch((VV => {
            console.error("Failed to change a favourite shader pack", VV), KV(GV, !kV)
          })).finally((() => {
            fV.current.delete(GV)
          }))
        }
      }
    }
  },
  7957: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => BV,
      D: () => XV,
      E: () => mV,
      H: () => eV,
      I: () => ZV,
      K: () => uV,
      N: () => fV,
      Q: () => rV,
      T: () => IV,
      U: () => KV,
      V: () => JV,
      W: () => EV,
      Z: () => oV,
      d: () => yV,
      e: () => wV,
      f: () => cV,
      j: () => gV,
      k: () => LV,
      n: () => MV,
      o: () => DV,
      p: () => jV,
      q: () => CV,
      t: () => WV,
      v: () => RV,
      y: () => YV,
      z: () => aV
    });
    var kV = FV(7961),
      iV = FV(453),
      lV = FV(7061);
    const fV = "/shader-packs",
      KV = `${fV}/publish`,
      yV = "/docs/shaders";

    function IV(VV) {
      return `${fV}/${encodeURIComponent(VV)}`
    }
    let dV = null;

    function XV(VV) {
      dV = {
        path: VV,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function MV() {
      return dV
    }

    function LV() {
      dV = null
    }

    function jV(VV) {
      return VV.playerHasRank("developer") || VV.playerHasRank("admin")
    }
    const RV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      eV = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gV(VV, GV) {
      return VV.withFeatures.includes(GV) ? "with" : VV.withoutFeatures.includes(GV) ? "without" : null
    }

    function YV(VV) {
      return null === VV ? "with" : "with" === VV ? "without" : null
    }

    function wV(VV) {
      return "with" === VV ? "only" : null === VV ? "include" : void 0
    }

    function oV(VV, GV) {
      const FV = gV(VV, GV),
        kV = VV => VV.filter((VV => VV !== GV));
      return {
        withFeatures: null === FV ? [...VV.withFeatures, GV] : kV(VV.withFeatures),
        withoutFeatures: "with" === FV ? [...VV.withoutFeatures, GV] : kV(VV.withoutFeatures)
      }
    }
    const OV = "section",
      tV = "sort",
      qV = "filters",
      AV = "q",
      TV = "banned",
      cV = "popular",
      pV = "strict";

    function aV(VV) {
      var GV, FV, iV;
      const fV = VV.get(OV),
        KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
        yV = VV.get(TV);
      return {
        section: "favourites" === fV || "mine" === fV ? fV : "explore",
        sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
        withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
        withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
        searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
        pageNumber: (0, lV.e)(VV.get(lV.d)),
        banned: "only" === yV ? "with" : "include" === yV ? null : "without"
      }
    }

    function BV(VV, GV) {
      var FV;
      const kV = UV(GV);
      (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), (0, lV.k)(VV, GV.pageNumber)
    }

    function mV(VV) {
      const GV = new URLSearchParams;
      return BV(GV, {
        section: "explore",
        sort: cV,
        withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${fV}?${GV.toString()}`
    }

    function DV(VV) {
      return UV(VV) === pV
    }

    function CV(VV) {
      return null !== VV.searchQuery || "with" === VV.banned || UV(VV) !== pV
    }

    function UV(VV) {
      return RV.flatMap((GV => {
        const FV = gV(VV, GV);
        return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
      })).join(",")
    }
    const JV = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      EV = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function uV(VV) {
      return Math.round(100 * Math.max(0, 1 - 1 / VV))
    }

    function rV(VV, GV, FV, iV) {
      const lV = [];
      VV.isBanned && lV.push({
        tone: "warning",
        text: iV("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: fV
      } = VV;
      if (null === VV.brokenError || fV && !fV.error || lV.push({
          tone: "warning",
          text: iV("shaderPackListing:ownerBroken"),
          detail: VV.brokenError
        }), null !== fV && void 0 !== fV && fV.error) lV.push({
        tone: "warning",
        text: iV(GV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kV.q)(fV.error) ? null : fV.error
      });
      else if (fV) {
        const VV = null === fV.renderNotBefore ? 0 : fV.renderNotBefore - FV,
          kV = String(Math.ceil(VV / 6e4)),
          KV = iV(GV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kV
          });
        lV.push({
          tone: "info",
          text: KV,
          detail: null
        })
      }
      return VV.listed || lV.push({
        tone: "info",
        text: iV("shaderPackListing:ownerUnlisted"),
        detail: null
      }), lV
    }

    function ZV(VV) {
      return Math.max(1, Math.round(VV / 1024))
    }

    function WV(VV, GV, FV) {
      return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
    }
  },
  10336: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(76),
      iV = FV(36);

    function lV(VV, GV) {
      var FV;
      const [lV, fV] = (0, kV.useState)(null !== (FV = iV.j.getItem(VV)) && void 0 !== FV ? FV : GV);
      return [lV, GV => {
        iV.j.setItem(VV, GV), fV(GV)
      }]
    }
  },
  7961: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => iV,
      E: () => tV,
      H: () => lV,
      J: () => KV,
      K: () => fV,
      O: () => kV,
      S: () => MV,
      T: () => dV,
      U: () => OV,
      V: () => XV,
      Y: () => IV,
      e: () => RV,
      i: () => gV,
      l: () => eV,
      n: () => LV,
      q: () => oV,
      r: () => jV,
      v: () => qV,
      y: () => yV
    });
    const kV = ["forest", "desert", "water", "night", "cave"];
    const iV = {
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
      lV = ["popular", "updated", "newest"],
      fV = 3,
      KV = 32,
      yV = 300;

    function IV(VV, GV) {
      return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dV = 64,
      XV = 512,
      MV = 18e5;

    function LV(VV) {
      const GV = VV,
        FV = null === GV || void 0 === GV ? void 0 : GV.files;
      return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof FV && null !== FV && Object.values(FV).every((VV => "string" === typeof VV))
    }

    function jV(VV, GV) {
      return {
        apiVersion: GV.apiVersion,
        name: VV.name,
        author: VV.ownerName,
        description: VV.description || null,
        keepCircleShadows: !0 === GV.keepCircleShadows
      }
    }
    const RV = "Bloxdhub",
      eV = "https://bloxdhub.com/shaders";

    function gV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const YV = "Screenshot generation failed.",
      wV = "Its screenshots couldn't be generated:";

    function oV(VV) {
      var GV;
      return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
    }

    function OV(VV, GV) {
      return `shaderPacks/${VV}/${GV}.json`
    }

    function tV(VV, GV, FV, kV) {
      return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
    }

    function qV(VV, GV, FV, kV) {
      return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
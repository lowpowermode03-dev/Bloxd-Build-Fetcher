export const id = 141;
export const ids = [141];
export const modules = {
  10554: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      f: () => Di,
      g: () => Si,
      h: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(8217),
      Wi = Ui(1996),
      mi = Ui(8208),
      li = Ui(10562),
      Gi = Ui(1397);
    const Ii = "shaderPackListingView",
      vi = "shaderPackListingFilterOpen";

    function Si() {
      var ii;
      const [ui, Ui] = (0, li.e)(Ii, Ri.Q[0]);
      return [null !== (ii = Ri.Q.find((ii => ii === ui))) && void 0 !== ii ? ii : Ri.Q[0], Ui]
    }

    function Pi() {
      (0, ei.useEffect)((() => () => {
        window.location.pathname.startsWith(mi.Z) || (0, mi.l)()
      }), [])
    }

    function Di() {
      return (0, li.e)(vi, !1)
    }

    function Zi() {
      const {
        userContext: ii,
        isUserContextUpdating: ui
      } = (0, Gi.d)(), [Ui, Ri] = (0, ei.useState)(null), mi = (0, ei.useRef)(new Set);

      function li(ii, ui) {
        Ri((Ui => {
          const ei = new Set(Ui);
          return ui ? ei.add(ii) : ei.delete(ii), ei
        }))
      }
      return (0, ei.useEffect)((() => {
        if (ui) return;
        let Ui = !1;
        return Wi.d.getFavouriteShaderPacks(ii).then((ii => {
          Ui || Ri(new Set(ii))
        })).catch((ii => {
          console.error("Failed to get favourite shader packs", ii), Ui || Ri(new Set)
        })), () => {
          Ui = !0
        }
      }), [ii, ui]), {
        isFavourite: ii => null === Ui ? null : Ui.has(ii),
        toggle: function(ui) {
          if (null === Ui || mi.current.has(ui)) return;
          mi.current.add(ui);
          const ei = !Ui.has(ui);
          li(ui, ei), (ei ? Wi.d.favouriteShaderPack(ii, ui) : Wi.d.unfavouriteShaderPack(ii, ui)).catch((ii => {
            console.error("Failed to change a favourite shader pack", ii), li(ui, !ei)
          })).finally((() => {
            mi.current.delete(ui)
          }))
        }
      }
    }
  },
  8208: (ii, ui, Ui) => {
    Ui.d(ui, {
      D: () => Yi,
      E: () => ji,
      H: () => Si,
      L: () => Vi,
      N: () => Qi,
      R: () => oi,
      V: () => Ki,
      Z: () => mi,
      _: () => ci,
      b: () => Gi,
      cb: () => Ii,
      e: () => di,
      eb: () => li,
      fb: () => Ni,
      g: () => ri,
      i: () => zi,
      jb: () => yi,
      l: () => Di,
      m: () => Pi,
      nb: () => si,
      p: () => Hi,
      qb: () => ni,
      r: () => Zi,
      u: () => Ei,
      y: () => Fi,
      z: () => Xi
    });
    var ei = Ui(8217),
      Ri = Ui(433),
      Wi = Ui(7320);
    const mi = "/shader-packs",
      li = `${mi}/publish`,
      Gi = "/docs/shaders";

    function Ii(ii) {
      return `${mi}/${encodeURIComponent(ii)}`
    }
    let vi = null;

    function Si(ii) {
      vi = {
        path: ii,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function Pi() {
      return vi
    }

    function Di() {
      vi = null
    }

    function Zi(ii) {
      return ii.playerHasRank("developer") || ii.playerHasRank("admin")
    }
    const Xi = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Qi = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function zi(ii, ui) {
      return ii.withFeatures.includes(ui) ? "with" : ii.withoutFeatures.includes(ui) ? "without" : null
    }

    function Yi(ii) {
      return null === ii ? "with" : "with" === ii ? "without" : null
    }

    function di(ii) {
      return "with" === ii ? "only" : null === ii ? "include" : void 0
    }

    function si(ii, ui) {
      const Ui = zi(ii, ui),
        ei = ii => ii.filter((ii => ii !== ui));
      return {
        withFeatures: null === Ui ? [...ii.withFeatures, ui] : ei(ii.withFeatures),
        withoutFeatures: "with" === Ui ? [...ii.withoutFeatures, ui] : ei(ii.withoutFeatures)
      }
    }
    const Oi = "section",
      ti = "sort",
      Ti = "filters",
      qi = "q",
      gi = "banned",
      ri = "popular",
      ki = "strict";

    function ji(ii) {
      var ui, Ui, Ri;
      const mi = ii.get(Oi),
        li = (null !== (ui = ii.get(Ti)) && void 0 !== ui ? ui : ki).split(","),
        Gi = ii.get(gi);
      return {
        section: "favourites" === mi || "mine" === mi ? mi : "explore",
        sort: null !== (Ui = ei.K.find((ui => ui === ii.get(ti)))) && void 0 !== Ui ? Ui : ri,
        withFeatures: Xi.filter((ii => li.includes(ii) && !li.includes(`-${ii}`))),
        withoutFeatures: Xi.filter((ii => li.includes(`-${ii}`))),
        searchQuery: (null === (Ri = ii.get(qi)) || void 0 === Ri ? void 0 : Ri.slice(0, ei.U)) || null,
        pageNumber: (0, Wi.e)(ii.get(Wi.d)),
        banned: "only" === Gi ? "with" : "include" === Gi ? null : "without"
      }
    }

    function ni(ii, ui) {
      var Ui;
      const ei = fi(ui);
      (0, Wi.f)(ii, Oi, "explore" === ui.section ? null : ui.section), (0, Wi.f)(ii, ti, ui.sort === ri ? null : ui.sort), (0, Wi.f)(ii, Ti, ei === ki ? null : ei), (0, Wi.f)(ii, qi, ui.searchQuery), (0, Wi.f)(ii, gi, null !== (Ui = di(ui.banned)) && void 0 !== Ui ? Ui : null), (0, Wi.i)(ii, ui.pageNumber)
    }

    function Vi(ii) {
      const ui = new URLSearchParams;
      return ni(ui, {
        section: "explore",
        sort: ri,
        withFeatures: "strict" === ii ? [ii] : [ii, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${mi}?${ui.toString()}`
    }

    function Hi(ii) {
      return fi(ii) === ki
    }

    function Ei(ii) {
      return null !== ii.searchQuery || "with" === ii.banned || fi(ii) !== ki
    }

    function fi(ii) {
      return Xi.flatMap((ui => {
        const Ui = zi(ii, ui);
        return "with" === Ui ? [ui] : "without" === Ui ? [`-${ui}`] : []
      })).join(",")
    }
    const Ni = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      yi = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ki(ii) {
      return Math.round(100 * Math.max(0, 1 - 1 / ii))
    }

    function ci(ii, ui, Ui, Ri) {
      const Wi = [];
      ii.isBanned && Wi.push({
        tone: "warning",
        text: Ri("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: mi
      } = ii;
      if (null === ii.brokenError || mi && !mi.error || Wi.push({
          tone: "warning",
          text: Ri("shaderPackListing:ownerBroken"),
          detail: ii.brokenError
        }), null !== mi && void 0 !== mi && mi.error) Wi.push({
        tone: "warning",
        text: Ri(ui ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, ei.p)(mi.error) ? null : mi.error
      });
      else if (mi) {
        const ii = null === mi.renderNotBefore ? 0 : mi.renderNotBefore - Ui,
          ei = String(Math.ceil(ii / 6e4)),
          li = Ri(ui ? ii > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ii > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: ei
          });
        Wi.push({
          tone: "info",
          text: li,
          detail: null
        })
      }
      return ii.listed || Wi.push({
        tone: "info",
        text: Ri("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Wi
    }

    function oi(ii) {
      return Math.max(1, Math.round(ii / 1024))
    }

    function Fi(ii, ui, Ui) {
      return ii instanceof Ri.d && ii.errorMessageForUser ? ii.errorMessageForUser : ui(Ui)
    }
  },
  10562: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(45);

    function Wi(ii, ui) {
      var Ui;
      const [Wi, mi] = (0, ei.useState)(null !== (Ui = Ri.i.getItem(ii)) && void 0 !== Ui ? Ui : ui);
      return [Wi, ui => {
        Ri.i.setItem(ii, ui), mi(ui)
      }]
    }
  },
  8217: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Ri,
      G: () => ti,
      K: () => Wi,
      L: () => li,
      N: () => mi,
      Q: () => ei,
      S: () => Pi,
      U: () => vi,
      Y: () => Oi,
      Z: () => Si,
      _: () => Ii,
      c: () => Xi,
      g: () => zi,
      k: () => Qi,
      o: () => Di,
      p: () => si,
      s: () => Zi,
      v: () => Ti,
      z: () => Gi
    });
    const ei = ["forest", "desert", "water", "night", "cave"];
    const Ri = {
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
      Wi = ["popular", "updated", "newest"],
      mi = 3,
      li = 32,
      Gi = 300;

    function Ii(ii, ui) {
      return ii.slice(0, ui).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vi = 64,
      Si = 512,
      Pi = 18e5;

    function Di(ii) {
      const ui = ii,
        Ui = null === ui || void 0 === ui ? void 0 : ui.files;
      return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof Ui && null !== Ui && Object.values(Ui).every((ii => "string" === typeof ii))
    }

    function Zi(ii, ui) {
      return {
        apiVersion: ui.apiVersion,
        name: ii.name,
        author: ii.ownerName,
        description: ii.description || null,
        keepCircleShadows: !0 === ui.keepCircleShadows
      }
    }
    const Xi = "Bloxdhub",
      Qi = "https://bloxdhub.com/shaders";

    function zi(ii) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
    }
    const Yi = "Screenshot generation failed.",
      di = "Its screenshots couldn't be generated:";

    function si(ii) {
      var ui;
      return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
    }

    function Oi(ii, ui) {
      return `shaderPacks/${ii}/${ui}.json`
    }

    function ti(ii, ui, Ui, ei) {
      return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
    }

    function Ti(ii, ui, Ui, ei) {
      return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
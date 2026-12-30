export const id = 157;
export const ids = [157, 714];
export const modules = {
  11033: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => am
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(1997),
      Bm = Um(1946),
      Pm = Um(1471),
      Lm = Um(11042),
      Fm = Um(7951),
      hm = Um(11010),
      bm = Um(1361);

    function am() {
      const {
        t: mm
      } = (0, Pm.I)(), Hm = (0, Dm.useNavigatePreserveSearch)(), {
        label: Um,
        goBack: dm
      } = (0, Fm.l)();
      return (0, bm.jsxs)("div", {
        className: xm()("ShaderPackPublishPage AnimFadeIn", (0, Am.k)()),
        children: [(0, bm.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, bm.jsx)(Bm.b, {
            onClick: dm,
            children: Um
          })
        }), (0, bm.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: mm("shaderPackListing:publishTitle")
        }), (0, bm.jsx)(Lm.ShaderPackPublishForm, {
          existing: null,
          onPublished: mm => {
            Hm((0, hm.P)(mm.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11010: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Xm,
      E: () => bm,
      H: () => Jm,
      J: () => om,
      L: () => zm,
      P: () => Lm,
      R: () => Bm,
      V: () => Cm,
      Z: () => nm,
      ab: () => lm,
      b: () => Pm,
      c: () => Rm,
      cb: () => cm,
      d: () => Km,
      g: () => am,
      k: () => tm,
      n: () => Fm,
      q: () => jm,
      t: () => um,
      x: () => hm,
      y: () => km,
      z: () => qm
    });
    var dm = Um(11013),
      xm = Um(454),
      Am = Um(7684),
      Dm = Um(7951);
    const Bm = `${Dm.f}/publish`,
      Pm = "/docs/shaders";

    function Lm(mm) {
      return `${Dm.f}/${encodeURIComponent(mm)}`
    }

    function Fm(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const hm = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      bm = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function am(mm, Hm) {
      return mm.withFeatures.includes(Hm) ? "with" : mm.withoutFeatures.includes(Hm) ? "without" : null
    }

    function km(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Rm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function lm(mm, Hm) {
      const Um = am(mm, Hm),
        dm = mm => mm.filter((mm => mm !== Hm));
      return {
        withFeatures: null === Um ? [...mm.withFeatures, Hm] : dm(mm.withFeatures),
        withoutFeatures: "with" === Um ? [...mm.withoutFeatures, Hm] : dm(mm.withoutFeatures)
      }
    }
    const Im = "section",
      Nm = "sort",
      sm = "filters",
      pm = "q",
      Mm = "banned",
      Km = "popular",
      Qm = "strict";

    function qm(mm) {
      var Hm, Um, xm;
      const Dm = mm.get(Im),
        Bm = (null !== (Hm = mm.get(sm)) && void 0 !== Hm ? Hm : Qm).split(","),
        Pm = mm.get(Mm);
      return {
        section: "favourites" === Dm || "mine" === Dm ? Dm : "explore",
        sort: null !== (Um = dm.E.find((Hm => Hm === mm.get(Nm)))) && void 0 !== Um ? Um : Km,
        withFeatures: hm.filter((mm => Bm.includes(mm) && !Bm.includes(`-${mm}`))),
        withoutFeatures: hm.filter((mm => Bm.includes(`-${mm}`))),
        searchQuery: (null === (xm = mm.get(pm)) || void 0 === xm ? void 0 : xm.slice(0, dm.M)) || null,
        pageNumber: (0, Am.f)(mm.get(Am.e)),
        banned: "only" === Pm ? "with" : "include" === Pm ? null : "without"
      }
    }

    function cm(mm, Hm) {
      var Um;
      const dm = Zm(Hm);
      (0, Am.j)(mm, Im, "explore" === Hm.section ? null : Hm.section), (0, Am.j)(mm, Nm, Hm.sort === Km ? null : Hm.sort), (0, Am.j)(mm, sm, dm === Qm ? null : dm), (0, Am.j)(mm, pm, Hm.searchQuery), (0, Am.j)(mm, Mm, null !== (Um = Rm(Hm.banned)) && void 0 !== Um ? Um : null), (0, Am.l)(mm, Hm.pageNumber)
    }

    function Xm(mm) {
      const Hm = new URLSearchParams;
      return cm(Hm, {
        section: "explore",
        sort: Km,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Dm.f}?${Hm.toString()}`
    }

    function tm(mm) {
      return Zm(mm) === Qm
    }

    function jm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || Zm(mm) !== Qm
    }

    function Zm(mm) {
      return hm.flatMap((Hm => {
        const Um = am(mm, Hm);
        return "with" === Um ? [Hm] : "without" === Um ? [`-${Hm}`] : []
      })).join(",")
    }
    const Cm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      nm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function om(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function zm(mm, Hm, Um, xm) {
      const Am = [];
      mm.isBanned && Am.push({
        tone: "warning",
        text: xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Dm
      } = mm;
      if (null === mm.brokenError || Dm && !Dm.error || Am.push({
          tone: "warning",
          text: xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== Dm && void 0 !== Dm && Dm.error) Am.push({
        tone: "warning",
        text: xm(Hm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dm.o)(Dm.error) ? null : Dm.error
      });
      else if (Dm) {
        const mm = null === Dm.renderNotBefore ? 0 : Dm.renderNotBefore - Um,
          dm = String(Math.ceil(mm / 6e4)),
          Bm = xm(Hm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dm
          });
        Am.push({
          tone: "info",
          text: Bm,
          detail: null
        })
      }
      return mm.listed || Am.push({
        tone: "info",
        text: xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Am
    }

    function Jm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function um(mm, Hm, Um) {
      return mm instanceof xm.b && mm.errorMessageForUser ? mm.errorMessageForUser : Hm(Um)
    }
  },
  11114: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => Am
    });
    var dm = Um(25);
    const xm = "shaderPack";
    async function Am() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await dm.e.getItem(xm, Hm)) && void 0 !== mm ? mm : null
    }
  },
  11013: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => xm,
      C: () => Km,
      E: () => Am,
      G: () => Bm,
      H: () => Dm,
      K: () => dm,
      L: () => bm,
      M: () => Fm,
      Q: () => Mm,
      R: () => hm,
      U: () => Lm,
      e: () => Rm,
      f: () => Im,
      i: () => lm,
      k: () => am,
      o: () => pm,
      q: () => km,
      u: () => Qm,
      x: () => Pm
    });
    const dm = ["forest", "desert", "water", "night", "cave"];
    const xm = {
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
      Am = ["popular", "updated", "newest"],
      Dm = 3,
      Bm = 32,
      Pm = 300;

    function Lm(mm, Hm) {
      return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Fm = 64,
      hm = 512,
      bm = 18e5;

    function am(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
      return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof Um && null !== Um && Object.values(Um).every((mm => "string" === typeof mm))
    }

    function km(mm, Hm) {
      return {
        apiVersion: Hm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === Hm.keepCircleShadows
      }
    }
    const Rm = "Bloxdhub",
      lm = "https://bloxdhub.com/shaders";

    function Im(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Nm = "Screenshot generation failed.",
      sm = "Its screenshots couldn't be generated:";

    function pm(mm) {
      var Hm;
      return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
    }

    function Mm(mm, Hm) {
      return `shaderPacks/${mm}/${Hm}.json`
    }

    function Km(mm, Hm, Um, dm) {
      return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
    }

    function Qm(mm, Hm, Um, dm) {
      return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
    }
  },
  8784: (mm, Hm, Um) => {
    var dm = Um(8787);

    function xm() {}

    function Am() {}
    Am.resetWarningCache = xm, mm.exports = function() {
      function mm(mm, Hm, Um, xm, Am, Dm) {
        if (Dm !== dm) {
          var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Bm.name = "Invariant Violation", Bm
        }
      }

      function Hm() {
        return mm
      }
      mm.isRequired = mm;
      var Um = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: Hm,
        element: mm,
        elementType: mm,
        instanceOf: Hm,
        node: mm,
        objectOf: Hm,
        oneOf: Hm,
        oneOfType: Hm,
        shape: Hm,
        exact: Hm,
        checkPropTypes: Am,
        resetWarningCache: xm
      };
      return Um.PropTypes = Um, Um
    }
  },
  8775: (mm, Hm, Um) => {
    mm.exports = Um(8784)()
  },
  8787: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
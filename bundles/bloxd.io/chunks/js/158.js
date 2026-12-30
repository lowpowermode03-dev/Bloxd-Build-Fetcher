export const id = 158;
export const ids = [158, 716];
export const modules = {
  8720: (mm, xm, Qm) => {
    var am = Qm(8728);

    function Xm() {}

    function Om() {}
    Om.resetWarningCache = Xm, mm.exports = function() {
      function mm(mm, xm, Qm, Xm, Om, nm) {
        if (nm !== am) {
          var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gm.name = "Invariant Violation", gm
        }
      }

      function xm() {
        return mm
      }
      mm.isRequired = mm;
      var Qm = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: xm,
        element: mm,
        elementType: mm,
        instanceOf: xm,
        node: mm,
        objectOf: xm,
        oneOf: xm,
        oneOfType: xm,
        shape: xm,
        exact: xm,
        checkPropTypes: Om,
        resetWarningCache: Xm
      };
      return Qm.PropTypes = Qm, Qm
    }
  },
  8714: (mm, xm, Qm) => {
    mm.exports = Qm(8720)()
  },
  8728: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11028: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Fm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(2007),
      gm = Qm(1934),
      Ym = Qm(1469),
      cm = Qm(11032),
      Km = Qm(7966),
      ym = Qm(11007),
      em = Qm(1375);

    function Fm() {
      const {
        t: mm
      } = (0, Ym.A)(), xm = (0, nm.useNavigatePreserveSearch)(), {
        label: Qm,
        goBack: am
      } = (0, Km.i)();
      return (0, em.jsxs)("div", {
        className: Xm()("ShaderPackPublishPage AnimFadeIn", (0, Om.o)()),
        children: [(0, em.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, em.jsx)(gm.e, {
            padBack: !0,
            onClick: am,
            children: Qm
          })
        }), (0, em.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: mm("shaderPackListing:publishTitle")
        }), (0, em.jsx)(cm.ShaderPackPublishForm, {
          existing: null,
          onPublished: mm => {
            xm((0, ym.P)(mm.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11007: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => om,
      C: () => Tm,
      F: () => em,
      G: () => Nm,
      K: () => hm,
      O: () => Um,
      P: () => cm,
      R: () => gm,
      T: () => Gm,
      X: () => fm,
      Y: () => Dm,
      ab: () => Sm,
      d: () => Ym,
      e: () => Vm,
      g: () => Zm,
      h: () => Fm,
      k: () => rm,
      n: () => Km,
      r: () => dm,
      t: () => wm,
      v: () => ym,
      x: () => bm
    });
    var am = Qm(11011),
      Xm = Qm(433),
      Om = Qm(7712),
      nm = Qm(7966);
    const gm = `${nm.f}/publish`,
      Ym = "/docs/shaders";

    function cm(mm) {
      return `${nm.f}/${encodeURIComponent(mm)}`
    }

    function Km(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const ym = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      em = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Fm(mm, xm) {
      return mm.withFeatures.includes(xm) ? "with" : mm.withoutFeatures.includes(xm) ? "without" : null
    }

    function bm(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Vm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function Dm(mm, xm) {
      const Qm = Fm(mm, xm),
        am = mm => mm.filter((mm => mm !== xm));
      return {
        withFeatures: null === Qm ? [...mm.withFeatures, xm] : am(mm.withFeatures),
        withoutFeatures: "with" === Qm ? [...mm.withoutFeatures, xm] : am(mm.withoutFeatures)
      }
    }
    const um = "section",
      Pm = "sort",
      tm = "filters",
      Jm = "q",
      Am = "banned",
      Zm = "popular",
      km = "strict";

    function om(mm) {
      var xm, Qm, Xm;
      const nm = mm.get(um),
        gm = (null !== (xm = mm.get(tm)) && void 0 !== xm ? xm : km).split(","),
        Ym = mm.get(Am);
      return {
        section: "favourites" === nm || "mine" === nm ? nm : "explore",
        sort: null !== (Qm = am.D.find((xm => xm === mm.get(Pm)))) && void 0 !== Qm ? Qm : Zm,
        withFeatures: ym.filter((mm => gm.includes(mm) && !gm.includes(`-${mm}`))),
        withoutFeatures: ym.filter((mm => gm.includes(`-${mm}`))),
        searchQuery: (null === (Xm = mm.get(Jm)) || void 0 === Xm ? void 0 : Xm.slice(0, am.R)) || null,
        pageNumber: (0, Om.h)(mm.get(Om.e)),
        banned: "only" === Ym ? "with" : "include" === Ym ? null : "without"
      }
    }

    function Sm(mm, xm) {
      var Qm;
      const am = sm(xm);
      (0, Om.j)(mm, um, "explore" === xm.section ? null : xm.section), (0, Om.j)(mm, Pm, xm.sort === Zm ? null : xm.sort), (0, Om.j)(mm, tm, am === km ? null : am), (0, Om.j)(mm, Jm, xm.searchQuery), (0, Om.j)(mm, Am, null !== (Qm = Vm(xm.banned)) && void 0 !== Qm ? Qm : null), (0, Om.m)(mm, xm.pageNumber)
    }

    function Tm(mm) {
      const xm = new URLSearchParams;
      return Sm(xm, {
        section: "explore",
        sort: Zm,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nm.f}?${xm.toString()}`
    }

    function rm(mm) {
      return sm(mm) === km
    }

    function dm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || sm(mm) !== km
    }

    function sm(mm) {
      return ym.flatMap((xm => {
        const Qm = Fm(mm, xm);
        return "with" === Qm ? [xm] : "without" === Qm ? [`-${xm}`] : []
      })).join(",")
    }
    const Gm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      fm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function hm(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function Um(mm, xm, Qm, Xm) {
      const Om = [];
      mm.isBanned && Om.push({
        tone: "warning",
        text: Xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nm
      } = mm;
      if (null === mm.brokenError || nm && !nm.error || Om.push({
          tone: "warning",
          text: Xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== nm && void 0 !== nm && nm.error) Om.push({
        tone: "warning",
        text: Xm(xm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, am.k)(nm.error) ? null : nm.error
      });
      else if (nm) {
        const mm = null === nm.renderNotBefore ? 0 : nm.renderNotBefore - Qm,
          am = String(Math.ceil(mm / 6e4)),
          gm = Xm(xm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: am
          });
        Om.push({
          tone: "info",
          text: gm,
          detail: null
        })
      }
      return mm.listed || Om.push({
        tone: "info",
        text: Xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Om
    }

    function Nm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function wm(mm, xm, Qm) {
      return mm instanceof Xm.d && mm.errorMessageForUser ? mm.errorMessageForUser : xm(Qm)
    }
  },
  11097: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    var am = Qm(32);
    const Xm = "shaderPack";
    async function Om() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
    }
  },
  11011: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => Om,
      H: () => gm,
      J: () => nm,
      K: () => am,
      N: () => em,
      R: () => Km,
      T: () => Am,
      W: () => ym,
      Z: () => cm,
      b: () => Vm,
      f: () => um,
      g: () => Dm,
      i: () => Fm,
      k: () => Jm,
      o: () => bm,
      r: () => km,
      t: () => Ym,
      w: () => Xm,
      z: () => Zm
    });
    const am = ["forest", "desert", "water", "night", "cave"];
    const Xm = {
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
      Om = ["popular", "updated", "newest"],
      nm = 3,
      gm = 32,
      Ym = 300;

    function cm(mm, xm) {
      return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Km = 64,
      ym = 512,
      em = 18e5;

    function Fm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.files;
      return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof Qm && null !== Qm && Object.values(Qm).every((mm => "string" === typeof mm))
    }

    function bm(mm, xm) {
      return {
        apiVersion: xm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === xm.keepCircleShadows
      }
    }
    const Vm = "Bloxdhub",
      Dm = "https://bloxdhub.com/shaders";

    function um(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Pm = "Screenshot generation failed.",
      tm = "Its screenshots couldn't be generated:";

    function Jm(mm) {
      var xm;
      return mm === Pm || null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(tm)) && void 0 !== xm && xm
    }

    function Am(mm, xm) {
      return `shaderPacks/${mm}/${xm}.json`
    }

    function Zm(mm, xm, Qm, am) {
      return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
    }

    function km(mm, xm, Qm, am) {
      return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
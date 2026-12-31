export const id = 158;
export const ids = [158, 718];
export const modules = {
  8855: (UU, pU, aU) => {
    var EU = aU(8862);

    function cU() {}

    function XU() {}
    XU.resetWarningCache = cU, UU.exports = function() {
      function UU(UU, pU, aU, cU, XU, dU) {
        if (dU !== EU) {
          var HU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw HU.name = "Invariant Violation", HU
        }
      }

      function pU() {
        return UU
      }
      UU.isRequired = UU;
      var aU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: pU,
        element: UU,
        elementType: UU,
        instanceOf: pU,
        node: UU,
        objectOf: pU,
        oneOf: pU,
        oneOfType: pU,
        shape: pU,
        exact: pU,
        checkPropTypes: XU,
        resetWarningCache: cU
      };
      return aU.PropTypes = aU, aU
    }
  },
  8846: (UU, pU, aU) => {
    UU.exports = aU(8855)()
  },
  8862: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11183: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => nU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(2071),
      HU = aU(2018),
      sU = aU(1609),
      hU = aU(11191),
      DU = aU(8115),
      vU = aU(11149),
      AU = aU(1455);

    function nU() {
      const {
        t: UU
      } = (0, sU.J)(), pU = (0, dU.useNavigatePreserveSearch)(), {
        label: aU,
        goBack: EU
      } = (0, DU.i)();
      return (0, AU.jsxs)("div", {
        className: cU()("ShaderPackPublishPage AnimFadeIn", (0, XU.k)()),
        children: [(0, AU.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, AU.jsx)(HU.b, {
            padBack: !0,
            onClick: EU,
            children: aU
          })
        }), (0, AU.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: UU("shaderPackListing:publishTitle")
        }), (0, AU.jsx)(hU.ShaderPackPublishForm, {
          existing: null,
          onPublished: UU => {
            pU((0, vU.T)(UU.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11149: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => VU,
      A: () => MU,
      B: () => lU,
      E: () => FU,
      F: () => AU,
      I: () => YU,
      L: () => BU,
      P: () => uU,
      T: () => hU,
      V: () => HU,
      W: () => xU,
      Z: () => zU,
      cb: () => RU,
      e: () => sU,
      i: () => KU,
      l: () => WU,
      o: () => nU,
      r: () => PU,
      t: () => DU,
      x: () => IU,
      y: () => NU,
      z: () => vU
    });
    var EU = aU(11153),
      cU = aU(434),
      XU = aU(7848),
      dU = aU(8115);
    const HU = `${dU.e}/publish`,
      sU = "/docs/shaders";

    function hU(UU) {
      return `${dU.e}/${encodeURIComponent(UU)}`
    }

    function DU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const vU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      AU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function nU(UU, pU) {
      return UU.withFeatures.includes(pU) ? "with" : UU.withoutFeatures.includes(pU) ? "without" : null
    }

    function MU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function KU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function VU(UU, pU) {
      const aU = nU(UU, pU),
        EU = UU => UU.filter((UU => UU !== pU));
      return {
        withFeatures: null === aU ? [...UU.withFeatures, pU] : EU(UU.withFeatures),
        withoutFeatures: "with" === aU ? [...UU.withoutFeatures, pU] : EU(UU.withoutFeatures)
      }
    }
    const bU = "section",
      CU = "sort",
      rU = "filters",
      TU = "q",
      fU = "banned",
      WU = "popular",
      qU = "strict";

    function lU(UU) {
      var pU, aU, cU;
      const dU = UU.get(bU),
        HU = (null !== (pU = UU.get(rU)) && void 0 !== pU ? pU : qU).split(","),
        sU = UU.get(fU);
      return {
        section: "favourites" === dU || "mine" === dU ? dU : "explore",
        sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
        withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
        withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
        searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
        pageNumber: (0, XU.f)(UU.get(XU.e)),
        banned: "only" === sU ? "with" : "include" === sU ? null : "without"
      }
    }

    function RU(UU, pU) {
      var aU;
      const EU = ZU(pU);
      (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), (0, XU.i)(UU, pU.pageNumber)
    }

    function FU(UU) {
      const pU = new URLSearchParams;
      return RU(pU, {
        section: "explore",
        sort: WU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${dU.e}?${pU.toString()}`
    }

    function PU(UU) {
      return ZU(UU) === qU
    }

    function IU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || ZU(UU) !== qU
    }

    function ZU(UU) {
      return vU.flatMap((pU => {
        const aU = nU(UU, pU);
        return "with" === aU ? [pU] : "without" === aU ? [`-${pU}`] : []
      })).join(",")
    }
    const xU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      zU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function BU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function uU(UU, pU, aU, cU) {
      const XU = [];
      UU.isBanned && XU.push({
        tone: "warning",
        text: cU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: dU
      } = UU;
      if (null === UU.brokenError || dU && !dU.error || XU.push({
          tone: "warning",
          text: cU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== dU && void 0 !== dU && dU.error) XU.push({
        tone: "warning",
        text: cU(pU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, EU.p)(dU.error) ? null : dU.error
      });
      else if (dU) {
        const UU = null === dU.renderNotBefore ? 0 : dU.renderNotBefore - aU,
          EU = String(Math.ceil(UU / 6e4)),
          HU = cU(pU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: EU
          });
        XU.push({
          tone: "info",
          text: HU,
          detail: null
        })
      }
      return UU.listed || XU.push({
        tone: "info",
        text: cU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), XU
    }

    function YU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function NU(UU, pU, aU) {
      return UU instanceof cU.c && UU.errorMessageForUser ? UU.errorMessageForUser : pU(aU)
    }
  },
  11270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => XU
    });
    var EU = aU(43);
    const cU = "shaderPack";
    async function XU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
    }
  },
  11153: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => cU,
      C: () => lU,
      E: () => XU,
      H: () => HU,
      J: () => dU,
      K: () => EU,
      O: () => AU,
      P: () => DU,
      Q: () => fU,
      U: () => vU,
      W: () => hU,
      e: () => KU,
      h: () => bU,
      l: () => VU,
      n: () => nU,
      p: () => TU,
      t: () => MU,
      u: () => RU,
      y: () => sU
    });
    const EU = ["forest", "desert", "water", "night", "cave"];
    const cU = {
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
      XU = ["popular", "updated", "newest"],
      dU = 3,
      HU = 32,
      sU = 300;

    function hU(UU, pU) {
      return UU.slice(0, pU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const DU = 64,
      vU = 512,
      AU = 18e5;

    function nU(UU) {
      const pU = UU,
        aU = null === pU || void 0 === pU ? void 0 : pU.files;
      return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.apiVersion) && "string" === typeof pU.name && (null === pU.author || "string" === typeof pU.author) && (void 0 === pU.keepCircleShadows || "boolean" === typeof pU.keepCircleShadows) && "object" === typeof aU && null !== aU && Object.values(aU).every((UU => "string" === typeof UU))
    }

    function MU(UU, pU) {
      return {
        apiVersion: pU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === pU.keepCircleShadows
      }
    }
    const KU = "Bloxdhub",
      VU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const CU = "Screenshot generation failed.",
      rU = "Its screenshots couldn't be generated:";

    function TU(UU) {
      var pU;
      return UU === CU || null !== (pU = null === UU || void 0 === UU ? void 0 : UU.startsWith(rU)) && void 0 !== pU && pU
    }

    function fU(UU, pU) {
      return `shaderPacks/${UU}/${pU}.json`
    }

    function WU(UU, pU, aU, EU) {
      return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
    }

    function qU(UU, pU, aU) {
      return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
    }

    function lU(UU, pU, aU, EU) {
      return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
    }

    function RU(UU, pU, aU, EU) {
      return `${UU}/${qU(pU,aU,EU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
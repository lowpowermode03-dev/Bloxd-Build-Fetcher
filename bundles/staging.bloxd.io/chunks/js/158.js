export const id = 158;
export const ids = [158, 716];
export const modules = {
  8770: (DD, ED, aD) => {
    var cD = aD(8775);

    function mD() {}

    function kD() {}
    kD.resetWarningCache = mD, DD.exports = function() {
      function DD(DD, ED, aD, mD, kD, TD) {
        if (TD !== cD) {
          var vD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vD.name = "Invariant Violation", vD
        }
      }

      function ED() {
        return DD
      }
      DD.isRequired = DD;
      var aD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: ED,
        element: DD,
        elementType: DD,
        instanceOf: ED,
        node: DD,
        objectOf: ED,
        oneOf: ED,
        oneOfType: ED,
        shape: ED,
        exact: ED,
        checkPropTypes: kD,
        resetWarningCache: mD
      };
      return aD.PropTypes = aD, aD
    }
  },
  8768: (DD, ED, aD) => {
    DD.exports = aD(8770)()
  },
  8775: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11061: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => SD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(2079),
      vD = aD(2012),
      nD = aD(1522),
      sD = aD(11066),
      ID = aD(7976),
      uD = aD(11018),
      yD = aD(1435);

    function SD() {
      const {
        t: DD
      } = (0, nD.H)(), ED = (0, TD.useNavigatePreserveSearch)(), {
        label: aD,
        goBack: cD
      } = (0, ID.j)();
      return (0, yD.jsxs)("div", {
        className: mD()("ShaderPackPublishPage AnimFadeIn", (0, kD.p)()),
        children: [(0, yD.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, yD.jsx)(vD.d, {
            padBack: !0,
            onClick: cD,
            children: aD
          })
        }), (0, yD.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: DD("shaderPackListing:publishTitle")
        }), (0, yD.jsx)(sD.ShaderPackPublishForm, {
          existing: null,
          onPublished: DD => {
            ED((0, uD.Q)(DD.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11018: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => PD,
      F: () => GD,
      H: () => yD,
      K: () => JD,
      L: () => qD,
      P: () => BD,
      Q: () => sD,
      R: () => vD,
      S: () => QD,
      V: () => rD,
      Z: () => jD,
      _: () => ND,
      d: () => nD,
      f: () => FD,
      g: () => MD,
      k: () => SD,
      n: () => tD,
      q: () => ID,
      r: () => KD,
      v: () => RD,
      w: () => uD,
      y: () => CD
    });
    var cD = aD(11027),
      mD = aD(412),
      kD = aD(7748),
      TD = aD(7976);
    const vD = `${TD.f}/publish`,
      nD = "/docs/shaders";

    function sD(DD) {
      return `${TD.f}/${encodeURIComponent(DD)}`
    }

    function ID(DD) {
      return DD.playerHasRank("developer") || DD.playerHasRank("admin")
    }
    const uD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      yD = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function SD(DD, ED) {
      return DD.withFeatures.includes(ED) ? "with" : DD.withoutFeatures.includes(ED) ? "without" : null
    }

    function CD(DD) {
      return null === DD ? "with" : "with" === DD ? "without" : null
    }

    function FD(DD) {
      return "with" === DD ? "only" : null === DD ? "include" : void 0
    }

    function jD(DD, ED) {
      const aD = SD(DD, ED),
        cD = DD => DD.filter((DD => DD !== ED));
      return {
        withFeatures: null === aD ? [...DD.withFeatures, ED] : cD(DD.withFeatures),
        withoutFeatures: "with" === aD ? [...DD.withoutFeatures, ED] : cD(DD.withoutFeatures)
      }
    }
    const VD = "section",
      eD = "sort",
      bD = "filters",
      WD = "q",
      wD = "banned",
      MD = "popular",
      AD = "strict";

    function PD(DD) {
      var ED, aD, mD;
      const TD = DD.get(VD),
        vD = (null !== (ED = DD.get(bD)) && void 0 !== ED ? ED : AD).split(","),
        nD = DD.get(wD);
      return {
        section: "favourites" === TD || "mine" === TD ? TD : "explore",
        sort: null !== (aD = cD.v.find((ED => ED === DD.get(eD)))) && void 0 !== aD ? aD : MD,
        withFeatures: uD.filter((DD => vD.includes(DD) && !vD.includes(`-${DD}`))),
        withoutFeatures: uD.filter((DD => vD.includes(`-${DD}`))),
        searchQuery: (null === (mD = DD.get(WD)) || void 0 === mD ? void 0 : mD.slice(0, cD.J)) || null,
        pageNumber: (0, kD.h)(DD.get(kD.e)),
        banned: "only" === nD ? "with" : "include" === nD ? null : "without"
      }
    }

    function ND(DD, ED) {
      var aD;
      const cD = HD(ED);
      (0, kD.i)(DD, VD, "explore" === ED.section ? null : ED.section), (0, kD.i)(DD, eD, ED.sort === MD ? null : ED.sort), (0, kD.i)(DD, bD, cD === AD ? null : cD), (0, kD.i)(DD, WD, ED.searchQuery), (0, kD.i)(DD, wD, null !== (aD = FD(ED.banned)) && void 0 !== aD ? aD : null), (0, kD.k)(DD, ED.pageNumber)
    }

    function GD(DD) {
      const ED = new URLSearchParams;
      return ND(ED, {
        section: "explore",
        sort: MD,
        withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${TD.f}?${ED.toString()}`
    }

    function tD(DD) {
      return HD(DD) === AD
    }

    function KD(DD) {
      return null !== DD.searchQuery || "with" === DD.banned || HD(DD) !== AD
    }

    function HD(DD) {
      return uD.flatMap((ED => {
        const aD = SD(DD, ED);
        return "with" === aD ? [ED] : "without" === aD ? [`-${ED}`] : []
      })).join(",")
    }
    const QD = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      rD = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function qD(DD) {
      return Math.round(100 * Math.max(0, 1 - 1 / DD))
    }

    function BD(DD, ED, aD, mD) {
      const kD = [];
      DD.isBanned && kD.push({
        tone: "warning",
        text: mD("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: TD
      } = DD;
      if (null === DD.brokenError || TD && !TD.error || kD.push({
          tone: "warning",
          text: mD("shaderPackListing:ownerBroken"),
          detail: DD.brokenError
        }), null !== TD && void 0 !== TD && TD.error) kD.push({
        tone: "warning",
        text: mD(ED ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, cD.i)(TD.error) ? null : TD.error
      });
      else if (TD) {
        const DD = null === TD.renderNotBefore ? 0 : TD.renderNotBefore - aD,
          cD = String(Math.ceil(DD / 6e4)),
          vD = mD(ED ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: cD
          });
        kD.push({
          tone: "info",
          text: vD,
          detail: null
        })
      }
      return DD.listed || kD.push({
        tone: "info",
        text: mD("shaderPackListing:ownerUnlisted"),
        detail: null
      }), kD
    }

    function JD(DD) {
      return Math.max(1, Math.round(DD / 1024))
    }

    function RD(DD, ED, aD) {
      return DD instanceof mD.e && DD.errorMessageForUser ? DD.errorMessageForUser : ED(aD)
    }
  },
  11129: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => kD
    });
    var cD = aD(44);
    const mD = "shaderPack";
    async function kD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
    }
  },
  11027: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => TD,
      D: () => cD,
      F: () => yD,
      J: () => ID,
      K: () => wD,
      L: () => uD,
      P: () => sD,
      c: () => FD,
      d: () => VD,
      f: () => jD,
      h: () => SD,
      i: () => WD,
      m: () => CD,
      o: () => AD,
      p: () => nD,
      r: () => mD,
      u: () => MD,
      v: () => kD,
      w: () => vD
    });
    const cD = ["forest", "desert", "water", "night", "cave"];
    const mD = {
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
      kD = ["popular", "updated", "newest"],
      TD = 3,
      vD = 32,
      nD = 300;

    function sD(DD, ED) {
      return DD.slice(0, ED).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ID = 64,
      uD = 512,
      yD = 18e5;

    function SD(DD) {
      const ED = DD,
        aD = null === ED || void 0 === ED ? void 0 : ED.files;
      return "number" === typeof(null === ED || void 0 === ED ? void 0 : ED.apiVersion) && "string" === typeof ED.name && (null === ED.author || "string" === typeof ED.author) && (void 0 === ED.keepCircleShadows || "boolean" === typeof ED.keepCircleShadows) && "object" === typeof aD && null !== aD && Object.values(aD).every((DD => "string" === typeof DD))
    }

    function CD(DD, ED) {
      return {
        apiVersion: ED.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === ED.keepCircleShadows
      }
    }
    const FD = "Bloxdhub",
      jD = "https://bloxdhub.com/shaders";

    function VD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const eD = "Screenshot generation failed.",
      bD = "Its screenshots couldn't be generated:";

    function WD(DD) {
      var ED;
      return DD === eD || null !== (ED = null === DD || void 0 === DD ? void 0 : DD.startsWith(bD)) && void 0 !== ED && ED
    }

    function wD(DD, ED) {
      return `shaderPacks/${DD}/${ED}.json`
    }

    function MD(DD, ED, aD, cD) {
      return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
    }

    function AD(DD, ED, aD, cD) {
      return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
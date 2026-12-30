export const id = 157;
export const ids = [157, 714];
export const modules = {
  11185: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => sK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(2029),
      VK = iK(1974),
      rK = iK(1496),
      QK = iK(11189),
      WK = iK(8014),
      UK = iK(11154),
      vK = iK(1368);

    function sK() {
      const {
        t: KK
      } = (0, rK.C)(), wK = (0, XK.useNavigatePreserveSearch)(), {
        label: iK,
        goBack: pK
      } = (0, WK.n)();
      return (0, vK.jsxs)("div", {
        className: aK()("ShaderPackPublishPage AnimFadeIn", (0, AK.o)()),
        children: [(0, vK.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, vK.jsx)(VK.b, {
            onClick: pK,
            children: iK
          })
        }), (0, vK.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: KK("shaderPackListing:publishTitle")
        }), (0, vK.jsx)(QK.ShaderPackPublishForm, {
          existing: null,
          onPublished: KK => {
            wK((0, UK.W)(KK.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11154: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => jK,
      F: () => LK,
      J: () => hK,
      M: () => vK,
      P: () => dK,
      Q: () => MK,
      U: () => OK,
      W: () => QK,
      Z: () => VK,
      _: () => DK,
      cb: () => JK,
      d: () => rK,
      eb: () => RK,
      f: () => tK,
      hb: () => HK,
      i: () => gK,
      k: () => sK,
      l: () => NK,
      o: () => WK,
      s: () => bK,
      w: () => fK,
      y: () => UK
    });
    var pK = iK(11163),
      aK = iK(414),
      AK = iK(7734),
      XK = iK(8014);
    const VK = `${XK.f}/publish`,
      rK = "/docs/shaders";

    function QK(KK) {
      return `${XK.f}/${encodeURIComponent(KK)}`
    }

    function WK(KK) {
      return KK.playerHasRank("developer") || KK.playerHasRank("admin")
    }
    const UK = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      vK = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function sK(KK, wK) {
      return KK.withFeatures.includes(wK) ? "with" : KK.withoutFeatures.includes(wK) ? "without" : null
    }

    function jK(KK) {
      return null === KK ? "with" : "with" === KK ? "without" : null
    }

    function tK(KK) {
      return "with" === KK ? "only" : null === KK ? "include" : void 0
    }

    function RK(KK, wK) {
      const iK = sK(KK, wK),
        pK = KK => KK.filter((KK => KK !== wK));
      return {
        withFeatures: null === iK ? [...KK.withFeatures, wK] : pK(KK.withFeatures),
        withoutFeatures: "with" === iK ? [...KK.withoutFeatures, wK] : pK(KK.withoutFeatures)
      }
    }
    const cK = "section",
      PK = "sort",
      uK = "filters",
      YK = "q",
      qK = "banned",
      gK = "popular",
      IK = "strict";

    function LK(KK) {
      var wK, iK, aK;
      const XK = KK.get(cK),
        VK = (null !== (wK = KK.get(uK)) && void 0 !== wK ? wK : IK).split(","),
        rK = KK.get(qK);
      return {
        section: "favourites" === XK || "mine" === XK ? XK : "explore",
        sort: null !== (iK = pK.y.find((wK => wK === KK.get(PK)))) && void 0 !== iK ? iK : gK,
        withFeatures: UK.filter((KK => VK.includes(KK) && !VK.includes(`-${KK}`))),
        withoutFeatures: UK.filter((KK => VK.includes(`-${KK}`))),
        searchQuery: (null === (aK = KK.get(YK)) || void 0 === aK ? void 0 : aK.slice(0, pK.M)) || null,
        pageNumber: (0, AK.g)(KK.get(AK.c)),
        banned: "only" === rK ? "with" : "include" === rK ? null : "without"
      }
    }

    function HK(KK, wK) {
      var iK;
      const pK = CK(wK);
      (0, AK.k)(KK, cK, "explore" === wK.section ? null : wK.section), (0, AK.k)(KK, PK, wK.sort === gK ? null : wK.sort), (0, AK.k)(KK, uK, pK === IK ? null : pK), (0, AK.k)(KK, YK, wK.searchQuery), (0, AK.k)(KK, qK, null !== (iK = tK(wK.banned)) && void 0 !== iK ? iK : null), (0, AK.l)(KK, wK.pageNumber)
    }

    function hK(KK) {
      const wK = new URLSearchParams;
      return HK(wK, {
        section: "explore",
        sort: gK,
        withFeatures: "strict" === KK ? [KK] : [KK, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${XK.f}?${wK.toString()}`
    }

    function NK(KK) {
      return CK(KK) === IK
    }

    function bK(KK) {
      return null !== KK.searchQuery || "with" === KK.banned || CK(KK) !== IK
    }

    function CK(KK) {
      return UK.flatMap((wK => {
        const iK = sK(KK, wK);
        return "with" === iK ? [wK] : "without" === iK ? [`-${wK}`] : []
      })).join(",")
    }
    const DK = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      JK = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function MK(KK) {
      return Math.round(100 * Math.max(0, 1 - 1 / KK))
    }

    function OK(KK, wK, iK, aK) {
      const AK = [];
      KK.isBanned && AK.push({
        tone: "warning",
        text: aK("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: XK
      } = KK;
      if (null === KK.brokenError || XK && !XK.error || AK.push({
          tone: "warning",
          text: aK("shaderPackListing:ownerBroken"),
          detail: KK.brokenError
        }), null !== XK && void 0 !== XK && XK.error) AK.push({
        tone: "warning",
        text: aK(wK ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pK.n)(XK.error) ? null : XK.error
      });
      else if (XK) {
        const KK = null === XK.renderNotBefore ? 0 : XK.renderNotBefore - iK,
          pK = String(Math.ceil(KK / 6e4)),
          VK = aK(wK ? KK > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : KK > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pK
          });
        AK.push({
          tone: "info",
          text: VK,
          detail: null
        })
      }
      return KK.listed || AK.push({
        tone: "info",
        text: aK("shaderPackListing:ownerUnlisted"),
        detail: null
      }), AK
    }

    function dK(KK) {
      return Math.max(1, Math.round(KK / 1024))
    }

    function fK(KK, wK, iK) {
      return KK instanceof aK.b && KK.errorMessageForUser ? KK.errorMessageForUser : wK(iK)
    }
  },
  11239: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK
    });
    var pK = iK(36);
    const aK = "shaderPack";
    async function AK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (KK = await pK.c.getItem(aK, wK)) && void 0 !== KK ? KK : null
    }
  },
  11163: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => VK,
      D: () => XK,
      G: () => pK,
      I: () => vK,
      M: () => WK,
      N: () => qK,
      Q: () => UK,
      S: () => QK,
      c: () => tK,
      g: () => cK,
      j: () => RK,
      k: () => sK,
      n: () => YK,
      p: () => jK,
      q: () => IK,
      r: () => rK,
      t: () => aK,
      u: () => gK,
      y: () => AK
    });
    const pK = ["forest", "desert", "water", "night", "cave"];
    const aK = {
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
      AK = ["popular", "updated", "newest"],
      XK = 3,
      VK = 32,
      rK = 300;

    function QK(KK, wK) {
      return KK.slice(0, wK).replace(/[\uD800-\uDBFF]$/, "")
    }
    const WK = 64,
      UK = 512,
      vK = 18e5;

    function sK(KK) {
      const wK = KK,
        iK = null === wK || void 0 === wK ? void 0 : wK.files;
      return "number" === typeof(null === wK || void 0 === wK ? void 0 : wK.apiVersion) && "string" === typeof wK.name && (null === wK.author || "string" === typeof wK.author) && (void 0 === wK.keepCircleShadows || "boolean" === typeof wK.keepCircleShadows) && "object" === typeof iK && null !== iK && Object.values(iK).every((KK => "string" === typeof KK))
    }

    function jK(KK, wK) {
      return {
        apiVersion: wK.apiVersion,
        name: KK.name,
        author: KK.ownerName,
        description: KK.description || null,
        keepCircleShadows: !0 === wK.keepCircleShadows
      }
    }
    const tK = "Bloxdhub",
      RK = "https://bloxdhub.com/shaders";

    function cK(KK) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(KK)}`
    }
    const PK = "Screenshot generation failed.",
      uK = "Its screenshots couldn't be generated:";

    function YK(KK) {
      var wK;
      return KK === PK || null !== (wK = null === KK || void 0 === KK ? void 0 : KK.startsWith(uK)) && void 0 !== wK && wK
    }

    function qK(KK, wK) {
      return `shaderPacks/${KK}/${wK}.json`
    }

    function gK(KK, wK, iK, pK) {
      return null === wK.renderId ? IK(KK, wK.baselineVersion, iK, pK) : `${KK}/${function(KK,wK,iK,pK){return`shaderPacks/${KK}/${wK}/${iK}-${pK}.webp`}(wK.packId,wK.renderId,iK,pK)}`
    }

    function IK(KK, wK, iK, pK) {
      return `${KK}/${function(KK,wK,iK){return`shaderPacks/baseline/${KK}/${wK}-${iK}.webp`}(wK,iK,pK)}`
    }
  },
  8823: (KK, wK, iK) => {
    var pK = iK(8829);

    function aK() {}

    function AK() {}
    AK.resetWarningCache = aK, KK.exports = function() {
      function KK(KK, wK, iK, aK, AK, XK) {
        if (XK !== pK) {
          var VK = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw VK.name = "Invariant Violation", VK
        }
      }

      function wK() {
        return KK
      }
      KK.isRequired = KK;
      var iK = {
        array: KK,
        bigint: KK,
        bool: KK,
        func: KK,
        number: KK,
        object: KK,
        string: KK,
        symbol: KK,
        any: KK,
        arrayOf: wK,
        element: KK,
        elementType: KK,
        instanceOf: wK,
        node: KK,
        objectOf: wK,
        oneOf: wK,
        oneOfType: wK,
        shape: wK,
        exact: wK,
        checkPropTypes: AK,
        resetWarningCache: aK
      };
      return iK.PropTypes = iK, iK
    }
  },
  8815: (KK, wK, iK) => {
    KK.exports = iK(8823)()
  },
  8829: KK => {
    KK.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
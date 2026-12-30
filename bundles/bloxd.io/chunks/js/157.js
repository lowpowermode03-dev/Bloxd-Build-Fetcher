export const id = 157;
export const ids = [157, 714];
export const modules = {
  10950: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(2125),
      Ow = xw(2053),
      Ww = xw(1567),
      Sw = xw(10958),
      Cw = xw(7937),
      Hw = xw(10930),
      bw = xw(1446);

    function mw() {
      const {
        t: ww
      } = (0, Ww.I)(), dw = (0, vw.useNavigatePreserveSearch)(), {
        label: xw,
        goBack: sw
      } = (0, Cw.n)();
      return (0, bw.jsxs)("div", {
        className: Kw()("ShaderPackPublishPage AnimFadeIn", (0, ow.j)()),
        children: [(0, bw.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, bw.jsx)(Ow.c, {
            onClick: sw,
            children: xw
          })
        }), (0, bw.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ww("shaderPackListing:publishTitle")
        }), (0, bw.jsx)(Sw.ShaderPackPublishForm, {
          existing: null,
          onPublished: ww => {
            dw((0, Hw.S)(ww.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10930: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => aw,
      A: () => Hw,
      B: () => Dw,
      D: () => Ew,
      G: () => Jw,
      J: () => bw,
      L: () => hw,
      O: () => Aw,
      R: () => jw,
      S: () => Sw,
      W: () => Ow,
      X: () => iw,
      bb: () => tw,
      c: () => Ww,
      eb: () => fw,
      g: () => Yw,
      h: () => Pw,
      k: () => mw,
      n: () => pw,
      q: () => Cw,
      u: () => Tw,
      x: () => qw
    });
    var sw = xw(10936),
      Kw = xw(456),
      ow = xw(7659),
      vw = xw(7937);
    const Ow = `${vw.h}/publish`,
      Ww = "/docs/shaders";

    function Sw(ww) {
      return `${vw.h}/${encodeURIComponent(ww)}`
    }

    function Cw(ww) {
      return ww.playerHasRank("developer") || ww.playerHasRank("admin")
    }
    const Hw = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      bw = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function mw(ww, dw) {
      return ww.withFeatures.includes(dw) ? "with" : ww.withoutFeatures.includes(dw) ? "without" : null
    }

    function Dw(ww) {
      return null === ww ? "with" : "with" === ww ? "without" : null
    }

    function Yw(ww) {
      return "with" === ww ? "only" : null === ww ? "include" : void 0
    }

    function tw(ww, dw) {
      const xw = mw(ww, dw),
        sw = ww => ww.filter((ww => ww !== dw));
      return {
        withFeatures: null === xw ? [...ww.withFeatures, dw] : sw(ww.withFeatures),
        withoutFeatures: "with" === xw ? [...ww.withoutFeatures, dw] : sw(ww.withoutFeatures)
      }
    }
    const Mw = "section",
      nw = "sort",
      Vw = "filters",
      Iw = "q",
      Nw = "banned",
      Pw = "popular",
      yw = "strict";

    function Ew(ww) {
      var dw, xw, Kw;
      const vw = ww.get(Mw),
        Ow = (null !== (dw = ww.get(Vw)) && void 0 !== dw ? dw : yw).split(","),
        Ww = ww.get(Nw);
      return {
        section: "favourites" === vw || "mine" === vw ? vw : "explore",
        sort: null !== (xw = sw.z.find((dw => dw === ww.get(nw)))) && void 0 !== xw ? xw : Pw,
        withFeatures: Hw.filter((ww => Ow.includes(ww) && !Ow.includes(`-${ww}`))),
        withoutFeatures: Hw.filter((ww => Ow.includes(`-${ww}`))),
        searchQuery: (null === (Kw = ww.get(Iw)) || void 0 === Kw ? void 0 : Kw.slice(0, sw.M)) || null,
        pageNumber: (0, ow.g)(ww.get(ow.d)),
        banned: "only" === Ww ? "with" : "include" === Ww ? null : "without"
      }
    }

    function fw(ww, dw) {
      var xw;
      const sw = Uw(dw);
      (0, ow.k)(ww, Mw, "explore" === dw.section ? null : dw.section), (0, ow.k)(ww, nw, dw.sort === Pw ? null : dw.sort), (0, ow.k)(ww, Vw, sw === yw ? null : sw), (0, ow.k)(ww, Iw, dw.searchQuery), (0, ow.k)(ww, Nw, null !== (xw = Yw(dw.banned)) && void 0 !== xw ? xw : null), (0, ow.l)(ww, dw.pageNumber)
    }

    function Jw(ww) {
      const dw = new URLSearchParams;
      return fw(dw, {
        section: "explore",
        sort: Pw,
        withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${vw.h}?${dw.toString()}`
    }

    function pw(ww) {
      return Uw(ww) === yw
    }

    function Tw(ww) {
      return null !== ww.searchQuery || "with" === ww.banned || Uw(ww) !== yw
    }

    function Uw(ww) {
      return Hw.flatMap((dw => {
        const xw = mw(ww, dw);
        return "with" === xw ? [dw] : "without" === xw ? [`-${dw}`] : []
      })).join(",")
    }
    const iw = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      aw = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Aw(ww) {
      return Math.round(100 * Math.max(0, 1 - 1 / ww))
    }

    function jw(ww, dw, xw, Kw) {
      const ow = [];
      ww.isBanned && ow.push({
        tone: "warning",
        text: Kw("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: vw
      } = ww;
      if (null === ww.brokenError || vw && !vw.error || ow.push({
          tone: "warning",
          text: Kw("shaderPackListing:ownerBroken"),
          detail: ww.brokenError
        }), null !== vw && void 0 !== vw && vw.error) ow.push({
        tone: "warning",
        text: Kw(dw ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, sw.j)(vw.error) ? null : vw.error
      });
      else if (vw) {
        const ww = null === vw.renderNotBefore ? 0 : vw.renderNotBefore - xw,
          sw = String(Math.ceil(ww / 6e4)),
          Ow = Kw(dw ? ww > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ww > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: sw
          });
        ow.push({
          tone: "info",
          text: Ow,
          detail: null
        })
      }
      return ww.listed || ow.push({
        tone: "info",
        text: Kw("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ow
    }

    function hw(ww) {
      return Math.max(1, Math.round(ww / 1024))
    }

    function qw(ww, dw, xw) {
      return ww instanceof Kw.d && ww.errorMessageForUser ? ww.errorMessageForUser : dw(xw)
    }
  },
  11024: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(30);
    const Kw = "shaderPack";
    async function ow() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ww = await sw.h.getItem(Kw, dw)) && void 0 !== ww ? ww : null
    }
  },
  10936: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Ow,
      F: () => vw,
      G: () => sw,
      I: () => bw,
      M: () => Cw,
      P: () => Nw,
      T: () => Hw,
      W: () => Sw,
      d: () => Yw,
      e: () => Mw,
      h: () => tw,
      i: () => mw,
      j: () => Iw,
      l: () => Dw,
      o: () => yw,
      s: () => Ww,
      v: () => Kw,
      y: () => Pw,
      z: () => ow
    });
    const sw = ["forest", "desert", "water", "night", "cave"];
    const Kw = {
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
      ow = ["popular", "updated", "newest"],
      vw = 3,
      Ow = 32,
      Ww = 300;

    function Sw(ww, dw) {
      return ww.slice(0, dw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Cw = 64,
      Hw = 512,
      bw = 18e5;

    function mw(ww) {
      const dw = ww,
        xw = null === dw || void 0 === dw ? void 0 : dw.files;
      return "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.apiVersion) && "string" === typeof dw.name && (null === dw.author || "string" === typeof dw.author) && (void 0 === dw.keepCircleShadows || "boolean" === typeof dw.keepCircleShadows) && "object" === typeof xw && null !== xw && Object.values(xw).every((ww => "string" === typeof ww))
    }

    function Dw(ww, dw) {
      return {
        apiVersion: dw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === dw.keepCircleShadows
      }
    }
    const Yw = "Bloxdhub",
      tw = "https://bloxdhub.com/shaders";

    function Mw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const nw = "Screenshot generation failed.",
      Vw = "Its screenshots couldn't be generated:";

    function Iw(ww) {
      var dw;
      return ww === nw || null !== (dw = null === ww || void 0 === ww ? void 0 : ww.startsWith(Vw)) && void 0 !== dw && dw
    }

    function Nw(ww, dw) {
      return `shaderPacks/${ww}/${dw}.json`
    }

    function Pw(ww, dw, xw, sw) {
      return null === dw.renderId ? yw(ww, dw.baselineVersion, xw, sw) : `${ww}/${function(ww,dw,xw,sw){return`shaderPacks/${ww}/${dw}/${xw}-${sw}.webp`}(dw.packId,dw.renderId,xw,sw)}`
    }

    function yw(ww, dw, xw, sw) {
      return `${ww}/${function(ww,dw,xw){return`shaderPacks/baseline/${ww}/${dw}-${xw}.webp`}(dw,xw,sw)}`
    }
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
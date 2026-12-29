export const id = 157;
export const ids = [157, 714];
export const modules = {
  10852: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Th
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(1974),
      vh = Bh(1924),
      Zh = Bh(1467),
      Rh = Bh(10860),
      nh = Bh(7786),
      oh = Bh(10815),
      Wh = Bh(1364);

    function Th() {
      const {
        t: hh
      } = (0, Zh.D)(), bh = (0, Oh.useNavigatePreserveSearch)(), {
        label: Bh,
        goBack: xh
      } = (0, nh.n)();
      return (0, Wh.jsxs)("div", {
        className: Vh()("ShaderPackPublishPage AnimFadeIn", (0, kh.o)()),
        children: [(0, Wh.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Wh.jsx)(vh.b, {
            onClick: xh,
            children: Bh
          })
        }), (0, Wh.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: hh("shaderPackListing:publishTitle")
        }), (0, Wh.jsx)(Rh.ShaderPackPublishForm, {
          existing: null,
          onPublished: hh => {
            bh((0, oh.Z)(hh.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10815: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => oh,
      E: () => Hh,
      H: () => Yh,
      I: () => Lh,
      K: () => Wh,
      O: () => gh,
      R: () => ah,
      V: () => Nh,
      Z: () => Rh,
      _: () => vh,
      bb: () => Jh,
      c: () => Zh,
      cb: () => Sh,
      g: () => th,
      gb: () => fh,
      j: () => Ch,
      kb: () => Qh,
      n: () => Th,
      p: () => ph,
      s: () => nh,
      v: () => dh,
      w: () => Fh
    });
    var xh = Bh(10820),
      Vh = Bh(395),
      kh = Bh(7534),
      Oh = Bh(7786);
    const vh = `${Oh.g}/publish`,
      Zh = "/docs/shaders";

    function Rh(hh) {
      return `${Oh.g}/${encodeURIComponent(hh)}`
    }

    function nh(hh) {
      return hh.playerHasRank("developer") || hh.playerHasRank("admin")
    }
    const oh = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Wh = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Th(hh, bh) {
      return hh.withFeatures.includes(bh) ? "with" : hh.withoutFeatures.includes(bh) ? "without" : null
    }

    function Hh(hh) {
      return null === hh ? "with" : "with" === hh ? "without" : null
    }

    function th(hh) {
      return "with" === hh ? "only" : null === hh ? "include" : void 0
    }

    function fh(hh, bh) {
      const Bh = Th(hh, bh),
        xh = hh => hh.filter((hh => hh !== bh));
      return {
        withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
        withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
      }
    }
    const Xh = "section",
      Kh = "sort",
      mh = "filters",
      wh = "q",
      lh = "banned",
      Ch = "popular",
      ih = "strict";

    function Yh(hh) {
      var bh, Bh, Vh;
      const Oh = hh.get(Xh),
        vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
        Zh = hh.get(lh);
      return {
        section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
        sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
        withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
        withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
        searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
        pageNumber: (0, kh.f)(hh.get(kh.d)),
        banned: "only" === Zh ? "with" : "include" === Zh ? null : "without"
      }
    }

    function Qh(hh, bh) {
      var Bh;
      const xh = Ih(bh);
      (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), (0, kh.k)(hh, bh.pageNumber)
    }

    function Lh(hh) {
      const bh = new URLSearchParams;
      return Qh(bh, {
        section: "explore",
        sort: Ch,
        withFeatures: "strict" === hh ? [hh] : [hh, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Oh.g}?${bh.toString()}`
    }

    function ph(hh) {
      return Ih(hh) === ih
    }

    function dh(hh) {
      return null !== hh.searchQuery || "with" === hh.banned || Ih(hh) !== ih
    }

    function Ih(hh) {
      return oh.flatMap((bh => {
        const Bh = Th(hh, bh);
        return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
      })).join(",")
    }
    const Jh = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Sh = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function ah(hh) {
      return Math.round(100 * Math.max(0, 1 - 1 / hh))
    }

    function Nh(hh, bh, Bh, Vh) {
      const kh = [];
      hh.isBanned && kh.push({
        tone: "warning",
        text: Vh("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Oh
      } = hh;
      if (null === hh.brokenError || Oh && !Oh.error || kh.push({
          tone: "warning",
          text: Vh("shaderPackListing:ownerBroken"),
          detail: hh.brokenError
        }), null !== Oh && void 0 !== Oh && Oh.error) kh.push({
        tone: "warning",
        text: Vh(bh ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, xh.j)(Oh.error) ? null : Oh.error
      });
      else if (Oh) {
        const hh = null === Oh.renderNotBefore ? 0 : Oh.renderNotBefore - Bh,
          xh = String(Math.ceil(hh / 6e4)),
          vh = Vh(bh ? hh > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : hh > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: xh
          });
        kh.push({
          tone: "info",
          text: vh,
          detail: null
        })
      }
      return hh.listed || kh.push({
        tone: "info",
        text: Vh("shaderPackListing:ownerUnlisted"),
        detail: null
      }), kh
    }

    function gh(hh) {
      return Math.max(1, Math.round(hh / 1024))
    }

    function Fh(hh, bh, Bh) {
      return hh instanceof Vh.d && hh.errorMessageForUser ? hh.errorMessageForUser : bh(Bh)
    }
  },
  10922: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      e: () => kh
    });
    var xh = Bh(34);
    const Vh = "shaderPack";
    async function kh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
    }
  },
  10820: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => Wh,
      F: () => nh,
      G: () => lh,
      I: () => oh,
      L: () => Rh,
      d: () => th,
      e: () => Xh,
      f: () => fh,
      g: () => Th,
      j: () => wh,
      l: () => Hh,
      m: () => ih,
      n: () => Zh,
      o: () => Vh,
      r: () => Ch,
      t: () => kh,
      v: () => vh,
      x: () => Oh,
      z: () => xh
    });
    const xh = ["forest", "desert", "water", "night", "cave"];
    const Vh = {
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
      kh = ["popular", "updated", "newest"],
      Oh = 3,
      vh = 32,
      Zh = 300;

    function Rh(hh, bh) {
      return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
    }
    const nh = 64,
      oh = 512,
      Wh = 18e5;

    function Th(hh) {
      const bh = hh,
        Bh = null === bh || void 0 === bh ? void 0 : bh.files;
      return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof Bh && null !== Bh && Object.values(Bh).every((hh => "string" === typeof hh))
    }

    function Hh(hh, bh) {
      return {
        apiVersion: bh.apiVersion,
        name: hh.name,
        author: hh.ownerName,
        description: hh.description || null,
        keepCircleShadows: !0 === bh.keepCircleShadows
      }
    }
    const th = "Bloxdhub",
      fh = "https://bloxdhub.com/shaders";

    function Xh(hh) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
    }
    const Kh = "Screenshot generation failed.",
      mh = "Its screenshots couldn't be generated:";

    function wh(hh) {
      var bh;
      return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
    }

    function lh(hh, bh) {
      return `shaderPacks/${hh}/${bh}.json`
    }

    function Ch(hh, bh, Bh, xh) {
      return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
    }

    function ih(hh, bh, Bh, xh) {
      return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
    }
  },
  8573: (hh, bh, Bh) => {
    var xh = Bh(8578);

    function Vh() {}

    function kh() {}
    kh.resetWarningCache = Vh, hh.exports = function() {
      function hh(hh, bh, Bh, Vh, kh, Oh) {
        if (Oh !== xh) {
          var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vh.name = "Invariant Violation", vh
        }
      }

      function bh() {
        return hh
      }
      hh.isRequired = hh;
      var Bh = {
        array: hh,
        bigint: hh,
        bool: hh,
        func: hh,
        number: hh,
        object: hh,
        string: hh,
        symbol: hh,
        any: hh,
        arrayOf: bh,
        element: hh,
        elementType: hh,
        instanceOf: bh,
        node: hh,
        objectOf: bh,
        oneOf: bh,
        oneOfType: bh,
        shape: bh,
        exact: bh,
        checkPropTypes: kh,
        resetWarningCache: Vh
      };
      return Bh.PropTypes = Bh, Bh
    }
  },
  8568: (hh, bh, Bh) => {
    hh.exports = Bh(8573)()
  },
  8578: hh => {
    hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
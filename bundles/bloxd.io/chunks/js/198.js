export const id = 198;
export const ids = [198];
export const modules = {
  10941: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(1446);

    function Ow(ww) {
      let {
        item: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)();
      return null === dw.renderId || dw.previewsOutdated ? (0, vw.jsx)("div", {
        className: Kw()("ShaderPackPreviewsNotice", xw),
        children: (0, vw.jsx)("span", {
          children: sw(null === dw.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10948: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(10936),
      vw = xw(1567),
      Ow = xw(10930),
      Ww = xw(1446);

    function Sw(ww) {
      let {
        selected: dw,
        onSelect: xw,
        imageUrl: sw
      } = ww;
      const {
        t: Sw
      } = (0, vw.I)();
      return (0, Ww.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ow.G.map((ww => {
          const ow = sw(ww);
          return (0, Ww.jsxs)("button", {
            type: "button",
            "aria-pressed": ww === dw,
            className: Kw()("ShaderPackViewOption", {
              Selected: ww === dw
            }),
            onClick: () => {
              xw(ww)
            },
            children: [null !== ow && (0, Ww.jsx)("img", {
              src: ow,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Ww.jsx)("span", {
              className: "SmallTextBold",
              children: Sw(Ow.$[ww])
            })]
          }, ww)
        }))
      })
    }
  },
  10943: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw,
      f: () => Cw,
      j: () => bw
    });
    var sw = xw(66),
      Kw = xw(10936),
      ow = xw(2100),
      vw = xw(10946),
      Ow = xw(1473);
    const Ww = "shaderPackListingView",
      Sw = "shaderPackListingFilterOpen";

    function Cw() {
      var ww;
      const [dw, xw] = (0, vw.c)(Ww, Kw.G[0]);
      return [null !== (ww = Kw.G.find((ww => ww === dw))) && void 0 !== ww ? ww : Kw.G[0], xw]
    }

    function Hw() {
      return (0, vw.c)(Sw, !1)
    }

    function bw() {
      const {
        userContext: ww,
        isUserContextUpdating: dw
      } = (0, Ow.b)(), [xw, Kw] = (0, sw.useState)(null), vw = (0, sw.useRef)(new Set);

      function Ww(ww, dw) {
        Kw((xw => {
          const sw = new Set(xw);
          return dw ? sw.add(ww) : sw.delete(ww), sw
        }))
      }
      return (0, sw.useEffect)((() => {
        if (dw) return;
        let xw = !1;
        return ow.d.getFavouriteShaderPacks(ww).then((ww => {
          xw || Kw(new Set(ww))
        })).catch((ww => {
          console.error("Failed to get favourite shader packs", ww), xw || Kw(new Set)
        })), () => {
          xw = !0
        }
      }), [ww, dw]), {
        isFavourite: ww => null === xw ? null : xw.has(ww),
        toggle: function(dw) {
          if (null === xw || vw.current.has(dw)) return;
          vw.current.add(dw);
          const sw = !xw.has(dw);
          Ww(dw, sw), (sw ? ow.d.favouriteShaderPack(ww, dw) : ow.d.unfavouriteShaderPack(ww, dw)).catch((ww => {
            console.error("Failed to change a favourite shader pack", ww), Ww(dw, !sw)
          })).finally((() => {
            vw.current.delete(dw)
          }))
        }
      }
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
  10946: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(30);

    function ow(ww, dw) {
      var xw;
      const [ow, vw] = (0, sw.useState)(null !== (xw = Kw.k.getItem(ww)) && void 0 !== xw ? xw : dw);
      return [ow, dw => {
        Kw.k.setItem(ww, dw), vw(dw)
      }]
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
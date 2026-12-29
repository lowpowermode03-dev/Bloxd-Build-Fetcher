export const id = 198;
export const ids = [198];
export const modules = {
  10827: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        item: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)();
      return null === bh.renderId || bh.previewsOutdated ? (0, Oh.jsx)("div", {
        className: Vh()("ShaderPackPreviewsNotice", Bh),
        children: (0, Oh.jsx)("span", {
          children: xh(null === bh.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10846: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(10820),
      Oh = Bh(1467),
      vh = Bh(10815),
      Zh = Bh(1364);

    function Rh(hh) {
      let {
        selected: bh,
        onSelect: Bh,
        imageUrl: xh
      } = hh;
      const {
        t: Rh
      } = (0, Oh.D)();
      return (0, Zh.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: kh.z.map((hh => {
          const kh = xh(hh);
          return (0, Zh.jsxs)("button", {
            type: "button",
            "aria-pressed": hh === bh,
            className: Vh()("ShaderPackViewOption", {
              Selected: hh === bh
            }),
            onClick: () => {
              Bh(hh)
            },
            children: [null !== kh && (0, Zh.jsx)("img", {
              src: kh,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Zh.jsx)("span", {
              className: "SmallTextBold",
              children: Rh(vh.cb[hh])
            })]
          }, hh)
        }))
      })
    }
  },
  10836: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      f: () => nh,
      i: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(10820),
      kh = Bh(1965),
      Oh = Bh(10838),
      vh = Bh(1388);
    const Zh = "shaderPackListingView",
      Rh = "shaderPackListingFilterOpen";

    function nh() {
      var hh;
      const [bh, Bh] = (0, Oh.e)(Zh, Vh.z[0]);
      return [null !== (hh = Vh.z.find((hh => hh === bh))) && void 0 !== hh ? hh : Vh.z[0], Bh]
    }

    function oh() {
      return (0, Oh.e)(Rh, !1)
    }

    function Wh() {
      const {
        userContext: hh,
        isUserContextUpdating: bh
      } = (0, vh.e)(), [Bh, Vh] = (0, xh.useState)(null), Oh = (0, xh.useRef)(new Set);

      function Zh(hh, bh) {
        Vh((Bh => {
          const xh = new Set(Bh);
          return bh ? xh.add(hh) : xh.delete(hh), xh
        }))
      }
      return (0, xh.useEffect)((() => {
        if (bh) return;
        let Bh = !1;
        return kh.c.getFavouriteShaderPacks(hh).then((hh => {
          Bh || Vh(new Set(hh))
        })).catch((hh => {
          console.error("Failed to get favourite shader packs", hh), Bh || Vh(new Set)
        })), () => {
          Bh = !0
        }
      }), [hh, bh]), {
        isFavourite: hh => null === Bh ? null : Bh.has(hh),
        toggle: function(bh) {
          if (null === Bh || Oh.current.has(bh)) return;
          Oh.current.add(bh);
          const xh = !Bh.has(bh);
          Zh(bh, xh), (xh ? kh.c.favouriteShaderPack(hh, bh) : kh.c.unfavouriteShaderPack(hh, bh)).catch((hh => {
            console.error("Failed to change a favourite shader pack", hh), Zh(bh, !xh)
          })).finally((() => {
            Oh.current.delete(bh)
          }))
        }
      }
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
  10838: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(34);

    function kh(hh, bh) {
      var Bh;
      const [kh, Oh] = (0, xh.useState)(null !== (Bh = Vh.e.getItem(hh)) && void 0 !== Bh ? Bh : bh);
      return [kh, bh => {
        Vh.e.setItem(hh, bh), Oh(bh)
      }]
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
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
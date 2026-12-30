export const id = 198;
export const ids = [198];
export const modules = {
  11165: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(1368);

    function VK(KK) {
      let {
        item: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)();
      return null === wK.renderId || wK.previewsOutdated ? (0, XK.jsx)("div", {
        className: aK()("ShaderPackPreviewsNotice", iK),
        children: (0, XK.jsx)("span", {
          children: pK(null === wK.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11182: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(11163),
      XK = iK(1496),
      VK = iK(11154),
      rK = iK(1368);

    function QK(KK) {
      let {
        selected: wK,
        onSelect: iK,
        imageUrl: pK
      } = KK;
      const {
        t: QK
      } = (0, XK.C)();
      return (0, rK.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: AK.G.map((KK => {
          const AK = pK(KK);
          return (0, rK.jsxs)("button", {
            type: "button",
            "aria-pressed": KK === wK,
            className: aK()("ShaderPackViewOption", {
              Selected: KK === wK
            }),
            onClick: () => {
              iK(KK)
            },
            children: [null !== AK && (0, rK.jsx)("img", {
              src: AK,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, rK.jsx)("span", {
              className: "SmallTextBold",
              children: QK(VK.cb[KK])
            })]
          }, KK)
        }))
      })
    }
  },
  11171: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => WK,
      g: () => vK
    });
    var pK = iK(59),
      aK = iK(11163),
      AK = iK(2018),
      XK = iK(11174),
      VK = iK(1397);
    const rK = "shaderPackListingView",
      QK = "shaderPackListingFilterOpen";

    function WK() {
      var KK;
      const [wK, iK] = (0, XK.b)(rK, aK.G[0]);
      return [null !== (KK = aK.G.find((KK => KK === wK))) && void 0 !== KK ? KK : aK.G[0], iK]
    }

    function UK() {
      return (0, XK.b)(QK, !1)
    }

    function vK() {
      const {
        userContext: KK,
        isUserContextUpdating: wK
      } = (0, VK.c)(), [iK, aK] = (0, pK.useState)(null), XK = (0, pK.useRef)(new Set);

      function rK(KK, wK) {
        aK((iK => {
          const pK = new Set(iK);
          return wK ? pK.add(KK) : pK.delete(KK), pK
        }))
      }
      return (0, pK.useEffect)((() => {
        if (wK) return;
        let iK = !1;
        return AK.e.getFavouriteShaderPacks(KK).then((KK => {
          iK || aK(new Set(KK))
        })).catch((KK => {
          console.error("Failed to get favourite shader packs", KK), iK || aK(new Set)
        })), () => {
          iK = !0
        }
      }), [KK, wK]), {
        isFavourite: KK => null === iK ? null : iK.has(KK),
        toggle: function(wK) {
          if (null === iK || XK.current.has(wK)) return;
          XK.current.add(wK);
          const pK = !iK.has(wK);
          rK(wK, pK), (pK ? AK.e.favouriteShaderPack(KK, wK) : AK.e.unfavouriteShaderPack(KK, wK)).catch((KK => {
            console.error("Failed to change a favourite shader pack", KK), rK(wK, !pK)
          })).finally((() => {
            XK.current.delete(wK)
          }))
        }
      }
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
  11174: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    var pK = iK(59),
      aK = iK(36);

    function AK(KK, wK) {
      var iK;
      const [AK, XK] = (0, pK.useState)(null !== (iK = aK.f.getItem(KK)) && void 0 !== iK ? iK : wK);
      return [AK, wK => {
        aK.f.setItem(KK, wK), XK(wK)
      }]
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
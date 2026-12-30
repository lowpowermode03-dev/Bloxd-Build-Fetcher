export const id = 199;
export const ids = [199];
export const modules = {
  11031: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(1435);

    function vD(DD) {
      let {
        item: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)();
      return null === ED.renderId || ED.previewsOutdated ? (0, TD.jsx)("div", {
        className: mD()("ShaderPackPreviewsNotice", aD),
        children: (0, TD.jsx)("span", {
          children: cD(null === ED.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11053: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(11027),
      TD = aD(1522),
      vD = aD(11018),
      nD = aD(1435);

    function sD(DD) {
      let {
        selected: ED,
        onSelect: aD,
        imageUrl: cD
      } = DD;
      const {
        t: sD
      } = (0, TD.H)();
      return (0, nD.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: kD.D.map((DD => {
          const kD = cD(DD);
          return (0, nD.jsxs)("button", {
            type: "button",
            "aria-pressed": DD === ED,
            className: mD()("ShaderPackViewOption", {
              Selected: DD === ED
            }),
            onClick: () => {
              aD(DD)
            },
            children: [null !== kD && (0, nD.jsx)("img", {
              src: kD,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, nD.jsx)("span", {
              className: "SmallTextBold",
              children: sD(vD.V[DD])
            })]
          }, DD)
        }))
      })
    }
  },
  11035: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      c: () => ID,
      e: () => yD
    });
    var cD = aD(70),
      mD = aD(11027),
      kD = aD(2062),
      TD = aD(11044),
      vD = aD(1454);
    const nD = "shaderPackListingView",
      sD = "shaderPackListingFilterOpen";

    function ID() {
      var DD;
      const [ED, aD] = (0, TD.e)(nD, mD.D[0]);
      return [null !== (DD = mD.D.find((DD => DD === ED))) && void 0 !== DD ? DD : mD.D[0], aD]
    }

    function uD() {
      return (0, TD.e)(sD, !1)
    }

    function yD() {
      const {
        userContext: DD,
        isUserContextUpdating: ED
      } = (0, vD.d)(), [aD, mD] = (0, cD.useState)(null), TD = (0, cD.useRef)(new Set);

      function nD(DD, ED) {
        mD((aD => {
          const cD = new Set(aD);
          return ED ? cD.add(DD) : cD.delete(DD), cD
        }))
      }
      return (0, cD.useEffect)((() => {
        if (ED) return;
        let aD = !1;
        return kD.b.getFavouriteShaderPacks(DD).then((DD => {
          aD || mD(new Set(DD))
        })).catch((DD => {
          console.error("Failed to get favourite shader packs", DD), aD || mD(new Set)
        })), () => {
          aD = !0
        }
      }), [DD, ED]), {
        isFavourite: DD => null === aD ? null : aD.has(DD),
        toggle: function(ED) {
          if (null === aD || TD.current.has(ED)) return;
          TD.current.add(ED);
          const cD = !aD.has(ED);
          nD(ED, cD), (cD ? kD.b.favouriteShaderPack(DD, ED) : kD.b.unfavouriteShaderPack(DD, ED)).catch((DD => {
            console.error("Failed to change a favourite shader pack", DD), nD(ED, !cD)
          })).finally((() => {
            TD.current.delete(ED)
          }))
        }
      }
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
  11044: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(70),
      mD = aD(44);

    function kD(DD, ED) {
      var aD;
      const [kD, TD] = (0, cD.useState)(null !== (aD = mD.h.getItem(DD)) && void 0 !== aD ? aD : ED);
      return [kD, ED => {
        mD.h.setItem(DD, ED), TD(ED)
      }]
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
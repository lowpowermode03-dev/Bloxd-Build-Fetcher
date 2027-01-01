export const id = 200;
export const ids = [200];
export const modules = {
  11289: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(1449);

    function yC(CC) {
      let {
        item: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)();
      return null === FC.renderId || FC.previewsOutdated ? (0, gC.jsx)("div", {
        className: wC()("ShaderPackPreviewsNotice", zC),
        children: (0, gC.jsx)("span", {
          children: IC(null === FC.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11303: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(11280),
      gC = zC(1598),
      yC = zC(11277),
      kC = zC(1449);

    function GC(CC) {
      let {
        selected: FC,
        onSelect: zC,
        imageUrl: IC
      } = CC;
      const {
        t: GC
      } = (0, gC.D)();
      return (0, kC.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: cC.I.map((CC => {
          const cC = IC(CC);
          return (0, kC.jsxs)("button", {
            type: "button",
            "aria-pressed": CC === FC,
            className: wC()("ShaderPackViewOption", {
              Selected: CC === FC
            }),
            onClick: () => {
              zC(CC)
            },
            children: [null !== cC && (0, kC.jsx)("img", {
              src: cC,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, kC.jsx)("span", {
              className: "SmallTextBold",
              children: GC(yC.S[CC])
            })]
          }, CC)
        }))
      })
    }
  },
  11297: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      e: () => vC,
      f: () => nC
    });
    var IC = zC(81),
      wC = zC(11280),
      cC = zC(2052),
      gC = zC(11299),
      yC = zC(1473);
    const kC = "shaderPackListingView",
      GC = "shaderPackListingFilterOpen";

    function vC() {
      var CC;
      const [FC, zC] = (0, gC.c)(kC, wC.I[0]);
      return [null !== (CC = wC.I.find((CC => CC === FC))) && void 0 !== CC ? CC : wC.I[0], zC]
    }

    function pC() {
      return (0, gC.c)(GC, !1)
    }

    function nC() {
      const {
        userContext: CC,
        isUserContextUpdating: FC
      } = (0, yC.d)(), [zC, wC] = (0, IC.useState)(null), gC = (0, IC.useRef)(new Set);

      function kC(CC, FC) {
        wC((zC => {
          const IC = new Set(zC);
          return FC ? IC.add(CC) : IC.delete(CC), IC
        }))
      }
      return (0, IC.useEffect)((() => {
        if (FC) return;
        let zC = !1;
        return cC.d.getFavouriteShaderPacks(CC).then((CC => {
          zC || wC(new Set(CC))
        })).catch((CC => {
          console.error("Failed to get favourite shader packs", CC), zC || wC(new Set)
        })), () => {
          zC = !0
        }
      }), [CC, FC]), {
        isFavourite: CC => null === zC ? null : zC.has(CC),
        toggle: function(FC) {
          if (null === zC || gC.current.has(FC)) return;
          gC.current.add(FC);
          const IC = !zC.has(FC);
          kC(FC, IC), (IC ? cC.d.favouriteShaderPack(CC, FC) : cC.d.unfavouriteShaderPack(CC, FC)).catch((CC => {
            console.error("Failed to change a favourite shader pack", CC), kC(FC, !IC)
          })).finally((() => {
            gC.current.delete(FC)
          }))
        }
      }
    }
  },
  11277: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => uC,
      E: () => QC,
      H: () => DC,
      L: () => GC,
      M: () => yC,
      O: () => ZC,
      S: () => EC,
      T: () => tC,
      X: () => HC,
      c: () => kC,
      d: () => iC,
      e: () => WC,
      f: () => MC,
      i: () => OC,
      j: () => vC,
      l: () => bC,
      p: () => qC,
      q: () => pC,
      s: () => NC,
      v: () => aC,
      w: () => RC,
      z: () => nC
    });
    var IC = zC(11280),
      wC = zC(453),
      cC = zC(7874),
      gC = zC(8124);
    const yC = `${gC.h}/publish`,
      kC = "/docs/shaders";

    function GC(CC) {
      return `${gC.h}/${encodeURIComponent(CC)}`
    }

    function vC(CC) {
      return CC.playerHasRank("developer") || CC.playerHasRank("admin")
    }
    const pC = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      nC = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function MC(CC, FC) {
      return CC.withFeatures.includes(FC) ? "with" : CC.withoutFeatures.includes(FC) ? "without" : null
    }

    function NC(CC) {
      return null === CC ? "with" : "with" === CC ? "without" : null
    }

    function iC(CC) {
      return "with" === CC ? "only" : null === CC ? "include" : void 0
    }

    function tC(CC, FC) {
      const zC = MC(CC, FC),
        IC = CC => CC.filter((CC => CC !== FC));
      return {
        withFeatures: null === zC ? [...CC.withFeatures, FC] : IC(CC.withFeatures),
        withoutFeatures: "with" === zC ? [...CC.withoutFeatures, FC] : IC(CC.withoutFeatures)
      }
    }
    const JC = "section",
      fC = "sort",
      UC = "filters",
      SC = "q",
      PC = "banned",
      WC = "popular",
      VC = "strict";

    function aC(CC) {
      var FC, zC, wC;
      const gC = CC.get(JC),
        yC = (null !== (FC = CC.get(UC)) && void 0 !== FC ? FC : VC).split(","),
        kC = CC.get(PC);
      return {
        section: "favourites" === gC || "mine" === gC ? gC : "explore",
        sort: null !== (zC = IC.B.find((FC => FC === CC.get(fC)))) && void 0 !== zC ? zC : WC,
        withFeatures: pC.filter((CC => yC.includes(CC) && !yC.includes(`-${CC}`))),
        withoutFeatures: pC.filter((CC => yC.includes(`-${CC}`))),
        searchQuery: (null === (wC = CC.get(SC)) || void 0 === wC ? void 0 : wC.slice(0, IC.O)) || null,
        pageNumber: (0, cC.c)(CC.get(cC.b)),
        banned: "only" === kC ? "with" : "include" === kC ? null : "without"
      }
    }

    function HC(CC, FC) {
      var zC;
      const IC = xC(FC);
      (0, cC.f)(CC, JC, "explore" === FC.section ? null : FC.section), (0, cC.f)(CC, fC, FC.sort === WC ? null : FC.sort), (0, cC.f)(CC, UC, IC === VC ? null : IC), (0, cC.f)(CC, SC, FC.searchQuery), (0, cC.f)(CC, PC, null !== (zC = iC(FC.banned)) && void 0 !== zC ? zC : null), (0, cC.i)(CC, FC.pageNumber)
    }

    function RC(CC) {
      const FC = new URLSearchParams;
      return HC(FC, {
        section: "explore",
        sort: WC,
        withFeatures: "strict" === CC ? [CC] : [CC, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${gC.h}?${FC.toString()}`
    }

    function OC(CC) {
      return xC(CC) === VC
    }

    function bC(CC) {
      return null !== CC.searchQuery || "with" === CC.banned || xC(CC) !== VC
    }

    function xC(CC) {
      return pC.flatMap((FC => {
        const zC = MC(CC, FC);
        return "with" === zC ? [FC] : "without" === zC ? [`-${FC}`] : []
      })).join(",")
    }
    const ZC = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      EC = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function QC(CC) {
      return Math.round(100 * Math.max(0, 1 - 1 / CC))
    }

    function DC(CC, FC, zC, wC) {
      const cC = [];
      CC.isBanned && cC.push({
        tone: "warning",
        text: wC("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: gC
      } = CC;
      if (null === CC.brokenError || gC && !gC.error || cC.push({
          tone: "warning",
          text: wC("shaderPackListing:ownerBroken"),
          detail: CC.brokenError
        }), null !== gC && void 0 !== gC && gC.error) cC.push({
        tone: "warning",
        text: wC(FC ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, IC.n)(gC.error) ? null : gC.error
      });
      else if (gC) {
        const CC = null === gC.renderNotBefore ? 0 : gC.renderNotBefore - zC,
          IC = String(Math.ceil(CC / 6e4)),
          yC = wC(FC ? CC > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : CC > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: IC
          });
        cC.push({
          tone: "info",
          text: yC,
          detail: null
        })
      }
      return CC.listed || cC.push({
        tone: "info",
        text: wC("shaderPackListing:ownerUnlisted"),
        detail: null
      }), cC
    }

    function uC(CC) {
      return Math.max(1, Math.round(CC / 1024))
    }

    function qC(CC, FC, zC) {
      return CC instanceof wC.b && CC.errorMessageForUser ? CC.errorMessageForUser : FC(zC)
    }
  },
  11299: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    var IC = zC(81),
      wC = zC(53);

    function cC(CC, FC) {
      var zC;
      const [cC, gC] = (0, IC.useState)(null !== (zC = wC.k.getItem(CC)) && void 0 !== zC ? zC : FC);
      return [cC, FC => {
        wC.k.setItem(CC, FC), gC(FC)
      }]
    }
  },
  11280: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => aC,
      B: () => cC,
      C: () => yC,
      F: () => gC,
      I: () => IC,
      M: () => nC,
      O: () => vC,
      Q: () => PC,
      S: () => pC,
      T: () => GC,
      d: () => iC,
      g: () => JC,
      h: () => tC,
      j: () => MC,
      n: () => SC,
      p: () => NC,
      s: () => HC,
      w: () => kC,
      y: () => wC
    });
    const IC = ["forest", "desert", "water", "night", "cave"];
    const wC = {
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
      cC = ["popular", "updated", "newest"],
      gC = 3,
      yC = 32,
      kC = 300;

    function GC(CC, FC) {
      return CC.slice(0, FC).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vC = 64,
      pC = 512,
      nC = 18e5;

    function MC(CC) {
      const FC = CC,
        zC = null === FC || void 0 === FC ? void 0 : FC.files;
      return "number" === typeof(null === FC || void 0 === FC ? void 0 : FC.apiVersion) && "string" === typeof FC.name && (null === FC.author || "string" === typeof FC.author) && (void 0 === FC.keepCircleShadows || "boolean" === typeof FC.keepCircleShadows) && "object" === typeof zC && null !== zC && Object.values(zC).every((CC => "string" === typeof CC))
    }

    function NC(CC, FC) {
      return {
        apiVersion: FC.apiVersion,
        name: CC.name,
        author: CC.ownerName,
        description: CC.description || null,
        keepCircleShadows: !0 === FC.keepCircleShadows
      }
    }
    const iC = "Bloxdhub",
      tC = "https://bloxdhub.com/shaders";

    function JC(CC) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(CC)}`
    }
    const fC = "Screenshot generation failed.",
      UC = "Its screenshots couldn't be generated:";

    function SC(CC) {
      var FC;
      return CC === fC || null !== (FC = null === CC || void 0 === CC ? void 0 : CC.startsWith(UC)) && void 0 !== FC && FC
    }

    function PC(CC, FC) {
      return `shaderPacks/${CC}/${FC}.json`
    }

    function WC(CC, FC, zC, IC) {
      return `shaderPacks/${CC}/${FC}/${zC}-${IC}.webp`
    }

    function VC(CC, FC, zC) {
      return `shaderPacks/baseline/${CC}/${FC}-${zC}.webp`
    }

    function aC(CC, FC, zC, IC) {
      return null === FC.renderId ? HC(CC, FC.baselineVersion, zC, IC) : `${CC}/${WC(FC.packId,FC.renderId,zC,IC)}`
    }

    function HC(CC, FC, zC, IC) {
      return `${CC}/${VC(FC,zC,IC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
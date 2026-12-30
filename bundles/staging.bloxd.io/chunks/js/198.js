export const id = 198;
export const ids = [198];
export const modules = {
  11015: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        item: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)();
      return null === Hm.renderId || Hm.previewsOutdated ? (0, Dm.jsx)("div", {
        className: xm()("ShaderPackPreviewsNotice", Um),
        children: (0, Dm.jsx)("span", {
          children: dm(null === Hm.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11030: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(11013),
      Dm = Um(1471),
      Bm = Um(11010),
      Pm = Um(1361);

    function Lm(mm) {
      let {
        selected: Hm,
        onSelect: Um,
        imageUrl: dm
      } = mm;
      const {
        t: Lm
      } = (0, Dm.I)();
      return (0, Pm.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Am.K.map((mm => {
          const Am = dm(mm);
          return (0, Pm.jsxs)("button", {
            type: "button",
            "aria-pressed": mm === Hm,
            className: xm()("ShaderPackViewOption", {
              Selected: mm === Hm
            }),
            onClick: () => {
              Um(mm)
            },
            children: [null !== Am && (0, Pm.jsx)("img", {
              src: Am,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Pm.jsx)("span", {
              className: "SmallTextBold",
              children: Lm(Bm.Z[mm])
            })]
          }, mm)
        }))
      })
    }
  },
  11017: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      e: () => Fm,
      g: () => bm
    });
    var dm = Um(50),
      xm = Um(11013),
      Am = Um(1988),
      Dm = Um(11022),
      Bm = Um(1376);
    const Pm = "shaderPackListingView",
      Lm = "shaderPackListingFilterOpen";

    function Fm() {
      var mm;
      const [Hm, Um] = (0, Dm.d)(Pm, xm.K[0]);
      return [null !== (mm = xm.K.find((mm => mm === Hm))) && void 0 !== mm ? mm : xm.K[0], Um]
    }

    function hm() {
      return (0, Dm.d)(Lm, !1)
    }

    function bm() {
      const {
        userContext: mm,
        isUserContextUpdating: Hm
      } = (0, Bm.e)(), [Um, xm] = (0, dm.useState)(null), Dm = (0, dm.useRef)(new Set);

      function Pm(mm, Hm) {
        xm((Um => {
          const dm = new Set(Um);
          return Hm ? dm.add(mm) : dm.delete(mm), dm
        }))
      }
      return (0, dm.useEffect)((() => {
        if (Hm) return;
        let Um = !1;
        return Am.d.getFavouriteShaderPacks(mm).then((mm => {
          Um || xm(new Set(mm))
        })).catch((mm => {
          console.error("Failed to get favourite shader packs", mm), Um || xm(new Set)
        })), () => {
          Um = !0
        }
      }), [mm, Hm]), {
        isFavourite: mm => null === Um ? null : Um.has(mm),
        toggle: function(Hm) {
          if (null === Um || Dm.current.has(Hm)) return;
          Dm.current.add(Hm);
          const dm = !Um.has(Hm);
          Pm(Hm, dm), (dm ? Am.d.favouriteShaderPack(mm, Hm) : Am.d.unfavouriteShaderPack(mm, Hm)).catch((mm => {
            console.error("Failed to change a favourite shader pack", mm), Pm(Hm, !dm)
          })).finally((() => {
            Dm.current.delete(Hm)
          }))
        }
      }
    }
  },
  11010: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Xm,
      E: () => bm,
      H: () => Jm,
      J: () => om,
      L: () => zm,
      P: () => Lm,
      R: () => Bm,
      V: () => Cm,
      Z: () => nm,
      ab: () => lm,
      b: () => Pm,
      c: () => Rm,
      cb: () => cm,
      d: () => Km,
      g: () => am,
      k: () => tm,
      n: () => Fm,
      q: () => jm,
      t: () => um,
      x: () => hm,
      y: () => km,
      z: () => qm
    });
    var dm = Um(11013),
      xm = Um(454),
      Am = Um(7684),
      Dm = Um(7951);
    const Bm = `${Dm.f}/publish`,
      Pm = "/docs/shaders";

    function Lm(mm) {
      return `${Dm.f}/${encodeURIComponent(mm)}`
    }

    function Fm(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const hm = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      bm = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function am(mm, Hm) {
      return mm.withFeatures.includes(Hm) ? "with" : mm.withoutFeatures.includes(Hm) ? "without" : null
    }

    function km(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Rm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function lm(mm, Hm) {
      const Um = am(mm, Hm),
        dm = mm => mm.filter((mm => mm !== Hm));
      return {
        withFeatures: null === Um ? [...mm.withFeatures, Hm] : dm(mm.withFeatures),
        withoutFeatures: "with" === Um ? [...mm.withoutFeatures, Hm] : dm(mm.withoutFeatures)
      }
    }
    const Im = "section",
      Nm = "sort",
      sm = "filters",
      pm = "q",
      Mm = "banned",
      Km = "popular",
      Qm = "strict";

    function qm(mm) {
      var Hm, Um, xm;
      const Dm = mm.get(Im),
        Bm = (null !== (Hm = mm.get(sm)) && void 0 !== Hm ? Hm : Qm).split(","),
        Pm = mm.get(Mm);
      return {
        section: "favourites" === Dm || "mine" === Dm ? Dm : "explore",
        sort: null !== (Um = dm.E.find((Hm => Hm === mm.get(Nm)))) && void 0 !== Um ? Um : Km,
        withFeatures: hm.filter((mm => Bm.includes(mm) && !Bm.includes(`-${mm}`))),
        withoutFeatures: hm.filter((mm => Bm.includes(`-${mm}`))),
        searchQuery: (null === (xm = mm.get(pm)) || void 0 === xm ? void 0 : xm.slice(0, dm.M)) || null,
        pageNumber: (0, Am.f)(mm.get(Am.e)),
        banned: "only" === Pm ? "with" : "include" === Pm ? null : "without"
      }
    }

    function cm(mm, Hm) {
      var Um;
      const dm = Zm(Hm);
      (0, Am.j)(mm, Im, "explore" === Hm.section ? null : Hm.section), (0, Am.j)(mm, Nm, Hm.sort === Km ? null : Hm.sort), (0, Am.j)(mm, sm, dm === Qm ? null : dm), (0, Am.j)(mm, pm, Hm.searchQuery), (0, Am.j)(mm, Mm, null !== (Um = Rm(Hm.banned)) && void 0 !== Um ? Um : null), (0, Am.l)(mm, Hm.pageNumber)
    }

    function Xm(mm) {
      const Hm = new URLSearchParams;
      return cm(Hm, {
        section: "explore",
        sort: Km,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Dm.f}?${Hm.toString()}`
    }

    function tm(mm) {
      return Zm(mm) === Qm
    }

    function jm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || Zm(mm) !== Qm
    }

    function Zm(mm) {
      return hm.flatMap((Hm => {
        const Um = am(mm, Hm);
        return "with" === Um ? [Hm] : "without" === Um ? [`-${Hm}`] : []
      })).join(",")
    }
    const Cm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      nm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function om(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function zm(mm, Hm, Um, xm) {
      const Am = [];
      mm.isBanned && Am.push({
        tone: "warning",
        text: xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Dm
      } = mm;
      if (null === mm.brokenError || Dm && !Dm.error || Am.push({
          tone: "warning",
          text: xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== Dm && void 0 !== Dm && Dm.error) Am.push({
        tone: "warning",
        text: xm(Hm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dm.o)(Dm.error) ? null : Dm.error
      });
      else if (Dm) {
        const mm = null === Dm.renderNotBefore ? 0 : Dm.renderNotBefore - Um,
          dm = String(Math.ceil(mm / 6e4)),
          Bm = xm(Hm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dm
          });
        Am.push({
          tone: "info",
          text: Bm,
          detail: null
        })
      }
      return mm.listed || Am.push({
        tone: "info",
        text: xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Am
    }

    function Jm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function um(mm, Hm, Um) {
      return mm instanceof xm.b && mm.errorMessageForUser ? mm.errorMessageForUser : Hm(Um)
    }
  },
  11022: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am
    });
    var dm = Um(50),
      xm = Um(25);

    function Am(mm, Hm) {
      var Um;
      const [Am, Dm] = (0, dm.useState)(null !== (Um = xm.f.getItem(mm)) && void 0 !== Um ? Um : Hm);
      return [Am, Hm => {
        xm.f.setItem(mm, Hm), Dm(Hm)
      }]
    }
  },
  11013: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => xm,
      C: () => Km,
      E: () => Am,
      G: () => Bm,
      H: () => Dm,
      K: () => dm,
      L: () => bm,
      M: () => Fm,
      Q: () => Mm,
      R: () => hm,
      U: () => Lm,
      e: () => Rm,
      f: () => Im,
      i: () => lm,
      k: () => am,
      o: () => pm,
      q: () => km,
      u: () => Qm,
      x: () => Pm
    });
    const dm = ["forest", "desert", "water", "night", "cave"];
    const xm = {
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
      Am = ["popular", "updated", "newest"],
      Dm = 3,
      Bm = 32,
      Pm = 300;

    function Lm(mm, Hm) {
      return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Fm = 64,
      hm = 512,
      bm = 18e5;

    function am(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
      return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof Um && null !== Um && Object.values(Um).every((mm => "string" === typeof mm))
    }

    function km(mm, Hm) {
      return {
        apiVersion: Hm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === Hm.keepCircleShadows
      }
    }
    const Rm = "Bloxdhub",
      lm = "https://bloxdhub.com/shaders";

    function Im(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Nm = "Screenshot generation failed.",
      sm = "Its screenshots couldn't be generated:";

    function pm(mm) {
      var Hm;
      return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
    }

    function Mm(mm, Hm) {
      return `shaderPacks/${mm}/${Hm}.json`
    }

    function Km(mm, Hm, Um, dm) {
      return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
    }

    function Qm(mm, Hm, Um, dm) {
      return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
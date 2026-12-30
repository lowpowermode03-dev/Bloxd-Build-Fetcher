export const id = 199;
export const ids = [199];
export const modules = {
  11013: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(1375);

    function gm(mm) {
      let {
        item: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)();
      return null === xm.renderId || xm.previewsOutdated ? (0, nm.jsx)("div", {
        className: Xm()("ShaderPackPreviewsNotice", Qm),
        children: (0, nm.jsx)("span", {
          children: am(null === xm.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11025: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(11011),
      nm = Qm(1469),
      gm = Qm(11007),
      Ym = Qm(1375);

    function cm(mm) {
      let {
        selected: xm,
        onSelect: Qm,
        imageUrl: am
      } = mm;
      const {
        t: cm
      } = (0, nm.A)();
      return (0, Ym.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Om.K.map((mm => {
          const Om = am(mm);
          return (0, Ym.jsxs)("button", {
            type: "button",
            "aria-pressed": mm === xm,
            className: Xm()("ShaderPackViewOption", {
              Selected: mm === xm
            }),
            onClick: () => {
              Qm(mm)
            },
            children: [null !== Om && (0, Ym.jsx)("img", {
              src: Om,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Ym.jsx)("span", {
              className: "SmallTextBold",
              children: cm(gm.X[mm])
            })]
          }, mm)
        }))
      })
    }
  },
  11018: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      d: () => Km,
      g: () => em
    });
    var am = Qm(54),
      Xm = Qm(11011),
      Om = Qm(1994),
      nm = Qm(11022),
      gm = Qm(1394);
    const Ym = "shaderPackListingView",
      cm = "shaderPackListingFilterOpen";

    function Km() {
      var mm;
      const [xm, Qm] = (0, nm.b)(Ym, Xm.K[0]);
      return [null !== (mm = Xm.K.find((mm => mm === xm))) && void 0 !== mm ? mm : Xm.K[0], Qm]
    }

    function ym() {
      return (0, nm.b)(cm, !1)
    }

    function em() {
      const {
        userContext: mm,
        isUserContextUpdating: xm
      } = (0, gm.d)(), [Qm, Xm] = (0, am.useState)(null), nm = (0, am.useRef)(new Set);

      function Ym(mm, xm) {
        Xm((Qm => {
          const am = new Set(Qm);
          return xm ? am.add(mm) : am.delete(mm), am
        }))
      }
      return (0, am.useEffect)((() => {
        if (xm) return;
        let Qm = !1;
        return Om.b.getFavouriteShaderPacks(mm).then((mm => {
          Qm || Xm(new Set(mm))
        })).catch((mm => {
          console.error("Failed to get favourite shader packs", mm), Qm || Xm(new Set)
        })), () => {
          Qm = !0
        }
      }), [mm, xm]), {
        isFavourite: mm => null === Qm ? null : Qm.has(mm),
        toggle: function(xm) {
          if (null === Qm || nm.current.has(xm)) return;
          nm.current.add(xm);
          const am = !Qm.has(xm);
          Ym(xm, am), (am ? Om.b.favouriteShaderPack(mm, xm) : Om.b.unfavouriteShaderPack(mm, xm)).catch((mm => {
            console.error("Failed to change a favourite shader pack", mm), Ym(xm, !am)
          })).finally((() => {
            nm.current.delete(xm)
          }))
        }
      }
    }
  },
  11007: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => om,
      C: () => Tm,
      F: () => em,
      G: () => Nm,
      K: () => hm,
      O: () => Um,
      P: () => cm,
      R: () => gm,
      T: () => Gm,
      X: () => fm,
      Y: () => Dm,
      ab: () => Sm,
      d: () => Ym,
      e: () => Vm,
      g: () => Zm,
      h: () => Fm,
      k: () => rm,
      n: () => Km,
      r: () => dm,
      t: () => wm,
      v: () => ym,
      x: () => bm
    });
    var am = Qm(11011),
      Xm = Qm(433),
      Om = Qm(7712),
      nm = Qm(7966);
    const gm = `${nm.f}/publish`,
      Ym = "/docs/shaders";

    function cm(mm) {
      return `${nm.f}/${encodeURIComponent(mm)}`
    }

    function Km(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const ym = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      em = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Fm(mm, xm) {
      return mm.withFeatures.includes(xm) ? "with" : mm.withoutFeatures.includes(xm) ? "without" : null
    }

    function bm(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Vm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function Dm(mm, xm) {
      const Qm = Fm(mm, xm),
        am = mm => mm.filter((mm => mm !== xm));
      return {
        withFeatures: null === Qm ? [...mm.withFeatures, xm] : am(mm.withFeatures),
        withoutFeatures: "with" === Qm ? [...mm.withoutFeatures, xm] : am(mm.withoutFeatures)
      }
    }
    const um = "section",
      Pm = "sort",
      tm = "filters",
      Jm = "q",
      Am = "banned",
      Zm = "popular",
      km = "strict";

    function om(mm) {
      var xm, Qm, Xm;
      const nm = mm.get(um),
        gm = (null !== (xm = mm.get(tm)) && void 0 !== xm ? xm : km).split(","),
        Ym = mm.get(Am);
      return {
        section: "favourites" === nm || "mine" === nm ? nm : "explore",
        sort: null !== (Qm = am.D.find((xm => xm === mm.get(Pm)))) && void 0 !== Qm ? Qm : Zm,
        withFeatures: ym.filter((mm => gm.includes(mm) && !gm.includes(`-${mm}`))),
        withoutFeatures: ym.filter((mm => gm.includes(`-${mm}`))),
        searchQuery: (null === (Xm = mm.get(Jm)) || void 0 === Xm ? void 0 : Xm.slice(0, am.R)) || null,
        pageNumber: (0, Om.h)(mm.get(Om.e)),
        banned: "only" === Ym ? "with" : "include" === Ym ? null : "without"
      }
    }

    function Sm(mm, xm) {
      var Qm;
      const am = sm(xm);
      (0, Om.j)(mm, um, "explore" === xm.section ? null : xm.section), (0, Om.j)(mm, Pm, xm.sort === Zm ? null : xm.sort), (0, Om.j)(mm, tm, am === km ? null : am), (0, Om.j)(mm, Jm, xm.searchQuery), (0, Om.j)(mm, Am, null !== (Qm = Vm(xm.banned)) && void 0 !== Qm ? Qm : null), (0, Om.m)(mm, xm.pageNumber)
    }

    function Tm(mm) {
      const xm = new URLSearchParams;
      return Sm(xm, {
        section: "explore",
        sort: Zm,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nm.f}?${xm.toString()}`
    }

    function rm(mm) {
      return sm(mm) === km
    }

    function dm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || sm(mm) !== km
    }

    function sm(mm) {
      return ym.flatMap((xm => {
        const Qm = Fm(mm, xm);
        return "with" === Qm ? [xm] : "without" === Qm ? [`-${xm}`] : []
      })).join(",")
    }
    const Gm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      fm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function hm(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function Um(mm, xm, Qm, Xm) {
      const Om = [];
      mm.isBanned && Om.push({
        tone: "warning",
        text: Xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nm
      } = mm;
      if (null === mm.brokenError || nm && !nm.error || Om.push({
          tone: "warning",
          text: Xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== nm && void 0 !== nm && nm.error) Om.push({
        tone: "warning",
        text: Xm(xm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, am.k)(nm.error) ? null : nm.error
      });
      else if (nm) {
        const mm = null === nm.renderNotBefore ? 0 : nm.renderNotBefore - Qm,
          am = String(Math.ceil(mm / 6e4)),
          gm = Xm(xm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: am
          });
        Om.push({
          tone: "info",
          text: gm,
          detail: null
        })
      }
      return mm.listed || Om.push({
        tone: "info",
        text: Xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Om
    }

    function Nm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function wm(mm, xm, Qm) {
      return mm instanceof Xm.d && mm.errorMessageForUser ? mm.errorMessageForUser : xm(Qm)
    }
  },
  11022: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(32);

    function Om(mm, xm) {
      var Qm;
      const [Om, nm] = (0, am.useState)(null !== (Qm = Xm.f.getItem(mm)) && void 0 !== Qm ? Qm : xm);
      return [Om, xm => {
        Xm.f.setItem(mm, xm), nm(xm)
      }]
    }
  },
  11011: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => Om,
      H: () => gm,
      J: () => nm,
      K: () => am,
      N: () => em,
      R: () => Km,
      T: () => Am,
      W: () => ym,
      Z: () => cm,
      b: () => Vm,
      f: () => um,
      g: () => Dm,
      i: () => Fm,
      k: () => Jm,
      o: () => bm,
      r: () => km,
      t: () => Ym,
      w: () => Xm,
      z: () => Zm
    });
    const am = ["forest", "desert", "water", "night", "cave"];
    const Xm = {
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
      Om = ["popular", "updated", "newest"],
      nm = 3,
      gm = 32,
      Ym = 300;

    function cm(mm, xm) {
      return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Km = 64,
      ym = 512,
      em = 18e5;

    function Fm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.files;
      return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof Qm && null !== Qm && Object.values(Qm).every((mm => "string" === typeof mm))
    }

    function bm(mm, xm) {
      return {
        apiVersion: xm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === xm.keepCircleShadows
      }
    }
    const Vm = "Bloxdhub",
      Dm = "https://bloxdhub.com/shaders";

    function um(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Pm = "Screenshot generation failed.",
      tm = "Its screenshots couldn't be generated:";

    function Jm(mm) {
      var xm;
      return mm === Pm || null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(tm)) && void 0 !== xm && xm
    }

    function Am(mm, xm) {
      return `shaderPacks/${mm}/${xm}.json`
    }

    function Zm(mm, xm, Qm, am) {
      return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
    }

    function km(mm, xm, Qm, am) {
      return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
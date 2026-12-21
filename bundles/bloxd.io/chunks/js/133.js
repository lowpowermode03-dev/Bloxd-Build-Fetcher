export const id = 133;
export const ids = [133];
export const modules = {
  10056: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      h: () => LE,
      j: () => IE,
      m: () => ME
    });
    var uE = XE(86),
      OE = XE(7934),
      pE = XE(2032),
      lE = XE(7930),
      UE = XE(10063),
      DE = XE(1441);
    const qE = "shaderPackListingView",
      CE = "shaderPackListingFilterOpen";

    function IE() {
      var EE;
      const [mE, XE] = (0, UE.b)(qE, OE.E[0]);
      return [null !== (EE = OE.E.find((EE => EE === mE))) && void 0 !== EE ? EE : OE.E[0], XE]
    }

    function cE() {
      (0, uE.useEffect)((() => () => {
        window.location.pathname.startsWith(lE.X) || (0, lE.p)()
      }), [])
    }

    function LE() {
      return (0, UE.b)(CE, !1)
    }

    function ME() {
      const {
        userContext: EE,
        isUserContextUpdating: mE
      } = (0, DE.d)(), [XE, OE] = (0, uE.useState)(null), lE = (0, uE.useRef)(new Set);

      function UE(EE, mE) {
        OE((XE => {
          const uE = new Set(XE);
          return mE ? uE.add(EE) : uE.delete(EE), uE
        }))
      }
      return (0, uE.useEffect)((() => {
        if (mE) return;
        let XE = !1;
        return pE.b.getFavouriteShaderPacks(EE).then((EE => {
          XE || OE(new Set(EE))
        })).catch((EE => {
          console.error("Failed to get favourite shader packs", EE), XE || OE(new Set)
        })), () => {
          XE = !0
        }
      }), [EE, mE]), {
        isFavourite: EE => null === XE ? null : XE.has(EE),
        toggle: function(mE) {
          if (null === XE || lE.current.has(mE)) return;
          lE.current.add(mE);
          const uE = !XE.has(mE);
          UE(mE, uE), (uE ? pE.b.favouriteShaderPack(EE, mE) : pE.b.unfavouriteShaderPack(EE, mE)).catch((EE => {
            console.error("Failed to change a favourite shader pack", EE), UE(mE, !uE)
          })).finally((() => {
            lE.current.delete(mE)
          }))
        }
      }
    }
  },
  7930: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => xE,
      B: () => FE,
      F: () => eE,
      G: () => oE,
      K: () => SE,
      M: () => IE,
      Q: () => sE,
      T: () => AE,
      V: () => NE,
      W: () => WE,
      X: () => lE,
      ab: () => qE,
      cb: () => UE,
      db: () => KE,
      e: () => DE,
      eb: () => gE,
      fb: () => TE,
      g: () => JE,
      gb: () => iE,
      j: () => zE,
      l: () => PE,
      p: () => LE,
      r: () => cE,
      s: () => RE,
      v: () => ME,
      x: () => BE
    });
    var uE = XE(7934),
      OE = XE(739),
      pE = XE(7054);
    const lE = "/shader-packs",
      UE = `${lE}/publish`,
      DE = "/docs/shaders";

    function qE(EE) {
      return `${lE}/${encodeURIComponent(EE)}`
    }
    let CE = null;

    function IE(EE) {
      CE = {
        path: EE,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function cE() {
      return CE
    }

    function LE() {
      CE = null
    }

    function ME(EE) {
      return EE.playerHasRank("developer") || EE.playerHasRank("admin")
    }
    const eE = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      AE = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function PE(EE, mE) {
      return EE.withFeatures.includes(mE) ? "with" : EE.withoutFeatures.includes(mE) ? "without" : null
    }

    function oE(EE) {
      return null === EE ? "with" : "with" === EE ? "without" : null
    }

    function JE(EE) {
      return "with" === EE ? "only" : null === EE ? "include" : void 0
    }

    function TE(EE, mE) {
      const XE = PE(EE, mE),
        uE = EE => EE.filter((EE => EE !== mE));
      return {
        withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
        withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
      }
    }
    const yE = "section",
      bE = "sort",
      HE = "filters",
      hE = "q",
      jE = "banned",
      zE = "popular",
      QE = "strict";

    function SE(EE) {
      var mE, XE, OE;
      const lE = EE.get(yE),
        UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
        DE = EE.get(jE);
      return {
        section: "favourites" === lE || "mine" === lE ? lE : "explore",
        sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
        withFeatures: eE.filter((EE => UE.includes(EE) && !UE.includes(`-${EE}`))),
        withoutFeatures: eE.filter((EE => UE.includes(`-${EE}`))),
        searchQuery: (null === (OE = EE.get(hE)) || void 0 === OE ? void 0 : OE.slice(0, uE.J)) || null,
        pageNumber: (0, pE.e)(EE.get(pE.b)),
        banned: "only" === DE ? "with" : "include" === DE ? null : "without"
      }
    }

    function iE(EE, mE) {
      var XE;
      const uE = fE(mE);
      (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), (0, pE.i)(EE, mE.pageNumber)
    }

    function sE(EE) {
      const mE = new URLSearchParams;
      return iE(mE, {
        section: "explore",
        sort: zE,
        withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${lE}?${mE.toString()}`
    }

    function RE(EE) {
      return fE(EE) === QE
    }

    function BE(EE) {
      return null !== EE.searchQuery || "with" === EE.banned || fE(EE) !== QE
    }

    function fE(EE) {
      return eE.flatMap((mE => {
        const XE = PE(EE, mE);
        return "with" === XE ? [mE] : "without" === XE ? [`-${mE}`] : []
      })).join(",")
    }
    const KE = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      gE = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function WE(EE) {
      return Math.round(100 * Math.max(0, 1 - 1 / EE))
    }

    function xE(EE, mE, XE, OE) {
      const pE = [];
      EE.isBanned && pE.push({
        tone: "warning",
        text: OE("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: lE
      } = EE;
      if (null === EE.brokenError || lE && !lE.error || pE.push({
          tone: "warning",
          text: OE("shaderPackListing:ownerBroken"),
          detail: EE.brokenError
        }), null !== lE && void 0 !== lE && lE.error) pE.push({
        tone: "warning",
        text: OE(mE ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, uE.i)(lE.error) ? null : lE.error
      });
      else if (lE) {
        const EE = null === lE.renderNotBefore ? 0 : lE.renderNotBefore - XE,
          uE = String(Math.ceil(EE / 6e4)),
          UE = OE(mE ? EE > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : EE > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: uE
          });
        pE.push({
          tone: "info",
          text: UE,
          detail: null
        })
      }
      return EE.listed || pE.push({
        tone: "info",
        text: OE("shaderPackListing:ownerUnlisted"),
        detail: null
      }), pE
    }

    function NE(EE) {
      return Math.max(1, Math.round(EE / 1024))
    }

    function FE(EE, mE, XE) {
      return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
    }
  },
  10063: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    var uE = XE(86),
      OE = XE(51);

    function pE(EE, mE) {
      var XE;
      const [pE, lE] = (0, uE.useState)(null !== (XE = OE.f.getItem(EE)) && void 0 !== XE ? XE : mE);
      return [pE, mE => {
        OE.f.setItem(EE, mE), lE(mE)
      }]
    }
  },
  7934: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => lE,
      E: () => uE,
      H: () => cE,
      J: () => CE,
      N: () => yE,
      Q: () => IE,
      R: () => qE,
      c: () => eE,
      e: () => PE,
      f: () => AE,
      h: () => LE,
      i: () => TE,
      j: () => ME,
      l: () => HE,
      n: () => DE,
      r: () => OE,
      u: () => bE,
      w: () => pE,
      z: () => UE
    });
    const uE = ["forest", "desert", "water", "night", "cave"];
    const OE = {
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
      pE = ["popular", "updated", "newest"],
      lE = 3,
      UE = 32,
      DE = 300;

    function qE(EE, mE) {
      return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CE = 64,
      IE = 512,
      cE = 18e5;

    function LE(EE) {
      const mE = EE,
        XE = null === mE || void 0 === mE ? void 0 : mE.files;
      return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof XE && null !== XE && Object.values(XE).every((EE => "string" === typeof EE))
    }

    function ME(EE, mE) {
      return {
        apiVersion: mE.apiVersion,
        name: EE.name,
        author: EE.ownerName,
        description: EE.description || null,
        keepCircleShadows: !0 === mE.keepCircleShadows
      }
    }
    const eE = "Bloxdhub",
      AE = "https://bloxdhub.com/shaders";

    function PE(EE) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
    }
    const oE = "Screenshot generation failed.",
      JE = "Its screenshots couldn't be generated:";

    function TE(EE) {
      var mE;
      return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
    }

    function yE(EE, mE) {
      return `shaderPacks/${EE}/${mE}.json`
    }

    function bE(EE, mE, XE, uE) {
      return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
    }

    function HE(EE, mE, XE, uE) {
      return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
export const id = 265;
export const ids = [265];
export const modules = {
  45367: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => dU
    });
    var EU = aU(2770);
    let cU = !1;

    function XU() {
      cU = !0
    }

    function dU() {
      cU && (cU = !1, (0, EU.c)())
    }
  },
  45114: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    let EU = null;

    function cU() {
      return EU ??= aU.e(78).then((() => aU(56658))).then((UU => {
        let {
          TEXTURE_NAMES: pU
        } = UU;
        return pU
      }), (UU => {
        throw EU = null, UU
      })), EU
    }
  },
  45237: (UU, pU, aU) => {
    function EU(UU) {
      return "string" === typeof UU ? UU : UU.key
    }
    aU.d(pU, {
      d: () => cU,
      e: () => EU
    });
    class cU {
      constructor(UU, pU) {
        this.layout = pU, this.layers = new Map;
        const aU = UU.split("\n"),
          EU = pU.imagesPerAtlas.reduce(((UU, pU) => UU + pU), 0);
        aU.length === EU && pU.blockAtlasUrls.length === pU.imagesPerAtlas.length ? aU.forEach(((UU, pU) => {
          this.layers.set(UU, pU)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aU.length} texture names for the built atlas's ${EU} layers`)
      }
      cell(UU, pU) {
        const aU = this.layers.get(UU);
        if (void 0 === aU) return null;
        const {
          blockAtlasUrls: EU,
          imagesPerAtlas: cU,
          blockAtlasWidth: XU
        } = this.layout;
        let dU = 0,
          HU = aU;
        for (; HU >= cU[dU];) HU -= cU[dU], dU++;
        return {
          key: `atlas:${aU}`,
          sheetUrl: EU[dU],
          top: HU * XU,
          size: XU,
          fileUrl: pU
        }
      }
    }
  },
  14201: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU
    });
    let EU = null,
      cU = null;

    function XU() {
      return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
        throw EU = null, UU
      })), EU
    }
  },
  45360: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => iU,
      d: () => OU,
      wasmIconQueries: () => wU
    });
    var EU = aU(10594),
      cU = aU(10720),
      XU = aU(8705);
    const dU = "particle-",
      HU = new Set(XU.c);

    function sU(UU) {
      return HU.has(UU)
    }
    var hU = aU(45367),
      DU = aU(2770),
      vU = aU(2760),
      AU = aU(42673),
      nU = aU(7096),
      MU = aU(7092),
      KU = aU(14201);
    let VU = null,
      bU = null;

    function CU(UU) {
      return null !== bU && bU.hasBlockModelIcon(UU)
    }

    function rU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.blockModelIconModels(UU)) && void 0 !== pU ? pU : [UU]
    }

    function TU(UU, pU, aU) {
      return null !== bU && bU.hasBlockModelIcon(UU) ? bU.getBlockModelIconUrl(UU, pU, aU) : null
    }

    function fU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.drawnBlockModelIconUrl(UU)) && void 0 !== pU ? pU : null
    }
    var WU = aU(45114),
      qU = aU(45237);
    let lU = null,
      RU = !1,
      FU = null,
      PU = null,
      IU = null;

    function ZU() {
      return lU ??= aU.e(9).then((() => aU(40599))).then((UU => (RU && (RU = !1, (0, DU.c)()), {
        rotated: UU.rotatedBlockTextures,
        animated: UU.animatedBlockTextures,
        layout: UU
      })), (UU => (lU = null, RU = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", UU), null))), lU
    }
    async function xU() {
      try {
        const [UU, pU] = await Promise.all([ZU(), (0, WU.b)()]);
        null !== UU && (FU = new qU.d(pU, UU.layout))
      } catch (UU) {
        console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", UU)
      }
    }
    async function zU() {
      if (null === FU) {
        PU ??= xU();
        const UU = PU;
        IU ??= new Promise((pU => {
          const aU = setTimeout(pU, 250);
          UU.then((() => {
            clearTimeout(aU), pU()
          }))
        })), await IU
      }
      return FU
    }
    var BU = aU(42680),
      uU = aU(42700);
    const YU = "item:";
    let NU = null,
      LU = null,
      GU = null,
      SU = !1;

    function iU() {
      return SU || (SU = !0, (VU ??= Promise.all([aU.e(315), aU.e(3)]).then((() => aU(66530))).then((UU => (bU = UU, !0)), (UU => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", UU), !1))), VU).then((UU => {
        UU && (0, DU.c)()
      }))), GU ??= Promise.all([(0, MU.d)(), (0, AU.g)(), (0, uU.c)(), aU.e(294).then((() => aU(40373)))]).then((UU => {
        let [, , pU, aU] = UU;
        pU.followBundledTextures(), NU = pU, LU = aU, (0, DU.c)()
      }), (UU => {
        GU = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", UU)
      })), GU
    }

    function jU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : NU.itemSpriteUrl(UU)
    }

    function eU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : null
    }

    function QU(UU) {
      var pU;
      return null !== (pU = eU(UU)) && void 0 !== pU ? pU : NU.blockTextureUrl(UU)
    }

    function tU(UU) {
      var pU;
      return null !== (pU = (0, MU.c)(UU)) && void 0 !== pU ? pU : UU
    }

    function JU(UU) {
      const pU = (0, BU.h)();
      return null !== pU && (null !== pU.textureUrl(tU(UU)) || rU(UU).some((UU => null !== pU.modelUrl(UU))))
    }

    function yU(UU, pU) {
      var aU, EU, cU;
      return null !== (aU = null !== (EU = null !== (cU = QU(UU)) && void 0 !== cU ? cU : null === pU || void 0 === pU ? void 0 : pU.rotated[UU]) && void 0 !== EU ? EU : null === pU || void 0 === pU ? void 0 : pU.animated[UU]) && void 0 !== aU ? aU : NU.notFoundUrl()
    }

    function kU(UU) {
      return void 0 !== (0, nU.e)(UU) ? UU : /^[1-9][0-9]*$/.test(UU) ? (0, nU.h)(Number(UU)) : void 0
    }

    function oU(UU) {
      var pU;
      if (UU.startsWith(YU)) {
        var aU;
        const pU = (0, MU.c)(UU.slice(5));
        return null !== (aU = void 0 === pU ? null : jU(pU)) && void 0 !== aU ? aU : NU.notFoundUrl()
      }
      return null !== (pU = NU.particleUrl(UU)) && void 0 !== pU ? pU : NU.notFoundUrl()
    }

    function gU(UU) {
      var pU;
      return null !== (pU = jU(tU(UU))) && void 0 !== pU ? pU : NU.notFoundUrl()
    }

    function mU(UU, pU, aU) {
      let {
        half: EU,
        pane: XU
      } = aU;
      return XU ? (0, cU.db)(UU) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === pU ? pU : EU ? "SlabBlock" : "CubeBlock"
    }
    const wU = {
        async blockIcon(UU) {
          var pU;
          let {
            name: aU,
            size: EU,
            lineWidth: cU
          } = UU;
          await iU();
          const XU = null !== (pU = kU(aU)) && void 0 !== pU ? pU : aU,
            dU = TU(XU, EU, cU);
          if (null !== dU) return dU;
          const HU = (0, AU.e)(XU),
            sU = (0, nU.e)(XU),
            hU = void 0 === sU || null === LU ? void 0 : LU.itemTypeNameOf(sU);
          if (null === NU || void 0 === HU) return "";
          const DU = await zU(),
            vU = [HU.top, HU.left, HU.right].some((UU => null === QU(UU))),
            MU = vU ? await ZU() : null;
          if (vU && null === MU) return "";
          const VU = UU => {
              var pU;
              const aU = eU(UU);
              if (null !== aU) return aU;
              const EU = yU(UU, MU);
              return null !== (pU = null === DU || void 0 === DU ? void 0 : DU.cell(UU, EU)) && void 0 !== pU ? pU : EU
            },
            bU = {
              top: VU(HU.top),
              left: VU(HU.left),
              right: VU(HU.right),
              itemType: mU(XU, hU, HU)
            },
            CU = (0, BU.g)(),
            rU = 0 === CU ? XU : `${XU}#${CU}`;
          return (await (0, KU.b)()).drawBlockIconUrl(rU, EU, cU, (() => bU))
        }
      },
      OU = {
        itemIcon: function(UU) {
          var pU, aU, cU, XU;
          if (null === NU) return iU(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          if (sU(UU)) return {
            kind: "icon",
            url: null !== (aU = null !== (cU = null === (XU = (0, BU.h)()) || void 0 === XU ? void 0 : XU.textureUrl(UU)) && void 0 !== cU ? cU : NU.ingameIconUrl(UU)) && void 0 !== aU ? aU : NU.notFoundUrl()
          };
          if (UU.startsWith(dU)) return {
            kind: "icon",
            url: oU(UU.slice(9))
          };
          if (0 === (0, nU.k)()) return (0, hU.c)(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          const HU = null !== (pU = kU(UU)) && void 0 !== pU ? pU : UU,
            DU = (0, nU.e)(HU),
            MU = void 0 === DU ? void 0 : LU.itemTypeNameOf(DU);
          if (void 0 !== (0, AU.e)(HU)) return {
            kind: "drawnBlock"
          };
          const KU = gU(HU);
          if (CU(HU) && !JU(HU)) return {
            kind: "model",
            url: KU,
            drawn: fU(HU)
          };
          if ("Gun" === MU) return {
            kind: "gun",
            url: KU
          };
          if (void 0 !== DU && "GrayscaleArmour" === LU.itemTypeOf(DU) || Object.hasOwn(EU.b, HU)) {
            var VU;
            const pU = null !== (VU = (0, EU.c)(UU)) && void 0 !== VU ? VU : (0, EU.c)(HU);
            if (pU) return {
              kind: "item",
              url: KU,
              tint: pU
            }
          }
          return {
            kind: "item",
            url: KU
          }
        },
        hasIcon: function(UU) {
          return void 0 !== kU(UU) || sU(UU) || UU.startsWith(dU)
        },
        isItemName: function(UU) {
          return void 0 !== kU(UU)
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
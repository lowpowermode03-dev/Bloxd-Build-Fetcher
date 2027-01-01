export const id = 265;
export const ids = [265];
export const modules = {
  45131: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => gC
    });
    var IC = zC(2757);
    let wC = !1;

    function cC() {
      wC = !0
    }

    function gC() {
      wC && (wC = !1, (0, IC.e)())
    }
  },
  44863: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    let IC = null;

    function wC() {
      return IC ??= zC.e(78).then((() => zC(56194))).then((CC => {
        let {
          TEXTURE_NAMES: FC
        } = CC;
        return FC
      }), (CC => {
        throw IC = null, CC
      })), IC
    }
  },
  44986: (CC, FC, zC) => {
    function IC(CC) {
      return "string" === typeof CC ? CC : CC.key
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    });
    class wC {
      constructor(CC, FC) {
        this.layout = FC, this.layers = new Map;
        const zC = CC.split("\n"),
          IC = FC.imagesPerAtlas.reduce(((CC, FC) => CC + FC), 0);
        zC.length === IC && FC.blockAtlasUrls.length === FC.imagesPerAtlas.length ? zC.forEach(((CC, FC) => {
          this.layers.set(CC, FC)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${zC.length} texture names for the built atlas's ${IC} layers`)
      }
      cell(CC, FC) {
        const zC = this.layers.get(CC);
        if (void 0 === zC) return null;
        const {
          blockAtlasUrls: IC,
          imagesPerAtlas: wC,
          blockAtlasWidth: cC
        } = this.layout;
        let gC = 0,
          yC = zC;
        for (; yC >= wC[gC];) yC -= wC[gC], gC++;
        return {
          key: `atlas:${zC}`,
          sheetUrl: IC[gC],
          top: yC * cC,
          size: cC,
          fileUrl: FC
        }
      }
    }
  },
  14256: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    let IC = null,
      wC = null;

    function cC() {
      return IC ??= Promise.all([zC.e(315), zC.e(1)]).then((() => zC(45243))).then((CC => (wC = CC, CC)), (CC => {
        throw IC = null, CC
      })), IC
    }
  },
  45122: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => BC,
      g: () => oC,
      wasmIconQueries: () => AC
    });
    var IC = zC(10672),
      wC = zC(10805),
      cC = zC(8752);
    const gC = "particle-",
      yC = new Set(cC.b);

    function kC(CC) {
      return yC.has(CC)
    }
    var GC = zC(45131),
      vC = zC(2757),
      pC = zC(2744),
      nC = zC(42436),
      MC = zC(7106),
      NC = zC(7099),
      iC = zC(14256);
    let tC = null,
      JC = null;

    function fC(CC) {
      return null !== JC && JC.hasBlockModelIcon(CC)
    }

    function UC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = JC) || void 0 === zC ? void 0 : zC.blockModelIconModels(CC)) && void 0 !== FC ? FC : [CC]
    }

    function SC(CC, FC, zC) {
      return null !== JC && JC.hasBlockModelIcon(CC) ? JC.getBlockModelIconUrl(CC, FC, zC) : null
    }

    function PC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = JC) || void 0 === zC ? void 0 : zC.drawnBlockModelIconUrl(CC)) && void 0 !== FC ? FC : null
    }
    var WC = zC(44863),
      VC = zC(44986);
    let aC = null,
      HC = !1,
      RC = null,
      OC = null,
      bC = null;

    function xC() {
      return aC ??= zC.e(9).then((() => zC(40297))).then((CC => (HC && (HC = !1, (0, vC.e)()), {
        rotated: CC.rotatedBlockTextures,
        animated: CC.animatedBlockTextures,
        layout: CC
      })), (CC => (aC = null, HC = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", CC), null))), aC
    }
    async function ZC() {
      try {
        const [CC, FC] = await Promise.all([xC(), (0, WC.b)()]);
        null !== CC && (RC = new VC.b(FC, CC.layout))
      } catch (CC) {
        console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", CC)
      }
    }
    async function EC() {
      if (null === RC) {
        OC ??= ZC();
        const CC = OC;
        bC ??= new Promise((FC => {
          const zC = setTimeout(FC, 250);
          CC.then((() => {
            clearTimeout(zC), FC()
          }))
        })), await bC
      }
      return RC
    }
    var QC = zC(42445),
      DC = zC(42459);
    const uC = "item:";
    let qC = null,
      dC = null,
      hC = null,
      TC = !1;

    function BC() {
      return TC || (TC = !0, (tC ??= Promise.all([zC.e(315), zC.e(3)]).then((() => zC(65877))).then((CC => (JC = CC, !0)), (CC => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", CC), !1))), tC).then((CC => {
        CC && (0, vC.e)()
      }))), hC ??= Promise.all([(0, NC.g)(), (0, nC.c)(), (0, DC.f)(), zC.e(294).then((() => zC(40069)))]).then((CC => {
        let [, , FC, zC] = CC;
        FC.followBundledTextures(), qC = FC, dC = zC, (0, vC.e)()
      }), (CC => {
        hC = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", CC)
      })), hC
    }

    function XC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = (0, QC.f)()) || void 0 === zC ? void 0 : zC.textureUrl(CC)) && void 0 !== FC ? FC : qC.itemSpriteUrl(CC)
    }

    function mC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = (0, QC.f)()) || void 0 === zC ? void 0 : zC.textureUrl(CC)) && void 0 !== FC ? FC : null
    }

    function LC(CC) {
      var FC;
      return null !== (FC = mC(CC)) && void 0 !== FC ? FC : qC.blockTextureUrl(CC)
    }

    function lC(CC) {
      var FC;
      return null !== (FC = (0, NC.e)(CC)) && void 0 !== FC ? FC : CC
    }

    function eC(CC) {
      const FC = (0, QC.f)();
      return null !== FC && (null !== FC.textureUrl(lC(CC)) || UC(CC).some((CC => null !== FC.modelUrl(CC))))
    }

    function sC(CC, FC) {
      var zC, IC, wC;
      return null !== (zC = null !== (IC = null !== (wC = LC(CC)) && void 0 !== wC ? wC : null === FC || void 0 === FC ? void 0 : FC.rotated[CC]) && void 0 !== IC ? IC : null === FC || void 0 === FC ? void 0 : FC.animated[CC]) && void 0 !== zC ? zC : qC.notFoundUrl()
    }

    function jC(CC) {
      return void 0 !== (0, MC.e)(CC) ? CC : /^[1-9][0-9]*$/.test(CC) ? (0, MC.h)(Number(CC)) : void 0
    }

    function KC(CC) {
      var FC;
      if (CC.startsWith(uC)) {
        var zC;
        const FC = (0, NC.e)(CC.slice(5));
        return null !== (zC = void 0 === FC ? null : XC(FC)) && void 0 !== zC ? zC : qC.notFoundUrl()
      }
      return null !== (FC = qC.particleUrl(CC)) && void 0 !== FC ? FC : qC.notFoundUrl()
    }

    function YC(CC) {
      var FC;
      return null !== (FC = XC(lC(CC))) && void 0 !== FC ? FC : qC.notFoundUrl()
    }

    function rC(CC, FC, zC) {
      let {
        half: IC,
        pane: cC
      } = zC;
      return cC ? (0, wC.ab)(CC) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === FC ? FC : IC ? "SlabBlock" : "CubeBlock"
    }
    const AC = {
        async blockIcon(CC) {
          var FC;
          let {
            name: zC,
            size: IC,
            lineWidth: wC
          } = CC;
          await BC();
          const cC = null !== (FC = jC(zC)) && void 0 !== FC ? FC : zC,
            gC = SC(cC, IC, wC);
          if (null !== gC) return gC;
          const yC = (0, nC.b)(cC),
            kC = (0, MC.e)(cC),
            GC = void 0 === kC || null === dC ? void 0 : dC.itemTypeNameOf(kC);
          if (null === qC || void 0 === yC) return "";
          const vC = await EC(),
            pC = [yC.top, yC.left, yC.right].some((CC => null === LC(CC))),
            NC = pC ? await xC() : null;
          if (pC && null === NC) return "";
          const tC = CC => {
              var FC;
              const zC = mC(CC);
              if (null !== zC) return zC;
              const IC = sC(CC, NC);
              return null !== (FC = null === vC || void 0 === vC ? void 0 : vC.cell(CC, IC)) && void 0 !== FC ? FC : IC
            },
            JC = {
              top: tC(yC.top),
              left: tC(yC.left),
              right: tC(yC.right),
              itemType: rC(cC, GC, yC)
            },
            fC = (0, QC.e)(),
            UC = 0 === fC ? cC : `${cC}#${fC}`;
          return (await (0, iC.e)()).drawBlockIconUrl(UC, IC, wC, (() => JC))
        }
      },
      oC = {
        itemIcon: function(CC) {
          var FC, zC, wC, cC;
          if (null === qC) return BC(), pC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          if (kC(CC)) return {
            kind: "icon",
            url: null !== (zC = null !== (wC = null === (cC = (0, QC.f)()) || void 0 === cC ? void 0 : cC.textureUrl(CC)) && void 0 !== wC ? wC : qC.ingameIconUrl(CC)) && void 0 !== zC ? zC : qC.notFoundUrl()
          };
          if (CC.startsWith(gC)) return {
            kind: "icon",
            url: KC(CC.slice(9))
          };
          if (0 === (0, MC.i)()) return (0, GC.c)(), pC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          const yC = null !== (FC = jC(CC)) && void 0 !== FC ? FC : CC,
            vC = (0, MC.e)(yC),
            NC = void 0 === vC ? void 0 : dC.itemTypeNameOf(vC);
          if (void 0 !== (0, nC.b)(yC)) return {
            kind: "drawnBlock"
          };
          const iC = YC(yC);
          if (fC(yC) && !eC(yC)) return {
            kind: "model",
            url: iC,
            drawn: PC(yC)
          };
          if ("Gun" === NC) return {
            kind: "gun",
            url: iC
          };
          if (void 0 !== vC && "GrayscaleArmour" === dC.itemTypeOf(vC) || Object.hasOwn(IC.b, yC)) {
            var tC;
            const FC = null !== (tC = (0, IC.e)(CC)) && void 0 !== tC ? tC : (0, IC.e)(yC);
            if (FC) return {
              kind: "item",
              url: iC,
              tint: FC
            }
          }
          return {
            kind: "item",
            url: iC
          }
        },
        hasIcon: function(CC) {
          return void 0 !== jC(CC) || kC(CC) || CC.startsWith(gC)
        },
        isItemName: function(CC) {
          return void 0 !== jC(CC)
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
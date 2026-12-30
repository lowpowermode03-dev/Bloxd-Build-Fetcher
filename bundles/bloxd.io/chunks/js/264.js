export const id = 264;
export const ids = [264];
export const modules = {
  45206: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      e: () => TD
    });
    var cD = aD(2779);
    let mD = !1;

    function kD() {
      mD = !0
    }

    function TD() {
      mD && (mD = !1, (0, cD.e)())
    }
  },
  44959: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    let cD = null;

    function mD() {
      return cD ??= aD.e(78).then((() => aD(56386))).then((DD => {
        let {
          TEXTURE_NAMES: ED
        } = DD;
        return ED
      }), (DD => {
        throw cD = null, DD
      })), cD
    }
  },
  45089: (DD, ED, aD) => {
    function cD(DD) {
      return "string" === typeof DD ? DD : DD.key
    }
    aD.d(ED, {
      b: () => mD,
      c: () => cD
    });
    class mD {
      constructor(DD, ED) {
        this.layout = ED, this.layers = new Map;
        const aD = DD.split("\n"),
          cD = ED.imagesPerAtlas.reduce(((DD, ED) => DD + ED), 0);
        aD.length === cD && ED.blockAtlasUrls.length === ED.imagesPerAtlas.length ? aD.forEach(((DD, ED) => {
          this.layers.set(DD, ED)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aD.length} texture names for the built atlas's ${cD} layers`)
      }
      cell(DD, ED) {
        const aD = this.layers.get(DD);
        if (void 0 === aD) return null;
        const {
          blockAtlasUrls: cD,
          imagesPerAtlas: mD,
          blockAtlasWidth: kD
        } = this.layout;
        let TD = 0,
          vD = aD;
        for (; vD >= mD[TD];) vD -= mD[TD], TD++;
        return {
          key: `atlas:${aD}`,
          sheetUrl: cD[TD],
          top: vD * kD,
          size: kD,
          fileUrl: ED
        }
      }
    }
  },
  14060: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    let cD = null,
      mD = null;

    function kD() {
      return cD ??= Promise.all([aD.e(314), aD.e(1)]).then((() => aD(45319))).then((DD => (mD = DD, DD)), (DD => {
        throw cD = null, DD
      })), cD
    }
  },
  45201: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => RD,
      d: () => YD,
      wasmIconQueries: () => hD
    });
    var cD = aD(10494),
      mD = aD(10610),
      kD = aD(8619);
    const TD = "particle-",
      vD = new Set(kD.e);

    function nD(DD) {
      return vD.has(DD)
    }
    var sD = aD(45206),
      ID = aD(2779),
      uD = aD(2772),
      yD = aD(42470),
      SD = aD(6974),
      CD = aD(6970),
      FD = aD(14060);
    let jD = null,
      VD = null;

    function eD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = VD) || void 0 === aD ? void 0 : aD.drawnBlockModelIconUrl(DD)) && void 0 !== ED ? ED : null
    }
    var bD = aD(44959),
      WD = aD(45089);
    let wD = null,
      MD = !1,
      AD = null,
      PD = null,
      ND = null;

    function GD() {
      return wD ??= aD.e(9).then((() => aD(40331))).then((DD => (MD && (MD = !1, (0, ID.e)()), {
        rotated: DD.rotatedBlockTextures,
        animated: DD.animatedBlockTextures,
        layout: DD
      })), (DD => (wD = null, MD = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", DD), null))), wD
    }
    async function tD() {
      if (null === AD) {
        PD ??= async function() {
          try {
            const [DD, ED] = await Promise.all([GD(), (0, bD.e)()]);
            null !== DD && (AD = new WD.b(ED, DD.layout))
          } catch (DD) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", DD)
          }
        }();
        const DD = PD;
        ND ??= new Promise((ED => {
          const aD = setTimeout(ED, 250);
          DD.then((() => {
            clearTimeout(aD), ED()
          }))
        })), await ND
      }
      return AD
    }
    var KD = aD(42472),
      HD = aD(42490);
    const QD = "item:";
    let rD = null,
      qD = null,
      BD = null,
      JD = !1;

    function RD() {
      return JD || (JD = !0, (jD ??= Promise.all([aD.e(314), aD.e(3)]).then((() => aD(66172))).then((DD => (VD = DD, !0)), (DD => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", DD), !1))), jD).then((DD => {
        DD && (0, ID.e)()
      }))), BD ??= Promise.all([(0, CD.f)(), (0, yD.f)(), (0, HD.f)(), aD.e(293).then((() => aD(40103)))]).then((DD => {
        let [, , ED, aD] = DD;
        ED.followBundledTextures(), rD = ED, qD = aD, (0, ID.e)()
      }), (DD => {
        BD = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", DD)
      })), BD
    }

    function XD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = (0, KD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : rD.itemSpriteUrl(DD)
    }

    function oD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = (0, KD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : null
    }

    function LD(DD) {
      var ED;
      return null !== (ED = oD(DD)) && void 0 !== ED ? ED : rD.blockTextureUrl(DD)
    }

    function xD(DD) {
      var ED;
      return null !== (ED = (0, CD.b)(DD)) && void 0 !== ED ? ED : DD
    }

    function iD(DD) {
      const ED = (0, KD.h)();
      return null !== ED && (null !== ED.textureUrl(xD(DD)) || function(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = VD) || void 0 === aD ? void 0 : aD.blockModelIconModels(DD)) && void 0 !== ED ? ED : [DD]
      }(DD).some((DD => null !== ED.modelUrl(DD))))
    }

    function zD(DD) {
      return void 0 !== (0, SD.d)(DD) ? DD : /^[1-9][0-9]*$/.test(DD) ? (0, SD.e)(Number(DD)) : void 0
    }

    function fD(DD) {
      var ED;
      if (DD.startsWith(QD)) {
        var aD;
        const ED = (0, CD.b)(DD.slice(5));
        return null !== (aD = void 0 === ED ? null : XD(ED)) && void 0 !== aD ? aD : rD.notFoundUrl()
      }
      return null !== (ED = rD.particleUrl(DD)) && void 0 !== ED ? ED : rD.notFoundUrl()
    }

    function lD(DD, ED, aD) {
      let {
        half: cD,
        pane: kD
      } = aD;
      return kD ? (0, mD.db)(DD) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === ED ? ED : cD ? "SlabBlock" : "CubeBlock"
    }
    const hD = {
        async blockIcon(DD) {
          var ED;
          let {
            name: aD,
            size: cD,
            lineWidth: mD
          } = DD;
          await RD();
          const kD = null !== (ED = zD(aD)) && void 0 !== ED ? ED : aD,
            TD = function(DD, ED, aD) {
              return null !== VD && VD.hasBlockModelIcon(DD) ? VD.getBlockModelIconUrl(DD, ED, aD) : null
            }(kD, cD, mD);
          if (null !== TD) return TD;
          const vD = (0, yD.b)(kD),
            nD = (0, SD.d)(kD),
            sD = void 0 === nD || null === qD ? void 0 : qD.itemTypeNameOf(nD);
          if (null === rD || void 0 === vD) return "";
          const ID = await tD(),
            uD = [vD.top, vD.left, vD.right].some((DD => null === LD(DD))),
            CD = uD ? await GD() : null;
          if (uD && null === CD) return "";
          const jD = DD => {
              var ED;
              const aD = oD(DD);
              if (null !== aD) return aD;
              const cD = function(DD, ED) {
                var aD, cD, mD;
                return null !== (aD = null !== (cD = null !== (mD = LD(DD)) && void 0 !== mD ? mD : null === ED || void 0 === ED ? void 0 : ED.rotated[DD]) && void 0 !== cD ? cD : null === ED || void 0 === ED ? void 0 : ED.animated[DD]) && void 0 !== aD ? aD : rD.notFoundUrl()
              }(DD, CD);
              return null !== (ED = null === ID || void 0 === ID ? void 0 : ID.cell(DD, cD)) && void 0 !== ED ? ED : cD
            },
            eD = {
              top: jD(vD.top),
              left: jD(vD.left),
              right: jD(vD.right),
              itemType: lD(kD, sD, vD)
            },
            bD = (0, KD.d)(),
            WD = 0 === bD ? kD : `${kD}#${bD}`;
          return (await (0, FD.e)()).drawBlockIconUrl(WD, cD, mD, (() => eD))
        }
      },
      YD = {
        itemIcon: function(DD) {
          var ED, aD, mD, kD;
          if (null === rD) return RD(), uD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          if (nD(DD)) return {
            kind: "icon",
            url: null !== (aD = null !== (mD = null === (kD = (0, KD.h)()) || void 0 === kD ? void 0 : kD.textureUrl(DD)) && void 0 !== mD ? mD : rD.ingameIconUrl(DD)) && void 0 !== aD ? aD : rD.notFoundUrl()
          };
          if (DD.startsWith(TD)) return {
            kind: "icon",
            url: fD(DD.slice(9))
          };
          if (0 === (0, SD.i)()) return (0, sD.c)(), uD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          const vD = null !== (ED = zD(DD)) && void 0 !== ED ? ED : DD,
            ID = (0, SD.d)(vD),
            CD = void 0 === ID ? void 0 : qD.itemTypeNameOf(ID);
          if (void 0 !== (0, yD.b)(vD)) return {
            kind: "drawnBlock"
          };
          const FD = function(DD) {
            var ED;
            return null !== (ED = XD(xD(DD))) && void 0 !== ED ? ED : rD.notFoundUrl()
          }(vD);
          if (function(DD) {
              return null !== VD && VD.hasBlockModelIcon(DD)
            }(vD) && !iD(vD)) return {
            kind: "model",
            url: FD,
            drawn: eD(vD)
          };
          if ("Gun" === CD) return {
            kind: "gun",
            url: FD
          };
          if (void 0 !== ID && "GrayscaleArmour" === qD.itemTypeOf(ID) || Object.hasOwn(cD.d, vD)) {
            var jD;
            const ED = null !== (jD = (0, cD.f)(DD)) && void 0 !== jD ? jD : (0, cD.f)(vD);
            if (ED) return {
              kind: "item",
              url: FD,
              tint: ED
            }
          }
          return {
            kind: "item",
            url: FD
          }
        },
        hasIcon: function(DD) {
          return void 0 !== zD(DD) || nD(DD) || DD.startsWith(TD)
        },
        isItemName: function(DD) {
          return void 0 !== zD(DD)
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
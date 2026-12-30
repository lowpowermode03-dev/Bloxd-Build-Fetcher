export const id = 63;
export const ids = [63, 301];
export const modules = {
  40066: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      packDisplayName: () => tK,
      packModelMessage: () => RK,
      packModelSummary: () => PK,
      refusedPackModels: () => cK
    });
    var pK = iK(6822),
      aK = iK(6828);
    const AK = "DRACO",
      XK = 0,
      VK = 1,
      rK = 0,
      QK = 1,
      WK = 32768;

    function UK(KK) {
      const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
      let iK = 0;
      const pK = () => {
          if (iK >= KK.byteLength) throw new RangeError("past the stream");
          return KK[iK++]
        },
        aK = () => {
          if (iK + 4 > KK.byteLength) throw new RangeError("past the stream");
          const pK = wK.getUint32(iK, !0);
          return iK += 4, pK
        },
        UK = () => {
          let KK = 0;
          for (let wK = 0; wK < 35; wK += 7) {
            const iK = pK();
            if (KK += (127 & iK) * 2 ** wK, 0 === (128 & iK)) return KK
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let KK = 0; KK < AK.length; KK++)
          if (pK() !== AK.charCodeAt(KK)) return null;
        const wK = pK(),
          vK = pK(),
          sK = pK(),
          jK = pK(),
          tK = pK() | pK() << 8;
        if (2 !== wK) return null;
        0 !== (tK & WK) && function(KK, wK, iK) {
          const pK = () => {
              wK(iK())
            },
            aK = () => {
              let iK = 1,
                aK = !0;
              for (; iK > 0;) {
                iK--, aK || pK(), aK = !1;
                const AK = KK();
                for (let iK = 0; iK < AK; iK++) pK(), wK(KK());
                iK += KK()
              }
            },
            AK = KK();
          for (let XK = 0; XK < AK; XK++) KK(), aK();
          aK()
        }(UK, (wK => {
          if (iK + wK > KK.byteLength) throw new RangeError("past the stream");
          iK += wK
        }), pK);
        const RK = vK < 2 ? aK : UK;
        if (sK === XK) return {
          faces: 0,
          vertices: aK(),
          minor: vK
        };
        if (sK !== VK) return null;
        if (jK === rK) {
          return {
            faces: RK(),
            vertices: RK(),
            minor: vK
          }
        }
        if (jK !== QK) return null;
        pK(), vK < 2 && UK();
        const cK = UK();
        return {
          faces: UK(),
          vertices: cK,
          minor: vK
        }
      } catch {
        return null
      }
    }

    function vK(KK, wK, iK) {
      var pK, aK;
      if (null === (pK = null === (aK = KK.extensionsUsed) || void 0 === aK ? void 0 : aK.includes("KHR_draco_mesh_compression")) || void 0 === pK || !pK) return null;
      for (const tK of null !== (AK = KK.meshes) && void 0 !== AK ? AK : []) {
        var AK;
        for (const pK of tK.primitives) {
          var XK, VK, rK, QK, WK, vK;
          const aK = null === (XK = pK.extensions) || void 0 === XK ? void 0 : XK.KHR_draco_mesh_compression;
          if ("object" !== typeof aK || null === aK) continue;
          const AK = null === (VK = KK.bufferViews) || void 0 === VK ? void 0 : VK[aK.bufferView];
          if (null === wK || void 0 === AK) return sK;
          const tK = null !== (rK = AK.byteOffset) && void 0 !== rK ? rK : 0,
            RK = UK(wK.subarray(tK, tK + AK.byteLength));
          if (null === RK && !iK) continue;
          const cK = null !== (QK = KK.accessors) && void 0 !== QK ? QK : [],
            PK = null === (WK = cK[pK.attributes.POSITION]) || void 0 === WK ? void 0 : WK.count,
            uK = void 0 === pK.indices ? 0 : null === (vK = cK[pK.indices]) || void 0 === vK ? void 0 : vK.count;
          if (null === RK || void 0 === PK || void 0 === uK || 3 * RK.faces !== uK || RK.vertices > PK) return sK;
          if (iK && RK.minor < 2) return jK
        }
      }
      return null
    }
    const sK = "has a Draco stream whose counts don't match its accessors",
      jK = "has a Draco stream too old to decode: export it again";

    function tK(KK) {
      var wK;
      return null !== (wK = KK.name) && void 0 !== wK ? wK : KK.fromFolderName || KK.id
    }

    function RK(KK, wK, iK) {
      return `Texture pack "${KK}": model "${wK}" was not loaded because it ${iK}. The default model is used instead.`
    }

    function cK(KK, wK, iK) {
      let {
        strictDraco: AK = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const XK = {};
      for (const [VK, rK] of Object.entries(wK)) {
        let wK;
        if (rK.startsWith("data:")) try {
          const KK = new Uint8Array((0, aK.m)(rK));
          if (wK = (0, pK.e)(KK), null === wK) {
            const {
              json: iK,
              bin: pK
            } = (0, aK.s)(KK);
            wK = vK(iK, pK, AK)
          }
        } catch {
          wK = "is not a binary glTF 2.0 file"
        } else wK = "loads data from outside the file";
        wK && (XK[VK] = wK, iK && console.warn(RK(KK, VK, wK)))
      }
      return XK
    }

    function PK(KK, wK) {
      const iK = Object.keys(wK);
      if (0 === iK.length) return null;
      if (1 === iK.length) return RK(KK, iK[0], wK[iK[0]]);
      const pK = iK.map((KK => `"${KK}" ${wK[KK]}`)).join("; ");
      return `Texture pack "${KK}": ${iK.length} models were not loaded (${pK}). The default models are used instead.`
    }
  },
  67094: (KK, wK, iK) => {
    iK.d(wK, {
      packAssets: () => PK
    });
    var pK = iK(3196),
      aK = iK(3178),
      AK = iK(6817),
      XK = iK(40066),
      VK = iK(6858),
      rK = iK(6880);

    function QK(KK, wK, iK, pK) {
      const aK = `${(0,VK.c)(KK,wK)}|sheets${iK}`;
      return pK === rK.d ? aK : `${aK}|layers${pK}`
    }
    var WK = iK(6888),
      UK = iK(6806),
      vK = iK(6795),
      sK = iK(6860);
    var jK = iK(56137);
    const tK = 256;
    let RK = null,
      cK = null;

    function PK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK.d;
      if ((null === (wK = RK) || void 0 === wK ? void 0 : wK.pack) === KK.pack && RK.maxLayerWidth === iK) return RK.assets;
      const PK = (0, jK.h)(KK.pack, (0, jK.m)(KK));
      if (null === PK || !(0, aK.h)(PK)) return Promise.resolve(null);
      const YK = async function(KK, wK, iK) {
        var jK;
        const RK = null !== (jK = KK.textureOverrides) && void 0 !== jK ? jK : {},
          {
            id: PK,
            version: YK
          } = KK.metaData,
          qK = wK && PK !== pK.n.CUSTOM,
          gK = {};
        qK && (cK = gK);
        let IK, LK, HK = qK ? await async function(KK, wK, iK, pK) {
          const aK = QK(KK, wK, iK, rK.d),
            AK = QK(KK, wK, iK, pK),
            XK = await (0, VK.h)((KK => KK === aK || KK === AK));
          return null !== XK && (pK === rK.d || XK.blockAtlasWidth <= pK) ? XK : null
        }(PK, YK, tK, iK): null;
        if (null === HK) {
          const {
            blockMetadata: KK,
            getDefaultTexture: wK,
            textureNameToIndex: AK
          } = await (0, aK.k)(), XK = (0, UK.d)(KK, ((KK, iK) => ({
            url: uK(RK, wK, KK, "block" === iK ? vK.i.BLOCK : vK.i.ITEM)
          }))), rK = await
          function(KK, wK, iK, pK, aK, AK) {
            return (0, sK.e)((XK => XK.WasmTextureWorker.generateRequired(KK, wK, iK, pK, aK, AK)))
          }(KK, AK, XK, PK === pK.d, iK, tK), WK = rK.assets;
          HK = {
            ...WK,
            averageColors: {}
          }, IK = rK.averageColors(), qK && (LK = IK.then((async KK => {
            null !== KK && cK === gK && await
            function(KK, wK, iK, pK, aK) {
              return (0, VK.j)(QK(KK, wK, pK, aK), iK)
            }(PK, YK, {
              ...WK,
              averageColors: KK
            }, tK, rK.layerCap)
          })))
        }
        return function(KK, wK) {
          var iK, pK;
          let aK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((rK = KK.averageColors, 0 === Object.keys(null !== rK && void 0 !== rK ? rK : {}).length ? null : KK.averageColors)),
            VK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var rK;
          const QK = null !== (iK = wK.textureOverrides) && void 0 !== iK ? iK : {},
            UK = null !== (pK = wK.modelOverrides) && void 0 !== pK ? pK : {},
            vK = 0 === Object.keys(UK).length ? {} : (0, XK.refusedPackModels)((0, XK.packDisplayName)(wK.metaData), UK, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: sK,
              rotatedBlockTextures: jK
            } = KK,
            tK = (0, AK.d)((KK => void 0 === vK[KK] && UK[KK] || null)),
            RK = KK => {
              var wK, iK;
              return null !== (wK = null !== (iK = sK[KK]) && void 0 !== iK ? iK : jK[KK]) && void 0 !== wK ? wK : null
            };
          return {
            terrain: {
              atlasSheets: KK.blockAtlasArr,
              texture: RK
            },
            sheetPixels: [...KK.blockAtlasPixels],
            heldUntil: VK,
            sheetLayout: KK.imagesPerAtlas,
            sheetWidth: KK.blockAtlasWidth,
            armourAtlasUrl: KK.armourAtlas,
            texture: KK => {
              var wK, iK;
              return null !== (wK = null !== (iK = RK(KK)) && void 0 !== iK ? iK : (0, WK.i)(QK, KK)) && void 0 !== wK ? wK : null
            },
            model: tK,
            averageColours: aK
          }
        }(HK, KK, IK, LK)
      }(PK, null === KK.gameSource, iK), qK = {
        pack: KK.pack,
        maxLayerWidth: iK,
        assets: YK
      };
      return RK = qK, YK.catch((() => {
        RK === qK && (RK = null)
      })), YK
    }

    function uK(KK, wK, pK, aK) {
      const AK = (0, WK.e)(KK, pK);
      if (AK) return AK;
      try {
        return wK(pK, aK).url
      } catch {
        return iK(6946)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
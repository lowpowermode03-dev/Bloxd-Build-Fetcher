export const id = 61;
export const ids = [61, 297];
export const modules = {
  39537: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      packDisplayName: () => RV,
      packModelMessage: () => eV,
      packModelSummary: () => YV,
      refusedPackModels: () => gV
    });
    var kV = FV(6201),
      iV = FV(6206);
    const lV = "DRACO",
      fV = 0,
      KV = 1,
      yV = 0,
      IV = 1,
      dV = 32768;

    function XV(VV) {
      const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      let FV = 0;
      const kV = () => {
          if (FV >= VV.byteLength) throw new RangeError("past the stream");
          return VV[FV++]
        },
        iV = () => {
          if (FV + 4 > VV.byteLength) throw new RangeError("past the stream");
          const kV = GV.getUint32(FV, !0);
          return FV += 4, kV
        },
        XV = () => {
          let VV = 0;
          for (let GV = 0; GV < 35; GV += 7) {
            const FV = kV();
            if (VV += (127 & FV) * 2 ** GV, 0 === (128 & FV)) return VV
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let VV = 0; VV < lV.length; VV++)
          if (kV() !== lV.charCodeAt(VV)) return null;
        const GV = kV(),
          MV = kV(),
          LV = kV(),
          jV = kV(),
          RV = kV() | kV() << 8;
        if (2 !== GV) return null;
        0 !== (RV & dV) && function(VV, GV, FV) {
          const kV = () => {
              GV(FV())
            },
            iV = () => {
              let FV = 1,
                iV = !0;
              for (; FV > 0;) {
                FV--, iV || kV(), iV = !1;
                const lV = VV();
                for (let FV = 0; FV < lV; FV++) kV(), GV(VV());
                FV += VV()
              }
            },
            lV = VV();
          for (let fV = 0; fV < lV; fV++) VV(), iV();
          iV()
        }(XV, (GV => {
          if (FV + GV > VV.byteLength) throw new RangeError("past the stream");
          FV += GV
        }), kV);
        const eV = MV < 2 ? iV : XV;
        if (LV === fV) return {
          faces: 0,
          vertices: iV(),
          minor: MV
        };
        if (LV !== KV) return null;
        if (jV === yV) {
          return {
            faces: eV(),
            vertices: eV(),
            minor: MV
          }
        }
        if (jV !== IV) return null;
        kV(), MV < 2 && XV();
        const gV = XV();
        return {
          faces: XV(),
          vertices: gV,
          minor: MV
        }
      } catch {
        return null
      }
    }

    function MV(VV, GV, FV) {
      var kV, iV;
      if (null === (kV = null === (iV = VV.extensionsUsed) || void 0 === iV ? void 0 : iV.includes("KHR_draco_mesh_compression")) || void 0 === kV || !kV) return null;
      for (const RV of null !== (lV = VV.meshes) && void 0 !== lV ? lV : []) {
        var lV;
        for (const kV of RV.primitives) {
          var fV, KV, yV, IV, dV, MV;
          const iV = null === (fV = kV.extensions) || void 0 === fV ? void 0 : fV.KHR_draco_mesh_compression;
          if ("object" !== typeof iV || null === iV) continue;
          const lV = null === (KV = VV.bufferViews) || void 0 === KV ? void 0 : KV[iV.bufferView];
          if (null === GV || void 0 === lV) return LV;
          const RV = null !== (yV = lV.byteOffset) && void 0 !== yV ? yV : 0,
            eV = XV(GV.subarray(RV, RV + lV.byteLength));
          if (null === eV && !FV) continue;
          const gV = null !== (IV = VV.accessors) && void 0 !== IV ? IV : [],
            YV = null === (dV = gV[kV.attributes.POSITION]) || void 0 === dV ? void 0 : dV.count,
            wV = void 0 === kV.indices ? 0 : null === (MV = gV[kV.indices]) || void 0 === MV ? void 0 : MV.count;
          if (null === eV || void 0 === YV || void 0 === wV || 3 * eV.faces !== wV || eV.vertices > YV) return LV;
          if (FV && eV.minor < 2) return jV
        }
      }
      return null
    }
    const LV = "has a Draco stream whose counts don't match its accessors",
      jV = "has a Draco stream too old to decode: export it again";

    function RV(VV) {
      var GV;
      return null !== (GV = VV.name) && void 0 !== GV ? GV : VV.fromFolderName || VV.id
    }

    function eV(VV, GV, FV) {
      return `Texture pack "${VV}": model "${GV}" was not loaded because it ${FV}. The default model is used instead.`
    }

    function gV(VV, GV, FV) {
      let {
        strictDraco: lV = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fV = {};
      for (const [KV, yV] of Object.entries(GV)) {
        let GV;
        if (yV.startsWith("data:")) try {
          const VV = new Uint8Array((0, iV.t)(yV));
          if (GV = (0, kV.b)(VV), null === GV) {
            const {
              json: FV,
              bin: kV
            } = (0, iV.v)(VV);
            GV = MV(FV, kV, lV)
          }
        } catch {
          GV = "is not a binary glTF 2.0 file"
        } else GV = "loads data from outside the file";
        GV && (fV[KV] = GV, FV && console.warn(eV(VV, KV, GV)))
      }
      return fV
    }

    function YV(VV, GV) {
      const FV = Object.keys(GV);
      if (0 === FV.length) return null;
      if (1 === FV.length) return eV(VV, FV[0], GV[FV[0]]);
      const kV = FV.map((VV => `"${VV}" ${GV[VV]}`)).join("; ");
      return `Texture pack "${VV}": ${FV.length} models were not loaded (${kV}). The default models are used instead.`
    }
  },
  66233: (VV, GV, FV) => {
    FV.d(GV, {
      packAssets: () => YV
    });
    var kV = FV(3054),
      iV = FV(3036),
      lV = FV(6193),
      fV = FV(39537),
      KV = FV(6244),
      yV = FV(6276);

    function IV(VV, GV, FV, kV) {
      const iV = `${(0,KV.b)(VV,GV)}|sheets${FV}`;
      return kV === yV.b ? iV : `${iV}|layers${kV}`
    }
    var dV = FV(6284),
      XV = FV(6180),
      MV = FV(6167),
      LV = FV(6251);
    var jV = FV(55267);
    const RV = 256;
    let eV = null,
      gV = null;

    function YV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV.b;
      if ((null === (GV = eV) || void 0 === GV ? void 0 : GV.pack) === VV.pack && eV.maxLayerWidth === FV) return eV.assets;
      const YV = (0, jV.h)(VV.pack, (0, jV.o)(VV));
      if (null === YV || !(0, iV.h)(YV)) return Promise.resolve(null);
      const oV = async function(VV, GV, FV) {
        var jV;
        const eV = null !== (jV = VV.textureOverrides) && void 0 !== jV ? jV : {},
          {
            id: YV,
            version: oV
          } = VV.metaData,
          OV = GV && YV !== kV.r.CUSTOM,
          tV = {};
        OV && (gV = tV);
        let qV, AV, TV = OV ? await async function(VV, GV, FV, kV) {
          const iV = IV(VV, GV, FV, yV.b),
            lV = IV(VV, GV, FV, kV),
            fV = await (0, KV.d)((VV => VV === iV || VV === lV));
          return null !== fV && (kV === yV.b || fV.blockAtlasWidth <= kV) ? fV : null
        }(YV, oV, RV, FV): null;
        if (null === TV) {
          const {
            blockMetadata: VV,
            getDefaultTexture: GV,
            textureNameToIndex: lV
          } = await (0, iV.k)(), fV = (0, XV.b)(VV, ((VV, FV) => ({
            url: wV(eV, GV, VV, "block" === FV ? MV.f.BLOCK : MV.f.ITEM)
          }))), yV = await
          function(VV, GV, FV, kV, iV, lV) {
            return (0, LV.c)((fV => fV.WasmTextureWorker.generateRequired(VV, GV, FV, kV, iV, lV)))
          }(VV, lV, fV, YV === kV.d, FV, RV), dV = yV.assets;
          TV = {
            ...dV,
            averageColors: {}
          }, qV = yV.averageColors(), OV && (AV = qV.then((async VV => {
            null !== VV && gV === tV && await
            function(VV, GV, FV, kV, iV) {
              return (0, KV.g)(IV(VV, GV, kV, iV), FV)
            }(YV, oV, {
              ...dV,
              averageColors: VV
            }, RV, yV.layerCap)
          })))
        }
        return function(VV, GV) {
          var FV, kV;
          let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((yV = VV.averageColors, 0 === Object.keys(null !== yV && void 0 !== yV ? yV : {}).length ? null : VV.averageColors)),
            KV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var yV;
          const IV = null !== (FV = GV.textureOverrides) && void 0 !== FV ? FV : {},
            XV = null !== (kV = GV.modelOverrides) && void 0 !== kV ? kV : {},
            MV = 0 === Object.keys(XV).length ? {} : (0, fV.refusedPackModels)((0, fV.packDisplayName)(GV.metaData), XV, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: LV,
              rotatedBlockTextures: jV
            } = VV,
            RV = (0, lV.e)((VV => void 0 === MV[VV] && XV[VV] || null)),
            eV = VV => {
              var GV, FV;
              return null !== (GV = null !== (FV = LV[VV]) && void 0 !== FV ? FV : jV[VV]) && void 0 !== GV ? GV : null
            };
          return {
            terrain: {
              atlasSheets: VV.blockAtlasArr,
              texture: eV
            },
            sheetPixels: [...VV.blockAtlasPixels],
            heldUntil: KV,
            sheetLayout: VV.imagesPerAtlas,
            sheetWidth: VV.blockAtlasWidth,
            armourAtlasUrl: VV.armourAtlas,
            texture: VV => {
              var GV, FV;
              return null !== (GV = null !== (FV = eV(VV)) && void 0 !== FV ? FV : (0, dV.g)(IV, VV)) && void 0 !== GV ? GV : null
            },
            model: RV,
            averageColours: iV
          }
        }(TV, VV, qV, AV)
      }(YV, null === VV.gameSource, FV), OV = {
        pack: VV.pack,
        maxLayerWidth: FV,
        assets: oV
      };
      return eV = OV, oV.catch((() => {
        eV === OV && (eV = null)
      })), oV
    }

    function wV(VV, GV, kV, iV) {
      const lV = (0, dV.c)(VV, kV);
      if (lV) return lV;
      try {
        return GV(kV, iV).url
      } catch {
        return FV(6339)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
export const id = 61;
export const ids = [61, 298];
export const modules = {
  39548: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      packDisplayName: () => GF,
      packModelMessage: () => eF,
      packModelSummary: () => vF,
      refusedPackModels: () => bF
    });
    var EF = yF(6196),
      VF = yF(6198);
    const UF = "DRACO",
      ZF = 0,
      pF = 1,
      uF = 0,
      HF = 1,
      NF = 32768;

    function rF(FF) {
      const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let yF = 0;
      const EF = () => {
          if (yF >= FF.byteLength) throw new RangeError("past the stream");
          return FF[yF++]
        },
        VF = () => {
          if (yF + 4 > FF.byteLength) throw new RangeError("past the stream");
          const EF = LF.getUint32(yF, !0);
          return yF += 4, EF
        },
        rF = () => {
          let FF = 0;
          for (let LF = 0; LF < 35; LF += 7) {
            const yF = EF();
            if (FF += (127 & yF) * 2 ** LF, 0 === (128 & yF)) return FF
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let FF = 0; FF < UF.length; FF++)
          if (EF() !== UF.charCodeAt(FF)) return null;
        const LF = EF(),
          AF = EF(),
          CF = EF(),
          JF = EF(),
          GF = EF() | EF() << 8;
        if (2 !== LF) return null;
        0 !== (GF & NF) && function(FF, LF, yF) {
          const EF = () => {
              LF(yF())
            },
            VF = () => {
              let yF = 1,
                VF = !0;
              for (; yF > 0;) {
                yF--, VF || EF(), VF = !1;
                const UF = FF();
                for (let yF = 0; yF < UF; yF++) EF(), LF(FF());
                yF += FF()
              }
            },
            UF = FF();
          for (let ZF = 0; ZF < UF; ZF++) FF(), VF();
          VF()
        }(rF, (LF => {
          if (yF + LF > FF.byteLength) throw new RangeError("past the stream");
          yF += LF
        }), EF);
        const eF = AF < 2 ? VF : rF;
        if (CF === ZF) return {
          faces: 0,
          vertices: VF(),
          minor: AF
        };
        if (CF !== pF) return null;
        if (JF === uF) {
          return {
            faces: eF(),
            vertices: eF(),
            minor: AF
          }
        }
        if (JF !== HF) return null;
        EF(), AF < 2 && rF();
        const bF = rF();
        return {
          faces: rF(),
          vertices: bF,
          minor: AF
        }
      } catch {
        return null
      }
    }

    function AF(FF, LF, yF) {
      var EF, VF;
      if (null === (EF = null === (VF = FF.extensionsUsed) || void 0 === VF ? void 0 : VF.includes("KHR_draco_mesh_compression")) || void 0 === EF || !EF) return null;
      for (const GF of null !== (UF = FF.meshes) && void 0 !== UF ? UF : []) {
        var UF;
        for (const EF of GF.primitives) {
          var ZF, pF, uF, HF, NF, AF;
          const VF = null === (ZF = EF.extensions) || void 0 === ZF ? void 0 : ZF.KHR_draco_mesh_compression;
          if ("object" !== typeof VF || null === VF) continue;
          const UF = null === (pF = FF.bufferViews) || void 0 === pF ? void 0 : pF[VF.bufferView];
          if (null === LF || void 0 === UF) return CF;
          const GF = null !== (uF = UF.byteOffset) && void 0 !== uF ? uF : 0,
            eF = rF(LF.subarray(GF, GF + UF.byteLength));
          if (null === eF && !yF) continue;
          const bF = null !== (HF = FF.accessors) && void 0 !== HF ? HF : [],
            vF = null === (NF = bF[EF.attributes.POSITION]) || void 0 === NF ? void 0 : NF.count,
            QF = void 0 === EF.indices ? 0 : null === (AF = bF[EF.indices]) || void 0 === AF ? void 0 : AF.count;
          if (null === eF || void 0 === vF || void 0 === QF || 3 * eF.faces !== QF || eF.vertices > vF) return CF;
          if (yF && eF.minor < 2) return JF
        }
      }
      return null
    }
    const CF = "has a Draco stream whose counts don't match its accessors",
      JF = "has a Draco stream too old to decode: export it again";

    function GF(FF) {
      var LF;
      return null !== (LF = FF.name) && void 0 !== LF ? LF : FF.fromFolderName || FF.id
    }

    function eF(FF, LF, yF) {
      return `Texture pack "${FF}": model "${LF}" was not loaded because it ${yF}. The default model is used instead.`
    }

    function bF(FF, LF, yF) {
      let {
        strictDraco: UF = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ZF = {};
      for (const [pF, uF] of Object.entries(LF)) {
        let LF;
        if (uF.startsWith("data:")) try {
          const FF = new Uint8Array((0, VF.o)(uF));
          if (LF = (0, EF.c)(FF), null === LF) {
            const {
              json: yF,
              bin: EF
            } = (0, VF.s)(FF);
            LF = AF(yF, EF, UF)
          }
        } catch {
          LF = "is not a binary glTF 2.0 file"
        } else LF = "loads data from outside the file";
        LF && (ZF[pF] = LF, yF && console.warn(eF(FF, pF, LF)))
      }
      return ZF
    }

    function vF(FF, LF) {
      const yF = Object.keys(LF);
      if (0 === yF.length) return null;
      if (1 === yF.length) return eF(FF, yF[0], LF[yF[0]]);
      const EF = yF.map((FF => `"${FF}" ${LF[FF]}`)).join("; ");
      return `Texture pack "${FF}": ${yF.length} models were not loaded (${EF}). The default models are used instead.`
    }
  },
  66324: (FF, LF, yF) => {
    yF.d(LF, {
      packAssets: () => vF
    });
    var EF = yF(3029),
      VF = yF(3014),
      UF = yF(6192),
      ZF = yF(39548),
      pF = yF(6227),
      uF = yF(6256);

    function HF(FF, LF, yF, EF) {
      const VF = `${(0,pF.e)(FF,LF)}|sheets${yF}`;
      return EF === uF.e ? VF : `${VF}|layers${EF}`
    }
    var NF = yF(6258),
      rF = yF(6178),
      AF = yF(6165),
      CF = yF(6236);
    var JF = yF(55405);
    const GF = 256;
    let eF = null,
      bF = null;

    function vF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.e;
      if ((null === (LF = eF) || void 0 === LF ? void 0 : LF.pack) === FF.pack && eF.maxLayerWidth === yF) return eF.assets;
      const vF = (0, JF.e)(FF.pack, (0, JF.l)(FF));
      if (null === vF || !(0, VF.h)(vF)) return Promise.resolve(null);
      const MF = async function(FF, LF, yF) {
        var JF;
        const eF = null !== (JF = FF.textureOverrides) && void 0 !== JF ? JF : {},
          {
            id: vF,
            version: MF
          } = FF.metaData,
          wF = LF && vF !== EF.n.CUSTOM,
          aF = {};
        wF && (bF = aF);
        let RF, qF, gF = wF ? await async function(FF, LF, yF, EF) {
          const VF = HF(FF, LF, yF, uF.e),
            UF = HF(FF, LF, yF, EF),
            ZF = await (0, pF.j)((FF => FF === VF || FF === UF));
          return null !== ZF && (EF === uF.e || ZF.blockAtlasWidth <= EF) ? ZF : null
        }(vF, MF, GF, yF): null;
        if (null === gF) {
          const {
            blockMetadata: FF,
            getDefaultTexture: LF,
            textureNameToIndex: UF
          } = await (0, VF.m)(), ZF = (0, rF.d)(FF, ((FF, yF) => ({
            url: QF(eF, LF, FF, "block" === yF ? AF.h.BLOCK : AF.h.ITEM)
          }))), uF = await
          function(FF, LF, yF, EF, VF, UF) {
            return (0, CF.e)((ZF => ZF.WasmTextureWorker.generateRequired(FF, LF, yF, EF, VF, UF)))
          }(FF, UF, ZF, vF === EF.e, yF, GF), NF = uF.assets;
          gF = {
            ...NF,
            averageColors: {}
          }, RF = uF.averageColors(), wF && (qF = RF.then((async FF => {
            null !== FF && bF === aF && await
            function(FF, LF, yF, EF, VF) {
              return (0, pF.q)(HF(FF, LF, EF, VF), yF)
            }(vF, MF, {
              ...NF,
              averageColors: FF
            }, GF, uF.layerCap)
          })))
        }
        return function(FF, LF) {
          var yF, EF;
          let VF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((uF = FF.averageColors, 0 === Object.keys(null !== uF && void 0 !== uF ? uF : {}).length ? null : FF.averageColors)),
            pF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var uF;
          const HF = null !== (yF = LF.textureOverrides) && void 0 !== yF ? yF : {},
            rF = null !== (EF = LF.modelOverrides) && void 0 !== EF ? EF : {},
            AF = 0 === Object.keys(rF).length ? {} : (0, ZF.refusedPackModels)((0, ZF.packDisplayName)(LF.metaData), rF, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: CF,
              rotatedBlockTextures: JF
            } = FF,
            GF = (0, UF.d)((FF => void 0 === AF[FF] && rF[FF] || null)),
            eF = FF => {
              var LF, yF;
              return null !== (LF = null !== (yF = CF[FF]) && void 0 !== yF ? yF : JF[FF]) && void 0 !== LF ? LF : null
            };
          return {
            terrain: {
              atlasSheets: FF.blockAtlasArr,
              texture: eF
            },
            sheetPixels: [...FF.blockAtlasPixels],
            heldUntil: pF,
            sheetLayout: FF.imagesPerAtlas,
            sheetWidth: FF.blockAtlasWidth,
            armourAtlasUrl: FF.armourAtlas,
            texture: FF => {
              var LF, yF;
              return null !== (LF = null !== (yF = eF(FF)) && void 0 !== yF ? yF : (0, NF.e)(HF, FF)) && void 0 !== LF ? LF : null
            },
            model: GF,
            averageColours: VF
          }
        }(gF, FF, RF, qF)
      }(vF, null === FF.gameSource, yF), wF = {
        pack: FF.pack,
        maxLayerWidth: yF,
        assets: MF
      };
      return eF = wF, MF.catch((() => {
        eF === wF && (eF = null)
      })), MF
    }

    function QF(FF, LF, EF, VF) {
      const UF = (0, NF.d)(FF, EF);
      if (UF) return UF;
      try {
        return LF(EF, VF).url
      } catch {
        return yF(6303)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
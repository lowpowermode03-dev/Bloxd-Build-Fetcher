export const id = 61;
export const ids = [61, 292];
export const modules = {
  39104: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      packDisplayName: () => eE,
      packModelMessage: () => AE,
      packModelSummary: () => oE,
      refusedPackModels: () => PE
    });
    var uE = XE(6243),
      OE = XE(6247);
    const pE = "DRACO",
      lE = 0,
      UE = 1,
      DE = 0,
      qE = 1,
      CE = 32768;

    function IE(EE) {
      const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
      let XE = 0;
      const uE = () => {
          if (XE >= EE.byteLength) throw new RangeError("past the stream");
          return EE[XE++]
        },
        OE = () => {
          if (XE + 4 > EE.byteLength) throw new RangeError("past the stream");
          const uE = mE.getUint32(XE, !0);
          return XE += 4, uE
        },
        IE = () => {
          let EE = 0;
          for (let mE = 0; mE < 35; mE += 7) {
            const XE = uE();
            if (EE += (127 & XE) * 2 ** mE, 0 === (128 & XE)) return EE
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let EE = 0; EE < pE.length; EE++)
          if (uE() !== pE.charCodeAt(EE)) return null;
        const mE = uE(),
          cE = uE(),
          LE = uE(),
          ME = uE(),
          eE = uE() | uE() << 8;
        if (2 !== mE) return null;
        0 !== (eE & CE) && function(EE, mE, XE) {
          const uE = () => {
              mE(XE())
            },
            OE = () => {
              let XE = 1,
                OE = !0;
              for (; XE > 0;) {
                XE--, OE || uE(), OE = !1;
                const pE = EE();
                for (let XE = 0; XE < pE; XE++) uE(), mE(EE());
                XE += EE()
              }
            },
            pE = EE();
          for (let lE = 0; lE < pE; lE++) EE(), OE();
          OE()
        }(IE, (mE => {
          if (XE + mE > EE.byteLength) throw new RangeError("past the stream");
          XE += mE
        }), uE);
        const AE = cE < 2 ? OE : IE;
        if (LE === lE) return {
          faces: 0,
          vertices: OE(),
          minor: cE
        };
        if (LE !== UE) return null;
        if (ME === DE) {
          return {
            faces: AE(),
            vertices: AE(),
            minor: cE
          }
        }
        if (ME !== qE) return null;
        uE(), cE < 2 && IE();
        const PE = IE();
        return {
          faces: IE(),
          vertices: PE,
          minor: cE
        }
      } catch {
        return null
      }
    }

    function cE(EE, mE, XE) {
      var uE, OE;
      if (null === (uE = null === (OE = EE.extensionsUsed) || void 0 === OE ? void 0 : OE.includes("KHR_draco_mesh_compression")) || void 0 === uE || !uE) return null;
      for (const eE of null !== (pE = EE.meshes) && void 0 !== pE ? pE : []) {
        var pE;
        for (const uE of eE.primitives) {
          var lE, UE, DE, qE, CE, cE;
          const OE = null === (lE = uE.extensions) || void 0 === lE ? void 0 : lE.KHR_draco_mesh_compression;
          if ("object" !== typeof OE || null === OE) continue;
          const pE = null === (UE = EE.bufferViews) || void 0 === UE ? void 0 : UE[OE.bufferView];
          if (null === mE || void 0 === pE) return LE;
          const eE = null !== (DE = pE.byteOffset) && void 0 !== DE ? DE : 0,
            AE = IE(mE.subarray(eE, eE + pE.byteLength));
          if (null === AE && !XE) continue;
          const PE = null !== (qE = EE.accessors) && void 0 !== qE ? qE : [],
            oE = null === (CE = PE[uE.attributes.POSITION]) || void 0 === CE ? void 0 : CE.count,
            JE = void 0 === uE.indices ? 0 : null === (cE = PE[uE.indices]) || void 0 === cE ? void 0 : cE.count;
          if (null === AE || void 0 === oE || void 0 === JE || 3 * AE.faces !== JE || AE.vertices > oE) return LE;
          if (XE && AE.minor < 2) return ME
        }
      }
      return null
    }
    const LE = "has a Draco stream whose counts don't match its accessors",
      ME = "has a Draco stream too old to decode: export it again";

    function eE(EE) {
      var mE;
      return null !== (mE = EE.name) && void 0 !== mE ? mE : EE.fromFolderName || EE.id
    }

    function AE(EE, mE, XE) {
      return `Texture pack "${EE}": model "${mE}" was not loaded because it ${XE}. The default model is used instead.`
    }

    function PE(EE, mE, XE) {
      let {
        strictDraco: pE = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const lE = {};
      for (const [UE, DE] of Object.entries(mE)) {
        let mE;
        if (DE.startsWith("data:")) try {
          const EE = new Uint8Array((0, OE.q)(DE));
          if (mE = (0, uE.c)(EE), null === mE) {
            const {
              json: XE,
              bin: uE
            } = (0, OE.s)(EE);
            mE = cE(XE, uE, pE)
          }
        } catch {
          mE = "is not a binary glTF 2.0 file"
        } else mE = "loads data from outside the file";
        mE && (lE[UE] = mE, XE && console.warn(AE(EE, UE, mE)))
      }
      return lE
    }

    function oE(EE, mE) {
      const XE = Object.keys(mE);
      if (0 === XE.length) return null;
      if (1 === XE.length) return AE(EE, XE[0], mE[XE[0]]);
      const uE = XE.map((EE => `"${EE}" ${mE[EE]}`)).join("; ");
      return `Texture pack "${EE}": ${XE.length} models were not loaded (${uE}). The default models are used instead.`
    }
  },
  65451: (EE, mE, XE) => {
    XE.d(mE, {
      packAssets: () => oE
    });
    var uE = XE(3007),
      OE = XE(2996),
      pE = XE(6236),
      lE = XE(39104),
      UE = XE(6276),
      DE = XE(6308);

    function qE(EE, mE, XE, uE) {
      const OE = `${(0,UE.d)(EE,mE)}|sheets${XE}`;
      return uE === DE.b ? OE : `${OE}|layers${uE}`
    }
    var CE = XE(6310),
      IE = XE(6214),
      cE = XE(6202),
      LE = XE(6279);
    var ME = XE(54818);
    const eE = 256;
    let AE = null,
      PE = null;

    function oE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE.b;
      if ((null === (mE = AE) || void 0 === mE ? void 0 : mE.pack) === EE.pack && AE.maxLayerWidth === XE) return AE.assets;
      const oE = (0, ME.e)(EE.pack, (0, ME.k)(EE));
      if (null === oE || !(0, OE.g)(oE)) return Promise.resolve(null);
      const TE = async function(EE, mE, XE) {
        var ME;
        const AE = null !== (ME = EE.textureOverrides) && void 0 !== ME ? ME : {},
          {
            id: oE,
            version: TE
          } = EE.metaData,
          yE = mE && oE !== uE.q.CUSTOM,
          bE = {};
        yE && (PE = bE);
        let HE, hE, jE = yE ? await async function(EE, mE, XE, uE) {
          const OE = qE(EE, mE, XE, DE.b),
            pE = qE(EE, mE, XE, uE),
            lE = await (0, UE.i)((EE => EE === OE || EE === pE));
          return null !== lE && (uE === DE.b || lE.blockAtlasWidth <= uE) ? lE : null
        }(oE, TE, eE, XE): null;
        if (null === jE) {
          const {
            blockMetadata: EE,
            getDefaultTexture: mE,
            textureNameToIndex: pE
          } = await (0, OE.i)(), lE = (0, IE.b)(EE, ((EE, XE) => ({
            url: JE(AE, mE, EE, "block" === XE ? cE.g.BLOCK : cE.g.ITEM)
          }))), DE = await
          function(EE, mE, XE, uE, OE, pE) {
            return (0, LE.e)((lE => lE.WasmTextureWorker.generateRequired(EE, mE, XE, uE, OE, pE)))
          }(EE, pE, lE, oE === uE.e, XE, eE), CE = DE.assets;
          jE = {
            ...CE,
            averageColors: {}
          }, HE = DE.averageColors(), yE && (hE = HE.then((async EE => {
            null !== EE && PE === bE && await
            function(EE, mE, XE, uE, OE) {
              return (0, UE.n)(qE(EE, mE, uE, OE), XE)
            }(oE, TE, {
              ...CE,
              averageColors: EE
            }, eE, DE.layerCap)
          })))
        }
        return function(EE, mE) {
          var XE, uE;
          let OE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((DE = EE.averageColors, 0 === Object.keys(null !== DE && void 0 !== DE ? DE : {}).length ? null : EE.averageColors)),
            UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var DE;
          const qE = null !== (XE = mE.textureOverrides) && void 0 !== XE ? XE : {},
            IE = null !== (uE = mE.modelOverrides) && void 0 !== uE ? uE : {},
            cE = 0 === Object.keys(IE).length ? {} : (0, lE.refusedPackModels)((0, lE.packDisplayName)(mE.metaData), IE, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: LE,
              rotatedBlockTextures: ME
            } = EE,
            eE = (0, pE.d)((EE => void 0 === cE[EE] && IE[EE] || null)),
            AE = EE => {
              var mE, XE;
              return null !== (mE = null !== (XE = LE[EE]) && void 0 !== XE ? XE : ME[EE]) && void 0 !== mE ? mE : null
            };
          return {
            terrain: {
              atlasSheets: EE.blockAtlasArr,
              texture: AE
            },
            sheetPixels: [...EE.blockAtlasPixels],
            heldUntil: UE,
            sheetLayout: EE.imagesPerAtlas,
            sheetWidth: EE.blockAtlasWidth,
            armourAtlasUrl: EE.armourAtlas,
            texture: EE => {
              var mE, XE;
              return null !== (mE = null !== (XE = AE(EE)) && void 0 !== XE ? XE : (0, CE.f)(qE, EE)) && void 0 !== mE ? mE : null
            },
            model: eE,
            averageColours: OE
          }
        }(jE, EE, HE, hE)
      }(oE, null === EE.gameSource, XE), yE = {
        pack: EE.pack,
        maxLayerWidth: XE,
        assets: TE
      };
      return AE = yE, TE.catch((() => {
        AE === yE && (AE = null)
      })), TE
    }

    function JE(EE, mE, uE, OE) {
      const pE = (0, CE.d)(EE, uE);
      if (pE) return pE;
      try {
        return mE(uE, OE).url
      } catch {
        return XE(6357)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
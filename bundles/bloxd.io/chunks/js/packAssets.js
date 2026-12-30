export const id = 63;
export const ids = [63, 303];
export const modules = {
  40327: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      packDisplayName: () => FD,
      packModelMessage: () => jD,
      packModelSummary: () => eD,
      refusedPackModels: () => VD
    });
    var cD = aD(6868),
      mD = aD(6877);
    const kD = "DRACO",
      TD = 0,
      vD = 1,
      nD = 0,
      sD = 1,
      ID = 32768;

    function uD(DD) {
      const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      let aD = 0;
      const cD = () => {
          if (aD >= DD.byteLength) throw new RangeError("past the stream");
          return DD[aD++]
        },
        mD = () => {
          if (aD + 4 > DD.byteLength) throw new RangeError("past the stream");
          const cD = ED.getUint32(aD, !0);
          return aD += 4, cD
        },
        uD = () => {
          let DD = 0;
          for (let ED = 0; ED < 35; ED += 7) {
            const aD = cD();
            if (DD += (127 & aD) * 2 ** ED, 0 === (128 & aD)) return DD
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let DD = 0; DD < kD.length; DD++)
          if (cD() !== kD.charCodeAt(DD)) return null;
        const ED = cD(),
          yD = cD(),
          SD = cD(),
          CD = cD(),
          FD = cD() | cD() << 8;
        if (2 !== ED) return null;
        0 !== (FD & ID) && function(DD, ED, aD) {
          const cD = () => {
              ED(aD())
            },
            mD = () => {
              let aD = 1,
                mD = !0;
              for (; aD > 0;) {
                aD--, mD || cD(), mD = !1;
                const kD = DD();
                for (let aD = 0; aD < kD; aD++) cD(), ED(DD());
                aD += DD()
              }
            },
            kD = DD();
          for (let TD = 0; TD < kD; TD++) DD(), mD();
          mD()
        }(uD, (ED => {
          if (aD + ED > DD.byteLength) throw new RangeError("past the stream");
          aD += ED
        }), cD);
        const jD = yD < 2 ? mD : uD;
        if (SD === TD) return {
          faces: 0,
          vertices: mD(),
          minor: yD
        };
        if (SD !== vD) return null;
        if (CD === nD) {
          return {
            faces: jD(),
            vertices: jD(),
            minor: yD
          }
        }
        if (CD !== sD) return null;
        cD(), yD < 2 && uD();
        const VD = uD();
        return {
          faces: uD(),
          vertices: VD,
          minor: yD
        }
      } catch {
        return null
      }
    }

    function yD(DD, ED, aD) {
      var cD, mD;
      if (null === (cD = null === (mD = DD.extensionsUsed) || void 0 === mD ? void 0 : mD.includes("KHR_draco_mesh_compression")) || void 0 === cD || !cD) return null;
      for (const FD of null !== (kD = DD.meshes) && void 0 !== kD ? kD : []) {
        var kD;
        for (const cD of FD.primitives) {
          var TD, vD, nD, sD, ID, yD;
          const mD = null === (TD = cD.extensions) || void 0 === TD ? void 0 : TD.KHR_draco_mesh_compression;
          if ("object" !== typeof mD || null === mD) continue;
          const kD = null === (vD = DD.bufferViews) || void 0 === vD ? void 0 : vD[mD.bufferView];
          if (null === ED || void 0 === kD) return SD;
          const FD = null !== (nD = kD.byteOffset) && void 0 !== nD ? nD : 0,
            jD = uD(ED.subarray(FD, FD + kD.byteLength));
          if (null === jD && !aD) continue;
          const VD = null !== (sD = DD.accessors) && void 0 !== sD ? sD : [],
            eD = null === (ID = VD[cD.attributes.POSITION]) || void 0 === ID ? void 0 : ID.count,
            bD = void 0 === cD.indices ? 0 : null === (yD = VD[cD.indices]) || void 0 === yD ? void 0 : yD.count;
          if (null === jD || void 0 === eD || void 0 === bD || 3 * jD.faces !== bD || jD.vertices > eD) return SD;
          if (aD && jD.minor < 2) return CD
        }
      }
      return null
    }
    const SD = "has a Draco stream whose counts don't match its accessors",
      CD = "has a Draco stream too old to decode: export it again";

    function FD(DD) {
      var ED;
      return null !== (ED = DD.name) && void 0 !== ED ? ED : DD.fromFolderName || DD.id
    }

    function jD(DD, ED, aD) {
      return `Texture pack "${DD}": model "${ED}" was not loaded because it ${aD}. The default model is used instead.`
    }

    function VD(DD, ED, aD) {
      let {
        strictDraco: kD = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const TD = {};
      for (const [vD, nD] of Object.entries(ED)) {
        let ED;
        if (nD.startsWith("data:")) try {
          const DD = new Uint8Array((0, mD.o)(nD));
          if (ED = (0, cD.d)(DD), null === ED) {
            const {
              json: aD,
              bin: cD
            } = (0, mD.t)(DD);
            ED = yD(aD, cD, kD)
          }
        } catch {
          ED = "is not a binary glTF 2.0 file"
        } else ED = "loads data from outside the file";
        ED && (TD[vD] = ED, aD && console.warn(jD(DD, vD, ED)))
      }
      return TD
    }

    function eD(DD, ED) {
      const aD = Object.keys(ED);
      if (0 === aD.length) return null;
      if (1 === aD.length) return jD(DD, aD[0], ED[aD[0]]);
      const cD = aD.map((DD => `"${DD}" ${ED[DD]}`)).join("; ");
      return `Texture pack "${DD}": ${aD.length} models were not loaded (${cD}). The default models are used instead.`
    }
  },
  67283: (DD, ED, aD) => {
    aD.d(ED, {
      packAssets: () => eD
    });
    var cD = aD(3196),
      mD = aD(3186),
      kD = aD(6863),
      TD = aD(40327),
      vD = aD(6905),
      nD = aD(6930);

    function sD(DD, ED, aD, cD) {
      const mD = `${(0,vD.b)(DD,ED)}|sheets${aD}`;
      return cD === nD.d ? mD : `${mD}|layers${cD}`
    }
    var ID = aD(6936),
      uD = aD(6846),
      yD = aD(6834),
      SD = aD(6909);
    var CD = aD(56346);
    const FD = 256;
    let jD = null,
      VD = null;

    function eD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD.d;
      if ((null === (ED = jD) || void 0 === ED ? void 0 : ED.pack) === DD.pack && jD.maxLayerWidth === aD) return jD.assets;
      const eD = (0, CD.d)(DD.pack, (0, CD.i)(DD));
      if (null === eD || !(0, mD.h)(eD)) return Promise.resolve(null);
      const WD = async function(DD, ED, aD) {
        var CD;
        const jD = null !== (CD = DD.textureOverrides) && void 0 !== CD ? CD : {},
          {
            id: eD,
            version: WD
          } = DD.metaData,
          wD = ED && eD !== cD.q.CUSTOM,
          MD = {};
        wD && (VD = MD);
        let AD, PD, ND = wD ? await async function(DD, ED, aD, cD) {
          const mD = sD(DD, ED, aD, nD.d),
            kD = sD(DD, ED, aD, cD),
            TD = await (0, vD.e)((DD => DD === mD || DD === kD));
          return null !== TD && (cD === nD.d || TD.blockAtlasWidth <= cD) ? TD : null
        }(eD, WD, FD, aD): null;
        if (null === ND) {
          const {
            blockMetadata: DD,
            getDefaultTexture: ED,
            textureNameToIndex: kD
          } = await (0, mD.l)(), TD = (0, uD.b)(DD, ((DD, aD) => ({
            url: bD(jD, ED, DD, "block" === aD ? yD.g.BLOCK : yD.g.ITEM)
          }))), nD = await
          function(DD, ED, aD, cD, mD, kD) {
            return (0, SD.d)((TD => TD.WasmTextureWorker.generateRequired(DD, ED, aD, cD, mD, kD)))
          }(DD, kD, TD, eD === cD.d, aD, FD), ID = nD.assets;
          ND = {
            ...ID,
            averageColors: {}
          }, AD = nD.averageColors(), wD && (PD = AD.then((async DD => {
            null !== DD && VD === MD && await
            function(DD, ED, aD, cD, mD) {
              return (0, vD.k)(sD(DD, ED, cD, mD), aD)
            }(eD, WD, {
              ...ID,
              averageColors: DD
            }, FD, nD.layerCap)
          })))
        }
        return function(DD, ED) {
          var aD, cD;
          let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((nD = DD.averageColors, 0 === Object.keys(null !== nD && void 0 !== nD ? nD : {}).length ? null : DD.averageColors)),
            vD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var nD;
          const sD = null !== (aD = ED.textureOverrides) && void 0 !== aD ? aD : {},
            uD = null !== (cD = ED.modelOverrides) && void 0 !== cD ? cD : {},
            yD = 0 === Object.keys(uD).length ? {} : (0, TD.refusedPackModels)((0, TD.packDisplayName)(ED.metaData), uD, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: SD,
              rotatedBlockTextures: CD
            } = DD,
            FD = (0, kD.d)((DD => void 0 === yD[DD] && uD[DD] || null)),
            jD = DD => {
              var ED, aD;
              return null !== (ED = null !== (aD = SD[DD]) && void 0 !== aD ? aD : CD[DD]) && void 0 !== ED ? ED : null
            };
          return {
            terrain: {
              atlasSheets: DD.blockAtlasArr,
              texture: jD
            },
            sheetPixels: [...DD.blockAtlasPixels],
            heldUntil: vD,
            sheetLayout: DD.imagesPerAtlas,
            sheetWidth: DD.blockAtlasWidth,
            armourAtlasUrl: DD.armourAtlas,
            texture: DD => {
              var ED, aD;
              return null !== (ED = null !== (aD = jD(DD)) && void 0 !== aD ? aD : (0, ID.h)(sD, DD)) && void 0 !== ED ? ED : null
            },
            model: FD,
            averageColours: mD
          }
        }(ND, DD, AD, PD)
      }(eD, null === DD.gameSource, aD), wD = {
        pack: DD.pack,
        maxLayerWidth: aD,
        assets: WD
      };
      return jD = wD, WD.catch((() => {
        jD === wD && (jD = null)
      })), WD
    }

    function bD(DD, ED, cD, mD) {
      const kD = (0, ID.d)(DD, cD);
      if (kD) return kD;
      try {
        return ED(cD, mD).url
      } catch {
        return aD(6999)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
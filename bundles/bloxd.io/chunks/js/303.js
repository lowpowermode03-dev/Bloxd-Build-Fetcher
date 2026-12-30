export const id = 303;
export const ids = [303];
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
export const id = 304;
export const ids = [304];
export const modules = {
  40288: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      packDisplayName: () => tC,
      packModelMessage: () => JC,
      packModelSummary: () => UC,
      refusedPackModels: () => fC
    });
    var IC = zC(7008),
      wC = zC(7011);
    const cC = "DRACO",
      gC = 0,
      yC = 1,
      kC = 0,
      GC = 1,
      vC = 32768;

    function pC(CC) {
      const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      let zC = 0;
      const IC = () => {
          if (zC >= CC.byteLength) throw new RangeError("past the stream");
          return CC[zC++]
        },
        wC = () => {
          if (zC + 4 > CC.byteLength) throw new RangeError("past the stream");
          const IC = FC.getUint32(zC, !0);
          return zC += 4, IC
        },
        pC = () => {
          let CC = 0;
          for (let FC = 0; FC < 35; FC += 7) {
            const zC = IC();
            if (CC += (127 & zC) * 2 ** FC, 0 === (128 & zC)) return CC
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let CC = 0; CC < cC.length; CC++)
          if (IC() !== cC.charCodeAt(CC)) return null;
        const FC = IC(),
          MC = IC(),
          NC = IC(),
          iC = IC(),
          tC = IC() | IC() << 8;
        if (2 !== FC) return null;
        0 !== (tC & vC) && nC(pC, (FC => {
          if (zC + FC > CC.byteLength) throw new RangeError("past the stream");
          zC += FC
        }), IC);
        const JC = MC < 2 ? wC : pC;
        if (NC === gC) return {
          faces: 0,
          vertices: wC(),
          minor: MC
        };
        if (NC !== yC) return null;
        if (iC === kC) {
          return {
            faces: JC(),
            vertices: JC(),
            minor: MC
          }
        }
        if (iC !== GC) return null;
        IC(), MC < 2 && pC();
        const fC = pC();
        return {
          faces: pC(),
          vertices: fC,
          minor: MC
        }
      } catch {
        return null
      }
    }

    function nC(CC, FC, zC) {
      const IC = () => {
          FC(zC())
        },
        wC = () => {
          let zC = 1,
            wC = !0;
          for (; zC > 0;) {
            zC--, wC || IC(), wC = !1;
            const cC = CC();
            for (let zC = 0; zC < cC; zC++) IC(), FC(CC());
            zC += CC()
          }
        },
        cC = CC();
      for (let gC = 0; gC < cC; gC++) CC(), wC();
      wC()
    }

    function MC(CC, FC, zC) {
      var IC, wC;
      if (null === (IC = null === (wC = CC.extensionsUsed) || void 0 === wC ? void 0 : wC.includes("KHR_draco_mesh_compression")) || void 0 === IC || !IC) return null;
      for (const MC of null !== (cC = CC.meshes) && void 0 !== cC ? cC : []) {
        var cC;
        for (const IC of MC.primitives) {
          var gC, yC, kC, GC, vC, nC;
          const wC = null === (gC = IC.extensions) || void 0 === gC ? void 0 : gC.KHR_draco_mesh_compression;
          if ("object" !== typeof wC || null === wC) continue;
          const cC = null === (yC = CC.bufferViews) || void 0 === yC ? void 0 : yC[wC.bufferView];
          if (null === FC || void 0 === cC) return NC;
          const MC = null !== (kC = cC.byteOffset) && void 0 !== kC ? kC : 0,
            tC = pC(FC.subarray(MC, MC + cC.byteLength));
          if (null === tC && !zC) continue;
          const JC = null !== (GC = CC.accessors) && void 0 !== GC ? GC : [],
            fC = null === (vC = JC[IC.attributes.POSITION]) || void 0 === vC ? void 0 : vC.count,
            UC = void 0 === IC.indices ? 0 : null === (nC = JC[IC.indices]) || void 0 === nC ? void 0 : nC.count;
          if (null === tC || void 0 === fC || void 0 === UC || 3 * tC.faces !== UC || tC.vertices > fC) return NC;
          if (zC && tC.minor < 2) return iC
        }
      }
      return null
    }
    const NC = "has a Draco stream whose counts don't match its accessors",
      iC = "has a Draco stream too old to decode: export it again";

    function tC(CC) {
      var FC;
      return null !== (FC = CC.name) && void 0 !== FC ? FC : CC.fromFolderName || CC.id
    }

    function JC(CC, FC, zC) {
      return `Texture pack "${CC}": model "${FC}" was not loaded because it ${zC}. The default model is used instead.`
    }

    function fC(CC, FC, zC) {
      let {
        strictDraco: cC = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gC = {};
      for (const [yC, kC] of Object.entries(FC)) {
        let FC;
        if (kC.startsWith("data:")) try {
          const CC = new Uint8Array((0, wC.t)(kC));
          if (FC = (0, IC.e)(CC), null === FC) {
            const {
              json: zC,
              bin: IC
            } = (0, wC.A)(CC);
            FC = MC(zC, IC, cC)
          }
        } catch {
          FC = "is not a binary glTF 2.0 file"
        } else FC = "loads data from outside the file";
        FC && (gC[yC] = FC, zC && console.warn(JC(CC, yC, FC)))
      }
      return gC
    }

    function UC(CC, FC) {
      const zC = Object.keys(FC);
      if (0 === zC.length) return null;
      if (1 === zC.length) return JC(CC, zC[0], FC[zC[0]]);
      const IC = zC.map((CC => `"${CC}" ${FC[CC]}`)).join("; ");
      return `Texture pack "${CC}": ${zC.length} models were not loaded (${IC}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
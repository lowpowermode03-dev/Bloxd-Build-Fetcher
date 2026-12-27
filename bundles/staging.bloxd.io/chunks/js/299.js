export const id = 299;
export const ids = [299];
export const modules = {
  40076: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      packDisplayName: () => uZ,
      packModelMessage: () => qZ,
      packModelSummary: () => hZ,
      refusedPackModels: () => zZ
    });
    var aZ = QZ(6615),
      sZ = QZ(6619);
    const GZ = "DRACO",
      pZ = 0,
      yZ = 1,
      rZ = 0,
      NZ = 1,
      gZ = 32768;

    function IZ(ZZ) {
      const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
      let QZ = 0;
      const aZ = () => {
          if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
          return ZZ[QZ++]
        },
        sZ = () => {
          if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
          const aZ = fZ.getUint32(QZ, !0);
          return QZ += 4, aZ
        },
        IZ = () => {
          let ZZ = 0;
          for (let fZ = 0; fZ < 35; fZ += 7) {
            const QZ = aZ();
            if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ZZ = 0; ZZ < GZ.length; ZZ++)
          if (aZ() !== GZ.charCodeAt(ZZ)) return null;
        const fZ = aZ(),
          CZ = aZ(),
          KZ = aZ(),
          vZ = aZ(),
          uZ = aZ() | aZ() << 8;
        if (2 !== fZ) return null;
        0 !== (uZ & gZ) && function(ZZ, fZ, QZ) {
          const aZ = () => {
              fZ(QZ())
            },
            sZ = () => {
              let QZ = 1,
                sZ = !0;
              for (; QZ > 0;) {
                QZ--, sZ || aZ(), sZ = !1;
                const GZ = ZZ();
                for (let QZ = 0; QZ < GZ; QZ++) aZ(), fZ(ZZ());
                QZ += ZZ()
              }
            },
            GZ = ZZ();
          for (let pZ = 0; pZ < GZ; pZ++) ZZ(), sZ();
          sZ()
        }(IZ, (fZ => {
          if (QZ + fZ > ZZ.byteLength) throw new RangeError("past the stream");
          QZ += fZ
        }), aZ);
        const qZ = CZ < 2 ? sZ : IZ;
        if (KZ === pZ) return {
          faces: 0,
          vertices: sZ(),
          minor: CZ
        };
        if (KZ !== yZ) return null;
        if (vZ === rZ) {
          return {
            faces: qZ(),
            vertices: qZ(),
            minor: CZ
          }
        }
        if (vZ !== NZ) return null;
        aZ(), CZ < 2 && IZ();
        const zZ = IZ();
        return {
          faces: IZ(),
          vertices: zZ,
          minor: CZ
        }
      } catch {
        return null
      }
    }

    function CZ(ZZ, fZ, QZ) {
      var aZ, sZ;
      if (null === (aZ = null === (sZ = ZZ.extensionsUsed) || void 0 === sZ ? void 0 : sZ.includes("KHR_draco_mesh_compression")) || void 0 === aZ || !aZ) return null;
      for (const uZ of null !== (GZ = ZZ.meshes) && void 0 !== GZ ? GZ : []) {
        var GZ;
        for (const aZ of uZ.primitives) {
          var pZ, yZ, rZ, NZ, gZ, CZ;
          const sZ = null === (pZ = aZ.extensions) || void 0 === pZ ? void 0 : pZ.KHR_draco_mesh_compression;
          if ("object" !== typeof sZ || null === sZ) continue;
          const GZ = null === (yZ = ZZ.bufferViews) || void 0 === yZ ? void 0 : yZ[sZ.bufferView];
          if (null === fZ || void 0 === GZ) return KZ;
          const uZ = null !== (rZ = GZ.byteOffset) && void 0 !== rZ ? rZ : 0,
            qZ = IZ(fZ.subarray(uZ, uZ + GZ.byteLength));
          if (null === qZ && !QZ) continue;
          const zZ = null !== (NZ = ZZ.accessors) && void 0 !== NZ ? NZ : [],
            hZ = null === (gZ = zZ[aZ.attributes.POSITION]) || void 0 === gZ ? void 0 : gZ.count,
            oZ = void 0 === aZ.indices ? 0 : null === (CZ = zZ[aZ.indices]) || void 0 === CZ ? void 0 : CZ.count;
          if (null === qZ || void 0 === hZ || void 0 === oZ || 3 * qZ.faces !== oZ || qZ.vertices > hZ) return KZ;
          if (QZ && qZ.minor < 2) return vZ
        }
      }
      return null
    }
    const KZ = "has a Draco stream whose counts don't match its accessors",
      vZ = "has a Draco stream too old to decode: export it again";

    function uZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.name) && void 0 !== fZ ? fZ : ZZ.fromFolderName || ZZ.id
    }

    function qZ(ZZ, fZ, QZ) {
      return `Texture pack "${ZZ}": model "${fZ}" was not loaded because it ${QZ}. The default model is used instead.`
    }

    function zZ(ZZ, fZ, QZ) {
      let {
        strictDraco: GZ = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pZ = {};
      for (const [yZ, rZ] of Object.entries(fZ)) {
        let fZ;
        if (rZ.startsWith("data:")) try {
          const ZZ = new Uint8Array((0, sZ.p)(rZ));
          if (fZ = (0, aZ.c)(ZZ), null === fZ) {
            const {
              json: QZ,
              bin: aZ
            } = (0, sZ.u)(ZZ);
            fZ = CZ(QZ, aZ, GZ)
          }
        } catch {
          fZ = "is not a binary glTF 2.0 file"
        } else fZ = "loads data from outside the file";
        fZ && (pZ[yZ] = fZ, QZ && console.warn(qZ(ZZ, yZ, fZ)))
      }
      return pZ
    }

    function hZ(ZZ, fZ) {
      const QZ = Object.keys(fZ);
      if (0 === QZ.length) return null;
      if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
      const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
      return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
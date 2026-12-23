export const id = 297;
export const ids = [297];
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
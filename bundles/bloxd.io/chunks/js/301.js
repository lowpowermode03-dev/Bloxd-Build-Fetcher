export const id = 301;
export const ids = [301];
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
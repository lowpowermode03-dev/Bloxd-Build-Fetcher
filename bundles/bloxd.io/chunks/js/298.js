export const id = 298;
export const ids = [298];
export const modules = {
  39384: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      packDisplayName: () => Xk,
      packModelMessage: () => Uk,
      packModelSummary: () => lk,
      refusedPackModels: () => gk
    });
    var Qk = Gk(6192),
      hk = Gk(6199);
    const ck = "DRACO",
      xk = 0,
      Hk = 1,
      Jk = 0,
      dk = 1,
      Zk = 32768;

    function jk(kk) {
      const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Gk = 0;
      const Qk = () => {
          if (Gk >= kk.byteLength) throw new RangeError("past the stream");
          return kk[Gk++]
        },
        hk = () => {
          if (Gk + 4 > kk.byteLength) throw new RangeError("past the stream");
          const Qk = mk.getUint32(Gk, !0);
          return Gk += 4, Qk
        },
        jk = () => {
          let kk = 0;
          for (let mk = 0; mk < 35; mk += 7) {
            const Gk = Qk();
            if (kk += (127 & Gk) * 2 ** mk, 0 === (128 & Gk)) return kk
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let kk = 0; kk < ck.length; kk++)
          if (Qk() !== ck.charCodeAt(kk)) return null;
        const mk = Qk(),
          Mk = Qk(),
          nk = Qk(),
          ek = Qk(),
          Xk = Qk() | Qk() << 8;
        if (2 !== mk) return null;
        0 !== (Xk & Zk) && function(kk, mk, Gk) {
          const Qk = () => {
              mk(Gk())
            },
            hk = () => {
              let Gk = 1,
                hk = !0;
              for (; Gk > 0;) {
                Gk--, hk || Qk(), hk = !1;
                const ck = kk();
                for (let Gk = 0; Gk < ck; Gk++) Qk(), mk(kk());
                Gk += kk()
              }
            },
            ck = kk();
          for (let xk = 0; xk < ck; xk++) kk(), hk();
          hk()
        }(jk, (mk => {
          if (Gk + mk > kk.byteLength) throw new RangeError("past the stream");
          Gk += mk
        }), Qk);
        const Uk = Mk < 2 ? hk : jk;
        if (nk === xk) return {
          faces: 0,
          vertices: hk(),
          minor: Mk
        };
        if (nk !== Hk) return null;
        if (ek === Jk) {
          return {
            faces: Uk(),
            vertices: Uk(),
            minor: Mk
          }
        }
        if (ek !== dk) return null;
        Qk(), Mk < 2 && jk();
        const gk = jk();
        return {
          faces: jk(),
          vertices: gk,
          minor: Mk
        }
      } catch {
        return null
      }
    }

    function Mk(kk, mk, Gk) {
      var Qk, hk;
      if (null === (Qk = null === (hk = kk.extensionsUsed) || void 0 === hk ? void 0 : hk.includes("KHR_draco_mesh_compression")) || void 0 === Qk || !Qk) return null;
      for (const Xk of null !== (ck = kk.meshes) && void 0 !== ck ? ck : []) {
        var ck;
        for (const Qk of Xk.primitives) {
          var xk, Hk, Jk, dk, Zk, Mk;
          const hk = null === (xk = Qk.extensions) || void 0 === xk ? void 0 : xk.KHR_draco_mesh_compression;
          if ("object" !== typeof hk || null === hk) continue;
          const ck = null === (Hk = kk.bufferViews) || void 0 === Hk ? void 0 : Hk[hk.bufferView];
          if (null === mk || void 0 === ck) return nk;
          const Xk = null !== (Jk = ck.byteOffset) && void 0 !== Jk ? Jk : 0,
            Uk = jk(mk.subarray(Xk, Xk + ck.byteLength));
          if (null === Uk && !Gk) continue;
          const gk = null !== (dk = kk.accessors) && void 0 !== dk ? dk : [],
            lk = null === (Zk = gk[Qk.attributes.POSITION]) || void 0 === Zk ? void 0 : Zk.count,
            pk = void 0 === Qk.indices ? 0 : null === (Mk = gk[Qk.indices]) || void 0 === Mk ? void 0 : Mk.count;
          if (null === Uk || void 0 === lk || void 0 === pk || 3 * Uk.faces !== pk || Uk.vertices > lk) return nk;
          if (Gk && Uk.minor < 2) return ek
        }
      }
      return null
    }
    const nk = "has a Draco stream whose counts don't match its accessors",
      ek = "has a Draco stream too old to decode: export it again";

    function Xk(kk) {
      var mk;
      return null !== (mk = kk.name) && void 0 !== mk ? mk : kk.fromFolderName || kk.id
    }

    function Uk(kk, mk, Gk) {
      return `Texture pack "${kk}": model "${mk}" was not loaded because it ${Gk}. The default model is used instead.`
    }

    function gk(kk, mk, Gk) {
      let {
        strictDraco: ck = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xk = {};
      for (const [Hk, Jk] of Object.entries(mk)) {
        let mk;
        if (Jk.startsWith("data:")) try {
          const kk = new Uint8Array((0, hk.n)(Jk));
          if (mk = (0, Qk.b)(kk), null === mk) {
            const {
              json: Gk,
              bin: Qk
            } = (0, hk.r)(kk);
            mk = Mk(Gk, Qk, ck)
          }
        } catch {
          mk = "is not a binary glTF 2.0 file"
        } else mk = "loads data from outside the file";
        mk && (xk[Hk] = mk, Gk && console.warn(Uk(kk, Hk, mk)))
      }
      return xk
    }

    function lk(kk, mk) {
      const Gk = Object.keys(mk);
      if (0 === Gk.length) return null;
      if (1 === Gk.length) return Uk(kk, Gk[0], mk[Gk[0]]);
      const Qk = Gk.map((kk => `"${kk}" ${mk[kk]}`)).join("; ");
      return `Texture pack "${kk}": ${Gk.length} models were not loaded (${Qk}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
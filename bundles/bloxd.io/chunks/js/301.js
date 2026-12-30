export const id = 301;
export const ids = [301];
export const modules = {
  40295: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      packDisplayName: () => Rm,
      packModelMessage: () => lm,
      packModelSummary: () => Nm,
      refusedPackModels: () => Im
    });
    var dm = Um(6797),
      xm = Um(6801);
    const Am = "DRACO",
      Dm = 0,
      Bm = 1,
      Pm = 0,
      Lm = 1,
      Fm = 32768;

    function hm(mm) {
      const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      let Um = 0;
      const dm = () => {
          if (Um >= mm.byteLength) throw new RangeError("past the stream");
          return mm[Um++]
        },
        xm = () => {
          if (Um + 4 > mm.byteLength) throw new RangeError("past the stream");
          const dm = Hm.getUint32(Um, !0);
          return Um += 4, dm
        },
        hm = () => {
          let mm = 0;
          for (let Hm = 0; Hm < 35; Hm += 7) {
            const Um = dm();
            if (mm += (127 & Um) * 2 ** Hm, 0 === (128 & Um)) return mm
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let mm = 0; mm < Am.length; mm++)
          if (dm() !== Am.charCodeAt(mm)) return null;
        const Hm = dm(),
          bm = dm(),
          am = dm(),
          km = dm(),
          Rm = dm() | dm() << 8;
        if (2 !== Hm) return null;
        0 !== (Rm & Fm) && function(mm, Hm, Um) {
          const dm = () => {
              Hm(Um())
            },
            xm = () => {
              let Um = 1,
                xm = !0;
              for (; Um > 0;) {
                Um--, xm || dm(), xm = !1;
                const Am = mm();
                for (let Um = 0; Um < Am; Um++) dm(), Hm(mm());
                Um += mm()
              }
            },
            Am = mm();
          for (let Dm = 0; Dm < Am; Dm++) mm(), xm();
          xm()
        }(hm, (Hm => {
          if (Um + Hm > mm.byteLength) throw new RangeError("past the stream");
          Um += Hm
        }), dm);
        const lm = bm < 2 ? xm : hm;
        if (am === Dm) return {
          faces: 0,
          vertices: xm(),
          minor: bm
        };
        if (am !== Bm) return null;
        if (km === Pm) {
          return {
            faces: lm(),
            vertices: lm(),
            minor: bm
          }
        }
        if (km !== Lm) return null;
        dm(), bm < 2 && hm();
        const Im = hm();
        return {
          faces: hm(),
          vertices: Im,
          minor: bm
        }
      } catch {
        return null
      }
    }

    function bm(mm, Hm, Um) {
      var dm, xm;
      if (null === (dm = null === (xm = mm.extensionsUsed) || void 0 === xm ? void 0 : xm.includes("KHR_draco_mesh_compression")) || void 0 === dm || !dm) return null;
      for (const Rm of null !== (Am = mm.meshes) && void 0 !== Am ? Am : []) {
        var Am;
        for (const dm of Rm.primitives) {
          var Dm, Bm, Pm, Lm, Fm, bm;
          const xm = null === (Dm = dm.extensions) || void 0 === Dm ? void 0 : Dm.KHR_draco_mesh_compression;
          if ("object" !== typeof xm || null === xm) continue;
          const Am = null === (Bm = mm.bufferViews) || void 0 === Bm ? void 0 : Bm[xm.bufferView];
          if (null === Hm || void 0 === Am) return am;
          const Rm = null !== (Pm = Am.byteOffset) && void 0 !== Pm ? Pm : 0,
            lm = hm(Hm.subarray(Rm, Rm + Am.byteLength));
          if (null === lm && !Um) continue;
          const Im = null !== (Lm = mm.accessors) && void 0 !== Lm ? Lm : [],
            Nm = null === (Fm = Im[dm.attributes.POSITION]) || void 0 === Fm ? void 0 : Fm.count,
            sm = void 0 === dm.indices ? 0 : null === (bm = Im[dm.indices]) || void 0 === bm ? void 0 : bm.count;
          if (null === lm || void 0 === Nm || void 0 === sm || 3 * lm.faces !== sm || lm.vertices > Nm) return am;
          if (Um && lm.minor < 2) return km
        }
      }
      return null
    }
    const am = "has a Draco stream whose counts don't match its accessors",
      km = "has a Draco stream too old to decode: export it again";

    function Rm(mm) {
      var Hm;
      return null !== (Hm = mm.name) && void 0 !== Hm ? Hm : mm.fromFolderName || mm.id
    }

    function lm(mm, Hm, Um) {
      return `Texture pack "${mm}": model "${Hm}" was not loaded because it ${Um}. The default model is used instead.`
    }

    function Im(mm, Hm, Um) {
      let {
        strictDraco: Am = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Dm = {};
      for (const [Bm, Pm] of Object.entries(Hm)) {
        let Hm;
        if (Pm.startsWith("data:")) try {
          const mm = new Uint8Array((0, xm.m)(Pm));
          if (Hm = (0, dm.b)(mm), null === Hm) {
            const {
              json: Um,
              bin: dm
            } = (0, xm.q)(mm);
            Hm = bm(Um, dm, Am)
          }
        } catch {
          Hm = "is not a binary glTF 2.0 file"
        } else Hm = "loads data from outside the file";
        Hm && (Dm[Bm] = Hm, Um && console.warn(lm(mm, Bm, Hm)))
      }
      return Dm
    }

    function Nm(mm, Hm) {
      const Um = Object.keys(Hm);
      if (0 === Um.length) return null;
      if (1 === Um.length) return lm(mm, Um[0], Hm[Um[0]]);
      const dm = Um.map((mm => `"${mm}" ${Hm[mm]}`)).join("; ");
      return `Texture pack "${mm}": ${Um.length} models were not loaded (${dm}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
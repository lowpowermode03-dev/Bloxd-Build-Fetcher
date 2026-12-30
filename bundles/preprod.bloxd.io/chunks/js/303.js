export const id = 303;
export const ids = [303];
export const modules = {
  39997: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      packDisplayName: () => Vm,
      packModelMessage: () => Dm,
      packModelSummary: () => Pm,
      refusedPackModels: () => um
    });
    var am = Qm(6857),
      Xm = Qm(6863);
    const Om = "DRACO",
      nm = 0,
      gm = 1,
      Ym = 0,
      cm = 1,
      Km = 32768;

    function ym(mm) {
      const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      let Qm = 0;
      const am = () => {
          if (Qm >= mm.byteLength) throw new RangeError("past the stream");
          return mm[Qm++]
        },
        Xm = () => {
          if (Qm + 4 > mm.byteLength) throw new RangeError("past the stream");
          const am = xm.getUint32(Qm, !0);
          return Qm += 4, am
        },
        ym = () => {
          let mm = 0;
          for (let xm = 0; xm < 35; xm += 7) {
            const Qm = am();
            if (mm += (127 & Qm) * 2 ** xm, 0 === (128 & Qm)) return mm
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let mm = 0; mm < Om.length; mm++)
          if (am() !== Om.charCodeAt(mm)) return null;
        const xm = am(),
          em = am(),
          Fm = am(),
          bm = am(),
          Vm = am() | am() << 8;
        if (2 !== xm) return null;
        0 !== (Vm & Km) && function(mm, xm, Qm) {
          const am = () => {
              xm(Qm())
            },
            Xm = () => {
              let Qm = 1,
                Xm = !0;
              for (; Qm > 0;) {
                Qm--, Xm || am(), Xm = !1;
                const Om = mm();
                for (let Qm = 0; Qm < Om; Qm++) am(), xm(mm());
                Qm += mm()
              }
            },
            Om = mm();
          for (let nm = 0; nm < Om; nm++) mm(), Xm();
          Xm()
        }(ym, (xm => {
          if (Qm + xm > mm.byteLength) throw new RangeError("past the stream");
          Qm += xm
        }), am);
        const Dm = em < 2 ? Xm : ym;
        if (Fm === nm) return {
          faces: 0,
          vertices: Xm(),
          minor: em
        };
        if (Fm !== gm) return null;
        if (bm === Ym) {
          return {
            faces: Dm(),
            vertices: Dm(),
            minor: em
          }
        }
        if (bm !== cm) return null;
        am(), em < 2 && ym();
        const um = ym();
        return {
          faces: ym(),
          vertices: um,
          minor: em
        }
      } catch {
        return null
      }
    }

    function em(mm, xm, Qm) {
      var am, Xm;
      if (null === (am = null === (Xm = mm.extensionsUsed) || void 0 === Xm ? void 0 : Xm.includes("KHR_draco_mesh_compression")) || void 0 === am || !am) return null;
      for (const Vm of null !== (Om = mm.meshes) && void 0 !== Om ? Om : []) {
        var Om;
        for (const am of Vm.primitives) {
          var nm, gm, Ym, cm, Km, em;
          const Xm = null === (nm = am.extensions) || void 0 === nm ? void 0 : nm.KHR_draco_mesh_compression;
          if ("object" !== typeof Xm || null === Xm) continue;
          const Om = null === (gm = mm.bufferViews) || void 0 === gm ? void 0 : gm[Xm.bufferView];
          if (null === xm || void 0 === Om) return Fm;
          const Vm = null !== (Ym = Om.byteOffset) && void 0 !== Ym ? Ym : 0,
            Dm = ym(xm.subarray(Vm, Vm + Om.byteLength));
          if (null === Dm && !Qm) continue;
          const um = null !== (cm = mm.accessors) && void 0 !== cm ? cm : [],
            Pm = null === (Km = um[am.attributes.POSITION]) || void 0 === Km ? void 0 : Km.count,
            tm = void 0 === am.indices ? 0 : null === (em = um[am.indices]) || void 0 === em ? void 0 : em.count;
          if (null === Dm || void 0 === Pm || void 0 === tm || 3 * Dm.faces !== tm || Dm.vertices > Pm) return Fm;
          if (Qm && Dm.minor < 2) return bm
        }
      }
      return null
    }
    const Fm = "has a Draco stream whose counts don't match its accessors",
      bm = "has a Draco stream too old to decode: export it again";

    function Vm(mm) {
      var xm;
      return null !== (xm = mm.name) && void 0 !== xm ? xm : mm.fromFolderName || mm.id
    }

    function Dm(mm, xm, Qm) {
      return `Texture pack "${mm}": model "${xm}" was not loaded because it ${Qm}. The default model is used instead.`
    }

    function um(mm, xm, Qm) {
      let {
        strictDraco: Om = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nm = {};
      for (const [gm, Ym] of Object.entries(xm)) {
        let xm;
        if (Ym.startsWith("data:")) try {
          const mm = new Uint8Array((0, Xm.r)(Ym));
          if (xm = (0, am.d)(mm), null === xm) {
            const {
              json: Qm,
              bin: am
            } = (0, Xm.z)(mm);
            xm = em(Qm, am, Om)
          }
        } catch {
          xm = "is not a binary glTF 2.0 file"
        } else xm = "loads data from outside the file";
        xm && (nm[gm] = xm, Qm && console.warn(Dm(mm, gm, xm)))
      }
      return nm
    }

    function Pm(mm, xm) {
      const Qm = Object.keys(xm);
      if (0 === Qm.length) return null;
      if (1 === Qm.length) return Dm(mm, Qm[0], xm[Qm[0]]);
      const am = Qm.map((mm => `"${mm}" ${xm[mm]}`)).join("; ");
      return `Texture pack "${mm}": ${Qm.length} models were not loaded (${am}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
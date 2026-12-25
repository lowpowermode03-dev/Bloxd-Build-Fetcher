export const id = 298;
export const ids = [298];
export const modules = {
  39605: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      packDisplayName: () => it,
      packModelMessage: () => Wt,
      packModelSummary: () => Kt,
      refusedPackModels: () => ft
    });
    var kt = Bt(6344),
      St = Bt(6348);
    const Nt = "DRACO",
      gt = 0,
      Lt = 1,
      Yt = 0,
      Dt = 1,
      dt = 32768;

    function xt(tt) {
      const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let Bt = 0;
      const kt = () => {
          if (Bt >= tt.byteLength) throw new RangeError("past the stream");
          return tt[Bt++]
        },
        St = () => {
          if (Bt + 4 > tt.byteLength) throw new RangeError("past the stream");
          const kt = rt.getUint32(Bt, !0);
          return Bt += 4, kt
        },
        xt = () => {
          let tt = 0;
          for (let rt = 0; rt < 35; rt += 7) {
            const Bt = kt();
            if (tt += (127 & Bt) * 2 ** rt, 0 === (128 & Bt)) return tt
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let tt = 0; tt < Nt.length; tt++)
          if (kt() !== Nt.charCodeAt(tt)) return null;
        const rt = kt(),
          nt = kt(),
          Ut = kt(),
          Mt = kt(),
          it = kt() | kt() << 8;
        if (2 !== rt) return null;
        0 !== (it & dt) && function(tt, rt, Bt) {
          const kt = () => {
              rt(Bt())
            },
            St = () => {
              let Bt = 1,
                St = !0;
              for (; Bt > 0;) {
                Bt--, St || kt(), St = !1;
                const Nt = tt();
                for (let Bt = 0; Bt < Nt; Bt++) kt(), rt(tt());
                Bt += tt()
              }
            },
            Nt = tt();
          for (let gt = 0; gt < Nt; gt++) tt(), St();
          St()
        }(xt, (rt => {
          if (Bt + rt > tt.byteLength) throw new RangeError("past the stream");
          Bt += rt
        }), kt);
        const Wt = nt < 2 ? St : xt;
        if (Ut === gt) return {
          faces: 0,
          vertices: St(),
          minor: nt
        };
        if (Ut !== Lt) return null;
        if (Mt === Yt) {
          return {
            faces: Wt(),
            vertices: Wt(),
            minor: nt
          }
        }
        if (Mt !== Dt) return null;
        kt(), nt < 2 && xt();
        const ft = xt();
        return {
          faces: xt(),
          vertices: ft,
          minor: nt
        }
      } catch {
        return null
      }
    }

    function nt(tt, rt, Bt) {
      var kt, St;
      if (null === (kt = null === (St = tt.extensionsUsed) || void 0 === St ? void 0 : St.includes("KHR_draco_mesh_compression")) || void 0 === kt || !kt) return null;
      for (const it of null !== (Nt = tt.meshes) && void 0 !== Nt ? Nt : []) {
        var Nt;
        for (const kt of it.primitives) {
          var gt, Lt, Yt, Dt, dt, nt;
          const St = null === (gt = kt.extensions) || void 0 === gt ? void 0 : gt.KHR_draco_mesh_compression;
          if ("object" !== typeof St || null === St) continue;
          const Nt = null === (Lt = tt.bufferViews) || void 0 === Lt ? void 0 : Lt[St.bufferView];
          if (null === rt || void 0 === Nt) return Ut;
          const it = null !== (Yt = Nt.byteOffset) && void 0 !== Yt ? Yt : 0,
            Wt = xt(rt.subarray(it, it + Nt.byteLength));
          if (null === Wt && !Bt) continue;
          const ft = null !== (Dt = tt.accessors) && void 0 !== Dt ? Dt : [],
            Kt = null === (dt = ft[kt.attributes.POSITION]) || void 0 === dt ? void 0 : dt.count,
            Zt = void 0 === kt.indices ? 0 : null === (nt = ft[kt.indices]) || void 0 === nt ? void 0 : nt.count;
          if (null === Wt || void 0 === Kt || void 0 === Zt || 3 * Wt.faces !== Zt || Wt.vertices > Kt) return Ut;
          if (Bt && Wt.minor < 2) return Mt
        }
      }
      return null
    }
    const Ut = "has a Draco stream whose counts don't match its accessors",
      Mt = "has a Draco stream too old to decode: export it again";

    function it(tt) {
      var rt;
      return null !== (rt = tt.name) && void 0 !== rt ? rt : tt.fromFolderName || tt.id
    }

    function Wt(tt, rt, Bt) {
      return `Texture pack "${tt}": model "${rt}" was not loaded because it ${Bt}. The default model is used instead.`
    }

    function ft(tt, rt, Bt) {
      let {
        strictDraco: Nt = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gt = {};
      for (const [Lt, Yt] of Object.entries(rt)) {
        let rt;
        if (Yt.startsWith("data:")) try {
          const tt = new Uint8Array((0, St.s)(Yt));
          if (rt = (0, kt.d)(tt), null === rt) {
            const {
              json: Bt,
              bin: kt
            } = (0, St.z)(tt);
            rt = nt(Bt, kt, Nt)
          }
        } catch {
          rt = "is not a binary glTF 2.0 file"
        } else rt = "loads data from outside the file";
        rt && (gt[Lt] = rt, Bt && console.warn(Wt(tt, Lt, rt)))
      }
      return gt
    }

    function Kt(tt, rt) {
      const Bt = Object.keys(rt);
      if (0 === Bt.length) return null;
      if (1 === Bt.length) return Wt(tt, Bt[0], rt[Bt[0]]);
      const kt = Bt.map((tt => `"${tt}" ${rt[tt]}`)).join("; ");
      return `Texture pack "${tt}": ${Bt.length} models were not loaded (${kt}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
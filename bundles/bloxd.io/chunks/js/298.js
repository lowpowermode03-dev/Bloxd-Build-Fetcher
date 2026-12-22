export const id = 298;
export const ids = [298];
export const modules = {
  39548: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      packDisplayName: () => GF,
      packModelMessage: () => eF,
      packModelSummary: () => vF,
      refusedPackModels: () => bF
    });
    var EF = yF(6196),
      VF = yF(6198);
    const UF = "DRACO",
      ZF = 0,
      pF = 1,
      uF = 0,
      HF = 1,
      NF = 32768;

    function rF(FF) {
      const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let yF = 0;
      const EF = () => {
          if (yF >= FF.byteLength) throw new RangeError("past the stream");
          return FF[yF++]
        },
        VF = () => {
          if (yF + 4 > FF.byteLength) throw new RangeError("past the stream");
          const EF = LF.getUint32(yF, !0);
          return yF += 4, EF
        },
        rF = () => {
          let FF = 0;
          for (let LF = 0; LF < 35; LF += 7) {
            const yF = EF();
            if (FF += (127 & yF) * 2 ** LF, 0 === (128 & yF)) return FF
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let FF = 0; FF < UF.length; FF++)
          if (EF() !== UF.charCodeAt(FF)) return null;
        const LF = EF(),
          AF = EF(),
          CF = EF(),
          JF = EF(),
          GF = EF() | EF() << 8;
        if (2 !== LF) return null;
        0 !== (GF & NF) && function(FF, LF, yF) {
          const EF = () => {
              LF(yF())
            },
            VF = () => {
              let yF = 1,
                VF = !0;
              for (; yF > 0;) {
                yF--, VF || EF(), VF = !1;
                const UF = FF();
                for (let yF = 0; yF < UF; yF++) EF(), LF(FF());
                yF += FF()
              }
            },
            UF = FF();
          for (let ZF = 0; ZF < UF; ZF++) FF(), VF();
          VF()
        }(rF, (LF => {
          if (yF + LF > FF.byteLength) throw new RangeError("past the stream");
          yF += LF
        }), EF);
        const eF = AF < 2 ? VF : rF;
        if (CF === ZF) return {
          faces: 0,
          vertices: VF(),
          minor: AF
        };
        if (CF !== pF) return null;
        if (JF === uF) {
          return {
            faces: eF(),
            vertices: eF(),
            minor: AF
          }
        }
        if (JF !== HF) return null;
        EF(), AF < 2 && rF();
        const bF = rF();
        return {
          faces: rF(),
          vertices: bF,
          minor: AF
        }
      } catch {
        return null
      }
    }

    function AF(FF, LF, yF) {
      var EF, VF;
      if (null === (EF = null === (VF = FF.extensionsUsed) || void 0 === VF ? void 0 : VF.includes("KHR_draco_mesh_compression")) || void 0 === EF || !EF) return null;
      for (const GF of null !== (UF = FF.meshes) && void 0 !== UF ? UF : []) {
        var UF;
        for (const EF of GF.primitives) {
          var ZF, pF, uF, HF, NF, AF;
          const VF = null === (ZF = EF.extensions) || void 0 === ZF ? void 0 : ZF.KHR_draco_mesh_compression;
          if ("object" !== typeof VF || null === VF) continue;
          const UF = null === (pF = FF.bufferViews) || void 0 === pF ? void 0 : pF[VF.bufferView];
          if (null === LF || void 0 === UF) return CF;
          const GF = null !== (uF = UF.byteOffset) && void 0 !== uF ? uF : 0,
            eF = rF(LF.subarray(GF, GF + UF.byteLength));
          if (null === eF && !yF) continue;
          const bF = null !== (HF = FF.accessors) && void 0 !== HF ? HF : [],
            vF = null === (NF = bF[EF.attributes.POSITION]) || void 0 === NF ? void 0 : NF.count,
            QF = void 0 === EF.indices ? 0 : null === (AF = bF[EF.indices]) || void 0 === AF ? void 0 : AF.count;
          if (null === eF || void 0 === vF || void 0 === QF || 3 * eF.faces !== QF || eF.vertices > vF) return CF;
          if (yF && eF.minor < 2) return JF
        }
      }
      return null
    }
    const CF = "has a Draco stream whose counts don't match its accessors",
      JF = "has a Draco stream too old to decode: export it again";

    function GF(FF) {
      var LF;
      return null !== (LF = FF.name) && void 0 !== LF ? LF : FF.fromFolderName || FF.id
    }

    function eF(FF, LF, yF) {
      return `Texture pack "${FF}": model "${LF}" was not loaded because it ${yF}. The default model is used instead.`
    }

    function bF(FF, LF, yF) {
      let {
        strictDraco: UF = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ZF = {};
      for (const [pF, uF] of Object.entries(LF)) {
        let LF;
        if (uF.startsWith("data:")) try {
          const FF = new Uint8Array((0, VF.o)(uF));
          if (LF = (0, EF.c)(FF), null === LF) {
            const {
              json: yF,
              bin: EF
            } = (0, VF.s)(FF);
            LF = AF(yF, EF, UF)
          }
        } catch {
          LF = "is not a binary glTF 2.0 file"
        } else LF = "loads data from outside the file";
        LF && (ZF[pF] = LF, yF && console.warn(eF(FF, pF, LF)))
      }
      return ZF
    }

    function vF(FF, LF) {
      const yF = Object.keys(LF);
      if (0 === yF.length) return null;
      if (1 === yF.length) return eF(FF, yF[0], LF[yF[0]]);
      const EF = yF.map((FF => `"${FF}" ${LF[FF]}`)).join("; ");
      return `Texture pack "${FF}": ${yF.length} models were not loaded (${EF}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
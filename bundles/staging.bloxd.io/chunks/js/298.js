export const id = 298;
export const ids = [298];
export const modules = {
  39426: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      packDisplayName: () => cI,
      packModelMessage: () => JI,
      packModelSummary: () => hI,
      refusedPackModels: () => BI
    });
    var AI = eI(6029),
      XI = eI(6033);
    const aI = "DRACO",
      KI = 0,
      SI = 1,
      fI = 0,
      GI = 1,
      uI = 32768;

    function yI(II) {
      const LI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let eI = 0;
      const AI = () => {
          if (eI >= II.byteLength) throw new RangeError("past the stream");
          return II[eI++]
        },
        XI = () => {
          if (eI + 4 > II.byteLength) throw new RangeError("past the stream");
          const AI = LI.getUint32(eI, !0);
          return eI += 4, AI
        },
        yI = () => {
          let II = 0;
          for (let LI = 0; LI < 35; LI += 7) {
            const eI = AI();
            if (II += (127 & eI) * 2 ** LI, 0 === (128 & eI)) return II
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let II = 0; II < aI.length; II++)
          if (AI() !== aI.charCodeAt(II)) return null;
        const LI = AI(),
          TI = AI(),
          HI = AI(),
          vI = AI(),
          cI = AI() | AI() << 8;
        if (2 !== LI) return null;
        0 !== (cI & uI) && function(II, LI, eI) {
          const AI = () => {
              LI(eI())
            },
            XI = () => {
              let eI = 1,
                XI = !0;
              for (; eI > 0;) {
                eI--, XI || AI(), XI = !1;
                const aI = II();
                for (let eI = 0; eI < aI; eI++) AI(), LI(II());
                eI += II()
              }
            },
            aI = II();
          for (let KI = 0; KI < aI; KI++) II(), XI();
          XI()
        }(yI, (LI => {
          if (eI + LI > II.byteLength) throw new RangeError("past the stream");
          eI += LI
        }), AI);
        const JI = TI < 2 ? XI : yI;
        if (HI === KI) return {
          faces: 0,
          vertices: XI(),
          minor: TI
        };
        if (HI !== SI) return null;
        if (vI === fI) {
          return {
            faces: JI(),
            vertices: JI(),
            minor: TI
          }
        }
        if (vI !== GI) return null;
        AI(), TI < 2 && yI();
        const BI = yI();
        return {
          faces: yI(),
          vertices: BI,
          minor: TI
        }
      } catch {
        return null
      }
    }

    function TI(II, LI, eI) {
      var AI, XI;
      if (null === (AI = null === (XI = II.extensionsUsed) || void 0 === XI ? void 0 : XI.includes("KHR_draco_mesh_compression")) || void 0 === AI || !AI) return null;
      for (const cI of null !== (aI = II.meshes) && void 0 !== aI ? aI : []) {
        var aI;
        for (const AI of cI.primitives) {
          var KI, SI, fI, GI, uI, TI;
          const XI = null === (KI = AI.extensions) || void 0 === KI ? void 0 : KI.KHR_draco_mesh_compression;
          if ("object" !== typeof XI || null === XI) continue;
          const aI = null === (SI = II.bufferViews) || void 0 === SI ? void 0 : SI[XI.bufferView];
          if (null === LI || void 0 === aI) return HI;
          const cI = null !== (fI = aI.byteOffset) && void 0 !== fI ? fI : 0,
            JI = yI(LI.subarray(cI, cI + aI.byteLength));
          if (null === JI && !eI) continue;
          const BI = null !== (GI = II.accessors) && void 0 !== GI ? GI : [],
            hI = null === (uI = BI[AI.attributes.POSITION]) || void 0 === uI ? void 0 : uI.count,
            pI = void 0 === AI.indices ? 0 : null === (TI = BI[AI.indices]) || void 0 === TI ? void 0 : TI.count;
          if (null === JI || void 0 === hI || void 0 === pI || 3 * JI.faces !== pI || JI.vertices > hI) return HI;
          if (eI && JI.minor < 2) return vI
        }
      }
      return null
    }
    const HI = "has a Draco stream whose counts don't match its accessors",
      vI = "has a Draco stream too old to decode: export it again";

    function cI(II) {
      var LI;
      return null !== (LI = II.name) && void 0 !== LI ? LI : II.fromFolderName || II.id
    }

    function JI(II, LI, eI) {
      return `Texture pack "${II}": model "${LI}" was not loaded because it ${eI}. The default model is used instead.`
    }

    function BI(II, LI, eI) {
      let {
        strictDraco: aI = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const KI = {};
      for (const [SI, fI] of Object.entries(LI)) {
        let LI;
        if (fI.startsWith("data:")) try {
          const II = new Uint8Array((0, XI.r)(fI));
          if (LI = (0, AI.c)(II), null === LI) {
            const {
              json: eI,
              bin: AI
            } = (0, XI.v)(II);
            LI = TI(eI, AI, aI)
          }
        } catch {
          LI = "is not a binary glTF 2.0 file"
        } else LI = "loads data from outside the file";
        LI && (KI[SI] = LI, eI && console.warn(JI(II, SI, LI)))
      }
      return KI
    }

    function hI(II, LI) {
      const eI = Object.keys(LI);
      if (0 === eI.length) return null;
      if (1 === eI.length) return JI(II, eI[0], LI[eI[0]]);
      const AI = eI.map((II => `"${II}" ${LI[II]}`)).join("; ");
      return `Texture pack "${II}": ${eI.length} models were not loaded (${AI}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
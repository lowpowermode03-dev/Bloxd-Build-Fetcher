export const id = 301;
export const ids = [301];
export const modules = {
  40151: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      packDisplayName: () => Yw,
      packModelMessage: () => tw,
      packModelSummary: () => nw,
      refusedPackModels: () => Mw
    });
    var sw = xw(6752),
      Kw = xw(6760);
    const ow = "DRACO",
      vw = 0,
      Ow = 1,
      Ww = 0,
      Sw = 1,
      Cw = 32768;

    function Hw(ww) {
      const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      let xw = 0;
      const sw = () => {
          if (xw >= ww.byteLength) throw new RangeError("past the stream");
          return ww[xw++]
        },
        Kw = () => {
          if (xw + 4 > ww.byteLength) throw new RangeError("past the stream");
          const sw = dw.getUint32(xw, !0);
          return xw += 4, sw
        },
        Hw = () => {
          let ww = 0;
          for (let dw = 0; dw < 35; dw += 7) {
            const xw = sw();
            if (ww += (127 & xw) * 2 ** dw, 0 === (128 & xw)) return ww
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ww = 0; ww < ow.length; ww++)
          if (sw() !== ow.charCodeAt(ww)) return null;
        const dw = sw(),
          bw = sw(),
          mw = sw(),
          Dw = sw(),
          Yw = sw() | sw() << 8;
        if (2 !== dw) return null;
        0 !== (Yw & Cw) && function(ww, dw, xw) {
          const sw = () => {
              dw(xw())
            },
            Kw = () => {
              let xw = 1,
                Kw = !0;
              for (; xw > 0;) {
                xw--, Kw || sw(), Kw = !1;
                const ow = ww();
                for (let xw = 0; xw < ow; xw++) sw(), dw(ww());
                xw += ww()
              }
            },
            ow = ww();
          for (let vw = 0; vw < ow; vw++) ww(), Kw();
          Kw()
        }(Hw, (dw => {
          if (xw + dw > ww.byteLength) throw new RangeError("past the stream");
          xw += dw
        }), sw);
        const tw = bw < 2 ? Kw : Hw;
        if (mw === vw) return {
          faces: 0,
          vertices: Kw(),
          minor: bw
        };
        if (mw !== Ow) return null;
        if (Dw === Ww) {
          return {
            faces: tw(),
            vertices: tw(),
            minor: bw
          }
        }
        if (Dw !== Sw) return null;
        sw(), bw < 2 && Hw();
        const Mw = Hw();
        return {
          faces: Hw(),
          vertices: Mw,
          minor: bw
        }
      } catch {
        return null
      }
    }

    function bw(ww, dw, xw) {
      var sw, Kw;
      if (null === (sw = null === (Kw = ww.extensionsUsed) || void 0 === Kw ? void 0 : Kw.includes("KHR_draco_mesh_compression")) || void 0 === sw || !sw) return null;
      for (const Yw of null !== (ow = ww.meshes) && void 0 !== ow ? ow : []) {
        var ow;
        for (const sw of Yw.primitives) {
          var vw, Ow, Ww, Sw, Cw, bw;
          const Kw = null === (vw = sw.extensions) || void 0 === vw ? void 0 : vw.KHR_draco_mesh_compression;
          if ("object" !== typeof Kw || null === Kw) continue;
          const ow = null === (Ow = ww.bufferViews) || void 0 === Ow ? void 0 : Ow[Kw.bufferView];
          if (null === dw || void 0 === ow) return mw;
          const Yw = null !== (Ww = ow.byteOffset) && void 0 !== Ww ? Ww : 0,
            tw = Hw(dw.subarray(Yw, Yw + ow.byteLength));
          if (null === tw && !xw) continue;
          const Mw = null !== (Sw = ww.accessors) && void 0 !== Sw ? Sw : [],
            nw = null === (Cw = Mw[sw.attributes.POSITION]) || void 0 === Cw ? void 0 : Cw.count,
            Vw = void 0 === sw.indices ? 0 : null === (bw = Mw[sw.indices]) || void 0 === bw ? void 0 : bw.count;
          if (null === tw || void 0 === nw || void 0 === Vw || 3 * tw.faces !== Vw || tw.vertices > nw) return mw;
          if (xw && tw.minor < 2) return Dw
        }
      }
      return null
    }
    const mw = "has a Draco stream whose counts don't match its accessors",
      Dw = "has a Draco stream too old to decode: export it again";

    function Yw(ww) {
      var dw;
      return null !== (dw = ww.name) && void 0 !== dw ? dw : ww.fromFolderName || ww.id
    }

    function tw(ww, dw, xw) {
      return `Texture pack "${ww}": model "${dw}" was not loaded because it ${xw}. The default model is used instead.`
    }

    function Mw(ww, dw, xw) {
      let {
        strictDraco: ow = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const vw = {};
      for (const [Ow, Ww] of Object.entries(dw)) {
        let dw;
        if (Ww.startsWith("data:")) try {
          const ww = new Uint8Array((0, Kw.n)(Ww));
          if (dw = (0, sw.c)(ww), null === dw) {
            const {
              json: xw,
              bin: sw
            } = (0, Kw.t)(ww);
            dw = bw(xw, sw, ow)
          }
        } catch {
          dw = "is not a binary glTF 2.0 file"
        } else dw = "loads data from outside the file";
        dw && (vw[Ow] = dw, xw && console.warn(tw(ww, Ow, dw)))
      }
      return vw
    }

    function nw(ww, dw) {
      const xw = Object.keys(dw);
      if (0 === xw.length) return null;
      if (1 === xw.length) return tw(ww, xw[0], dw[xw[0]]);
      const sw = xw.map((ww => `"${ww}" ${dw[ww]}`)).join("; ");
      return `Texture pack "${ww}": ${xw.length} models were not loaded (${sw}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
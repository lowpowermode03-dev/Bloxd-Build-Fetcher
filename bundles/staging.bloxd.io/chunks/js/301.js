export const id = 301;
export const ids = [301];
export const modules = {
  40019: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      packDisplayName: () => th,
      packModelMessage: () => fh,
      packModelSummary: () => Kh,
      refusedPackModels: () => Xh
    });
    var xh = Bh(6697),
      Vh = Bh(6705);
    const kh = "DRACO",
      Oh = 0,
      vh = 1,
      Zh = 0,
      Rh = 1,
      nh = 32768;

    function oh(hh) {
      const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
      let Bh = 0;
      const xh = () => {
          if (Bh >= hh.byteLength) throw new RangeError("past the stream");
          return hh[Bh++]
        },
        Vh = () => {
          if (Bh + 4 > hh.byteLength) throw new RangeError("past the stream");
          const xh = bh.getUint32(Bh, !0);
          return Bh += 4, xh
        },
        oh = () => {
          let hh = 0;
          for (let bh = 0; bh < 35; bh += 7) {
            const Bh = xh();
            if (hh += (127 & Bh) * 2 ** bh, 0 === (128 & Bh)) return hh
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let hh = 0; hh < kh.length; hh++)
          if (xh() !== kh.charCodeAt(hh)) return null;
        const bh = xh(),
          Wh = xh(),
          Th = xh(),
          Hh = xh(),
          th = xh() | xh() << 8;
        if (2 !== bh) return null;
        0 !== (th & nh) && function(hh, bh, Bh) {
          const xh = () => {
              bh(Bh())
            },
            Vh = () => {
              let Bh = 1,
                Vh = !0;
              for (; Bh > 0;) {
                Bh--, Vh || xh(), Vh = !1;
                const kh = hh();
                for (let Bh = 0; Bh < kh; Bh++) xh(), bh(hh());
                Bh += hh()
              }
            },
            kh = hh();
          for (let Oh = 0; Oh < kh; Oh++) hh(), Vh();
          Vh()
        }(oh, (bh => {
          if (Bh + bh > hh.byteLength) throw new RangeError("past the stream");
          Bh += bh
        }), xh);
        const fh = Wh < 2 ? Vh : oh;
        if (Th === Oh) return {
          faces: 0,
          vertices: Vh(),
          minor: Wh
        };
        if (Th !== vh) return null;
        if (Hh === Zh) {
          return {
            faces: fh(),
            vertices: fh(),
            minor: Wh
          }
        }
        if (Hh !== Rh) return null;
        xh(), Wh < 2 && oh();
        const Xh = oh();
        return {
          faces: oh(),
          vertices: Xh,
          minor: Wh
        }
      } catch {
        return null
      }
    }

    function Wh(hh, bh, Bh) {
      var xh, Vh;
      if (null === (xh = null === (Vh = hh.extensionsUsed) || void 0 === Vh ? void 0 : Vh.includes("KHR_draco_mesh_compression")) || void 0 === xh || !xh) return null;
      for (const th of null !== (kh = hh.meshes) && void 0 !== kh ? kh : []) {
        var kh;
        for (const xh of th.primitives) {
          var Oh, vh, Zh, Rh, nh, Wh;
          const Vh = null === (Oh = xh.extensions) || void 0 === Oh ? void 0 : Oh.KHR_draco_mesh_compression;
          if ("object" !== typeof Vh || null === Vh) continue;
          const kh = null === (vh = hh.bufferViews) || void 0 === vh ? void 0 : vh[Vh.bufferView];
          if (null === bh || void 0 === kh) return Th;
          const th = null !== (Zh = kh.byteOffset) && void 0 !== Zh ? Zh : 0,
            fh = oh(bh.subarray(th, th + kh.byteLength));
          if (null === fh && !Bh) continue;
          const Xh = null !== (Rh = hh.accessors) && void 0 !== Rh ? Rh : [],
            Kh = null === (nh = Xh[xh.attributes.POSITION]) || void 0 === nh ? void 0 : nh.count,
            mh = void 0 === xh.indices ? 0 : null === (Wh = Xh[xh.indices]) || void 0 === Wh ? void 0 : Wh.count;
          if (null === fh || void 0 === Kh || void 0 === mh || 3 * fh.faces !== mh || fh.vertices > Kh) return Th;
          if (Bh && fh.minor < 2) return Hh
        }
      }
      return null
    }
    const Th = "has a Draco stream whose counts don't match its accessors",
      Hh = "has a Draco stream too old to decode: export it again";

    function th(hh) {
      var bh;
      return null !== (bh = hh.name) && void 0 !== bh ? bh : hh.fromFolderName || hh.id
    }

    function fh(hh, bh, Bh) {
      return `Texture pack "${hh}": model "${bh}" was not loaded because it ${Bh}. The default model is used instead.`
    }

    function Xh(hh, bh, Bh) {
      let {
        strictDraco: kh = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Oh = {};
      for (const [vh, Zh] of Object.entries(bh)) {
        let bh;
        if (Zh.startsWith("data:")) try {
          const hh = new Uint8Array((0, Vh.l)(Zh));
          if (bh = (0, xh.c)(hh), null === bh) {
            const {
              json: Bh,
              bin: xh
            } = (0, Vh.p)(hh);
            bh = Wh(Bh, xh, kh)
          }
        } catch {
          bh = "is not a binary glTF 2.0 file"
        } else bh = "loads data from outside the file";
        bh && (Oh[vh] = bh, Bh && console.warn(fh(hh, vh, bh)))
      }
      return Oh
    }

    function Kh(hh, bh) {
      const Bh = Object.keys(bh);
      if (0 === Bh.length) return null;
      if (1 === Bh.length) return fh(hh, Bh[0], bh[Bh[0]]);
      const xh = Bh.map((hh => `"${hh}" ${bh[hh]}`)).join("; ");
      return `Texture pack "${hh}": ${Bh.length} models were not loaded (${xh}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
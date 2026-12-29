export const id = 63;
export const ids = [63, 301];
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
  },
  67069: (hh, bh, Bh) => {
    Bh.d(bh, {
      packAssets: () => Kh
    });
    var xh = Bh(3065),
      Vh = Bh(3052),
      kh = Bh(6691),
      Oh = Bh(40019),
      vh = Bh(6735),
      Zh = Bh(6757);

    function Rh(hh, bh, Bh, xh) {
      const Vh = `${(0,vh.b)(hh,bh)}|sheets${Bh}`;
      return xh === Zh.b ? Vh : `${Vh}|layers${xh}`
    }
    var nh = Bh(6763),
      oh = Bh(6679),
      Wh = Bh(6669),
      Th = Bh(6739);
    var Hh = Bh(56081);
    const th = 256;
    let fh = null,
      Xh = null;

    function Kh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh.b;
      if ((null === (bh = fh) || void 0 === bh ? void 0 : bh.pack) === hh.pack && fh.maxLayerWidth === Bh) return fh.assets;
      const Kh = (0, Hh.d)(hh.pack, (0, Hh.i)(hh));
      if (null === Kh || !(0, Vh.g)(Kh)) return Promise.resolve(null);
      const wh = async function(hh, bh, Bh) {
        var Hh;
        const fh = null !== (Hh = hh.textureOverrides) && void 0 !== Hh ? Hh : {},
          {
            id: Kh,
            version: wh
          } = hh.metaData,
          lh = bh && Kh !== xh.n.CUSTOM,
          Ch = {};
        lh && (Xh = Ch);
        let ih, Yh, Qh = lh ? await async function(hh, bh, Bh, xh) {
          const Vh = Rh(hh, bh, Bh, Zh.b),
            kh = Rh(hh, bh, Bh, xh),
            Oh = await (0, vh.e)((hh => hh === Vh || hh === kh));
          return null !== Oh && (xh === Zh.b || Oh.blockAtlasWidth <= xh) ? Oh : null
        }(Kh, wh, th, Bh): null;
        if (null === Qh) {
          const {
            blockMetadata: hh,
            getDefaultTexture: bh,
            textureNameToIndex: kh
          } = await (0, Vh.i)(), Oh = (0, oh.d)(hh, ((hh, Bh) => ({
            url: mh(fh, bh, hh, "block" === Bh ? Wh.f.BLOCK : Wh.f.ITEM)
          }))), Zh = await
          function(hh, bh, Bh, xh, Vh, kh) {
            return (0, Th.d)((Oh => Oh.WasmTextureWorker.generateRequired(hh, bh, Bh, xh, Vh, kh)))
          }(hh, kh, Oh, Kh === xh.e, Bh, th), nh = Zh.assets;
          Qh = {
            ...nh,
            averageColors: {}
          }, ih = Zh.averageColors(), lh && (Yh = ih.then((async hh => {
            null !== hh && Xh === Ch && await
            function(hh, bh, Bh, xh, Vh) {
              return (0, vh.k)(Rh(hh, bh, xh, Vh), Bh)
            }(Kh, wh, {
              ...nh,
              averageColors: hh
            }, th, Zh.layerCap)
          })))
        }
        return function(hh, bh) {
          var Bh, xh;
          let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Zh = hh.averageColors, 0 === Object.keys(null !== Zh && void 0 !== Zh ? Zh : {}).length ? null : hh.averageColors)),
            vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Zh;
          const Rh = null !== (Bh = bh.textureOverrides) && void 0 !== Bh ? Bh : {},
            oh = null !== (xh = bh.modelOverrides) && void 0 !== xh ? xh : {},
            Wh = 0 === Object.keys(oh).length ? {} : (0, Oh.refusedPackModels)((0, Oh.packDisplayName)(bh.metaData), oh, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Th,
              rotatedBlockTextures: Hh
            } = hh,
            th = (0, kh.e)((hh => void 0 === Wh[hh] && oh[hh] || null)),
            fh = hh => {
              var bh, Bh;
              return null !== (bh = null !== (Bh = Th[hh]) && void 0 !== Bh ? Bh : Hh[hh]) && void 0 !== bh ? bh : null
            };
          return {
            terrain: {
              atlasSheets: hh.blockAtlasArr,
              texture: fh
            },
            sheetPixels: [...hh.blockAtlasPixels],
            heldUntil: vh,
            sheetLayout: hh.imagesPerAtlas,
            sheetWidth: hh.blockAtlasWidth,
            armourAtlasUrl: hh.armourAtlas,
            texture: hh => {
              var bh, Bh;
              return null !== (bh = null !== (Bh = fh(hh)) && void 0 !== Bh ? Bh : (0, nh.g)(Rh, hh)) && void 0 !== bh ? bh : null
            },
            model: th,
            averageColours: Vh
          }
        }(Qh, hh, ih, Yh)
      }(Kh, null === hh.gameSource, Bh), lh = {
        pack: hh.pack,
        maxLayerWidth: Bh,
        assets: wh
      };
      return fh = lh, wh.catch((() => {
        fh === lh && (fh = null)
      })), wh
    }

    function mh(hh, bh, xh, Vh) {
      const kh = (0, nh.d)(hh, xh);
      if (kh) return kh;
      try {
        return bh(xh, Vh).url
      } catch {
        return Bh(6823)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
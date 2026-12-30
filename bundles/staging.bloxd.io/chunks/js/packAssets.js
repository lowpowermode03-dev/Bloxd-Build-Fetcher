export const id = 63;
export const ids = [63, 301];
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
  },
  66668: (ww, dw, xw) => {
    xw.d(dw, {
      packAssets: () => nw
    });
    var sw = xw(3246),
      Kw = xw(3236),
      ow = xw(6749),
      vw = xw(40151),
      Ow = xw(6790),
      Ww = xw(6820);

    function Sw(ww, dw, xw, sw) {
      const Kw = `${(0,Ow.b)(ww,dw)}|sheets${xw}`;
      return sw === Ww.c ? Kw : `${Kw}|layers${sw}`
    }
    var Cw = xw(6822),
      Hw = xw(6728),
      bw = xw(6722),
      mw = xw(6798);
    var Dw = xw(55959);
    const Yw = 256;
    let tw = null,
      Mw = null;

    function nw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ww.c;
      if ((null === (dw = tw) || void 0 === dw ? void 0 : dw.pack) === ww.pack && tw.maxLayerWidth === xw) return tw.assets;
      const nw = (0, Dw.d)(ww.pack, (0, Dw.g)(ww));
      if (null === nw || !(0, Kw.g)(nw)) return Promise.resolve(null);
      const Iw = async function(ww, dw, xw) {
        var Dw;
        const tw = null !== (Dw = ww.textureOverrides) && void 0 !== Dw ? Dw : {},
          {
            id: nw,
            version: Iw
          } = ww.metaData,
          Nw = dw && nw !== sw.r.CUSTOM,
          Pw = {};
        Nw && (Mw = Pw);
        let yw, Ew, fw = Nw ? await async function(ww, dw, xw, sw) {
          const Kw = Sw(ww, dw, xw, Ww.c),
            ow = Sw(ww, dw, xw, sw),
            vw = await (0, Ow.i)((ww => ww === Kw || ww === ow));
          return null !== vw && (sw === Ww.c || vw.blockAtlasWidth <= sw) ? vw : null
        }(nw, Iw, Yw, xw): null;
        if (null === fw) {
          const {
            blockMetadata: ww,
            getDefaultTexture: dw,
            textureNameToIndex: ow
          } = await (0, Kw.i)(), vw = (0, Hw.c)(ww, ((ww, xw) => ({
            url: Vw(tw, dw, ww, "block" === xw ? bw.f.BLOCK : bw.f.ITEM)
          }))), Ww = await
          function(ww, dw, xw, sw, Kw, ow) {
            return (0, mw.c)((vw => vw.WasmTextureWorker.generateRequired(ww, dw, xw, sw, Kw, ow)))
          }(ww, ow, vw, nw === sw.c, xw, Yw), Cw = Ww.assets;
          fw = {
            ...Cw,
            averageColors: {}
          }, yw = Ww.averageColors(), Nw && (Ew = yw.then((async ww => {
            null !== ww && Mw === Pw && await
            function(ww, dw, xw, sw, Kw) {
              return (0, Ow.n)(Sw(ww, dw, sw, Kw), xw)
            }(nw, Iw, {
              ...Cw,
              averageColors: ww
            }, Yw, Ww.layerCap)
          })))
        }
        return function(ww, dw) {
          var xw, sw;
          let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Ww = ww.averageColors, 0 === Object.keys(null !== Ww && void 0 !== Ww ? Ww : {}).length ? null : ww.averageColors)),
            Ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Ww;
          const Sw = null !== (xw = dw.textureOverrides) && void 0 !== xw ? xw : {},
            Hw = null !== (sw = dw.modelOverrides) && void 0 !== sw ? sw : {},
            bw = 0 === Object.keys(Hw).length ? {} : (0, vw.refusedPackModels)((0, vw.packDisplayName)(dw.metaData), Hw, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: mw,
              rotatedBlockTextures: Dw
            } = ww,
            Yw = (0, ow.d)((ww => void 0 === bw[ww] && Hw[ww] || null)),
            tw = ww => {
              var dw, xw;
              return null !== (dw = null !== (xw = mw[ww]) && void 0 !== xw ? xw : Dw[ww]) && void 0 !== dw ? dw : null
            };
          return {
            terrain: {
              atlasSheets: ww.blockAtlasArr,
              texture: tw
            },
            sheetPixels: [...ww.blockAtlasPixels],
            heldUntil: Ow,
            sheetLayout: ww.imagesPerAtlas,
            sheetWidth: ww.blockAtlasWidth,
            armourAtlasUrl: ww.armourAtlas,
            texture: ww => {
              var dw, xw;
              return null !== (dw = null !== (xw = tw(ww)) && void 0 !== xw ? xw : (0, Cw.g)(Sw, ww)) && void 0 !== dw ? dw : null
            },
            model: Yw,
            averageColours: Kw
          }
        }(fw, ww, yw, Ew)
      }(nw, null === ww.gameSource, xw), Nw = {
        pack: ww.pack,
        maxLayerWidth: xw,
        assets: Iw
      };
      return tw = Nw, Iw.catch((() => {
        tw === Nw && (tw = null)
      })), Iw
    }

    function Vw(ww, dw, sw, Kw) {
      const ow = (0, Cw.d)(ww, sw);
      if (ow) return ow;
      try {
        return dw(sw, Kw).url
      } catch {
        return xw(6886)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
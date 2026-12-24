export const id = 62;
export const ids = [62, 298];
export const modules = {
  39548: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      packDisplayName: () => Xi,
      packModelMessage: () => Qi,
      packModelSummary: () => Yi,
      refusedPackModels: () => zi
    });
    var ei = Ui(6510),
      Ri = Ui(6513);
    const Wi = "DRACO",
      mi = 0,
      li = 1,
      Gi = 0,
      Ii = 1,
      vi = 32768;

    function Si(ii) {
      const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
      let Ui = 0;
      const ei = () => {
          if (Ui >= ii.byteLength) throw new RangeError("past the stream");
          return ii[Ui++]
        },
        Ri = () => {
          if (Ui + 4 > ii.byteLength) throw new RangeError("past the stream");
          const ei = ui.getUint32(Ui, !0);
          return Ui += 4, ei
        },
        Si = () => {
          let ii = 0;
          for (let ui = 0; ui < 35; ui += 7) {
            const Ui = ei();
            if (ii += (127 & Ui) * 2 ** ui, 0 === (128 & Ui)) return ii
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ii = 0; ii < Wi.length; ii++)
          if (ei() !== Wi.charCodeAt(ii)) return null;
        const ui = ei(),
          Pi = ei(),
          Di = ei(),
          Zi = ei(),
          Xi = ei() | ei() << 8;
        if (2 !== ui) return null;
        0 !== (Xi & vi) && function(ii, ui, Ui) {
          const ei = () => {
              ui(Ui())
            },
            Ri = () => {
              let Ui = 1,
                Ri = !0;
              for (; Ui > 0;) {
                Ui--, Ri || ei(), Ri = !1;
                const Wi = ii();
                for (let Ui = 0; Ui < Wi; Ui++) ei(), ui(ii());
                Ui += ii()
              }
            },
            Wi = ii();
          for (let mi = 0; mi < Wi; mi++) ii(), Ri();
          Ri()
        }(Si, (ui => {
          if (Ui + ui > ii.byteLength) throw new RangeError("past the stream");
          Ui += ui
        }), ei);
        const Qi = Pi < 2 ? Ri : Si;
        if (Di === mi) return {
          faces: 0,
          vertices: Ri(),
          minor: Pi
        };
        if (Di !== li) return null;
        if (Zi === Gi) {
          return {
            faces: Qi(),
            vertices: Qi(),
            minor: Pi
          }
        }
        if (Zi !== Ii) return null;
        ei(), Pi < 2 && Si();
        const zi = Si();
        return {
          faces: Si(),
          vertices: zi,
          minor: Pi
        }
      } catch {
        return null
      }
    }

    function Pi(ii, ui, Ui) {
      var ei, Ri;
      if (null === (ei = null === (Ri = ii.extensionsUsed) || void 0 === Ri ? void 0 : Ri.includes("KHR_draco_mesh_compression")) || void 0 === ei || !ei) return null;
      for (const Xi of null !== (Wi = ii.meshes) && void 0 !== Wi ? Wi : []) {
        var Wi;
        for (const ei of Xi.primitives) {
          var mi, li, Gi, Ii, vi, Pi;
          const Ri = null === (mi = ei.extensions) || void 0 === mi ? void 0 : mi.KHR_draco_mesh_compression;
          if ("object" !== typeof Ri || null === Ri) continue;
          const Wi = null === (li = ii.bufferViews) || void 0 === li ? void 0 : li[Ri.bufferView];
          if (null === ui || void 0 === Wi) return Di;
          const Xi = null !== (Gi = Wi.byteOffset) && void 0 !== Gi ? Gi : 0,
            Qi = Si(ui.subarray(Xi, Xi + Wi.byteLength));
          if (null === Qi && !Ui) continue;
          const zi = null !== (Ii = ii.accessors) && void 0 !== Ii ? Ii : [],
            Yi = null === (vi = zi[ei.attributes.POSITION]) || void 0 === vi ? void 0 : vi.count,
            di = void 0 === ei.indices ? 0 : null === (Pi = zi[ei.indices]) || void 0 === Pi ? void 0 : Pi.count;
          if (null === Qi || void 0 === Yi || void 0 === di || 3 * Qi.faces !== di || Qi.vertices > Yi) return Di;
          if (Ui && Qi.minor < 2) return Zi
        }
      }
      return null
    }
    const Di = "has a Draco stream whose counts don't match its accessors",
      Zi = "has a Draco stream too old to decode: export it again";

    function Xi(ii) {
      var ui;
      return null !== (ui = ii.name) && void 0 !== ui ? ui : ii.fromFolderName || ii.id
    }

    function Qi(ii, ui, Ui) {
      return `Texture pack "${ii}": model "${ui}" was not loaded because it ${Ui}. The default model is used instead.`
    }

    function zi(ii, ui, Ui) {
      let {
        strictDraco: Wi = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const mi = {};
      for (const [li, Gi] of Object.entries(ui)) {
        let ui;
        if (Gi.startsWith("data:")) try {
          const ii = new Uint8Array((0, Ri.n)(Gi));
          if (ui = (0, ei.b)(ii), null === ui) {
            const {
              json: Ui,
              bin: ei
            } = (0, Ri.u)(ii);
            ui = Pi(Ui, ei, Wi)
          }
        } catch {
          ui = "is not a binary glTF 2.0 file"
        } else ui = "loads data from outside the file";
        ui && (mi[li] = ui, Ui && console.warn(Qi(ii, li, ui)))
      }
      return mi
    }

    function Yi(ii, ui) {
      const Ui = Object.keys(ui);
      if (0 === Ui.length) return null;
      if (1 === Ui.length) return Qi(ii, Ui[0], ui[Ui[0]]);
      const ei = Ui.map((ii => `"${ii}" ${ui[ii]}`)).join("; ");
      return `Texture pack "${ii}": ${Ui.length} models were not loaded (${ei}). The default models are used instead.`
    }
  },
  66351: (ii, ui, Ui) => {
    Ui.d(ui, {
      packAssets: () => Yi
    });
    var ei = Ui(3057),
      Ri = Ui(3045),
      Wi = Ui(6506),
      mi = Ui(39548),
      li = Ui(6536),
      Gi = Ui(6561);

    function Ii(ii, ui, Ui, ei) {
      const Ri = `${(0,li.b)(ii,ui)}|sheets${Ui}`;
      return ei === Gi.e ? Ri : `${Ri}|layers${ei}`
    }
    var vi = Ui(6566),
      Si = Ui(6484),
      Pi = Ui(6473),
      Di = Ui(6541);
    var Zi = Ui(55555);
    const Xi = 256;
    let Qi = null,
      zi = null;

    function Yi(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gi.e;
      if ((null === (ui = Qi) || void 0 === ui ? void 0 : ui.pack) === ii.pack && Qi.maxLayerWidth === Ui) return Qi.assets;
      const Yi = (0, Zi.d)(ii.pack, (0, Zi.h)(ii));
      if (null === Yi || !(0, Ri.j)(Yi)) return Promise.resolve(null);
      const si = async function(ii, ui, Ui) {
        var Zi;
        const Qi = null !== (Zi = ii.textureOverrides) && void 0 !== Zi ? Zi : {},
          {
            id: Yi,
            version: si
          } = ii.metaData,
          Oi = ui && Yi !== ei.m.CUSTOM,
          ti = {};
        Oi && (zi = ti);
        let Ti, qi, gi = Oi ? await async function(ii, ui, Ui, ei) {
          const Ri = Ii(ii, ui, Ui, Gi.e),
            Wi = Ii(ii, ui, Ui, ei),
            mi = await (0, li.h)((ii => ii === Ri || ii === Wi));
          return null !== mi && (ei === Gi.e || mi.blockAtlasWidth <= ei) ? mi : null
        }(Yi, si, Xi, Ui): null;
        if (null === gi) {
          const {
            blockMetadata: ii,
            getDefaultTexture: ui,
            textureNameToIndex: Wi
          } = await (0, Ri.l)(), mi = (0, Si.d)(ii, ((ii, Ui) => ({
            url: di(Qi, ui, ii, "block" === Ui ? Pi.h.BLOCK : Pi.h.ITEM)
          }))), Gi = await
          function(ii, ui, Ui, ei, Ri, Wi) {
            return (0, Di.e)((mi => mi.WasmTextureWorker.generateRequired(ii, ui, Ui, ei, Ri, Wi)))
          }(ii, Wi, mi, Yi === ei.c, Ui, Xi), vi = Gi.assets;
          gi = {
            ...vi,
            averageColors: {}
          }, Ti = Gi.averageColors(), Oi && (qi = Ti.then((async ii => {
            null !== ii && zi === ti && await
            function(ii, ui, Ui, ei, Ri) {
              return (0, li.j)(Ii(ii, ui, ei, Ri), Ui)
            }(Yi, si, {
              ...vi,
              averageColors: ii
            }, Xi, Gi.layerCap)
          })))
        }
        return function(ii, ui) {
          var Ui, ei;
          let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Gi = ii.averageColors, 0 === Object.keys(null !== Gi && void 0 !== Gi ? Gi : {}).length ? null : ii.averageColors)),
            li = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Gi;
          const Ii = null !== (Ui = ui.textureOverrides) && void 0 !== Ui ? Ui : {},
            Si = null !== (ei = ui.modelOverrides) && void 0 !== ei ? ei : {},
            Pi = 0 === Object.keys(Si).length ? {} : (0, mi.refusedPackModels)((0, mi.packDisplayName)(ui.metaData), Si, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Di,
              rotatedBlockTextures: Zi
            } = ii,
            Xi = (0, Wi.e)((ii => void 0 === Pi[ii] && Si[ii] || null)),
            Qi = ii => {
              var ui, Ui;
              return null !== (ui = null !== (Ui = Di[ii]) && void 0 !== Ui ? Ui : Zi[ii]) && void 0 !== ui ? ui : null
            };
          return {
            terrain: {
              atlasSheets: ii.blockAtlasArr,
              texture: Qi
            },
            sheetPixels: [...ii.blockAtlasPixels],
            heldUntil: li,
            sheetLayout: ii.imagesPerAtlas,
            sheetWidth: ii.blockAtlasWidth,
            armourAtlasUrl: ii.armourAtlas,
            texture: ii => {
              var ui, Ui;
              return null !== (ui = null !== (Ui = Qi(ii)) && void 0 !== Ui ? Ui : (0, vi.c)(Ii, ii)) && void 0 !== ui ? ui : null
            },
            model: Xi,
            averageColours: Ri
          }
        }(gi, ii, Ti, qi)
      }(Yi, null === ii.gameSource, Ui), Oi = {
        pack: ii.pack,
        maxLayerWidth: Ui,
        assets: si
      };
      return Qi = Oi, si.catch((() => {
        Qi === Oi && (Qi = null)
      })), si
    }

    function di(ii, ui, ei, Ri) {
      const Wi = (0, vi.b)(ii, ei);
      if (Wi) return Wi;
      try {
        return ui(ei, Ri).url
      } catch {
        return Ui(6618)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
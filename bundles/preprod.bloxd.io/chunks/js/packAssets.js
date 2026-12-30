export const id = 63;
export const ids = [63, 303];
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
  },
  66814: (mm, xm, Qm) => {
    Qm.d(xm, {
      packAssets: () => Pm
    });
    var am = Qm(3154),
      Xm = Qm(3132),
      Om = Qm(6850),
      nm = Qm(39997),
      gm = Qm(6884),
      Ym = Qm(6919);

    function cm(mm, xm, Qm, am) {
      const Xm = `${(0,gm.d)(mm,xm)}|sheets${Qm}`;
      return am === Ym.c ? Xm : `${Xm}|layers${am}`
    }
    var Km = Qm(6923),
      ym = Qm(6828),
      em = Qm(6818),
      Fm = Qm(6889);
    var bm = Qm(55936);
    const Vm = 256;
    let Dm = null,
      um = null;

    function Pm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym.c;
      if ((null === (xm = Dm) || void 0 === xm ? void 0 : xm.pack) === mm.pack && Dm.maxLayerWidth === Qm) return Dm.assets;
      const Pm = (0, bm.e)(mm.pack, (0, bm.g)(mm));
      if (null === Pm || !(0, Xm.g)(Pm)) return Promise.resolve(null);
      const Jm = async function(mm, xm, Qm) {
        var bm;
        const Dm = null !== (bm = mm.textureOverrides) && void 0 !== bm ? bm : {},
          {
            id: Pm,
            version: Jm
          } = mm.metaData,
          Am = xm && Pm !== am.r.CUSTOM,
          Zm = {};
        Am && (um = Zm);
        let km, om, Sm = Am ? await async function(mm, xm, Qm, am) {
          const Xm = cm(mm, xm, Qm, Ym.c),
            Om = cm(mm, xm, Qm, am),
            nm = await (0, gm.i)((mm => mm === Xm || mm === Om));
          return null !== nm && (am === Ym.c || nm.blockAtlasWidth <= am) ? nm : null
        }(Pm, Jm, Vm, Qm): null;
        if (null === Sm) {
          const {
            blockMetadata: mm,
            getDefaultTexture: xm,
            textureNameToIndex: Om
          } = await (0, Xm.l)(), nm = (0, ym.c)(mm, ((mm, Qm) => ({
            url: tm(Dm, xm, mm, "block" === Qm ? em.g.BLOCK : em.g.ITEM)
          }))), Ym = await
          function(mm, xm, Qm, am, Xm, Om) {
            return (0, Fm.e)((nm => nm.WasmTextureWorker.generateRequired(mm, xm, Qm, am, Xm, Om)))
          }(mm, Om, nm, Pm === am.e, Qm, Vm), Km = Ym.assets;
          Sm = {
            ...Km,
            averageColors: {}
          }, km = Ym.averageColors(), Am && (om = km.then((async mm => {
            null !== mm && um === Zm && await
            function(mm, xm, Qm, am, Xm) {
              return (0, gm.o)(cm(mm, xm, am, Xm), Qm)
            }(Pm, Jm, {
              ...Km,
              averageColors: mm
            }, Vm, Ym.layerCap)
          })))
        }
        return function(mm, xm) {
          var Qm, am;
          let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Ym = mm.averageColors, 0 === Object.keys(null !== Ym && void 0 !== Ym ? Ym : {}).length ? null : mm.averageColors)),
            gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Ym;
          const cm = null !== (Qm = xm.textureOverrides) && void 0 !== Qm ? Qm : {},
            ym = null !== (am = xm.modelOverrides) && void 0 !== am ? am : {},
            em = 0 === Object.keys(ym).length ? {} : (0, nm.refusedPackModels)((0, nm.packDisplayName)(xm.metaData), ym, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Fm,
              rotatedBlockTextures: bm
            } = mm,
            Vm = (0, Om.b)((mm => void 0 === em[mm] && ym[mm] || null)),
            Dm = mm => {
              var xm, Qm;
              return null !== (xm = null !== (Qm = Fm[mm]) && void 0 !== Qm ? Qm : bm[mm]) && void 0 !== xm ? xm : null
            };
          return {
            terrain: {
              atlasSheets: mm.blockAtlasArr,
              texture: Dm
            },
            sheetPixels: [...mm.blockAtlasPixels],
            heldUntil: gm,
            sheetLayout: mm.imagesPerAtlas,
            sheetWidth: mm.blockAtlasWidth,
            armourAtlasUrl: mm.armourAtlas,
            texture: mm => {
              var xm, Qm;
              return null !== (xm = null !== (Qm = Dm(mm)) && void 0 !== Qm ? Qm : (0, Km.f)(cm, mm)) && void 0 !== xm ? xm : null
            },
            model: Vm,
            averageColours: Xm
          }
        }(Sm, mm, km, om)
      }(Pm, null === mm.gameSource, Qm), Am = {
        pack: mm.pack,
        maxLayerWidth: Qm,
        assets: Jm
      };
      return Dm = Am, Jm.catch((() => {
        Dm === Am && (Dm = null)
      })), Jm
    }

    function tm(mm, xm, am, Xm) {
      const Om = (0, Km.d)(mm, am);
      if (Om) return Om;
      try {
        return xm(am, Xm).url
      } catch {
        return Qm(6974)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
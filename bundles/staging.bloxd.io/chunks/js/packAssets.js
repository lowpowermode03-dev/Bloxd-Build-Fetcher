export const id = 63;
export const ids = [63, 301];
export const modules = {
  40295: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      packDisplayName: () => Rm,
      packModelMessage: () => lm,
      packModelSummary: () => Nm,
      refusedPackModels: () => Im
    });
    var dm = Um(6797),
      xm = Um(6801);
    const Am = "DRACO",
      Dm = 0,
      Bm = 1,
      Pm = 0,
      Lm = 1,
      Fm = 32768;

    function hm(mm) {
      const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      let Um = 0;
      const dm = () => {
          if (Um >= mm.byteLength) throw new RangeError("past the stream");
          return mm[Um++]
        },
        xm = () => {
          if (Um + 4 > mm.byteLength) throw new RangeError("past the stream");
          const dm = Hm.getUint32(Um, !0);
          return Um += 4, dm
        },
        hm = () => {
          let mm = 0;
          for (let Hm = 0; Hm < 35; Hm += 7) {
            const Um = dm();
            if (mm += (127 & Um) * 2 ** Hm, 0 === (128 & Um)) return mm
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let mm = 0; mm < Am.length; mm++)
          if (dm() !== Am.charCodeAt(mm)) return null;
        const Hm = dm(),
          bm = dm(),
          am = dm(),
          km = dm(),
          Rm = dm() | dm() << 8;
        if (2 !== Hm) return null;
        0 !== (Rm & Fm) && function(mm, Hm, Um) {
          const dm = () => {
              Hm(Um())
            },
            xm = () => {
              let Um = 1,
                xm = !0;
              for (; Um > 0;) {
                Um--, xm || dm(), xm = !1;
                const Am = mm();
                for (let Um = 0; Um < Am; Um++) dm(), Hm(mm());
                Um += mm()
              }
            },
            Am = mm();
          for (let Dm = 0; Dm < Am; Dm++) mm(), xm();
          xm()
        }(hm, (Hm => {
          if (Um + Hm > mm.byteLength) throw new RangeError("past the stream");
          Um += Hm
        }), dm);
        const lm = bm < 2 ? xm : hm;
        if (am === Dm) return {
          faces: 0,
          vertices: xm(),
          minor: bm
        };
        if (am !== Bm) return null;
        if (km === Pm) {
          return {
            faces: lm(),
            vertices: lm(),
            minor: bm
          }
        }
        if (km !== Lm) return null;
        dm(), bm < 2 && hm();
        const Im = hm();
        return {
          faces: hm(),
          vertices: Im,
          minor: bm
        }
      } catch {
        return null
      }
    }

    function bm(mm, Hm, Um) {
      var dm, xm;
      if (null === (dm = null === (xm = mm.extensionsUsed) || void 0 === xm ? void 0 : xm.includes("KHR_draco_mesh_compression")) || void 0 === dm || !dm) return null;
      for (const Rm of null !== (Am = mm.meshes) && void 0 !== Am ? Am : []) {
        var Am;
        for (const dm of Rm.primitives) {
          var Dm, Bm, Pm, Lm, Fm, bm;
          const xm = null === (Dm = dm.extensions) || void 0 === Dm ? void 0 : Dm.KHR_draco_mesh_compression;
          if ("object" !== typeof xm || null === xm) continue;
          const Am = null === (Bm = mm.bufferViews) || void 0 === Bm ? void 0 : Bm[xm.bufferView];
          if (null === Hm || void 0 === Am) return am;
          const Rm = null !== (Pm = Am.byteOffset) && void 0 !== Pm ? Pm : 0,
            lm = hm(Hm.subarray(Rm, Rm + Am.byteLength));
          if (null === lm && !Um) continue;
          const Im = null !== (Lm = mm.accessors) && void 0 !== Lm ? Lm : [],
            Nm = null === (Fm = Im[dm.attributes.POSITION]) || void 0 === Fm ? void 0 : Fm.count,
            sm = void 0 === dm.indices ? 0 : null === (bm = Im[dm.indices]) || void 0 === bm ? void 0 : bm.count;
          if (null === lm || void 0 === Nm || void 0 === sm || 3 * lm.faces !== sm || lm.vertices > Nm) return am;
          if (Um && lm.minor < 2) return km
        }
      }
      return null
    }
    const am = "has a Draco stream whose counts don't match its accessors",
      km = "has a Draco stream too old to decode: export it again";

    function Rm(mm) {
      var Hm;
      return null !== (Hm = mm.name) && void 0 !== Hm ? Hm : mm.fromFolderName || mm.id
    }

    function lm(mm, Hm, Um) {
      return `Texture pack "${mm}": model "${Hm}" was not loaded because it ${Um}. The default model is used instead.`
    }

    function Im(mm, Hm, Um) {
      let {
        strictDraco: Am = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Dm = {};
      for (const [Bm, Pm] of Object.entries(Hm)) {
        let Hm;
        if (Pm.startsWith("data:")) try {
          const mm = new Uint8Array((0, xm.m)(Pm));
          if (Hm = (0, dm.b)(mm), null === Hm) {
            const {
              json: Um,
              bin: dm
            } = (0, xm.q)(mm);
            Hm = bm(Um, dm, Am)
          }
        } catch {
          Hm = "is not a binary glTF 2.0 file"
        } else Hm = "loads data from outside the file";
        Hm && (Dm[Bm] = Hm, Um && console.warn(lm(mm, Bm, Hm)))
      }
      return Dm
    }

    function Nm(mm, Hm) {
      const Um = Object.keys(Hm);
      if (0 === Um.length) return null;
      if (1 === Um.length) return lm(mm, Um[0], Hm[Um[0]]);
      const dm = Um.map((mm => `"${mm}" ${Hm[mm]}`)).join("; ");
      return `Texture pack "${mm}": ${Um.length} models were not loaded (${dm}). The default models are used instead.`
    }
  },
  67052: (mm, Hm, Um) => {
    Um.d(Hm, {
      packAssets: () => Nm
    });
    var dm = Um(3181),
      xm = Um(3166),
      Am = Um(6791),
      Dm = Um(40295),
      Bm = Um(6826),
      Pm = Um(6859);

    function Lm(mm, Hm, Um, dm) {
      const xm = `${(0,Bm.e)(mm,Hm)}|sheets${Um}`;
      return dm === Pm.e ? xm : `${xm}|layers${dm}`
    }
    var Fm = Um(6864),
      hm = Um(6776),
      bm = Um(6764),
      am = Um(6833);
    var km = Um(56188);
    const Rm = 256;
    let lm = null,
      Im = null;

    function Nm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm.e;
      if ((null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.pack) === mm.pack && lm.maxLayerWidth === Um) return lm.assets;
      const Nm = (0, km.i)(mm.pack, (0, km.o)(mm));
      if (null === Nm || !(0, xm.h)(Nm)) return Promise.resolve(null);
      const pm = async function(mm, Hm, Um) {
        var km;
        const lm = null !== (km = mm.textureOverrides) && void 0 !== km ? km : {},
          {
            id: Nm,
            version: pm
          } = mm.metaData,
          Mm = Hm && Nm !== dm.n.CUSTOM,
          Km = {};
        Mm && (Im = Km);
        let Qm, qm, cm = Mm ? await async function(mm, Hm, Um, dm) {
          const xm = Lm(mm, Hm, Um, Pm.e),
            Am = Lm(mm, Hm, Um, dm),
            Dm = await (0, Bm.g)((mm => mm === xm || mm === Am));
          return null !== Dm && (dm === Pm.e || Dm.blockAtlasWidth <= dm) ? Dm : null
        }(Nm, pm, Rm, Um): null;
        if (null === cm) {
          const {
            blockMetadata: mm,
            getDefaultTexture: Hm,
            textureNameToIndex: Am
          } = await (0, xm.m)(), Dm = (0, hm.c)(mm, ((mm, Um) => ({
            url: sm(lm, Hm, mm, "block" === Um ? bm.h.BLOCK : bm.h.ITEM)
          }))), Pm = await
          function(mm, Hm, Um, dm, xm, Am) {
            return (0, am.e)((Dm => Dm.WasmTextureWorker.generateRequired(mm, Hm, Um, dm, xm, Am)))
          }(mm, Am, Dm, Nm === dm.e, Um, Rm), Fm = Pm.assets;
          cm = {
            ...Fm,
            averageColors: {}
          }, Qm = Pm.averageColors(), Mm && (qm = Qm.then((async mm => {
            null !== mm && Im === Km && await
            function(mm, Hm, Um, dm, xm) {
              return (0, Bm.n)(Lm(mm, Hm, dm, xm), Um)
            }(Nm, pm, {
              ...Fm,
              averageColors: mm
            }, Rm, Pm.layerCap)
          })))
        }
        return function(mm, Hm) {
          var Um, dm;
          let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Pm = mm.averageColors, 0 === Object.keys(null !== Pm && void 0 !== Pm ? Pm : {}).length ? null : mm.averageColors)),
            Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Pm;
          const Lm = null !== (Um = Hm.textureOverrides) && void 0 !== Um ? Um : {},
            hm = null !== (dm = Hm.modelOverrides) && void 0 !== dm ? dm : {},
            bm = 0 === Object.keys(hm).length ? {} : (0, Dm.refusedPackModels)((0, Dm.packDisplayName)(Hm.metaData), hm, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: am,
              rotatedBlockTextures: km
            } = mm,
            Rm = (0, Am.b)((mm => void 0 === bm[mm] && hm[mm] || null)),
            lm = mm => {
              var Hm, Um;
              return null !== (Hm = null !== (Um = am[mm]) && void 0 !== Um ? Um : km[mm]) && void 0 !== Hm ? Hm : null
            };
          return {
            terrain: {
              atlasSheets: mm.blockAtlasArr,
              texture: lm
            },
            sheetPixels: [...mm.blockAtlasPixels],
            heldUntil: Bm,
            sheetLayout: mm.imagesPerAtlas,
            sheetWidth: mm.blockAtlasWidth,
            armourAtlasUrl: mm.armourAtlas,
            texture: mm => {
              var Hm, Um;
              return null !== (Hm = null !== (Um = lm(mm)) && void 0 !== Um ? Um : (0, Fm.g)(Lm, mm)) && void 0 !== Hm ? Hm : null
            },
            model: Rm,
            averageColours: xm
          }
        }(cm, mm, Qm, qm)
      }(Nm, null === mm.gameSource, Um), Mm = {
        pack: mm.pack,
        maxLayerWidth: Um,
        assets: pm
      };
      return lm = Mm, pm.catch((() => {
        lm === Mm && (lm = null)
      })), pm
    }

    function sm(mm, Hm, dm, xm) {
      const Am = (0, Fm.c)(mm, dm);
      if (Am) return Am;
      try {
        return Hm(dm, xm).url
      } catch {
        return Um(6918)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
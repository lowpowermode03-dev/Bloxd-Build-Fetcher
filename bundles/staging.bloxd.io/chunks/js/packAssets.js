export const id = 62;
export const ids = [62, 298];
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
  },
  66206: (tt, rt, Bt) => {
    Bt.d(rt, {
      packAssets: () => Kt
    });
    var kt = Bt(3013),
      St = Bt(2998),
      Nt = Bt(6339),
      gt = Bt(39605),
      Lt = Bt(6380),
      Yt = Bt(6406);

    function Dt(tt, rt, Bt, kt) {
      const St = `${(0,Lt.d)(tt,rt)}|sheets${Bt}`;
      return kt === Yt.e ? St : `${St}|layers${kt}`
    }
    var dt = Bt(6413),
      xt = Bt(6325),
      nt = Bt(6317),
      Ut = Bt(6389);
    var Mt = Bt(55430);
    const it = 256;
    let Wt = null,
      ft = null;

    function Kt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt.e;
      if ((null === (rt = Wt) || void 0 === rt ? void 0 : rt.pack) === tt.pack && Wt.maxLayerWidth === Bt) return Wt.assets;
      const Kt = (0, Mt.f)(tt.pack, (0, Mt.k)(tt));
      if (null === Kt || !(0, St.j)(Kt)) return Promise.resolve(null);
      const Xt = async function(tt, rt, Bt) {
        var Mt;
        const Wt = null !== (Mt = tt.textureOverrides) && void 0 !== Mt ? Mt : {},
          {
            id: Kt,
            version: Xt
          } = tt.metaData,
          Qt = rt && Kt !== kt.t.CUSTOM,
          wt = {};
        Qt && (ft = wt);
        let ht, Ot, jt = Qt ? await async function(tt, rt, Bt, kt) {
          const St = Dt(tt, rt, Bt, Yt.e),
            Nt = Dt(tt, rt, Bt, kt),
            gt = await (0, Lt.h)((tt => tt === St || tt === Nt));
          return null !== gt && (kt === Yt.e || gt.blockAtlasWidth <= kt) ? gt : null
        }(Kt, Xt, it, Bt): null;
        if (null === jt) {
          const {
            blockMetadata: tt,
            getDefaultTexture: rt,
            textureNameToIndex: Nt
          } = await (0, St.o)(), gt = (0, xt.b)(tt, ((tt, Bt) => ({
            url: Zt(Wt, rt, tt, "block" === Bt ? nt.f.BLOCK : nt.f.ITEM)
          }))), Yt = await
          function(tt, rt, Bt, kt, St, Nt) {
            return (0, Ut.c)((gt => gt.WasmTextureWorker.generateRequired(tt, rt, Bt, kt, St, Nt)))
          }(tt, Nt, gt, Kt === kt.d, Bt, it), dt = Yt.assets;
          jt = {
            ...dt,
            averageColors: {}
          }, ht = Yt.averageColors(), Qt && (Ot = ht.then((async tt => {
            null !== tt && ft === wt && await
            function(tt, rt, Bt, kt, St) {
              return (0, Lt.j)(Dt(tt, rt, kt, St), Bt)
            }(Kt, Xt, {
              ...dt,
              averageColors: tt
            }, it, Yt.layerCap)
          })))
        }
        return function(tt, rt) {
          var Bt, kt;
          let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Yt = tt.averageColors, 0 === Object.keys(null !== Yt && void 0 !== Yt ? Yt : {}).length ? null : tt.averageColors)),
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Yt;
          const Dt = null !== (Bt = rt.textureOverrides) && void 0 !== Bt ? Bt : {},
            xt = null !== (kt = rt.modelOverrides) && void 0 !== kt ? kt : {},
            nt = 0 === Object.keys(xt).length ? {} : (0, gt.refusedPackModels)((0, gt.packDisplayName)(rt.metaData), xt, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Ut,
              rotatedBlockTextures: Mt
            } = tt,
            it = (0, Nt.b)((tt => void 0 === nt[tt] && xt[tt] || null)),
            Wt = tt => {
              var rt, Bt;
              return null !== (rt = null !== (Bt = Ut[tt]) && void 0 !== Bt ? Bt : Mt[tt]) && void 0 !== rt ? rt : null
            };
          return {
            terrain: {
              atlasSheets: tt.blockAtlasArr,
              texture: Wt
            },
            sheetPixels: [...tt.blockAtlasPixels],
            heldUntil: Lt,
            sheetLayout: tt.imagesPerAtlas,
            sheetWidth: tt.blockAtlasWidth,
            armourAtlasUrl: tt.armourAtlas,
            texture: tt => {
              var rt, Bt;
              return null !== (rt = null !== (Bt = Wt(tt)) && void 0 !== Bt ? Bt : (0, dt.f)(Dt, tt)) && void 0 !== rt ? rt : null
            },
            model: it,
            averageColours: St
          }
        }(jt, tt, ht, Ot)
      }(Kt, null === tt.gameSource, Bt), Qt = {
        pack: tt.pack,
        maxLayerWidth: Bt,
        assets: Xt
      };
      return Wt = Qt, Xt.catch((() => {
        Wt === Qt && (Wt = null)
      })), Xt
    }

    function Zt(tt, rt, kt, St) {
      const Nt = (0, dt.b)(tt, kt);
      if (Nt) return Nt;
      try {
        return rt(kt, St).url
      } catch {
        return Bt(6459)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
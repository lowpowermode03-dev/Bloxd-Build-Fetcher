export const id = 61;
export const ids = [61, 298];
export const modules = {
  39384: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      packDisplayName: () => Xk,
      packModelMessage: () => Uk,
      packModelSummary: () => lk,
      refusedPackModels: () => gk
    });
    var Qk = Gk(6192),
      hk = Gk(6199);
    const ck = "DRACO",
      xk = 0,
      Hk = 1,
      Jk = 0,
      dk = 1,
      Zk = 32768;

    function jk(kk) {
      const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Gk = 0;
      const Qk = () => {
          if (Gk >= kk.byteLength) throw new RangeError("past the stream");
          return kk[Gk++]
        },
        hk = () => {
          if (Gk + 4 > kk.byteLength) throw new RangeError("past the stream");
          const Qk = mk.getUint32(Gk, !0);
          return Gk += 4, Qk
        },
        jk = () => {
          let kk = 0;
          for (let mk = 0; mk < 35; mk += 7) {
            const Gk = Qk();
            if (kk += (127 & Gk) * 2 ** mk, 0 === (128 & Gk)) return kk
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let kk = 0; kk < ck.length; kk++)
          if (Qk() !== ck.charCodeAt(kk)) return null;
        const mk = Qk(),
          Mk = Qk(),
          nk = Qk(),
          ek = Qk(),
          Xk = Qk() | Qk() << 8;
        if (2 !== mk) return null;
        0 !== (Xk & Zk) && function(kk, mk, Gk) {
          const Qk = () => {
              mk(Gk())
            },
            hk = () => {
              let Gk = 1,
                hk = !0;
              for (; Gk > 0;) {
                Gk--, hk || Qk(), hk = !1;
                const ck = kk();
                for (let Gk = 0; Gk < ck; Gk++) Qk(), mk(kk());
                Gk += kk()
              }
            },
            ck = kk();
          for (let xk = 0; xk < ck; xk++) kk(), hk();
          hk()
        }(jk, (mk => {
          if (Gk + mk > kk.byteLength) throw new RangeError("past the stream");
          Gk += mk
        }), Qk);
        const Uk = Mk < 2 ? hk : jk;
        if (nk === xk) return {
          faces: 0,
          vertices: hk(),
          minor: Mk
        };
        if (nk !== Hk) return null;
        if (ek === Jk) {
          return {
            faces: Uk(),
            vertices: Uk(),
            minor: Mk
          }
        }
        if (ek !== dk) return null;
        Qk(), Mk < 2 && jk();
        const gk = jk();
        return {
          faces: jk(),
          vertices: gk,
          minor: Mk
        }
      } catch {
        return null
      }
    }

    function Mk(kk, mk, Gk) {
      var Qk, hk;
      if (null === (Qk = null === (hk = kk.extensionsUsed) || void 0 === hk ? void 0 : hk.includes("KHR_draco_mesh_compression")) || void 0 === Qk || !Qk) return null;
      for (const Xk of null !== (ck = kk.meshes) && void 0 !== ck ? ck : []) {
        var ck;
        for (const Qk of Xk.primitives) {
          var xk, Hk, Jk, dk, Zk, Mk;
          const hk = null === (xk = Qk.extensions) || void 0 === xk ? void 0 : xk.KHR_draco_mesh_compression;
          if ("object" !== typeof hk || null === hk) continue;
          const ck = null === (Hk = kk.bufferViews) || void 0 === Hk ? void 0 : Hk[hk.bufferView];
          if (null === mk || void 0 === ck) return nk;
          const Xk = null !== (Jk = ck.byteOffset) && void 0 !== Jk ? Jk : 0,
            Uk = jk(mk.subarray(Xk, Xk + ck.byteLength));
          if (null === Uk && !Gk) continue;
          const gk = null !== (dk = kk.accessors) && void 0 !== dk ? dk : [],
            lk = null === (Zk = gk[Qk.attributes.POSITION]) || void 0 === Zk ? void 0 : Zk.count,
            pk = void 0 === Qk.indices ? 0 : null === (Mk = gk[Qk.indices]) || void 0 === Mk ? void 0 : Mk.count;
          if (null === Uk || void 0 === lk || void 0 === pk || 3 * Uk.faces !== pk || Uk.vertices > lk) return nk;
          if (Gk && Uk.minor < 2) return ek
        }
      }
      return null
    }
    const nk = "has a Draco stream whose counts don't match its accessors",
      ek = "has a Draco stream too old to decode: export it again";

    function Xk(kk) {
      var mk;
      return null !== (mk = kk.name) && void 0 !== mk ? mk : kk.fromFolderName || kk.id
    }

    function Uk(kk, mk, Gk) {
      return `Texture pack "${kk}": model "${mk}" was not loaded because it ${Gk}. The default model is used instead.`
    }

    function gk(kk, mk, Gk) {
      let {
        strictDraco: ck = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xk = {};
      for (const [Hk, Jk] of Object.entries(mk)) {
        let mk;
        if (Jk.startsWith("data:")) try {
          const kk = new Uint8Array((0, hk.n)(Jk));
          if (mk = (0, Qk.b)(kk), null === mk) {
            const {
              json: Gk,
              bin: Qk
            } = (0, hk.r)(kk);
            mk = Mk(Gk, Qk, ck)
          }
        } catch {
          mk = "is not a binary glTF 2.0 file"
        } else mk = "loads data from outside the file";
        mk && (xk[Hk] = mk, Gk && console.warn(Uk(kk, Hk, mk)))
      }
      return xk
    }

    function lk(kk, mk) {
      const Gk = Object.keys(mk);
      if (0 === Gk.length) return null;
      if (1 === Gk.length) return Uk(kk, Gk[0], mk[Gk[0]]);
      const Qk = Gk.map((kk => `"${kk}" ${mk[kk]}`)).join("; ");
      return `Texture pack "${kk}": ${Gk.length} models were not loaded (${Qk}). The default models are used instead.`
    }
  },
  66352: (kk, mk, Gk) => {
    Gk.d(mk, {
      packAssets: () => lk
    });
    var Qk = Gk(3021),
      hk = Gk(3003),
      ck = Gk(6188),
      xk = Gk(39384),
      Hk = Gk(6232),
      Jk = Gk(6252);

    function dk(kk, mk, Gk, Qk) {
      const hk = `${(0,Hk.b)(kk,mk)}|sheets${Gk}`;
      return Qk === Jk.c ? hk : `${hk}|layers${Qk}`
    }
    var Zk = Gk(6258),
      jk = Gk(6170),
      Mk = Gk(6159),
      nk = Gk(6236);
    var ek = Gk(55380);
    const Xk = 256;
    let Uk = null,
      gk = null;

    function lk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk.c;
      if ((null === (mk = Uk) || void 0 === mk ? void 0 : mk.pack) === kk.pack && Uk.maxLayerWidth === Gk) return Uk.assets;
      const lk = (0, ek.d)(kk.pack, (0, ek.i)(kk));
      if (null === lk || !(0, hk.i)(lk)) return Promise.resolve(null);
      const qk = async function(kk, mk, Gk) {
        var ek;
        const Uk = null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
          {
            id: lk,
            version: qk
          } = kk.metaData,
          Ck = mk && lk !== Qk.o.CUSTOM,
          Rk = {};
        Ck && (gk = Rk);
        let Pk, Lk, ik = Ck ? await async function(kk, mk, Gk, Qk) {
          const hk = dk(kk, mk, Gk, Jk.c),
            ck = dk(kk, mk, Gk, Qk),
            xk = await (0, Hk.f)((kk => kk === hk || kk === ck));
          return null !== xk && (Qk === Jk.c || xk.blockAtlasWidth <= Qk) ? xk : null
        }(lk, qk, Xk, Gk): null;
        if (null === ik) {
          const {
            blockMetadata: kk,
            getDefaultTexture: mk,
            textureNameToIndex: ck
          } = await (0, hk.m)(), xk = (0, jk.c)(kk, ((kk, Gk) => ({
            url: pk(Uk, mk, kk, "block" === Gk ? Mk.f.BLOCK : Mk.f.ITEM)
          }))), Jk = await
          function(kk, mk, Gk, Qk, hk, ck) {
            return (0, nk.c)((xk => xk.WasmTextureWorker.generateRequired(kk, mk, Gk, Qk, hk, ck)))
          }(kk, ck, xk, lk === Qk.c, Gk, Xk), Zk = Jk.assets;
          ik = {
            ...Zk,
            averageColors: {}
          }, Pk = Jk.averageColors(), Ck && (Lk = Pk.then((async kk => {
            null !== kk && gk === Rk && await
            function(kk, mk, Gk, Qk, hk) {
              return (0, Hk.k)(dk(kk, mk, Qk, hk), Gk)
            }(lk, qk, {
              ...Zk,
              averageColors: kk
            }, Xk, Jk.layerCap)
          })))
        }
        return function(kk, mk) {
          var Gk, Qk;
          let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Jk = kk.averageColors, 0 === Object.keys(null !== Jk && void 0 !== Jk ? Jk : {}).length ? null : kk.averageColors)),
            Hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Jk;
          const dk = null !== (Gk = mk.textureOverrides) && void 0 !== Gk ? Gk : {},
            jk = null !== (Qk = mk.modelOverrides) && void 0 !== Qk ? Qk : {},
            Mk = 0 === Object.keys(jk).length ? {} : (0, xk.refusedPackModels)((0, xk.packDisplayName)(mk.metaData), jk, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: nk,
              rotatedBlockTextures: ek
            } = kk,
            Xk = (0, ck.c)((kk => void 0 === Mk[kk] && jk[kk] || null)),
            Uk = kk => {
              var mk, Gk;
              return null !== (mk = null !== (Gk = nk[kk]) && void 0 !== Gk ? Gk : ek[kk]) && void 0 !== mk ? mk : null
            };
          return {
            terrain: {
              atlasSheets: kk.blockAtlasArr,
              texture: Uk
            },
            sheetPixels: [...kk.blockAtlasPixels],
            heldUntil: Hk,
            sheetLayout: kk.imagesPerAtlas,
            sheetWidth: kk.blockAtlasWidth,
            armourAtlasUrl: kk.armourAtlas,
            texture: kk => {
              var mk, Gk;
              return null !== (mk = null !== (Gk = Uk(kk)) && void 0 !== Gk ? Gk : (0, Zk.i)(dk, kk)) && void 0 !== mk ? mk : null
            },
            model: Xk,
            averageColours: hk
          }
        }(ik, kk, Pk, Lk)
      }(lk, null === kk.gameSource, Gk), Ck = {
        pack: kk.pack,
        maxLayerWidth: Gk,
        assets: qk
      };
      return Uk = Ck, qk.catch((() => {
        Uk === Ck && (Uk = null)
      })), qk
    }

    function pk(kk, mk, Qk, hk) {
      const ck = (0, Zk.e)(kk, Qk);
      if (ck) return ck;
      try {
        return mk(Qk, hk).url
      } catch {
        return Gk(6305)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
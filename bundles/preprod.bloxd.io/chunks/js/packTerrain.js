export const id = 62;
export const ids = [62];
export const modules = {
  55378: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      MAX_LAYER_WIDTH: () => Zk,
      PackTextures: () => pk,
      deviceMaxLayerWidth: () => jk,
      layerWidthFor: () => ek,
      packFileUrl: () => Xk,
      packFilesOf: () => lk,
      packTerrainSources: () => Uk,
      webgl1GridColumns: () => Mk,
      webgl1LayerWidth: () => nk
    });
    var Qk = Gk(6816),
      hk = Gk(3117),
      ck = Gk(41636),
      xk = Gk(41868),
      Hk = Gk(55380),
      Jk = Gk(41863),
      dk = Gk(55384);
    const Zk = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function jk(kk) {
      return (0, hk.d)() || (0, Qk.k)() ? Math.min(Zk[kk], 64) : Zk[kk]
    }

    function Mk(kk) {
      const mk = Math.ceil(Math.log2(Math.max(1, kk)));
      return 2 ** Math.ceil(mk / 2)
    }

    function nk(kk, mk, Gk) {
      const Qk = null !== Gk && Gk > 0 ? Gk : ck.b.limits.MAX_TEXTURE_SIZE;
      return ek(Math.max(1, Math.floor(Qk / Mk(mk))), kk)
    }

    function ek(kk, mk) {
      let Gk = 1;
      for (; 2 * Gk <= Math.min(kk, mk);) Gk *= 2;
      return Gk
    }

    function Xk(kk, mk) {
      return "string" !== typeof kk || "" === kk ? null : "player" === mk || (0, Hk.b)(kk) ? kk : null
    }
    async function Uk(kk, mk, Qk) {
      const hk = await Gk.e(9).then((() => Gk(39389))),
        {
          sheetLayout: ck,
          sheetWidth: Hk
        } = kk;
      if (Hk > mk) throw new Error(`the pack's atlas is ${Hk} px wide, not within ${mk} px`);
      if (!(ck.length === hk.imagesPerAtlas.length && ck.every(((kk, mk) => kk === hk.imagesPerAtlas[mk])))) {
        const kk = `the pack's atlas is sheets of ${ck.join(", ")} layers, the built atlas's ${hk.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (ck.length < hk.imagesPerAtlas.length) throw new Error(kk);
        console.warn(kk)
      }
      return {
        atlasSheets: [],
        heldUntil: kk.heldUntil,
        texture: mk => {
          var Gk, ck, Hk;
          return null !== (Gk = null !== (ck = null !== (Hk = Xk(kk.terrain.texture(mk), Qk)) && void 0 !== Hk ? Hk : hk.animatedBlockTextures[mk]) && void 0 !== ck ? ck : hk.rotatedBlockTextures[mk]) && void 0 !== Gk ? Gk : function(kk, mk, Gk) {
            var Qk, hk;
            const ck = null !== (Qk = xk.d[kk]) && void 0 !== Qk ? Qk : null;
            return null === ck ? null : null !== (hk = Xk(mk.texture(kk), Gk)) && void 0 !== hk ? hk : ck
          }(mk, kk, Qk)
        },
        decoded: mk => {
          const Gk = (0, Jk.k)(mk);
          return null === Gk ? null : (async mk => {
            const Gk = kk.sheetPixels.at(mk);
            if (Gk) {
              kk.sheetPixels[mk] = null;
              const Qk = Hk > 0 ? Gk.byteLength / (4 * Hk) : 0;
              return {
                width: Hk,
                height: Qk,
                pixels: new Uint8Array(Gk.buffer, Gk.byteOffset, Gk.byteLength)
              }
            }
            const hk = kk.terrain.atlasSheets.at(mk);
            if (void 0 === hk) throw new Error(`the pack has no atlas sheet ${mk}`);
            const ck = Xk(hk, Qk);
            if (null === ck) throw new Error(`the pack's atlas sheet ${mk} isn't a pack file`);
            return (0, Jk.o)(ck)
          })(Gk)
        }
      }
    }
    const gk = new WeakMap;

    function lk(kk, mk) {
      if (null === kk) return null;
      let Gk = gk.get(kk);
      void 0 === Gk && (Gk = {}, gk.set(kk, Gk));
      const Qk = Gk[mk];
      if (void 0 !== Qk) return Qk;
      const {
        armourAtlasUrl: hk,
        texture: ck,
        model: xk
      } = kk, Hk = {
        armourAtlasUrl: () => Xk(hk, mk),
        textureUrl: kk => Xk(ck(kk), mk),
        modelUrl: kk => Xk(xk(kk), mk)
      };
      return Gk[mk] = Hk, Hk
    }
    class pk {
      constructor(kk) {
        this.host = kk, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (kk, mk, Qk) => {
          const {
            backend: hk
          } = this.host, ck = jk(hk);
          if ("webgl1" !== hk) return ck;
          const [xk, Hk] = await Promise.all([Gk.e(9).then((() => Gk(39389))), null !== (kk = null === (mk = (Qk = this.host).maxTextureSize) || void 0 === mk ? void 0 : mk.call(Qk)) && void 0 !== kk ? kk : null]);
          return nk(ck, xk.imagesPerAtlas.length * Math.max(0, ...xk.imagesPerAtlas), Hk)
        })().catch((kk => {
          throw this.maxWidth = null, kk
        })), this.maxWidth
      }
      files() {
        return lk(this.assets, this.owner)
      }
      start() {
        let kk = null;
        const mk = this.host.feed.subscribe((mk => {
          const Gk = ++this.latest,
            Qk = null !== mk.gameSource ? "game" : null !== kk && null !== kk.gameSource ? "join" : "page";
          kk = mk, this.host.settling(), this.assetsFor(mk).then((kk => this.apply(Gk, kk, mk, Qk).catch((kk => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", kk)
          }))), (kk => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", kk), this.settled(Gk, mk, null, {
              error: kk,
              source: Qk
            })
          }))
        }));
        return () => {
          mk(), this.latest++, this.ended = !0
        }
      }
      async apply(kk, mk, Gk, Qk) {
        const {
          host: hk
        } = this;
        if (kk !== this.latest || hk.stopped()) return;
        const ck = (0, Hk.i)(Gk);
        if (this.texturesIn(mk, ck) && 0 === this.swapping) return void this.settled(kk, Gk, lk(mk, ck));
        let xk;
        this.swapping++;
        let dk = null;
        try {
          xk = await hk.terrain.swap((kk => {
            var mk;
            hk.warn(`texture pack texture ${null!==(mk=kk.name)&&void 0!==mk?mk:"(all)"} failed`, kk.error), null !== kk.name && null === (0, Jk.k)(kk.name) || (dk = kk.error)
          }), (async () => hk.sourcesOf ? hk.sourcesOf(mk) : null === mk ? (0, Jk.m)() : Uk(mk, await this.maxLayerWidth(), ck)), {
            wholeAtlas: null !== mk,
            wanted: () => kk === this.latest
          })
        } catch (Zk) {
          return hk.warn("the texture pack's swap failed: the textures in stay", Zk), void this.settled(kk, Gk, null, {
            error: Zk,
            source: Qk
          })
        } finally {
          this.swapping--
        }
        if (!0 !== xk || this.ended) this.settled(kk, Gk, null, {
          error: dk,
          source: Qk
        });
        else {
          hk.landed(), this.assets = mk, this.owner = ck;
          try {
            hk.packSwapped()
          } finally {
            this.settled(kk, Gk, this.files())
          }
        }
      }
      async assetsFor(kk) {
        var mk;
        return (null !== (mk = this.host.assetsOf) && void 0 !== mk ? mk : dk.k)(kk, await this.maxLayerWidth())
      }
      texturesIn(kk, mk) {
        return kk === this.assets && (null === kk || mk === this.owner)
      }
      settled(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        kk !== this.latest || this.ended || this.host.stopped() || this.host.settled(mk, Gk, Qk)
      }
    }
  },
  55391: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      followPagePackFiles: () => ck
    });
    var Qk = Gk(55378),
      hk = Gk(55384);

    function ck(kk, mk, Gk, ck, xk) {
      let Hk, Jk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => (0, hk.k)(kk, (0, Qk.deviceMaxLayerWidth)(Gk)),
        dk = 0,
        Zk = null;
      const jk = () => {
          if (null === Zk || null !== Zk.gameSource && !mk.showsPage()) return;
          const Gk = null === Zk.gameSource ? Zk : kk.playerState();
          if (Gk.pack === Hk) return;
          Hk = Gk.pack;
          const hk = ++dk;
          Jk(Gk).then((kk => {
            hk === dk && ck((0, Qk.packFilesOf)(kk, "player"))
          }), (kk => {
            hk === dk && (Hk = void 0), xk("the texture pack's files couldn't be had for the previews: the files in stay", kk)
          }))
        },
        Mk = kk.subscribe((kk => {
          Zk = kk, jk()
        })),
        nk = kk.onPlayerPackChange(jk),
        ek = mk.onPageShown(jk);
      return () => {
        Mk(), nk(), ek(), dk++
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
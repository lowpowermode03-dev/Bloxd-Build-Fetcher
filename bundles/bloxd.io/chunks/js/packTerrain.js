export const id = 63;
export const ids = [63];
export const modules = {
  55428: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      MAX_LAYER_WIDTH: () => dt,
      PackTextures: () => Zt,
      deviceMaxLayerWidth: () => xt,
      layerWidthFor: () => Mt,
      packFileUrl: () => it,
      packFilesOf: () => Kt,
      packTerrainSources: () => Wt,
      webgl1GridColumns: () => nt,
      webgl1LayerWidth: () => Ut
    });
    var kt = Bt(6969),
      St = Bt(3094),
      Nt = Bt(41819),
      gt = Bt(42055),
      Lt = Bt(55430),
      Yt = Bt(42048),
      Dt = Bt(55433);
    const dt = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function xt(tt) {
      return (0, St.b)() || (0, kt.n)() ? Math.min(dt[tt], 64) : dt[tt]
    }

    function nt(tt) {
      const rt = Math.ceil(Math.log2(Math.max(1, tt)));
      return 2 ** Math.ceil(rt / 2)
    }

    function Ut(tt, rt, Bt) {
      const kt = null !== Bt && Bt > 0 ? Bt : Nt.c.limits.MAX_TEXTURE_SIZE;
      return Mt(Math.max(1, Math.floor(kt / nt(rt))), tt)
    }

    function Mt(tt, rt) {
      let Bt = 1;
      for (; 2 * Bt <= Math.min(tt, rt);) Bt *= 2;
      return Bt
    }

    function it(tt, rt) {
      return "string" !== typeof tt || "" === tt ? null : "player" === rt || (0, Lt.e)(tt) ? tt : null
    }
    async function Wt(tt, rt, kt) {
      const St = await Bt.e(9).then((() => Bt(39609))),
        {
          sheetLayout: Nt,
          sheetWidth: Lt
        } = tt;
      if (Lt > rt) throw new Error(`the pack's atlas is ${Lt} px wide, not within ${rt} px`);
      if (!(Nt.length === St.imagesPerAtlas.length && Nt.every(((tt, rt) => tt === St.imagesPerAtlas[rt])))) {
        const tt = `the pack's atlas is sheets of ${Nt.join(", ")} layers, the built atlas's ${St.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Nt.length < St.imagesPerAtlas.length) throw new Error(tt);
        console.warn(tt)
      }
      return {
        atlasSheets: [],
        heldUntil: tt.heldUntil,
        texture: rt => {
          var Bt, Nt, Lt;
          return null !== (Bt = null !== (Nt = null !== (Lt = it(tt.terrain.texture(rt), kt)) && void 0 !== Lt ? Lt : St.animatedBlockTextures[rt]) && void 0 !== Nt ? Nt : St.rotatedBlockTextures[rt]) && void 0 !== Bt ? Bt : function(tt, rt, Bt) {
            var kt, St;
            const Nt = null !== (kt = gt.c[tt]) && void 0 !== kt ? kt : null;
            return null === Nt ? null : null !== (St = it(rt.texture(tt), Bt)) && void 0 !== St ? St : Nt
          }(rt, tt, kt)
        },
        decoded: rt => {
          const Bt = (0, Yt.j)(rt);
          return null === Bt ? null : (async rt => {
            const Bt = tt.sheetPixels.at(rt);
            if (Bt) {
              tt.sheetPixels[rt] = null;
              const kt = Lt > 0 ? Bt.byteLength / (4 * Lt) : 0;
              return {
                width: Lt,
                height: kt,
                pixels: new Uint8Array(Bt.buffer, Bt.byteOffset, Bt.byteLength)
              }
            }
            const St = tt.terrain.atlasSheets.at(rt);
            if (void 0 === St) throw new Error(`the pack has no atlas sheet ${rt}`);
            const Nt = it(St, kt);
            if (null === Nt) throw new Error(`the pack's atlas sheet ${rt} isn't a pack file`);
            return (0, Yt.o)(Nt)
          })(Bt)
        }
      }
    }
    const ft = new WeakMap;

    function Kt(tt, rt) {
      if (null === tt) return null;
      let Bt = ft.get(tt);
      void 0 === Bt && (Bt = {}, ft.set(tt, Bt));
      const kt = Bt[rt];
      if (void 0 !== kt) return kt;
      const {
        armourAtlasUrl: St,
        texture: Nt,
        model: gt
      } = tt, Lt = {
        armourAtlasUrl: () => it(St, rt),
        textureUrl: tt => it(Nt(tt), rt),
        modelUrl: tt => it(gt(tt), rt)
      };
      return Bt[rt] = Lt, Lt
    }
    class Zt {
      constructor(tt) {
        this.host = tt, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (tt, rt, kt) => {
          const {
            backend: St
          } = this.host, Nt = xt(St);
          if ("webgl1" !== St) return Nt;
          const [gt, Lt] = await Promise.all([Bt.e(9).then((() => Bt(39609))), null !== (tt = null === (rt = (kt = this.host).maxTextureSize) || void 0 === rt ? void 0 : rt.call(kt)) && void 0 !== tt ? tt : null]);
          return Ut(Nt, gt.imagesPerAtlas.length * Math.max(0, ...gt.imagesPerAtlas), Lt)
        })().catch((tt => {
          throw this.maxWidth = null, tt
        })), this.maxWidth
      }
      files() {
        return Kt(this.assets, this.owner)
      }
      start() {
        let tt = null;
        const rt = this.host.feed.subscribe((rt => {
          const Bt = ++this.latest,
            kt = null !== rt.gameSource ? "game" : null !== tt && null !== tt.gameSource ? "join" : "page";
          tt = rt, this.host.settling(), this.assetsFor(rt).then((tt => this.apply(Bt, tt, rt, kt).catch((tt => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", tt)
          }))), (tt => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", tt), this.settled(Bt, rt, null, {
              error: tt,
              source: kt
            })
          }))
        }));
        return () => {
          rt(), this.latest++, this.ended = !0
        }
      }
      async apply(tt, rt, Bt, kt) {
        const {
          host: St
        } = this;
        if (tt !== this.latest || St.stopped()) return;
        const Nt = (0, Lt.k)(Bt);
        if (this.texturesIn(rt, Nt) && 0 === this.swapping) return void this.settled(tt, Bt, Kt(rt, Nt));
        let gt;
        this.swapping++;
        let Dt = null;
        try {
          gt = await St.terrain.swap((tt => {
            var rt;
            St.warn(`texture pack texture ${null!==(rt=tt.name)&&void 0!==rt?rt:"(all)"} failed`, tt.error), null !== tt.name && null === (0, Yt.j)(tt.name) || (Dt = tt.error)
          }), (async () => St.sourcesOf ? St.sourcesOf(rt) : null === rt ? (0, Yt.l)() : Wt(rt, await this.maxLayerWidth(), Nt)), {
            wholeAtlas: null !== rt,
            wanted: () => tt === this.latest
          })
        } catch (dt) {
          return St.warn("the texture pack's swap failed: the textures in stay", dt), void this.settled(tt, Bt, null, {
            error: dt,
            source: kt
          })
        } finally {
          this.swapping--
        }
        if (!0 !== gt || this.ended) this.settled(tt, Bt, null, {
          error: Dt,
          source: kt
        });
        else {
          St.landed(), this.assets = rt, this.owner = Nt;
          try {
            St.packSwapped()
          } finally {
            this.settled(tt, Bt, this.files())
          }
        }
      }
      async assetsFor(tt) {
        var rt;
        return (null !== (rt = this.host.assetsOf) && void 0 !== rt ? rt : Dt.g)(tt, await this.maxLayerWidth())
      }
      texturesIn(tt, rt) {
        return tt === this.assets && (null === tt || rt === this.owner)
      }
      settled(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        tt !== this.latest || this.ended || this.host.stopped() || this.host.settled(rt, Bt, kt)
      }
    }
  },
  55435: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      followPagePackFiles: () => Nt
    });
    var kt = Bt(55428),
      St = Bt(55433);

    function Nt(tt, rt, Bt, Nt, gt) {
      let Lt, Yt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => (0, St.g)(tt, (0, kt.deviceMaxLayerWidth)(Bt)),
        Dt = 0,
        dt = null;
      const xt = () => {
          if (null === dt || null !== dt.gameSource && !rt.showsPage()) return;
          const Bt = null === dt.gameSource ? dt : tt.playerState();
          if (Bt.pack === Lt) return;
          Lt = Bt.pack;
          const St = ++Dt;
          Yt(Bt).then((tt => {
            St === Dt && Nt((0, kt.packFilesOf)(tt, "player"))
          }), (tt => {
            St === Dt && (Lt = void 0), gt("the texture pack's files couldn't be had for the previews: the files in stay", tt)
          }))
        },
        nt = tt.subscribe((tt => {
          dt = tt, xt()
        })),
        Ut = tt.onPlayerPackChange(xt),
        Mt = rt.onPageShown(xt);
      return () => {
        nt(), Ut(), Mt(), Dt++
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
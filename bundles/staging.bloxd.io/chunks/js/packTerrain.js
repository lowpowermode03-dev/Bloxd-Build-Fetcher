export const id = 64;
export const ids = [64];
export const modules = {
  55956: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MAX_LAYER_WIDTH: () => Cw,
      PackTextures: () => Vw,
      deviceMaxLayerWidth: () => Hw,
      layerWidthFor: () => Dw,
      packFileUrl: () => Yw,
      packFilesOf: () => nw,
      packTerrainSources: () => tw,
      webgl1GridColumns: () => bw,
      webgl1LayerWidth: () => mw
    });
    var sw = xw(7475),
      Kw = xw(3322),
      ow = xw(42301),
      vw = xw(42543),
      Ow = xw(55959),
      Ww = xw(42541),
      Sw = xw(55964);
    const Cw = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Hw(ww) {
      return (0, Kw.b)() || (0, sw.i)() ? Math.min(Cw[ww], 64) : Cw[ww]
    }

    function bw(ww) {
      const dw = Math.ceil(Math.log2(Math.max(1, ww)));
      return 2 ** Math.ceil(dw / 2)
    }

    function mw(ww, dw, xw) {
      const sw = null !== xw && xw > 0 ? xw : ow.c.limits.MAX_TEXTURE_SIZE;
      return Dw(Math.max(1, Math.floor(sw / bw(dw))), ww)
    }

    function Dw(ww, dw) {
      let xw = 1;
      for (; 2 * xw <= Math.min(ww, dw);) xw *= 2;
      return xw
    }

    function Yw(ww, dw) {
      return "string" !== typeof ww || "" === ww ? null : "player" === dw || (0, Ow.b)(ww) ? ww : null
    }
    async function tw(ww, dw, sw) {
      const Kw = await xw.e(9).then((() => xw(40154))),
        {
          sheetLayout: ow,
          sheetWidth: Ow
        } = ww;
      if (Ow > dw) throw new Error(`the pack's atlas is ${Ow} px wide, not within ${dw} px`);
      if (!(ow.length === Kw.imagesPerAtlas.length && ow.every(((ww, dw) => ww === Kw.imagesPerAtlas[dw])))) {
        const ww = `the pack's atlas is sheets of ${ow.join(", ")} layers, the built atlas's ${Kw.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (ow.length < Kw.imagesPerAtlas.length) throw new Error(ww);
        console.warn(ww)
      }
      return {
        atlasSheets: [],
        heldUntil: ww.heldUntil,
        texture: dw => {
          var xw, ow, Ow;
          return null !== (xw = null !== (ow = null !== (Ow = Yw(ww.terrain.texture(dw), sw)) && void 0 !== Ow ? Ow : Kw.animatedBlockTextures[dw]) && void 0 !== ow ? ow : Kw.rotatedBlockTextures[dw]) && void 0 !== xw ? xw : function(ww, dw, xw) {
            var sw, Kw;
            const ow = null !== (sw = vw.d[ww]) && void 0 !== sw ? sw : null;
            return null === ow ? null : null !== (Kw = Yw(dw.texture(ww), xw)) && void 0 !== Kw ? Kw : ow
          }(dw, ww, sw)
        },
        decoded: dw => {
          const xw = (0, Ww.g)(dw);
          return null === xw ? null : (async dw => {
            const xw = ww.sheetPixels.at(dw);
            if (xw) {
              ww.sheetPixels[dw] = null;
              const sw = Ow > 0 ? xw.byteLength / (4 * Ow) : 0;
              return {
                width: Ow,
                height: sw,
                pixels: new Uint8Array(xw.buffer, xw.byteOffset, xw.byteLength)
              }
            }
            const Kw = ww.terrain.atlasSheets.at(dw);
            if (void 0 === Kw) throw new Error(`the pack has no atlas sheet ${dw}`);
            const ow = Yw(Kw, sw);
            if (null === ow) throw new Error(`the pack's atlas sheet ${dw} isn't a pack file`);
            return (0, Ww.m)(ow)
          })(xw)
        }
      }
    }
    const Mw = new WeakMap;

    function nw(ww, dw) {
      if (null === ww) return null;
      let xw = Mw.get(ww);
      void 0 === xw && (xw = {}, Mw.set(ww, xw));
      const sw = xw[dw];
      if (void 0 !== sw) return sw;
      const {
        armourAtlasUrl: Kw,
        texture: ow,
        model: vw
      } = ww, Ow = {
        armourAtlasUrl: () => Yw(Kw, dw),
        textureUrl: ww => Yw(ow(ww), dw),
        modelUrl: ww => Yw(vw(ww), dw)
      };
      return xw[dw] = Ow, Ow
    }
    class Vw {
      constructor(ww) {
        this.host = ww, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ww, dw, sw) => {
          const {
            backend: Kw
          } = this.host, ow = Hw(Kw);
          if ("webgl1" !== Kw) return ow;
          const [vw, Ow] = await Promise.all([xw.e(9).then((() => xw(40154))), null !== (ww = null === (dw = (sw = this.host).maxTextureSize) || void 0 === dw ? void 0 : dw.call(sw)) && void 0 !== ww ? ww : null]);
          return mw(ow, vw.imagesPerAtlas.length * Math.max(0, ...vw.imagesPerAtlas), Ow)
        })().catch((ww => {
          throw this.maxWidth = null, ww
        })), this.maxWidth
      }
      files() {
        return nw(this.assets, this.owner)
      }
      start() {
        let ww = null;
        const dw = this.host.feed.subscribe((dw => {
          const xw = ++this.latest,
            sw = null !== dw.gameSource ? "game" : null !== ww && null !== ww.gameSource ? "join" : "page";
          ww = dw, this.host.settling(), this.assetsFor(dw).then((ww => this.apply(xw, ww, dw, sw).catch((ww => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ww)
          }))), (ww => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ww), this.settled(xw, dw, null, {
              error: ww,
              source: sw
            })
          }))
        }));
        return () => {
          dw(), this.latest++, this.ended = !0
        }
      }
      async apply(ww, dw, xw, sw) {
        const {
          host: Kw
        } = this;
        if (ww !== this.latest || Kw.stopped()) return;
        const ow = (0, Ow.g)(xw);
        if (this.texturesIn(dw, ow) && 0 === this.swapping) return void this.settled(ww, xw, nw(dw, ow));
        let vw;
        this.swapping++;
        let Sw = null;
        try {
          vw = await Kw.terrain.swap((ww => {
            var dw;
            Kw.warn(`texture pack texture ${null!==(dw=ww.name)&&void 0!==dw?dw:"(all)"} failed`, ww.error), null !== ww.name && null === (0, Ww.g)(ww.name) || (Sw = ww.error)
          }), (async () => Kw.sourcesOf ? Kw.sourcesOf(dw) : null === dw ? (0, Ww.k)() : tw(dw, await this.maxLayerWidth(), ow)), {
            wholeAtlas: null !== dw,
            wanted: () => ww === this.latest
          })
        } catch (Cw) {
          return Kw.warn("the texture pack's swap failed: the textures in stay", Cw), void this.settled(ww, xw, null, {
            error: Cw,
            source: sw
          })
        } finally {
          this.swapping--
        }
        if (!0 !== vw || this.ended) this.settled(ww, xw, null, {
          error: Sw,
          source: sw
        });
        else {
          Kw.landed(), this.assets = dw, this.owner = ow;
          try {
            Kw.packSwapped()
          } finally {
            this.settled(ww, xw, this.files())
          }
        }
      }
      async assetsFor(ww) {
        var dw;
        return (null !== (dw = this.host.assetsOf) && void 0 !== dw ? dw : Sw.h)(ww, await this.maxLayerWidth())
      }
      texturesIn(ww, dw) {
        return ww === this.assets && (null === ww || dw === this.owner)
      }
      settled(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ww !== this.latest || this.ended || this.host.stopped() || this.host.settled(dw, xw, sw)
      }
    }
  },
  55971: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      followPagePackFiles: () => ow
    });
    var sw = xw(55956),
      Kw = xw(55964);

    function ow(ww, dw, xw, ow, vw) {
      let Ow, Ww = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => (0, Kw.h)(ww, (0, sw.deviceMaxLayerWidth)(xw)),
        Sw = 0,
        Cw = null;
      const Hw = () => {
          if (null === Cw || null !== Cw.gameSource && !dw.showsPage()) return;
          const xw = null === Cw.gameSource ? Cw : ww.playerState();
          if (xw.pack === Ow) return;
          Ow = xw.pack;
          const Kw = ++Sw;
          Ww(xw).then((ww => {
            Kw === Sw && ow((0, sw.packFilesOf)(ww, "player"))
          }), (ww => {
            Kw === Sw && (Ow = void 0), vw("the texture pack's files couldn't be had for the previews: the files in stay", ww)
          }))
        },
        bw = ww.subscribe((ww => {
          Cw = ww, Hw()
        })),
        mw = ww.onPlayerPackChange(Hw),
        Dw = dw.onPageShown(Hw);
      return () => {
        bw(), mw(), Dw(), Sw++
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
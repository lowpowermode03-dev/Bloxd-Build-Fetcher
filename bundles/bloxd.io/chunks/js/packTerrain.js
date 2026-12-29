export const id = 64;
export const ids = [64];
export const modules = {
  56078: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MAX_LAYER_WIDTH: () => nh,
      PackTextures: () => mh,
      deviceMaxLayerWidth: () => oh,
      layerWidthFor: () => Hh,
      packFileUrl: () => th,
      packFilesOf: () => Kh,
      packTerrainSources: () => fh,
      webgl1GridColumns: () => Wh,
      webgl1LayerWidth: () => Th
    });
    var xh = Bh(7345),
      Vh = Bh(3166),
      kh = Bh(42217),
      Oh = Bh(42461),
      vh = Bh(56081),
      Zh = Bh(42454),
      Rh = Bh(56090);
    const nh = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function oh(hh) {
      return (0, Vh.b)() || (0, xh.l)() ? Math.min(nh[hh], 64) : nh[hh]
    }

    function Wh(hh) {
      const bh = Math.ceil(Math.log2(Math.max(1, hh)));
      return 2 ** Math.ceil(bh / 2)
    }

    function Th(hh, bh, Bh) {
      const xh = null !== Bh && Bh > 0 ? Bh : kh.d.limits.MAX_TEXTURE_SIZE;
      return Hh(Math.max(1, Math.floor(xh / Wh(bh))), hh)
    }

    function Hh(hh, bh) {
      let Bh = 1;
      for (; 2 * Bh <= Math.min(hh, bh);) Bh *= 2;
      return Bh
    }

    function th(hh, bh) {
      return "string" !== typeof hh || "" === hh ? null : "player" === bh || (0, vh.b)(hh) ? hh : null
    }
    async function fh(hh, bh, xh) {
      const Vh = await Bh.e(9).then((() => Bh(40021))),
        {
          sheetLayout: kh,
          sheetWidth: vh
        } = hh;
      if (vh > bh) throw new Error(`the pack's atlas is ${vh} px wide, not within ${bh} px`);
      if (!(kh.length === Vh.imagesPerAtlas.length && kh.every(((hh, bh) => hh === Vh.imagesPerAtlas[bh])))) {
        const hh = `the pack's atlas is sheets of ${kh.join(", ")} layers, the built atlas's ${Vh.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (kh.length < Vh.imagesPerAtlas.length) throw new Error(hh);
        console.warn(hh)
      }
      return {
        atlasSheets: [],
        heldUntil: hh.heldUntil,
        texture: bh => {
          var Bh, kh, vh;
          return null !== (Bh = null !== (kh = null !== (vh = th(hh.terrain.texture(bh), xh)) && void 0 !== vh ? vh : Vh.animatedBlockTextures[bh]) && void 0 !== kh ? kh : Vh.rotatedBlockTextures[bh]) && void 0 !== Bh ? Bh : function(hh, bh, Bh) {
            var xh, Vh;
            const kh = null !== (xh = Oh.b[hh]) && void 0 !== xh ? xh : null;
            return null === kh ? null : null !== (Vh = th(bh.texture(hh), Bh)) && void 0 !== Vh ? Vh : kh
          }(bh, hh, xh)
        },
        decoded: bh => {
          const Bh = (0, Zh.l)(bh);
          return null === Bh ? null : (async bh => {
            const Bh = hh.sheetPixels.at(bh);
            if (Bh) {
              hh.sheetPixels[bh] = null;
              const xh = vh > 0 ? Bh.byteLength / (4 * vh) : 0;
              return {
                width: vh,
                height: xh,
                pixels: new Uint8Array(Bh.buffer, Bh.byteOffset, Bh.byteLength)
              }
            }
            const Vh = hh.terrain.atlasSheets.at(bh);
            if (void 0 === Vh) throw new Error(`the pack has no atlas sheet ${bh}`);
            const kh = th(Vh, xh);
            if (null === kh) throw new Error(`the pack's atlas sheet ${bh} isn't a pack file`);
            return (0, Zh.r)(kh)
          })(Bh)
        }
      }
    }
    const Xh = new WeakMap;

    function Kh(hh, bh) {
      if (null === hh) return null;
      let Bh = Xh.get(hh);
      void 0 === Bh && (Bh = {}, Xh.set(hh, Bh));
      const xh = Bh[bh];
      if (void 0 !== xh) return xh;
      const {
        armourAtlasUrl: Vh,
        texture: kh,
        model: Oh
      } = hh, vh = {
        armourAtlasUrl: () => th(Vh, bh),
        textureUrl: hh => th(kh(hh), bh),
        modelUrl: hh => th(Oh(hh), bh)
      };
      return Bh[bh] = vh, vh
    }
    class mh {
      constructor(hh) {
        this.host = hh, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (hh, bh, xh) => {
          const {
            backend: Vh
          } = this.host, kh = oh(Vh);
          if ("webgl1" !== Vh) return kh;
          const [Oh, vh] = await Promise.all([Bh.e(9).then((() => Bh(40021))), null !== (hh = null === (bh = (xh = this.host).maxTextureSize) || void 0 === bh ? void 0 : bh.call(xh)) && void 0 !== hh ? hh : null]);
          return Th(kh, Oh.imagesPerAtlas.length * Math.max(0, ...Oh.imagesPerAtlas), vh)
        })().catch((hh => {
          throw this.maxWidth = null, hh
        })), this.maxWidth
      }
      files() {
        return Kh(this.assets, this.owner)
      }
      start() {
        let hh = null;
        const bh = this.host.feed.subscribe((bh => {
          const Bh = ++this.latest,
            xh = null !== bh.gameSource ? "game" : null !== hh && null !== hh.gameSource ? "join" : "page";
          hh = bh, this.host.settling(), this.assetsFor(bh).then((hh => this.apply(Bh, hh, bh, xh).catch((hh => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", hh)
          }))), (hh => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", hh), this.settled(Bh, bh, null, {
              error: hh,
              source: xh
            })
          }))
        }));
        return () => {
          bh(), this.latest++, this.ended = !0
        }
      }
      async apply(hh, bh, Bh, xh) {
        const {
          host: Vh
        } = this;
        if (hh !== this.latest || Vh.stopped()) return;
        const kh = (0, vh.i)(Bh);
        if (this.texturesIn(bh, kh) && 0 === this.swapping) return void this.settled(hh, Bh, Kh(bh, kh));
        let Oh;
        this.swapping++;
        let Rh = null;
        try {
          Oh = await Vh.terrain.swap((hh => {
            var bh;
            Vh.warn(`texture pack texture ${null!==(bh=hh.name)&&void 0!==bh?bh:"(all)"} failed`, hh.error), null !== hh.name && null === (0, Zh.l)(hh.name) || (Rh = hh.error)
          }), (async () => Vh.sourcesOf ? Vh.sourcesOf(bh) : null === bh ? (0, Zh.n)() : fh(bh, await this.maxLayerWidth(), kh)), {
            wholeAtlas: null !== bh,
            wanted: () => hh === this.latest
          })
        } catch (nh) {
          return Vh.warn("the texture pack's swap failed: the textures in stay", nh), void this.settled(hh, Bh, null, {
            error: nh,
            source: xh
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Oh || this.ended) this.settled(hh, Bh, null, {
          error: Rh,
          source: xh
        });
        else {
          Vh.landed(), this.assets = bh, this.owner = kh;
          try {
            Vh.packSwapped()
          } finally {
            this.settled(hh, Bh, this.files())
          }
        }
      }
      async assetsFor(hh) {
        var bh;
        return (null !== (bh = this.host.assetsOf) && void 0 !== bh ? bh : Rh.e)(hh, await this.maxLayerWidth())
      }
      texturesIn(hh, bh) {
        return hh === this.assets && (null === hh || bh === this.owner)
      }
      settled(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        hh !== this.latest || this.ended || this.host.stopped() || this.host.settled(bh, Bh, xh)
      }
    }
  },
  56093: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      followPagePackFiles: () => kh
    });
    var xh = Bh(56078),
      Vh = Bh(56090);

    function kh(hh, bh, Bh, kh, Oh) {
      let vh, Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh => (0, Vh.e)(hh, (0, xh.deviceMaxLayerWidth)(Bh)),
        Rh = 0,
        nh = null;
      const oh = () => {
          if (null === nh || null !== nh.gameSource && !bh.showsPage()) return;
          const Bh = null === nh.gameSource ? nh : hh.playerState();
          if (Bh.pack === vh) return;
          vh = Bh.pack;
          const Vh = ++Rh;
          Zh(Bh).then((hh => {
            Vh === Rh && kh((0, xh.packFilesOf)(hh, "player"))
          }), (hh => {
            Vh === Rh && (vh = void 0), Oh("the texture pack's files couldn't be had for the previews: the files in stay", hh)
          }))
        },
        Wh = hh.subscribe((hh => {
          nh = hh, oh()
        })),
        Th = hh.onPlayerPackChange(oh),
        Hh = bh.onPageShown(oh);
      return () => {
        Wh(), Th(), Hh(), Rh++
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
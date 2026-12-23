export const id = 62;
export const ids = [62];
export const modules = {
  55264: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      MAX_LAYER_WIDTH: () => dV,
      PackTextures: () => wV,
      deviceMaxLayerWidth: () => XV,
      layerWidthFor: () => jV,
      packFileUrl: () => RV,
      packFilesOf: () => YV,
      packTerrainSources: () => eV,
      webgl1GridColumns: () => MV,
      webgl1LayerWidth: () => LV
    });
    var kV = FV(6876),
      iV = FV(3143),
      lV = FV(41662),
      fV = FV(41898),
      KV = FV(55267),
      yV = FV(41894),
      IV = FV(55270);
    const dV = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function XV(VV) {
      return (0, iV.b)() || (0, kV.k)() ? Math.min(dV[VV], 64) : dV[VV]
    }

    function MV(VV) {
      const GV = Math.ceil(Math.log2(Math.max(1, VV)));
      return 2 ** Math.ceil(GV / 2)
    }

    function LV(VV, GV, FV) {
      const kV = null !== FV && FV > 0 ? FV : lV.c.limits.MAX_TEXTURE_SIZE;
      return jV(Math.max(1, Math.floor(kV / MV(GV))), VV)
    }

    function jV(VV, GV) {
      let FV = 1;
      for (; 2 * FV <= Math.min(VV, GV);) FV *= 2;
      return FV
    }

    function RV(VV, GV) {
      return "string" !== typeof VV || "" === VV ? null : "player" === GV || (0, KV.e)(VV) ? VV : null
    }
    async function eV(VV, GV, kV) {
      const iV = await FV.e(9).then((() => FV(39539))),
        {
          sheetLayout: lV,
          sheetWidth: KV
        } = VV;
      if (KV > GV) throw new Error(`the pack's atlas is ${KV} px wide, not within ${GV} px`);
      if (!(lV.length === iV.imagesPerAtlas.length && lV.every(((VV, GV) => VV === iV.imagesPerAtlas[GV])))) {
        const VV = `the pack's atlas is sheets of ${lV.join(", ")} layers, the built atlas's ${iV.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (lV.length < iV.imagesPerAtlas.length) throw new Error(VV);
        console.warn(VV)
      }
      return {
        atlasSheets: [],
        heldUntil: VV.heldUntil,
        texture: GV => {
          var FV, lV, KV;
          return null !== (FV = null !== (lV = null !== (KV = RV(VV.terrain.texture(GV), kV)) && void 0 !== KV ? KV : iV.animatedBlockTextures[GV]) && void 0 !== lV ? lV : iV.rotatedBlockTextures[GV]) && void 0 !== FV ? FV : function(VV, GV, FV) {
            var kV, iV;
            const lV = null !== (kV = fV.b[VV]) && void 0 !== kV ? kV : null;
            return null === lV ? null : null !== (iV = RV(GV.texture(VV), FV)) && void 0 !== iV ? iV : lV
          }(GV, VV, kV)
        },
        decoded: GV => {
          const FV = (0, yV.g)(GV);
          return null === FV ? null : (async GV => {
            const FV = VV.sheetPixels.at(GV);
            if (FV) {
              VV.sheetPixels[GV] = null;
              const kV = KV > 0 ? FV.byteLength / (4 * KV) : 0;
              return {
                width: KV,
                height: kV,
                pixels: new Uint8Array(FV.buffer, FV.byteOffset, FV.byteLength)
              }
            }
            const iV = VV.terrain.atlasSheets.at(GV);
            if (void 0 === iV) throw new Error(`the pack has no atlas sheet ${GV}`);
            const lV = RV(iV, kV);
            if (null === lV) throw new Error(`the pack's atlas sheet ${GV} isn't a pack file`);
            return (0, yV.o)(lV)
          })(FV)
        }
      }
    }
    const gV = new WeakMap;

    function YV(VV, GV) {
      if (null === VV) return null;
      let FV = gV.get(VV);
      void 0 === FV && (FV = {}, gV.set(VV, FV));
      const kV = FV[GV];
      if (void 0 !== kV) return kV;
      const {
        armourAtlasUrl: iV,
        texture: lV,
        model: fV
      } = VV, KV = {
        armourAtlasUrl: () => RV(iV, GV),
        textureUrl: VV => RV(lV(VV), GV),
        modelUrl: VV => RV(fV(VV), GV)
      };
      return FV[GV] = KV, KV
    }
    class wV {
      constructor(VV) {
        this.host = VV, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (VV, GV, kV) => {
          const {
            backend: iV
          } = this.host, lV = XV(iV);
          if ("webgl1" !== iV) return lV;
          const [fV, KV] = await Promise.all([FV.e(9).then((() => FV(39539))), null !== (VV = null === (GV = (kV = this.host).maxTextureSize) || void 0 === GV ? void 0 : GV.call(kV)) && void 0 !== VV ? VV : null]);
          return LV(lV, fV.imagesPerAtlas.length * Math.max(0, ...fV.imagesPerAtlas), KV)
        })().catch((VV => {
          throw this.maxWidth = null, VV
        })), this.maxWidth
      }
      files() {
        return YV(this.assets, this.owner)
      }
      start() {
        let VV = null;
        const GV = this.host.feed.subscribe((GV => {
          const FV = ++this.latest,
            kV = null !== GV.gameSource ? "game" : null !== VV && null !== VV.gameSource ? "join" : "page";
          VV = GV, this.host.settling(), this.assetsFor(GV).then((VV => this.apply(FV, VV, GV, kV).catch((VV => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", VV)
          }))), (VV => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", VV), this.settled(FV, GV, null, {
              error: VV,
              source: kV
            })
          }))
        }));
        return () => {
          GV(), this.latest++, this.ended = !0
        }
      }
      async apply(VV, GV, FV, kV) {
        const {
          host: iV
        } = this;
        if (VV !== this.latest || iV.stopped()) return;
        const lV = (0, KV.o)(FV);
        if (this.texturesIn(GV, lV) && 0 === this.swapping) return void this.settled(VV, FV, YV(GV, lV));
        let fV;
        this.swapping++;
        let IV = null;
        try {
          fV = await iV.terrain.swap((VV => {
            var GV;
            iV.warn(`texture pack texture ${null!==(GV=VV.name)&&void 0!==GV?GV:"(all)"} failed`, VV.error), null !== VV.name && null === (0, yV.g)(VV.name) || (IV = VV.error)
          }), (async () => iV.sourcesOf ? iV.sourcesOf(GV) : null === GV ? (0, yV.k)() : eV(GV, await this.maxLayerWidth(), lV)), {
            wholeAtlas: null !== GV,
            wanted: () => VV === this.latest
          })
        } catch (dV) {
          return iV.warn("the texture pack's swap failed: the textures in stay", dV), void this.settled(VV, FV, null, {
            error: dV,
            source: kV
          })
        } finally {
          this.swapping--
        }
        if (!0 !== fV || this.ended) this.settled(VV, FV, null, {
          error: IV,
          source: kV
        });
        else {
          iV.landed(), this.assets = GV, this.owner = lV;
          try {
            iV.packSwapped()
          } finally {
            this.settled(VV, FV, this.files())
          }
        }
      }
      async assetsFor(VV) {
        var GV;
        return (null !== (GV = this.host.assetsOf) && void 0 !== GV ? GV : IV.j)(VV, await this.maxLayerWidth())
      }
      texturesIn(VV, GV) {
        return VV === this.assets && (null === VV || GV === this.owner)
      }
      settled(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        VV !== this.latest || this.ended || this.host.stopped() || this.host.settled(GV, FV, kV)
      }
    }
  },
  55276: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      followPagePackFiles: () => lV
    });
    var kV = FV(55264),
      iV = FV(55270);

    function lV(VV, GV, FV, lV, fV) {
      let KV, yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => (0, iV.j)(VV, (0, kV.deviceMaxLayerWidth)(FV)),
        IV = 0,
        dV = null;
      const XV = () => {
          if (null === dV || null !== dV.gameSource && !GV.showsPage()) return;
          const FV = null === dV.gameSource ? dV : VV.playerState();
          if (FV.pack === KV) return;
          KV = FV.pack;
          const iV = ++IV;
          yV(FV).then((VV => {
            iV === IV && lV((0, kV.packFilesOf)(VV, "player"))
          }), (VV => {
            iV === IV && (KV = void 0), fV("the texture pack's files couldn't be had for the previews: the files in stay", VV)
          }))
        },
        MV = VV.subscribe((VV => {
          dV = VV, XV()
        })),
        LV = VV.onPlayerPackChange(XV),
        jV = GV.onPageShown(XV);
      return () => {
        MV(), LV(), jV(), IV++
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
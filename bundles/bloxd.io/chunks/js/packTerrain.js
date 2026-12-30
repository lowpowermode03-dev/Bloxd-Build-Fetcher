export const id = 64;
export const ids = [64];
export const modules = {
  56128: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MAX_LAYER_WIDTH: () => WK,
      PackTextures: () => uK,
      deviceMaxLayerWidth: () => UK,
      layerWidthFor: () => jK,
      packFileUrl: () => tK,
      packFilesOf: () => PK,
      packTerrainSources: () => RK,
      webgl1GridColumns: () => vK,
      webgl1LayerWidth: () => sK
    });
    var pK = iK(7540),
      aK = iK(3295),
      AK = iK(42211),
      XK = iK(42461),
      VK = iK(56137),
      rK = iK(42459),
      QK = iK(56144);
    const WK = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function UK(KK) {
      return (0, aK.b)() || (0, pK.k)() ? Math.min(WK[KK], 64) : WK[KK]
    }

    function vK(KK) {
      const wK = Math.ceil(Math.log2(Math.max(1, KK)));
      return 2 ** Math.ceil(wK / 2)
    }

    function sK(KK, wK, iK) {
      const pK = null !== iK && iK > 0 ? iK : AK.b.limits.MAX_TEXTURE_SIZE;
      return jK(Math.max(1, Math.floor(pK / vK(wK))), KK)
    }

    function jK(KK, wK) {
      let iK = 1;
      for (; 2 * iK <= Math.min(KK, wK);) iK *= 2;
      return iK
    }

    function tK(KK, wK) {
      return "string" !== typeof KK || "" === KK ? null : "player" === wK || (0, VK.d)(KK) ? KK : null
    }
    async function RK(KK, wK, pK) {
      const aK = await iK.e(9).then((() => iK(40069))),
        {
          sheetLayout: AK,
          sheetWidth: VK
        } = KK;
      if (VK > wK) throw new Error(`the pack's atlas is ${VK} px wide, not within ${wK} px`);
      if (!(AK.length === aK.imagesPerAtlas.length && AK.every(((KK, wK) => KK === aK.imagesPerAtlas[wK])))) {
        const KK = `the pack's atlas is sheets of ${AK.join(", ")} layers, the built atlas's ${aK.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (AK.length < aK.imagesPerAtlas.length) throw new Error(KK);
        console.warn(KK)
      }
      return {
        atlasSheets: [],
        heldUntil: KK.heldUntil,
        texture: wK => {
          var iK, AK, VK;
          return null !== (iK = null !== (AK = null !== (VK = tK(KK.terrain.texture(wK), pK)) && void 0 !== VK ? VK : aK.animatedBlockTextures[wK]) && void 0 !== AK ? AK : aK.rotatedBlockTextures[wK]) && void 0 !== iK ? iK : function(KK, wK, iK) {
            var pK, aK;
            const AK = null !== (pK = XK.b[KK]) && void 0 !== pK ? pK : null;
            return null === AK ? null : null !== (aK = tK(wK.texture(KK), iK)) && void 0 !== aK ? aK : AK
          }(wK, KK, pK)
        },
        decoded: wK => {
          const iK = (0, rK.f)(wK);
          return null === iK ? null : (async wK => {
            const iK = KK.sheetPixels.at(wK);
            if (iK) {
              KK.sheetPixels[wK] = null;
              const pK = VK > 0 ? iK.byteLength / (4 * VK) : 0;
              return {
                width: VK,
                height: pK,
                pixels: new Uint8Array(iK.buffer, iK.byteOffset, iK.byteLength)
              }
            }
            const aK = KK.terrain.atlasSheets.at(wK);
            if (void 0 === aK) throw new Error(`the pack has no atlas sheet ${wK}`);
            const AK = tK(aK, pK);
            if (null === AK) throw new Error(`the pack's atlas sheet ${wK} isn't a pack file`);
            return (0, rK.k)(AK)
          })(iK)
        }
      }
    }
    const cK = new WeakMap;

    function PK(KK, wK) {
      if (null === KK) return null;
      let iK = cK.get(KK);
      void 0 === iK && (iK = {}, cK.set(KK, iK));
      const pK = iK[wK];
      if (void 0 !== pK) return pK;
      const {
        armourAtlasUrl: aK,
        texture: AK,
        model: XK
      } = KK, VK = {
        armourAtlasUrl: () => tK(aK, wK),
        textureUrl: KK => tK(AK(KK), wK),
        modelUrl: KK => tK(XK(KK), wK)
      };
      return iK[wK] = VK, VK
    }
    class uK {
      constructor(KK) {
        this.host = KK, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (KK, wK, pK) => {
          const {
            backend: aK
          } = this.host, AK = UK(aK);
          if ("webgl1" !== aK) return AK;
          const [XK, VK] = await Promise.all([iK.e(9).then((() => iK(40069))), null !== (KK = null === (wK = (pK = this.host).maxTextureSize) || void 0 === wK ? void 0 : wK.call(pK)) && void 0 !== KK ? KK : null]);
          return sK(AK, XK.imagesPerAtlas.length * Math.max(0, ...XK.imagesPerAtlas), VK)
        })().catch((KK => {
          throw this.maxWidth = null, KK
        })), this.maxWidth
      }
      files() {
        return PK(this.assets, this.owner)
      }
      start() {
        let KK = null;
        const wK = this.host.feed.subscribe((wK => {
          const iK = ++this.latest,
            pK = null !== wK.gameSource ? "game" : null !== KK && null !== KK.gameSource ? "join" : "page";
          KK = wK, this.host.settling(), this.assetsFor(wK).then((KK => this.apply(iK, KK, wK, pK).catch((KK => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", KK)
          }))), (KK => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", KK), this.settled(iK, wK, null, {
              error: KK,
              source: pK
            })
          }))
        }));
        return () => {
          wK(), this.latest++, this.ended = !0
        }
      }
      async apply(KK, wK, iK, pK) {
        const {
          host: aK
        } = this;
        if (KK !== this.latest || aK.stopped()) return;
        const AK = (0, VK.m)(iK);
        if (this.texturesIn(wK, AK) && 0 === this.swapping) return void this.settled(KK, iK, PK(wK, AK));
        let XK;
        this.swapping++;
        let QK = null;
        try {
          XK = await aK.terrain.swap((KK => {
            var wK;
            aK.warn(`texture pack texture ${null!==(wK=KK.name)&&void 0!==wK?wK:"(all)"} failed`, KK.error), null !== KK.name && null === (0, rK.f)(KK.name) || (QK = KK.error)
          }), (async () => aK.sourcesOf ? aK.sourcesOf(wK) : null === wK ? (0, rK.g)() : RK(wK, await this.maxLayerWidth(), AK)), {
            wholeAtlas: null !== wK,
            wanted: () => KK === this.latest
          })
        } catch (WK) {
          return aK.warn("the texture pack's swap failed: the textures in stay", WK), void this.settled(KK, iK, null, {
            error: WK,
            source: pK
          })
        } finally {
          this.swapping--
        }
        if (!0 !== XK || this.ended) this.settled(KK, iK, null, {
          error: QK,
          source: pK
        });
        else {
          aK.landed(), this.assets = wK, this.owner = AK;
          try {
            aK.packSwapped()
          } finally {
            this.settled(KK, iK, this.files())
          }
        }
      }
      async assetsFor(KK) {
        var wK;
        return (null !== (wK = this.host.assetsOf) && void 0 !== wK ? wK : QK.h)(KK, await this.maxLayerWidth())
      }
      texturesIn(KK, wK) {
        return KK === this.assets && (null === KK || wK === this.owner)
      }
      settled(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        KK !== this.latest || this.ended || this.host.stopped() || this.host.settled(wK, iK, pK)
      }
    }
  },
  56152: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      followPagePackFiles: () => AK
    });
    var pK = iK(56128),
      aK = iK(56144);

    function AK(KK, wK, iK, AK, XK) {
      let VK, rK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KK => (0, aK.h)(KK, (0, pK.deviceMaxLayerWidth)(iK)),
        QK = 0,
        WK = null;
      const UK = () => {
          if (null === WK || null !== WK.gameSource && !wK.showsPage()) return;
          const iK = null === WK.gameSource ? WK : KK.playerState();
          if (iK.pack === VK) return;
          VK = iK.pack;
          const aK = ++QK;
          rK(iK).then((KK => {
            aK === QK && AK((0, pK.packFilesOf)(KK, "player"))
          }), (KK => {
            aK === QK && (VK = void 0), XK("the texture pack's files couldn't be had for the previews: the files in stay", KK)
          }))
        },
        vK = KK.subscribe((KK => {
          WK = KK, UK()
        })),
        sK = KK.onPlayerPackChange(UK),
        jK = wK.onPageShown(UK);
      return () => {
        vK(), sK(), jK(), QK++
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
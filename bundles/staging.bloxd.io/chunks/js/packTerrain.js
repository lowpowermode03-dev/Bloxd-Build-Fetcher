export const id = 64;
export const ids = [64];
export const modules = {
  56620: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MAX_LAYER_WIDTH: () => DU,
      PackTextures: () => TU,
      deviceMaxLayerWidth: () => vU,
      layerWidthFor: () => MU,
      packFileUrl: () => KU,
      packFilesOf: () => rU,
      packTerrainSources: () => VU,
      webgl1GridColumns: () => AU,
      webgl1LayerWidth: () => nU
    });
    var EU = aU(7661),
      cU = aU(3344),
      XU = aU(42725),
      dU = aU(43006),
      HU = aU(56627),
      sU = aU(43004),
      hU = aU(56634);
    const DU = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function vU(UU) {
      return (0, cU.e)() || (0, EU.l)() ? Math.min(DU[UU], 64) : DU[UU]
    }

    function AU(UU) {
      const pU = Math.ceil(Math.log2(Math.max(1, UU)));
      return 2 ** Math.ceil(pU / 2)
    }

    function nU(UU, pU, aU) {
      const EU = null !== aU && aU > 0 ? aU : XU.d.limits.MAX_TEXTURE_SIZE;
      return MU(Math.max(1, Math.floor(EU / AU(pU))), UU)
    }

    function MU(UU, pU) {
      let aU = 1;
      for (; 2 * aU <= Math.min(UU, pU);) aU *= 2;
      return aU
    }

    function KU(UU, pU) {
      return "string" !== typeof UU || "" === UU ? null : "player" === pU || (0, HU.d)(UU) ? UU : null
    }
    async function VU(UU, pU, EU) {
      const cU = await aU.e(9).then((() => aU(40599))),
        {
          sheetLayout: XU,
          sheetWidth: dU
        } = UU;
      if (dU > pU) throw new Error(`the pack's atlas is ${dU} px wide, not within ${pU} px`);
      if (!(XU.length === cU.imagesPerAtlas.length && XU.every(((UU, pU) => UU === cU.imagesPerAtlas[pU])))) {
        const UU = `the pack's atlas is sheets of ${XU.join(", ")} layers, the built atlas's ${cU.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (XU.length < cU.imagesPerAtlas.length) throw new Error(UU);
        console.warn(UU)
      }
      const HU = async pU => {
        const aU = UU.sheetPixels.at(pU);
        if (aU) {
          UU.sheetPixels[pU] = null;
          const EU = dU > 0 ? aU.byteLength / (4 * dU) : 0;
          return {
            width: dU,
            height: EU,
            pixels: new Uint8Array(aU.buffer, aU.byteOffset, aU.byteLength)
          }
        }
        const cU = UU.terrain.atlasSheets.at(pU);
        if (void 0 === cU) throw new Error(`the pack has no atlas sheet ${pU}`);
        const XU = KU(cU, EU);
        if (null === XU) throw new Error(`the pack's atlas sheet ${pU} isn't a pack file`);
        return (0, sU.n)(XU)
      };
      return {
        atlasSheets: [],
        heldUntil: UU.heldUntil,
        texture: pU => {
          var aU, XU, dU;
          return null !== (aU = null !== (XU = null !== (dU = KU(UU.terrain.texture(pU), EU)) && void 0 !== dU ? dU : cU.animatedBlockTextures[pU]) && void 0 !== XU ? XU : cU.rotatedBlockTextures[pU]) && void 0 !== aU ? aU : bU(pU, UU, EU)
        },
        decoded: UU => {
          const pU = (0, sU.j)(UU);
          return null === pU ? null : HU(pU)
        }
      }
    }

    function bU(UU, pU, aU) {
      var EU, cU;
      const XU = null !== (EU = dU.e[UU]) && void 0 !== EU ? EU : null;
      return null === XU ? null : null !== (cU = KU(pU.texture(UU), aU)) && void 0 !== cU ? cU : XU
    }
    const CU = new WeakMap;

    function rU(UU, pU) {
      if (null === UU) return null;
      let aU = CU.get(UU);
      void 0 === aU && (aU = {}, CU.set(UU, aU));
      const EU = aU[pU];
      if (void 0 !== EU) return EU;
      const {
        armourAtlasUrl: cU,
        texture: XU,
        model: dU
      } = UU, HU = {
        armourAtlasUrl: () => KU(cU, pU),
        textureUrl: UU => KU(XU(UU), pU),
        modelUrl: UU => KU(dU(UU), pU)
      };
      return aU[pU] = HU, HU
    }
    class TU {
      constructor(UU) {
        this.host = UU, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (UU, pU, EU) => {
          const {
            backend: cU
          } = this.host, XU = vU(cU);
          if ("webgl1" !== cU) return XU;
          const [dU, HU] = await Promise.all([aU.e(9).then((() => aU(40599))), null !== (UU = null === (pU = (EU = this.host).maxTextureSize) || void 0 === pU ? void 0 : pU.call(EU)) && void 0 !== UU ? UU : null]);
          return nU(XU, dU.imagesPerAtlas.length * Math.max(0, ...dU.imagesPerAtlas), HU)
        })().catch((UU => {
          throw this.maxWidth = null, UU
        })), this.maxWidth
      }
      files() {
        return rU(this.assets, this.owner)
      }
      start() {
        let UU = null;
        const pU = this.host.feed.subscribe((pU => {
          const aU = ++this.latest,
            EU = null !== pU.gameSource ? "game" : null !== UU && null !== UU.gameSource ? "join" : "page";
          UU = pU, this.host.settling(), this.assetsFor(pU).then((UU => this.apply(aU, UU, pU, EU).catch((UU => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", UU)
          }))), (UU => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", UU), this.settled(aU, pU, null, {
              error: UU,
              source: EU
            })
          }))
        }));
        return () => {
          pU(), this.latest++, this.ended = !0
        }
      }
      async apply(UU, pU, aU, EU) {
        const {
          host: cU
        } = this;
        if (UU !== this.latest || cU.stopped()) return;
        const XU = (0, HU.m)(aU);
        if (this.texturesIn(pU, XU) && 0 === this.swapping) return void this.settled(UU, aU, rU(pU, XU));
        let dU;
        this.swapping++;
        let hU = null;
        try {
          dU = await cU.terrain.swap((UU => {
            var pU;
            cU.warn(`texture pack texture ${null!==(pU=UU.name)&&void 0!==pU?pU:"(all)"} failed`, UU.error), null !== UU.name && null === (0, sU.j)(UU.name) || (hU = UU.error)
          }), (async () => cU.sourcesOf ? cU.sourcesOf(pU) : null === pU ? (0, sU.l)() : VU(pU, await this.maxLayerWidth(), XU)), {
            wholeAtlas: null !== pU,
            wanted: () => UU === this.latest
          })
        } catch (DU) {
          return cU.warn("the texture pack's swap failed: the textures in stay", DU), void this.settled(UU, aU, null, {
            error: DU,
            source: EU
          })
        } finally {
          this.swapping--
        }
        if (!0 !== dU || this.ended) this.settled(UU, aU, null, {
          error: hU,
          source: EU
        });
        else {
          cU.landed(), this.assets = pU, this.owner = XU;
          try {
            cU.packSwapped()
          } finally {
            this.settled(UU, aU, this.files())
          }
        }
      }
      async assetsFor(UU) {
        var pU;
        return (null !== (pU = this.host.assetsOf) && void 0 !== pU ? pU : hU.h)(UU, await this.maxLayerWidth())
      }
      texturesIn(UU, pU) {
        return UU === this.assets && (null === UU || pU === this.owner)
      }
      settled(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        UU !== this.latest || this.ended || this.host.stopped() || this.host.settled(pU, aU, EU)
      }
    }
  },
  56636: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      followPagePackFiles: () => XU
    });
    var EU = aU(56620),
      cU = aU(56634);

    function XU(UU, pU, aU, XU, dU) {
      let HU, sU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => (0, cU.h)(UU, (0, EU.deviceMaxLayerWidth)(aU)),
        hU = 0,
        DU = null;
      const vU = () => {
          if (null === DU || null !== DU.gameSource && !pU.showsPage()) return;
          const aU = null === DU.gameSource ? DU : UU.playerState();
          if (aU.pack === HU) return;
          HU = aU.pack;
          const cU = ++hU;
          sU(aU).then((UU => {
            cU === hU && XU((0, EU.packFilesOf)(UU, "player"))
          }), (UU => {
            cU === hU && (HU = void 0), dU("the texture pack's files couldn't be had for the previews: the files in stay", UU)
          }))
        },
        AU = UU.subscribe((UU => {
          DU = UU, vU()
        })),
        nU = UU.onPlayerPackChange(vU),
        MU = pU.onPageShown(vU);
      return () => {
        AU(), nU(), MU(), hU++
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
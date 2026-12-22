export const id = 62;
export const ids = [62];
export const modules = {
  55507: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      MAX_LAYER_WIDTH: () => uI,
      PackTextures: () => pI,
      deviceMaxLayerWidth: () => yI,
      layerWidthFor: () => vI,
      packFileUrl: () => cI,
      packFilesOf: () => hI,
      packTerrainSources: () => JI,
      webgl1GridColumns: () => TI,
      webgl1LayerWidth: () => HI
    });
    var AI = eI(6691),
      XI = eI(3054),
      aI = eI(41662),
      KI = eI(41884),
      SI = eI(55509),
      fI = eI(41881),
      GI = eI(55518);
    const uI = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function yI(II) {
      return (0, XI.c)() || (0, AI.m)() ? Math.min(uI[II], 64) : uI[II]
    }

    function TI(II) {
      const LI = Math.ceil(Math.log2(Math.max(1, II)));
      return 2 ** Math.ceil(LI / 2)
    }

    function HI(II, LI, eI) {
      const AI = null !== eI && eI > 0 ? eI : aI.b.limits.MAX_TEXTURE_SIZE;
      return vI(Math.max(1, Math.floor(AI / TI(LI))), II)
    }

    function vI(II, LI) {
      let eI = 1;
      for (; 2 * eI <= Math.min(II, LI);) eI *= 2;
      return eI
    }

    function cI(II, LI) {
      return "string" !== typeof II || "" === II ? null : "player" === LI || (0, SI.e)(II) ? II : null
    }
    async function JI(II, LI, AI) {
      const XI = await eI.e(9).then((() => eI(39434))),
        {
          sheetLayout: aI,
          sheetWidth: SI
        } = II;
      if (SI > LI) throw new Error(`the pack's atlas is ${SI} px wide, not within ${LI} px`);
      if (!(aI.length === XI.imagesPerAtlas.length && aI.every(((II, LI) => II === XI.imagesPerAtlas[LI])))) {
        const II = `the pack's atlas is sheets of ${aI.join(", ")} layers, the built atlas's ${XI.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (aI.length < XI.imagesPerAtlas.length) throw new Error(II);
        console.warn(II)
      }
      return {
        atlasSheets: [],
        heldUntil: II.heldUntil,
        texture: LI => {
          var eI, aI, SI;
          return null !== (eI = null !== (aI = null !== (SI = cI(II.terrain.texture(LI), AI)) && void 0 !== SI ? SI : XI.animatedBlockTextures[LI]) && void 0 !== aI ? aI : XI.rotatedBlockTextures[LI]) && void 0 !== eI ? eI : function(II, LI, eI) {
            var AI, XI;
            const aI = null !== (AI = KI.e[II]) && void 0 !== AI ? AI : null;
            return null === aI ? null : null !== (XI = cI(LI.texture(II), eI)) && void 0 !== XI ? XI : aI
          }(LI, II, AI)
        },
        decoded: LI => {
          const eI = (0, fI.h)(LI);
          return null === eI ? null : (async LI => {
            const eI = II.sheetPixels.at(LI);
            if (eI) {
              II.sheetPixels[LI] = null;
              const AI = SI > 0 ? eI.byteLength / (4 * SI) : 0;
              return {
                width: SI,
                height: AI,
                pixels: new Uint8Array(eI.buffer, eI.byteOffset, eI.byteLength)
              }
            }
            const XI = II.terrain.atlasSheets.at(LI);
            if (void 0 === XI) throw new Error(`the pack has no atlas sheet ${LI}`);
            const aI = cI(XI, AI);
            if (null === aI) throw new Error(`the pack's atlas sheet ${LI} isn't a pack file`);
            return (0, fI.n)(aI)
          })(eI)
        }
      }
    }
    const BI = new WeakMap;

    function hI(II, LI) {
      if (null === II) return null;
      let eI = BI.get(II);
      void 0 === eI && (eI = {}, BI.set(II, eI));
      const AI = eI[LI];
      if (void 0 !== AI) return AI;
      const {
        armourAtlasUrl: XI,
        texture: aI,
        model: KI
      } = II, SI = {
        armourAtlasUrl: () => cI(XI, LI),
        textureUrl: II => cI(aI(II), LI),
        modelUrl: II => cI(KI(II), LI)
      };
      return eI[LI] = SI, SI
    }
    class pI {
      constructor(II) {
        this.host = II, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (II, LI, AI) => {
          const {
            backend: XI
          } = this.host, aI = yI(XI);
          if ("webgl1" !== XI) return aI;
          const [KI, SI] = await Promise.all([eI.e(9).then((() => eI(39434))), null !== (II = null === (LI = (AI = this.host).maxTextureSize) || void 0 === LI ? void 0 : LI.call(AI)) && void 0 !== II ? II : null]);
          return HI(aI, KI.imagesPerAtlas.length * Math.max(0, ...KI.imagesPerAtlas), SI)
        })().catch((II => {
          throw this.maxWidth = null, II
        })), this.maxWidth
      }
      files() {
        return hI(this.assets, this.owner)
      }
      start() {
        let II = null;
        const LI = this.host.feed.subscribe((LI => {
          const eI = ++this.latest,
            AI = null !== LI.gameSource ? "game" : null !== II && null !== II.gameSource ? "join" : "page";
          II = LI, this.host.settling(), this.assetsFor(LI).then((II => this.apply(eI, II, LI, AI).catch((II => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", II)
          }))), (II => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", II), this.settled(eI, LI, null, {
              error: II,
              source: AI
            })
          }))
        }));
        return () => {
          LI(), this.latest++, this.ended = !0
        }
      }
      async apply(II, LI, eI, AI) {
        const {
          host: XI
        } = this;
        if (II !== this.latest || XI.stopped()) return;
        const aI = (0, SI.n)(eI);
        if (this.texturesIn(LI, aI) && 0 === this.swapping) return void this.settled(II, eI, hI(LI, aI));
        let KI;
        this.swapping++;
        let GI = null;
        try {
          KI = await XI.terrain.swap((II => {
            var LI;
            XI.warn(`texture pack texture ${null!==(LI=II.name)&&void 0!==LI?LI:"(all)"} failed`, II.error), null !== II.name && null === (0, fI.h)(II.name) || (GI = II.error)
          }), (async () => XI.sourcesOf ? XI.sourcesOf(LI) : null === LI ? (0, fI.k)() : JI(LI, await this.maxLayerWidth(), aI)), {
            wholeAtlas: null !== LI,
            wanted: () => II === this.latest
          })
        } catch (uI) {
          return XI.warn("the texture pack's swap failed: the textures in stay", uI), void this.settled(II, eI, null, {
            error: uI,
            source: AI
          })
        } finally {
          this.swapping--
        }
        if (!0 !== KI || this.ended) this.settled(II, eI, null, {
          error: GI,
          source: AI
        });
        else {
          XI.landed(), this.assets = LI, this.owner = aI;
          try {
            XI.packSwapped()
          } finally {
            this.settled(II, eI, this.files())
          }
        }
      }
      async assetsFor(II) {
        var LI;
        return (null !== (LI = this.host.assetsOf) && void 0 !== LI ? LI : GI.j)(II, await this.maxLayerWidth())
      }
      texturesIn(II, LI) {
        return II === this.assets && (null === II || LI === this.owner)
      }
      settled(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        II !== this.latest || this.ended || this.host.stopped() || this.host.settled(LI, eI, AI)
      }
    }
  },
  55522: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      followPagePackFiles: () => aI
    });
    var AI = eI(55507),
      XI = eI(55518);

    function aI(II, LI, eI, aI, KI) {
      let SI, fI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => (0, XI.j)(II, (0, AI.deviceMaxLayerWidth)(eI)),
        GI = 0,
        uI = null;
      const yI = () => {
          if (null === uI || null !== uI.gameSource && !LI.showsPage()) return;
          const eI = null === uI.gameSource ? uI : II.playerState();
          if (eI.pack === SI) return;
          SI = eI.pack;
          const XI = ++GI;
          fI(eI).then((II => {
            XI === GI && aI((0, AI.packFilesOf)(II, "player"))
          }), (II => {
            XI === GI && (SI = void 0), KI("the texture pack's files couldn't be had for the previews: the files in stay", II)
          }))
        },
        TI = II.subscribe((II => {
          uI = II, yI()
        })),
        HI = II.onPlayerPackChange(yI),
        vI = LI.onPageShown(yI);
      return () => {
        TI(), HI(), vI(), GI++
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
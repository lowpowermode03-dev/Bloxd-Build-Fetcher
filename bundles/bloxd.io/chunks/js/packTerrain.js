export const id = 62;
export const ids = [62];
export const modules = {
  54811: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      MAX_LAYER_WIDTH: () => CE,
      PackTextures: () => JE,
      deviceMaxLayerWidth: () => IE,
      layerWidthFor: () => ME,
      packFileUrl: () => eE,
      packFilesOf: () => oE,
      packTerrainSources: () => AE,
      webgl1GridColumns: () => cE,
      webgl1LayerWidth: () => LE
    });
    var uE = XE(6873),
      OE = XE(3107),
      pE = XE(41275),
      lE = XE(41495),
      UE = XE(54818),
      DE = XE(41487),
      qE = XE(54824);
    const CE = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function IE(EE) {
      return (0, OE.c)() || (0, uE.l)() ? Math.min(CE[EE], 64) : CE[EE]
    }

    function cE(EE) {
      const mE = Math.ceil(Math.log2(Math.max(1, EE)));
      return 2 ** Math.ceil(mE / 2)
    }

    function LE(EE, mE, XE) {
      const uE = null !== XE && XE > 0 ? XE : pE.c.limits.MAX_TEXTURE_SIZE;
      return ME(Math.max(1, Math.floor(uE / cE(mE))), EE)
    }

    function ME(EE, mE) {
      let XE = 1;
      for (; 2 * XE <= Math.min(EE, mE);) XE *= 2;
      return XE
    }

    function eE(EE, mE) {
      return "string" !== typeof EE || "" === EE ? null : "player" === mE || (0, UE.b)(EE) ? EE : null
    }
    async function AE(EE, mE, uE) {
      const OE = await XE.e(9).then((() => XE(39106))),
        {
          sheetLayout: pE,
          sheetWidth: UE
        } = EE;
      if (UE > mE) throw new Error(`the pack's atlas is ${UE} px wide, not within ${mE} px`);
      if (!(pE.length === OE.imagesPerAtlas.length && pE.every(((EE, mE) => EE === OE.imagesPerAtlas[mE])))) {
        const EE = `the pack's atlas is sheets of ${pE.join(", ")} layers, the built atlas's ${OE.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (pE.length < OE.imagesPerAtlas.length) throw new Error(EE);
        console.warn(EE)
      }
      return {
        atlasSheets: [],
        heldUntil: EE.heldUntil,
        texture: mE => {
          var XE, pE, UE;
          return null !== (XE = null !== (pE = null !== (UE = eE(EE.terrain.texture(mE), uE)) && void 0 !== UE ? UE : OE.animatedBlockTextures[mE]) && void 0 !== pE ? pE : OE.rotatedBlockTextures[mE]) && void 0 !== XE ? XE : function(EE, mE, XE) {
            var uE, OE;
            const pE = null !== (uE = lE.b[EE]) && void 0 !== uE ? uE : null;
            return null === pE ? null : null !== (OE = eE(mE.texture(EE), XE)) && void 0 !== OE ? OE : pE
          }(mE, EE, uE)
        },
        decoded: mE => {
          const XE = (0, DE.j)(mE);
          return null === XE ? null : (async mE => {
            const XE = EE.sheetPixels.at(mE);
            if (XE) {
              EE.sheetPixels[mE] = null;
              const uE = UE > 0 ? XE.byteLength / (4 * UE) : 0;
              return {
                width: UE,
                height: uE,
                pixels: new Uint8Array(XE.buffer, XE.byteOffset, XE.byteLength)
              }
            }
            const OE = EE.terrain.atlasSheets.at(mE);
            if (void 0 === OE) throw new Error(`the pack has no atlas sheet ${mE}`);
            const pE = eE(OE, uE);
            if (null === pE) throw new Error(`the pack's atlas sheet ${mE} isn't a pack file`);
            return (0, DE.p)(pE)
          })(XE)
        }
      }
    }
    const PE = new WeakMap;

    function oE(EE, mE) {
      if (null === EE) return null;
      let XE = PE.get(EE);
      void 0 === XE && (XE = {}, PE.set(EE, XE));
      const uE = XE[mE];
      if (void 0 !== uE) return uE;
      const {
        armourAtlasUrl: OE,
        texture: pE,
        model: lE
      } = EE, UE = {
        armourAtlasUrl: () => eE(OE, mE),
        textureUrl: EE => eE(pE(EE), mE),
        modelUrl: EE => eE(lE(EE), mE)
      };
      return XE[mE] = UE, UE
    }
    class JE {
      constructor(EE) {
        this.host = EE, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (EE, mE, uE) => {
          const {
            backend: OE
          } = this.host, pE = IE(OE);
          if ("webgl1" !== OE) return pE;
          const [lE, UE] = await Promise.all([XE.e(9).then((() => XE(39106))), null !== (EE = null === (mE = (uE = this.host).maxTextureSize) || void 0 === mE ? void 0 : mE.call(uE)) && void 0 !== EE ? EE : null]);
          return LE(pE, lE.imagesPerAtlas.length * Math.max(0, ...lE.imagesPerAtlas), UE)
        })().catch((EE => {
          throw this.maxWidth = null, EE
        })), this.maxWidth
      }
      files() {
        return oE(this.assets, this.owner)
      }
      start() {
        let EE = null;
        const mE = this.host.feed.subscribe((mE => {
          const XE = ++this.latest,
            uE = null !== mE.gameSource ? "game" : null !== EE && null !== EE.gameSource ? "join" : "page";
          EE = mE, this.host.settling(), this.assetsFor(mE).then((EE => this.apply(XE, EE, mE, uE).catch((EE => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", EE)
          }))), (EE => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", EE), this.settled(XE, mE, null, {
              error: EE,
              source: uE
            })
          }))
        }));
        return () => {
          mE(), this.latest++, this.ended = !0
        }
      }
      async apply(EE, mE, XE, uE) {
        const {
          host: OE
        } = this;
        if (EE !== this.latest || OE.stopped()) return;
        const pE = (0, UE.k)(XE);
        if (this.texturesIn(mE, pE) && 0 === this.swapping) return void this.settled(EE, XE, oE(mE, pE));
        let lE;
        this.swapping++;
        let qE = null;
        try {
          lE = await OE.terrain.swap((EE => {
            var mE;
            OE.warn(`texture pack texture ${null!==(mE=EE.name)&&void 0!==mE?mE:"(all)"} failed`, EE.error), null !== EE.name && null === (0, DE.j)(EE.name) || (qE = EE.error)
          }), (async () => OE.sourcesOf ? OE.sourcesOf(mE) : null === mE ? (0, DE.l)() : AE(mE, await this.maxLayerWidth(), pE)), {
            wholeAtlas: null !== mE,
            wanted: () => EE === this.latest
          })
        } catch (CE) {
          return OE.warn("the texture pack's swap failed: the textures in stay", CE), void this.settled(EE, XE, null, {
            error: CE,
            source: uE
          })
        } finally {
          this.swapping--
        }
        if (!0 !== lE || this.ended) this.settled(EE, XE, null, {
          error: qE,
          source: uE
        });
        else {
          OE.landed(), this.assets = mE, this.owner = pE;
          try {
            OE.packSwapped()
          } finally {
            this.settled(EE, XE, this.files())
          }
        }
      }
      async assetsFor(EE) {
        var mE;
        return (null !== (mE = this.host.assetsOf) && void 0 !== mE ? mE : qE.h)(EE, await this.maxLayerWidth())
      }
      texturesIn(EE, mE) {
        return EE === this.assets && (null === EE || mE === this.owner)
      }
      settled(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        EE !== this.latest || this.ended || this.host.stopped() || this.host.settled(mE, XE, uE)
      }
    }
  },
  54826: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      followPagePackFiles: () => pE
    });
    var uE = XE(54811),
      OE = XE(54824);

    function pE(EE, mE, XE, pE, lE) {
      let UE, DE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE => (0, OE.h)(EE, (0, uE.deviceMaxLayerWidth)(XE)),
        qE = 0,
        CE = null;
      const IE = () => {
          if (null === CE || null !== CE.gameSource && !mE.showsPage()) return;
          const XE = null === CE.gameSource ? CE : EE.playerState();
          if (XE.pack === UE) return;
          UE = XE.pack;
          const OE = ++qE;
          DE(XE).then((EE => {
            OE === qE && pE((0, uE.packFilesOf)(EE, "player"))
          }), (EE => {
            OE === qE && (UE = void 0), lE("the texture pack's files couldn't be had for the previews: the files in stay", EE)
          }))
        },
        cE = EE.subscribe((EE => {
          CE = EE, IE()
        })),
        LE = EE.onPlayerPackChange(IE),
        ME = mE.onPageShown(IE);
      return () => {
        cE(), LE(), ME(), qE++
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
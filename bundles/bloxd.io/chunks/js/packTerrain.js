export const id = 64;
export const ids = [64];
export const modules = {
  56153: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MAX_LAYER_WIDTH: () => vC,
      PackTextures: () => SC,
      deviceMaxLayerWidth: () => pC,
      layerWidthFor: () => NC,
      packFileUrl: () => iC,
      packFilesOf: () => UC,
      packTerrainSources: () => tC,
      webgl1GridColumns: () => nC,
      webgl1LayerWidth: () => MC
    });
    var IC = zC(7712),
      wC = zC(3348),
      cC = zC(42480),
      gC = zC(42740),
      yC = zC(56160),
      kC = zC(42737),
      GC = zC(56168);
    const vC = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function pC(CC) {
      return (0, wC.c)() || (0, IC.i)() ? Math.min(vC[CC], 64) : vC[CC]
    }

    function nC(CC) {
      const FC = Math.ceil(Math.log2(Math.max(1, CC)));
      return 2 ** Math.ceil(FC / 2)
    }

    function MC(CC, FC, zC) {
      const IC = null !== zC && zC > 0 ? zC : cC.d.limits.MAX_TEXTURE_SIZE;
      return NC(Math.max(1, Math.floor(IC / nC(FC))), CC)
    }

    function NC(CC, FC) {
      let zC = 1;
      for (; 2 * zC <= Math.min(CC, FC);) zC *= 2;
      return zC
    }

    function iC(CC, FC) {
      return "string" !== typeof CC || "" === CC ? null : "player" === FC || (0, yC.b)(CC) ? CC : null
    }
    async function tC(CC, FC, IC) {
      const wC = await zC.e(9).then((() => zC(40297))),
        {
          sheetLayout: cC,
          sheetWidth: gC
        } = CC;
      if (gC > FC) throw new Error(`the pack's atlas is ${gC} px wide, not within ${FC} px`);
      if (!(cC.length === wC.imagesPerAtlas.length && cC.every(((CC, FC) => CC === wC.imagesPerAtlas[FC])))) {
        const CC = `the pack's atlas is sheets of ${cC.join(", ")} layers, the built atlas's ${wC.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (cC.length < wC.imagesPerAtlas.length) throw new Error(CC);
        console.warn(CC)
      }
      const yC = async FC => {
        const zC = CC.sheetPixels.at(FC);
        if (zC) {
          CC.sheetPixels[FC] = null;
          const IC = gC > 0 ? zC.byteLength / (4 * gC) : 0;
          return {
            width: gC,
            height: IC,
            pixels: new Uint8Array(zC.buffer, zC.byteOffset, zC.byteLength)
          }
        }
        const wC = CC.terrain.atlasSheets.at(FC);
        if (void 0 === wC) throw new Error(`the pack has no atlas sheet ${FC}`);
        const cC = iC(wC, IC);
        if (null === cC) throw new Error(`the pack's atlas sheet ${FC} isn't a pack file`);
        return (0, kC.l)(cC)
      };
      return {
        atlasSheets: [],
        heldUntil: CC.heldUntil,
        texture: FC => {
          var zC, cC, gC;
          return null !== (zC = null !== (cC = null !== (gC = iC(CC.terrain.texture(FC), IC)) && void 0 !== gC ? gC : wC.animatedBlockTextures[FC]) && void 0 !== cC ? cC : wC.rotatedBlockTextures[FC]) && void 0 !== zC ? zC : JC(FC, CC, IC)
        },
        decoded: CC => {
          const FC = (0, kC.j)(CC);
          return null === FC ? null : yC(FC)
        }
      }
    }

    function JC(CC, FC, zC) {
      var IC, wC;
      const cC = null !== (IC = gC.b[CC]) && void 0 !== IC ? IC : null;
      return null === cC ? null : null !== (wC = iC(FC.texture(CC), zC)) && void 0 !== wC ? wC : cC
    }
    const fC = new WeakMap;

    function UC(CC, FC) {
      if (null === CC) return null;
      let zC = fC.get(CC);
      void 0 === zC && (zC = {}, fC.set(CC, zC));
      const IC = zC[FC];
      if (void 0 !== IC) return IC;
      const {
        armourAtlasUrl: wC,
        texture: cC,
        model: gC
      } = CC, yC = {
        armourAtlasUrl: () => iC(wC, FC),
        textureUrl: CC => iC(cC(CC), FC),
        modelUrl: CC => iC(gC(CC), FC)
      };
      return zC[FC] = yC, yC
    }
    class SC {
      constructor(CC) {
        this.host = CC, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (CC, FC, IC) => {
          const {
            backend: wC
          } = this.host, cC = pC(wC);
          if ("webgl1" !== wC) return cC;
          const [gC, yC] = await Promise.all([zC.e(9).then((() => zC(40297))), null !== (CC = null === (FC = (IC = this.host).maxTextureSize) || void 0 === FC ? void 0 : FC.call(IC)) && void 0 !== CC ? CC : null]);
          return MC(cC, gC.imagesPerAtlas.length * Math.max(0, ...gC.imagesPerAtlas), yC)
        })().catch((CC => {
          throw this.maxWidth = null, CC
        })), this.maxWidth
      }
      files() {
        return UC(this.assets, this.owner)
      }
      start() {
        let CC = null;
        const FC = this.host.feed.subscribe((FC => {
          const zC = ++this.latest,
            IC = null !== FC.gameSource ? "game" : null !== CC && null !== CC.gameSource ? "join" : "page";
          CC = FC, this.host.settling(), this.assetsFor(FC).then((CC => this.apply(zC, CC, FC, IC).catch((CC => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", CC)
          }))), (CC => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", CC), this.settled(zC, FC, null, {
              error: CC,
              source: IC
            })
          }))
        }));
        return () => {
          FC(), this.latest++, this.ended = !0
        }
      }
      async apply(CC, FC, zC, IC) {
        const {
          host: wC
        } = this;
        if (CC !== this.latest || wC.stopped()) return;
        const cC = (0, yC.f)(zC);
        if (this.texturesIn(FC, cC) && 0 === this.swapping) return void this.settled(CC, zC, UC(FC, cC));
        let gC;
        this.swapping++;
        let GC = null;
        try {
          gC = await wC.terrain.swap((CC => {
            var FC;
            wC.warn(`texture pack texture ${null!==(FC=CC.name)&&void 0!==FC?FC:"(all)"} failed`, CC.error), null !== CC.name && null === (0, kC.j)(CC.name) || (GC = CC.error)
          }), (async () => wC.sourcesOf ? wC.sourcesOf(FC) : null === FC ? (0, kC.k)() : tC(FC, await this.maxLayerWidth(), cC)), {
            wholeAtlas: null !== FC,
            wanted: () => CC === this.latest
          })
        } catch (vC) {
          return wC.warn("the texture pack's swap failed: the textures in stay", vC), void this.settled(CC, zC, null, {
            error: vC,
            source: IC
          })
        } finally {
          this.swapping--
        }
        if (!0 !== gC || this.ended) this.settled(CC, zC, null, {
          error: GC,
          source: IC
        });
        else {
          wC.landed(), this.assets = FC, this.owner = cC;
          try {
            wC.packSwapped()
          } finally {
            this.settled(CC, zC, this.files())
          }
        }
      }
      async assetsFor(CC) {
        var FC;
        return (null !== (FC = this.host.assetsOf) && void 0 !== FC ? FC : GC.k)(CC, await this.maxLayerWidth())
      }
      texturesIn(CC, FC) {
        return CC === this.assets && (null === CC || FC === this.owner)
      }
      settled(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        CC !== this.latest || this.ended || this.host.stopped() || this.host.settled(FC, zC, IC)
      }
    }
  },
  56174: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      followPagePackFiles: () => cC
    });
    var IC = zC(56153),
      wC = zC(56168);

    function cC(CC, FC, zC, cC, gC) {
      let yC, kC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => (0, wC.k)(CC, (0, IC.deviceMaxLayerWidth)(zC)),
        GC = 0,
        vC = null;
      const pC = () => {
          if (null === vC || null !== vC.gameSource && !FC.showsPage()) return;
          const zC = null === vC.gameSource ? vC : CC.playerState();
          if (zC.pack === yC) return;
          yC = zC.pack;
          const wC = ++GC;
          kC(zC).then((CC => {
            wC === GC && cC((0, IC.packFilesOf)(CC, "player"))
          }), (CC => {
            wC === GC && (yC = void 0), gC("the texture pack's files couldn't be had for the previews: the files in stay", CC)
          }))
        },
        nC = CC.subscribe((CC => {
          vC = CC, pC()
        })),
        MC = CC.onPlayerPackChange(pC),
        NC = FC.onPageShown(pC);
      return () => {
        nC(), MC(), NC(), GC++
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
export const id = 64;
export const ids = [64];
export const modules = {
  56185: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MAX_LAYER_WIDTH: () => Fm,
      PackTextures: () => sm,
      deviceMaxLayerWidth: () => hm,
      layerWidthFor: () => km,
      packFileUrl: () => Rm,
      packFilesOf: () => Nm,
      packTerrainSources: () => lm,
      webgl1GridColumns: () => bm,
      webgl1LayerWidth: () => am
    });
    var dm = Um(7479),
      xm = Um(3280),
      Am = Um(42533),
      Dm = Um(42798),
      Bm = Um(56188),
      Pm = Um(42796),
      Lm = Um(56190);
    const Fm = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function hm(mm) {
      return (0, xm.c)() || (0, dm.j)() ? Math.min(Fm[mm], 64) : Fm[mm]
    }

    function bm(mm) {
      const Hm = Math.ceil(Math.log2(Math.max(1, mm)));
      return 2 ** Math.ceil(Hm / 2)
    }

    function am(mm, Hm, Um) {
      const dm = null !== Um && Um > 0 ? Um : Am.b.limits.MAX_TEXTURE_SIZE;
      return km(Math.max(1, Math.floor(dm / bm(Hm))), mm)
    }

    function km(mm, Hm) {
      let Um = 1;
      for (; 2 * Um <= Math.min(mm, Hm);) Um *= 2;
      return Um
    }

    function Rm(mm, Hm) {
      return "string" !== typeof mm || "" === mm ? null : "player" === Hm || (0, Bm.e)(mm) ? mm : null
    }
    async function lm(mm, Hm, dm) {
      const xm = await Um.e(9).then((() => Um(40298))),
        {
          sheetLayout: Am,
          sheetWidth: Bm
        } = mm;
      if (Bm > Hm) throw new Error(`the pack's atlas is ${Bm} px wide, not within ${Hm} px`);
      if (!(Am.length === xm.imagesPerAtlas.length && Am.every(((mm, Hm) => mm === xm.imagesPerAtlas[Hm])))) {
        const mm = `the pack's atlas is sheets of ${Am.join(", ")} layers, the built atlas's ${xm.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Am.length < xm.imagesPerAtlas.length) throw new Error(mm);
        console.warn(mm)
      }
      return {
        atlasSheets: [],
        heldUntil: mm.heldUntil,
        texture: Hm => {
          var Um, Am, Bm;
          return null !== (Um = null !== (Am = null !== (Bm = Rm(mm.terrain.texture(Hm), dm)) && void 0 !== Bm ? Bm : xm.animatedBlockTextures[Hm]) && void 0 !== Am ? Am : xm.rotatedBlockTextures[Hm]) && void 0 !== Um ? Um : function(mm, Hm, Um) {
            var dm, xm;
            const Am = null !== (dm = Dm.b[mm]) && void 0 !== dm ? dm : null;
            return null === Am ? null : null !== (xm = Rm(Hm.texture(mm), Um)) && void 0 !== xm ? xm : Am
          }(Hm, mm, dm)
        },
        decoded: Hm => {
          const Um = (0, Pm.g)(Hm);
          return null === Um ? null : (async Hm => {
            const Um = mm.sheetPixels.at(Hm);
            if (Um) {
              mm.sheetPixels[Hm] = null;
              const dm = Bm > 0 ? Um.byteLength / (4 * Bm) : 0;
              return {
                width: Bm,
                height: dm,
                pixels: new Uint8Array(Um.buffer, Um.byteOffset, Um.byteLength)
              }
            }
            const xm = mm.terrain.atlasSheets.at(Hm);
            if (void 0 === xm) throw new Error(`the pack has no atlas sheet ${Hm}`);
            const Am = Rm(xm, dm);
            if (null === Am) throw new Error(`the pack's atlas sheet ${Hm} isn't a pack file`);
            return (0, Pm.k)(Am)
          })(Um)
        }
      }
    }
    const Im = new WeakMap;

    function Nm(mm, Hm) {
      if (null === mm) return null;
      let Um = Im.get(mm);
      void 0 === Um && (Um = {}, Im.set(mm, Um));
      const dm = Um[Hm];
      if (void 0 !== dm) return dm;
      const {
        armourAtlasUrl: xm,
        texture: Am,
        model: Dm
      } = mm, Bm = {
        armourAtlasUrl: () => Rm(xm, Hm),
        textureUrl: mm => Rm(Am(mm), Hm),
        modelUrl: mm => Rm(Dm(mm), Hm)
      };
      return Um[Hm] = Bm, Bm
    }
    class sm {
      constructor(mm) {
        this.host = mm, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (mm, Hm, dm) => {
          const {
            backend: xm
          } = this.host, Am = hm(xm);
          if ("webgl1" !== xm) return Am;
          const [Dm, Bm] = await Promise.all([Um.e(9).then((() => Um(40298))), null !== (mm = null === (Hm = (dm = this.host).maxTextureSize) || void 0 === Hm ? void 0 : Hm.call(dm)) && void 0 !== mm ? mm : null]);
          return am(Am, Dm.imagesPerAtlas.length * Math.max(0, ...Dm.imagesPerAtlas), Bm)
        })().catch((mm => {
          throw this.maxWidth = null, mm
        })), this.maxWidth
      }
      files() {
        return Nm(this.assets, this.owner)
      }
      start() {
        let mm = null;
        const Hm = this.host.feed.subscribe((Hm => {
          const Um = ++this.latest,
            dm = null !== Hm.gameSource ? "game" : null !== mm && null !== mm.gameSource ? "join" : "page";
          mm = Hm, this.host.settling(), this.assetsFor(Hm).then((mm => this.apply(Um, mm, Hm, dm).catch((mm => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", mm)
          }))), (mm => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", mm), this.settled(Um, Hm, null, {
              error: mm,
              source: dm
            })
          }))
        }));
        return () => {
          Hm(), this.latest++, this.ended = !0
        }
      }
      async apply(mm, Hm, Um, dm) {
        const {
          host: xm
        } = this;
        if (mm !== this.latest || xm.stopped()) return;
        const Am = (0, Bm.o)(Um);
        if (this.texturesIn(Hm, Am) && 0 === this.swapping) return void this.settled(mm, Um, Nm(Hm, Am));
        let Dm;
        this.swapping++;
        let Lm = null;
        try {
          Dm = await xm.terrain.swap((mm => {
            var Hm;
            xm.warn(`texture pack texture ${null!==(Hm=mm.name)&&void 0!==Hm?Hm:"(all)"} failed`, mm.error), null !== mm.name && null === (0, Pm.g)(mm.name) || (Lm = mm.error)
          }), (async () => xm.sourcesOf ? xm.sourcesOf(Hm) : null === Hm ? (0, Pm.j)() : lm(Hm, await this.maxLayerWidth(), Am)), {
            wholeAtlas: null !== Hm,
            wanted: () => mm === this.latest
          })
        } catch (Fm) {
          return xm.warn("the texture pack's swap failed: the textures in stay", Fm), void this.settled(mm, Um, null, {
            error: Fm,
            source: dm
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Dm || this.ended) this.settled(mm, Um, null, {
          error: Lm,
          source: dm
        });
        else {
          xm.landed(), this.assets = Hm, this.owner = Am;
          try {
            xm.packSwapped()
          } finally {
            this.settled(mm, Um, this.files())
          }
        }
      }
      async assetsFor(mm) {
        var Hm;
        return (null !== (Hm = this.host.assetsOf) && void 0 !== Hm ? Hm : Lm.j)(mm, await this.maxLayerWidth())
      }
      texturesIn(mm, Hm) {
        return mm === this.assets && (null === mm || Hm === this.owner)
      }
      settled(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        mm !== this.latest || this.ended || this.host.stopped() || this.host.settled(Hm, Um, dm)
      }
    }
  },
  56193: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      followPagePackFiles: () => Am
    });
    var dm = Um(56185),
      xm = Um(56190);

    function Am(mm, Hm, Um, Am, Dm) {
      let Bm, Pm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => (0, xm.j)(mm, (0, dm.deviceMaxLayerWidth)(Um)),
        Lm = 0,
        Fm = null;
      const hm = () => {
          if (null === Fm || null !== Fm.gameSource && !Hm.showsPage()) return;
          const Um = null === Fm.gameSource ? Fm : mm.playerState();
          if (Um.pack === Bm) return;
          Bm = Um.pack;
          const xm = ++Lm;
          Pm(Um).then((mm => {
            xm === Lm && Am((0, dm.packFilesOf)(mm, "player"))
          }), (mm => {
            xm === Lm && (Bm = void 0), Dm("the texture pack's files couldn't be had for the previews: the files in stay", mm)
          }))
        },
        bm = mm.subscribe((mm => {
          Fm = mm, hm()
        })),
        am = mm.onPlayerPackChange(hm),
        km = Hm.onPageShown(hm);
      return () => {
        bm(), am(), km(), Lm++
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
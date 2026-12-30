export const id = 64;
export const ids = [64];
export const modules = {
  55934: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MAX_LAYER_WIDTH: () => Km,
      PackTextures: () => tm,
      deviceMaxLayerWidth: () => ym,
      layerWidthFor: () => bm,
      packFileUrl: () => Vm,
      packFilesOf: () => Pm,
      packTerrainSources: () => Dm,
      webgl1GridColumns: () => em,
      webgl1LayerWidth: () => Fm
    });
    var am = Qm(7526),
      Xm = Qm(3256),
      Om = Qm(42142),
      nm = Qm(42373),
      gm = Qm(55936),
      Ym = Qm(42371),
      cm = Qm(55940);
    const Km = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function ym(mm) {
      return (0, Xm.e)() || (0, am.l)() ? Math.min(Km[mm], 64) : Km[mm]
    }

    function em(mm) {
      const xm = Math.ceil(Math.log2(Math.max(1, mm)));
      return 2 ** Math.ceil(xm / 2)
    }

    function Fm(mm, xm, Qm) {
      const am = null !== Qm && Qm > 0 ? Qm : Om.b.limits.MAX_TEXTURE_SIZE;
      return bm(Math.max(1, Math.floor(am / em(xm))), mm)
    }

    function bm(mm, xm) {
      let Qm = 1;
      for (; 2 * Qm <= Math.min(mm, xm);) Qm *= 2;
      return Qm
    }

    function Vm(mm, xm) {
      return "string" !== typeof mm || "" === mm ? null : "player" === xm || (0, gm.c)(mm) ? mm : null
    }
    async function Dm(mm, xm, am) {
      const Xm = await Qm.e(9).then((() => Qm(40004))),
        {
          sheetLayout: Om,
          sheetWidth: gm
        } = mm;
      if (gm > xm) throw new Error(`the pack's atlas is ${gm} px wide, not within ${xm} px`);
      if (!(Om.length === Xm.imagesPerAtlas.length && Om.every(((mm, xm) => mm === Xm.imagesPerAtlas[xm])))) {
        const mm = `the pack's atlas is sheets of ${Om.join(", ")} layers, the built atlas's ${Xm.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Om.length < Xm.imagesPerAtlas.length) throw new Error(mm);
        console.warn(mm)
      }
      return {
        atlasSheets: [],
        heldUntil: mm.heldUntil,
        texture: xm => {
          var Qm, Om, gm;
          return null !== (Qm = null !== (Om = null !== (gm = Vm(mm.terrain.texture(xm), am)) && void 0 !== gm ? gm : Xm.animatedBlockTextures[xm]) && void 0 !== Om ? Om : Xm.rotatedBlockTextures[xm]) && void 0 !== Qm ? Qm : function(mm, xm, Qm) {
            var am, Xm;
            const Om = null !== (am = nm.b[mm]) && void 0 !== am ? am : null;
            return null === Om ? null : null !== (Xm = Vm(xm.texture(mm), Qm)) && void 0 !== Xm ? Xm : Om
          }(xm, mm, am)
        },
        decoded: xm => {
          const Qm = (0, Ym.f)(xm);
          return null === Qm ? null : (async xm => {
            const Qm = mm.sheetPixels.at(xm);
            if (Qm) {
              mm.sheetPixels[xm] = null;
              const am = gm > 0 ? Qm.byteLength / (4 * gm) : 0;
              return {
                width: gm,
                height: am,
                pixels: new Uint8Array(Qm.buffer, Qm.byteOffset, Qm.byteLength)
              }
            }
            const Xm = mm.terrain.atlasSheets.at(xm);
            if (void 0 === Xm) throw new Error(`the pack has no atlas sheet ${xm}`);
            const Om = Vm(Xm, am);
            if (null === Om) throw new Error(`the pack's atlas sheet ${xm} isn't a pack file`);
            return (0, Ym.l)(Om)
          })(Qm)
        }
      }
    }
    const um = new WeakMap;

    function Pm(mm, xm) {
      if (null === mm) return null;
      let Qm = um.get(mm);
      void 0 === Qm && (Qm = {}, um.set(mm, Qm));
      const am = Qm[xm];
      if (void 0 !== am) return am;
      const {
        armourAtlasUrl: Xm,
        texture: Om,
        model: nm
      } = mm, gm = {
        armourAtlasUrl: () => Vm(Xm, xm),
        textureUrl: mm => Vm(Om(mm), xm),
        modelUrl: mm => Vm(nm(mm), xm)
      };
      return Qm[xm] = gm, gm
    }
    class tm {
      constructor(mm) {
        this.host = mm, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (mm, xm, am) => {
          const {
            backend: Xm
          } = this.host, Om = ym(Xm);
          if ("webgl1" !== Xm) return Om;
          const [nm, gm] = await Promise.all([Qm.e(9).then((() => Qm(40004))), null !== (mm = null === (xm = (am = this.host).maxTextureSize) || void 0 === xm ? void 0 : xm.call(am)) && void 0 !== mm ? mm : null]);
          return Fm(Om, nm.imagesPerAtlas.length * Math.max(0, ...nm.imagesPerAtlas), gm)
        })().catch((mm => {
          throw this.maxWidth = null, mm
        })), this.maxWidth
      }
      files() {
        return Pm(this.assets, this.owner)
      }
      start() {
        let mm = null;
        const xm = this.host.feed.subscribe((xm => {
          const Qm = ++this.latest,
            am = null !== xm.gameSource ? "game" : null !== mm && null !== mm.gameSource ? "join" : "page";
          mm = xm, this.host.settling(), this.assetsFor(xm).then((mm => this.apply(Qm, mm, xm, am).catch((mm => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", mm)
          }))), (mm => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", mm), this.settled(Qm, xm, null, {
              error: mm,
              source: am
            })
          }))
        }));
        return () => {
          xm(), this.latest++, this.ended = !0
        }
      }
      async apply(mm, xm, Qm, am) {
        const {
          host: Xm
        } = this;
        if (mm !== this.latest || Xm.stopped()) return;
        const Om = (0, gm.g)(Qm);
        if (this.texturesIn(xm, Om) && 0 === this.swapping) return void this.settled(mm, Qm, Pm(xm, Om));
        let nm;
        this.swapping++;
        let cm = null;
        try {
          nm = await Xm.terrain.swap((mm => {
            var xm;
            Xm.warn(`texture pack texture ${null!==(xm=mm.name)&&void 0!==xm?xm:"(all)"} failed`, mm.error), null !== mm.name && null === (0, Ym.f)(mm.name) || (cm = mm.error)
          }), (async () => Xm.sourcesOf ? Xm.sourcesOf(xm) : null === xm ? (0, Ym.h)() : Dm(xm, await this.maxLayerWidth(), Om)), {
            wholeAtlas: null !== xm,
            wanted: () => mm === this.latest
          })
        } catch (Km) {
          return Xm.warn("the texture pack's swap failed: the textures in stay", Km), void this.settled(mm, Qm, null, {
            error: Km,
            source: am
          })
        } finally {
          this.swapping--
        }
        if (!0 !== nm || this.ended) this.settled(mm, Qm, null, {
          error: cm,
          source: am
        });
        else {
          Xm.landed(), this.assets = xm, this.owner = Om;
          try {
            Xm.packSwapped()
          } finally {
            this.settled(mm, Qm, this.files())
          }
        }
      }
      async assetsFor(mm) {
        var xm;
        return (null !== (xm = this.host.assetsOf) && void 0 !== xm ? xm : cm.j)(mm, await this.maxLayerWidth())
      }
      texturesIn(mm, xm) {
        return mm === this.assets && (null === mm || xm === this.owner)
      }
      settled(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        mm !== this.latest || this.ended || this.host.stopped() || this.host.settled(xm, Qm, am)
      }
    }
  },
  55947: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      followPagePackFiles: () => Om
    });
    var am = Qm(55934),
      Xm = Qm(55940);

    function Om(mm, xm, Qm, Om, nm) {
      let gm, Ym = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => (0, Xm.j)(mm, (0, am.deviceMaxLayerWidth)(Qm)),
        cm = 0,
        Km = null;
      const ym = () => {
          if (null === Km || null !== Km.gameSource && !xm.showsPage()) return;
          const Qm = null === Km.gameSource ? Km : mm.playerState();
          if (Qm.pack === gm) return;
          gm = Qm.pack;
          const Xm = ++cm;
          Ym(Qm).then((mm => {
            Xm === cm && Om((0, am.packFilesOf)(mm, "player"))
          }), (mm => {
            Xm === cm && (gm = void 0), nm("the texture pack's files couldn't be had for the previews: the files in stay", mm)
          }))
        },
        em = mm.subscribe((mm => {
          Km = mm, ym()
        })),
        Fm = mm.onPlayerPackChange(ym),
        bm = xm.onPageShown(ym);
      return () => {
        em(), Fm(), bm(), cm++
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 63;
export const ids = [63];
export const modules = {
  55548: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      MAX_LAYER_WIDTH: () => vi,
      PackTextures: () => di,
      deviceMaxLayerWidth: () => Si,
      layerWidthFor: () => Zi,
      packFileUrl: () => Xi,
      packFilesOf: () => Yi,
      packTerrainSources: () => Qi,
      webgl1GridColumns: () => Pi,
      webgl1LayerWidth: () => Di
    });
    var ei = Ui(7152),
      Ri = Ui(3137),
      Wi = Ui(41771),
      mi = Ui(41986),
      li = Ui(55555),
      Gi = Ui(41984),
      Ii = Ui(55557);
    const vi = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Si(ii) {
      return (0, Ri.e)() || (0, ei.n)() ? Math.min(vi[ii], 64) : vi[ii]
    }

    function Pi(ii) {
      const ui = Math.ceil(Math.log2(Math.max(1, ii)));
      return 2 ** Math.ceil(ui / 2)
    }

    function Di(ii, ui, Ui) {
      const ei = null !== Ui && Ui > 0 ? Ui : Wi.d.limits.MAX_TEXTURE_SIZE;
      return Zi(Math.max(1, Math.floor(ei / Pi(ui))), ii)
    }

    function Zi(ii, ui) {
      let Ui = 1;
      for (; 2 * Ui <= Math.min(ii, ui);) Ui *= 2;
      return Ui
    }

    function Xi(ii, ui) {
      return "string" !== typeof ii || "" === ii ? null : "player" === ui || (0, li.b)(ii) ? ii : null
    }
    async function Qi(ii, ui, ei) {
      const Ri = await Ui.e(9).then((() => Ui(39557))),
        {
          sheetLayout: Wi,
          sheetWidth: li
        } = ii;
      if (li > ui) throw new Error(`the pack's atlas is ${li} px wide, not within ${ui} px`);
      if (!(Wi.length === Ri.imagesPerAtlas.length && Wi.every(((ii, ui) => ii === Ri.imagesPerAtlas[ui])))) {
        const ii = `the pack's atlas is sheets of ${Wi.join(", ")} layers, the built atlas's ${Ri.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Wi.length < Ri.imagesPerAtlas.length) throw new Error(ii);
        console.warn(ii)
      }
      return {
        atlasSheets: [],
        heldUntil: ii.heldUntil,
        texture: ui => {
          var Ui, Wi, li;
          return null !== (Ui = null !== (Wi = null !== (li = Xi(ii.terrain.texture(ui), ei)) && void 0 !== li ? li : Ri.animatedBlockTextures[ui]) && void 0 !== Wi ? Wi : Ri.rotatedBlockTextures[ui]) && void 0 !== Ui ? Ui : function(ii, ui, Ui) {
            var ei, Ri;
            const Wi = null !== (ei = mi.e[ii]) && void 0 !== ei ? ei : null;
            return null === Wi ? null : null !== (Ri = Xi(ui.texture(ii), Ui)) && void 0 !== Ri ? Ri : Wi
          }(ui, ii, ei)
        },
        decoded: ui => {
          const Ui = (0, Gi.h)(ui);
          return null === Ui ? null : (async ui => {
            const Ui = ii.sheetPixels.at(ui);
            if (Ui) {
              ii.sheetPixels[ui] = null;
              const ei = li > 0 ? Ui.byteLength / (4 * li) : 0;
              return {
                width: li,
                height: ei,
                pixels: new Uint8Array(Ui.buffer, Ui.byteOffset, Ui.byteLength)
              }
            }
            const Ri = ii.terrain.atlasSheets.at(ui);
            if (void 0 === Ri) throw new Error(`the pack has no atlas sheet ${ui}`);
            const Wi = Xi(Ri, ei);
            if (null === Wi) throw new Error(`the pack's atlas sheet ${ui} isn't a pack file`);
            return (0, Gi.m)(Wi)
          })(Ui)
        }
      }
    }
    const zi = new WeakMap;

    function Yi(ii, ui) {
      if (null === ii) return null;
      let Ui = zi.get(ii);
      void 0 === Ui && (Ui = {}, zi.set(ii, Ui));
      const ei = Ui[ui];
      if (void 0 !== ei) return ei;
      const {
        armourAtlasUrl: Ri,
        texture: Wi,
        model: mi
      } = ii, li = {
        armourAtlasUrl: () => Xi(Ri, ui),
        textureUrl: ii => Xi(Wi(ii), ui),
        modelUrl: ii => Xi(mi(ii), ui)
      };
      return Ui[ui] = li, li
    }
    class di {
      constructor(ii) {
        this.host = ii, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ii, ui, ei) => {
          const {
            backend: Ri
          } = this.host, Wi = Si(Ri);
          if ("webgl1" !== Ri) return Wi;
          const [mi, li] = await Promise.all([Ui.e(9).then((() => Ui(39557))), null !== (ii = null === (ui = (ei = this.host).maxTextureSize) || void 0 === ui ? void 0 : ui.call(ei)) && void 0 !== ii ? ii : null]);
          return Di(Wi, mi.imagesPerAtlas.length * Math.max(0, ...mi.imagesPerAtlas), li)
        })().catch((ii => {
          throw this.maxWidth = null, ii
        })), this.maxWidth
      }
      files() {
        return Yi(this.assets, this.owner)
      }
      start() {
        let ii = null;
        const ui = this.host.feed.subscribe((ui => {
          const Ui = ++this.latest,
            ei = null !== ui.gameSource ? "game" : null !== ii && null !== ii.gameSource ? "join" : "page";
          ii = ui, this.host.settling(), this.assetsFor(ui).then((ii => this.apply(Ui, ii, ui, ei).catch((ii => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ii)
          }))), (ii => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ii), this.settled(Ui, ui, null, {
              error: ii,
              source: ei
            })
          }))
        }));
        return () => {
          ui(), this.latest++, this.ended = !0
        }
      }
      async apply(ii, ui, Ui, ei) {
        const {
          host: Ri
        } = this;
        if (ii !== this.latest || Ri.stopped()) return;
        const Wi = (0, li.h)(Ui);
        if (this.texturesIn(ui, Wi) && 0 === this.swapping) return void this.settled(ii, Ui, Yi(ui, Wi));
        let mi;
        this.swapping++;
        let Ii = null;
        try {
          mi = await Ri.terrain.swap((ii => {
            var ui;
            Ri.warn(`texture pack texture ${null!==(ui=ii.name)&&void 0!==ui?ui:"(all)"} failed`, ii.error), null !== ii.name && null === (0, Gi.h)(ii.name) || (Ii = ii.error)
          }), (async () => Ri.sourcesOf ? Ri.sourcesOf(ui) : null === ui ? (0, Gi.i)() : Qi(ui, await this.maxLayerWidth(), Wi)), {
            wholeAtlas: null !== ui,
            wanted: () => ii === this.latest
          })
        } catch (vi) {
          return Ri.warn("the texture pack's swap failed: the textures in stay", vi), void this.settled(ii, Ui, null, {
            error: vi,
            source: ei
          })
        } finally {
          this.swapping--
        }
        if (!0 !== mi || this.ended) this.settled(ii, Ui, null, {
          error: Ii,
          source: ei
        });
        else {
          Ri.landed(), this.assets = ui, this.owner = Wi;
          try {
            Ri.packSwapped()
          } finally {
            this.settled(ii, Ui, this.files())
          }
        }
      }
      async assetsFor(ii) {
        var ui;
        return (null !== (ui = this.host.assetsOf) && void 0 !== ui ? ui : Ii.l)(ii, await this.maxLayerWidth())
      }
      texturesIn(ii, ui) {
        return ii === this.assets && (null === ii || ui === this.owner)
      }
      settled(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ii !== this.latest || this.ended || this.host.stopped() || this.host.settled(ui, Ui, ei)
      }
    }
  },
  55562: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      followPagePackFiles: () => Wi
    });
    var ei = Ui(55548),
      Ri = Ui(55557);

    function Wi(ii, ui, Ui, Wi, mi) {
      let li, Gi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii => (0, Ri.l)(ii, (0, ei.deviceMaxLayerWidth)(Ui)),
        Ii = 0,
        vi = null;
      const Si = () => {
          if (null === vi || null !== vi.gameSource && !ui.showsPage()) return;
          const Ui = null === vi.gameSource ? vi : ii.playerState();
          if (Ui.pack === li) return;
          li = Ui.pack;
          const Ri = ++Ii;
          Gi(Ui).then((ii => {
            Ri === Ii && Wi((0, ei.packFilesOf)(ii, "player"))
          }), (ii => {
            Ri === Ii && (li = void 0), mi("the texture pack's files couldn't be had for the previews: the files in stay", ii)
          }))
        },
        Pi = ii.subscribe((ii => {
          vi = ii, Si()
        })),
        Di = ii.onPlayerPackChange(Si),
        Zi = ui.onPageShown(Si);
      return () => {
        Pi(), Di(), Zi(), Ii++
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
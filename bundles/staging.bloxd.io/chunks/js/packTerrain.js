export const id = 62;
export const ids = [62];
export const modules = {
  55397: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      MAX_LAYER_WIDTH: () => NF,
      PackTextures: () => QF,
      deviceMaxLayerWidth: () => rF,
      layerWidthFor: () => JF,
      packFileUrl: () => GF,
      packFilesOf: () => vF,
      packTerrainSources: () => eF,
      webgl1GridColumns: () => AF,
      webgl1LayerWidth: () => CF
    });
    var EF = yF(6824),
      VF = yF(3127),
      UF = yF(41755),
      ZF = yF(41999),
      pF = yF(55405),
      uF = yF(41990),
      HF = yF(55408);
    const NF = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function rF(FF) {
      return (0, VF.b)() || (0, EF.l)() ? Math.min(NF[FF], 64) : NF[FF]
    }

    function AF(FF) {
      const LF = Math.ceil(Math.log2(Math.max(1, FF)));
      return 2 ** Math.ceil(LF / 2)
    }

    function CF(FF, LF, yF) {
      const EF = null !== yF && yF > 0 ? yF : UF.e.limits.MAX_TEXTURE_SIZE;
      return JF(Math.max(1, Math.floor(EF / AF(LF))), FF)
    }

    function JF(FF, LF) {
      let yF = 1;
      for (; 2 * yF <= Math.min(FF, LF);) yF *= 2;
      return yF
    }

    function GF(FF, LF) {
      return "string" !== typeof FF || "" === FF ? null : "player" === LF || (0, pF.b)(FF) ? FF : null
    }
    async function eF(FF, LF, EF) {
      const VF = await yF.e(9).then((() => yF(39554))),
        {
          sheetLayout: UF,
          sheetWidth: pF
        } = FF;
      if (pF > LF) throw new Error(`the pack's atlas is ${pF} px wide, not within ${LF} px`);
      if (!(UF.length === VF.imagesPerAtlas.length && UF.every(((FF, LF) => FF === VF.imagesPerAtlas[LF])))) {
        const FF = `the pack's atlas is sheets of ${UF.join(", ")} layers, the built atlas's ${VF.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (UF.length < VF.imagesPerAtlas.length) throw new Error(FF);
        console.warn(FF)
      }
      return {
        atlasSheets: [],
        heldUntil: FF.heldUntil,
        texture: LF => {
          var yF, UF, pF;
          return null !== (yF = null !== (UF = null !== (pF = GF(FF.terrain.texture(LF), EF)) && void 0 !== pF ? pF : VF.animatedBlockTextures[LF]) && void 0 !== UF ? UF : VF.rotatedBlockTextures[LF]) && void 0 !== yF ? yF : function(FF, LF, yF) {
            var EF, VF;
            const UF = null !== (EF = ZF.d[FF]) && void 0 !== EF ? EF : null;
            return null === UF ? null : null !== (VF = GF(LF.texture(FF), yF)) && void 0 !== VF ? VF : UF
          }(LF, FF, EF)
        },
        decoded: LF => {
          const yF = (0, uF.h)(LF);
          return null === yF ? null : (async LF => {
            const yF = FF.sheetPixels.at(LF);
            if (yF) {
              FF.sheetPixels[LF] = null;
              const EF = pF > 0 ? yF.byteLength / (4 * pF) : 0;
              return {
                width: pF,
                height: EF,
                pixels: new Uint8Array(yF.buffer, yF.byteOffset, yF.byteLength)
              }
            }
            const VF = FF.terrain.atlasSheets.at(LF);
            if (void 0 === VF) throw new Error(`the pack has no atlas sheet ${LF}`);
            const UF = GF(VF, EF);
            if (null === UF) throw new Error(`the pack's atlas sheet ${LF} isn't a pack file`);
            return (0, uF.n)(UF)
          })(yF)
        }
      }
    }
    const bF = new WeakMap;

    function vF(FF, LF) {
      if (null === FF) return null;
      let yF = bF.get(FF);
      void 0 === yF && (yF = {}, bF.set(FF, yF));
      const EF = yF[LF];
      if (void 0 !== EF) return EF;
      const {
        armourAtlasUrl: VF,
        texture: UF,
        model: ZF
      } = FF, pF = {
        armourAtlasUrl: () => GF(VF, LF),
        textureUrl: FF => GF(UF(FF), LF),
        modelUrl: FF => GF(ZF(FF), LF)
      };
      return yF[LF] = pF, pF
    }
    class QF {
      constructor(FF) {
        this.host = FF, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (FF, LF, EF) => {
          const {
            backend: VF
          } = this.host, UF = rF(VF);
          if ("webgl1" !== VF) return UF;
          const [ZF, pF] = await Promise.all([yF.e(9).then((() => yF(39554))), null !== (FF = null === (LF = (EF = this.host).maxTextureSize) || void 0 === LF ? void 0 : LF.call(EF)) && void 0 !== FF ? FF : null]);
          return CF(UF, ZF.imagesPerAtlas.length * Math.max(0, ...ZF.imagesPerAtlas), pF)
        })().catch((FF => {
          throw this.maxWidth = null, FF
        })), this.maxWidth
      }
      files() {
        return vF(this.assets, this.owner)
      }
      start() {
        let FF = null;
        const LF = this.host.feed.subscribe((LF => {
          const yF = ++this.latest,
            EF = null !== LF.gameSource ? "game" : null !== FF && null !== FF.gameSource ? "join" : "page";
          FF = LF, this.host.settling(), this.assetsFor(LF).then((FF => this.apply(yF, FF, LF, EF).catch((FF => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", FF)
          }))), (FF => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", FF), this.settled(yF, LF, null, {
              error: FF,
              source: EF
            })
          }))
        }));
        return () => {
          LF(), this.latest++, this.ended = !0
        }
      }
      async apply(FF, LF, yF, EF) {
        const {
          host: VF
        } = this;
        if (FF !== this.latest || VF.stopped()) return;
        const UF = (0, pF.l)(yF);
        if (this.texturesIn(LF, UF) && 0 === this.swapping) return void this.settled(FF, yF, vF(LF, UF));
        let ZF;
        this.swapping++;
        let HF = null;
        try {
          ZF = await VF.terrain.swap((FF => {
            var LF;
            VF.warn(`texture pack texture ${null!==(LF=FF.name)&&void 0!==LF?LF:"(all)"} failed`, FF.error), null !== FF.name && null === (0, uF.h)(FF.name) || (HF = FF.error)
          }), (async () => VF.sourcesOf ? VF.sourcesOf(LF) : null === LF ? (0, uF.j)() : eF(LF, await this.maxLayerWidth(), UF)), {
            wholeAtlas: null !== LF,
            wanted: () => FF === this.latest
          })
        } catch (NF) {
          return VF.warn("the texture pack's swap failed: the textures in stay", NF), void this.settled(FF, yF, null, {
            error: NF,
            source: EF
          })
        } finally {
          this.swapping--
        }
        if (!0 !== ZF || this.ended) this.settled(FF, yF, null, {
          error: HF,
          source: EF
        });
        else {
          VF.landed(), this.assets = LF, this.owner = UF;
          try {
            VF.packSwapped()
          } finally {
            this.settled(FF, yF, this.files())
          }
        }
      }
      async assetsFor(FF) {
        var LF;
        return (null !== (LF = this.host.assetsOf) && void 0 !== LF ? LF : HF.j)(FF, await this.maxLayerWidth())
      }
      texturesIn(FF, LF) {
        return FF === this.assets && (null === FF || LF === this.owner)
      }
      settled(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        FF !== this.latest || this.ended || this.host.stopped() || this.host.settled(LF, yF, EF)
      }
    }
  },
  55411: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      followPagePackFiles: () => UF
    });
    var EF = yF(55397),
      VF = yF(55408);

    function UF(FF, LF, yF, UF, ZF) {
      let pF, uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => (0, VF.j)(FF, (0, EF.deviceMaxLayerWidth)(yF)),
        HF = 0,
        NF = null;
      const rF = () => {
          if (null === NF || null !== NF.gameSource && !LF.showsPage()) return;
          const yF = null === NF.gameSource ? NF : FF.playerState();
          if (yF.pack === pF) return;
          pF = yF.pack;
          const VF = ++HF;
          uF(yF).then((FF => {
            VF === HF && UF((0, EF.packFilesOf)(FF, "player"))
          }), (FF => {
            VF === HF && (pF = void 0), ZF("the texture pack's files couldn't be had for the previews: the files in stay", FF)
          }))
        },
        AF = FF.subscribe((FF => {
          NF = FF, rF()
        })),
        CF = FF.onPlayerPackChange(rF),
        JF = LF.onPageShown(rF);
      return () => {
        AF(), CF(), JF(), HF++
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
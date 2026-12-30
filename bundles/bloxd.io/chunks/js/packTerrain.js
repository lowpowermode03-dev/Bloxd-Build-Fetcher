export const id = 64;
export const ids = [64];
export const modules = {
  56338: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MAX_LAYER_WIDTH: () => ID,
      PackTextures: () => bD,
      deviceMaxLayerWidth: () => uD,
      layerWidthFor: () => CD,
      packFileUrl: () => FD,
      packFilesOf: () => eD,
      packTerrainSources: () => jD,
      webgl1GridColumns: () => yD,
      webgl1LayerWidth: () => SD
    });
    var cD = aD(7594),
      mD = aD(3295),
      kD = aD(42511),
      TD = aD(42765),
      vD = aD(56346),
      nD = aD(42761),
      sD = aD(56348);
    const ID = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function uD(DD) {
      return (0, mD.d)() || (0, cD.h)() ? Math.min(ID[DD], 64) : ID[DD]
    }

    function yD(DD) {
      const ED = Math.ceil(Math.log2(Math.max(1, DD)));
      return 2 ** Math.ceil(ED / 2)
    }

    function SD(DD, ED, aD) {
      const cD = null !== aD && aD > 0 ? aD : kD.c.limits.MAX_TEXTURE_SIZE;
      return CD(Math.max(1, Math.floor(cD / yD(ED))), DD)
    }

    function CD(DD, ED) {
      let aD = 1;
      for (; 2 * aD <= Math.min(DD, ED);) aD *= 2;
      return aD
    }

    function FD(DD, ED) {
      return "string" !== typeof DD || "" === DD ? null : "player" === ED || (0, vD.b)(DD) ? DD : null
    }
    async function jD(DD, ED, cD) {
      const mD = await aD.e(9).then((() => aD(40331))),
        {
          sheetLayout: kD,
          sheetWidth: vD
        } = DD;
      if (vD > ED) throw new Error(`the pack's atlas is ${vD} px wide, not within ${ED} px`);
      if (!(kD.length === mD.imagesPerAtlas.length && kD.every(((DD, ED) => DD === mD.imagesPerAtlas[ED])))) {
        const DD = `the pack's atlas is sheets of ${kD.join(", ")} layers, the built atlas's ${mD.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (kD.length < mD.imagesPerAtlas.length) throw new Error(DD);
        console.warn(DD)
      }
      return {
        atlasSheets: [],
        heldUntil: DD.heldUntil,
        texture: ED => {
          var aD, kD, vD;
          return null !== (aD = null !== (kD = null !== (vD = FD(DD.terrain.texture(ED), cD)) && void 0 !== vD ? vD : mD.animatedBlockTextures[ED]) && void 0 !== kD ? kD : mD.rotatedBlockTextures[ED]) && void 0 !== aD ? aD : function(DD, ED, aD) {
            var cD, mD;
            const kD = null !== (cD = TD.c[DD]) && void 0 !== cD ? cD : null;
            return null === kD ? null : null !== (mD = FD(ED.texture(DD), aD)) && void 0 !== mD ? mD : kD
          }(ED, DD, cD)
        },
        decoded: ED => {
          const aD = (0, nD.i)(ED);
          return null === aD ? null : (async ED => {
            const aD = DD.sheetPixels.at(ED);
            if (aD) {
              DD.sheetPixels[ED] = null;
              const cD = vD > 0 ? aD.byteLength / (4 * vD) : 0;
              return {
                width: vD,
                height: cD,
                pixels: new Uint8Array(aD.buffer, aD.byteOffset, aD.byteLength)
              }
            }
            const mD = DD.terrain.atlasSheets.at(ED);
            if (void 0 === mD) throw new Error(`the pack has no atlas sheet ${ED}`);
            const kD = FD(mD, cD);
            if (null === kD) throw new Error(`the pack's atlas sheet ${ED} isn't a pack file`);
            return (0, nD.n)(kD)
          })(aD)
        }
      }
    }
    const VD = new WeakMap;

    function eD(DD, ED) {
      if (null === DD) return null;
      let aD = VD.get(DD);
      void 0 === aD && (aD = {}, VD.set(DD, aD));
      const cD = aD[ED];
      if (void 0 !== cD) return cD;
      const {
        armourAtlasUrl: mD,
        texture: kD,
        model: TD
      } = DD, vD = {
        armourAtlasUrl: () => FD(mD, ED),
        textureUrl: DD => FD(kD(DD), ED),
        modelUrl: DD => FD(TD(DD), ED)
      };
      return aD[ED] = vD, vD
    }
    class bD {
      constructor(DD) {
        this.host = DD, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (DD, ED, cD) => {
          const {
            backend: mD
          } = this.host, kD = uD(mD);
          if ("webgl1" !== mD) return kD;
          const [TD, vD] = await Promise.all([aD.e(9).then((() => aD(40331))), null !== (DD = null === (ED = (cD = this.host).maxTextureSize) || void 0 === ED ? void 0 : ED.call(cD)) && void 0 !== DD ? DD : null]);
          return SD(kD, TD.imagesPerAtlas.length * Math.max(0, ...TD.imagesPerAtlas), vD)
        })().catch((DD => {
          throw this.maxWidth = null, DD
        })), this.maxWidth
      }
      files() {
        return eD(this.assets, this.owner)
      }
      start() {
        let DD = null;
        const ED = this.host.feed.subscribe((ED => {
          const aD = ++this.latest,
            cD = null !== ED.gameSource ? "game" : null !== DD && null !== DD.gameSource ? "join" : "page";
          DD = ED, this.host.settling(), this.assetsFor(ED).then((DD => this.apply(aD, DD, ED, cD).catch((DD => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", DD)
          }))), (DD => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", DD), this.settled(aD, ED, null, {
              error: DD,
              source: cD
            })
          }))
        }));
        return () => {
          ED(), this.latest++, this.ended = !0
        }
      }
      async apply(DD, ED, aD, cD) {
        const {
          host: mD
        } = this;
        if (DD !== this.latest || mD.stopped()) return;
        const kD = (0, vD.i)(aD);
        if (this.texturesIn(ED, kD) && 0 === this.swapping) return void this.settled(DD, aD, eD(ED, kD));
        let TD;
        this.swapping++;
        let sD = null;
        try {
          TD = await mD.terrain.swap((DD => {
            var ED;
            mD.warn(`texture pack texture ${null!==(ED=DD.name)&&void 0!==ED?ED:"(all)"} failed`, DD.error), null !== DD.name && null === (0, nD.i)(DD.name) || (sD = DD.error)
          }), (async () => mD.sourcesOf ? mD.sourcesOf(ED) : null === ED ? (0, nD.j)() : jD(ED, await this.maxLayerWidth(), kD)), {
            wholeAtlas: null !== ED,
            wanted: () => DD === this.latest
          })
        } catch (ID) {
          return mD.warn("the texture pack's swap failed: the textures in stay", ID), void this.settled(DD, aD, null, {
            error: ID,
            source: cD
          })
        } finally {
          this.swapping--
        }
        if (!0 !== TD || this.ended) this.settled(DD, aD, null, {
          error: sD,
          source: cD
        });
        else {
          mD.landed(), this.assets = ED, this.owner = kD;
          try {
            mD.packSwapped()
          } finally {
            this.settled(DD, aD, this.files())
          }
        }
      }
      async assetsFor(DD) {
        var ED;
        return (null !== (ED = this.host.assetsOf) && void 0 !== ED ? ED : sD.j)(DD, await this.maxLayerWidth())
      }
      texturesIn(DD, ED) {
        return DD === this.assets && (null === DD || ED === this.owner)
      }
      settled(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        DD !== this.latest || this.ended || this.host.stopped() || this.host.settled(ED, aD, cD)
      }
    }
  },
  56355: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      followPagePackFiles: () => kD
    });
    var cD = aD(56338),
      mD = aD(56348);

    function kD(DD, ED, aD, kD, TD) {
      let vD, nD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => (0, mD.j)(DD, (0, cD.deviceMaxLayerWidth)(aD)),
        sD = 0,
        ID = null;
      const uD = () => {
          if (null === ID || null !== ID.gameSource && !ED.showsPage()) return;
          const aD = null === ID.gameSource ? ID : DD.playerState();
          if (aD.pack === vD) return;
          vD = aD.pack;
          const mD = ++sD;
          nD(aD).then((DD => {
            mD === sD && kD((0, cD.packFilesOf)(DD, "player"))
          }), (DD => {
            mD === sD && (vD = void 0), TD("the texture pack's files couldn't be had for the previews: the files in stay", DD)
          }))
        },
        yD = DD.subscribe((DD => {
          ID = DD, uD()
        })),
        SD = DD.onPlayerPackChange(uD),
        CD = ED.onPageShown(uD);
      return () => {
        yD(), SD(), CD(), sD++
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
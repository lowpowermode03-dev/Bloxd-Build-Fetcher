export const id = 63;
export const ids = [63];
export const modules = {
  55953: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      MAX_LAYER_WIDTH: () => gZ,
      PackTextures: () => oZ,
      deviceMaxLayerWidth: () => IZ,
      layerWidthFor: () => vZ,
      packFileUrl: () => uZ,
      packFilesOf: () => hZ,
      packTerrainSources: () => qZ,
      webgl1GridColumns: () => CZ,
      webgl1LayerWidth: () => KZ
    });
    var aZ = QZ(7301),
      sZ = QZ(3174),
      GZ = QZ(42263),
      pZ = QZ(42526),
      yZ = QZ(55961),
      rZ = QZ(42517),
      NZ = QZ(55969);
    const gZ = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function IZ(ZZ) {
      return (0, sZ.e)() || (0, aZ.m)() ? Math.min(gZ[ZZ], 64) : gZ[ZZ]
    }

    function CZ(ZZ) {
      const fZ = Math.ceil(Math.log2(Math.max(1, ZZ)));
      return 2 ** Math.ceil(fZ / 2)
    }

    function KZ(ZZ, fZ, QZ) {
      const aZ = null !== QZ && QZ > 0 ? QZ : GZ.b.limits.MAX_TEXTURE_SIZE;
      return vZ(Math.max(1, Math.floor(aZ / CZ(fZ))), ZZ)
    }

    function vZ(ZZ, fZ) {
      let QZ = 1;
      for (; 2 * QZ <= Math.min(ZZ, fZ);) QZ *= 2;
      return QZ
    }

    function uZ(ZZ, fZ) {
      return "string" !== typeof ZZ || "" === ZZ ? null : "player" === fZ || (0, yZ.c)(ZZ) ? ZZ : null
    }
    async function qZ(ZZ, fZ, aZ) {
      const sZ = await QZ.e(9).then((() => QZ(40079))),
        {
          sheetLayout: GZ,
          sheetWidth: yZ
        } = ZZ;
      if (yZ > fZ) throw new Error(`the pack's atlas is ${yZ} px wide, not within ${fZ} px`);
      if (!(GZ.length === sZ.imagesPerAtlas.length && GZ.every(((ZZ, fZ) => ZZ === sZ.imagesPerAtlas[fZ])))) {
        const ZZ = `the pack's atlas is sheets of ${GZ.join(", ")} layers, the built atlas's ${sZ.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (GZ.length < sZ.imagesPerAtlas.length) throw new Error(ZZ);
        console.warn(ZZ)
      }
      return {
        atlasSheets: [],
        heldUntil: ZZ.heldUntil,
        texture: fZ => {
          var QZ, GZ, yZ;
          return null !== (QZ = null !== (GZ = null !== (yZ = uZ(ZZ.terrain.texture(fZ), aZ)) && void 0 !== yZ ? yZ : sZ.animatedBlockTextures[fZ]) && void 0 !== GZ ? GZ : sZ.rotatedBlockTextures[fZ]) && void 0 !== QZ ? QZ : function(ZZ, fZ, QZ) {
            var aZ, sZ;
            const GZ = null !== (aZ = pZ.b[ZZ]) && void 0 !== aZ ? aZ : null;
            return null === GZ ? null : null !== (sZ = uZ(fZ.texture(ZZ), QZ)) && void 0 !== sZ ? sZ : GZ
          }(fZ, ZZ, aZ)
        },
        decoded: fZ => {
          const QZ = (0, rZ.k)(fZ);
          return null === QZ ? null : (async fZ => {
            const QZ = ZZ.sheetPixels.at(fZ);
            if (QZ) {
              ZZ.sheetPixels[fZ] = null;
              const aZ = yZ > 0 ? QZ.byteLength / (4 * yZ) : 0;
              return {
                width: yZ,
                height: aZ,
                pixels: new Uint8Array(QZ.buffer, QZ.byteOffset, QZ.byteLength)
              }
            }
            const sZ = ZZ.terrain.atlasSheets.at(fZ);
            if (void 0 === sZ) throw new Error(`the pack has no atlas sheet ${fZ}`);
            const GZ = uZ(sZ, aZ);
            if (null === GZ) throw new Error(`the pack's atlas sheet ${fZ} isn't a pack file`);
            return (0, rZ.m)(GZ)
          })(QZ)
        }
      }
    }
    const zZ = new WeakMap;

    function hZ(ZZ, fZ) {
      if (null === ZZ) return null;
      let QZ = zZ.get(ZZ);
      void 0 === QZ && (QZ = {}, zZ.set(ZZ, QZ));
      const aZ = QZ[fZ];
      if (void 0 !== aZ) return aZ;
      const {
        armourAtlasUrl: sZ,
        texture: GZ,
        model: pZ
      } = ZZ, yZ = {
        armourAtlasUrl: () => uZ(sZ, fZ),
        textureUrl: ZZ => uZ(GZ(ZZ), fZ),
        modelUrl: ZZ => uZ(pZ(ZZ), fZ)
      };
      return QZ[fZ] = yZ, yZ
    }
    class oZ {
      constructor(ZZ) {
        this.host = ZZ, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ZZ, fZ, aZ) => {
          const {
            backend: sZ
          } = this.host, GZ = IZ(sZ);
          if ("webgl1" !== sZ) return GZ;
          const [pZ, yZ] = await Promise.all([QZ.e(9).then((() => QZ(40079))), null !== (ZZ = null === (fZ = (aZ = this.host).maxTextureSize) || void 0 === fZ ? void 0 : fZ.call(aZ)) && void 0 !== ZZ ? ZZ : null]);
          return KZ(GZ, pZ.imagesPerAtlas.length * Math.max(0, ...pZ.imagesPerAtlas), yZ)
        })().catch((ZZ => {
          throw this.maxWidth = null, ZZ
        })), this.maxWidth
      }
      files() {
        return hZ(this.assets, this.owner)
      }
      start() {
        let ZZ = null;
        const fZ = this.host.feed.subscribe((fZ => {
          const QZ = ++this.latest,
            aZ = null !== fZ.gameSource ? "game" : null !== ZZ && null !== ZZ.gameSource ? "join" : "page";
          ZZ = fZ, this.host.settling(), this.assetsFor(fZ).then((ZZ => this.apply(QZ, ZZ, fZ, aZ).catch((ZZ => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ZZ)
          }))), (ZZ => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ZZ), this.settled(QZ, fZ, null, {
              error: ZZ,
              source: aZ
            })
          }))
        }));
        return () => {
          fZ(), this.latest++, this.ended = !0
        }
      }
      async apply(ZZ, fZ, QZ, aZ) {
        const {
          host: sZ
        } = this;
        if (ZZ !== this.latest || sZ.stopped()) return;
        const GZ = (0, yZ.h)(QZ);
        if (this.texturesIn(fZ, GZ) && 0 === this.swapping) return void this.settled(ZZ, QZ, hZ(fZ, GZ));
        let pZ;
        this.swapping++;
        let NZ = null;
        try {
          pZ = await sZ.terrain.swap((ZZ => {
            var fZ;
            sZ.warn(`texture pack texture ${null!==(fZ=ZZ.name)&&void 0!==fZ?fZ:"(all)"} failed`, ZZ.error), null !== ZZ.name && null === (0, rZ.k)(ZZ.name) || (NZ = ZZ.error)
          }), (async () => sZ.sourcesOf ? sZ.sourcesOf(fZ) : null === fZ ? (0, rZ.l)() : qZ(fZ, await this.maxLayerWidth(), GZ)), {
            wholeAtlas: null !== fZ,
            wanted: () => ZZ === this.latest
          })
        } catch (gZ) {
          return sZ.warn("the texture pack's swap failed: the textures in stay", gZ), void this.settled(ZZ, QZ, null, {
            error: gZ,
            source: aZ
          })
        } finally {
          this.swapping--
        }
        if (!0 !== pZ || this.ended) this.settled(ZZ, QZ, null, {
          error: NZ,
          source: aZ
        });
        else {
          sZ.landed(), this.assets = fZ, this.owner = GZ;
          try {
            sZ.packSwapped()
          } finally {
            this.settled(ZZ, QZ, this.files())
          }
        }
      }
      async assetsFor(ZZ) {
        var fZ;
        return (null !== (fZ = this.host.assetsOf) && void 0 !== fZ ? fZ : NZ.g)(ZZ, await this.maxLayerWidth())
      }
      texturesIn(ZZ, fZ) {
        return ZZ === this.assets && (null === ZZ || fZ === this.owner)
      }
      settled(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ZZ !== this.latest || this.ended || this.host.stopped() || this.host.settled(fZ, QZ, aZ)
      }
    }
  },
  55974: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      followPagePackFiles: () => GZ
    });
    var aZ = QZ(55953),
      sZ = QZ(55969);

    function GZ(ZZ, fZ, QZ, GZ, pZ) {
      let yZ, rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ => (0, sZ.g)(ZZ, (0, aZ.deviceMaxLayerWidth)(QZ)),
        NZ = 0,
        gZ = null;
      const IZ = () => {
          if (null === gZ || null !== gZ.gameSource && !fZ.showsPage()) return;
          const QZ = null === gZ.gameSource ? gZ : ZZ.playerState();
          if (QZ.pack === yZ) return;
          yZ = QZ.pack;
          const sZ = ++NZ;
          rZ(QZ).then((ZZ => {
            sZ === NZ && GZ((0, aZ.packFilesOf)(ZZ, "player"))
          }), (ZZ => {
            sZ === NZ && (yZ = void 0), pZ("the texture pack's files couldn't be had for the previews: the files in stay", ZZ)
          }))
        },
        CZ = ZZ.subscribe((ZZ => {
          gZ = ZZ, IZ()
        })),
        KZ = ZZ.onPlayerPackChange(IZ),
        vZ = fZ.onPageShown(IZ);
      return () => {
        CZ(), KZ(), vZ(), NZ++
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
export const id = 303;
export const ids = [303];
export const modules = {
  44896: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      e: () => pZ
    });
    var aZ = QZ(2648);
    let sZ = !1;

    function GZ() {
      sZ = !0
    }

    function pZ() {
      sZ && (sZ = !1, (0, aZ.d)())
    }
  },
  42760: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => pZ,
      k: () => yZ
    });
    let aZ = !1;
    const sZ = [];

    function GZ() {
      return aZ
    }

    function pZ(ZZ) {
      if (aZ === ZZ) return !1;
      aZ = ZZ;
      for (const fZ of sZ) fZ();
      return !0
    }

    function yZ(ZZ) {
      sZ.push(ZZ)
    }
  },
  44893: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      g: () => GZ,
      k: () => yZ
    });
    var aZ = QZ(44456),
      sZ = QZ(42445);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function GZ(ZZ) {
      if (ZZ.queries.drawCensus() < aZ.Bb.BYTES) return null;
      const fZ = ZZ.memoryData(ZZ.scratch(), aZ.Bb.BYTES, 4, "the draw census");
      return null === fZ ? null : {
        terrainOpaque: aZ.Bb.terrainOpaque(fZ, 0),
        terrainTransparent: aZ.Bb.terrainTransparent(fZ, 0),
        terrainPack: aZ.Bb.terrainPack(fZ, 0),
        earthSky: aZ.Bb.earthSky(fZ, 0),
        skyMeshes: aZ.Bb.skyMeshes(fZ, 0),
        regular: aZ.Bb.regular(fZ, 0),
        thin: aZ.Bb.thin(fZ, 0),
        line: aZ.Bb.line(fZ, 0),
        text: aZ.Bb.text(fZ, 0),
        particles: aZ.Bb.particles(fZ, 0),
        terrainParts: aZ.Bb.terrainParts(fZ, 0),
        terrainCompiling: aZ.Bb.terrainCompiling(fZ, 0),
        ringCopiesMax: aZ.Bb.ringCopiesMax(fZ, 0),
        ringBusyWrites: aZ.Bb.ringBusyWrites(fZ, 0),
        glCalls: aZ.Bb.glCalls(fZ, 0),
        glDraws: aZ.Bb.glDraws(fZ, 0),
        glBufferBinds: aZ.Bb.glBufferBinds(fZ, 0),
        glRangeBinds: aZ.Bb.glRangeBinds(fZ, 0),
        glAttributes: aZ.Bb.glAttributes(fZ, 0),
        glUniforms: aZ.Bb.glUniforms(fZ, 0),
        glBufferWrites: aZ.Bb.glBufferWrites(fZ, 0),
        glBufferBytes: aZ.Bb.glBufferBytes(fZ, 0),
        glTextureUploads: aZ.Bb.glTextureUploads(fZ, 0),
        glTextureBytes: aZ.Bb.glTextureBytes(fZ, 0),
        glPrograms: aZ.Bb.glPrograms(fZ, 0),
        glTextureBinds: aZ.Bb.glTextureBinds(fZ, 0)
      }
    }

    function pZ(ZZ) {
      const {
        terrainOpaque: fZ,
        terrainTransparent: QZ,
        earthSky: aZ,
        skyMeshes: sZ,
        regular: GZ,
        thin: pZ,
        line: yZ,
        text: rZ,
        particles: NZ
      } = ZZ;
      return fZ + QZ + aZ + sZ + GZ + pZ + yZ + rZ + NZ
    }

    function yZ() {
      const ZZ = (0, sZ.h)();
      return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isCoreRunning) ? function(ZZ) {
        const fZ = GZ(ZZ);
        if (null === fZ) return [];
        const {
          terrainOpaque: QZ,
          terrainTransparent: aZ,
          terrainPack: sZ,
          earthSky: yZ,
          skyMeshes: rZ,
          regular: NZ,
          thin: gZ,
          line: IZ,
          text: CZ,
          particles: KZ
        } = fZ;
        return [{
          label: "Drawn",
          value: `${pZ(fZ)}`
        }, {
          label: "Terrain",
          value: `${QZ} opaque / ${aZ} transparent (${sZ} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${NZ} / ${gZ}`
        }, {
          label: "Text / Lines",
          value: `${CZ} / ${IZ}`
        }, {
          label: "Sky / Particles",
          value: `${yZ+rZ} / ${KZ}`
        }]
      }(ZZ.api) : []
    }
  },
  44864: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => vZ,
      f: () => CZ,
      g: () => KZ
    });
    var aZ = QZ(2656),
      sZ = QZ(13345),
      GZ = QZ(1610),
      pZ = QZ(44476),
      yZ = QZ(44873),
      rZ = QZ(44481),
      NZ = QZ(44501);
    const gZ = new GZ.b;
    let IZ = !1;

    function CZ() {
      IZ || (IZ = !0, (0, NZ.n)(pZ.i, (ZZ => {
        var fZ, QZ;
        const aZ = (0, rZ.g)(pZ.i, ZZ);
        if (!(0, rZ.d)(aZ)) return;
        const GZ = aZ;
        (0, sZ.i)(GZ.vZ, yZ.c) && KZ(GZ.uZ, {
          icon: GZ.zZ,
          level: GZ.oZ,
          displayName: null !== (fZ = GZ.qZ) && void 0 !== fZ ? fZ : null,
          durationMs: null !== (QZ = GZ.hZ) && void 0 !== QZ ? QZ : null
        })
      })), (0, NZ.n)(pZ.P, (ZZ => {
        const fZ = (0, rZ.g)(pZ.P, ZZ);
        if (!(0, rZ.d)(fZ)) return;
        const QZ = fZ;
        (0, sZ.i)(QZ.vZ, yZ.c) && aZ.d.remove(QZ.uZ)
      })), (0, NZ.g)((() => {
        aZ.d.clear()
      })), (0, sZ.x)((() => {
        aZ.d.clear()
      })))
    }

    function KZ(ZZ, fZ) {
      aZ.d.update(ZZ, fZ), gZ.forEach((fZ => {
        fZ(ZZ)
      }))
    }
    const vZ = {
      localEffectUpdated: {
        watch: ZZ => gZ.add(ZZ)
      }
    }
  },
  44878: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ
    });
    var aZ = QZ(8385),
      sZ = QZ(8383),
      GZ = QZ(44488),
      pZ = QZ(44501);
    const yZ = new Set(aZ.lb),
      rZ = aZ.lb.map((ZZ => (new TextEncoder).encode(ZZ))),
      NZ = new Map;

    function gZ(ZZ, fZ) {
      var QZ;
      return null === (QZ = NZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ]
    }(0, pZ.n)(aZ.Nc.NewOtherEntitySettings, (ZZ => {
      ZZ.payloadKind === sZ.Rc.Msgpack && rZ.some((fZ => function(ZZ, fZ) {
        const QZ = fZ[0];
        for (let aZ = ZZ.indexOf(QZ); - 1 !== aZ && aZ + fZ.length <= ZZ.length; aZ = ZZ.indexOf(QZ, aZ + 1)) {
          let QZ = 1;
          for (; QZ < fZ.length && ZZ[aZ + QZ] === fZ[QZ];) QZ++;
          if (QZ === fZ.length) return !0
        }
        return !1
      }(ZZ.payload, fZ))) && function(ZZ) {
        if (null === ZZ || "object" !== typeof ZZ || null === ZZ.settings || "object" !== typeof ZZ.settings) return;
        const fZ = String(ZZ.eId),
          QZ = ZZ.settings;
        let aZ = NZ.get(fZ);
        for (const sZ in QZ) {
          if (!yZ.has(sZ)) continue;
          const ZZ = QZ[sZ];
          null === ZZ || void 0 === ZZ ? aZ && delete aZ[sZ] : (aZ ??= {}, aZ[sZ] = ZZ)
        }
        aZ && NZ.set(fZ, aZ)
      }((0, GZ.d)(ZZ.payload))
    })), (0, pZ.g)((() => {
      NZ.clear()
    }))
  },
  44873: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(42445);

    function sZ(ZZ) {
      const fZ = (0, aZ.h)();
      return null !== fZ && String(ZZ) === String(fZ.api.localId)
    }
  },
  44857: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => rZ,
      g: () => gZ
    });
    var aZ = QZ(2645),
      sZ = QZ(1610),
      GZ = QZ(44476),
      pZ = QZ(44481),
      yZ = QZ(44501);
    const rZ = new class {
      constructor() {
        this.members = new Map
      }
      apply(ZZ) {
        const fZ = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const aZ of ZZ.Ms) {
          let ZZ = this.members.get(aZ.Xs);
          if (ZZ || (ZZ = {
              name: null,
              settings: {}
            }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
            const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
            Object.assign(ZZ.settings, QZ);
            for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
            fZ.settingChanges.push({
              playerId: aZ.Xs,
              settings: QZ
            })
          }
        }
        for (const aZ of ZZ.Ps) {
          const ZZ = this.members.get(aZ);
          var QZ;
          if (ZZ) this.members.delete(aZ), fZ.removed.push({
            playerId: aZ,
            name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
          })
        }
        return fZ
      }
      has(ZZ) {
        return this.members.has(ZZ)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
      }
      getSettings(ZZ) {
        var fZ;
        return null === (fZ = this.members.get(ZZ)) || void 0 === fZ ? void 0 : fZ.settings
      }
      getSetting(ZZ, fZ) {
        var QZ;
        return null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.settings[fZ]
      }
      clear() {
        this.members.clear()
      }
    };
    let NZ = {};

    function gZ(ZZ) {
      return NZ[ZZ]
    }
    const IZ = new sZ.b;

    function CZ(ZZ) {
      return IZ.add(ZZ)
    }

    function KZ(ZZ) {
      IZ.callEach(ZZ, "a roster listener")
    }(0, yZ.n)(GZ.Z, (ZZ => {
      const fZ = (0, pZ.g)(GZ.Z, ZZ);
      if (void 0 === fZ) return;
      const QZ = fZ.Ms.some((ZZ => {
          let {
            Xs: fZ,
            ds: QZ
          } = ZZ;
          return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
        })),
        {
          added: sZ,
          removed: yZ,
          settingChanges: NZ
        } = rZ.apply(fZ),
        gZ = new Set;
      for (const aZ of NZ)
        for (const ZZ in aZ.settings) gZ.add(ZZ);
      const IZ = QZ || sZ.length > 0 || yZ.length > 0;
      (IZ || gZ.has("hideNameSeed")) && function() {
        const ZZ = new Map;
        for (const fZ of rZ.ids()) {
          const QZ = rZ.getName(fZ),
            aZ = rZ.getSetting(fZ, "hideNameSeed");
          void 0 !== QZ && void 0 !== aZ && null !== aZ && ZZ.set(QZ, aZ)
        }
        aZ.b.replaceAll(ZZ)
      }(), KZ({
        kind: "roster",
        members: IZ,
        settings: gZ
      })
    })), (0, yZ.n)(GZ.L, (ZZ => {
      const fZ = (0, pZ.g)(GZ.L, ZZ);
      if (void 0 !== fZ) {
        for (const {
            nZ: ZZ,
            JZ: QZ,
            cZ: aZ
          }
          of fZ) NZ[ZZ] = {
          ...NZ[ZZ],
          [QZ]: aZ
        };
        KZ({
          kind: "cosmetics",
          updates: fZ
        })
      }
    })), (0, yZ.g)((() => {
      rZ.clear(), NZ = {}, aZ.b.clear(), KZ({
        kind: "reset",
        resume: !1
      })
    })), (0, yZ.k)((() => {
      rZ.clear(), KZ({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44886: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => eZ,
      f: () => zZ,
      g: () => EZ,
      i: () => tZ
    });
    var aZ = QZ(1573),
      sZ = QZ(461),
      GZ = QZ(116),
      pZ = QZ(8385),
      yZ = QZ(44456),
      rZ = QZ(44472),
      NZ = QZ(42445),
      gZ = QZ(44878),
      IZ = QZ(44873),
      CZ = QZ(44857),
      KZ = QZ(44481),
      vZ = QZ(44501);

    function uZ(ZZ) {
      let {
        deadEId: fZ,
        killerEId: QZ,
        killerLifeformType: aZ,
        withItem: sZ,
        killstreak: GZ
      } = ZZ;
      return {
        killer: JZ({
          eId: QZ,
          lifeformType: aZ
        }),
        victim: JZ({
          eId: fZ
        }),
        withItem: sZ,
        killstreak: GZ
      }
    }

    function qZ(ZZ) {
      let {
        killer: fZ,
        victim: QZ,
        withItem: aZ
      } = ZZ;
      return {
        killer: JZ(fZ),
        victim: JZ(QZ),
        withItem: aZ,
        killstreak: 0
      }
    }

    function zZ(ZZ) {
      WZ && LZ((() => "killed" === ZZ.kind ? uZ(ZZ.body) : qZ(ZZ.body)))
    }
    const hZ = "#2727f1",
      oZ = "#912c2c";

    function nZ(ZZ, fZ) {
      var QZ;
      return CZ.f.has(ZZ) ? null === (QZ = CZ.f.getSettings(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ] : (0, gZ.e)(ZZ, fZ)
    }

    function JZ(ZZ) {
      var fZ, QZ, pZ, yZ, gZ;
      let {
        eId: KZ,
        name: vZ,
        colour: uZ,
        lifeformType: qZ
      } = ZZ;
      if (void 0 === KZ || null === KZ || "" === KZ) {
        const ZZ = vZ || null;
        return {
          id: null,
          shownName: ZZ,
          lifeformType: null === ZZ && null !== qZ && void 0 !== qZ ? qZ : null,
          colour: uZ || null,
          local: !1,
          realName: null
        }
      }
      const zZ = String(KZ),
        JZ = null === (fZ = (0, NZ.h)()) || void 0 === fZ ? void 0 : fZ.api,
        cZ = (0, IZ.c)(zZ),
        bZ = null !== (QZ = CZ.f.getName(zZ)) && void 0 !== QZ ? QZ : null,
        AZ = null !== (pZ = nZ(zZ, "hideNameSeed")) && void 0 !== pZ ? pZ : null;
      let WZ = null === bZ ? null : (0, aZ.e)(bZ, !GZ.featureFlags.canSeeRealPlayerNames, AZ) || null,
        SZ = null;
      if (null === WZ && void 0 !== JZ) {
        const ZZ = JZ.getEntityType(zZ);
        "Player" !== ZZ && (WZ = (0, rZ.l)(JZ, +zZ) || null), SZ = sZ.h.includes(ZZ) ? ZZ : null
      }
      return {
        id: zZ,
        shownName: WZ,
        lifeformType: null === WZ && null !== (yZ = null !== (gZ = SZ) && void 0 !== gZ ? gZ : qZ) && void 0 !== yZ ? yZ : null,
        colour: uZ || nZ(zZ, "killfeedColour") || (cZ ? hZ : oZ),
        local: cZ,
        realName: bZ
      }
    }
    const cZ = 32;
    let bZ = [],
      AZ = null,
      WZ = !1,
      SZ = !1;

    function LZ(ZZ) {
      null === AZ ? (bZ.length === cZ && bZ.shift(), bZ.push(ZZ)) : AZ(ZZ())
    }

    function eZ() {
      SZ || (SZ = !0, (0, vZ.n)(pZ.Nc.PlayerKilled, (ZZ => {
        const fZ = (0, KZ.i)(ZZ);
        (0, KZ.d)(fZ) && LZ((() => uZ(fZ)))
      })), (0, vZ.n)(pZ.Nc.CustomKillfeed, (ZZ => {
        const fZ = (0, KZ.i)(ZZ);
        (0, KZ.d)(fZ) && (0, KZ.d)(fZ.killer) && (0, KZ.d)(fZ.victim) && LZ((() => qZ(fZ)))
      })), (0, vZ.g)((() => {
        bZ = []
      })))
    }
    const MZ = Object.freeze([0, 0, 0]),
      XZ = [0, 0, 0],
      dZ = [0, 0, 0],
      EZ = {
        kill: {
          watch(ZZ) {
            if (WZ = !0, 0 === bZ.length) return AZ = ZZ, () => {
              WZ = !1, AZ = null
            };
            const fZ = setTimeout((() => {
              const fZ = bZ;
              bZ = [], AZ = ZZ;
              for (const aZ of fZ) try {
                ZZ(aZ())
              } catch (QZ) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", QZ)
              }
            }), 0);
            return () => {
              clearTimeout(fZ), WZ = !1, AZ = null
            }
          }
        }
      },
      tZ = {
        localPos() {
          const ZZ = (0, NZ.h)();
          if (null === ZZ) return MZ;
          const fZ = ZZ.api.apiView;
          for (let QZ = 0; QZ < 3; QZ++) XZ[QZ] = yZ.t.localPos(fZ, 0, QZ);
          return XZ
        },
        targetedBlockPos() {
          const ZZ = (0, NZ.h)();
          if (null === ZZ || yZ.t.targetBlockId(ZZ.api.apiView, 0) === yZ.Xc) return null;
          for (let fZ = 0; fZ < 3; fZ++) dZ[fZ] = yZ.t.targetBlock(ZZ.api.apiView, 0, fZ);
          return dZ
        }
      }
  },
  42048: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 1024,
      sZ = 1024 * aZ;

    function GZ(ZZ) {
      return (ZZ / sZ).toFixed(1)
    }
  },
  44882: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      e: () => sZ,
      i: () => pZ
    });
    var aZ = QZ(44646);
    const sZ = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let GZ = 0;

    function pZ() {
      GZ++
    }
    class yZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => GZ;
        this.menus = ZZ, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ZZ()
      }
      blurred(ZZ) {
        this.blurAtMs = ZZ
      }
      focused(ZZ) {
        this.focusAtMs = ZZ
      }
      lockChanged(ZZ, fZ, QZ) {
        this.lockLostAtMs = !ZZ && fZ ? QZ : -1, ZZ && (this.menusSeen = this.menus())
      }
      shown(ZZ) {
        this.lastShowMs = ZZ, this.menusSeen = this.menus()
      }
      causeAt(ZZ) {
        const fZ = fZ => fZ >= 0 && fZ >= this.lastShowMs && ZZ - fZ <= 3e3 ? ZZ - fZ : NaN,
          QZ = this.focusAtMs > this.blurAtMs && this.focusAtMs <= ZZ ? NaN : fZ(this.blurAtMs),
          aZ = fZ(this.lockLostAtMs);
        let sZ = "none";
        return Number.isNaN(aZ) || this.menus() === this.menusSeen ? !Number.isNaN(aZ) && (Number.isNaN(QZ) || this.lockLostAtMs <= this.blurAtMs) ? sZ = "lock_loss_first" : Number.isNaN(QZ) || (sZ = "blur") : sZ = "lock_loss_menu", {
          reason: sZ,
          blurToHideMs: QZ,
          lockLossToHideMs: aZ
        }
      }
      listen() {
        const ZZ = ZZ => {
            this.blurred(ZZ.timeStamp)
          },
          fZ = ZZ => {
            this.focused(ZZ.timeStamp)
          };
        window.addEventListener("blur", ZZ), window.addEventListener("focus", fZ);
        const QZ = (0, aZ.L)(((ZZ, fZ) => {
          this.lockChanged(ZZ, (0, aZ.l)(), fZ)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", ZZ), window.removeEventListener("focus", fZ), QZ()
        }
      }
      stop() {
        var ZZ;
        null === (ZZ = this.unlisten) || void 0 === ZZ || ZZ.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
export const id = 301;
export const ids = [301];
export const modules = {
  44330: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => fV
    });
    var kV = FV(2657);
    let iV = !1;

    function lV() {
      iV = !0
    }

    function fV() {
      iV && (iV = !1, (0, kV.c)())
    }
  },
  42131: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      h: () => fV,
      i: () => KV
    });
    let kV = !1;
    const iV = [];

    function lV() {
      return kV
    }

    function fV(VV) {
      if (kV === VV) return !1;
      kV = VV;
      for (const GV of iV) GV();
      return !0
    }

    function KV(VV) {
      iV.push(VV)
    }
  },
  44326: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => lV,
      j: () => KV
    });
    var kV = FV(43945),
      iV = FV(41823);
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

    function lV(VV) {
      if (VV.queries.drawCensus() < kV.Cb.BYTES) return null;
      const GV = VV.memoryData(VV.scratch(), kV.Cb.BYTES, 4, "the draw census");
      return null === GV ? null : {
        terrainOpaque: kV.Cb.terrainOpaque(GV, 0),
        terrainTransparent: kV.Cb.terrainTransparent(GV, 0),
        terrainPack: kV.Cb.terrainPack(GV, 0),
        earthSky: kV.Cb.earthSky(GV, 0),
        skyMeshes: kV.Cb.skyMeshes(GV, 0),
        regular: kV.Cb.regular(GV, 0),
        thin: kV.Cb.thin(GV, 0),
        line: kV.Cb.line(GV, 0),
        text: kV.Cb.text(GV, 0),
        particles: kV.Cb.particles(GV, 0),
        terrainParts: kV.Cb.terrainParts(GV, 0),
        terrainCompiling: kV.Cb.terrainCompiling(GV, 0),
        ringCopiesMax: kV.Cb.ringCopiesMax(GV, 0),
        ringBusyWrites: kV.Cb.ringBusyWrites(GV, 0),
        glCalls: kV.Cb.glCalls(GV, 0),
        glDraws: kV.Cb.glDraws(GV, 0),
        glBufferBinds: kV.Cb.glBufferBinds(GV, 0),
        glRangeBinds: kV.Cb.glRangeBinds(GV, 0),
        glAttributes: kV.Cb.glAttributes(GV, 0),
        glUniforms: kV.Cb.glUniforms(GV, 0),
        glBufferWrites: kV.Cb.glBufferWrites(GV, 0),
        glBufferBytes: kV.Cb.glBufferBytes(GV, 0),
        glTextureUploads: kV.Cb.glTextureUploads(GV, 0),
        glTextureBytes: kV.Cb.glTextureBytes(GV, 0),
        glPrograms: kV.Cb.glPrograms(GV, 0),
        glTextureBinds: kV.Cb.glTextureBinds(GV, 0)
      }
    }

    function fV(VV) {
      const {
        terrainOpaque: GV,
        terrainTransparent: FV,
        earthSky: kV,
        skyMeshes: iV,
        regular: lV,
        thin: fV,
        line: KV,
        text: yV,
        particles: IV
      } = VV;
      return GV + FV + kV + iV + lV + fV + KV + yV + IV
    }

    function KV() {
      const VV = (0, iV.g)();
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isCoreRunning) ? function(VV) {
        const GV = lV(VV);
        if (null === GV) return [];
        const {
          terrainOpaque: FV,
          terrainTransparent: kV,
          terrainPack: iV,
          earthSky: KV,
          skyMeshes: yV,
          regular: IV,
          thin: dV,
          line: XV,
          text: MV,
          particles: LV
        } = GV;
        return [{
          label: "Drawn",
          value: `${fV(GV)}`
        }, {
          label: "Terrain",
          value: `${FV} opaque / ${kV} transparent (${iV} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${IV} / ${dV}`
        }, {
          label: "Text / Lines",
          value: `${MV} / ${XV}`
        }, {
          label: "Sky / Particles",
          value: `${KV+yV} / ${LV}`
        }]
      }(VV.api) : []
    }
  },
  44296: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RV,
      g: () => LV,
      k: () => jV
    });
    var kV = FV(2664),
      iV = FV(12828),
      lV = FV(1692),
      fV = FV(41823),
      KV = FV(43966),
      yV = FV(43970),
      IV = FV(43980);
    const dV = new lV.b;
    let XV = !1;

    function MV(VV) {
      const GV = (0, fV.g)();
      return null !== GV && +VV === GV.api.localId
    }

    function LV() {
      XV || (XV = !0, (0, IV.o)(KV.o, (VV => {
        var GV, FV;
        const kV = (0, yV.h)(KV.o, VV);
        if (!(0, yV.d)(kV)) return;
        const lV = kV;
        (0, iV.e)(lV.kV, MV) && jV(lV.iV, {
          icon: lV.fV,
          level: lV.yV,
          displayName: null !== (GV = lV.lV) && void 0 !== GV ? GV : null,
          durationMs: null !== (FV = lV.KV) && void 0 !== FV ? FV : null
        })
      })), (0, IV.o)(KV.O, (VV => {
        const GV = (0, yV.h)(KV.O, VV);
        if (!(0, yV.d)(GV)) return;
        const FV = GV;
        (0, iV.e)(FV.kV, MV) && kV.b.remove(FV.iV)
      })), (0, IV.i)((() => {
        kV.b.clear()
      })), (0, iV.m)((() => {
        kV.b.clear()
      })))
    }

    function jV(VV, GV) {
      kV.b.update(VV, GV), dV.forEach((GV => {
        GV(VV)
      }))
    }
    const RV = {
      localEffectUpdated: {
        watch: VV => dV.add(VV)
      }
    }
  },
  44299: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV
    });
    var kV = FV(7867),
      iV = FV(7861),
      lV = FV(43974),
      fV = FV(43980);
    const KV = new Set(kV.W),
      yV = kV.W.map((VV => (new TextEncoder).encode(VV))),
      IV = new Map;

    function dV(VV, GV) {
      var FV;
      return null === (FV = IV.get(VV)) || void 0 === FV ? void 0 : FV[GV]
    }(0, fV.o)(kV.zc.NewOtherEntitySettings, (VV => {
      VV.payloadKind === iV.vc.Msgpack && yV.some((GV => function(VV, GV) {
        const FV = GV[0];
        for (let kV = VV.indexOf(FV); - 1 !== kV && kV + GV.length <= VV.length; kV = VV.indexOf(FV, kV + 1)) {
          let FV = 1;
          for (; FV < GV.length && VV[kV + FV] === GV[FV];) FV++;
          if (FV === GV.length) return !0
        }
        return !1
      }(VV.payload, GV))) && function(VV) {
        if (null === VV || "object" !== typeof VV || null === VV.settings || "object" !== typeof VV.settings) return;
        const GV = String(VV.eId),
          FV = VV.settings;
        let kV = IV.get(GV);
        for (const iV in FV) {
          if (!KV.has(iV)) continue;
          const VV = FV[iV];
          null === VV || void 0 === VV ? kV && delete kV[iV] : (kV ??= {}, kV[iV] = VV)
        }
        kV && IV.set(GV, kV)
      }((0, lV.e)(VV.payload))
    })), (0, fV.i)((() => {
      IV.clear()
    }))
  },
  44293: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV,
      g: () => yV,
      h: () => dV
    });
    var kV = FV(2653),
      iV = FV(1692),
      lV = FV(43966),
      fV = FV(43970),
      KV = FV(43980);
    const yV = new class {
      constructor() {
        this.members = new Map
      }
      apply(VV) {
        const GV = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kV of VV.tV) {
          let VV = this.members.get(kV.qV);
          if (VV || (VV = {
              name: null,
              settings: {}
            }, this.members.set(kV.qV, VV), GV.added.push(kV.qV)), null !== kV.AV && (VV.name = kV.AV), null !== kV.TV || kV.cV.length > 0) {
            const FV = null === kV.TV ? {} : JSON.parse(kV.TV);
            Object.assign(VV.settings, FV);
            for (const GV of kV.cV) delete VV.settings[GV], FV[GV] = void 0;
            GV.settingChanges.push({
              playerId: kV.qV,
              settings: FV
            })
          }
        }
        for (const kV of VV.pV) {
          const VV = this.members.get(kV);
          var FV;
          if (VV) this.members.delete(kV), GV.removed.push({
            playerId: kV,
            name: null !== (FV = VV.name) && void 0 !== FV ? FV : void 0
          })
        }
        return GV
      }
      has(VV) {
        return this.members.has(VV)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(VV) {
        var GV, FV;
        return null !== (GV = null === (FV = this.members.get(VV)) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : void 0
      }
      getSettings(VV) {
        var GV;
        return null === (GV = this.members.get(VV)) || void 0 === GV ? void 0 : GV.settings
      }
      getSetting(VV, GV) {
        var FV;
        return null === (FV = this.members.get(VV)) || void 0 === FV ? void 0 : FV.settings[GV]
      }
      clear() {
        this.members.clear()
      }
    };
    let IV = {};

    function dV(VV) {
      return IV[VV]
    }
    const XV = new iV.b;

    function MV(VV) {
      return XV.add(VV)
    }

    function LV(VV) {
      XV.callEach(VV, "a roster listener")
    }(0, KV.o)(lV.T, (VV => {
      const GV = (0, fV.h)(lV.T, VV);
      if (void 0 === GV) return;
      const FV = GV.tV.some((VV => {
          let {
            qV: GV,
            AV: FV
          } = VV;
          return null !== FV && yV.has(GV) && yV.getName(GV) !== FV
        })),
        {
          added: iV,
          removed: KV,
          settingChanges: IV
        } = yV.apply(GV),
        dV = new Set;
      for (const kV of IV)
        for (const VV in kV.settings) dV.add(VV);
      const XV = FV || iV.length > 0 || KV.length > 0;
      (XV || dV.has("hideNameSeed")) && function() {
        const VV = new Map;
        for (const GV of yV.ids()) {
          const FV = yV.getName(GV),
            kV = yV.getSetting(GV, "hideNameSeed");
          void 0 !== FV && void 0 !== kV && null !== kV && VV.set(FV, kV)
        }
        kV.b.replaceAll(VV)
      }(), LV({
        kind: "roster",
        members: XV,
        settings: dV
      })
    })), (0, KV.o)(lV.L, (VV => {
      const GV = (0, fV.h)(lV.L, VV);
      if (void 0 !== GV) {
        for (const {
            yi: VV,
            Ii: FV,
            di: kV
          }
          of GV) IV[VV] = {
          ...IV[VV],
          [FV]: kV
        };
        LV({
          kind: "cosmetics",
          updates: GV
        })
      }
    })), (0, KV.i)((() => {
      yV.clear(), IV = {}, kV.b.clear(), LV({
        kind: "reset",
        resume: !1
      })
    })), (0, KV.l)((() => {
      yV.clear(), LV({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44310: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => pV,
      e: () => eV,
      g: () => DV,
      k: () => CV
    });
    var kV = FV(1634),
      iV = FV(460),
      lV = FV(116),
      fV = FV(7867),
      KV = FV(43945),
      yV = FV(43963),
      IV = FV(41823),
      dV = FV(44299),
      XV = FV(44293),
      MV = FV(43970),
      LV = FV(43980);

    function jV(VV) {
      let {
        deadEId: GV,
        killerEId: FV,
        killerLifeformType: kV,
        withItem: iV,
        killstreak: lV
      } = VV;
      return {
        killer: oV({
          eId: FV,
          lifeformType: kV
        }),
        victim: oV({
          eId: GV
        }),
        withItem: iV,
        killstreak: lV
      }
    }

    function RV(VV) {
      let {
        killer: GV,
        victim: FV,
        withItem: kV
      } = VV;
      return {
        killer: oV(GV),
        victim: oV(FV),
        withItem: kV,
        killstreak: 0
      }
    }

    function eV(VV) {
      AV && cV((() => "killed" === VV.kind ? jV(VV.body) : RV(VV.body)))
    }
    const gV = "#2727f1",
      YV = "#912c2c";

    function wV(VV, GV) {
      var FV;
      return XV.g.has(VV) ? null === (FV = XV.g.getSettings(VV)) || void 0 === FV ? void 0 : FV[GV] : (0, dV.e)(VV, GV)
    }

    function oV(VV) {
      var GV, FV, fV, KV, dV;
      let {
        eId: MV,
        name: LV,
        colour: jV,
        lifeformType: RV
      } = VV;
      if (void 0 === MV || null === MV || "" === MV) {
        const VV = LV || null;
        return {
          id: null,
          shownName: VV,
          lifeformType: null === VV && null !== RV && void 0 !== RV ? RV : null,
          colour: jV || null,
          local: !1,
          realName: null
        }
      }
      const eV = String(MV),
        oV = null === (GV = (0, IV.g)()) || void 0 === GV ? void 0 : GV.api,
        OV = void 0 !== oV && String(oV.localId) === eV,
        tV = null !== (FV = XV.g.getName(eV)) && void 0 !== FV ? FV : null,
        qV = null !== (fV = wV(eV, "hideNameSeed")) && void 0 !== fV ? fV : null;
      let AV = null === tV ? null : (0, kV.d)(tV, !lV.featureFlags.canSeeRealPlayerNames, qV) || null,
        TV = null;
      if (null === AV && void 0 !== oV) {
        const VV = oV.getEntityType(eV);
        "Player" !== VV && (AV = (0, yV.g)(oV, +eV) || null), TV = iV.g.includes(VV) ? VV : null
      }
      return {
        id: eV,
        shownName: AV,
        lifeformType: null === AV && null !== (KV = null !== (dV = TV) && void 0 !== dV ? dV : RV) && void 0 !== KV ? KV : null,
        colour: jV || wV(eV, "killfeedColour") || (OV ? gV : YV),
        local: OV,
        realName: tV
      }
    }
    const OV = 32;
    let tV = [],
      qV = null,
      AV = !1,
      TV = !1;

    function cV(VV) {
      null === qV ? (tV.length === OV && tV.shift(), tV.push(VV)) : qV(VV())
    }

    function pV() {
      TV || (TV = !0, (0, LV.o)(fV.zc.PlayerKilled, (VV => {
        const GV = (0, MV.i)(VV);
        (0, MV.d)(GV) && cV((() => jV(GV)))
      })), (0, LV.o)(fV.zc.CustomKillfeed, (VV => {
        const GV = (0, MV.i)(VV);
        (0, MV.d)(GV) && (0, MV.d)(GV.killer) && (0, MV.d)(GV.victim) && cV((() => RV(GV)))
      })), (0, LV.i)((() => {
        tV = []
      })))
    }
    const aV = Object.freeze([0, 0, 0]),
      BV = [0, 0, 0],
      mV = [0, 0, 0],
      DV = {
        kill: {
          watch(VV) {
            if (AV = !0, 0 === tV.length) return qV = VV, () => {
              AV = !1, qV = null
            };
            const GV = setTimeout((() => {
              const GV = tV;
              tV = [], qV = VV;
              for (const kV of GV) try {
                VV(kV())
              } catch (FV) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", FV)
              }
            }), 0);
            return () => {
              clearTimeout(GV), AV = !1, qV = null
            }
          }
        }
      },
      CV = {
        localPos() {
          const VV = (0, IV.g)();
          if (null === VV) return aV;
          const GV = VV.api.apiView;
          for (let FV = 0; FV < 3; FV++) BV[FV] = KV.w.localPos(GV, 0, FV);
          return BV
        },
        targetedBlockPos() {
          const VV = (0, IV.g)();
          if (null === VV || KV.w.targetBlockId(VV.api.apiView, 0) === KV.Vc) return null;
          for (let GV = 0; GV < 3; GV++) mV[GV] = KV.w.targetBlock(VV.api.apiView, 0, GV);
          return mV
        }
      }
  },
  41457: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      c: () => iV,
      d: () => lV
    });
    const kV = 1024,
      iV = 1024 * kV;

    function lV(VV) {
      return (VV / iV).toFixed(1)
    }
  },
  44304: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      f: () => iV,
      j: () => fV
    });
    var kV = FV(44135);
    const iV = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let lV = 0;

    function fV() {
      lV++
    }
    class KV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => lV;
        this.menus = VV, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = VV()
      }
      blurred(VV) {
        this.blurAtMs = VV
      }
      focused(VV) {
        this.focusAtMs = VV
      }
      lockChanged(VV, GV, FV) {
        this.lockLostAtMs = !VV && GV ? FV : -1, VV && (this.menusSeen = this.menus())
      }
      shown(VV) {
        this.lastShowMs = VV, this.menusSeen = this.menus()
      }
      causeAt(VV) {
        const GV = GV => GV >= 0 && GV >= this.lastShowMs && VV - GV <= 3e3 ? VV - GV : NaN,
          FV = this.focusAtMs > this.blurAtMs && this.focusAtMs <= VV ? NaN : GV(this.blurAtMs),
          kV = GV(this.lockLostAtMs);
        let iV = "none";
        return Number.isNaN(kV) || this.menus() === this.menusSeen ? !Number.isNaN(kV) && (Number.isNaN(FV) || this.lockLostAtMs <= this.blurAtMs) ? iV = "lock_loss_first" : Number.isNaN(FV) || (iV = "blur") : iV = "lock_loss_menu", {
          reason: iV,
          blurToHideMs: FV,
          lockLossToHideMs: kV
        }
      }
      listen() {
        const VV = VV => {
            this.blurred(VV.timeStamp)
          },
          GV = VV => {
            this.focused(VV.timeStamp)
          };
        window.addEventListener("blur", VV), window.addEventListener("focus", GV);
        const FV = (0, kV.K)(((VV, GV) => {
          this.lockChanged(VV, (0, kV.g)(), GV)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", VV), window.removeEventListener("focus", GV), FV()
        }
      }
      stop() {
        var VV;
        null === (VV = this.unlisten) || void 0 === VV || VV.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
export const id = 310;
export const ids = [310];
export const modules = {
  45131: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => gC
    });
    var IC = zC(2757);
    let wC = !1;

    function cC() {
      wC = !0
    }

    function gC() {
      wC && (wC = !1, (0, IC.e)())
    }
  },
  42990: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => gC,
      g: () => yC
    });
    let IC = !1;
    const wC = [];

    function cC() {
      return IC
    }

    function gC(CC) {
      if (IC === CC) return !1;
      IC = CC;
      for (const FC of wC) FC();
      return !0
    }

    function yC(CC) {
      wC.push(CC)
    }
  },
  45115: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => cC,
      i: () => kC
    });
    var IC = zC(44675),
      wC = zC(42653);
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

    function cC(CC) {
      if (CC.queries.drawCensus() < IC.Eb.BYTES) return null;
      const FC = CC.memoryData(CC.scratch(), IC.Eb.BYTES, 4, "the draw census");
      return null === FC ? null : {
        terrainOpaque: IC.Eb.terrainOpaque(FC, 0),
        terrainTransparent: IC.Eb.terrainTransparent(FC, 0),
        terrainPack: IC.Eb.terrainPack(FC, 0),
        earthSky: IC.Eb.earthSky(FC, 0),
        skyMeshes: IC.Eb.skyMeshes(FC, 0),
        regular: IC.Eb.regular(FC, 0),
        thin: IC.Eb.thin(FC, 0),
        line: IC.Eb.line(FC, 0),
        text: IC.Eb.text(FC, 0),
        particles: IC.Eb.particles(FC, 0),
        terrainParts: IC.Eb.terrainParts(FC, 0),
        terrainCompiling: IC.Eb.terrainCompiling(FC, 0),
        ringCopiesMax: IC.Eb.ringCopiesMax(FC, 0),
        ringBusyWrites: IC.Eb.ringBusyWrites(FC, 0),
        glCalls: IC.Eb.glCalls(FC, 0),
        glDraws: IC.Eb.glDraws(FC, 0),
        glBufferBinds: IC.Eb.glBufferBinds(FC, 0),
        glRangeBinds: IC.Eb.glRangeBinds(FC, 0),
        glAttributes: IC.Eb.glAttributes(FC, 0),
        glUniforms: IC.Eb.glUniforms(FC, 0),
        glBufferWrites: IC.Eb.glBufferWrites(FC, 0),
        glBufferBytes: IC.Eb.glBufferBytes(FC, 0),
        glTextureUploads: IC.Eb.glTextureUploads(FC, 0),
        glTextureBytes: IC.Eb.glTextureBytes(FC, 0),
        glPrograms: IC.Eb.glPrograms(FC, 0),
        glTextureBinds: IC.Eb.glTextureBinds(FC, 0)
      }
    }

    function gC(CC) {
      const {
        terrainOpaque: FC,
        terrainTransparent: zC,
        earthSky: IC,
        skyMeshes: wC,
        regular: cC,
        thin: gC,
        line: yC,
        text: kC,
        particles: GC
      } = CC;
      return FC + zC + IC + wC + cC + gC + yC + kC + GC
    }

    function yC(CC) {
      const FC = cC(CC);
      if (null === FC) return [];
      const {
        terrainOpaque: zC,
        terrainTransparent: IC,
        terrainPack: wC,
        earthSky: yC,
        skyMeshes: kC,
        regular: GC,
        thin: vC,
        line: pC,
        text: nC,
        particles: MC
      } = FC;
      return [{
        label: "Drawn",
        value: `${gC(FC)}`
      }, {
        label: "Terrain",
        value: `${zC} opaque / ${IC} transparent (${wC} shader pack)`
      }, {
        label: "Meshes / Thin bases",
        value: `${GC} / ${vC}`
      }, {
        label: "Text / Lines",
        value: `${nC} / ${pC}`
      }, {
        label: "Sky / Particles",
        value: `${yC+kC} / ${MC}`
      }]
    }

    function kC() {
      const CC = (0, wC.h)();
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? yC(CC.api) : []
    }
  },
  45091: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC,
      h: () => nC,
      l: () => MC
    });
    var IC = zC(2762),
      wC = zC(13803),
      cC = zC(1697),
      gC = zC(44700),
      yC = zC(45095),
      kC = zC(44704),
      GC = zC(44725);
    const vC = new cC.b;
    let pC = !1;

    function nC() {
      pC || (pC = !0, (0, GC.j)(gC.r, (CC => {
        var FC, zC;
        const IC = (0, kC.g)(gC.r, CC);
        if (!(0, kC.c)(IC)) return;
        const cC = IC;
        (0, wC.d)(cC.Dz, yC.d) && MC(cC.uz, {
          icon: cC.dz,
          level: cC.Tz,
          displayName: null !== (FC = cC.qz) && void 0 !== FC ? FC : null,
          durationMs: null !== (zC = cC.hz) && void 0 !== zC ? zC : null
        })
      })), (0, GC.j)(gC.U, (CC => {
        const FC = (0, kC.g)(gC.U, CC);
        if (!(0, kC.c)(FC)) return;
        const zC = FC;
        (0, wC.d)(zC.Dz, yC.d) && IC.b.remove(zC.uz)
      })), (0, GC.e)((() => {
        IC.b.clear()
      })), (0, wC.o)((() => {
        IC.b.clear()
      })))
    }

    function MC(CC, FC) {
      IC.b.update(CC, FC), vC.forEach((FC => {
        FC(CC)
      }))
    }
    const NC = {
      localEffectUpdated: {
        watch: CC => vC.add(CC)
      }
    }
  },
  45101: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC
    });
    var IC = zC(8710),
      wC = zC(8707),
      cC = zC(44712),
      gC = zC(44725);
    const yC = new Set(IC.ib),
      kC = IC.ib.map((CC => (new TextEncoder).encode(CC))),
      GC = new Map;

    function vC(CC, FC) {
      var zC;
      return null === (zC = GC.get(CC)) || void 0 === zC ? void 0 : zC[FC]
    }

    function pC(CC) {
      if (null === CC || "object" !== typeof CC || null === CC.settings || "object" !== typeof CC.settings) return;
      const FC = String(CC.eId),
        zC = CC.settings;
      let IC = GC.get(FC);
      for (const wC in zC) {
        if (!yC.has(wC)) continue;
        const CC = zC[wC];
        null === CC || void 0 === CC ? IC && delete IC[wC] : (IC ??= {}, IC[wC] = CC)
      }
      IC && GC.set(FC, IC)
    }

    function nC(CC, FC) {
      const zC = FC[0];
      for (let IC = CC.indexOf(zC); - 1 !== IC && IC + FC.length <= CC.length; IC = CC.indexOf(zC, IC + 1)) {
        let zC = 1;
        for (; zC < FC.length && CC[IC + zC] === FC[zC];) zC++;
        if (zC === FC.length) return !0
      }
      return !1
    }(0, gC.j)(IC.Lc.NewOtherEntitySettings, (CC => {
      CC.payloadKind === wC.Ec.Msgpack && kC.some((FC => nC(CC.payload, FC))) && pC((0, cC.b)(CC.payload))
    })), (0, gC.e)((() => {
      GC.clear()
    }))
  },
  45095: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(42653);

    function wC(CC) {
      const FC = (0, IC.h)();
      return null !== FC && String(CC) === String(FC.api.localId)
    }
  },
  45083: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => kC,
      e: () => vC
    });
    var IC = zC(2753),
      wC = zC(1697),
      cC = zC(44700),
      gC = zC(44704),
      yC = zC(44725);
    const kC = new class {
      constructor() {
        this.members = new Map
      }
      apply(CC) {
        const FC = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const IC of CC.kg) {
          let CC = this.members.get(IC.Gg);
          if (CC || (CC = {
              name: null,
              settings: {}
            }, this.members.set(IC.Gg, CC), FC.added.push(IC.Gg)), null !== IC.vg && (CC.name = IC.vg), null !== IC.pg || IC.ng.length > 0) {
            const zC = null === IC.pg ? {} : JSON.parse(IC.pg);
            Object.assign(CC.settings, zC);
            for (const FC of IC.ng) delete CC.settings[FC], zC[FC] = void 0;
            FC.settingChanges.push({
              playerId: IC.Gg,
              settings: zC
            })
          }
        }
        for (const IC of CC.Mg) {
          const CC = this.members.get(IC);
          var zC;
          if (CC) this.members.delete(IC), FC.removed.push({
            playerId: IC,
            name: null !== (zC = CC.name) && void 0 !== zC ? zC : void 0
          })
        }
        return FC
      }
      has(CC) {
        return this.members.has(CC)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : void 0
      }
      getSettings(CC) {
        var FC;
        return null === (FC = this.members.get(CC)) || void 0 === FC ? void 0 : FC.settings
      }
      getSetting(CC, FC) {
        var zC;
        return null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.settings[FC]
      }
      clear() {
        this.members.clear()
      }
    };
    let GC = {};

    function vC(CC) {
      return GC[CC]
    }
    const pC = new wC.b;

    function nC(CC) {
      return pC.add(CC)
    }

    function MC(CC) {
      pC.callEach(CC, "a roster listener")
    }

    function NC() {
      const CC = new Map;
      for (const FC of kC.ids()) {
        const zC = kC.getName(FC),
          IC = kC.getSetting(FC, "hideNameSeed");
        void 0 !== zC && void 0 !== IC && null !== IC && CC.set(zC, IC)
      }
      IC.d.replaceAll(CC)
    }(0, yC.j)(cC.cb, (CC => {
      const FC = (0, gC.g)(cC.cb, CC);
      if (void 0 === FC) return;
      const zC = FC.kg.some((CC => {
          let {
            Gg: FC,
            vg: zC
          } = CC;
          return null !== zC && kC.has(FC) && kC.getName(FC) !== zC
        })),
        {
          added: IC,
          removed: wC,
          settingChanges: yC
        } = kC.apply(FC),
        GC = new Set;
      for (const cC of yC)
        for (const CC in cC.settings) GC.add(CC);
      const vC = zC || IC.length > 0 || wC.length > 0;
      (vC || GC.has("hideNameSeed")) && NC(), MC({
        kind: "roster",
        members: vC,
        settings: GC
      })
    })), (0, yC.j)(cC.R, (CC => {
      const FC = (0, gC.g)(cC.R, CC);
      if (void 0 !== FC) {
        for (const {
            Sc: CC,
            Pc: zC,
            Wc: IC
          }
          of FC) GC[CC] = {
          ...GC[CC],
          [zC]: IC
        };
        MC({
          kind: "cosmetics",
          updates: FC
        })
      }
    })), (0, yC.e)((() => {
      kC.clear(), GC = {}, IC.d.clear(), MC({
        kind: "reset",
        resume: !1
      })
    })), (0, yC.g)((() => {
      kC.clear(), MC({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45106: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => QC,
      i: () => JC,
      l: () => dC,
      m: () => hC
    });
    var IC = zC(460),
      wC = zC(1631),
      cC = zC(119),
      gC = zC(8710),
      yC = zC(44675),
      kC = zC(44695),
      GC = zC(42653),
      vC = zC(45101),
      pC = zC(45095),
      nC = zC(45083),
      MC = zC(44704),
      NC = zC(44725);

    function iC(CC, FC) {
      let {
        deadEId: zC,
        killerEId: IC,
        killerLifeformType: wC,
        withItem: cC,
        killstreak: gC
      } = CC;
      return {
        killer: FC({
          eId: IC,
          lifeformType: wC
        }),
        victim: FC({
          eId: zC
        }),
        withItem: cC,
        killstreak: gC
      }
    }

    function tC(CC, FC) {
      let {
        killer: zC,
        victim: IC,
        withItem: wC
      } = CC;
      return {
        killer: FC(zC),
        victim: FC(IC),
        withItem: wC,
        killstreak: 0
      }
    }

    function JC(CC) {
      xC && EC((() => "killed" === CC.kind ? iC(CC.body, aC) : tC(CC.body, aC)))
    }
    const fC = "#2727f1",
      UC = "#912c2c";

    function SC(CC, FC) {
      var zC;
      return nC.c.has(CC) ? null === (zC = nC.c.getSettings(CC)) || void 0 === zC ? void 0 : zC[FC] : (0, vC.c)(CC, FC)
    }

    function PC(CC) {
      return void 0 !== CC && null !== CC && "" !== CC
    }

    function WC(CC) {
      let {
        name: FC,
        colour: zC,
        lifeformType: IC
      } = CC;
      const wC = FC || null;
      return {
        id: null,
        shownName: wC,
        lifeformType: null === wC && null !== IC && void 0 !== IC ? IC : null,
        colour: zC || null,
        local: !1,
        realName: null
      }
    }

    function VC(CC) {
      return IC.h.includes(CC) ? CC : null
    }

    function aC(CC) {
      var FC, zC;
      if (!PC(CC.eId)) return WC(CC);
      const IC = String(CC.eId),
        wC = null === (FC = (0, GC.h)()) || void 0 === FC ? void 0 : FC.api,
        gC = VC(null === wC || void 0 === wC ? void 0 : wC.getEntityType(IC)),
        yC = null !== gC && !cC.featureFlags.canSeeRealPlayerNames,
        vC = wC && (0, kC.f)(wC, +IC, yC) || null;
      return {
        id: IC,
        shownName: vC,
        lifeformType: null === vC && null !== (zC = null !== gC && void 0 !== gC ? gC : CC.lifeformType) && void 0 !== zC ? zC : null,
        colour: CC.colour || UC,
        local: !1,
        realName: null
      }
    }

    function HC(CC) {
      var FC, zC, IC, gC, yC;
      const {
        eId: vC,
        colour: MC,
        lifeformType: NC
      } = CC;
      if (!PC(vC)) return WC(CC);
      const iC = String(vC),
        tC = null === (FC = (0, GC.h)()) || void 0 === FC ? void 0 : FC.api,
        JC = (0, pC.d)(iC),
        aC = null !== (zC = nC.c.getName(iC)) && void 0 !== zC ? zC : null,
        HC = null !== (IC = SC(iC, "hideNameSeed")) && void 0 !== IC ? IC : null;
      let RC = null === aC ? null : (0, wC.d)(aC, !cC.featureFlags.canSeeRealPlayerNames, HC) || null,
        OC = null;
      if (null === RC && void 0 !== tC) {
        const CC = tC.getEntityType(iC);
        "Player" !== CC && (RC = (0, kC.f)(tC, +iC) || null), OC = VC(CC)
      }
      return {
        id: iC,
        shownName: RC,
        lifeformType: null === RC && null !== (gC = null !== (yC = OC) && void 0 !== yC ? yC : NC) && void 0 !== gC ? gC : null,
        colour: MC || SC(iC, "killfeedColour") || (JC ? fC : UC),
        local: JC,
        realName: aC
      }
    }
    const RC = 32;
    let OC = [],
      bC = null,
      xC = !1,
      ZC = !1;

    function EC(CC) {
      null === bC ? (OC.length === RC && OC.shift(), OC.push(CC)) : bC(CC())
    }

    function QC() {
      ZC || (ZC = !0, (0, NC.j)(gC.Lc.PlayerKilled, (CC => {
        const FC = (0, MC.k)(CC);
        (0, MC.c)(FC) && EC((() => iC(FC, HC)))
      })), (0, NC.j)(gC.Lc.CustomKillfeed, (CC => {
        const FC = (0, MC.k)(CC);
        (0, MC.c)(FC) && (0, MC.c)(FC.killer) && (0, MC.c)(FC.victim) && EC((() => tC(FC, HC)))
      })), (0, NC.e)((() => {
        OC = []
      })))
    }
    const DC = Object.freeze([0, 0, 0]),
      uC = [0, 0, 0],
      qC = [0, 0, 0],
      dC = {
        kill: {
          watch(CC) {
            if (xC = !0, 0 === OC.length) return bC = CC, () => {
              xC = !1, bC = null
            };
            const FC = setTimeout((() => {
              const FC = OC;
              OC = [], bC = CC;
              for (const IC of FC) try {
                CC(IC())
              } catch (zC) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", zC)
              }
            }), 0);
            return () => {
              clearTimeout(FC), xC = !1, bC = null
            }
          }
        }
      },
      hC = {
        localPos() {
          const CC = (0, GC.h)();
          if (null === CC) return DC;
          const FC = CC.api.apiView;
          for (let zC = 0; zC < 3; zC++) uC[zC] = yC.B.localPos(FC, 0, zC);
          return uC
        },
        targetedBlockPos() {
          const CC = (0, GC.h)();
          if (null === CC || yC.B.targetBlockId(CC.api.apiView, 0) === yC.rd) return null;
          for (let FC = 0; FC < 3; FC++) qC[FC] = yC.B.targetBlock(CC.api.apiView, 0, FC);
          return qC
        }
      }
  },
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  45104: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      f: () => wC,
      j: () => gC
    });
    var IC = zC(44868);
    const wC = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let cC = 0;

    function gC() {
      cC++
    }
    class yC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => cC;
        this.menus = CC, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = CC()
      }
      blurred(CC) {
        this.blurAtMs = CC
      }
      focused(CC) {
        this.focusAtMs = CC
      }
      lockChanged(CC, FC, zC) {
        this.lockLostAtMs = !CC && FC ? zC : -1, CC && (this.menusSeen = this.menus())
      }
      shown(CC) {
        this.lastShowMs = CC, this.menusSeen = this.menus()
      }
      causeAt(CC) {
        const FC = FC => FC >= 0 && FC >= this.lastShowMs && CC - FC <= 3e3 ? CC - FC : NaN,
          zC = this.focusAtMs > this.blurAtMs && this.focusAtMs <= CC ? NaN : FC(this.blurAtMs),
          IC = FC(this.lockLostAtMs);
        let wC = "none";
        return Number.isNaN(IC) || this.menus() === this.menusSeen ? !Number.isNaN(IC) && (Number.isNaN(zC) || this.lockLostAtMs <= this.blurAtMs) ? wC = "lock_loss_first" : Number.isNaN(zC) || (wC = "blur") : wC = "lock_loss_menu", {
          reason: wC,
          blurToHideMs: zC,
          lockLossToHideMs: IC
        }
      }
      listen() {
        const CC = CC => {
            this.blurred(CC.timeStamp)
          },
          FC = CC => {
            this.focused(CC.timeStamp)
          };
        window.addEventListener("blur", CC), window.addEventListener("focus", FC);
        const zC = (0, IC.N)(((CC, FC) => {
          this.lockChanged(CC, (0, IC.h)(), FC)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", CC), window.removeEventListener("focus", FC), zC()
        }
      }
      stop() {
        var CC;
        null === (CC = this.unlisten) || void 0 === CC || CC.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
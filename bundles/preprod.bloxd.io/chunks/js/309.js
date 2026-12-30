export const id = 309;
export const ids = [309];
export const modules = {
  44782: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => nm
    });
    var am = Qm(2705);
    let Xm = !1;

    function Om() {
      Xm = !0
    }

    function nm() {
      Xm && (Xm = !1, (0, am.e)())
    }
  },
  42624: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => nm,
      h: () => gm
    });
    let am = !1;
    const Xm = [];

    function Om() {
      return am
    }

    function nm(mm) {
      if (am === mm) return !1;
      am = mm;
      for (const xm of Xm) xm();
      return !0
    }

    function gm(mm) {
      Xm.push(mm)
    }
  },
  44772: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      i: () => gm
    });
    var am = Qm(44376),
      Xm = Qm(42310);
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

    function Om(mm) {
      if (mm.queries.drawCensus() < am.Ib.BYTES) return null;
      const xm = mm.memoryData(mm.scratch(), am.Ib.BYTES, 4, "the draw census");
      return null === xm ? null : {
        terrainOpaque: am.Ib.terrainOpaque(xm, 0),
        terrainTransparent: am.Ib.terrainTransparent(xm, 0),
        terrainPack: am.Ib.terrainPack(xm, 0),
        earthSky: am.Ib.earthSky(xm, 0),
        skyMeshes: am.Ib.skyMeshes(xm, 0),
        regular: am.Ib.regular(xm, 0),
        thin: am.Ib.thin(xm, 0),
        line: am.Ib.line(xm, 0),
        text: am.Ib.text(xm, 0),
        particles: am.Ib.particles(xm, 0),
        terrainParts: am.Ib.terrainParts(xm, 0),
        terrainCompiling: am.Ib.terrainCompiling(xm, 0),
        ringCopiesMax: am.Ib.ringCopiesMax(xm, 0),
        ringBusyWrites: am.Ib.ringBusyWrites(xm, 0),
        glCalls: am.Ib.glCalls(xm, 0),
        glDraws: am.Ib.glDraws(xm, 0),
        glBufferBinds: am.Ib.glBufferBinds(xm, 0),
        glRangeBinds: am.Ib.glRangeBinds(xm, 0),
        glAttributes: am.Ib.glAttributes(xm, 0),
        glUniforms: am.Ib.glUniforms(xm, 0),
        glBufferWrites: am.Ib.glBufferWrites(xm, 0),
        glBufferBytes: am.Ib.glBufferBytes(xm, 0),
        glTextureUploads: am.Ib.glTextureUploads(xm, 0),
        glTextureBytes: am.Ib.glTextureBytes(xm, 0),
        glPrograms: am.Ib.glPrograms(xm, 0),
        glTextureBinds: am.Ib.glTextureBinds(xm, 0)
      }
    }

    function nm(mm) {
      const {
        terrainOpaque: xm,
        terrainTransparent: Qm,
        earthSky: am,
        skyMeshes: Xm,
        regular: Om,
        thin: nm,
        line: gm,
        text: Ym,
        particles: cm
      } = mm;
      return xm + Qm + am + Xm + Om + nm + gm + Ym + cm
    }

    function gm() {
      const mm = (0, Xm.g)();
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
        const xm = Om(mm);
        if (null === xm) return [];
        const {
          terrainOpaque: Qm,
          terrainTransparent: am,
          terrainPack: Xm,
          earthSky: gm,
          skyMeshes: Ym,
          regular: cm,
          thin: Km,
          line: ym,
          text: em,
          particles: Fm
        } = xm;
        return [{
          label: "Drawn",
          value: `${nm(xm)}`
        }, {
          label: "Terrain",
          value: `${Qm} opaque / ${am} transparent (${Xm} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${cm} / ${Km}`
        }, {
          label: "Text / Lines",
          value: `${em} / ${ym}`
        }, {
          label: "Sky / Particles",
          value: `${gm+Ym} / ${Fm}`
        }]
      }(mm.api) : []
    }
  },
  44748: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      d: () => em,
      h: () => Fm
    });
    var am = Qm(2711),
      Xm = Qm(13502),
      Om = Qm(1586),
      nm = Qm(44401),
      gm = Qm(44754),
      Ym = Qm(44409),
      cm = Qm(44428);
    const Km = new Om.e;
    let ym = !1;

    function em() {
      ym || (ym = !0, (0, cm.k)(nm.l, (mm => {
        var xm, Qm;
        const am = (0, Ym.f)(nm.l, mm);
        if (!(0, Ym.b)(am)) return;
        const Om = am;
        (0, Xm.g)(Om.Hm, gm.e) && Fm(Om.mx, {
          icon: Om.Xx,
          level: Om.nx,
          displayName: null !== (xm = Om.Qx) && void 0 !== xm ? xm : null,
          durationMs: null !== (Qm = Om.Ox) && void 0 !== Qm ? Qm : null
        })
      })), (0, cm.k)(nm.G, (mm => {
        const xm = (0, Ym.f)(nm.G, mm);
        if (!(0, Ym.b)(xm)) return;
        const Qm = xm;
        (0, Xm.g)(Qm.Hm, gm.e) && am.d.remove(Qm.mx)
      })), (0, cm.e)((() => {
        am.d.clear()
      })), (0, Xm.o)((() => {
        am.d.clear()
      })))
    }

    function Fm(mm, xm) {
      am.d.update(mm, xm), Km.forEach((xm => {
        xm(mm)
      }))
    }
    const bm = {
      localEffectUpdated: {
        watch: mm => Km.add(mm)
      }
    }
  },
  44757: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km
    });
    var am = Qm(8532),
      Xm = Qm(8528),
      Om = Qm(44412),
      nm = Qm(44428);
    const gm = new Set(am.mb),
      Ym = am.mb.map((mm => (new TextEncoder).encode(mm))),
      cm = new Map;

    function Km(mm, xm) {
      var Qm;
      return null === (Qm = cm.get(mm)) || void 0 === Qm ? void 0 : Qm[xm]
    }(0, nm.k)(am.Wc.NewOtherEntitySettings, (mm => {
      mm.payloadKind === Xm.oc.Msgpack && Ym.some((xm => function(mm, xm) {
        const Qm = xm[0];
        for (let am = mm.indexOf(Qm); - 1 !== am && am + xm.length <= mm.length; am = mm.indexOf(Qm, am + 1)) {
          let Qm = 1;
          for (; Qm < xm.length && mm[am + Qm] === xm[Qm];) Qm++;
          if (Qm === xm.length) return !0
        }
        return !1
      }(mm.payload, xm))) && function(mm) {
        if (null === mm || "object" !== typeof mm || null === mm.settings || "object" !== typeof mm.settings) return;
        const xm = String(mm.eId),
          Qm = mm.settings;
        let am = cm.get(xm);
        for (const Xm in Qm) {
          if (!gm.has(Xm)) continue;
          const mm = Qm[Xm];
          null === mm || void 0 === mm ? am && delete am[Xm] : (am ??= {}, am[Xm] = mm)
        }
        am && cm.set(xm, am)
      }((0, Om.d)(mm.payload))
    })), (0, nm.e)((() => {
      cm.clear()
    }))
  },
  44754: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(42310);

    function Xm(mm) {
      const xm = (0, am.g)();
      return null !== xm && String(mm) === String(xm.api.localId)
    }
  },
  44746: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      e: () => Ym,
      h: () => Km
    });
    var am = Qm(2703),
      Xm = Qm(1586),
      Om = Qm(44401),
      nm = Qm(44409),
      gm = Qm(44428);
    const Ym = new class {
      constructor() {
        this.members = new Map
      }
      apply(mm) {
        const xm = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const am of mm.KX) {
          let mm = this.members.get(am.yX);
          if (mm || (mm = {
              name: null,
              settings: {}
            }, this.members.set(am.yX, mm), xm.added.push(am.yX)), null !== am.eX && (mm.name = am.eX), null !== am.FX || am.bX.length > 0) {
            const Qm = null === am.FX ? {} : JSON.parse(am.FX);
            Object.assign(mm.settings, Qm);
            for (const xm of am.bX) delete mm.settings[xm], Qm[xm] = void 0;
            xm.settingChanges.push({
              playerId: am.yX,
              settings: Qm
            })
          }
        }
        for (const am of mm.VX) {
          const mm = this.members.get(am);
          var Qm;
          if (mm) this.members.delete(am), xm.removed.push({
            playerId: am,
            name: null !== (Qm = mm.name) && void 0 !== Qm ? Qm : void 0
          })
        }
        return xm
      }
      has(mm) {
        return this.members.has(mm)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : void 0
      }
      getSettings(mm) {
        var xm;
        return null === (xm = this.members.get(mm)) || void 0 === xm ? void 0 : xm.settings
      }
      getSetting(mm, xm) {
        var Qm;
        return null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.settings[xm]
      }
      clear() {
        this.members.clear()
      }
    };
    let cm = {};

    function Km(mm) {
      return cm[mm]
    }
    const ym = new Xm.e;

    function em(mm) {
      return ym.add(mm)
    }

    function Fm(mm) {
      ym.callEach(mm, "a roster listener")
    }(0, gm.k)(Om.Q, (mm => {
      const xm = (0, nm.f)(Om.Q, mm);
      if (void 0 === xm) return;
      const Qm = xm.KX.some((mm => {
          let {
            yX: xm,
            eX: Qm
          } = mm;
          return null !== Qm && Ym.has(xm) && Ym.getName(xm) !== Qm
        })),
        {
          added: Xm,
          removed: gm,
          settingChanges: cm
        } = Ym.apply(xm),
        Km = new Set;
      for (const am of cm)
        for (const mm in am.settings) Km.add(mm);
      const ym = Qm || Xm.length > 0 || gm.length > 0;
      (ym || Km.has("hideNameSeed")) && function() {
        const mm = new Map;
        for (const xm of Ym.ids()) {
          const Qm = Ym.getName(xm),
            am = Ym.getSetting(xm, "hideNameSeed");
          void 0 !== Qm && void 0 !== am && null !== am && mm.set(Qm, am)
        }
        am.e.replaceAll(mm)
      }(), Fm({
        kind: "roster",
        members: ym,
        settings: Km
      })
    })), (0, gm.k)(Om.F, (mm => {
      const xm = (0, nm.f)(Om.F, mm);
      if (void 0 !== xm) {
        for (const {
            LQ: mm,
            CQ: Qm,
            RQ: am
          }
          of xm) cm[mm] = {
          ...cm[mm],
          [Qm]: am
        };
        Fm({
          kind: "cosmetics",
          updates: xm
        })
      }
    })), (0, gm.e)((() => {
      Ym.clear(), cm = {}, am.e.clear(), Fm({
        kind: "reset",
        resume: !1
      })
    })), (0, gm.i)((() => {
      Ym.clear(), Fm({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44768: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => hm,
      f: () => um,
      g: () => Im,
      i: () => Em
    });
    var am = Qm(436),
      Xm = Qm(1518),
      Om = Qm(89),
      nm = Qm(8532),
      gm = Qm(44376),
      Ym = Qm(44397),
      cm = Qm(42310),
      Km = Qm(44757),
      ym = Qm(44754),
      em = Qm(44746),
      Fm = Qm(44409),
      bm = Qm(44428);

    function Vm(mm, xm) {
      let {
        deadEId: Qm,
        killerEId: am,
        killerLifeformType: Xm,
        withItem: Om,
        killstreak: nm
      } = mm;
      return {
        killer: xm({
          eId: am,
          lifeformType: Xm
        }),
        victim: xm({
          eId: Qm
        }),
        withItem: Om,
        killstreak: nm
      }
    }

    function Dm(mm, xm) {
      let {
        killer: Qm,
        victim: am,
        withItem: Xm
      } = mm;
      return {
        killer: xm(Qm),
        victim: xm(am),
        withItem: Xm,
        killstreak: 0
      }
    }

    function um(mm) {
      sm && fm((() => "killed" === mm.kind ? Vm(mm.body, om) : Dm(mm.body, om)))
    }
    const Pm = "#2727f1",
      tm = "#912c2c";

    function Jm(mm, xm) {
      var Qm;
      return em.e.has(mm) ? null === (Qm = em.e.getSettings(mm)) || void 0 === Qm ? void 0 : Qm[xm] : (0, Km.e)(mm, xm)
    }

    function Am(mm) {
      return void 0 !== mm && null !== mm && "" !== mm
    }

    function Zm(mm) {
      let {
        name: xm,
        colour: Qm,
        lifeformType: am
      } = mm;
      const Xm = xm || null;
      return {
        id: null,
        shownName: Xm,
        lifeformType: null === Xm && null !== am && void 0 !== am ? am : null,
        colour: Qm || null,
        local: !1,
        realName: null
      }
    }

    function km(mm) {
      return am.f.includes(mm) ? mm : null
    }

    function om(mm) {
      var xm, Qm;
      if (!Am(mm.eId)) return Zm(mm);
      const am = String(mm.eId),
        Xm = null === (xm = (0, cm.g)()) || void 0 === xm ? void 0 : xm.api,
        nm = km(null === Xm || void 0 === Xm ? void 0 : Xm.getEntityType(am)),
        gm = null !== nm && !Om.featureFlags.canSeeRealPlayerNames,
        Km = Xm && (0, Ym.i)(Xm, +am, gm) || null;
      return {
        id: am,
        shownName: Km,
        lifeformType: null === Km && null !== (Qm = null !== nm && void 0 !== nm ? nm : mm.lifeformType) && void 0 !== Qm ? Qm : null,
        colour: mm.colour || tm,
        local: !1,
        realName: null
      }
    }

    function Sm(mm) {
      var xm, Qm, am, nm, gm;
      const {
        eId: Km,
        colour: Fm,
        lifeformType: bm
      } = mm;
      if (!Am(Km)) return Zm(mm);
      const Vm = String(Km),
        Dm = null === (xm = (0, cm.g)()) || void 0 === xm ? void 0 : xm.api,
        um = (0, ym.e)(Vm),
        om = null !== (Qm = em.e.getName(Vm)) && void 0 !== Qm ? Qm : null,
        Sm = null !== (am = Jm(Vm, "hideNameSeed")) && void 0 !== am ? am : null;
      let Tm = null === om ? null : (0, Xm.b)(om, !Om.featureFlags.canSeeRealPlayerNames, Sm) || null,
        rm = null;
      if (null === Tm && void 0 !== Dm) {
        const mm = Dm.getEntityType(Vm);
        "Player" !== mm && (Tm = (0, Ym.i)(Dm, +Vm) || null), rm = km(mm)
      }
      return {
        id: Vm,
        shownName: Tm,
        lifeformType: null === Tm && null !== (nm = null !== (gm = rm) && void 0 !== gm ? gm : bm) && void 0 !== nm ? nm : null,
        colour: Fm || Jm(Vm, "killfeedColour") || (um ? Pm : tm),
        local: um,
        realName: om
      }
    }
    const Tm = 32;
    let rm = [],
      dm = null,
      sm = !1,
      Gm = !1;

    function fm(mm) {
      null === dm ? (rm.length === Tm && rm.shift(), rm.push(mm)) : dm(mm())
    }

    function hm() {
      Gm || (Gm = !0, (0, bm.k)(nm.Wc.PlayerKilled, (mm => {
        const xm = (0, Fm.j)(mm);
        (0, Fm.b)(xm) && fm((() => Vm(xm, Sm)))
      })), (0, bm.k)(nm.Wc.CustomKillfeed, (mm => {
        const xm = (0, Fm.j)(mm);
        (0, Fm.b)(xm) && (0, Fm.b)(xm.killer) && (0, Fm.b)(xm.victim) && fm((() => Dm(xm, Sm)))
      })), (0, bm.e)((() => {
        rm = []
      })))
    }
    const Um = Object.freeze([0, 0, 0]),
      Nm = [0, 0, 0],
      wm = [0, 0, 0],
      Im = {
        kill: {
          watch(mm) {
            if (sm = !0, 0 === rm.length) return dm = mm, () => {
              sm = !1, dm = null
            };
            const xm = setTimeout((() => {
              const xm = rm;
              rm = [], dm = mm;
              for (const am of xm) try {
                mm(am())
              } catch (Qm) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Qm)
              }
            }), 0);
            return () => {
              clearTimeout(xm), sm = !1, dm = null
            }
          }
        }
      },
      Em = {
        localPos() {
          const mm = (0, cm.g)();
          if (null === mm) return Um;
          const xm = mm.api.apiView;
          for (let Qm = 0; Qm < 3; Qm++) Nm[Qm] = gm.u.localPos(xm, 0, Qm);
          return Nm
        },
        targetedBlockPos() {
          const mm = (0, cm.g)();
          if (null === mm || gm.u.targetBlockId(mm.api.apiView, 0) === gm.hd) return null;
          for (let xm = 0; xm < 3; xm++) wm[xm] = gm.u.targetBlock(mm.api.apiView, 0, xm);
          return wm
        }
      }
  },
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  44760: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => Xm,
      g: () => nm
    });
    var am = Qm(44548);
    const Xm = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Om = 0;

    function nm() {
      Om++
    }
    class gm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Om;
        this.menus = mm, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = mm()
      }
      blurred(mm) {
        this.blurAtMs = mm
      }
      focused(mm) {
        this.focusAtMs = mm
      }
      lockChanged(mm, xm, Qm) {
        this.lockLostAtMs = !mm && xm ? Qm : -1, mm && (this.menusSeen = this.menus())
      }
      shown(mm) {
        this.lastShowMs = mm, this.menusSeen = this.menus()
      }
      causeAt(mm) {
        const xm = xm => xm >= 0 && xm >= this.lastShowMs && mm - xm <= 3e3 ? mm - xm : NaN,
          Qm = this.focusAtMs > this.blurAtMs && this.focusAtMs <= mm ? NaN : xm(this.blurAtMs),
          am = xm(this.lockLostAtMs);
        let Xm = "none";
        return Number.isNaN(am) || this.menus() === this.menusSeen ? !Number.isNaN(am) && (Number.isNaN(Qm) || this.lockLostAtMs <= this.blurAtMs) ? Xm = "lock_loss_first" : Number.isNaN(Qm) || (Xm = "blur") : Xm = "lock_loss_menu", {
          reason: Xm,
          blurToHideMs: Qm,
          lockLossToHideMs: am
        }
      }
      listen() {
        const mm = mm => {
            this.blurred(mm.timeStamp)
          },
          xm = mm => {
            this.focused(mm.timeStamp)
          };
        window.addEventListener("blur", mm), window.addEventListener("focus", xm);
        const Qm = (0, am.L)(((mm, xm) => {
          this.lockChanged(mm, (0, am.l)(), xm)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", mm), window.removeEventListener("focus", xm), Qm()
        }
      }
      stop() {
        var mm;
        null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
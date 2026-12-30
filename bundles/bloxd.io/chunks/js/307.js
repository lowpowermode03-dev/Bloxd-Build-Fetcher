export const id = 307;
export const ids = [307];
export const modules = {
  45175: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(2714);
    let xm = !1;

    function Am() {
      xm = !0
    }

    function Dm() {
      xm && (xm = !1, (0, dm.d)())
    }
  },
  43050: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm,
      g: () => Bm
    });
    let dm = !1;
    const xm = [];

    function Am() {
      return dm
    }

    function Dm(mm) {
      if (dm === mm) return !1;
      dm = mm;
      for (const Hm of xm) Hm();
      return !0
    }

    function Bm(mm) {
      xm.push(mm)
    }
  },
  45170: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => Am,
      k: () => Bm
    });
    var dm = Um(44727),
      xm = Um(42722);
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

    function Am(mm) {
      if (mm.queries.drawCensus() < dm.Cb.BYTES) return null;
      const Hm = mm.memoryData(mm.scratch(), dm.Cb.BYTES, 4, "the draw census");
      return null === Hm ? null : {
        terrainOpaque: dm.Cb.terrainOpaque(Hm, 0),
        terrainTransparent: dm.Cb.terrainTransparent(Hm, 0),
        terrainPack: dm.Cb.terrainPack(Hm, 0),
        earthSky: dm.Cb.earthSky(Hm, 0),
        skyMeshes: dm.Cb.skyMeshes(Hm, 0),
        regular: dm.Cb.regular(Hm, 0),
        thin: dm.Cb.thin(Hm, 0),
        line: dm.Cb.line(Hm, 0),
        text: dm.Cb.text(Hm, 0),
        particles: dm.Cb.particles(Hm, 0),
        terrainParts: dm.Cb.terrainParts(Hm, 0),
        terrainCompiling: dm.Cb.terrainCompiling(Hm, 0),
        ringCopiesMax: dm.Cb.ringCopiesMax(Hm, 0),
        ringBusyWrites: dm.Cb.ringBusyWrites(Hm, 0),
        glCalls: dm.Cb.glCalls(Hm, 0),
        glDraws: dm.Cb.glDraws(Hm, 0),
        glBufferBinds: dm.Cb.glBufferBinds(Hm, 0),
        glRangeBinds: dm.Cb.glRangeBinds(Hm, 0),
        glAttributes: dm.Cb.glAttributes(Hm, 0),
        glUniforms: dm.Cb.glUniforms(Hm, 0),
        glBufferWrites: dm.Cb.glBufferWrites(Hm, 0),
        glBufferBytes: dm.Cb.glBufferBytes(Hm, 0),
        glTextureUploads: dm.Cb.glTextureUploads(Hm, 0),
        glTextureBytes: dm.Cb.glTextureBytes(Hm, 0),
        glPrograms: dm.Cb.glPrograms(Hm, 0),
        glTextureBinds: dm.Cb.glTextureBinds(Hm, 0)
      }
    }

    function Dm(mm) {
      const {
        terrainOpaque: Hm,
        terrainTransparent: Um,
        earthSky: dm,
        skyMeshes: xm,
        regular: Am,
        thin: Dm,
        line: Bm,
        text: Pm,
        particles: Lm
      } = mm;
      return Hm + Um + dm + xm + Am + Dm + Bm + Pm + Lm
    }

    function Bm() {
      const mm = (0, xm.h)();
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
        const Hm = Am(mm);
        if (null === Hm) return [];
        const {
          terrainOpaque: Um,
          terrainTransparent: dm,
          terrainPack: xm,
          earthSky: Bm,
          skyMeshes: Pm,
          regular: Lm,
          thin: Fm,
          line: hm,
          text: bm,
          particles: am
        } = Hm;
        return [{
          label: "Drawn",
          value: `${Dm(Hm)}`
        }, {
          label: "Terrain",
          value: `${Um} opaque / ${dm} transparent (${xm} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Lm} / ${Fm}`
        }, {
          label: "Text / Lines",
          value: `${bm} / ${hm}`
        }, {
          label: "Sky / Particles",
          value: `${Bm+Pm} / ${am}`
        }]
      }(mm.api) : []
    }
  },
  45136: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => km,
      c: () => bm,
      f: () => am
    });
    var dm = Um(2719),
      xm = Um(13597),
      Am = Um(1597),
      Dm = Um(44753),
      Bm = Um(45144),
      Pm = Um(44758),
      Lm = Um(44779);
    const Fm = new Am.d;
    let hm = !1;

    function bm() {
      hm || (hm = !0, (0, Lm.h)(Dm.m, (mm => {
        var Hm, Um;
        const dm = (0, Pm.i)(Dm.m, mm);
        if (!(0, Pm.e)(dm)) return;
        const Am = dm;
        (0, xm.h)(Am.hU, Bm.b) && am(Am.bU, {
          icon: Am.kU,
          level: Am.lU,
          displayName: null !== (Hm = Am.aU) && void 0 !== Hm ? Hm : null,
          durationMs: null !== (Um = Am.RU) && void 0 !== Um ? Um : null
        })
      })), (0, Lm.h)(Dm.R, (mm => {
        const Hm = (0, Pm.i)(Dm.R, mm);
        if (!(0, Pm.e)(Hm)) return;
        const Um = Hm;
        (0, xm.h)(Um.hU, Bm.b) && dm.d.remove(Um.bU)
      })), (0, Lm.e)((() => {
        dm.d.clear()
      })), (0, xm.r)((() => {
        dm.d.clear()
      })))
    }

    function am(mm, Hm) {
      dm.d.update(mm, Hm), Fm.forEach((Hm => {
        Hm(mm)
      }))
    }
    const km = {
      localEffectUpdated: {
        watch: mm => Fm.add(mm)
      }
    }
  },
  45153: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm
    });
    var dm = Um(8576),
      xm = Um(8570),
      Am = Um(44766),
      Dm = Um(44779);
    const Bm = new Set(dm.lb),
      Pm = dm.lb.map((mm => (new TextEncoder).encode(mm))),
      Lm = new Map;

    function Fm(mm, Hm) {
      var Um;
      return null === (Um = Lm.get(mm)) || void 0 === Um ? void 0 : Um[Hm]
    }(0, Dm.h)(dm.Nc.NewOtherEntitySettings, (mm => {
      mm.payloadKind === xm.xc.Msgpack && Pm.some((Hm => function(mm, Hm) {
        const Um = Hm[0];
        for (let dm = mm.indexOf(Um); - 1 !== dm && dm + Hm.length <= mm.length; dm = mm.indexOf(Um, dm + 1)) {
          let Um = 1;
          for (; Um < Hm.length && mm[dm + Um] === Hm[Um];) Um++;
          if (Um === Hm.length) return !0
        }
        return !1
      }(mm.payload, Hm))) && function(mm) {
        if (null === mm || "object" !== typeof mm || null === mm.settings || "object" !== typeof mm.settings) return;
        const Hm = String(mm.eId),
          Um = mm.settings;
        let dm = Lm.get(Hm);
        for (const xm in Um) {
          if (!Bm.has(xm)) continue;
          const mm = Um[xm];
          null === mm || void 0 === mm ? dm && delete dm[xm] : (dm ??= {}, dm[xm] = mm)
        }
        dm && Lm.set(Hm, dm)
      }((0, Am.d)(mm.payload))
    })), (0, Dm.e)((() => {
      Lm.clear()
    }))
  },
  45144: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(42722);

    function xm(mm) {
      const Hm = (0, dm.h)();
      return null !== Hm && String(mm) === String(Hm.api.localId)
    }
  },
  45128: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      d: () => Pm,
      h: () => Fm
    });
    var dm = Um(2711),
      xm = Um(1597),
      Am = Um(44753),
      Dm = Um(44758),
      Bm = Um(44779);
    const Pm = new class {
      constructor() {
        this.members = new Map
      }
      apply(mm) {
        const Hm = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dm of mm.RD) {
          let mm = this.members.get(dm.lD);
          if (mm || (mm = {
              name: null,
              settings: {}
            }, this.members.set(dm.lD, mm), Hm.added.push(dm.lD)), null !== dm.ND && (mm.name = dm.ND), null !== dm.sD || dm.pD.length > 0) {
            const Um = null === dm.sD ? {} : JSON.parse(dm.sD);
            Object.assign(mm.settings, Um);
            for (const Hm of dm.pD) delete mm.settings[Hm], Um[Hm] = void 0;
            Hm.settingChanges.push({
              playerId: dm.lD,
              settings: Um
            })
          }
        }
        for (const dm of mm.MD) {
          const mm = this.members.get(dm);
          var Um;
          if (mm) this.members.delete(dm), Hm.removed.push({
            playerId: dm,
            name: null !== (Um = mm.name) && void 0 !== Um ? Um : void 0
          })
        }
        return Hm
      }
      has(mm) {
        return this.members.has(mm)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(mm) {
        var Hm, Um;
        return null !== (Hm = null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : void 0
      }
      getSettings(mm) {
        var Hm;
        return null === (Hm = this.members.get(mm)) || void 0 === Hm ? void 0 : Hm.settings
      }
      getSetting(mm, Hm) {
        var Um;
        return null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.settings[Hm]
      }
      clear() {
        this.members.clear()
      }
    };
    let Lm = {};

    function Fm(mm) {
      return Lm[mm]
    }
    const hm = new xm.d;

    function bm(mm) {
      return hm.add(mm)
    }

    function am(mm) {
      hm.callEach(mm, "a roster listener")
    }(0, Bm.h)(Am.Z, (mm => {
      const Hm = (0, Dm.i)(Am.Z, mm);
      if (void 0 === Hm) return;
      const Um = Hm.RD.some((mm => {
          let {
            lD: Hm,
            ND: Um
          } = mm;
          return null !== Um && Pm.has(Hm) && Pm.getName(Hm) !== Um
        })),
        {
          added: xm,
          removed: Bm,
          settingChanges: Lm
        } = Pm.apply(Hm),
        Fm = new Set;
      for (const dm of Lm)
        for (const mm in dm.settings) Fm.add(mm);
      const hm = Um || xm.length > 0 || Bm.length > 0;
      (hm || Fm.has("hideNameSeed")) && function() {
        const mm = new Map;
        for (const Hm of Pm.ids()) {
          const Um = Pm.getName(Hm),
            dm = Pm.getSetting(Hm, "hideNameSeed");
          void 0 !== Um && void 0 !== dm && null !== dm && mm.set(Um, dm)
        }
        dm.d.replaceAll(mm)
      }(), am({
        kind: "roster",
        members: hm,
        settings: Fm
      })
    })), (0, Bm.h)(Am.P, (mm => {
      const Hm = (0, Dm.i)(Am.P, mm);
      if (void 0 !== Hm) {
        for (const {
            mx: mm,
            Hx: Um,
            Ux: dm
          }
          of Hm) Lm[mm] = {
          ...Lm[mm],
          [Um]: dm
        };
        am({
          kind: "cosmetics",
          updates: Hm
        })
      }
    })), (0, Bm.e)((() => {
      Pm.clear(), Lm = {}, dm.d.clear(), am({
        kind: "reset",
        resume: !1
      })
    })), (0, Bm.g)((() => {
      Pm.clear(), am({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45164: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => jm,
      f: () => Im,
      h: () => om,
      k: () => zm
    });
    var dm = Um(1533),
      xm = Um(456),
      Am = Um(92),
      Dm = Um(8576),
      Bm = Um(44727),
      Pm = Um(44747),
      Lm = Um(42722),
      Fm = Um(45153),
      hm = Um(45144),
      bm = Um(45128),
      am = Um(44758),
      km = Um(44779);

    function Rm(mm) {
      let {
        deadEId: Hm,
        killerEId: Um,
        killerLifeformType: dm,
        withItem: xm,
        killstreak: Am
      } = mm;
      return {
        killer: Mm({
          eId: Um,
          lifeformType: dm
        }),
        victim: Mm({
          eId: Hm
        }),
        withItem: xm,
        killstreak: Am
      }
    }

    function lm(mm) {
      let {
        killer: Hm,
        victim: Um,
        withItem: dm
      } = mm;
      return {
        killer: Mm(Hm),
        victim: Mm(Um),
        withItem: dm,
        killstreak: 0
      }
    }

    function Im(mm) {
      cm && tm((() => "killed" === mm.kind ? Rm(mm.body) : lm(mm.body)))
    }
    const Nm = "#2727f1",
      sm = "#912c2c";

    function pm(mm, Hm) {
      var Um;
      return bm.d.has(mm) ? null === (Um = bm.d.getSettings(mm)) || void 0 === Um ? void 0 : Um[Hm] : (0, Fm.b)(mm, Hm)
    }

    function Mm(mm) {
      var Hm, Um, Dm, Bm, Fm;
      let {
        eId: am,
        name: km,
        colour: Rm,
        lifeformType: lm
      } = mm;
      if (void 0 === am || null === am || "" === am) {
        const mm = km || null;
        return {
          id: null,
          shownName: mm,
          lifeformType: null === mm && null !== lm && void 0 !== lm ? lm : null,
          colour: Rm || null,
          local: !1,
          realName: null
        }
      }
      const Im = String(am),
        Mm = null === (Hm = (0, Lm.h)()) || void 0 === Hm ? void 0 : Hm.api,
        Km = (0, hm.b)(Im),
        Qm = null !== (Um = bm.d.getName(Im)) && void 0 !== Um ? Um : null,
        qm = null !== (Dm = pm(Im, "hideNameSeed")) && void 0 !== Dm ? Dm : null;
      let cm = null === Qm ? null : (0, dm.c)(Qm, !Am.featureFlags.canSeeRealPlayerNames, qm) || null,
        Xm = null;
      if (null === cm && void 0 !== Mm) {
        const mm = Mm.getEntityType(Im);
        "Player" !== mm && (cm = (0, Pm.g)(Mm, +Im) || null), Xm = xm.j.includes(mm) ? mm : null
      }
      return {
        id: Im,
        shownName: cm,
        lifeformType: null === cm && null !== (Bm = null !== (Fm = Xm) && void 0 !== Fm ? Fm : lm) && void 0 !== Bm ? Bm : null,
        colour: Rm || pm(Im, "killfeedColour") || (Km ? Nm : sm),
        local: Km,
        realName: Qm
      }
    }
    const Km = 32;
    let Qm = [],
      qm = null,
      cm = !1,
      Xm = !1;

    function tm(mm) {
      null === qm ? (Qm.length === Km && Qm.shift(), Qm.push(mm)) : qm(mm())
    }

    function jm() {
      Xm || (Xm = !0, (0, km.h)(Dm.Nc.PlayerKilled, (mm => {
        const Hm = (0, am.m)(mm);
        (0, am.e)(Hm) && tm((() => Rm(Hm)))
      })), (0, km.h)(Dm.Nc.CustomKillfeed, (mm => {
        const Hm = (0, am.m)(mm);
        (0, am.e)(Hm) && (0, am.e)(Hm.killer) && (0, am.e)(Hm.victim) && tm((() => lm(Hm)))
      })), (0, km.e)((() => {
        Qm = []
      })))
    }
    const Zm = Object.freeze([0, 0, 0]),
      Cm = [0, 0, 0],
      nm = [0, 0, 0],
      om = {
        kill: {
          watch(mm) {
            if (cm = !0, 0 === Qm.length) return qm = mm, () => {
              cm = !1, qm = null
            };
            const Hm = setTimeout((() => {
              const Hm = Qm;
              Qm = [], qm = mm;
              for (const dm of Hm) try {
                mm(dm())
              } catch (Um) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Um)
              }
            }), 0);
            return () => {
              clearTimeout(Hm), cm = !1, qm = null
            }
          }
        }
      },
      zm = {
        localPos() {
          const mm = (0, Lm.h)();
          if (null === mm) return Zm;
          const Hm = mm.api.apiView;
          for (let Um = 0; Um < 3; Um++) Cm[Um] = Bm.x.localPos(Hm, 0, Um);
          return Cm
        },
        targetedBlockPos() {
          const mm = (0, Lm.h)();
          if (null === mm || Bm.x.targetBlockId(mm.api.apiView, 0) === Bm.Sc) return null;
          for (let Hm = 0; Hm < 3; Hm++) nm[Hm] = Bm.x.targetBlock(mm.api.apiView, 0, Hm);
          return nm
        }
      }
  },
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  45162: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      g: () => xm,
      i: () => Dm
    });
    var dm = Um(44914);
    const xm = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Am = 0;

    function Dm() {
      Am++
    }
    class Bm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Am;
        this.menus = mm, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = mm()
      }
      blurred(mm) {
        this.blurAtMs = mm
      }
      focused(mm) {
        this.focusAtMs = mm
      }
      lockChanged(mm, Hm, Um) {
        this.lockLostAtMs = !mm && Hm ? Um : -1, mm && (this.menusSeen = this.menus())
      }
      shown(mm) {
        this.lastShowMs = mm, this.menusSeen = this.menus()
      }
      causeAt(mm) {
        const Hm = Hm => Hm >= 0 && Hm >= this.lastShowMs && mm - Hm <= 3e3 ? mm - Hm : NaN,
          Um = this.focusAtMs > this.blurAtMs && this.focusAtMs <= mm ? NaN : Hm(this.blurAtMs),
          dm = Hm(this.lockLostAtMs);
        let xm = "none";
        return Number.isNaN(dm) || this.menus() === this.menusSeen ? !Number.isNaN(dm) && (Number.isNaN(Um) || this.lockLostAtMs <= this.blurAtMs) ? xm = "lock_loss_first" : Number.isNaN(Um) || (xm = "blur") : xm = "lock_loss_menu", {
          reason: xm,
          blurToHideMs: Um,
          lockLossToHideMs: dm
        }
      }
      listen() {
        const mm = mm => {
            this.blurred(mm.timeStamp)
          },
          Hm = mm => {
            this.focused(mm.timeStamp)
          };
        window.addEventListener("blur", mm), window.addEventListener("focus", Hm);
        const Um = (0, dm.K)(((mm, Hm) => {
          this.lockChanged(mm, (0, dm.h)(), Hm)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", mm), window.removeEventListener("focus", Hm), Um()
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
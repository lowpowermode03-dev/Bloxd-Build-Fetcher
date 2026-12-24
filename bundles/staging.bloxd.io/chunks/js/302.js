export const id = 302;
export const ids = [302];
export const modules = {
  44318: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => mi
    });
    var ei = Ui(2622);
    let Ri = !1;

    function Wi() {
      Ri = !0
    }

    function mi() {
      Ri && (Ri = !1, (0, ei.d)())
    }
  },
  42232: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => mi,
      k: () => li
    });
    let ei = !1;
    const Ri = [];

    function Wi() {
      return ei
    }

    function mi(ii) {
      if (ei === ii) return !1;
      ei = ii;
      for (const ui of Ri) ui();
      return !0
    }

    function li(ii) {
      Ri.push(ii)
    }
  },
  44311: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi,
      g: () => li
    });
    var ei = Ui(43919),
      Ri = Ui(41913);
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

    function Wi(ii) {
      if (ii.queries.drawCensus() < ei.Db.BYTES) return null;
      const ui = ii.memoryData(ii.scratch(), ei.Db.BYTES, 4, "the draw census");
      return null === ui ? null : {
        terrainOpaque: ei.Db.terrainOpaque(ui, 0),
        terrainTransparent: ei.Db.terrainTransparent(ui, 0),
        terrainPack: ei.Db.terrainPack(ui, 0),
        earthSky: ei.Db.earthSky(ui, 0),
        skyMeshes: ei.Db.skyMeshes(ui, 0),
        regular: ei.Db.regular(ui, 0),
        thin: ei.Db.thin(ui, 0),
        line: ei.Db.line(ui, 0),
        text: ei.Db.text(ui, 0),
        particles: ei.Db.particles(ui, 0),
        terrainParts: ei.Db.terrainParts(ui, 0),
        terrainCompiling: ei.Db.terrainCompiling(ui, 0),
        ringCopiesMax: ei.Db.ringCopiesMax(ui, 0),
        ringBusyWrites: ei.Db.ringBusyWrites(ui, 0),
        glCalls: ei.Db.glCalls(ui, 0),
        glDraws: ei.Db.glDraws(ui, 0),
        glBufferBinds: ei.Db.glBufferBinds(ui, 0),
        glRangeBinds: ei.Db.glRangeBinds(ui, 0),
        glAttributes: ei.Db.glAttributes(ui, 0),
        glUniforms: ei.Db.glUniforms(ui, 0),
        glBufferWrites: ei.Db.glBufferWrites(ui, 0),
        glBufferBytes: ei.Db.glBufferBytes(ui, 0),
        glTextureUploads: ei.Db.glTextureUploads(ui, 0),
        glTextureBytes: ei.Db.glTextureBytes(ui, 0),
        glPrograms: ei.Db.glPrograms(ui, 0),
        glTextureBinds: ei.Db.glTextureBinds(ui, 0)
      }
    }

    function mi(ii) {
      const {
        terrainOpaque: ui,
        terrainTransparent: Ui,
        earthSky: ei,
        skyMeshes: Ri,
        regular: Wi,
        thin: mi,
        line: li,
        text: Gi,
        particles: Ii
      } = ii;
      return ui + Ui + ei + Ri + Wi + mi + li + Gi + Ii
    }

    function li() {
      const ii = (0, Ri.k)();
      return !0 === (null === ii || void 0 === ii ? void 0 : ii.isCoreRunning) ? function(ii) {
        const ui = Wi(ii);
        if (null === ui) return [];
        const {
          terrainOpaque: Ui,
          terrainTransparent: ei,
          terrainPack: Ri,
          earthSky: li,
          skyMeshes: Gi,
          regular: Ii,
          thin: vi,
          line: Si,
          text: Pi,
          particles: Di
        } = ui;
        return [{
          label: "Drawn",
          value: `${mi(ui)}`
        }, {
          label: "Terrain",
          value: `${Ui} opaque / ${ei} transparent (${Ri} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Ii} / ${vi}`
        }, {
          label: "Text / Lines",
          value: `${Pi} / ${Si}`
        }, {
          label: "Sky / Particles",
          value: `${li+Gi} / ${Di}`
        }]
      }(ii.api) : []
    }
  },
  44288: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi,
      f: () => Di,
      j: () => Zi
    });
    var ei = Ui(2624),
      Ri = Ui(13197),
      Wi = Ui(1605),
      mi = Ui(41913),
      li = Ui(43943),
      Gi = Ui(43950),
      Ii = Ui(43964);
    const vi = new Wi.b;
    let Si = !1;

    function Pi(ii) {
      const ui = (0, mi.k)();
      return null !== ui && +ii === ui.api.localId
    }

    function Di() {
      Si || (Si = !0, (0, Ii.l)(li.n, (ii => {
        var ui, Ui;
        const ei = (0, Gi.h)(li.n, ii);
        if (!(0, Gi.e)(ei)) return;
        const Wi = ei;
        (0, Ri.d)(Wi.tU, Pi) && Zi(Wi.TU, {
          icon: Wi.hU,
          level: Wi.rU,
          displayName: null !== (ui = Wi.qU) && void 0 !== ui ? ui : null,
          durationMs: null !== (Ui = Wi.gU) && void 0 !== Ui ? Ui : null
        })
      })), (0, Ii.l)(li.O, (ii => {
        const ui = (0, Gi.h)(li.O, ii);
        if (!(0, Gi.e)(ui)) return;
        const Ui = ui;
        (0, Ri.d)(Ui.tU, Pi) && ei.c.remove(Ui.TU)
      })), (0, Ii.f)((() => {
        ei.c.clear()
      })), (0, Ri.j)((() => {
        ei.c.clear()
      })))
    }

    function Zi(ii, ui) {
      ei.c.update(ii, ui), vi.forEach((ui => {
        ui(ii)
      }))
    }
    const Xi = {
      localEffectUpdated: {
        watch: ii => vi.add(ii)
      }
    }
  },
  44291: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi
    });
    var ei = Ui(8128),
      Ri = Ui(8120),
      Wi = Ui(43952),
      mi = Ui(43964);
    const li = new Set(ei.db),
      Gi = ei.db.map((ii => (new TextEncoder).encode(ii))),
      Ii = new Map;

    function vi(ii, ui) {
      var Ui;
      return null === (Ui = Ii.get(ii)) || void 0 === Ui ? void 0 : Ui[ui]
    }(0, mi.l)(ei.Dc.NewOtherEntitySettings, (ii => {
      ii.payloadKind === Ri.Jc.Msgpack && Gi.some((ui => function(ii, ui) {
        const Ui = ui[0];
        for (let ei = ii.indexOf(Ui); - 1 !== ei && ei + ui.length <= ii.length; ei = ii.indexOf(Ui, ei + 1)) {
          let Ui = 1;
          for (; Ui < ui.length && ii[ei + Ui] === ui[Ui];) Ui++;
          if (Ui === ui.length) return !0
        }
        return !1
      }(ii.payload, ui))) && function(ii) {
        if (null === ii || "object" !== typeof ii || null === ii.settings || "object" !== typeof ii.settings) return;
        const ui = String(ii.eId),
          Ui = ii.settings;
        let ei = Ii.get(ui);
        for (const Ri in Ui) {
          if (!li.has(Ri)) continue;
          const ii = Ui[Ri];
          null === ii || void 0 === ii ? ei && delete ei[Ri] : (ei ??= {}, ei[Ri] = ii)
        }
        ei && Ii.set(ui, ei)
      }((0, Wi.c)(ii.payload))
    })), (0, mi.f)((() => {
      Ii.clear()
    }))
  },
  44279: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      f: () => Gi,
      i: () => vi
    });
    var ei = Ui(2618),
      Ri = Ui(1605),
      Wi = Ui(43943),
      mi = Ui(43950),
      li = Ui(43964);
    const Gi = new class {
      constructor() {
        this.members = new Map
      }
      apply(ii) {
        const ui = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const ei of ii.KR) {
          let ii = this.members.get(ei.cR);
          if (ii || (ii = {
              name: null,
              settings: {}
            }, this.members.set(ei.cR, ii), ui.added.push(ei.cR)), null !== ei.oR && (ii.name = ei.oR), null !== ei.FR || ei.xR.length > 0) {
            const Ui = null === ei.FR ? {} : JSON.parse(ei.FR);
            Object.assign(ii.settings, Ui);
            for (const ui of ei.xR) delete ii.settings[ui], Ui[ui] = void 0;
            ui.settingChanges.push({
              playerId: ei.cR,
              settings: Ui
            })
          }
        }
        for (const ei of ii.aR) {
          const ii = this.members.get(ei);
          var Ui;
          if (ii) this.members.delete(ei), ui.removed.push({
            playerId: ei,
            name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
          })
        }
        return ui
      }
      has(ii) {
        return this.members.has(ii)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ii) {
        var ui, Ui;
        return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
      }
      getSettings(ii) {
        var ui;
        return null === (ui = this.members.get(ii)) || void 0 === ui ? void 0 : ui.settings
      }
      getSetting(ii, ui) {
        var Ui;
        return null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.settings[ui]
      }
      clear() {
        this.members.clear()
      }
    };
    let Ii = {};

    function vi(ii) {
      return Ii[ii]
    }
    const Si = new Ri.b;

    function Pi(ii) {
      return Si.add(ii)
    }

    function Di(ii) {
      Si.callEach(ii, "a roster listener")
    }(0, li.l)(Wi._, (ii => {
      const ui = (0, mi.h)(Wi._, ii);
      if (void 0 === ui) return;
      const Ui = ui.KR.some((ii => {
          let {
            cR: ui,
            oR: Ui
          } = ii;
          return null !== Ui && Gi.has(ui) && Gi.getName(ui) !== Ui
        })),
        {
          added: Ri,
          removed: li,
          settingChanges: Ii
        } = Gi.apply(ui),
        vi = new Set;
      for (const ei of Ii)
        for (const ii in ei.settings) vi.add(ii);
      const Si = Ui || Ri.length > 0 || li.length > 0;
      (Si || vi.has("hideNameSeed")) && function() {
        const ii = new Map;
        for (const ui of Gi.ids()) {
          const Ui = Gi.getName(ui),
            ei = Gi.getSetting(ui, "hideNameSeed");
          void 0 !== Ui && void 0 !== ei && null !== ei && ii.set(Ui, ei)
        }
        ei.d.replaceAll(ii)
      }(), Di({
        kind: "roster",
        members: Si,
        settings: vi
      })
    })), (0, li.l)(Wi.M, (ii => {
      const ui = (0, mi.h)(Wi.M, ii);
      if (void 0 !== ui) {
        for (const {
            mU: ii,
            lU: Ui,
            GU: ei
          }
          of ui) Ii[ii] = {
          ...Ii[ii],
          [Ui]: ei
        };
        Di({
          kind: "cosmetics",
          updates: ui
        })
      }
    })), (0, li.f)((() => {
      Gi.clear(), Ii = {}, ei.d.clear(), Di({
        kind: "reset",
        resume: !1
      })
    })), (0, li.j)((() => {
      Gi.clear(), Di({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44303: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      h: () => Qi,
      l: () => Hi,
      o: () => Ei
    });
    var ei = Ui(1545),
      Ri = Ui(442),
      Wi = Ui(121),
      mi = Ui(8128),
      li = Ui(43919),
      Gi = Ui(43937),
      Ii = Ui(41913),
      vi = Ui(44291),
      Si = Ui(44279),
      Pi = Ui(43950),
      Di = Ui(43964);

    function Zi(ii) {
      let {
        deadEId: ui,
        killerEId: Ui,
        killerLifeformType: ei,
        withItem: Ri,
        killstreak: Wi
      } = ii;
      return {
        killer: si({
          eId: Ui,
          lifeformType: ei
        }),
        victim: si({
          eId: ui
        }),
        withItem: Ri,
        killstreak: Wi
      }
    }

    function Xi(ii) {
      let {
        killer: ui,
        victim: Ui,
        withItem: ei
      } = ii;
      return {
        killer: si(ui),
        victim: si(Ui),
        withItem: ei,
        killstreak: 0
      }
    }

    function Qi(ii) {
      qi && ri((() => "killed" === ii.kind ? Zi(ii.body) : Xi(ii.body)))
    }
    const zi = "#2727f1",
      Yi = "#912c2c";

    function di(ii, ui) {
      var Ui;
      return Si.f.has(ii) ? null === (Ui = Si.f.getSettings(ii)) || void 0 === Ui ? void 0 : Ui[ui] : (0, vi.e)(ii, ui)
    }

    function si(ii) {
      var ui, Ui, mi, li, vi;
      let {
        eId: Pi,
        name: Di,
        colour: Zi,
        lifeformType: Xi
      } = ii;
      if (void 0 === Pi || null === Pi || "" === Pi) {
        const ii = Di || null;
        return {
          id: null,
          shownName: ii,
          lifeformType: null === ii && null !== Xi && void 0 !== Xi ? Xi : null,
          colour: Zi || null,
          local: !1,
          realName: null
        }
      }
      const Qi = String(Pi),
        si = null === (ui = (0, Ii.k)()) || void 0 === ui ? void 0 : ui.api,
        Oi = void 0 !== si && String(si.localId) === Qi,
        ti = null !== (Ui = Si.f.getName(Qi)) && void 0 !== Ui ? Ui : null,
        Ti = null !== (mi = di(Qi, "hideNameSeed")) && void 0 !== mi ? mi : null;
      let qi = null === ti ? null : (0, ei.e)(ti, !Wi.featureFlags.canSeeRealPlayerNames, Ti) || null,
        gi = null;
      if (null === qi && void 0 !== si) {
        const ii = si.getEntityType(Qi);
        "Player" !== ii && (qi = (0, Gi.j)(si, +Qi) || null), gi = Ri.f.includes(ii) ? ii : null
      }
      return {
        id: Qi,
        shownName: qi,
        lifeformType: null === qi && null !== (li = null !== (vi = gi) && void 0 !== vi ? vi : Xi) && void 0 !== li ? li : null,
        colour: Zi || di(Qi, "killfeedColour") || (Oi ? zi : Yi),
        local: Oi,
        realName: ti
      }
    }
    const Oi = 32;
    let ti = [],
      Ti = null,
      qi = !1,
      gi = !1;

    function ri(ii) {
      null === Ti ? (ti.length === Oi && ti.shift(), ti.push(ii)) : Ti(ii())
    }

    function ki() {
      gi || (gi = !0, (0, Di.l)(mi.Dc.PlayerKilled, (ii => {
        const ui = (0, Pi.l)(ii);
        (0, Pi.e)(ui) && ri((() => Zi(ui)))
      })), (0, Di.l)(mi.Dc.CustomKillfeed, (ii => {
        const ui = (0, Pi.l)(ii);
        (0, Pi.e)(ui) && (0, Pi.e)(ui.killer) && (0, Pi.e)(ui.victim) && ri((() => Xi(ui)))
      })), (0, Di.f)((() => {
        ti = []
      })))
    }
    const ji = Object.freeze([0, 0, 0]),
      ni = [0, 0, 0],
      Vi = [0, 0, 0],
      Hi = {
        kill: {
          watch(ii) {
            if (qi = !0, 0 === ti.length) return Ti = ii, () => {
              qi = !1, Ti = null
            };
            const ui = setTimeout((() => {
              const ui = ti;
              ti = [], Ti = ii;
              for (const ei of ui) try {
                ii(ei())
              } catch (Ui) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Ui)
              }
            }), 0);
            return () => {
              clearTimeout(ui), qi = !1, Ti = null
            }
          }
        }
      },
      Ei = {
        localPos() {
          const ii = (0, Ii.k)();
          if (null === ii) return ji;
          const ui = ii.api.apiView;
          for (let Ui = 0; Ui < 3; Ui++) ni[Ui] = li.v.localPos(ui, 0, Ui);
          return ni
        },
        targetedBlockPos() {
          const ii = (0, Ii.k)();
          if (null === ii || li.v.targetBlockId(ii.api.apiView, 0) === li.Wc) return null;
          for (let ui = 0; ui < 3; ui++) Vi[ui] = li.v.targetBlock(ii.api.apiView, 0, ui);
          return Vi
        }
      }
  },
  41550: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri,
      k: () => Wi
    });
    const ei = 1024,
      Ri = 1024 * ei;

    function Wi(ii) {
      return (ii / Ri).toFixed(1)
    }
  },
  44294: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Ri,
      f: () => mi
    });
    var ei = Ui(44098);
    const Ri = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Wi = 0;

    function mi() {
      Wi++
    }
    class li {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Wi;
        this.menus = ii, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ii()
      }
      blurred(ii) {
        this.blurAtMs = ii
      }
      focused(ii) {
        this.focusAtMs = ii
      }
      lockChanged(ii, ui, Ui) {
        this.lockLostAtMs = !ii && ui ? Ui : -1, ii && (this.menusSeen = this.menus())
      }
      shown(ii) {
        this.lastShowMs = ii, this.menusSeen = this.menus()
      }
      causeAt(ii) {
        const ui = ui => ui >= 0 && ui >= this.lastShowMs && ii - ui <= 3e3 ? ii - ui : NaN,
          Ui = this.focusAtMs > this.blurAtMs && this.focusAtMs <= ii ? NaN : ui(this.blurAtMs),
          ei = ui(this.lockLostAtMs);
        let Ri = "none";
        return Number.isNaN(ei) || this.menus() === this.menusSeen ? !Number.isNaN(ei) && (Number.isNaN(Ui) || this.lockLostAtMs <= this.blurAtMs) ? Ri = "lock_loss_first" : Number.isNaN(Ui) || (Ri = "blur") : Ri = "lock_loss_menu", {
          reason: Ri,
          blurToHideMs: Ui,
          lockLossToHideMs: ei
        }
      }
      listen() {
        const ii = ii => {
            this.blurred(ii.timeStamp)
          },
          ui = ii => {
            this.focused(ii.timeStamp)
          };
        window.addEventListener("blur", ii), window.addEventListener("focus", ui);
        const Ui = (0, ei.L)(((ii, ui) => {
          this.lockChanged(ii, (0, ei.i)(), ui)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", ii), window.removeEventListener("focus", ui), Ui()
        }
      }
      stop() {
        var ii;
        null === (ii = this.unlisten) || void 0 === ii || ii.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
export const id = 348;
export const ids = [348];
export const modules = {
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
  55546: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      packetTapSource: () => Pi
    });
    var ei = Ui(2633),
      Ri = Ui(43919),
      Wi = Ui(8104),
      mi = Ui(44279),
      li = Ui(41913),
      Gi = Ui(22),
      Ii = (Ui(1771), Ui(42334), Ui(8120));

    function vi(ii) {
      const ui = ii.host(),
        Ui = [],
        ei = [NaN, NaN, NaN];
      let Wi = Number.MAX_SAFE_INTEGER,
        mi = !1;
      if (null !== ui && void 0 !== ui && ui.isCoreRunning)
        if (ui.api.readPosition(ui.api.localId, ei)) {
          mi = ui.chunks.isLoaded(ei[0], ei[1], ei[2]);
          const ii = ui.api.apiView;
          Wi = Math.max(Math.abs(Ri.v.localVel(ii, 0, 0)), Math.abs(Ri.v.localVel(ii, 0, 1)), Math.abs(Ri.v.localVel(ii, 0, 2))), mi || Ui.push("the player's chunk isn't stored")
        } else Ui.push("the local player hasn't spawned");
      else Ui.push("no game session");
      const li = ii.header();
      let vi = !0;
      if (ii.rendererBound()) {
        var Si, Pi;
        const ii = null !== (Si = null === li || void 0 === li ? void 0 : li.firstView) && void 0 !== Si ? Si : Ii.ob.NotYet,
          ui = null !== (Pi = null === li || void 0 === li ? void 0 : li.renderPending) && void 0 !== Pi ? Pi : 0;
        ii === Ii.ob.NotYet && (vi = !1, Ui.push("the first view hasn't drawn")), 0 !== ui && (vi = !1, Ui.push(`${ui} renderer jobs pending`))
      }
      const Di = mi ? 0 : 1;
      return {
        gameState: Gi.c.get("gameState"),
        playerChunkReady: mi,
        pendingChunks: Di,
        pendingByQueue: {
          playerChunk: Di
        },
        sceneReady: vi,
        notReady: Ui,
        playerPosition: ei,
        playerSpeed: Wi
      }
    }
    const Si = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Pi(ii) {
      const ui = () => {
          const ii = (0, li.k)();
          return null !== ii && void 0 !== ii && ii.isCoreRunning ? ii : null
        },
        Ui = [0, 0, 0];
      return {
        loadState: () => {
          const Ui = vi({
              host: li.k,
              ...ii
            }),
            ei = ui(),
            [Wi, mi, Gi] = Ui.playerPosition;
          let Ii = 0;
          if (ei && Number.isFinite(Wi) && Number.isFinite(mi) && Number.isFinite(Gi))
            for (const [ii, ui, li] of Si) ei.chunks.isLoaded(Wi + ii * Ri.H, mi + ui * Ri.H, Gi + li * Ri.H) || Ii++;
          else Ii = 1;
          return {
            ...Ui,
            pendingChunks: Ii,
            pendingByQueue: {
              ...Ui.pendingByQueue,
              toRequest: Ii,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.header()) || void 0 === Ui ? void 0 : Ui.tickIndex) && void 0 !== ui ? ui : null
        },
        pose: () => {
          const ii = ui();
          if (null === ii || void 0 === ii || !ii.api.readPosition(ii.api.localId, Ui)) return null;
          const ei = ii.api.apiView;
          return {
            p: [Ui[0], Ui[1], Ui[2]],
            h: Ri.v.heading(ei, 0),
            pi: Ri.v.pitch(ei, 0)
          }
        },
        eye: () => {
          const ii = ui();
          if (!ii) return null;
          const Ui = ii.api.apiView;
          return [Ri.v.Jii(Ui, 0, 0), Ri.v.Jii(Ui, 0, 1), Ri.v.Jii(Ui, 0, 2)]
        },
        look: ii => {
          const Ui = ui();
          return !!Ui && (Ui.clientApi.turnCamera([ii[0], ii[1], ii[2]], 0), !0)
        },
        move: ii => {
          var Ui;
          const ei = ui();
          return null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.padMove(ii.x, ii.y, ii.speed, ii.headingOffset, ii.padBits, 0)) && void 0 !== Ui && Ui
        },
        blockAt: (ii, Ui, ei) => {
          const Ri = ui();
          return Ri ? Ri.chunks.ov(ii, Ui, ei) : null
        },
        roomPlayers: () => mi.f.ids().length,
        otherPlayerNames: () => {
          var ii;
          const Ui = null === (ii = ui()) || void 0 === ii ? void 0 : ii.api.localId;
          return mi.f.ids().filter((ii => +ii !== Ui)).map((ii => mi.f.getName(ii))).filter((ii => !!ii))
        },
        clientOption: ii => ei.e.values[ii],
        onTicks: ii => (0, Wi.C)((ui => {
          ui > 0 && ii()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
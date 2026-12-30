export const id = 352;
export const ids = [352];
export const modules = {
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
  55930: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      packetTapSource: () => em
    });
    var am = Qm(2724),
      Xm = Qm(44376),
      Om = Qm(8514),
      nm = Qm(44746),
      gm = Qm(42310),
      Ym = Qm(16),
      cm = (Qm(1747), Qm(42745), Qm(8528));

    function Km(mm) {
      const xm = mm.host(),
        Qm = [],
        am = [NaN, NaN, NaN];
      let Om = Number.MAX_SAFE_INTEGER,
        nm = !1;
      if (null !== xm && void 0 !== xm && xm.isCoreRunning)
        if (xm.api.readPosition(xm.api.localId, am)) {
          nm = xm.chunks.isLoaded(am[0], am[1], am[2]);
          const mm = xm.api.apiView;
          Om = Math.max(Math.abs(Xm.u.localVel(mm, 0, 0)), Math.abs(Xm.u.localVel(mm, 0, 1)), Math.abs(Xm.u.localVel(mm, 0, 2))), nm || Qm.push("the player's chunk isn't stored")
        } else Qm.push("the local player hasn't spawned");
      else Qm.push("no game session");
      const gm = mm.header();
      let Km = !0;
      if (mm.rendererBound()) {
        var ym, em;
        const mm = null !== (ym = null === gm || void 0 === gm ? void 0 : gm.firstView) && void 0 !== ym ? ym : cm.eb.NotYet,
          xm = null !== (em = null === gm || void 0 === gm ? void 0 : gm.renderPending) && void 0 !== em ? em : 0;
        mm === cm.eb.NotYet && (Km = !1, Qm.push("the first view hasn't drawn")), 0 !== xm && (Km = !1, Qm.push(`${xm} renderer jobs pending`))
      }
      const Fm = nm ? 0 : 1;
      return {
        gameState: Ym.e.get("gameState"),
        playerChunkReady: nm,
        pendingChunks: Fm,
        pendingByQueue: {
          playerChunk: Fm
        },
        sceneReady: Km,
        notReady: Qm,
        playerPosition: am,
        playerSpeed: Om
      }
    }
    const ym = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function em(mm) {
      const xm = () => {
          const mm = (0, gm.g)();
          return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
        },
        Qm = [0, 0, 0];
      return {
        loadState: () => {
          const Qm = Km({
              host: gm.g,
              ...mm
            }),
            am = xm(),
            [Om, nm, Ym] = Qm.playerPosition;
          let cm = 0;
          if (am && Number.isFinite(Om) && Number.isFinite(nm) && Number.isFinite(Ym))
            for (const [mm, xm, gm] of ym) am.chunks.isLoaded(Om + mm * Xm.I, nm + xm * Xm.I, Ym + gm * Xm.I) || cm++;
          else cm = 1;
          return {
            ...Qm,
            pendingChunks: cm,
            pendingByQueue: {
              ...Qm.pendingByQueue,
              toRequest: cm,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.header()) || void 0 === Qm ? void 0 : Qm.tickIndex) && void 0 !== xm ? xm : null
        },
        pose: () => {
          const mm = xm();
          if (null === mm || void 0 === mm || !mm.api.readPosition(mm.api.localId, Qm)) return null;
          const am = mm.api.apiView;
          return {
            p: [Qm[0], Qm[1], Qm[2]],
            h: Xm.u.heading(am, 0),
            pi: Xm.u.pitch(am, 0)
          }
        },
        eye: () => {
          const mm = xm();
          if (!mm) return null;
          const Qm = mm.api.apiView;
          return [Xm.u.Amm(Qm, 0, 0), Xm.u.Amm(Qm, 0, 1), Xm.u.Amm(Qm, 0, 2)]
        },
        look: mm => {
          const Qm = xm();
          return !!Qm && (Qm.clientApi.turnCamera([mm[0], mm[1], mm[2]], 0), !0)
        },
        move: mm => {
          var Qm;
          const am = xm();
          return null !== (Qm = null === am || void 0 === am ? void 0 : am.padMove(mm.x, mm.y, mm.speed, mm.headingOffset, mm.padBits, 0)) && void 0 !== Qm && Qm
        },
        blockAt: (mm, Qm, am) => {
          const Xm = xm();
          return Xm ? Xm.chunks.qY(mm, Qm, am) : null
        },
        roomPlayers: () => nm.e.ids().length,
        otherPlayerNames: () => {
          var mm;
          const Qm = null === (mm = xm()) || void 0 === mm ? void 0 : mm.api.localId;
          return nm.e.ids().filter((mm => +mm !== Qm)).map((mm => nm.e.getName(mm))).filter((mm => !!mm))
        },
        clientOption: mm => am.d.values[mm],
        onTicks: mm => (0, Om.r)((xm => {
          xm > 0 && mm()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
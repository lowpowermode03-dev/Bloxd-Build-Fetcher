export const id = 350;
export const ids = [350];
export const modules = {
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
  56180: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      packetTapSource: () => bm
    });
    var dm = Um(2727),
      xm = Um(44727),
      Am = Um(8555),
      Dm = Um(45128),
      Bm = Um(42722),
      Pm = Um(14),
      Lm = (Um(1762), Um(43141), Um(8570));

    function Fm(mm) {
      const Hm = mm.host(),
        Um = [],
        dm = [NaN, NaN, NaN];
      let Am = Number.MAX_SAFE_INTEGER,
        Dm = !1;
      if (null !== Hm && void 0 !== Hm && Hm.isCoreRunning)
        if (Hm.api.readPosition(Hm.api.localId, dm)) {
          Dm = Hm.chunks.isLoaded(dm[0], dm[1], dm[2]);
          const mm = Hm.api.apiView;
          Am = Math.max(Math.abs(xm.x.localVel(mm, 0, 0)), Math.abs(xm.x.localVel(mm, 0, 1)), Math.abs(xm.x.localVel(mm, 0, 2))), Dm || Um.push("the player's chunk isn't stored")
        } else Um.push("the local player hasn't spawned");
      else Um.push("no game session");
      const Bm = mm.header();
      let Fm = !0;
      if (mm.rendererBound()) {
        var hm, bm;
        const mm = null !== (hm = null === Bm || void 0 === Bm ? void 0 : Bm.firstView) && void 0 !== hm ? hm : Lm.ib.NotYet,
          Hm = null !== (bm = null === Bm || void 0 === Bm ? void 0 : Bm.renderPending) && void 0 !== bm ? bm : 0;
        mm === Lm.ib.NotYet && (Fm = !1, Um.push("the first view hasn't drawn")), 0 !== Hm && (Fm = !1, Um.push(`${Hm} renderer jobs pending`))
      }
      const am = Dm ? 0 : 1;
      return {
        gameState: Pm.d.get("gameState"),
        playerChunkReady: Dm,
        pendingChunks: am,
        pendingByQueue: {
          playerChunk: am
        },
        sceneReady: Fm,
        notReady: Um,
        playerPosition: dm,
        playerSpeed: Am
      }
    }
    const hm = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bm(mm) {
      const Hm = () => {
          const mm = (0, Bm.h)();
          return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
        },
        Um = [0, 0, 0];
      return {
        loadState: () => {
          const Um = Fm({
              host: Bm.h,
              ...mm
            }),
            dm = Hm(),
            [Am, Dm, Pm] = Um.playerPosition;
          let Lm = 0;
          if (dm && Number.isFinite(Am) && Number.isFinite(Dm) && Number.isFinite(Pm))
            for (const [mm, Hm, Bm] of hm) dm.chunks.isLoaded(Am + mm * xm.L, Dm + Hm * xm.L, Pm + Bm * xm.L) || Lm++;
          else Lm = 1;
          return {
            ...Um,
            pendingChunks: Lm,
            pendingByQueue: {
              ...Um.pendingByQueue,
              toRequest: Lm,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.header()) || void 0 === Um ? void 0 : Um.tickIndex) && void 0 !== Hm ? Hm : null
        },
        pose: () => {
          const mm = Hm();
          if (null === mm || void 0 === mm || !mm.api.readPosition(mm.api.localId, Um)) return null;
          const dm = mm.api.apiView;
          return {
            p: [Um[0], Um[1], Um[2]],
            h: xm.x.heading(dm, 0),
            pi: xm.x.pitch(dm, 0)
          }
        },
        eye: () => {
          const mm = Hm();
          if (!mm) return null;
          const Um = mm.api.apiView;
          return [xm.x.aHm(Um, 0, 0), xm.x.aHm(Um, 0, 1), xm.x.aHm(Um, 0, 2)]
        },
        look: mm => {
          const Um = Hm();
          return !!Um && (Um.clientApi.turnCamera([mm[0], mm[1], mm[2]], 0), !0)
        },
        move: mm => {
          var Um;
          const dm = Hm();
          return null !== (Um = null === dm || void 0 === dm ? void 0 : dm.padMove(mm.x, mm.y, mm.speed, mm.headingOffset, mm.padBits, 0)) && void 0 !== Um && Um
        },
        blockAt: (mm, Um, dm) => {
          const xm = Hm();
          return xm ? xm.chunks.XP(mm, Um, dm) : null
        },
        roomPlayers: () => Dm.d.ids().length,
        otherPlayerNames: () => {
          var mm;
          const Um = null === (mm = Hm()) || void 0 === mm ? void 0 : mm.api.localId;
          return Dm.d.ids().filter((mm => +mm !== Um)).map((mm => Dm.d.getName(mm))).filter((mm => !!mm))
        },
        clientOption: mm => dm.c.values[mm],
        onTicks: mm => (0, Am.A)((Hm => {
          Hm > 0 && mm()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
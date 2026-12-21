export const id = 342;
export const ids = [342];
export const modules = {
  43876: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      h: () => DE,
      l: () => CE
    });
    var uE = XE(2633),
      OE = XE(1652),
      pE = XE(43546),
      lE = XE(43553),
      UE = XE(43571);
    const DE = new class {
      constructor() {
        this.members = new Map
      }
      apply(EE) {
        const mE = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const uE of EE.hE) {
          let EE = this.members.get(uE.jE);
          if (EE || (EE = {
              name: null,
              settings: {}
            }, this.members.set(uE.jE, EE), mE.added.push(uE.jE)), null !== uE.zE && (EE.name = uE.zE), null !== uE.QE || uE.SE.length > 0) {
            const XE = null === uE.QE ? {} : JSON.parse(uE.QE);
            Object.assign(EE.settings, XE);
            for (const mE of uE.SE) delete EE.settings[mE], XE[mE] = void 0;
            mE.settingChanges.push({
              playerId: uE.jE,
              settings: XE
            })
          }
        }
        for (const uE of EE.iE) {
          const EE = this.members.get(uE);
          var XE;
          if (EE) this.members.delete(uE), mE.removed.push({
            playerId: uE,
            name: null !== (XE = EE.name) && void 0 !== XE ? XE : void 0
          })
        }
        return mE
      }
      has(EE) {
        return this.members.has(EE)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(EE) {
        var mE, XE;
        return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
      }
      getSettings(EE) {
        var mE;
        return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
      }
      getSetting(EE, mE) {
        var XE;
        return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
      }
      clear() {
        this.members.clear()
      }
    };
    let qE = {};

    function CE(EE) {
      return qE[EE]
    }
    const IE = new OE.c;

    function cE(EE) {
      return IE.add(EE)
    }

    function LE(EE) {
      IE.callEach(EE, "a roster listener")
    }(0, UE.o)(pE.db, (EE => {
      const mE = (0, lE.f)(pE.db, EE);
      if (void 0 === mE) return;
      const XE = mE.hE.some((EE => {
          let {
            jE: mE,
            zE: XE
          } = EE;
          return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
        })),
        {
          added: OE,
          removed: UE,
          settingChanges: qE
        } = DE.apply(mE),
        CE = new Set;
      for (const uE of qE)
        for (const EE in uE.settings) CE.add(EE);
      const IE = XE || OE.length > 0 || UE.length > 0;
      (IE || CE.has("hideNameSeed")) && function() {
        const EE = new Map;
        for (const mE of DE.ids()) {
          const XE = DE.getName(mE),
            uE = DE.getSetting(mE, "hideNameSeed");
          void 0 !== XE && void 0 !== uE && null !== uE && EE.set(XE, uE)
        }
        uE.b.replaceAll(EE)
      }(), LE({
        kind: "roster",
        members: IE,
        settings: CE
      })
    })), (0, UE.o)(pE.P, (EE => {
      const mE = (0, lE.f)(pE.P, EE);
      if (void 0 !== mE) {
        for (const {
            nm: EE,
            Vm: XE,
            Ym: uE
          }
          of mE) qE[EE] = {
          ...qE[EE],
          [XE]: uE
        };
        LE({
          kind: "cosmetics",
          updates: mE
        })
      }
    })), (0, UE.g)((() => {
      DE.clear(), qE = {}, uE.b.clear(), LE({
        kind: "reset",
        resume: !1
      })
    })), (0, UE.k)((() => {
      DE.clear(), LE({
        kind: "reset",
        resume: !0
      })
    }))
  },
  54806: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      packetTapSource: () => cE
    });
    var uE = XE(2656),
      OE = XE(43524),
      pE = XE(7832),
      lE = XE(43876),
      UE = XE(41428),
      DE = XE(25),
      qE = (XE(1817), XE(41912), XE(7843));

    function CE(EE) {
      const mE = EE.host(),
        XE = [],
        uE = [NaN, NaN, NaN];
      let pE = Number.MAX_SAFE_INTEGER,
        lE = !1;
      if (null !== mE && void 0 !== mE && mE.isCoreRunning)
        if (mE.api.readPosition(mE.api.localId, uE)) {
          lE = mE.chunks.isLoaded(uE[0], uE[1], uE[2]);
          const EE = mE.api.apiView;
          pE = Math.max(Math.abs(OE.s.localVel(EE, 0, 0)), Math.abs(OE.s.localVel(EE, 0, 1)), Math.abs(OE.s.localVel(EE, 0, 2))), lE || XE.push("the player's chunk isn't stored")
        } else XE.push("the local player hasn't spawned");
      else XE.push("no game session");
      const UE = EE.header();
      let CE = !0;
      if (EE.rendererBound()) {
        var IE, cE;
        const EE = null !== (IE = null === UE || void 0 === UE ? void 0 : UE.firstView) && void 0 !== IE ? IE : qE.ib.NotYet,
          mE = null !== (cE = null === UE || void 0 === UE ? void 0 : UE.renderPending) && void 0 !== cE ? cE : 0;
        EE === qE.ib.NotYet && (CE = !1, XE.push("the first view hasn't drawn")), 0 !== mE && (CE = !1, XE.push(`${mE} renderer jobs pending`))
      }
      const LE = lE ? 0 : 1;
      return {
        gameState: DE.e.get("gameState"),
        playerChunkReady: lE,
        pendingChunks: LE,
        pendingByQueue: {
          playerChunk: LE
        },
        sceneReady: CE,
        notReady: XE,
        playerPosition: uE,
        playerSpeed: pE
      }
    }
    const IE = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cE(EE) {
      const mE = () => {
          const EE = (0, UE.f)();
          return null !== EE && void 0 !== EE && EE.isCoreRunning ? EE : null
        },
        XE = [0, 0, 0];
      return {
        loadState: () => {
          const XE = CE({
              host: UE.f,
              ...EE
            }),
            uE = mE(),
            [pE, lE, DE] = XE.playerPosition;
          let qE = 0;
          if (uE && Number.isFinite(pE) && Number.isFinite(lE) && Number.isFinite(DE))
            for (const [EE, mE, UE] of IE) uE.chunks.isLoaded(pE + EE * OE.D, lE + mE * OE.D, DE + UE * OE.D) || qE++;
          else qE = 1;
          return {
            ...XE,
            pendingChunks: qE,
            pendingByQueue: {
              ...XE.pendingByQueue,
              toRequest: qE,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.header()) || void 0 === XE ? void 0 : XE.tickIndex) && void 0 !== mE ? mE : null
        },
        pose: () => {
          const EE = mE();
          if (null === EE || void 0 === EE || !EE.api.readPosition(EE.api.localId, XE)) return null;
          const uE = EE.api.apiView;
          return {
            p: [XE[0], XE[1], XE[2]],
            h: OE.s.heading(uE, 0),
            pi: OE.s.pitch(uE, 0)
          }
        },
        eye: () => {
          const EE = mE();
          if (!EE) return null;
          const XE = EE.api.apiView;
          return [OE.s.FmE(XE, 0, 0), OE.s.FmE(XE, 0, 1), OE.s.FmE(XE, 0, 2)]
        },
        look: EE => {
          const XE = mE();
          return !!XE && (XE.clientApi.turnCamera([EE[0], EE[1], EE[2]], 0), !0)
        },
        move: EE => {
          var XE;
          const uE = mE();
          return null !== (XE = null === uE || void 0 === uE ? void 0 : uE.padMove(EE.x, EE.y, EE.speed, EE.headingOffset, EE.padBits, 0)) && void 0 !== XE && XE
        },
        blockAt: (EE, XE, uE) => {
          const OE = mE();
          return OE ? OE.chunks.TD(EE, XE, uE) : null
        },
        roomPlayers: () => lE.h.ids().length,
        otherPlayerNames: () => {
          var EE;
          const XE = null === (EE = mE()) || void 0 === EE ? void 0 : EE.api.localId;
          return lE.h.ids().filter((EE => +EE !== XE)).map((EE => lE.h.getName(EE))).filter((EE => !!EE))
        },
        clientOption: EE => uE.d.values[EE],
        onTicks: EE => (0, pE.A)((mE => {
          mE > 0 && EE()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
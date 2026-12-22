export const id = 64;
export const ids = [64];
export const modules = {
  55486: (II, LI, eI) => {
    eI.d(LI, {
      startPlayerCountDebug: () => SI
    });
    var AI = eI(44271),
      XI = eI(1615);
    let aI = 0,
      KI = !1;

    function SI() {
      KI || (KI = !0, (0, AI.b)((II => {
        "reset" !== II.kind || II.resume || (aI = 0), fI()
      })), fI())
    }

    function fI() {
      const II = AI.c.ids().length;
      0 !== II && II !== aI && (aI = II, (0, XI.l)("playercount", `players ${II}`))
    }
  },
  44271: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      c: () => fI,
      d: () => uI
    });
    var AI = eI(2538),
      XI = eI(1570),
      aI = eI(43921),
      KI = eI(43926),
      SI = eI(43942);
    const fI = new class {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const LI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AI of II.jA) {
          let II = this.members.get(AI.QA);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(AI.QA, II), LI.added.push(AI.QA)), null !== AI.iA && (II.name = AI.iA), null !== AI.VA || AI.EA.length > 0) {
            const eI = null === AI.VA ? {} : JSON.parse(AI.VA);
            Object.assign(II.settings, eI);
            for (const LI of AI.EA) delete II.settings[LI], eI[LI] = void 0;
            LI.settingChanges.push({
              playerId: AI.QA,
              settings: eI
            })
          }
        }
        for (const AI of II.xA) {
          const II = this.members.get(AI);
          var eI;
          if (II) this.members.delete(AI), LI.removed.push({
            playerId: AI,
            name: null !== (eI = II.name) && void 0 !== eI ? eI : void 0
          })
        }
        return LI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var LI, eI;
        return null !== (LI = null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : void 0
      }
      getSettings(II) {
        var LI;
        return null === (LI = this.members.get(II)) || void 0 === LI ? void 0 : LI.settings
      }
      getSetting(II, LI) {
        var eI;
        return null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.settings[LI]
      }
      clear() {
        this.members.clear()
      }
    };
    let GI = {};

    function uI(II) {
      return GI[II]
    }
    const yI = new XI.d;

    function TI(II) {
      return yI.add(II)
    }

    function HI(II) {
      yI.callEach(II, "a roster listener")
    }(0, SI.n)(aI._, (II => {
      const LI = (0, KI.c)(aI._, II);
      if (void 0 === LI) return;
      const eI = LI.jA.some((II => {
          let {
            QA: LI,
            iA: eI
          } = II;
          return null !== eI && fI.has(LI) && fI.getName(LI) !== eI
        })),
        {
          added: XI,
          removed: SI,
          settingChanges: GI
        } = fI.apply(LI),
        uI = new Set;
      for (const AI of GI)
        for (const II in AI.settings) uI.add(II);
      const yI = eI || XI.length > 0 || SI.length > 0;
      (yI || uI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const LI of fI.ids()) {
          const eI = fI.getName(LI),
            AI = fI.getSetting(LI, "hideNameSeed");
          void 0 !== eI && void 0 !== AI && null !== AI && II.set(eI, AI)
        }
        AI.c.replaceAll(II)
      }(), HI({
        kind: "roster",
        members: yI,
        settings: uI
      })
    })), (0, SI.n)(aI.M, (II => {
      const LI = (0, KI.c)(aI.M, II);
      if (void 0 !== LI) {
        for (const {
            YI: II,
            rI: eI,
            RI: AI
          }
          of LI) GI[II] = {
          ...GI[II],
          [eI]: AI
        };
        HI({
          kind: "cosmetics",
          updates: LI
        })
      }
    })), (0, SI.i)((() => {
      fI.clear(), GI = {}, AI.c.clear(), HI({
        kind: "reset",
        resume: !1
      })
    })), (0, SI.j)((() => {
      fI.clear(), HI({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
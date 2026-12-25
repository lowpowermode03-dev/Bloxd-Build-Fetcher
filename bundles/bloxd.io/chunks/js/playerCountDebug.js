export const id = 65;
export const ids = [65];
export const modules = {
  55411: (tt, rt, Bt) => {
    Bt.d(rt, {
      startPlayerCountDebug: () => Lt
    });
    var kt = Bt(44349),
      St = Bt(1652);
    let Nt = 0,
      gt = !1;

    function Lt() {
      gt || (gt = !0, (0, kt.d)((tt => {
        "reset" !== tt.kind || tt.resume || (Nt = 0), Yt()
      })), Yt())
    }

    function Yt() {
      const tt = kt.g.ids().length;
      0 !== tt && tt !== Nt && (Nt = tt, (0, St.l)("playercount", `players ${tt}`))
    }
  },
  44349: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      g: () => Yt,
      j: () => dt
    });
    var kt = Bt(2579),
      St = Bt(1588),
      Nt = Bt(44e3),
      gt = Bt(44005),
      Lt = Bt(44019);
    const Yt = new class {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const rt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kt of tt.qS) {
          let tt = this.members.get(kt.zS);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(kt.zS, tt), rt.added.push(kt.zS)), null !== kt.lS && (tt.name = kt.lS), null !== kt.oS || kt.eS.length > 0) {
            const Bt = null === kt.oS ? {} : JSON.parse(kt.oS);
            Object.assign(tt.settings, Bt);
            for (const rt of kt.eS) delete tt.settings[rt], Bt[rt] = void 0;
            rt.settingChanges.push({
              playerId: kt.zS,
              settings: Bt
            })
          }
        }
        for (const kt of tt.HS) {
          const tt = this.members.get(kt);
          var Bt;
          if (tt) this.members.delete(kt), rt.removed.push({
            playerId: kt,
            name: null !== (Bt = tt.name) && void 0 !== Bt ? Bt : void 0
          })
        }
        return rt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : void 0
      }
      getSettings(tt) {
        var rt;
        return null === (rt = this.members.get(tt)) || void 0 === rt ? void 0 : rt.settings
      }
      getSetting(tt, rt) {
        var Bt;
        return null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.settings[rt]
      }
      clear() {
        this.members.clear()
      }
    };
    let Dt = {};

    function dt(tt) {
      return Dt[tt]
    }
    const xt = new St.d;

    function nt(tt) {
      return xt.add(tt)
    }

    function Ut(tt) {
      xt.callEach(tt, "a roster listener")
    }(0, Lt.h)(Nt.eb, (tt => {
      const rt = (0, gt.e)(Nt.eb, tt);
      if (void 0 === rt) return;
      const Bt = rt.qS.some((tt => {
          let {
            zS: rt,
            lS: Bt
          } = tt;
          return null !== Bt && Yt.has(rt) && Yt.getName(rt) !== Bt
        })),
        {
          added: St,
          removed: Lt,
          settingChanges: Dt
        } = Yt.apply(rt),
        dt = new Set;
      for (const kt of Dt)
        for (const tt in kt.settings) dt.add(tt);
      const xt = Bt || St.length > 0 || Lt.length > 0;
      (xt || dt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const rt of Yt.ids()) {
          const Bt = Yt.getName(rt),
            kt = Yt.getSetting(rt, "hideNameSeed");
          void 0 !== Bt && void 0 !== kt && null !== kt && tt.set(Bt, kt)
        }
        kt.c.replaceAll(tt)
      }(), Ut({
        kind: "roster",
        members: xt,
        settings: dt
      })
    })), (0, Lt.h)(Nt.T, (tt => {
      const rt = (0, gt.e)(Nt.T, tt);
      if (void 0 !== rt) {
        for (const {
            nB: tt,
            UB: Bt,
            iB: kt
          }
          of rt) Dt[tt] = {
          ...Dt[tt],
          [Bt]: kt
        };
        Ut({
          kind: "cosmetics",
          updates: rt
        })
      }
    })), (0, Lt.c)((() => {
      Yt.clear(), Dt = {}, kt.c.clear(), Ut({
        kind: "reset",
        resume: !1
      })
    })), (0, Lt.e)((() => {
      Yt.clear(), Ut({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
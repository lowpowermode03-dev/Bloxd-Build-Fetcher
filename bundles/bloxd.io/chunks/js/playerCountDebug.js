export const id = 64;
export const ids = [64];
export const modules = {
  55363: (kk, mk, Gk) => {
    Gk.d(mk, {
      startPlayerCountDebug: () => Hk
    });
    var Qk = Gk(44317),
      hk = Gk(1612);
    let ck = 0,
      xk = !1;

    function Hk() {
      xk || (xk = !0, (0, Qk.d)((kk => {
        "reset" !== kk.kind || kk.resume || (ck = 0), Jk()
      })), Jk())
    }

    function Jk() {
      const kk = Qk.h.ids().length;
      0 !== kk && kk !== ck && (ck = kk, (0, hk.m)("playercount", `players ${kk}`))
    }
  },
  44317: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Jk,
      i: () => Zk
    });
    var Qk = Gk(2581),
      hk = Gk(1544),
      ck = Gk(43995),
      xk = Gk(44002),
      Hk = Gk(44010);
    const Jk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const mk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Qk of kk.OQ) {
          let kk = this.members.get(Qk.KQ);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Qk.KQ, kk), mk.added.push(Qk.KQ)), null !== Qk.bQ && (kk.name = Qk.bQ), null !== Qk.tQ || Qk.BQ.length > 0) {
            const Gk = null === Qk.tQ ? {} : JSON.parse(Qk.tQ);
            Object.assign(kk.settings, Gk);
            for (const mk of Qk.BQ) delete kk.settings[mk], Gk[mk] = void 0;
            mk.settingChanges.push({
              playerId: Qk.KQ,
              settings: Gk
            })
          }
        }
        for (const Qk of kk.NQ) {
          const kk = this.members.get(Qk);
          var Gk;
          if (kk) this.members.delete(Qk), mk.removed.push({
            playerId: Qk,
            name: null !== (Gk = kk.name) && void 0 !== Gk ? Gk : void 0
          })
        }
        return mk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : void 0
      }
      getSettings(kk) {
        var mk;
        return null === (mk = this.members.get(kk)) || void 0 === mk ? void 0 : mk.settings
      }
      getSetting(kk, mk) {
        var Gk;
        return null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.settings[mk]
      }
      clear() {
        this.members.clear()
      }
    };
    let dk = {};

    function Zk(kk) {
      return dk[kk]
    }
    const jk = new hk.e;

    function Mk(kk) {
      return jk.add(kk)
    }

    function nk(kk) {
      jk.callEach(kk, "a roster listener")
    }(0, Hk.p)(ck.V, (kk => {
      const mk = (0, xk.d)(ck.V, kk);
      if (void 0 === mk) return;
      const Gk = mk.OQ.some((kk => {
          let {
            KQ: mk,
            bQ: Gk
          } = kk;
          return null !== Gk && Jk.has(mk) && Jk.getName(mk) !== Gk
        })),
        {
          added: hk,
          removed: Hk,
          settingChanges: dk
        } = Jk.apply(mk),
        Zk = new Set;
      for (const Qk of dk)
        for (const kk in Qk.settings) Zk.add(kk);
      const jk = Gk || hk.length > 0 || Hk.length > 0;
      (jk || Zk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const mk of Jk.ids()) {
          const Gk = Jk.getName(mk),
            Qk = Jk.getSetting(mk, "hideNameSeed");
          void 0 !== Gk && void 0 !== Qk && null !== Qk && kk.set(Gk, Qk)
        }
        Qk.d.replaceAll(kk)
      }(), nk({
        kind: "roster",
        members: jk,
        settings: Zk
      })
    })), (0, Hk.p)(ck.L, (kk => {
      const mk = (0, xk.d)(ck.L, kk);
      if (void 0 !== mk) {
        for (const {
            Wk: kk,
            Vk: Gk,
            zk: Qk
          }
          of mk) dk[kk] = {
          ...dk[kk],
          [Gk]: Qk
        };
        nk({
          kind: "cosmetics",
          updates: mk
        })
      }
    })), (0, Hk.h)((() => {
      Jk.clear(), dk = {}, Qk.d.clear(), nk({
        kind: "reset",
        resume: !1
      })
    })), (0, Hk.l)((() => {
      Jk.clear(), nk({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
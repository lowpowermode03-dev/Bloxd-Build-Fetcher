export const id = 15;
export const ids = [15];
export const modules = {
  65578: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => xk,
      g: () => Hk
    });
    var Qk = Gk(65585),
      hk = Gk(27);
    const ck = "smp2OnboardingView",
      xk = 5e3;
    class Hk {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(kk) {
        let [mk, Gk, hk] = kk;
        const ck = Qk.f[mk];
        if (void 0 === ck) return;
        const {
          title: xk,
          steps: Hk
        } = Qk.c[ck];
        this.Ij({
          ...this.view,
          path: Gk < Hk.length ? {
            title: xk,
            steps: Hk,
            step: Gk,
            progress: hk
          } : null
        })
      }
      receiveReward(kk) {
        let [mk, Gk] = kk;
        const hk = Qk.j[mk];
        if (void 0 !== hk && !this.seenRewardIds.has(Gk)) {
          var ck;
          if (this.seenRewardIds.add(Gk), this.queued.push({
              ...hk,
              id: Gk
            }), null === this.view.reward) this.Ij({
            ...this.view,
            reward: null !== (ck = this.queued.shift()) && void 0 !== ck ? ck : null
          });
          this.runTimers()
        }
      }
      setShowing(kk) {
        this.showing = kk, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var kk;
          this.rewardTimer = null, this.Ij({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), xk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ij(kk) {
        this.view = kk, hk.l.Ij(ck, kk)
      }
    }
  },
  65569: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      makeSmp2ClientGame: () => jk
    });
    var Qk = Gk(68);
    const hk = "smp2FirstSpawn",
      ck = "smp2Path",
      xk = "smp2Reward";
    var Hk = Gk(2194),
      Jk = Gk(4529),
      dk = Gk(4287),
      Zk = Gk(65578);

    function jk() {
      let kk = !1,
        mk = !1,
        jk = "loading",
        Mk = !1;
      const nk = () => {
          !kk || mk || Mk || "loading" === jk || (mk = !0, (0, Hk.h)({
            id: "smp2.first_spawn",
            value: jk
          }))
        },
        ek = new Zk.g;
      let Xk = null;
      return {
        onCreate: () => {
          Gk.e(225).then((() => Gk(68002))).then((kk => {
            let {
              Smp2OnboardingUi: mk
            } = kk;
            Mk || (Xk = (0, dk.S)((0, Qk.createElement)(mk, {
              store: ek
            })), jk = "cards")
          })).catch((kk => {
            Mk || (jk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Jk.e)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(nk)
        },
        onClose: () => {
          var kk;
          "loading" === jk && (jk = "no_cards"), nk(), Mk = !0, null === (kk = Xk) || void 0 === kk || kk(), ek.dispose()
        },
        onReceivedMessageFromServer: (mk, Gk) => {
          mk === hk ? (kk = !0, nk()) : mk === ck ? ek.receivePath(Gk) : mk === xk && ek.receiveReward(Gk)
        }
      }
    }
  },
  65585: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Qk,
      j: () => Hk,
      l: () => xk
    });
    const Qk = ["starter_path", "portal_first"],
      hk = "Iron Pickaxe",
      ck = {
        starter_path: {
          title: "Starter Path",
          steps: [{
            key: "sell",
            goal: "sell",
            text: "Sell your dirt at Instant Sell",
            icon: "Dirt"
          }, {
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 4,
            text: "Chop 4 logs",
            icon: "Maple Log"
          }, {
            key: "workbench",
            goal: "craft",
            item: "Workbench",
            text: "Craft a Workbench",
            icon: "Workbench"
          }, {
            key: "pickaxe",
            goal: "craft",
            item: "Wood Pickaxe",
            text: "Craft a Wood Pickaxe",
            icon: "Wood Pickaxe"
          }]
        },
        portal_first: {
          title: "First steps",
          steps: [{
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 3,
            text: "Chop 3 logs",
            icon: "Maple Log"
          }]
        }
      };

    function xk(kk) {
      return "logs" === kk.goal ? kk.amount : 1
    }
    const Hk = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${hk} is waiting for you`,
      icon: hk
    }, {
      title: "Welcome back!",
      text: `Here's your ${hk}`,
      icon: hk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Qk.flatMap((kk => [...ck[kk].steps.map((mk => `${kk}:${mk.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
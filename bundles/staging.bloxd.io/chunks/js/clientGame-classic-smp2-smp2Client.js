export const id = 15;
export const ids = [15];
export const modules = {
  65406: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt,
      e: () => Lt
    });
    var kt = Bt(65411),
      St = Bt(19);
    const Nt = "smp2OnboardingView",
      gt = 5e3;
    class Lt {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(tt) {
        let [rt, Bt, St] = tt;
        const Nt = kt.g[rt];
        if (void 0 === Nt) return;
        const {
          title: gt,
          steps: Lt
        } = kt.c[Nt];
        this.Fx({
          ...this.view,
          path: Bt < Lt.length ? {
            title: gt,
            steps: Lt,
            step: Bt,
            progress: St
          } : null
        })
      }
      receiveReward(tt) {
        let [rt, Bt] = tt;
        const St = kt.j[rt];
        if (void 0 !== St && !this.seenRewardIds.has(Bt)) {
          var Nt;
          if (this.seenRewardIds.add(Bt), this.queued.push({
              ...St,
              id: Bt
            }), null === this.view.reward) this.Fx({
            ...this.view,
            reward: null !== (Nt = this.queued.shift()) && void 0 !== Nt ? Nt : null
          });
          this.runTimers()
        }
      }
      setShowing(tt) {
        this.showing = tt, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var tt;
          this.rewardTimer = null, this.Fx({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), gt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Fx(tt) {
        this.view = tt, St.g.Fx(Nt, tt)
      }
    }
  },
  65402: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      makeSmp2ClientGame: () => xt
    });
    var kt = Bt(69);
    const St = "smp2FirstSpawn",
      Nt = "smp2Path",
      gt = "smp2Reward";
    var Lt = Bt(2227),
      Yt = Bt(4694),
      Dt = Bt(4453),
      dt = Bt(65406);

    function xt() {
      let tt = !1,
        rt = !1,
        xt = "loading",
        nt = !1;
      const Ut = () => {
          !tt || rt || nt || "loading" === xt || (rt = !0, (0, Lt.g)({
            id: "smp2.first_spawn",
            value: xt
          }))
        },
        Mt = new dt.e;
      let it = null;
      return {
        onCreate: () => {
          Bt.e(228).then((() => Bt(67892))).then((tt => {
            let {
              Smp2OnboardingUi: rt
            } = tt;
            nt || (it = (0, Dt.R)((0, kt.createElement)(rt, {
              store: Mt
            })), xt = "cards")
          })).catch((tt => {
            nt || (xt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Yt.d)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(Ut)
        },
        onClose: () => {
          var tt;
          "loading" === xt && (xt = "no_cards"), Ut(), nt = !0, null === (tt = it) || void 0 === tt || tt(), Mt.dispose()
        },
        onReceivedMessageFromServer: (rt, Bt) => {
          rt === St ? (tt = !0, Ut()) : rt === Nt ? Mt.receivePath(Bt) : rt === gt && Mt.receiveReward(Bt)
        }
      }
    }
  },
  65411: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => kt,
      j: () => Lt,
      m: () => gt
    });
    const kt = ["starter_path", "portal_first"],
      St = "Iron Pickaxe",
      Nt = {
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

    function gt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Lt = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${St} is waiting for you`,
      icon: St
    }, {
      title: "Welcome back!",
      text: `Here's your ${St}`,
      icon: St
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kt.flatMap((tt => [...Nt[tt].steps.map((rt => `${tt}:${rt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
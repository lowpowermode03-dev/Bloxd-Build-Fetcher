export const id = 15;
export const ids = [15];
export const modules = {
  66284: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Dm,
      i: () => Bm
    });
    var dm = Um(66291),
      xm = Um(17);
    const Am = "smp2OnboardingView",
      Dm = 5e3;
    class Bm {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(mm) {
        let [Hm, Um, xm] = mm;
        const Am = dm.f[Hm];
        if (void 0 === Am) return;
        const {
          title: Dm,
          steps: Bm
        } = dm.c[Am];
        this.Oh({
          ...this.view,
          path: Um < Bm.length ? {
            title: Dm,
            steps: Bm,
            step: Um,
            progress: xm
          } : null
        })
      }
      receiveReward(mm) {
        let [Hm, Um] = mm;
        const xm = dm.i[Hm];
        if (void 0 !== xm && !this.seenRewardIds.has(Um)) {
          var Am;
          if (this.seenRewardIds.add(Um), this.queued.push({
              ...xm,
              id: Um
            }), null === this.view.reward) this.Oh({
            ...this.view,
            reward: null !== (Am = this.queued.shift()) && void 0 !== Am ? Am : null
          });
          this.runTimers()
        }
      }
      setShowing(mm) {
        this.showing = mm, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var mm;
          this.rewardTimer = null, this.Oh({
            ...this.view,
            reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
          }), this.runTimers()
        }), Dm)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Oh(mm) {
        this.view = mm, xm.l.Oh(Am, mm)
      }
    }
  },
  66280: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      makeSmp2ClientGame: () => hm
    });
    var dm = Um(50);
    const xm = "smp2FirstSpawn",
      Am = "smp2Path",
      Dm = "smp2Reward";
    var Bm = Um(2291),
      Pm = Um(1801),
      Lm = Um(5e3),
      Fm = Um(66284);

    function hm() {
      let mm = !1,
        Hm = !1,
        hm = "loading",
        bm = !1;
      const am = () => {
          !mm || Hm || bm || "loading" === hm || (Hm = !0, (0, Bm.e)({
            id: "smp2.first_spawn",
            value: hm
          }))
        },
        km = new Fm.i;
      let Rm = null;
      return {
        onCreate: () => {
          Um.e(231).then((() => Um(68746))).then((mm => {
            let {
              Smp2OnboardingUi: Hm
            } = mm;
            bm || (Rm = (0, Lm.R)((0, dm.createElement)(Hm, {
              store: km
            })), hm = "cards")
          })).catch((mm => {
            bm || (hm = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Pm.g)(mm) ? " (chunk load failed)" : ""), mm))
          })).finally(am)
        },
        onClose: () => {
          var mm;
          "loading" === hm && (hm = "no_cards"), am(), bm = !0, null === (mm = Rm) || void 0 === mm || mm(), km.dispose()
        },
        onReceivedMessageFromServer: (Hm, Um) => {
          Hm === xm ? (mm = !0, am()) : Hm === Am ? km.receivePath(Um) : Hm === Dm && km.receiveReward(Um)
        }
      }
    }
  },
  66291: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => dm,
      i: () => Bm,
      j: () => Dm
    });
    const dm = ["starter_path", "portal_first"],
      xm = "Iron Pickaxe",
      Am = {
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

    function Dm(mm) {
      return "logs" === mm.goal ? mm.amount : 1
    }
    const Bm = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${xm} is waiting for you`,
      icon: xm
    }, {
      title: "Welcome back!",
      text: `Here's your ${xm}`,
      icon: xm
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dm.flatMap((mm => [...Am[mm].steps.map((Hm => `${mm}:${Hm.key}`)), `${mm}:done`]))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
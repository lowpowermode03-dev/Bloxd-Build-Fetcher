export const id = 15;
export const ids = [15];
export const modules = {
  66015: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm,
      g: () => gm
    });
    var am = Qm(66022),
      Xm = Qm(23);
    const Om = "smp2OnboardingView",
      nm = 5e3;
    class gm {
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
        let [xm, Qm, Xm] = mm;
        const Om = am.d[xm];
        if (void 0 === Om) return;
        const {
          title: nm,
          steps: gm
        } = am.b[Om];
        this.LK({
          ...this.view,
          path: Qm < gm.length ? {
            title: nm,
            steps: gm,
            step: Qm,
            progress: Xm
          } : null
        })
      }
      receiveReward(mm) {
        let [xm, Qm] = mm;
        const Xm = am.h[xm];
        if (void 0 !== Xm && !this.seenRewardIds.has(Qm)) {
          var Om;
          if (this.seenRewardIds.add(Qm), this.queued.push({
              ...Xm,
              id: Qm
            }), null === this.view.reward) this.LK({
            ...this.view,
            reward: null !== (Om = this.queued.shift()) && void 0 !== Om ? Om : null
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
          this.rewardTimer = null, this.LK({
            ...this.view,
            reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
          }), this.runTimers()
        }), nm)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      LK(mm) {
        this.view = mm, Xm.k.LK(Om, mm)
      }
    }
  },
  66007: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      makeSmp2ClientGame: () => ym
    });
    var am = Qm(54);
    const Xm = "smp2FirstSpawn",
      Om = "smp2Path",
      nm = "smp2Reward";
    var gm = Qm(2278),
      Ym = Qm(1794),
      cm = Qm(5094),
      Km = Qm(66015);

    function ym() {
      let mm = !1,
        xm = !1,
        ym = "loading",
        em = !1;
      const Fm = () => {
          !mm || xm || em || "loading" === ym || (xm = !0, (0, gm.d)({
            id: "smp2.first_spawn",
            value: ym
          }))
        },
        bm = new Km.g;
      let Vm = null;
      return {
        onCreate: () => {
          Qm.e(232).then((() => Qm(68525))).then((mm => {
            let {
              Smp2OnboardingUi: xm
            } = mm;
            em || (Vm = (0, cm.P)((0, am.createElement)(xm, {
              store: bm
            })), ym = "cards")
          })).catch((mm => {
            em || (ym = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ym.g)(mm) ? " (chunk load failed)" : ""), mm))
          })).finally(Fm)
        },
        onClose: () => {
          var mm;
          "loading" === ym && (ym = "no_cards"), Fm(), em = !0, null === (mm = Vm) || void 0 === mm || mm(), bm.dispose()
        },
        onReceivedMessageFromServer: (xm, Qm) => {
          xm === Xm ? (mm = !0, Fm()) : xm === Om ? bm.receivePath(Qm) : xm === nm && bm.receiveReward(Qm)
        }
      }
    }
  },
  66022: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => am,
      h: () => gm,
      l: () => nm
    });
    const am = ["starter_path", "portal_first"],
      Xm = "Iron Pickaxe",
      Om = {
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

    function nm(mm) {
      return "logs" === mm.goal ? mm.amount : 1
    }
    const gm = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Xm} is waiting for you`,
      icon: Xm
    }, {
      title: "Welcome back!",
      text: `Here's your ${Xm}`,
      icon: Xm
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    am.flatMap((mm => [...Om[mm].steps.map((xm => `${mm}:${xm.key}`)), `${mm}:done`]))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 15;
export const ids = [15];
export const modules = {
  65634: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      f: () => KI,
      h: () => SI
    });
    var AI = eI(65637),
      XI = eI(29);
    const aI = "smp2OnboardingView",
      KI = 5e3;
    class SI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [LI, eI, XI] = II;
        const aI = AI.i[LI];
        if (void 0 === aI) return;
        const {
          title: KI,
          steps: SI
        } = AI.e[aI];
        this.zy({
          ...this.view,
          path: eI < SI.length ? {
            title: KI,
            steps: SI,
            step: eI,
            progress: XI
          } : null
        })
      }
      receiveReward(II) {
        let [LI, eI] = II;
        const XI = AI.l[LI];
        if (void 0 !== XI && !this.seenRewardIds.has(eI)) {
          var aI;
          if (this.seenRewardIds.add(eI), this.queued.push({
              ...XI,
              id: eI
            }), null === this.view.reward) this.zy({
            ...this.view,
            reward: null !== (aI = this.queued.shift()) && void 0 !== aI ? aI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.zy({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), KI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zy(II) {
        this.view = II, XI.i.zy(aI, II)
      }
    }
  },
  65626: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      makeSmp2ClientGame: () => yI
    });
    var AI = eI(73);
    const XI = "smp2FirstSpawn",
      aI = "smp2Path",
      KI = "smp2Reward";
    var SI = eI(2183),
      fI = eI(4419),
      GI = eI(4155),
      uI = eI(65634);

    function yI() {
      let II = !1,
        LI = !1,
        yI = "loading",
        TI = !1;
      const HI = () => {
          !II || LI || TI || "loading" === yI || (LI = !0, (0, SI.f)({
            id: "smp2.first_spawn",
            value: yI
          }))
        },
        vI = new uI.h;
      let cI = null;
      return {
        onCreate: () => {
          eI.e(225).then((() => eI(68102))).then((II => {
            let {
              Smp2OnboardingUi: LI
            } = II;
            TI || (cI = (0, GI.I)((0, AI.createElement)(LI, {
              store: vI
            })), yI = "cards")
          })).catch((II => {
            TI || (yI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(HI)
        },
        onClose: () => {
          var II;
          "loading" === yI && (yI = "no_cards"), HI(), TI = !0, null === (II = cI) || void 0 === II || II(), vI.dispose()
        },
        onReceivedMessageFromServer: (LI, eI) => {
          LI === XI ? (II = !0, HI()) : LI === aI ? vI.receivePath(eI) : LI === KI && vI.receiveReward(eI)
        }
      }
    }
  },
  65637: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      i: () => AI,
      l: () => SI,
      m: () => KI
    });
    const AI = ["starter_path", "portal_first"],
      XI = "Iron Pickaxe",
      aI = {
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

    function KI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const SI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${XI} is waiting for you`,
      icon: XI
    }, {
      title: "Welcome back!",
      text: `Here's your ${XI}`,
      icon: XI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    AI.flatMap((II => [...aI[II].steps.map((LI => `${II}:${LI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
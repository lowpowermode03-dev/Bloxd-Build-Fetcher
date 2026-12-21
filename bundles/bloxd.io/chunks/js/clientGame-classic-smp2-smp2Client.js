export const id = 15;
export const ids = [15];
export const modules = {
  64657: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => lE,
      j: () => UE
    });
    var uE = XE(64663),
      OE = XE(33);
    const pE = "smp2OnboardingView",
      lE = 5e3;
    class UE {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(EE) {
        let [mE, XE, OE] = EE;
        const pE = uE.e[mE];
        if (void 0 === pE) return;
        const {
          title: lE,
          steps: UE
        } = uE.c[pE];
        this.DI({
          ...this.view,
          path: XE < UE.length ? {
            title: lE,
            steps: UE,
            step: XE,
            progress: OE
          } : null
        })
      }
      receiveReward(EE) {
        let [mE, XE] = EE;
        const OE = uE.g[mE];
        if (void 0 !== OE && !this.seenRewardIds.has(XE)) {
          var pE;
          if (this.seenRewardIds.add(XE), this.queued.push({
              ...OE,
              id: XE
            }), null === this.view.reward) this.DI({
            ...this.view,
            reward: null !== (pE = this.queued.shift()) && void 0 !== pE ? pE : null
          });
          this.runTimers()
        }
      }
      setShowing(EE) {
        this.showing = EE, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var EE;
          this.rewardTimer = null, this.DI({
            ...this.view,
            reward: null !== (EE = this.queued.shift()) && void 0 !== EE ? EE : null
          }), this.runTimers()
        }), lE)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      DI(EE) {
        this.view = EE, OE.n.DI(pE, EE)
      }
    }
  },
  64648: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      makeSmp2ClientGame: () => IE
    });
    var uE = XE(86);
    const OE = "smp2FirstSpawn",
      pE = "smp2Path",
      lE = "smp2Reward";
    var UE = XE(2280),
      DE = XE(4518),
      qE = XE(4274),
      CE = XE(64657);

    function IE() {
      let EE = !1,
        mE = !1,
        IE = "loading",
        cE = !1;
      const LE = () => {
          !EE || mE || cE || "loading" === IE || (mE = !0, (0, UE.g)({
            id: "smp2.first_spawn",
            value: IE
          }))
        },
        ME = new CE.j;
      let eE = null;
      return {
        onCreate: () => {
          XE.e(212).then((() => XE(67062))).then((EE => {
            let {
              Smp2OnboardingUi: mE
            } = EE;
            cE || (eE = (0, qE.P)((0, uE.createElement)(mE, {
              store: ME
            })), IE = "cards")
          })).catch((EE => {
            cE || (IE = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, DE.d)(EE) ? " (chunk load failed)" : ""), EE))
          })).finally(LE)
        },
        onClose: () => {
          var EE;
          "loading" === IE && (IE = "no_cards"), LE(), cE = !0, null === (EE = eE) || void 0 === EE || EE(), ME.dispose()
        },
        onReceivedMessageFromServer: (mE, XE) => {
          mE === OE ? (EE = !0, LE()) : mE === pE ? ME.receivePath(XE) : mE === lE && ME.receiveReward(XE)
        }
      }
    }
  },
  64663: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      e: () => uE,
      g: () => UE,
      h: () => lE
    });
    const uE = ["starter_path", "portal_first"],
      OE = "Iron Pickaxe",
      pE = {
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

    function lE(EE) {
      return "logs" === EE.goal ? EE.amount : 1
    }
    const UE = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${OE} is waiting for you`,
      icon: OE
    }, {
      title: "Welcome back!",
      text: `Here's your ${OE}`,
      icon: OE
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    uE.flatMap((EE => [...pE[EE].steps.map((mE => `${EE}:${mE.key}`)), `${EE}:done`]))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
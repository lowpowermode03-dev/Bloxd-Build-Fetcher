export const id = 15;
export const ids = [15];
export const modules = {
  66858: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      g: () => dU,
      h: () => HU
    });
    var EU = aU(66864),
      cU = aU(31);
    const XU = "smp2OnboardingView",
      dU = 5e3;
    class HU {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(UU) {
        let [pU, aU, cU] = UU;
        const XU = EU.f[pU];
        if (void 0 === XU) return;
        const {
          title: dU,
          steps: HU
        } = EU.e[XU];
        this.Ov({
          ...this.view,
          path: aU < HU.length ? {
            title: dU,
            steps: HU,
            step: aU,
            progress: cU
          } : null
        })
      }
      receiveReward(UU) {
        let [pU, aU] = UU;
        const cU = EU.h[pU];
        if (void 0 !== cU && !this.seenRewardIds.has(aU)) {
          var XU;
          if (this.seenRewardIds.add(aU), this.queued.push({
              ...cU,
              id: aU
            }), null === this.view.reward) this.Ov({
            ...this.view,
            reward: null !== (XU = this.queued.shift()) && void 0 !== XU ? XU : null
          });
          this.runTimers()
        }
      }
      setShowing(UU) {
        this.showing = UU, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var UU;
          this.rewardTimer = null, this.Ov({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), dU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ov(UU) {
        this.view = UU, cU.n.Ov(XU, UU)
      }
    }
  },
  66852: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      makeSmp2ClientGame: () => vU
    });
    var EU = aU(76);
    const cU = "smp2FirstSpawn",
      XU = "smp2Path",
      dU = "smp2Reward";
    var HU = aU(2349),
      sU = aU(1882),
      hU = aU(5128),
      DU = aU(66858);

    function vU() {
      let UU = !1,
        pU = !1,
        vU = "loading",
        AU = !1;
      const nU = () => {
          !UU || pU || AU || "loading" === vU || (pU = !0, (0, HU.d)({
            id: "smp2.first_spawn",
            value: vU
          }))
        },
        MU = new DU.h;
      let KU = null;
      return {
        onCreate: () => {
          aU.e(233).then((() => aU(69395))).then((UU => {
            let {
              Smp2OnboardingUi: pU
            } = UU;
            AU || (KU = (0, hU.R)((0, EU.createElement)(pU, {
              store: MU
            })), vU = "cards")
          })).catch((UU => {
            AU || (vU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, sU.d)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(nU)
        },
        onClose: () => {
          var UU;
          "loading" === vU && (vU = "no_cards"), nU(), AU = !0, null === (UU = KU) || void 0 === UU || UU(), MU.dispose()
        },
        onReceivedMessageFromServer: (pU, aU) => {
          pU === cU ? (UU = !0, nU()) : pU === XU ? MU.receivePath(aU) : pU === dU && MU.receiveReward(aU)
        }
      }
    }
  },
  66864: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => EU,
      h: () => HU,
      k: () => dU
    });
    const EU = ["starter_path", "portal_first"],
      cU = "Iron Pickaxe",
      XU = {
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

    function dU(UU) {
      return "logs" === UU.goal ? UU.amount : 1
    }
    const HU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${cU} is waiting for you`,
      icon: cU
    }, {
      title: "Welcome back!",
      text: `Here's your ${cU}`,
      icon: cU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    EU.flatMap((UU => [...XU[UU].steps.map((pU => `${UU}:${pU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
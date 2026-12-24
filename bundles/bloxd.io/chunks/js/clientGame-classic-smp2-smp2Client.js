export const id = 15;
export const ids = [15];
export const modules = {
  65531: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi,
      i: () => li
    });
    var ei = Ui(65537),
      Ri = Ui(31);
    const Wi = "smp2OnboardingView",
      mi = 5e3;
    class li {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ii) {
        let [ui, Ui, Ri] = ii;
        const Wi = ei.d[ui];
        if (void 0 === Wi) return;
        const {
          title: mi,
          steps: li
        } = ei.b[Wi];
        this.dS({
          ...this.view,
          path: Ui < li.length ? {
            title: mi,
            steps: li,
            step: Ui,
            progress: Ri
          } : null
        })
      }
      receiveReward(ii) {
        let [ui, Ui] = ii;
        const Ri = ei.g[ui];
        if (void 0 !== Ri && !this.seenRewardIds.has(Ui)) {
          var Wi;
          if (this.seenRewardIds.add(Ui), this.queued.push({
              ...Ri,
              id: Ui
            }), null === this.view.reward) this.dS({
            ...this.view,
            reward: null !== (Wi = this.queued.shift()) && void 0 !== Wi ? Wi : null
          });
          this.runTimers()
        }
      }
      setShowing(ii) {
        this.showing = ii, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ii;
          this.rewardTimer = null, this.dS({
            ...this.view,
            reward: null !== (ii = this.queued.shift()) && void 0 !== ii ? ii : null
          }), this.runTimers()
        }), mi)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      dS(ii) {
        this.view = ii, Ri.h.dS(Wi, ii)
      }
    }
  },
  65522: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      makeSmp2ClientGame: () => Si
    });
    var ei = Ui(80);
    const Ri = "smp2FirstSpawn",
      Wi = "smp2Path",
      mi = "smp2Reward";
    var li = Ui(2277),
      Gi = Ui(4815),
      Ii = Ui(4573),
      vi = Ui(65531);

    function Si() {
      let ii = !1,
        ui = !1,
        Si = "loading",
        Pi = !1;
      const Di = () => {
          !ii || ui || Pi || "loading" === Si || (ui = !0, (0, li.g)({
            id: "smp2.first_spawn",
            value: Si
          }))
        },
        Zi = new vi.i;
      let Xi = null;
      return {
        onCreate: () => {
          Ui.e(228).then((() => Ui(68054))).then((ii => {
            let {
              Smp2OnboardingUi: ui
            } = ii;
            Pi || (Xi = (0, Ii.J)((0, ei.createElement)(ui, {
              store: Zi
            })), Si = "cards")
          })).catch((ii => {
            Pi || (Si = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gi.g)(ii) ? " (chunk load failed)" : ""), ii))
          })).finally(Di)
        },
        onClose: () => {
          var ii;
          "loading" === Si && (Si = "no_cards"), Di(), Pi = !0, null === (ii = Xi) || void 0 === ii || ii(), Zi.dispose()
        },
        onReceivedMessageFromServer: (ui, Ui) => {
          ui === Ri ? (ii = !0, Di()) : ui === Wi ? Zi.receivePath(Ui) : ui === mi && Zi.receiveReward(Ui)
        }
      }
    }
  },
  65537: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => ei,
      g: () => li,
      j: () => mi
    });
    const ei = ["starter_path", "portal_first"],
      Ri = "Iron Pickaxe",
      Wi = {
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

    function mi(ii) {
      return "logs" === ii.goal ? ii.amount : 1
    }
    const li = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Ri} is waiting for you`,
      icon: Ri
    }, {
      title: "Welcome back!",
      text: `Here's your ${Ri}`,
      icon: Ri
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    ei.flatMap((ii => [...Wi[ii].steps.map((ui => `${ii}:${ui.key}`)), `${ii}:done`]))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
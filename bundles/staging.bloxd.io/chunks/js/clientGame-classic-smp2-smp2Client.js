export const id = 15;
export const ids = [15];
export const modules = {
  65522: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      h: () => ZF,
      l: () => pF
    });
    var EF = yF(65527),
      VF = yF(22);
    const UF = "smp2OnboardingView",
      ZF = 5e3;
    class pF {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(FF) {
        let [LF, yF, VF] = FF;
        const UF = EF.d[LF];
        if (void 0 === UF) return;
        const {
          title: ZF,
          steps: pF
        } = EF.c[UF];
        this.Hr({
          ...this.view,
          path: yF < pF.length ? {
            title: ZF,
            steps: pF,
            step: yF,
            progress: VF
          } : null
        })
      }
      receiveReward(FF) {
        let [LF, yF] = FF;
        const VF = EF.g[LF];
        if (void 0 !== VF && !this.seenRewardIds.has(yF)) {
          var UF;
          if (this.seenRewardIds.add(yF), this.queued.push({
              ...VF,
              id: yF
            }), null === this.view.reward) this.Hr({
            ...this.view,
            reward: null !== (UF = this.queued.shift()) && void 0 !== UF ? UF : null
          });
          this.runTimers()
        }
      }
      setShowing(FF) {
        this.showing = FF, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var FF;
          this.rewardTimer = null, this.Hr({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), ZF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Hr(FF) {
        this.view = FF, VF.j.Hr(UF, FF)
      }
    }
  },
  65514: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      makeSmp2ClientGame: () => rF
    });
    var EF = yF(70);
    const VF = "smp2FirstSpawn",
      UF = "smp2Path",
      ZF = "smp2Reward";
    var pF = yF(2266),
      uF = yF(4504),
      HF = yF(4263),
      NF = yF(65522);

    function rF() {
      let FF = !1,
        LF = !1,
        rF = "loading",
        AF = !1;
      const CF = () => {
          !FF || LF || AF || "loading" === rF || (LF = !0, (0, pF.d)({
            id: "smp2.first_spawn",
            value: rF
          }))
        },
        JF = new NF.l;
      let GF = null;
      return {
        onCreate: () => {
          yF.e(225).then((() => yF(68013))).then((FF => {
            let {
              Smp2OnboardingUi: LF
            } = FF;
            AF || (GF = (0, HF.N)((0, EF.createElement)(LF, {
              store: JF
            })), rF = "cards")
          })).catch((FF => {
            AF || (rF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uF.c)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(CF)
        },
        onClose: () => {
          var FF;
          "loading" === rF && (rF = "no_cards"), CF(), AF = !0, null === (FF = GF) || void 0 === FF || FF(), JF.dispose()
        },
        onReceivedMessageFromServer: (LF, yF) => {
          LF === VF ? (FF = !0, CF()) : LF === UF ? JF.receivePath(yF) : LF === ZF && JF.receiveReward(yF)
        }
      }
    }
  },
  65527: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      d: () => EF,
      g: () => pF,
      j: () => ZF
    });
    const EF = ["starter_path", "portal_first"],
      VF = "Iron Pickaxe",
      UF = {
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

    function ZF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const pF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${VF} is waiting for you`,
      icon: VF
    }, {
      title: "Welcome back!",
      text: `Here's your ${VF}`,
      icon: VF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    EF.flatMap((FF => [...UF[FF].steps.map((LF => `${FF}:${LF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
export const id = 15;
export const ids = [15];
export const modules = {
  66196: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => gC,
      i: () => yC
    });
    var IC = zC(66201),
      wC = zC(37);
    const cC = "smp2OnboardingView",
      gC = 5e3;
    class yC {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(CC) {
        let [FC, zC, wC] = CC;
        const cC = IC.g[FC];
        if (void 0 === cC) return;
        const {
          title: gC,
          steps: yC
        } = IC.e[cC];
        this.sp({
          ...this.view,
          path: zC < yC.length ? {
            title: gC,
            steps: yC,
            step: zC,
            progress: wC
          } : null
        })
      }
      receiveReward(CC) {
        let [FC, zC] = CC;
        const wC = IC.k[FC];
        if (void 0 !== wC && !this.seenRewardIds.has(zC)) {
          var cC;
          if (this.seenRewardIds.add(zC), this.queued.push({
              ...wC,
              id: zC
            }), null === this.view.reward) this.sp({
            ...this.view,
            reward: null !== (cC = this.queued.shift()) && void 0 !== cC ? cC : null
          });
          this.runTimers()
        }
      }
      setShowing(CC) {
        this.showing = CC, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var CC;
          this.rewardTimer = null, this.sp({
            ...this.view,
            reward: null !== (CC = this.queued.shift()) && void 0 !== CC ? CC : null
          }), this.runTimers()
        }), gC)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      sp(CC) {
        this.view = CC, wC.k.sp(cC, CC)
      }
    }
  },
  66188: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      makeSmp2ClientGame: () => pC
    });
    var IC = zC(81);
    const wC = "smp2FirstSpawn",
      cC = "smp2Path",
      gC = "smp2Reward";
    var yC = zC(2318),
      kC = zC(1858),
      GC = zC(5129),
      vC = zC(66196);

    function pC() {
      let CC = !1,
        FC = !1,
        pC = "loading",
        nC = !1;
      const MC = () => {
          !CC || FC || nC || "loading" === pC || (FC = !0, (0, yC.f)({
            id: "smp2.first_spawn",
            value: pC
          }))
        },
        NC = new vC.i;
      let iC = null;
      return {
        onCreate: () => {
          zC.e(233).then((() => zC(68664))).then((CC => {
            let {
              Smp2OnboardingUi: FC
            } = CC;
            nC || (iC = (0, GC.R)((0, IC.createElement)(FC, {
              store: NC
            })), pC = "cards")
          })).catch((CC => {
            nC || (pC = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kC.f)(CC) ? " (chunk load failed)" : ""), CC))
          })).finally(MC)
        },
        onClose: () => {
          var CC;
          "loading" === pC && (pC = "no_cards"), MC(), nC = !0, null === (CC = iC) || void 0 === CC || CC(), NC.dispose()
        },
        onReceivedMessageFromServer: (FC, zC) => {
          FC === wC ? (CC = !0, MC()) : FC === cC ? NC.receivePath(zC) : FC === gC && NC.receiveReward(zC)
        }
      }
    }
  },
  66201: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => IC,
      k: () => yC,
      n: () => gC
    });
    const IC = ["starter_path", "portal_first"],
      wC = "Iron Pickaxe",
      cC = {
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

    function gC(CC) {
      return "logs" === CC.goal ? CC.amount : 1
    }
    const yC = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${wC} is waiting for you`,
      icon: wC
    }, {
      title: "Welcome back!",
      text: `Here's your ${wC}`,
      icon: wC
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    IC.flatMap((CC => [...cC[CC].steps.map((FC => `${CC}:${FC.key}`)), `${CC}:done`]))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
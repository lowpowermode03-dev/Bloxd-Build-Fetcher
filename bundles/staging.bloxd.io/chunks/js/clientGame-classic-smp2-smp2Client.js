export const id = 15;
export const ids = [15];
export const modules = {
  66452: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => TD,
      h: () => vD
    });
    var cD = aD(66456),
      mD = aD(28);
    const kD = "smp2OnboardingView",
      TD = 5e3;
    class vD {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(DD) {
        let [ED, aD, mD] = DD;
        const kD = cD.d[ED];
        if (void 0 === kD) return;
        const {
          title: TD,
          steps: vD
        } = cD.c[kD];
        this.Ou({
          ...this.view,
          path: aD < vD.length ? {
            title: TD,
            steps: vD,
            step: aD,
            progress: mD
          } : null
        })
      }
      receiveReward(DD) {
        let [ED, aD] = DD;
        const mD = cD.f[ED];
        if (void 0 !== mD && !this.seenRewardIds.has(aD)) {
          var kD;
          if (this.seenRewardIds.add(aD), this.queued.push({
              ...mD,
              id: aD
            }), null === this.view.reward) this.Ou({
            ...this.view,
            reward: null !== (kD = this.queued.shift()) && void 0 !== kD ? kD : null
          });
          this.runTimers()
        }
      }
      setShowing(DD) {
        this.showing = DD, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var DD;
          this.rewardTimer = null, this.Ou({
            ...this.view,
            reward: null !== (DD = this.queued.shift()) && void 0 !== DD ? DD : null
          }), this.runTimers()
        }), TD)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ou(DD) {
        this.view = DD, mD.l.Ou(kD, DD)
      }
    }
  },
  66449: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      makeSmp2ClientGame: () => uD
    });
    var cD = aD(70);
    const mD = "smp2FirstSpawn",
      kD = "smp2Path",
      TD = "smp2Reward";
    var vD = aD(2338),
      nD = aD(1854),
      sD = aD(4997),
      ID = aD(66452);

    function uD() {
      let DD = !1,
        ED = !1,
        uD = "loading",
        yD = !1;
      const SD = () => {
          !DD || ED || yD || "loading" === uD || (ED = !0, (0, vD.f)({
            id: "smp2.first_spawn",
            value: uD
          }))
        },
        CD = new ID.h;
      let FD = null;
      return {
        onCreate: () => {
          aD.e(232).then((() => aD(68930))).then((DD => {
            let {
              Smp2OnboardingUi: ED
            } = DD;
            yD || (FD = (0, sD.S)((0, cD.createElement)(ED, {
              store: CD
            })), uD = "cards")
          })).catch((DD => {
            yD || (uD = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, nD.f)(DD) ? " (chunk load failed)" : ""), DD))
          })).finally(SD)
        },
        onClose: () => {
          var DD;
          "loading" === uD && (uD = "no_cards"), SD(), yD = !0, null === (DD = FD) || void 0 === DD || DD(), CD.dispose()
        },
        onReceivedMessageFromServer: (ED, aD) => {
          ED === mD ? (DD = !0, SD()) : ED === kD ? CD.receivePath(aD) : ED === TD && CD.receiveReward(aD)
        }
      }
    }
  },
  66456: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      d: () => cD,
      f: () => vD,
      i: () => TD
    });
    const cD = ["starter_path", "portal_first"],
      mD = "Iron Pickaxe",
      kD = {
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

    function TD(DD) {
      return "logs" === DD.goal ? DD.amount : 1
    }
    const vD = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${mD} is waiting for you`,
      icon: mD
    }, {
      title: "Welcome back!",
      text: `Here's your ${mD}`,
      icon: mD
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    cD.flatMap((DD => [...kD[DD].steps.map((ED => `${DD}:${ED.key}`)), `${DD}:done`]))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
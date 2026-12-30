export const id = 15;
export const ids = [15];
export const modules = {
  66252: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      d: () => XK,
      g: () => VK
    });
    var pK = iK(66259),
      aK = iK(29);
    const AK = "smp2OnboardingView",
      XK = 5e3;
    class VK {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(KK) {
        let [wK, iK, aK] = KK;
        const AK = pK.c[wK];
        if (void 0 === AK) return;
        const {
          title: XK,
          steps: VK
        } = pK.b[AK];
        this.OU({
          ...this.view,
          path: iK < VK.length ? {
            title: XK,
            steps: VK,
            step: iK,
            progress: aK
          } : null
        })
      }
      receiveReward(KK) {
        let [wK, iK] = KK;
        const aK = pK.d[wK];
        if (void 0 !== aK && !this.seenRewardIds.has(iK)) {
          var AK;
          if (this.seenRewardIds.add(iK), this.queued.push({
              ...aK,
              id: iK
            }), null === this.view.reward) this.OU({
            ...this.view,
            reward: null !== (AK = this.queued.shift()) && void 0 !== AK ? AK : null
          });
          this.runTimers()
        }
      }
      setShowing(KK) {
        this.showing = KK, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var KK;
          this.rewardTimer = null, this.OU({
            ...this.view,
            reward: null !== (KK = this.queued.shift()) && void 0 !== KK ? KK : null
          }), this.runTimers()
        }), XK)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      OU(KK) {
        this.view = KK, aK.m.OU(AK, KK)
      }
    }
  },
  66249: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      makeSmp2ClientGame: () => UK
    });
    var pK = iK(59);
    const aK = "smp2FirstSpawn",
      AK = "smp2Path",
      XK = "smp2Reward";
    var VK = iK(2305),
      rK = iK(1838),
      QK = iK(5036),
      WK = iK(66252);

    function UK() {
      let KK = !1,
        wK = !1,
        UK = "loading",
        vK = !1;
      const sK = () => {
          !KK || wK || vK || "loading" === UK || (wK = !0, (0, VK.d)({
            id: "smp2.first_spawn",
            value: UK
          }))
        },
        jK = new WK.g;
      let tK = null;
      return {
        onCreate: () => {
          iK.e(231).then((() => iK(68698))).then((KK => {
            let {
              Smp2OnboardingUi: wK
            } = KK;
            vK || (tK = (0, QK.R)((0, pK.createElement)(wK, {
              store: jK
            })), UK = "cards")
          })).catch((KK => {
            vK || (UK = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rK.f)(KK) ? " (chunk load failed)" : ""), KK))
          })).finally(sK)
        },
        onClose: () => {
          var KK;
          "loading" === UK && (UK = "no_cards"), sK(), vK = !0, null === (KK = tK) || void 0 === KK || KK(), jK.dispose()
        },
        onReceivedMessageFromServer: (wK, iK) => {
          wK === aK ? (KK = !0, sK()) : wK === AK ? jK.receivePath(iK) : wK === XK && jK.receiveReward(iK)
        }
      }
    }
  },
  66259: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => pK,
      d: () => VK,
      f: () => XK
    });
    const pK = ["starter_path", "portal_first"],
      aK = "Iron Pickaxe",
      AK = {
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

    function XK(KK) {
      return "logs" === KK.goal ? KK.amount : 1
    }
    const VK = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aK} is waiting for you`,
      icon: aK
    }, {
      title: "Welcome back!",
      text: `Here's your ${aK}`,
      icon: aK
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pK.flatMap((KK => [...AK[KK].steps.map((wK => `${KK}:${wK.key}`)), `${KK}:done`]))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
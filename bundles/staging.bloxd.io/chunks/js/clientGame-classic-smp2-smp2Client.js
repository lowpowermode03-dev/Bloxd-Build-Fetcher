export const id = 15;
export const ids = [15];
export const modules = {
  65417: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV,
      i: () => KV
    });
    var kV = FV(65426),
      iV = FV(27);
    const lV = "smp2OnboardingView",
      fV = 5e3;
    class KV {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(VV) {
        let [GV, FV, iV] = VV;
        const lV = kV.f[GV];
        if (void 0 === lV) return;
        const {
          title: fV,
          steps: KV
        } = kV.d[lV];
        this.wX({
          ...this.view,
          path: FV < KV.length ? {
            title: fV,
            steps: KV,
            step: FV,
            progress: iV
          } : null
        })
      }
      receiveReward(VV) {
        let [GV, FV] = VV;
        const iV = kV.i[GV];
        if (void 0 !== iV && !this.seenRewardIds.has(FV)) {
          var lV;
          if (this.seenRewardIds.add(FV), this.queued.push({
              ...iV,
              id: FV
            }), null === this.view.reward) this.wX({
            ...this.view,
            reward: null !== (lV = this.queued.shift()) && void 0 !== lV ? lV : null
          });
          this.runTimers()
        }
      }
      setShowing(VV) {
        this.showing = VV, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var VV;
          this.rewardTimer = null, this.wX({
            ...this.view,
            reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
          }), this.runTimers()
        }), fV)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      wX(VV) {
        this.view = VV, iV.i.wX(lV, VV)
      }
    }
  },
  65414: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      makeSmp2ClientGame: () => XV
    });
    var kV = FV(76);
    const iV = "smp2FirstSpawn",
      lV = "smp2Path",
      fV = "smp2Reward";
    var KV = FV(2316),
      yV = FV(4589),
      IV = FV(4327),
      dV = FV(65417);

    function XV() {
      let VV = !1,
        GV = !1,
        XV = "loading",
        MV = !1;
      const LV = () => {
          !VV || GV || MV || "loading" === XV || (GV = !0, (0, KV.f)({
            id: "smp2.first_spawn",
            value: XV
          }))
        },
        jV = new dV.i;
      let RV = null;
      return {
        onCreate: () => {
          FV.e(226).then((() => FV(67914))).then((VV => {
            let {
              Smp2OnboardingUi: GV
            } = VV;
            MV || (RV = (0, IV.Q)((0, kV.createElement)(GV, {
              store: jV
            })), XV = "cards")
          })).catch((VV => {
            MV || (XV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, yV.g)(VV) ? " (chunk load failed)" : ""), VV))
          })).finally(LV)
        },
        onClose: () => {
          var VV;
          "loading" === XV && (XV = "no_cards"), LV(), MV = !0, null === (VV = RV) || void 0 === VV || VV(), jV.dispose()
        },
        onReceivedMessageFromServer: (GV, FV) => {
          GV === iV ? (VV = !0, LV()) : GV === lV ? jV.receivePath(FV) : GV === fV && jV.receiveReward(FV)
        }
      }
    }
  },
  65426: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => kV,
      i: () => KV,
      l: () => fV
    });
    const kV = ["starter_path", "portal_first"],
      iV = "Iron Pickaxe",
      lV = {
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

    function fV(VV) {
      return "logs" === VV.goal ? VV.amount : 1
    }
    const KV = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${iV} is waiting for you`,
      icon: iV
    }, {
      title: "Welcome back!",
      text: `Here's your ${iV}`,
      icon: iV
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kV.flatMap((VV => [...lV[VV].steps.map((GV => `${VV}:${GV.key}`)), `${VV}:done`]))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
export const id = 15;
export const ids = [15];
export const modules = {
  66238: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      h: () => Oh,
      l: () => vh
    });
    var xh = Bh(66247),
      Vh = Bh(23);
    const kh = "smp2OnboardingView",
      Oh = 5e3;
    class vh {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(hh) {
        let [bh, Bh, Vh] = hh;
        const kh = xh.f[bh];
        if (void 0 === kh) return;
        const {
          title: Oh,
          steps: vh
        } = xh.d[kh];
        this.OW({
          ...this.view,
          path: Bh < vh.length ? {
            title: Oh,
            steps: vh,
            step: Bh,
            progress: Vh
          } : null
        })
      }
      receiveReward(hh) {
        let [bh, Bh] = hh;
        const Vh = xh.h[bh];
        if (void 0 !== Vh && !this.seenRewardIds.has(Bh)) {
          var kh;
          if (this.seenRewardIds.add(Bh), this.queued.push({
              ...Vh,
              id: Bh
            }), null === this.view.reward) this.OW({
            ...this.view,
            reward: null !== (kh = this.queued.shift()) && void 0 !== kh ? kh : null
          });
          this.runTimers()
        }
      }
      setShowing(hh) {
        this.showing = hh, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var hh;
          this.rewardTimer = null, this.OW({
            ...this.view,
            reward: null !== (hh = this.queued.shift()) && void 0 !== hh ? hh : null
          }), this.runTimers()
        }), Oh)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      OW(hh) {
        this.view = hh, Vh.i.OW(kh, hh)
      }
    }
  },
  66236: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      makeSmp2ClientGame: () => oh
    });
    var xh = Bh(52);
    const Vh = "smp2FirstSpawn",
      kh = "smp2Path",
      Oh = "smp2Reward";
    var vh = Bh(2218),
      Zh = Bh(1787),
      Rh = Bh(4905),
      nh = Bh(66238);

    function oh() {
      let hh = !1,
        bh = !1,
        oh = "loading",
        Wh = !1;
      const Th = () => {
          !hh || bh || Wh || "loading" === oh || (bh = !0, (0, vh.h)({
            id: "smp2.first_spawn",
            value: oh
          }))
        },
        Hh = new nh.l;
      let th = null;
      return {
        onCreate: () => {
          Bh.e(231).then((() => Bh(68760))).then((hh => {
            let {
              Smp2OnboardingUi: bh
            } = hh;
            Wh || (th = (0, Rh.U)((0, xh.createElement)(bh, {
              store: Hh
            })), oh = "cards")
          })).catch((hh => {
            Wh || (oh = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Zh.d)(hh) ? " (chunk load failed)" : ""), hh))
          })).finally(Th)
        },
        onClose: () => {
          var hh;
          "loading" === oh && (oh = "no_cards"), Th(), Wh = !0, null === (hh = th) || void 0 === hh || hh(), Hh.dispose()
        },
        onReceivedMessageFromServer: (bh, Bh) => {
          bh === Vh ? (hh = !0, Th()) : bh === kh ? Hh.receivePath(Bh) : bh === Oh && Hh.receiveReward(Bh)
        }
      }
    }
  },
  66247: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      f: () => xh,
      h: () => vh,
      k: () => Oh
    });
    const xh = ["starter_path", "portal_first"],
      Vh = "Iron Pickaxe",
      kh = {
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

    function Oh(hh) {
      return "logs" === hh.goal ? hh.amount : 1
    }
    const vh = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Vh} is waiting for you`,
      icon: Vh
    }, {
      title: "Welcome back!",
      text: `Here's your ${Vh}`,
      icon: Vh
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    xh.flatMap((hh => [...kh[hh].steps.map((bh => `${hh}:${bh.key}`)), `${hh}:done`]))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
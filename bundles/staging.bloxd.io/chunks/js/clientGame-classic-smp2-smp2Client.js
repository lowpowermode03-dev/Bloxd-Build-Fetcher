export const id = 15;
export const ids = [15];
export const modules = {
  65845: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => vw,
      j: () => Ow
    });
    var sw = xw(65849),
      Kw = xw(17);
    const ow = "smp2OnboardingView",
      vw = 5e3;
    class Ow {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ww) {
        let [dw, xw, Kw] = ww;
        const ow = sw.d[dw];
        if (void 0 === ow) return;
        const {
          title: vw,
          steps: Ow
        } = sw.b[ow];
        this.Mb({
          ...this.view,
          path: xw < Ow.length ? {
            title: vw,
            steps: Ow,
            step: xw,
            progress: Kw
          } : null
        })
      }
      receiveReward(ww) {
        let [dw, xw] = ww;
        const Kw = sw.h[dw];
        if (void 0 !== Kw && !this.seenRewardIds.has(xw)) {
          var ow;
          if (this.seenRewardIds.add(xw), this.queued.push({
              ...Kw,
              id: xw
            }), null === this.view.reward) this.Mb({
            ...this.view,
            reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
          });
          this.runTimers()
        }
      }
      setShowing(ww) {
        this.showing = ww, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ww;
          this.rewardTimer = null, this.Mb({
            ...this.view,
            reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
          }), this.runTimers()
        }), vw)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Mb(ww) {
        this.view = ww, Kw.m.Mb(ow, ww)
      }
    }
  },
  65840: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      makeSmp2ClientGame: () => Hw
    });
    var sw = xw(66);
    const Kw = "smp2FirstSpawn",
      ow = "smp2Path",
      vw = "smp2Reward";
    var Ow = xw(2424),
      Ww = xw(1878),
      Sw = xw(5027),
      Cw = xw(65845);

    function Hw() {
      let ww = !1,
        dw = !1,
        Hw = "loading",
        bw = !1;
      const mw = () => {
          !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
            id: "smp2.first_spawn",
            value: Hw
          }))
        },
        Dw = new Cw.j;
      let Yw = null;
      return {
        onCreate: () => {
          xw.e(231).then((() => xw(68352))).then((ww => {
            let {
              Smp2OnboardingUi: dw
            } = ww;
            bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
              store: Dw
            })), Hw = "cards")
          })).catch((ww => {
            bw || (Hw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ww.f)(ww) ? " (chunk load failed)" : ""), ww))
          })).finally(mw)
        },
        onClose: () => {
          var ww;
          "loading" === Hw && (Hw = "no_cards"), mw(), bw = !0, null === (ww = Yw) || void 0 === ww || ww(), Dw.dispose()
        },
        onReceivedMessageFromServer: (dw, xw) => {
          dw === Kw ? (ww = !0, mw()) : dw === ow ? Dw.receivePath(xw) : dw === vw && Dw.receiveReward(xw)
        }
      }
    }
  },
  65849: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => sw,
      h: () => Ow,
      j: () => vw
    });
    const sw = ["starter_path", "portal_first"],
      Kw = "Iron Pickaxe",
      ow = {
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

    function vw(ww) {
      return "logs" === ww.goal ? ww.amount : 1
    }
    const Ow = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Kw} is waiting for you`,
      icon: Kw
    }, {
      title: "Welcome back!",
      text: `Here's your ${Kw}`,
      icon: Kw
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    sw.flatMap((ww => [...ow[ww].steps.map((dw => `${ww}:${dw.key}`)), `${ww}:done`]))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
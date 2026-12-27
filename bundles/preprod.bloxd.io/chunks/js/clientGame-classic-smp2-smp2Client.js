export const id = 15;
export const ids = [15];
export const modules = {
  66250: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      d: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(66254),
      sZ = QZ(23);
    const GZ = "smp2OnboardingView",
      pZ = 5e3;
    class yZ {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ZZ) {
        let [fZ, QZ, sZ] = ZZ;
        const GZ = aZ.f[fZ];
        if (void 0 === GZ) return;
        const {
          title: pZ,
          steps: yZ
        } = aZ.d[GZ];
        this.jI({
          ...this.view,
          path: QZ < yZ.length ? {
            title: pZ,
            steps: yZ,
            step: QZ,
            progress: sZ
          } : null
        })
      }
      receiveReward(ZZ) {
        let [fZ, QZ] = ZZ;
        const sZ = aZ.g[fZ];
        if (void 0 !== sZ && !this.seenRewardIds.has(QZ)) {
          var GZ;
          if (this.seenRewardIds.add(QZ), this.queued.push({
              ...sZ,
              id: QZ
            }), null === this.view.reward) this.jI({
            ...this.view,
            reward: null !== (GZ = this.queued.shift()) && void 0 !== GZ ? GZ : null
          });
          this.runTimers()
        }
      }
      setShowing(ZZ) {
        this.showing = ZZ, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ZZ;
          this.rewardTimer = null, this.jI({
            ...this.view,
            reward: null !== (ZZ = this.queued.shift()) && void 0 !== ZZ ? ZZ : null
          }), this.runTimers()
        }), pZ)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      jI(ZZ) {
        this.view = ZZ, sZ.l.jI(GZ, ZZ)
      }
    }
  },
  66244: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      makeSmp2ClientGame: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "smp2FirstSpawn",
      GZ = "smp2Path",
      pZ = "smp2Reward";
    var yZ = QZ(2232),
      rZ = QZ(1770),
      NZ = QZ(4607),
      gZ = QZ(66250);

    function IZ() {
      let ZZ = !1,
        fZ = !1,
        IZ = "loading",
        CZ = !1;
      const KZ = () => {
          !ZZ || fZ || CZ || "loading" === IZ || (fZ = !0, (0, yZ.g)({
            id: "smp2.first_spawn",
            value: IZ
          }))
        },
        vZ = new gZ.g;
      let uZ = null;
      return {
        onCreate: () => {
          QZ.e(229).then((() => QZ(68808))).then((ZZ => {
            let {
              Smp2OnboardingUi: fZ
            } = ZZ;
            CZ || (uZ = (0, NZ.J)((0, aZ.createElement)(fZ, {
              store: vZ
            })), IZ = "cards")
          })).catch((ZZ => {
            CZ || (IZ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rZ.i)(ZZ) ? " (chunk load failed)" : ""), ZZ))
          })).finally(KZ)
        },
        onClose: () => {
          var ZZ;
          "loading" === IZ && (IZ = "no_cards"), KZ(), CZ = !0, null === (ZZ = uZ) || void 0 === ZZ || ZZ(), vZ.dispose()
        },
        onReceivedMessageFromServer: (fZ, QZ) => {
          fZ === sZ ? (ZZ = !0, KZ()) : fZ === GZ ? vZ.receivePath(QZ) : fZ === pZ && vZ.receiveReward(QZ)
        }
      }
    }
  },
  66254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      f: () => aZ,
      g: () => yZ,
      i: () => pZ
    });
    const aZ = ["starter_path", "portal_first"],
      sZ = "Iron Pickaxe",
      GZ = {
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

    function pZ(ZZ) {
      return "logs" === ZZ.goal ? ZZ.amount : 1
    }
    const yZ = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sZ} is waiting for you`,
      icon: sZ
    }, {
      title: "Welcome back!",
      text: `Here's your ${sZ}`,
      icon: sZ
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    aZ.flatMap((ZZ => [...GZ[ZZ].steps.map((fZ => `${ZZ}:${fZ.key}`)), `${ZZ}:done`]))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
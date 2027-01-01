export const id = 24;
export const ids = [24];
export const modules = {
  66474: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => wF
    });
    const IC = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var wC = zC(81),
      cC = zC(65987),
      gC = zC(169);
    const yC = ["Basic", "Rare", "Super"];

    function kC(CC, FC) {
      return `${"Basic"===FC?"":`${FC} `}${"Simple"===CC?"":`${CC} `}Lucky Block`
    }
    const GC = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((CC => yC.map((FC => [kC(CC, FC), {
      category: CC,
      rarity: FC
    }])))));
    GC.keys();

    function vC(CC) {
      return GC.get(CC)
    }
    const pC = "Obsidian",
      nC = ["Cobweb"],
      MC = [...["Red", "Blue", "Green", "Yellow"].map((CC => `${(0,gC.J)(CC)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", pC, ...nC];

    function NC(CC) {
      return MC.includes(CC)
    }
    var iC = zC(467);

    function tC(CC, FC) {
      const zC = vC(CC);
      if (zC) {
        const CC = vC(FC);
        if (!CC) return;
        const IC = yC.length - 1 - yC.indexOf(CC.rarity);
        return (CC.category === zC.category ? 0 : 1) * yC.length + IC
      }
      if (!NC(CC)) return;
      if (FC === CC) return 0;
      const IC = CC => NC(CC) && !nC.includes(CC) && CC !== pC;
      return IC(CC) && IC(FC) ? 1 : void 0
    }
    const JC = [...Array.from({
      length: iC.n - iC.m
    }, ((CC, FC) => iC.m + FC)), ...Array.from({
      length: iC.m
    }, ((CC, FC) => FC))];

    function fC(CC, FC, zC, IC) {
      let wC, cC = 1 / 0;
      for (const gC of JC) {
        if (gC === FC) continue;
        const yC = IC(gC);
        if (!yC || gC < iC.m && FC !== zC) continue;
        const kC = tC(CC, yC.name);
        void 0 !== kC && kC < cC && (wC = gC, cC = kC)
      }
      return wC
    }
    class UC {
      constructor(CC) {
        this.inventory = CC, this.pending = new Map
      }
      onPlace(CC) {
        var FC;
        const zC = this.inventory.selectedSlot(),
          IC = this.inventory.itemAt(zC);
        (null === IC || void 0 === IC ? void 0 : IC.name) === CC && (null !== (FC = IC.amount) && void 0 !== FC ? FC : 1) <= 1 && SC(CC) && this.pending.set(zC, CC)
      }
      onDrop(CC, FC) {
        FC < iC.m && null === this.inventory.itemAt(FC) && SC(CC) && this.refill(FC, CC)
      }
      tn() {
        const CC = [...this.pending];
        this.pending.clear();
        for (const [FC, zC] of CC) null === this.inventory.itemAt(FC) && this.refill(FC, zC)
      }
      refill(CC, FC) {
        const zC = fC(FC, CC, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== zC && this.inventory.swap(CC, zC)
      }
    }

    function SC(CC) {
      return !!vC(CC) || NC(CC)
    }
    var PC = zC(65991),
      WC = zC(98),
      VC = zC(1420),
      aC = zC.n(VC);
    const HC = "Lucky Clover",
      RC = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function OC(CC) {
      return RC[CC][0]
    }

    function bC(CC) {
      return yC.filter((FC => CC >= OC(FC)))
    }
    var xC = zC(481),
      ZC = zC(5096),
      EC = zC(1426),
      QC = zC(1435),
      DC = zC(6279),
      uC = zC(2925),
      qC = zC(43102),
      dC = zC(1918);

    function hC(CC) {
      var FC;
      const zC = null !== (FC = yC.find((FC => CC < OC(FC)))) && void 0 !== FC ? FC : "Super";
      return {
        rarity: zC,
        progress: gC.e.clamp(CC / OC(zC), 0, 1)
      }
    }
    var TC = zC(3872),
      BC = zC(1985),
      XC = zC(1449);
    const mC = {
      Basic: gC.x.whiteUiText,
      Rare: gC.x.goldUiText,
      Super: gC.x.cyanUiText
    };
    let LC = 1;

    function lC() {
      const CC = (0, ZC.l)("currencyAmounts"),
        FC = null === CC || void 0 === CC ? void 0 : CC.Clovers;
      return !FC || FC.hidden ? null : (0, XC.jsx)(qC.e, {
        children: (0, XC.jsx)(eC, {
          amount: FC.amount
        })
      })
    }

    function eC(CC) {
      var FC, zC, IC;
      let {
        amount: cC
      } = CC;
      const yC = (0, EC.l)(),
        kC = (0, DC.d)(),
        [GC, vC] = (0, wC.useState)(cC),
        [pC, nC] = (0, wC.useState)(null),
        [MC, NC] = (0, wC.useState)(0),
        [iC, tC] = (0, wC.useState)([]),
        JC = (0, wC.useRef)(cC),
        fC = (0, wC.useRef)(!1),
        UC = (0, wC.useRef)(null),
        SC = (0, QC.k)(yC, xC.v.SHOP);
      (0, wC.useEffect)((() => {
        const CC = JC.current;
        if (JC.current = cC, cC <= CC || SC) return void vC(cC);
        const FC = kC || iC.length > 0 || (0, TC.b)() ? 0 : (zC = cC - CC, IC = !fC.current, zC <= 0 || !IC && zC < 40 ? 0 : Math.min(4, Math.ceil(zC / 30)));
        var zC, IC;
        if (fC.current = !0, bC(cC).length > bC(CC).length && NC(LC++), FC > 0) {
          const CC = [];
          for (let zC = 0; zC < FC; zC++) CC.push({
            id: LC++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * zC
          });
          tC((FC => [...FC, ...CC]))
        }
        const wC = FC > 0 ? 600 : 0;
        nC({
          id: LC++,
          delayMs: wC
        });
        const yC = performance.now() + wC;
        let GC = 0;
        const pC = FC => {
          const zC = gC.e.clamp((FC - yC) / 600, 0, 1);
          vC(Math.round(CC + (cC - CC) * zC)), zC < 1 && (GC = requestAnimationFrame(pC))
        };
        return GC = requestAnimationFrame(pC), () => {
          cancelAnimationFrame(GC)
        }
      }), [cC, SC]);
      const PC = hC(GC),
        VC = bC(GC).at(-1);
      return (0, XC.jsxs)(XC.Fragment, {
        children: [(0, XC.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, XC.jsxs)("div", {
            className: aC()("LuckyCloverWallet", {
              Capped: VC && "Basic" !== VC
            }),
            style: VC && {
              "--luckyTierColour": mC[VC]
            },
            children: [(0, XC.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${PC.progress})`
              }
            }), MC > 0 && (0, XC.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(FC=null===pC||void 0===pC?void 0:pC.delayMs)&&void 0!==FC?FC:0}ms`
              }
            }, MC), (0, XC.jsx)("div", {
              ref: UC,
              className: aC()("LuckyCloverWalletIcon", pC && "Bounce"),
              style: {
                animationDelay: `${null!==(IC=null===pC||void 0===pC?void 0:pC.delayMs)&&void 0!==IC?IC:0}ms`
              },
              children: (0, XC.jsx)(uC.b, {
                itemName: HC,
                amount: 0
              })
            }, null !== (zC = null === pC || void 0 === pC ? void 0 : pC.id) && void 0 !== zC ? zC : 0), (0, XC.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: GC
            }), VC && (0, XC.jsx)(dC.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, WC.createPortal)(iC.map((CC => (0, XC.jsx)(sC, {
          flyer: CC,
          target: UC,
          onDone: () => {
            tC((FC => FC.filter((FC => FC.id !== CC.id))))
          }
        }, CC.id))), (0, BC.h)())]
      })
    }

    function sC(CC) {
      let {
        flyer: FC,
        target: zC,
        onDone: IC
      } = CC;
      const cC = (0, wC.useRef)(null);
      return (0, wC.useEffect)((() => {
        var CC;
        const wC = null === (CC = zC.current) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
        if (!cC.current || !wC) return void IC();
        const {
          x: gC,
          y: yC
        } = FC, kC = gC + 140 * (Math.random() - .5), GC = yC - 30 - 40 * Math.random(), vC = cC.current.offsetWidth || wC.width, pC = wC.left + (wC.width - vC) / 2, nC = wC.top + (wC.height - vC) / 2, MC = cC.current.animate([{
          transform: `translate(${gC}px, ${yC}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${kC}px, ${GC}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${pC}px, ${nC}px) scale(${wC.width/vC})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: FC.delayMs,
          fill: "backwards"
        });
        return MC.onfinish = IC, () => {
          MC.cancel()
        }
      }), []), (0, XC.jsx)("div", {
        ref: cC,
        className: "LuckyCloverFlying",
        children: (0, XC.jsx)(uC.b, {
          itemName: HC,
          amount: 0
        })
      })
    }
    var jC = zC(37);
    const KC = "luckyGearUpgradeView",
      YC = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function rC(CC) {
      var FC;
      return null !== (FC = YC[CC.split(" ")[0]]) && void 0 !== FC ? FC : "#e07bff"
    }
    class AC {
      constructor(CC, FC) {
        this.selectedSlot = CC, this.itemAt = FC, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Mn(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [zC, IC, wC] of CC) this.rings.push({
          id: this.nextId++,
          slot: zC,
          colour: rC(wC),
          until: FC + 1200
        }), zC !== this.selectedSlot() && this.unseen.set(zC, {
          from: IC,
          to: wC
        });
        this.sp()
      }
      tn() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const FC = this.rings.filter((FC => FC.until > CC));
        let zC = FC.length !== this.rings.length;
        this.rings = FC;
        for (const [IC, {
            from: wC,
            to: cC
          }] of this.unseen) {
          const CC = this.itemAt(IC);
          (IC === this.selectedSlot() || CC !== cC && CC !== wC) && (this.unseen.delete(IC), zC = !0)
        }
        zC && this.sp()
      }
      sp() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, jC.k.sp(KC, this.view)
      }
    }
    var oC = zC(1981),
      CF = zC(66393);

    function FF(CC) {
      let {
        ring: FC
      } = CC;
      const [zC, IC] = (0, wC.useState)(null);
      return (0, wC.useLayoutEffect)((() => {
        var CC, zC;
        IC(null !== (CC = null === (zC = (0, CF.b)(FC.slot)) || void 0 === zC ? void 0 : zC.getBoundingClientRect()) && void 0 !== CC ? CC : null)
      }), [FC]), zC ? (0, XC.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: zC.left,
          top: zC.top,
          width: zC.width,
          height: zC.height,
          "--ringColour": FC.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function zF(CC) {
      let {
        slot: FC
      } = CC;
      const [zC, IC] = (0, wC.useState)(null);
      return (0, wC.useLayoutEffect)((() => {
        const CC = new MutationObserver((() => {
          wC()
        }));
        let zC = null;
        const wC = () => {
          var wC, cC;
          const gC = null !== (wC = null !== (cC = document.querySelector(".BottomMiddleElements")) && void 0 !== cC ? cC : document.querySelector(".InGameUi")) && void 0 !== wC ? wC : document.body;
          gC !== zC && (CC.disconnect(), CC.observe(gC, {
            childList: !0,
            subtree: !0
          }), zC = gC), IC((0, CF.b)(FC))
        };
        return wC(), () => {
          CC.disconnect()
        }
      }), [FC]), zC ? (0, WC.createPortal)((0, XC.jsx)("div", {
        className: "LuckyGearUnseen"
      }), zC) : null
    }

    function IF(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, oC.g)(KC, FC.getView());
      return (0, XC.jsxs)(XC.Fragment, {
        children: [zC.rings.map((CC => (0, XC.jsx)(FF, {
          ring: CC
        }, CC.id))), zC.unseenSlots.map((CC => (0, XC.jsx)(zF, {
          slot: CC
        }, CC)))]
      })
    }
    const wF = function(CC, FC, zC, gC) {
      let yC, {
        localPlayerId: kC
      } = gC;
      const GC = new PC.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        vC = new UC({
          itemAt: CC => yC.getItemSlot(kC, CC),
          selectedSlot: () => yC.getSelectedInventorySlotI(kC),
          swap: (CC, FC) => {
            yC.swapInventorySlots(CC, FC)
          }
        }),
        pC = new AC((() => yC.getSelectedInventorySlotI(kC)), (CC => {
          var FC;
          return null === (FC = yC.getItemSlot(kC, CC)) || void 0 === FC ? void 0 : FC.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, cC.b)()
        },
        onCreate: CC => {
          yC = CC, GC.open(yC, (0, wC.createElement)(wC.Fragment, null, (0, wC.createElement)(lC), (0, wC.createElement)(IF, {
            controller: pC
          })))
        },
        onClose: () => {
          GC.close()
        },
        tn: () => {
          vC.tn(), pC.tn()
        },
        onReceivedMessageFromServer: (CC, FC) => {
          "luckyGearUpgrade" !== CC ? GC.Mn(CC, FC) : pC.Mn(FC)
        },
        onPlayerChangeBlock: (CC, FC, zC, IC, wC, cC) => {
          "Air" !== cC && vC.onPlace(cC)
        },
        onPlayerDropItem: (CC, FC, zC, IC) => {
          vC.onDrop(FC, IC)
        },
        onPlayerAltAction: (CC, FC, zC, wC, cC, gC) => {
          if (!gC || "Mesh" !== yC.getEntityType(gC)) return;
          const kC = yC.getEntityName(gC),
            GC = Object.values(IC).find((CC => CC.name === kC));
          GC && yC.openShop(CC, !1, GC.shopTab)
        }
      }
    }
  },
  66393: (CC, FC, zC) => {
    function IC(CC) {
      return document.querySelector(`.HotBar [data-inven-idx="${CC}"]`)
    }
    zC.d(FC, {
      b: () => IC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
export const id = 24;
export const ids = [24];
export const modules = {
  67194: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => cp
    });
    const EU = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var cU = aU(76),
      XU = aU(66659),
      dU = aU(153);
    const HU = ["Basic", "Rare", "Super"];

    function sU(UU, pU) {
      return `${"Basic"===pU?"":`${pU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
    }
    const hU = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((UU => HU.map((pU => [sU(UU, pU), {
      category: UU,
      rarity: pU
    }])))));
    hU.keys();

    function DU(UU) {
      return hU.get(UU)
    }
    const vU = "Obsidian",
      AU = ["Cobweb"],
      nU = [...["Red", "Blue", "Green", "Yellow"].map((UU => `${(0,dU.H)(UU)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", vU, ...AU];

    function MU(UU) {
      return nU.includes(UU)
    }
    var KU = aU(455);

    function VU(UU, pU) {
      const aU = DU(UU);
      if (aU) {
        const UU = DU(pU);
        if (!UU) return;
        const EU = HU.length - 1 - HU.indexOf(UU.rarity);
        return (UU.category === aU.category ? 0 : 1) * HU.length + EU
      }
      if (!MU(UU)) return;
      if (pU === UU) return 0;
      const EU = UU => MU(UU) && !AU.includes(UU) && UU !== vU;
      return EU(UU) && EU(pU) ? 1 : void 0
    }
    const bU = [...Array.from({
      length: KU.m - KU.l
    }, ((UU, pU) => KU.l + pU)), ...Array.from({
      length: KU.l
    }, ((UU, pU) => pU))];

    function CU(UU, pU, aU, EU) {
      let cU, XU = 1 / 0;
      for (const dU of bU) {
        if (dU === pU) continue;
        const HU = EU(dU);
        if (!HU || dU < KU.l && pU !== aU) continue;
        const sU = VU(UU, HU.name);
        void 0 !== sU && sU < XU && (cU = dU, XU = sU)
      }
      return cU
    }
    class rU {
      constructor(UU) {
        this.inventory = UU, this.pending = new Map
      }
      onPlace(UU) {
        var pU;
        const aU = this.inventory.selectedSlot(),
          EU = this.inventory.itemAt(aU);
        (null === EU || void 0 === EU ? void 0 : EU.name) === UU && (null !== (pU = EU.amount) && void 0 !== pU ? pU : 1) <= 1 && TU(UU) && this.pending.set(aU, UU)
      }
      onDrop(UU, pU) {
        pU < KU.l && null === this.inventory.itemAt(pU) && TU(UU) && this.refill(pU, UU)
      }
      rA() {
        const UU = [...this.pending];
        this.pending.clear();
        for (const [pU, aU] of UU) null === this.inventory.itemAt(pU) && this.refill(pU, aU)
      }
      refill(UU, pU) {
        const aU = CU(pU, UU, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== aU && this.inventory.swap(UU, aU)
      }
    }

    function TU(UU) {
      return !!DU(UU) || MU(UU)
    }
    var fU = aU(66668),
      WU = aU(89),
      qU = aU(1423),
      lU = aU.n(qU);
    const RU = "Lucky Clover",
      FU = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function PU(UU) {
      return FU[UU][0]
    }

    function IU(UU) {
      return HU.filter((pU => UU >= PU(pU)))
    }
    var ZU = aU(467),
      xU = aU(5093),
      zU = aU(1428),
      BU = aU(1436),
      uU = aU(6291),
      YU = aU(2926),
      NU = aU(43370),
      LU = aU(1932);

    function GU(UU) {
      var pU;
      const aU = null !== (pU = HU.find((pU => UU < PU(pU)))) && void 0 !== pU ? pU : "Super";
      return {
        rarity: aU,
        progress: dU.e.clamp(UU / PU(aU), 0, 1)
      }
    }
    var SU = aU(3847),
      iU = aU(2016),
      jU = aU(1455);
    const eU = {
      Basic: dU.y.whiteUiText,
      Rare: dU.y.goldUiText,
      Super: dU.y.cyanUiText
    };
    let QU = 1;

    function tU() {
      const UU = (0, xU.h)("currencyAmounts"),
        pU = null === UU || void 0 === UU ? void 0 : UU.Clovers;
      return !pU || pU.hidden ? null : (0, jU.jsx)(NU.d, {
        children: (0, jU.jsx)(JU, {
          amount: pU.amount
        })
      })
    }

    function JU(UU) {
      var pU, aU, EU;
      let {
        amount: XU
      } = UU;
      const HU = (0, zU.n)(),
        sU = (0, uU.b)(),
        [hU, DU] = (0, cU.useState)(XU),
        [vU, AU] = (0, cU.useState)(null),
        [nU, MU] = (0, cU.useState)(0),
        [KU, VU] = (0, cU.useState)([]),
        bU = (0, cU.useRef)(XU),
        CU = (0, cU.useRef)(!1),
        rU = (0, cU.useRef)(null),
        TU = (0, BU.m)(HU, ZU.t.SHOP);
      (0, cU.useEffect)((() => {
        const UU = bU.current;
        if (bU.current = XU, XU <= UU || TU) return void DU(XU);
        const pU = sU || KU.length > 0 || (0, SU.b)() ? 0 : (aU = XU - UU, EU = !CU.current, aU <= 0 || !EU && aU < 40 ? 0 : Math.min(4, Math.ceil(aU / 30)));
        var aU, EU;
        if (CU.current = !0, IU(XU).length > IU(UU).length && MU(QU++), pU > 0) {
          const UU = [];
          for (let aU = 0; aU < pU; aU++) UU.push({
            id: QU++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * aU
          });
          VU((pU => [...pU, ...UU]))
        }
        const cU = pU > 0 ? 600 : 0;
        AU({
          id: QU++,
          delayMs: cU
        });
        const HU = performance.now() + cU;
        let hU = 0;
        const vU = pU => {
          const aU = dU.e.clamp((pU - HU) / 600, 0, 1);
          DU(Math.round(UU + (XU - UU) * aU)), aU < 1 && (hU = requestAnimationFrame(vU))
        };
        return hU = requestAnimationFrame(vU), () => {
          cancelAnimationFrame(hU)
        }
      }), [XU, TU]);
      const fU = GU(hU),
        qU = IU(hU).at(-1);
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, jU.jsxs)("div", {
            className: lU()("LuckyCloverWallet", {
              Capped: qU && "Basic" !== qU
            }),
            style: qU && {
              "--luckyTierColour": eU[qU]
            },
            children: [(0, jU.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${fU.progress})`
              }
            }), nU > 0 && (0, jU.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(pU=null===vU||void 0===vU?void 0:vU.delayMs)&&void 0!==pU?pU:0}ms`
              }
            }, nU), (0, jU.jsx)("div", {
              ref: rU,
              className: lU()("LuckyCloverWalletIcon", vU && "Bounce"),
              style: {
                animationDelay: `${null!==(EU=null===vU||void 0===vU?void 0:vU.delayMs)&&void 0!==EU?EU:0}ms`
              },
              children: (0, jU.jsx)(YU.d, {
                itemName: RU,
                amount: 0
              })
            }, null !== (aU = null === vU || void 0 === vU ? void 0 : vU.id) && void 0 !== aU ? aU : 0), (0, jU.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: hU
            }), qU && (0, jU.jsx)(LU.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, WU.createPortal)(KU.map((UU => (0, jU.jsx)(yU, {
          flyer: UU,
          target: rU,
          onDone: () => {
            VU((pU => pU.filter((pU => pU.id !== UU.id))))
          }
        }, UU.id))), (0, iU.d)())]
      })
    }

    function yU(UU) {
      let {
        flyer: pU,
        target: aU,
        onDone: EU
      } = UU;
      const XU = (0, cU.useRef)(null);
      return (0, cU.useEffect)((() => {
        var UU;
        const cU = null === (UU = aU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (!XU.current || !cU) return void EU();
        const {
          x: dU,
          y: HU
        } = pU, sU = dU + 140 * (Math.random() - .5), hU = HU - 30 - 40 * Math.random(), DU = XU.current.offsetWidth || cU.width, vU = cU.left + (cU.width - DU) / 2, AU = cU.top + (cU.height - DU) / 2, nU = XU.current.animate([{
          transform: `translate(${dU}px, ${HU}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${sU}px, ${hU}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${vU}px, ${AU}px) scale(${cU.width/DU})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: pU.delayMs,
          fill: "backwards"
        });
        return nU.onfinish = EU, () => {
          nU.cancel()
        }
      }), []), (0, jU.jsx)("div", {
        ref: XU,
        className: "LuckyCloverFlying",
        children: (0, jU.jsx)(YU.d, {
          itemName: RU,
          amount: 0
        })
      })
    }
    var kU = aU(31);
    const oU = "luckyGearUpgradeView",
      gU = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function mU(UU) {
      var pU;
      return null !== (pU = gU[UU.split(" ")[0]]) && void 0 !== pU ? pU : "#e07bff"
    }
    class wU {
      constructor(UU, pU) {
        this.selectedSlot = UU, this.itemAt = pU, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      bA(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [aU, EU, cU] of UU) this.rings.push({
          id: this.nextId++,
          slot: aU,
          colour: mU(cU),
          until: pU + 1200
        }), aU !== this.selectedSlot() && this.unseen.set(aU, {
          from: EU,
          to: cU
        });
        this.Ov()
      }
      rA() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const pU = this.rings.filter((pU => pU.until > UU));
        let aU = pU.length !== this.rings.length;
        this.rings = pU;
        for (const [EU, {
            from: cU,
            to: XU
          }] of this.unseen) {
          const UU = this.itemAt(EU);
          (EU === this.selectedSlot() || UU !== XU && UU !== cU) && (this.unseen.delete(EU), aU = !0)
        }
        aU && this.Ov()
      }
      Ov() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, kU.n.Ov(oU, this.view)
      }
    }
    var OU = aU(2010),
      Up = aU(67097);

    function pp(UU) {
      let {
        ring: pU
      } = UU;
      const [aU, EU] = (0, cU.useState)(null);
      return (0, cU.useLayoutEffect)((() => {
        var UU, aU;
        EU(null !== (UU = null === (aU = (0, Up.b)(pU.slot)) || void 0 === aU ? void 0 : aU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
      }), [pU]), aU ? (0, jU.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: aU.left,
          top: aU.top,
          width: aU.width,
          height: aU.height,
          "--ringColour": pU.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function ap(UU) {
      let {
        slot: pU
      } = UU;
      const [aU, EU] = (0, cU.useState)(null);
      return (0, cU.useLayoutEffect)((() => {
        const UU = new MutationObserver((() => {
          cU()
        }));
        let aU = null;
        const cU = () => {
          var cU, XU;
          const dU = null !== (cU = null !== (XU = document.querySelector(".BottomMiddleElements")) && void 0 !== XU ? XU : document.querySelector(".InGameUi")) && void 0 !== cU ? cU : document.body;
          dU !== aU && (UU.disconnect(), UU.observe(dU, {
            childList: !0,
            subtree: !0
          }), aU = dU), EU((0, Up.b)(pU))
        };
        return cU(), () => {
          UU.disconnect()
        }
      }), [pU]), aU ? (0, WU.createPortal)((0, jU.jsx)("div", {
        className: "LuckyGearUnseen"
      }), aU) : null
    }

    function Ep(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, OU.e)(oU, pU.getView());
      return (0, jU.jsxs)(jU.Fragment, {
        children: [aU.rings.map((UU => (0, jU.jsx)(pp, {
          ring: UU
        }, UU.id))), aU.unseenSlots.map((UU => (0, jU.jsx)(ap, {
          slot: UU
        }, UU)))]
      })
    }
    const cp = function(UU, pU, aU, dU) {
      let HU, {
        localPlayerId: sU
      } = dU;
      const hU = new fU.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        DU = new rU({
          itemAt: UU => HU.getItemSlot(sU, UU),
          selectedSlot: () => HU.getSelectedInventorySlotI(sU),
          swap: (UU, pU) => {
            HU.swapInventorySlots(UU, pU)
          }
        }),
        vU = new wU((() => HU.getSelectedInventorySlotI(sU)), (UU => {
          var pU;
          return null === (pU = HU.getItemSlot(sU, UU)) || void 0 === pU ? void 0 : pU.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, XU.d)()
        },
        onCreate: UU => {
          HU = UU, hU.open(HU, (0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(tU), (0, cU.createElement)(Ep, {
            controller: vU
          })))
        },
        onClose: () => {
          hU.close()
        },
        rA: () => {
          DU.rA(), vU.rA()
        },
        onReceivedMessageFromServer: (UU, pU) => {
          "luckyGearUpgrade" !== UU ? hU.bA(UU, pU) : vU.bA(pU)
        },
        onPlayerChangeBlock: (UU, pU, aU, EU, cU, XU) => {
          "Air" !== XU && DU.onPlace(XU)
        },
        onPlayerDropItem: (UU, pU, aU, EU) => {
          DU.onDrop(pU, EU)
        },
        onPlayerAltAction: (UU, pU, aU, cU, XU, dU) => {
          if (!dU || "Mesh" !== HU.getEntityType(dU)) return;
          const sU = HU.getEntityName(dU),
            hU = Object.values(EU).find((UU => UU.name === sU));
          hU && HU.openShop(UU, !1, hU.shopTab)
        }
      }
    }
  },
  67097: (UU, pU, aU) => {
    function EU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    aU.d(pU, {
      b: () => EU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
export const id = 24;
export const ids = [24];
export const modules = {
  65948: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => LL
    });
    const AI = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var XI = eI(73),
      aI = eI(65422),
      KI = eI(441);
    const SI = ["Basic", "Rare", "Super"];

    function fI(II, LI) {
      return `${"Basic"===LI?"":`${LI} `}${"Simple"===II?"":`${II} `}Lucky Block`
    }
    const GI = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((II => SI.map((LI => [fI(II, LI), {
      category: II,
      rarity: LI
    }])))));
    GI.keys();

    function uI(II) {
      return GI.get(II)
    }
    const yI = "Obsidian",
      TI = ["Cobweb"],
      HI = [...["Red", "Blue", "Green", "Yellow"].map((II => `${(0,KI.J)(II)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", yI, ...TI];

    function vI(II) {
      return HI.includes(II)
    }
    var cI = eI(725);

    function JI(II, LI) {
      const eI = uI(II);
      if (eI) {
        const II = uI(LI);
        if (!II) return;
        const AI = SI.length - 1 - SI.indexOf(II.rarity);
        return (II.category === eI.category ? 0 : 1) * SI.length + AI
      }
      if (!vI(II)) return;
      if (LI === II) return 0;
      const AI = II => vI(II) && !TI.includes(II) && II !== yI;
      return AI(II) && AI(LI) ? 1 : void 0
    }
    const BI = [...Array.from({
      length: cI.o - cI.k
    }, ((II, LI) => cI.k + LI)), ...Array.from({
      length: cI.k
    }, ((II, LI) => LI))];
    class hI {
      constructor(II) {
        this.inventory = II, this.pending = new Map
      }
      onPlace(II) {
        var LI;
        const eI = this.inventory.selectedSlot(),
          AI = this.inventory.itemAt(eI);
        (null === AI || void 0 === AI ? void 0 : AI.name) === II && (null !== (LI = AI.amount) && void 0 !== LI ? LI : 1) <= 1 && pI(II) && this.pending.set(eI, II)
      }
      onDrop(II, LI) {
        LI < cI.k && null === this.inventory.itemAt(LI) && pI(II) && this.refill(LI, II)
      }
      gy() {
        const II = [...this.pending];
        this.pending.clear();
        for (const [LI, eI] of II) null === this.inventory.itemAt(LI) && this.refill(LI, eI)
      }
      refill(II, LI) {
        const eI = function(II, LI, eI, AI) {
          let XI, aI = 1 / 0;
          for (const KI of BI) {
            if (KI === LI) continue;
            const SI = AI(KI);
            if (!SI || KI < cI.k && LI !== eI) continue;
            const fI = JI(II, SI.name);
            void 0 !== fI && fI < aI && (XI = KI, aI = fI)
          }
          return XI
        }(LI, II, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== eI && this.inventory.swap(II, eI)
      }
    }

    function pI(II) {
      return !!uI(II) || vI(II)
    }
    var zI = eI(65427),
      dI = eI(97),
      CI = eI(1309),
      wI = eI.n(CI);
    const mI = "Lucky Clover",
      UI = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function sI(II) {
      return UI[II][0]
    }

    function WI(II) {
      return SI.filter((LI => II >= sI(LI)))
    }
    var FI = eI(435),
      lI = eI(4126),
      nI = eI(1315),
      DI = eI(1326),
      OI = eI(5250),
      MI = eI(2706),
      NI = eI(42380),
      ZI = eI(1771);
    var jI = eI(4409),
      QI = eI(1336);
    const iI = {
      Basic: KI.x.whiteUiText,
      Rare: KI.x.goldUiText,
      Super: KI.x.cyanUiText
    };
    let VI = 1;

    function EI() {
      const II = (0, lI.j)("currencyAmounts"),
        LI = null === II || void 0 === II ? void 0 : II.Clovers;
      return !LI || LI.hidden ? null : (0, QI.jsx)(NI.h, {
        children: (0, QI.jsx)(xI, {
          amount: LI.amount
        })
      })
    }

    function xI(II) {
      var LI, eI, AI;
      let {
        amount: aI
      } = II;
      const fI = (0, nI.l)(),
        GI = (0, OI.c)(),
        [uI, yI] = (0, XI.useState)(aI),
        [TI, HI] = (0, XI.useState)(null),
        [vI, cI] = (0, XI.useState)(0),
        [JI, BI] = (0, XI.useState)([]),
        hI = (0, XI.useRef)(aI),
        pI = (0, XI.useRef)(!1),
        zI = (0, XI.useRef)(null),
        CI = (0, DI.i)(fI, FI.r.SHOP);
      (0, XI.useEffect)((() => {
        const II = hI.current;
        if (hI.current = aI, aI <= II || CI) return void yI(aI);
        const LI = GI || JI.length > 0 || (0, jI.e)() ? 0 : (eI = aI - II, AI = !pI.current, eI <= 0 || !AI && eI < 40 ? 0 : Math.min(4, Math.ceil(eI / 30)));
        var eI, AI;
        if (pI.current = !0, WI(aI).length > WI(II).length && cI(VI++), LI > 0) {
          const II = [];
          for (let eI = 0; eI < LI; eI++) II.push({
            id: VI++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * eI
          });
          BI((LI => [...LI, ...II]))
        }
        const XI = LI > 0 ? 600 : 0;
        HI({
          id: VI++,
          delayMs: XI
        });
        const SI = performance.now() + XI;
        let fI = 0;
        const uI = LI => {
          const eI = KI.d.clamp((LI - SI) / 600, 0, 1);
          yI(Math.round(II + (aI - II) * eI)), eI < 1 && (fI = requestAnimationFrame(uI))
        };
        return fI = requestAnimationFrame(uI), () => {
          cancelAnimationFrame(fI)
        }
      }), [aI, CI]);
      const UI = function(II) {
          var LI;
          const eI = null !== (LI = SI.find((LI => II < sI(LI)))) && void 0 !== LI ? LI : "Super";
          return {
            rarity: eI,
            progress: KI.d.clamp(II / sI(eI), 0, 1)
          }
        }(uI),
        lI = WI(uI).at(-1);
      return (0, QI.jsxs)(QI.Fragment, {
        children: [(0, QI.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, QI.jsxs)("div", {
            className: wI()("LuckyCloverWallet", {
              Capped: lI && "Basic" !== lI
            }),
            style: lI && {
              "--luckyTierColour": iI[lI]
            },
            children: [(0, QI.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${UI.progress})`
              }
            }), vI > 0 && (0, QI.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(LI=null===TI||void 0===TI?void 0:TI.delayMs)&&void 0!==LI?LI:0}ms`
              }
            }, vI), (0, QI.jsx)("div", {
              ref: zI,
              className: wI()("LuckyCloverWalletIcon", TI && "Bounce"),
              style: {
                animationDelay: `${null!==(AI=null===TI||void 0===TI?void 0:TI.delayMs)&&void 0!==AI?AI:0}ms`
              },
              children: (0, QI.jsx)(MI.b, {
                itemName: mI,
                amount: 0
              })
            }, null !== (eI = null === TI || void 0 === TI ? void 0 : TI.id) && void 0 !== eI ? eI : 0), (0, QI.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: uI
            }), lI && (0, QI.jsx)(ZI.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, dI.createPortal)(JI.map((II => (0, QI.jsx)(YI, {
          flyer: II,
          target: zI,
          onDone: () => {
            BI((LI => LI.filter((LI => LI.id !== II.id))))
          }
        }, II.id))), document.body)]
      })
    }

    function YI(II) {
      let {
        flyer: LI,
        target: eI,
        onDone: AI
      } = II;
      const aI = (0, XI.useRef)(null);
      return (0, XI.useEffect)((() => {
        var II;
        const XI = null === (II = eI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (!aI.current || !XI) return void AI();
        const {
          x: KI,
          y: SI
        } = LI, fI = KI + 140 * (Math.random() - .5), GI = SI - 30 - 40 * Math.random(), uI = aI.current.offsetWidth || XI.width, yI = XI.left + (XI.width - uI) / 2, TI = XI.top + (XI.height - uI) / 2, HI = aI.current.animate([{
          transform: `translate(${KI}px, ${SI}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${fI}px, ${GI}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${yI}px, ${TI}px) scale(${XI.width/uI})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: LI.delayMs,
          fill: "backwards"
        });
        return HI.onfinish = AI, () => {
          HI.cancel()
        }
      }), []), (0, QI.jsx)("div", {
        ref: aI,
        className: "LuckyCloverFlying",
        children: (0, QI.jsx)(MI.b, {
          itemName: mI,
          amount: 0
        })
      })
    }
    var rI = eI(29);
    const RI = "luckyGearUpgradeView",
      qI = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function tI(II) {
      var LI;
      return null !== (LI = qI[II.split(" ")[0]]) && void 0 !== LI ? LI : "#e07bff"
    }
    class gI {
      constructor(II, LI) {
        this.selectedSlot = II, this.itemAt = LI, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Ry(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [eI, AI, XI] of II) this.rings.push({
          id: this.nextId++,
          slot: eI,
          colour: tI(XI),
          until: LI + 1200
        }), eI !== this.selectedSlot() && this.unseen.set(eI, {
          from: AI,
          to: XI
        });
        this.zy()
      }
      gy() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const LI = this.rings.filter((LI => LI.until > II));
        let eI = LI.length !== this.rings.length;
        this.rings = LI;
        for (const [AI, {
            from: XI,
            to: aI
          }] of this.unseen) {
          const II = this.itemAt(AI);
          (AI === this.selectedSlot() || II !== aI && II !== XI) && (this.unseen.delete(AI), eI = !0)
        }
        eI && this.zy()
      }
      zy() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, rI.i.zy(RI, this.view)
      }
    }
    var PI = eI(1840),
      bI = eI(65852);

    function kI(II) {
      let {
        ring: LI
      } = II;
      const [eI, AI] = (0, XI.useState)(null);
      return (0, XI.useLayoutEffect)((() => {
        var II, eI;
        AI(null !== (II = null === (eI = (0, bI.b)(LI.slot)) || void 0 === eI ? void 0 : eI.getBoundingClientRect()) && void 0 !== II ? II : null)
      }), [LI]), eI ? (0, QI.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: eI.left,
          top: eI.top,
          width: eI.width,
          height: eI.height,
          "--ringColour": LI.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function oI(II) {
      let {
        slot: LI
      } = II;
      const [eI, AI] = (0, XI.useState)(null);
      return (0, XI.useLayoutEffect)((() => {
        const II = new MutationObserver((() => {
          XI()
        }));
        let eI = null;
        const XI = () => {
          var XI, aI;
          const KI = null !== (XI = null !== (aI = document.querySelector(".BottomMiddleElements")) && void 0 !== aI ? aI : document.querySelector(".InGameUi")) && void 0 !== XI ? XI : document.body;
          KI !== eI && (II.disconnect(), II.observe(KI, {
            childList: !0,
            subtree: !0
          }), eI = KI), AI((0, bI.b)(LI))
        };
        return XI(), () => {
          II.disconnect()
        }
      }), [LI]), eI ? (0, dI.createPortal)((0, QI.jsx)("div", {
        className: "LuckyGearUnseen"
      }), eI) : null
    }

    function IL(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, PI.m)(RI, LI.getView());
      return (0, QI.jsxs)(QI.Fragment, {
        children: [eI.rings.map((II => (0, QI.jsx)(kI, {
          ring: II
        }, II.id))), eI.unseenSlots.map((II => (0, QI.jsx)(oI, {
          slot: II
        }, II)))]
      })
    }
    const LL = function(II, LI, eI, KI) {
      let SI, {
        localPlayerId: fI
      } = KI;
      const GI = new zI.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        uI = new hI({
          itemAt: II => SI.getItemSlot(fI, II),
          selectedSlot: () => SI.getSelectedInventorySlotI(fI),
          swap: (II, LI) => {
            SI.swapInventorySlots(II, LI)
          }
        }),
        yI = new gI((() => SI.getSelectedInventorySlotI(fI)), (II => {
          var LI;
          return null === (LI = SI.getItemSlot(fI, II)) || void 0 === LI ? void 0 : LI.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, aI.e)()
        },
        onCreate: II => {
          SI = II, GI.open(SI, (0, XI.createElement)(XI.Fragment, null, (0, XI.createElement)(EI), (0, XI.createElement)(IL, {
            controller: yI
          })))
        },
        onClose: () => {
          GI.close()
        },
        gy: () => {
          uI.gy(), yI.gy()
        },
        onReceivedMessageFromServer: (II, LI) => {
          "luckyGearUpgrade" !== II ? GI.Ry(II, LI) : yI.Ry(LI)
        },
        onPlayerChangeBlock: (II, LI, eI, AI, XI, aI) => {
          "Air" !== aI && uI.onPlace(aI)
        },
        onPlayerDropItem: (II, LI, eI, AI) => {
          uI.onDrop(LI, AI)
        },
        onPlayerAltAction: (II, LI, eI, XI, aI, KI) => {
          if (!KI || "Mesh" !== SI.getEntityType(KI)) return;
          const fI = SI.getEntityName(KI),
            GI = Object.values(AI).find((II => II.name === fI));
          GI && SI.openShop(II, !1, GI.shopTab)
        }
      }
    }
  },
  65852: (II, LI, eI) => {
    function AI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    eI.d(LI, {
      b: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
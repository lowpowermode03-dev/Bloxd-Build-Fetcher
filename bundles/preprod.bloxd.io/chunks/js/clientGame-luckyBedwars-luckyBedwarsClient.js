export const id = 24;
export const ids = [24];
export const modules = {
  64956: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => mm
    });
    const uE = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var OE = XE(86),
      pE = XE(64459),
      lE = XE(460);
    const UE = ["Basic", "Rare", "Super"];

    function DE(EE, mE) {
      return `${"Basic"===mE?"":`${mE} `}${"Simple"===EE?"":`${EE} `}Lucky Block`
    }
    const qE = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((EE => UE.map((mE => [DE(EE, mE), {
      category: EE,
      rarity: mE
    }])))));
    qE.keys();

    function CE(EE) {
      return qE.get(EE)
    }
    const IE = "Obsidian",
      cE = ["Cobweb"],
      LE = [...["Red", "Blue", "Green", "Yellow"].map((EE => `${(0,lE.C)(EE)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", IE, ...cE];

    function ME(EE) {
      return LE.includes(EE)
    }
    var eE = XE(756);

    function AE(EE, mE) {
      const XE = CE(EE);
      if (XE) {
        const EE = CE(mE);
        if (!EE) return;
        const uE = UE.length - 1 - UE.indexOf(EE.rarity);
        return (EE.category === XE.category ? 0 : 1) * UE.length + uE
      }
      if (!ME(EE)) return;
      if (mE === EE) return 0;
      const uE = EE => ME(EE) && !cE.includes(EE) && EE !== IE;
      return uE(EE) && uE(mE) ? 1 : void 0
    }
    const PE = [...Array.from({
      length: eE.p - eE.l
    }, ((EE, mE) => eE.l + mE)), ...Array.from({
      length: eE.l
    }, ((EE, mE) => mE))];
    class oE {
      constructor(EE) {
        this.inventory = EE, this.pending = new Map
      }
      onPlace(EE) {
        var mE;
        const XE = this.inventory.selectedSlot(),
          uE = this.inventory.itemAt(XE);
        (null === uE || void 0 === uE ? void 0 : uE.name) === EE && (null !== (mE = uE.amount) && void 0 !== mE ? mE : 1) <= 1 && JE(EE) && this.pending.set(XE, EE)
      }
      onDrop(EE, mE) {
        mE < eE.l && null === this.inventory.itemAt(mE) && JE(EE) && this.refill(mE, EE)
      }
      KI() {
        const EE = [...this.pending];
        this.pending.clear();
        for (const [mE, XE] of EE) null === this.inventory.itemAt(mE) && this.refill(mE, XE)
      }
      refill(EE, mE) {
        const XE = function(EE, mE, XE, uE) {
          let OE, pE = 1 / 0;
          for (const lE of PE) {
            if (lE === mE) continue;
            const UE = uE(lE);
            if (!UE || lE < eE.l && mE !== XE) continue;
            const DE = AE(EE, UE.name);
            void 0 !== DE && DE < pE && (OE = lE, pE = DE)
          }
          return OE
        }(mE, EE, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== XE && this.inventory.swap(EE, XE)
      }
    }

    function JE(EE) {
      return !!CE(EE) || ME(EE)
    }
    var TE = XE(64468),
      yE = XE(105),
      bE = XE(1392),
      HE = XE.n(bE);
    const hE = "Lucky Clover",
      jE = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function zE(EE) {
      return jE[EE][0]
    }

    function QE(EE) {
      return UE.filter((mE => EE >= zE(mE)))
    }
    var SE = XE(452),
      iE = XE(4247),
      sE = XE(1394),
      RE = XE(1401),
      BE = XE(5356),
      fE = XE(2778),
      KE = XE(41932),
      gE = XE(1897);
    var WE = XE(4506),
      xE = XE(1412);
    const NE = {
      Basic: lE.r.whiteUiText,
      Rare: lE.r.goldUiText,
      Super: lE.r.cyanUiText
    };
    let FE = 1;

    function wE() {
      const EE = (0, iE.l)("currencyAmounts"),
        mE = null === EE || void 0 === EE ? void 0 : EE.Clovers;
      return !mE || mE.hidden ? null : (0, xE.jsx)(KE.g, {
        children: (0, xE.jsx)(GE, {
          amount: mE.amount
        })
      })
    }

    function GE(EE) {
      var mE, XE, uE;
      let {
        amount: pE
      } = EE;
      const DE = (0, sE.j)(),
        qE = (0, BE.c)(),
        [CE, IE] = (0, OE.useState)(pE),
        [cE, LE] = (0, OE.useState)(null),
        [ME, eE] = (0, OE.useState)(0),
        [AE, PE] = (0, OE.useState)([]),
        oE = (0, OE.useRef)(pE),
        JE = (0, OE.useRef)(!1),
        TE = (0, OE.useRef)(null),
        bE = (0, RE.l)(DE, SE.o.SHOP);
      (0, OE.useEffect)((() => {
        const EE = oE.current;
        if (oE.current = pE, pE <= EE || bE) return void IE(pE);
        const mE = qE || AE.length > 0 || (0, WE.c)() ? 0 : (XE = pE - EE, uE = !JE.current, XE <= 0 || !uE && XE < 40 ? 0 : Math.min(4, Math.ceil(XE / 30)));
        var XE, uE;
        if (JE.current = !0, QE(pE).length > QE(EE).length && eE(FE++), mE > 0) {
          const EE = [];
          for (let XE = 0; XE < mE; XE++) EE.push({
            id: FE++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * XE
          });
          PE((mE => [...mE, ...EE]))
        }
        const OE = mE > 0 ? 600 : 0;
        LE({
          id: FE++,
          delayMs: OE
        });
        const UE = performance.now() + OE;
        let DE = 0;
        const CE = mE => {
          const XE = lE.c.clamp((mE - UE) / 600, 0, 1);
          IE(Math.round(EE + (pE - EE) * XE)), XE < 1 && (DE = requestAnimationFrame(CE))
        };
        return DE = requestAnimationFrame(CE), () => {
          cancelAnimationFrame(DE)
        }
      }), [pE, bE]);
      const jE = function(EE) {
          var mE;
          const XE = null !== (mE = UE.find((mE => EE < zE(mE)))) && void 0 !== mE ? mE : "Super";
          return {
            rarity: XE,
            progress: lE.c.clamp(EE / zE(XE), 0, 1)
          }
        }(CE),
        iE = QE(CE).at(-1);
      return (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, xE.jsxs)("div", {
            className: HE()("LuckyCloverWallet", {
              Capped: iE && "Basic" !== iE
            }),
            style: iE && {
              "--luckyTierColour": NE[iE]
            },
            children: [(0, xE.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${jE.progress})`
              }
            }), ME > 0 && (0, xE.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(mE=null===cE||void 0===cE?void 0:cE.delayMs)&&void 0!==mE?mE:0}ms`
              }
            }, ME), (0, xE.jsx)("div", {
              ref: TE,
              className: HE()("LuckyCloverWalletIcon", cE && "Bounce"),
              style: {
                animationDelay: `${null!==(uE=null===cE||void 0===cE?void 0:cE.delayMs)&&void 0!==uE?uE:0}ms`
              },
              children: (0, xE.jsx)(fE.e, {
                itemName: hE,
                amount: 0
              })
            }, null !== (XE = null === cE || void 0 === cE ? void 0 : cE.id) && void 0 !== XE ? XE : 0), (0, xE.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: CE
            }), iE && (0, xE.jsx)(gE.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, yE.createPortal)(AE.map((EE => (0, xE.jsx)(vE, {
          flyer: EE,
          target: TE,
          onDone: () => {
            PE((mE => mE.filter((mE => mE.id !== EE.id))))
          }
        }, EE.id))), document.body)]
      })
    }

    function vE(EE) {
      let {
        flyer: mE,
        target: XE,
        onDone: uE
      } = EE;
      const pE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        var EE;
        const OE = null === (EE = XE.current) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
        if (!pE.current || !OE) return void uE();
        const {
          x: lE,
          y: UE
        } = mE, DE = lE + 140 * (Math.random() - .5), qE = UE - 30 - 40 * Math.random(), CE = pE.current.offsetWidth || OE.width, IE = OE.left + (OE.width - CE) / 2, cE = OE.top + (OE.height - CE) / 2, LE = pE.current.animate([{
          transform: `translate(${lE}px, ${UE}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${DE}px, ${qE}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${IE}px, ${cE}px) scale(${OE.width/CE})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: mE.delayMs,
          fill: "backwards"
        });
        return LE.onfinish = uE, () => {
          LE.cancel()
        }
      }), []), (0, xE.jsx)("div", {
        ref: pE,
        className: "LuckyCloverFlying",
        children: (0, xE.jsx)(fE.e, {
          itemName: hE,
          amount: 0
        })
      })
    }
    var nE = XE(33);
    const VE = "luckyGearUpgradeView",
      YE = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function kE(EE) {
      var mE;
      return null !== (mE = YE[EE.split(" ")[0]]) && void 0 !== mE ? mE : "#e07bff"
    }
    class rE {
      constructor(EE, mE) {
        this.selectedSlot = EE, this.itemAt = mE, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      RI(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [XE, uE, OE] of EE) this.rings.push({
          id: this.nextId++,
          slot: XE,
          colour: kE(OE),
          until: mE + 1200
        }), XE !== this.selectedSlot() && this.unseen.set(XE, {
          from: uE,
          to: OE
        });
        this.DI()
      }
      KI() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const mE = this.rings.filter((mE => mE.until > EE));
        let XE = mE.length !== this.rings.length;
        this.rings = mE;
        for (const [uE, {
            from: OE,
            to: pE
          }] of this.unseen) {
          const EE = this.itemAt(uE);
          (uE === this.selectedSlot() || EE !== pE && EE !== OE) && (this.unseen.delete(uE), XE = !0)
        }
        XE && this.DI()
      }
      DI() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, nE.n.DI(VE, this.view)
      }
    }
    var ZE = XE(1979),
      dE = XE(64873);

    function aE(EE) {
      let {
        ring: mE
      } = EE;
      const [XE, uE] = (0, OE.useState)(null);
      return (0, OE.useLayoutEffect)((() => {
        var EE, XE;
        uE(null !== (EE = null === (XE = (0, dE.e)(mE.slot)) || void 0 === XE ? void 0 : XE.getBoundingClientRect()) && void 0 !== EE ? EE : null)
      }), [mE]), XE ? (0, xE.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: XE.left,
          top: XE.top,
          width: XE.width,
          height: XE.height,
          "--ringColour": mE.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function tE(EE) {
      let {
        slot: mE
      } = EE;
      const [XE, uE] = (0, OE.useState)(null);
      return (0, OE.useLayoutEffect)((() => {
        const EE = new MutationObserver((() => {
          OE()
        }));
        let XE = null;
        const OE = () => {
          var OE, pE;
          const lE = null !== (OE = null !== (pE = document.querySelector(".BottomMiddleElements")) && void 0 !== pE ? pE : document.querySelector(".InGameUi")) && void 0 !== OE ? OE : document.body;
          lE !== XE && (EE.disconnect(), EE.observe(lE, {
            childList: !0,
            subtree: !0
          }), XE = lE), uE((0, dE.e)(mE))
        };
        return OE(), () => {
          EE.disconnect()
        }
      }), [mE]), XE ? (0, yE.createPortal)((0, xE.jsx)("div", {
        className: "LuckyGearUnseen"
      }), XE) : null
    }

    function Em(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, ZE.f)(VE, mE.getView());
      return (0, xE.jsxs)(xE.Fragment, {
        children: [XE.rings.map((EE => (0, xE.jsx)(aE, {
          ring: EE
        }, EE.id))), XE.unseenSlots.map((EE => (0, xE.jsx)(tE, {
          slot: EE
        }, EE)))]
      })
    }
    const mm = function(EE, mE, XE, lE) {
      let UE, {
        localPlayerId: DE
      } = lE;
      const qE = new TE.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        CE = new oE({
          itemAt: EE => UE.getItemSlot(DE, EE),
          selectedSlot: () => UE.getSelectedInventorySlotI(DE),
          swap: (EE, mE) => {
            UE.swapInventorySlots(EE, mE)
          }
        }),
        IE = new rE((() => UE.getSelectedInventorySlotI(DE)), (EE => {
          var mE;
          return null === (mE = UE.getItemSlot(DE, EE)) || void 0 === mE ? void 0 : mE.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, pE.d)()
        },
        onCreate: EE => {
          UE = EE, qE.open(UE, (0, OE.createElement)(OE.Fragment, null, (0, OE.createElement)(wE), (0, OE.createElement)(Em, {
            controller: IE
          })))
        },
        onClose: () => {
          qE.close()
        },
        KI: () => {
          CE.KI(), IE.KI()
        },
        onReceivedMessageFromServer: (EE, mE) => {
          "luckyGearUpgrade" !== EE ? qE.RI(EE, mE) : IE.RI(mE)
        },
        onPlayerChangeBlock: (EE, mE, XE, uE, OE, pE) => {
          "Air" !== pE && CE.onPlace(pE)
        },
        onPlayerDropItem: (EE, mE, XE, uE) => {
          CE.onDrop(mE, uE)
        },
        onPlayerAltAction: (EE, mE, XE, OE, pE, lE) => {
          if (!lE || "Mesh" !== UE.getEntityType(lE)) return;
          const DE = UE.getEntityName(lE),
            qE = Object.values(uE).find((EE => EE.name === DE));
          qE && UE.openShop(EE, !1, qE.shopTab)
        }
      }
    }
  },
  64873: (EE, mE, XE) => {
    function uE(EE) {
      return document.querySelector(`.HotBar [data-inven-idx="${EE}"]`)
    }
    XE.d(mE, {
      e: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
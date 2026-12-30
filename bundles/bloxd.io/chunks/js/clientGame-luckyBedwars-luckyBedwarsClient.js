export const id = 24;
export const ids = [24];
export const modules = {
  66556: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => iw
    });
    const pK = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var aK = iK(59),
      AK = iK(66072),
      XK = iK(146);
    const VK = ["Basic", "Rare", "Super"];

    function rK(KK, wK) {
      return `${"Basic"===wK?"":`${wK} `}${"Simple"===KK?"":`${KK} `}Lucky Block`
    }
    const QK = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((KK => VK.map((wK => [rK(KK, wK), {
      category: KK,
      rarity: wK
    }])))));
    QK.keys();

    function WK(KK) {
      return QK.get(KK)
    }
    const UK = "Obsidian",
      vK = ["Cobweb"],
      sK = [...["Red", "Blue", "Green", "Yellow"].map((KK => `${(0,XK.F)(KK)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", UK, ...vK];

    function jK(KK) {
      return sK.includes(KK)
    }
    var tK = iK(430);

    function RK(KK, wK) {
      const iK = WK(KK);
      if (iK) {
        const KK = WK(wK);
        if (!KK) return;
        const pK = VK.length - 1 - VK.indexOf(KK.rarity);
        return (KK.category === iK.category ? 0 : 1) * VK.length + pK
      }
      if (!jK(KK)) return;
      if (wK === KK) return 0;
      const pK = KK => jK(KK) && !vK.includes(KK) && KK !== UK;
      return pK(KK) && pK(wK) ? 1 : void 0
    }
    const cK = [...Array.from({
      length: tK.l - tK.j
    }, ((KK, wK) => tK.j + wK)), ...Array.from({
      length: tK.j
    }, ((KK, wK) => wK))];
    class PK {
      constructor(KK) {
        this.inventory = KK, this.pending = new Map
      }
      onPlace(KK) {
        var wK;
        const iK = this.inventory.selectedSlot(),
          pK = this.inventory.itemAt(iK);
        (null === pK || void 0 === pK ? void 0 : pK.name) === KK && (null !== (wK = pK.amount) && void 0 !== wK ? wK : 1) <= 1 && uK(KK) && this.pending.set(iK, KK)
      }
      onDrop(KK, wK) {
        wK < tK.j && null === this.inventory.itemAt(wK) && uK(KK) && this.refill(wK, KK)
      }
      wv() {
        const KK = [...this.pending];
        this.pending.clear();
        for (const [wK, iK] of KK) null === this.inventory.itemAt(wK) && this.refill(wK, iK)
      }
      refill(KK, wK) {
        const iK = function(KK, wK, iK, pK) {
          let aK, AK = 1 / 0;
          for (const XK of cK) {
            if (XK === wK) continue;
            const VK = pK(XK);
            if (!VK || XK < tK.j && wK !== iK) continue;
            const rK = RK(KK, VK.name);
            void 0 !== rK && rK < AK && (aK = XK, AK = rK)
          }
          return aK
        }(wK, KK, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== iK && this.inventory.swap(KK, iK)
      }
    }

    function uK(KK) {
      return !!WK(KK) || jK(KK)
    }
    var YK = iK(66079),
      qK = iK(78),
      gK = iK(1340),
      IK = iK.n(gK);
    const LK = "Lucky Clover",
      HK = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function hK(KK) {
      return HK[KK][0]
    }

    function NK(KK) {
      return VK.filter((wK => KK >= hK(wK)))
    }
    var bK = iK(438),
      CK = iK(4996),
      DK = iK(1342),
      JK = iK(1353),
      MK = iK(6118),
      OK = iK(2908),
      dK = iK(42830),
      fK = iK(1884);
    var eK = iK(3815),
      oK = iK(1969),
      FK = iK(1368);
    const ZK = {
      Basic: XK.r.whiteUiText,
      Rare: XK.r.goldUiText,
      Super: XK.r.cyanUiText
    };
    let xK = 1;

    function yK() {
      const KK = (0, CK.h)("currencyAmounts"),
        wK = null === KK || void 0 === KK ? void 0 : KK.Clovers;
      return !wK || wK.hidden ? null : (0, FK.jsx)(dK.g, {
        children: (0, FK.jsx)(zK, {
          amount: wK.amount
        })
      })
    }

    function zK(KK) {
      var wK, iK, pK;
      let {
        amount: AK
      } = KK;
      const rK = (0, DK.o)(),
        QK = (0, MK.c)(),
        [WK, UK] = (0, aK.useState)(AK),
        [vK, sK] = (0, aK.useState)(null),
        [jK, tK] = (0, aK.useState)(0),
        [RK, cK] = (0, aK.useState)([]),
        PK = (0, aK.useRef)(AK),
        uK = (0, aK.useRef)(!1),
        YK = (0, aK.useRef)(null),
        gK = (0, JK.k)(rK, bK.q.SHOP);
      (0, aK.useEffect)((() => {
        const KK = PK.current;
        if (PK.current = AK, AK <= KK || gK) return void UK(AK);
        const wK = QK || RK.length > 0 || (0, eK.b)() ? 0 : (iK = AK - KK, pK = !uK.current, iK <= 0 || !pK && iK < 40 ? 0 : Math.min(4, Math.ceil(iK / 30)));
        var iK, pK;
        if (uK.current = !0, NK(AK).length > NK(KK).length && tK(xK++), wK > 0) {
          const KK = [];
          for (let iK = 0; iK < wK; iK++) KK.push({
            id: xK++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * iK
          });
          cK((wK => [...wK, ...KK]))
        }
        const aK = wK > 0 ? 600 : 0;
        sK({
          id: xK++,
          delayMs: aK
        });
        const VK = performance.now() + aK;
        let rK = 0;
        const WK = wK => {
          const iK = XK.b.clamp((wK - VK) / 600, 0, 1);
          UK(Math.round(KK + (AK - KK) * iK)), iK < 1 && (rK = requestAnimationFrame(WK))
        };
        return rK = requestAnimationFrame(WK), () => {
          cancelAnimationFrame(rK)
        }
      }), [AK, gK]);
      const HK = function(KK) {
          var wK;
          const iK = null !== (wK = VK.find((wK => KK < hK(wK)))) && void 0 !== wK ? wK : "Super";
          return {
            rarity: iK,
            progress: XK.b.clamp(KK / hK(iK), 0, 1)
          }
        }(WK),
        CK = NK(WK).at(-1);
      return (0, FK.jsxs)(FK.Fragment, {
        children: [(0, FK.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, FK.jsxs)("div", {
            className: IK()("LuckyCloverWallet", {
              Capped: CK && "Basic" !== CK
            }),
            style: CK && {
              "--luckyTierColour": ZK[CK]
            },
            children: [(0, FK.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${HK.progress})`
              }
            }), jK > 0 && (0, FK.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(wK=null===vK||void 0===vK?void 0:vK.delayMs)&&void 0!==wK?wK:0}ms`
              }
            }, jK), (0, FK.jsx)("div", {
              ref: YK,
              className: IK()("LuckyCloverWalletIcon", vK && "Bounce"),
              style: {
                animationDelay: `${null!==(pK=null===vK||void 0===vK?void 0:vK.delayMs)&&void 0!==pK?pK:0}ms`
              },
              children: (0, FK.jsx)(OK.e, {
                itemName: LK,
                amount: 0
              })
            }, null !== (iK = null === vK || void 0 === vK ? void 0 : vK.id) && void 0 !== iK ? iK : 0), (0, FK.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: WK
            }), CK && (0, FK.jsx)(fK.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, qK.createPortal)(RK.map((KK => (0, FK.jsx)(SK, {
          flyer: KK,
          target: YK,
          onDone: () => {
            cK((wK => wK.filter((wK => wK.id !== KK.id))))
          }
        }, KK.id))), (0, oK.f)())]
      })
    }

    function SK(KK) {
      let {
        flyer: wK,
        target: iK,
        onDone: pK
      } = KK;
      const AK = (0, aK.useRef)(null);
      return (0, aK.useEffect)((() => {
        var KK;
        const aK = null === (KK = iK.current) || void 0 === KK ? void 0 : KK.getBoundingClientRect();
        if (!AK.current || !aK) return void pK();
        const {
          x: XK,
          y: VK
        } = wK, rK = XK + 140 * (Math.random() - .5), QK = VK - 30 - 40 * Math.random(), WK = AK.current.offsetWidth || aK.width, UK = aK.left + (aK.width - WK) / 2, vK = aK.top + (aK.height - WK) / 2, sK = AK.current.animate([{
          transform: `translate(${XK}px, ${VK}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${rK}px, ${QK}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${UK}px, ${vK}px) scale(${aK.width/WK})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: wK.delayMs,
          fill: "backwards"
        });
        return sK.onfinish = pK, () => {
          sK.cancel()
        }
      }), []), (0, FK.jsx)("div", {
        ref: AK,
        className: "LuckyCloverFlying",
        children: (0, FK.jsx)(OK.e, {
          itemName: LK,
          amount: 0
        })
      })
    }
    var mK = iK(29);
    const TK = "luckyGearUpgradeView",
      GK = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function EK(KK) {
      var wK;
      return null !== (wK = GK[KK.split(" ")[0]]) && void 0 !== wK ? wK : "#e07bff"
    }
    class kK {
      constructor(KK, wK) {
        this.selectedSlot = KK, this.itemAt = wK, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      BU(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [iK, pK, aK] of KK) this.rings.push({
          id: this.nextId++,
          slot: iK,
          colour: EK(aK),
          until: wK + 1200
        }), iK !== this.selectedSlot() && this.unseen.set(iK, {
          from: pK,
          to: aK
        });
        this.OU()
      }
      wv() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const wK = this.rings.filter((wK => wK.until > KK));
        let iK = wK.length !== this.rings.length;
        this.rings = wK;
        for (const [pK, {
            from: aK,
            to: AK
          }] of this.unseen) {
          const KK = this.itemAt(pK);
          (pK === this.selectedSlot() || KK !== AK && KK !== aK) && (this.unseen.delete(pK), iK = !0)
        }
        iK && this.OU()
      }
      OU() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, mK.m.OU(TK, this.view)
      }
    }
    var lK = iK(1966),
      nK = iK(66478);

    function BK(KK) {
      let {
        ring: wK
      } = KK;
      const [iK, pK] = (0, aK.useState)(null);
      return (0, aK.useLayoutEffect)((() => {
        var KK, iK;
        pK(null !== (KK = null === (iK = (0, nK.b)(wK.slot)) || void 0 === iK ? void 0 : iK.getBoundingClientRect()) && void 0 !== KK ? KK : null)
      }), [wK]), iK ? (0, FK.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: iK.left,
          top: iK.top,
          width: iK.width,
          height: iK.height,
          "--ringColour": wK.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Kw(KK) {
      let {
        slot: wK
      } = KK;
      const [iK, pK] = (0, aK.useState)(null);
      return (0, aK.useLayoutEffect)((() => {
        const KK = new MutationObserver((() => {
          aK()
        }));
        let iK = null;
        const aK = () => {
          var aK, AK;
          const XK = null !== (aK = null !== (AK = document.querySelector(".BottomMiddleElements")) && void 0 !== AK ? AK : document.querySelector(".InGameUi")) && void 0 !== aK ? aK : document.body;
          XK !== iK && (KK.disconnect(), KK.observe(XK, {
            childList: !0,
            subtree: !0
          }), iK = XK), pK((0, nK.b)(wK))
        };
        return aK(), () => {
          KK.disconnect()
        }
      }), [wK]), iK ? (0, qK.createPortal)((0, FK.jsx)("div", {
        className: "LuckyGearUnseen"
      }), iK) : null
    }

    function ww(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, lK.i)(TK, wK.getView());
      return (0, FK.jsxs)(FK.Fragment, {
        children: [iK.rings.map((KK => (0, FK.jsx)(BK, {
          ring: KK
        }, KK.id))), iK.unseenSlots.map((KK => (0, FK.jsx)(Kw, {
          slot: KK
        }, KK)))]
      })
    }
    const iw = function(KK, wK, iK, XK) {
      let VK, {
        localPlayerId: rK
      } = XK;
      const QK = new YK.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        WK = new PK({
          itemAt: KK => VK.getItemSlot(rK, KK),
          selectedSlot: () => VK.getSelectedInventorySlotI(rK),
          swap: (KK, wK) => {
            VK.swapInventorySlots(KK, wK)
          }
        }),
        UK = new kK((() => VK.getSelectedInventorySlotI(rK)), (KK => {
          var wK;
          return null === (wK = VK.getItemSlot(rK, KK)) || void 0 === wK ? void 0 : wK.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, AK.b)()
        },
        onCreate: KK => {
          VK = KK, QK.open(VK, (0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(yK), (0, aK.createElement)(ww, {
            controller: UK
          })))
        },
        onClose: () => {
          QK.close()
        },
        wv: () => {
          WK.wv(), UK.wv()
        },
        onReceivedMessageFromServer: (KK, wK) => {
          "luckyGearUpgrade" !== KK ? QK.BU(KK, wK) : UK.BU(wK)
        },
        onPlayerChangeBlock: (KK, wK, iK, pK, aK, AK) => {
          "Air" !== AK && WK.onPlace(AK)
        },
        onPlayerDropItem: (KK, wK, iK, pK) => {
          WK.onDrop(wK, pK)
        },
        onPlayerAltAction: (KK, wK, iK, aK, AK, XK) => {
          if (!XK || "Mesh" !== VK.getEntityType(XK)) return;
          const rK = VK.getEntityName(XK),
            QK = Object.values(pK).find((KK => KK.name === rK));
          QK && VK.openShop(KK, !1, QK.shopTab)
        }
      }
    }
  },
  66478: (KK, wK, iK) => {
    function pK(KK) {
      return document.querySelector(`.HotBar [data-inven-idx="${KK}"]`)
    }
    iK.d(wK, {
      b: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
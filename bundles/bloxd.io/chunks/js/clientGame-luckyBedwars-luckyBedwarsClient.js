export const id = 24;
export const ids = [24];
export const modules = {
  65821: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => LL
    });
    const EF = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var VF = yF(70),
      UF = yF(65324),
      ZF = yF(439);
    const pF = ["Basic", "Rare", "Super"];

    function uF(FF, LF) {
      return `${"Basic"===LF?"":`${LF} `}${"Simple"===FF?"":`${FF} `}Lucky Block`
    }
    const HF = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((FF => pF.map((LF => [uF(FF, LF), {
      category: FF,
      rarity: LF
    }])))));
    HF.keys();

    function NF(FF) {
      return HF.get(FF)
    }
    const rF = "Obsidian",
      AF = ["Cobweb"],
      CF = [...["Red", "Blue", "Green", "Yellow"].map((FF => `${(0,ZF.G)(FF)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", rF, ...AF];

    function JF(FF) {
      return CF.includes(FF)
    }
    var GF = yF(698);

    function eF(FF, LF) {
      const yF = NF(FF);
      if (yF) {
        const FF = NF(LF);
        if (!FF) return;
        const EF = pF.length - 1 - pF.indexOf(FF.rarity);
        return (FF.category === yF.category ? 0 : 1) * pF.length + EF
      }
      if (!JF(FF)) return;
      if (LF === FF) return 0;
      const EF = FF => JF(FF) && !AF.includes(FF) && FF !== rF;
      return EF(FF) && EF(LF) ? 1 : void 0
    }
    const bF = [...Array.from({
      length: GF.r - GF.n
    }, ((FF, LF) => GF.n + LF)), ...Array.from({
      length: GF.n
    }, ((FF, LF) => LF))];
    class vF {
      constructor(FF) {
        this.inventory = FF, this.pending = new Map
      }
      onPlace(FF) {
        var LF;
        const yF = this.inventory.selectedSlot(),
          EF = this.inventory.itemAt(yF);
        (null === EF || void 0 === EF ? void 0 : EF.name) === FF && (null !== (LF = EF.amount) && void 0 !== LF ? LF : 1) <= 1 && QF(FF) && this.pending.set(yF, FF)
      }
      onDrop(FF, LF) {
        LF < GF.n && null === this.inventory.itemAt(LF) && QF(FF) && this.refill(LF, FF)
      }
      Kr() {
        const FF = [...this.pending];
        this.pending.clear();
        for (const [LF, yF] of FF) null === this.inventory.itemAt(LF) && this.refill(LF, yF)
      }
      refill(FF, LF) {
        const yF = function(FF, LF, yF, EF) {
          let VF, UF = 1 / 0;
          for (const ZF of bF) {
            if (ZF === LF) continue;
            const pF = EF(ZF);
            if (!pF || ZF < GF.n && LF !== yF) continue;
            const uF = eF(FF, pF.name);
            void 0 !== uF && uF < UF && (VF = ZF, UF = uF)
          }
          return VF
        }(LF, FF, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== yF && this.inventory.swap(FF, yF)
      }
    }

    function QF(FF) {
      return !!NF(FF) || JF(FF)
    }
    var MF = yF(65333),
      wF = yF(87),
      aF = yF(1302),
      RF = yF.n(aF);
    const qF = "Lucky Clover",
      gF = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function fF(FF) {
      return gF[FF][0]
    }

    function tF(FF) {
      return pF.filter((LF => FF >= fF(LF)))
    }
    var XF = yF(430),
      kF = yF(4224),
      PF = yF(1309),
      nF = yF(1325),
      IF = yF(5369),
      DF = yF(2783),
      WF = yF(42453),
      KF = yF(1824);
    var cF = yF(4492),
      mF = yF(1343);
    const hF = {
      Basic: ZF.u.whiteUiText,
      Rare: ZF.u.goldUiText,
      Super: ZF.u.cyanUiText
    };
    let zF = 1;

    function BF() {
      const FF = (0, kF.j)("currencyAmounts"),
        LF = null === FF || void 0 === FF ? void 0 : FF.Clovers;
      return !LF || LF.hidden ? null : (0, mF.jsx)(WF.f, {
        children: (0, mF.jsx)(oF, {
          amount: LF.amount
        })
      })
    }

    function oF(FF) {
      var LF, yF, EF;
      let {
        amount: UF
      } = FF;
      const uF = (0, PF.l)(),
        HF = (0, IF.c)(),
        [NF, rF] = (0, VF.useState)(UF),
        [AF, CF] = (0, VF.useState)(null),
        [JF, GF] = (0, VF.useState)(0),
        [eF, bF] = (0, VF.useState)([]),
        vF = (0, VF.useRef)(UF),
        QF = (0, VF.useRef)(!1),
        MF = (0, VF.useRef)(null),
        aF = (0, nF.j)(uF, XF.m.SHOP);
      (0, VF.useEffect)((() => {
        const FF = vF.current;
        if (vF.current = UF, UF <= FF || aF) return void rF(UF);
        const LF = HF || eF.length > 0 || (0, cF.b)() ? 0 : (yF = UF - FF, EF = !QF.current, yF <= 0 || !EF && yF < 40 ? 0 : Math.min(4, Math.ceil(yF / 30)));
        var yF, EF;
        if (QF.current = !0, tF(UF).length > tF(FF).length && GF(zF++), LF > 0) {
          const FF = [];
          for (let yF = 0; yF < LF; yF++) FF.push({
            id: zF++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * yF
          });
          bF((LF => [...LF, ...FF]))
        }
        const VF = LF > 0 ? 600 : 0;
        CF({
          id: zF++,
          delayMs: VF
        });
        const pF = performance.now() + VF;
        let uF = 0;
        const NF = LF => {
          const yF = ZF.b.clamp((LF - pF) / 600, 0, 1);
          rF(Math.round(FF + (UF - FF) * yF)), yF < 1 && (uF = requestAnimationFrame(NF))
        };
        return uF = requestAnimationFrame(NF), () => {
          cancelAnimationFrame(uF)
        }
      }), [UF, aF]);
      const gF = function(FF) {
          var LF;
          const yF = null !== (LF = pF.find((LF => FF < fF(LF)))) && void 0 !== LF ? LF : "Super";
          return {
            rarity: yF,
            progress: ZF.b.clamp(FF / fF(yF), 0, 1)
          }
        }(NF),
        kF = tF(NF).at(-1);
      return (0, mF.jsxs)(mF.Fragment, {
        children: [(0, mF.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, mF.jsxs)("div", {
            className: RF()("LuckyCloverWallet", {
              Capped: kF && "Basic" !== kF
            }),
            style: kF && {
              "--luckyTierColour": hF[kF]
            },
            children: [(0, mF.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${gF.progress})`
              }
            }), JF > 0 && (0, mF.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(LF=null===AF||void 0===AF?void 0:AF.delayMs)&&void 0!==LF?LF:0}ms`
              }
            }, JF), (0, mF.jsx)("div", {
              ref: MF,
              className: RF()("LuckyCloverWalletIcon", AF && "Bounce"),
              style: {
                animationDelay: `${null!==(EF=null===AF||void 0===AF?void 0:AF.delayMs)&&void 0!==EF?EF:0}ms`
              },
              children: (0, mF.jsx)(DF.d, {
                itemName: qF,
                amount: 0
              })
            }, null !== (yF = null === AF || void 0 === AF ? void 0 : AF.id) && void 0 !== yF ? yF : 0), (0, mF.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: NF
            }), kF && (0, mF.jsx)(KF.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, wF.createPortal)(eF.map((FF => (0, mF.jsx)(sF, {
          flyer: FF,
          target: MF,
          onDone: () => {
            bF((LF => LF.filter((LF => LF.id !== FF.id))))
          }
        }, FF.id))), document.body)]
      })
    }

    function sF(FF) {
      let {
        flyer: LF,
        target: yF,
        onDone: EF
      } = FF;
      const UF = (0, VF.useRef)(null);
      return (0, VF.useEffect)((() => {
        var FF;
        const VF = null === (FF = yF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (!UF.current || !VF) return void EF();
        const {
          x: ZF,
          y: pF
        } = LF, uF = ZF + 140 * (Math.random() - .5), HF = pF - 30 - 40 * Math.random(), NF = UF.current.offsetWidth || VF.width, rF = VF.left + (VF.width - NF) / 2, AF = VF.top + (VF.height - NF) / 2, CF = UF.current.animate([{
          transform: `translate(${ZF}px, ${pF}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${uF}px, ${HF}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${rF}px, ${AF}px) scale(${VF.width/NF})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: LF.delayMs,
          fill: "backwards"
        });
        return CF.onfinish = EF, () => {
          CF.cancel()
        }
      }), []), (0, mF.jsx)("div", {
        ref: UF,
        className: "LuckyCloverFlying",
        children: (0, mF.jsx)(DF.d, {
          itemName: qF,
          amount: 0
        })
      })
    }
    var SF = yF(22);
    const lF = "luckyGearUpgradeView",
      OF = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function jF(FF) {
      var LF;
      return null !== (LF = OF[FF.split(" ")[0]]) && void 0 !== LF ? LF : "#e07bff"
    }
    class YF {
      constructor(FF, LF) {
        this.selectedSlot = FF, this.itemAt = LF, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Ir(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [yF, EF, VF] of FF) this.rings.push({
          id: this.nextId++,
          slot: yF,
          colour: jF(VF),
          until: LF + 1200
        }), yF !== this.selectedSlot() && this.unseen.set(yF, {
          from: EF,
          to: VF
        });
        this.Hr()
      }
      Kr() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const LF = this.rings.filter((LF => LF.until > FF));
        let yF = LF.length !== this.rings.length;
        this.rings = LF;
        for (const [EF, {
            from: VF,
            to: UF
          }] of this.unseen) {
          const FF = this.itemAt(EF);
          (EF === this.selectedSlot() || FF !== UF && FF !== VF) && (this.unseen.delete(EF), yF = !0)
        }
        yF && this.Hr()
      }
      Hr() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, SF.j.Hr(lF, this.view)
      }
    }
    var xF = yF(1920),
      TF = yF(65714);

    function iF(FF) {
      let {
        ring: LF
      } = FF;
      const [yF, EF] = (0, VF.useState)(null);
      return (0, VF.useLayoutEffect)((() => {
        var FF, yF;
        EF(null !== (FF = null === (yF = (0, TF.c)(LF.slot)) || void 0 === yF ? void 0 : yF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
      }), [LF]), yF ? (0, mF.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: yF.left,
          top: yF.top,
          width: yF.width,
          height: yF.height,
          "--ringColour": LF.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function dF(FF) {
      let {
        slot: LF
      } = FF;
      const [yF, EF] = (0, VF.useState)(null);
      return (0, VF.useLayoutEffect)((() => {
        const FF = new MutationObserver((() => {
          VF()
        }));
        let yF = null;
        const VF = () => {
          var VF, UF;
          const ZF = null !== (VF = null !== (UF = document.querySelector(".BottomMiddleElements")) && void 0 !== UF ? UF : document.querySelector(".InGameUi")) && void 0 !== VF ? VF : document.body;
          ZF !== yF && (FF.disconnect(), FF.observe(ZF, {
            childList: !0,
            subtree: !0
          }), yF = ZF), EF((0, TF.c)(LF))
        };
        return VF(), () => {
          FF.disconnect()
        }
      }), [LF]), yF ? (0, wF.createPortal)((0, mF.jsx)("div", {
        className: "LuckyGearUnseen"
      }), yF) : null
    }

    function FL(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, xF.g)(lF, LF.getView());
      return (0, mF.jsxs)(mF.Fragment, {
        children: [yF.rings.map((FF => (0, mF.jsx)(iF, {
          ring: FF
        }, FF.id))), yF.unseenSlots.map((FF => (0, mF.jsx)(dF, {
          slot: FF
        }, FF)))]
      })
    }
    const LL = function(FF, LF, yF, ZF) {
      let pF, {
        localPlayerId: uF
      } = ZF;
      const HF = new MF.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        NF = new vF({
          itemAt: FF => pF.getItemSlot(uF, FF),
          selectedSlot: () => pF.getSelectedInventorySlotI(uF),
          swap: (FF, LF) => {
            pF.swapInventorySlots(FF, LF)
          }
        }),
        rF = new YF((() => pF.getSelectedInventorySlotI(uF)), (FF => {
          var LF;
          return null === (LF = pF.getItemSlot(uF, FF)) || void 0 === LF ? void 0 : LF.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, UF.d)()
        },
        onCreate: FF => {
          pF = FF, HF.open(pF, (0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(BF), (0, VF.createElement)(FL, {
            controller: rF
          })))
        },
        onClose: () => {
          HF.close()
        },
        Kr: () => {
          NF.Kr(), rF.Kr()
        },
        onReceivedMessageFromServer: (FF, LF) => {
          "luckyGearUpgrade" !== FF ? HF.Ir(FF, LF) : rF.Ir(LF)
        },
        onPlayerChangeBlock: (FF, LF, yF, EF, VF, UF) => {
          "Air" !== UF && NF.onPlace(UF)
        },
        onPlayerDropItem: (FF, LF, yF, EF) => {
          NF.onDrop(LF, EF)
        },
        onPlayerAltAction: (FF, LF, yF, VF, UF, ZF) => {
          if (!ZF || "Mesh" !== pF.getEntityType(ZF)) return;
          const uF = pF.getEntityName(ZF),
            HF = Object.values(EF).find((FF => FF.name === uF));
          HF && pF.openShop(FF, !1, HF.shopTab)
        }
      }
    }
  },
  65714: (FF, LF, yF) => {
    function EF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    yF.d(LF, {
      c: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
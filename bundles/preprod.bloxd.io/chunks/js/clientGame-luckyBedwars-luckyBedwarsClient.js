export const id = 24;
export const ids = [24];
export const modules = {
  65734: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => GG
    });
    const kV = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var iV = FV(76),
      lV = FV(65248),
      fV = FV(169);
    const KV = ["Basic", "Rare", "Super"];

    function yV(VV, GV) {
      return `${"Basic"===GV?"":`${GV} `}${"Simple"===VV?"":`${VV} `}Lucky Block`
    }
    const IV = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((VV => KV.map((GV => [yV(VV, GV), {
      category: VV,
      rarity: GV
    }])))));
    IV.keys();

    function dV(VV) {
      return IV.get(VV)
    }
    const XV = "Obsidian",
      MV = ["Cobweb"],
      LV = [...["Red", "Blue", "Green", "Yellow"].map((VV => `${(0,fV.E)(VV)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", XV, ...MV];

    function jV(VV) {
      return LV.includes(VV)
    }
    var RV = FV(472);

    function eV(VV, GV) {
      const FV = dV(VV);
      if (FV) {
        const VV = dV(GV);
        if (!VV) return;
        const kV = KV.length - 1 - KV.indexOf(VV.rarity);
        return (VV.category === FV.category ? 0 : 1) * KV.length + kV
      }
      if (!jV(VV)) return;
      if (GV === VV) return 0;
      const kV = VV => jV(VV) && !MV.includes(VV) && VV !== XV;
      return kV(VV) && kV(GV) ? 1 : void 0
    }
    const gV = [...Array.from({
      length: RV.m - RV.i
    }, ((VV, GV) => RV.i + GV)), ...Array.from({
      length: RV.i
    }, ((VV, GV) => GV))];
    class YV {
      constructor(VV) {
        this.inventory = VV, this.pending = new Map
      }
      onPlace(VV) {
        var GV;
        const FV = this.inventory.selectedSlot(),
          kV = this.inventory.itemAt(FV);
        (null === kV || void 0 === kV ? void 0 : kV.name) === VV && (null !== (GV = kV.amount) && void 0 !== GV ? GV : 1) <= 1 && wV(VV) && this.pending.set(FV, VV)
      }
      onDrop(VV, GV) {
        GV < RV.i && null === this.inventory.itemAt(GV) && wV(VV) && this.refill(GV, VV)
      }
      PX() {
        const VV = [...this.pending];
        this.pending.clear();
        for (const [GV, FV] of VV) null === this.inventory.itemAt(GV) && this.refill(GV, FV)
      }
      refill(VV, GV) {
        const FV = function(VV, GV, FV, kV) {
          let iV, lV = 1 / 0;
          for (const fV of gV) {
            if (fV === GV) continue;
            const KV = kV(fV);
            if (!KV || fV < RV.i && GV !== FV) continue;
            const yV = eV(VV, KV.name);
            void 0 !== yV && yV < lV && (iV = fV, lV = yV)
          }
          return iV
        }(GV, VV, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== FV && this.inventory.swap(VV, FV)
      }
    }

    function wV(VV) {
      return !!dV(VV) || jV(VV)
    }
    var oV = FV(65257),
      OV = FV(89),
      tV = FV(1414),
      qV = FV.n(tV);
    const AV = "Lucky Clover",
      TV = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function cV(VV) {
      return TV[VV][0]
    }

    function pV(VV) {
      return KV.filter((GV => VV >= cV(GV)))
    }
    var aV = FV(481),
      BV = FV(4304),
      mV = FV(1422),
      DV = FV(1428),
      CV = FV(5400),
      UV = FV(2812),
      JV = FV(42367),
      EV = FV(1897);
    var uV = FV(4576),
      rV = FV(1444);
    const ZV = {
      Basic: fV.s.whiteUiText,
      Rare: fV.s.goldUiText,
      Super: fV.s.cyanUiText
    };
    let WV = 1;

    function vV() {
      const VV = (0, BV.l)("currencyAmounts"),
        GV = null === VV || void 0 === VV ? void 0 : VV.Clovers;
      return !GV || GV.hidden ? null : (0, rV.jsx)(JV.f, {
        children: (0, rV.jsx)(SV, {
          amount: GV.amount
        })
      })
    }

    function SV(VV) {
      var GV, FV, kV;
      let {
        amount: lV
      } = VV;
      const yV = (0, mV.k)(),
        IV = (0, CV.d)(),
        [dV, XV] = (0, iV.useState)(lV),
        [MV, LV] = (0, iV.useState)(null),
        [jV, RV] = (0, iV.useState)(0),
        [eV, gV] = (0, iV.useState)([]),
        YV = (0, iV.useRef)(lV),
        wV = (0, iV.useRef)(!1),
        oV = (0, iV.useRef)(null),
        tV = (0, DV.l)(yV, aV.j.SHOP);
      (0, iV.useEffect)((() => {
        const VV = YV.current;
        if (YV.current = lV, lV <= VV || tV) return void XV(lV);
        const GV = IV || eV.length > 0 || (0, uV.e)() ? 0 : (FV = lV - VV, kV = !wV.current, FV <= 0 || !kV && FV < 40 ? 0 : Math.min(4, Math.ceil(FV / 30)));
        var FV, kV;
        if (wV.current = !0, pV(lV).length > pV(VV).length && RV(WV++), GV > 0) {
          const VV = [];
          for (let FV = 0; FV < GV; FV++) VV.push({
            id: WV++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * FV
          });
          gV((GV => [...GV, ...VV]))
        }
        const iV = GV > 0 ? 600 : 0;
        LV({
          id: WV++,
          delayMs: iV
        });
        const KV = performance.now() + iV;
        let yV = 0;
        const dV = GV => {
          const FV = fV.b.clamp((GV - KV) / 600, 0, 1);
          XV(Math.round(VV + (lV - VV) * FV)), FV < 1 && (yV = requestAnimationFrame(dV))
        };
        return yV = requestAnimationFrame(dV), () => {
          cancelAnimationFrame(yV)
        }
      }), [lV, tV]);
      const TV = function(VV) {
          var GV;
          const FV = null !== (GV = KV.find((GV => VV < cV(GV)))) && void 0 !== GV ? GV : "Super";
          return {
            rarity: FV,
            progress: fV.b.clamp(VV / cV(FV), 0, 1)
          }
        }(dV),
        BV = pV(dV).at(-1);
      return (0, rV.jsxs)(rV.Fragment, {
        children: [(0, rV.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, rV.jsxs)("div", {
            className: qV()("LuckyCloverWallet", {
              Capped: BV && "Basic" !== BV
            }),
            style: BV && {
              "--luckyTierColour": ZV[BV]
            },
            children: [(0, rV.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${TV.progress})`
              }
            }), jV > 0 && (0, rV.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(GV=null===MV||void 0===MV?void 0:MV.delayMs)&&void 0!==GV?GV:0}ms`
              }
            }, jV), (0, rV.jsx)("div", {
              ref: oV,
              className: qV()("LuckyCloverWalletIcon", MV && "Bounce"),
              style: {
                animationDelay: `${null!==(kV=null===MV||void 0===MV?void 0:MV.delayMs)&&void 0!==kV?kV:0}ms`
              },
              children: (0, rV.jsx)(UV.e, {
                itemName: AV,
                amount: 0
              })
            }, null !== (FV = null === MV || void 0 === MV ? void 0 : MV.id) && void 0 !== FV ? FV : 0), (0, rV.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: dV
            }), BV && (0, rV.jsx)(EV.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, OV.createPortal)(eV.map((VV => (0, rV.jsx)(PV, {
          flyer: VV,
          target: oV,
          onDone: () => {
            gV((GV => GV.filter((GV => GV.id !== VV.id))))
          }
        }, VV.id))), document.body)]
      })
    }

    function PV(VV) {
      let {
        flyer: GV,
        target: FV,
        onDone: kV
      } = VV;
      const lV = (0, iV.useRef)(null);
      return (0, iV.useEffect)((() => {
        var VV;
        const iV = null === (VV = FV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
        if (!lV.current || !iV) return void kV();
        const {
          x: fV,
          y: KV
        } = GV, yV = fV + 140 * (Math.random() - .5), IV = KV - 30 - 40 * Math.random(), dV = lV.current.offsetWidth || iV.width, XV = iV.left + (iV.width - dV) / 2, MV = iV.top + (iV.height - dV) / 2, LV = lV.current.animate([{
          transform: `translate(${fV}px, ${KV}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${yV}px, ${IV}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${XV}px, ${MV}px) scale(${iV.width/dV})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: GV.delayMs,
          fill: "backwards"
        });
        return LV.onfinish = kV, () => {
          LV.cancel()
        }
      }), []), (0, rV.jsx)("div", {
        ref: lV,
        className: "LuckyCloverFlying",
        children: (0, rV.jsx)(UV.e, {
          itemName: AV,
          amount: 0
        })
      })
    }
    var HV = FV(27);
    const nV = "luckyGearUpgradeView",
      xV = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function sV(VV) {
      var GV;
      return null !== (GV = xV[VV.split(" ")[0]]) && void 0 !== GV ? GV : "#e07bff"
    }
    class NV {
      constructor(VV, GV) {
        this.selectedSlot = VV, this.itemAt = GV, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      WX(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [FV, kV, iV] of VV) this.rings.push({
          id: this.nextId++,
          slot: FV,
          colour: sV(iV),
          until: GV + 1200
        }), FV !== this.selectedSlot() && this.unseen.set(FV, {
          from: kV,
          to: iV
        });
        this.wX()
      }
      PX() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const GV = this.rings.filter((GV => GV.until > VV));
        let FV = GV.length !== this.rings.length;
        this.rings = GV;
        for (const [kV, {
            from: iV,
            to: lV
          }] of this.unseen) {
          const VV = this.itemAt(kV);
          (kV === this.selectedSlot() || VV !== lV && VV !== iV) && (this.unseen.delete(kV), FV = !0)
        }
        FV && this.wX()
      }
      wX() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, HV.i.wX(nV, this.view)
      }
    }
    var zV = FV(1966),
      bV = FV(65657);

    function hV(VV) {
      let {
        ring: GV
      } = VV;
      const [FV, kV] = (0, iV.useState)(null);
      return (0, iV.useLayoutEffect)((() => {
        var VV, FV;
        kV(null !== (VV = null === (FV = (0, bV.e)(GV.slot)) || void 0 === FV ? void 0 : FV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
      }), [GV]), FV ? (0, rV.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: FV.left,
          top: FV.top,
          width: FV.width,
          height: FV.height,
          "--ringColour": GV.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function QV(VV) {
      let {
        slot: GV
      } = VV;
      const [FV, kV] = (0, iV.useState)(null);
      return (0, iV.useLayoutEffect)((() => {
        const VV = new MutationObserver((() => {
          iV()
        }));
        let FV = null;
        const iV = () => {
          var iV, lV;
          const fV = null !== (iV = null !== (lV = document.querySelector(".BottomMiddleElements")) && void 0 !== lV ? lV : document.querySelector(".InGameUi")) && void 0 !== iV ? iV : document.body;
          fV !== FV && (VV.disconnect(), VV.observe(fV, {
            childList: !0,
            subtree: !0
          }), FV = fV), kV((0, bV.e)(GV))
        };
        return iV(), () => {
          VV.disconnect()
        }
      }), [GV]), FV ? (0, OV.createPortal)((0, rV.jsx)("div", {
        className: "LuckyGearUnseen"
      }), FV) : null
    }

    function VG(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, zV.f)(nV, GV.getView());
      return (0, rV.jsxs)(rV.Fragment, {
        children: [FV.rings.map((VV => (0, rV.jsx)(hV, {
          ring: VV
        }, VV.id))), FV.unseenSlots.map((VV => (0, rV.jsx)(QV, {
          slot: VV
        }, VV)))]
      })
    }
    const GG = function(VV, GV, FV, fV) {
      let KV, {
        localPlayerId: yV
      } = fV;
      const IV = new oV.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        dV = new YV({
          itemAt: VV => KV.getItemSlot(yV, VV),
          selectedSlot: () => KV.getSelectedInventorySlotI(yV),
          swap: (VV, GV) => {
            KV.swapInventorySlots(VV, GV)
          }
        }),
        XV = new NV((() => KV.getSelectedInventorySlotI(yV)), (VV => {
          var GV;
          return null === (GV = KV.getItemSlot(yV, VV)) || void 0 === GV ? void 0 : GV.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, lV.d)()
        },
        onCreate: VV => {
          KV = VV, IV.open(KV, (0, iV.createElement)(iV.Fragment, null, (0, iV.createElement)(vV), (0, iV.createElement)(VG, {
            controller: XV
          })))
        },
        onClose: () => {
          IV.close()
        },
        PX: () => {
          dV.PX(), XV.PX()
        },
        onReceivedMessageFromServer: (VV, GV) => {
          "luckyGearUpgrade" !== VV ? IV.WX(VV, GV) : XV.WX(GV)
        },
        onPlayerChangeBlock: (VV, GV, FV, kV, iV, lV) => {
          "Air" !== lV && dV.onPlace(lV)
        },
        onPlayerDropItem: (VV, GV, FV, kV) => {
          dV.onDrop(GV, kV)
        },
        onPlayerAltAction: (VV, GV, FV, iV, lV, fV) => {
          if (!fV || "Mesh" !== KV.getEntityType(fV)) return;
          const yV = KV.getEntityName(fV),
            IV = Object.values(kV).find((VV => VV.name === yV));
          IV && KV.openShop(VV, !1, IV.shopTab)
        }
      }
    }
  },
  65657: (VV, GV, FV) => {
    function kV(VV) {
      return document.querySelector(`.HotBar [data-inven-idx="${VV}"]`)
    }
    FV.d(GV, {
      e: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
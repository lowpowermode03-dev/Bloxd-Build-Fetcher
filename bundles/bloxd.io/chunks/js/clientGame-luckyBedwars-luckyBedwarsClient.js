export const id = 24;
export const ids = [24];
export const modules = {
  66131: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => sd
    });
    const sw = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Kw = xw(66),
      ow = xw(65670),
      vw = xw(161);
    const Ow = ["Basic", "Rare", "Super"];

    function Ww(ww, dw) {
      return `${"Basic"===dw?"":`${dw} `}${"Simple"===ww?"":`${ww} `}Lucky Block`
    }
    const Sw = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ww => Ow.map((dw => [Ww(ww, dw), {
      category: ww,
      rarity: dw
    }])))));
    Sw.keys();

    function Cw(ww) {
      return Sw.get(ww)
    }
    const Hw = "Obsidian",
      bw = ["Cobweb"],
      mw = [...["Red", "Blue", "Green", "Yellow"].map((ww => `${(0,vw.L)(ww)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Hw, ...bw];

    function Dw(ww) {
      return mw.includes(ww)
    }
    var Yw = xw(476);

    function tw(ww, dw) {
      const xw = Cw(ww);
      if (xw) {
        const ww = Cw(dw);
        if (!ww) return;
        const sw = Ow.length - 1 - Ow.indexOf(ww.rarity);
        return (ww.category === xw.category ? 0 : 1) * Ow.length + sw
      }
      if (!Dw(ww)) return;
      if (dw === ww) return 0;
      const sw = ww => Dw(ww) && !bw.includes(ww) && ww !== Hw;
      return sw(ww) && sw(dw) ? 1 : void 0
    }
    const Mw = [...Array.from({
      length: Yw.o - Yw.m
    }, ((ww, dw) => Yw.m + dw)), ...Array.from({
      length: Yw.m
    }, ((ww, dw) => dw))];
    class nw {
      constructor(ww) {
        this.inventory = ww, this.pending = new Map
      }
      onPlace(ww) {
        var dw;
        const xw = this.inventory.selectedSlot(),
          sw = this.inventory.itemAt(xw);
        (null === sw || void 0 === sw ? void 0 : sw.name) === ww && (null !== (dw = sw.amount) && void 0 !== dw ? dw : 1) <= 1 && Vw(ww) && this.pending.set(xw, ww)
      }
      onDrop(ww, dw) {
        dw < Yw.m && null === this.inventory.itemAt(dw) && Vw(ww) && this.refill(dw, ww)
      }
      rb() {
        const ww = [...this.pending];
        this.pending.clear();
        for (const [dw, xw] of ww) null === this.inventory.itemAt(dw) && this.refill(dw, xw)
      }
      refill(ww, dw) {
        const xw = function(ww, dw, xw, sw) {
          let Kw, ow = 1 / 0;
          for (const vw of Mw) {
            if (vw === dw) continue;
            const Ow = sw(vw);
            if (!Ow || vw < Yw.m && dw !== xw) continue;
            const Ww = tw(ww, Ow.name);
            void 0 !== Ww && Ww < ow && (Kw = vw, ow = Ww)
          }
          return Kw
        }(dw, ww, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== xw && this.inventory.swap(ww, xw)
      }
    }

    function Vw(ww) {
      return !!Cw(ww) || Dw(ww)
    }
    var Iw = xw(65672),
      Nw = xw(77),
      Pw = xw(1412),
      yw = xw.n(Pw);
    const Ew = "Lucky Clover",
      fw = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Jw(ww) {
      return fw[ww][0]
    }

    function pw(ww) {
      return Ow.filter((dw => ww >= Jw(dw)))
    }
    var Tw = xw(486),
      Uw = xw(4993),
      iw = xw(1417),
      aw = xw(1428),
      Aw = xw(6077),
      jw = xw(2991),
      hw = xw(42888),
      qw = xw(1943);
    var uw = xw(3823),
      rw = xw(2044),
      lw = xw(1446);
    const kw = {
      Basic: vw.w.whiteUiText,
      Rare: vw.w.goldUiText,
      Super: vw.w.cyanUiText
    };
    let Qw = 1;

    function Rw() {
      const ww = (0, Uw.l)("currencyAmounts"),
        dw = null === ww || void 0 === ww ? void 0 : ww.Clovers;
      return !dw || dw.hidden ? null : (0, lw.jsx)(hw.h, {
        children: (0, lw.jsx)(zw, {
          amount: dw.amount
        })
      })
    }

    function zw(ww) {
      var dw, xw, sw;
      let {
        amount: ow
      } = ww;
      const Ww = (0, iw.o)(),
        Sw = (0, Aw.b)(),
        [Cw, Hw] = (0, Kw.useState)(ow),
        [bw, mw] = (0, Kw.useState)(null),
        [Dw, Yw] = (0, Kw.useState)(0),
        [tw, Mw] = (0, Kw.useState)([]),
        nw = (0, Kw.useRef)(ow),
        Vw = (0, Kw.useRef)(!1),
        Iw = (0, Kw.useRef)(null),
        Pw = (0, aw.r)(Ww, Tw.r.SHOP);
      (0, Kw.useEffect)((() => {
        const ww = nw.current;
        if (nw.current = ow, ow <= ww || Pw) return void Hw(ow);
        const dw = Sw || tw.length > 0 || (0, uw.b)() ? 0 : (xw = ow - ww, sw = !Vw.current, xw <= 0 || !sw && xw < 40 ? 0 : Math.min(4, Math.ceil(xw / 30)));
        var xw, sw;
        if (Vw.current = !0, pw(ow).length > pw(ww).length && Yw(Qw++), dw > 0) {
          const ww = [];
          for (let xw = 0; xw < dw; xw++) ww.push({
            id: Qw++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * xw
          });
          Mw((dw => [...dw, ...ww]))
        }
        const Kw = dw > 0 ? 600 : 0;
        mw({
          id: Qw++,
          delayMs: Kw
        });
        const Ow = performance.now() + Kw;
        let Ww = 0;
        const Cw = dw => {
          const xw = vw.d.clamp((dw - Ow) / 600, 0, 1);
          Hw(Math.round(ww + (ow - ww) * xw)), xw < 1 && (Ww = requestAnimationFrame(Cw))
        };
        return Ww = requestAnimationFrame(Cw), () => {
          cancelAnimationFrame(Ww)
        }
      }), [ow, Pw]);
      const fw = function(ww) {
          var dw;
          const xw = null !== (dw = Ow.find((dw => ww < Jw(dw)))) && void 0 !== dw ? dw : "Super";
          return {
            rarity: xw,
            progress: vw.d.clamp(ww / Jw(xw), 0, 1)
          }
        }(Cw),
        Uw = pw(Cw).at(-1);
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, lw.jsxs)("div", {
            className: yw()("LuckyCloverWallet", {
              Capped: Uw && "Basic" !== Uw
            }),
            style: Uw && {
              "--luckyTierColour": kw[Uw]
            },
            children: [(0, lw.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${fw.progress})`
              }
            }), Dw > 0 && (0, lw.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(dw=null===bw||void 0===bw?void 0:bw.delayMs)&&void 0!==dw?dw:0}ms`
              }
            }, Dw), (0, lw.jsx)("div", {
              ref: Iw,
              className: yw()("LuckyCloverWalletIcon", bw && "Bounce"),
              style: {
                animationDelay: `${null!==(sw=null===bw||void 0===bw?void 0:bw.delayMs)&&void 0!==sw?sw:0}ms`
              },
              children: (0, lw.jsx)(jw.e, {
                itemName: Ew,
                amount: 0
              })
            }, null !== (xw = null === bw || void 0 === bw ? void 0 : bw.id) && void 0 !== xw ? xw : 0), (0, lw.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Cw
            }), Uw && (0, lw.jsx)(qw.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Nw.createPortal)(tw.map((ww => (0, lw.jsx)(ew, {
          flyer: ww,
          target: Iw,
          onDone: () => {
            Mw((dw => dw.filter((dw => dw.id !== ww.id))))
          }
        }, ww.id))), (0, rw.d)())]
      })
    }

    function ew(ww) {
      let {
        flyer: dw,
        target: xw,
        onDone: sw
      } = ww;
      const ow = (0, Kw.useRef)(null);
      return (0, Kw.useEffect)((() => {
        var ww;
        const Kw = null === (ww = xw.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        if (!ow.current || !Kw) return void sw();
        const {
          x: vw,
          y: Ow
        } = dw, Ww = vw + 140 * (Math.random() - .5), Sw = Ow - 30 - 40 * Math.random(), Cw = ow.current.offsetWidth || Kw.width, Hw = Kw.left + (Kw.width - Cw) / 2, bw = Kw.top + (Kw.height - Cw) / 2, mw = ow.current.animate([{
          transform: `translate(${vw}px, ${Ow}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Ww}px, ${Sw}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Hw}px, ${bw}px) scale(${Kw.width/Cw})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: dw.delayMs,
          fill: "backwards"
        });
        return mw.onfinish = sw, () => {
          mw.cancel()
        }
      }), []), (0, lw.jsx)("div", {
        ref: ow,
        className: "LuckyCloverFlying",
        children: (0, lw.jsx)(jw.e, {
          itemName: Ew,
          amount: 0
        })
      })
    }
    var Gw = xw(17);
    const Fw = "luckyGearUpgradeView",
      Zw = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Xw(ww) {
      var dw;
      return null !== (dw = Zw[ww.split(" ")[0]]) && void 0 !== dw ? dw : "#e07bff"
    }
    class Bw {
      constructor(ww, dw) {
        this.selectedSlot = ww, this.itemAt = dw, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      qb(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [xw, sw, Kw] of ww) this.rings.push({
          id: this.nextId++,
          slot: xw,
          colour: Xw(Kw),
          until: dw + 1200
        }), xw !== this.selectedSlot() && this.unseen.set(xw, {
          from: sw,
          to: Kw
        });
        this.Mb()
      }
      rb() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const dw = this.rings.filter((dw => dw.until > ww));
        let xw = dw.length !== this.rings.length;
        this.rings = dw;
        for (const [sw, {
            from: Kw,
            to: ow
          }] of this.unseen) {
          const ww = this.itemAt(sw);
          (sw === this.selectedSlot() || ww !== ow && ww !== Kw) && (this.unseen.delete(sw), xw = !0)
        }
        xw && this.Mb()
      }
      Mb() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Gw.m.Mb(Fw, this.view)
      }
    }
    var Lw = xw(2038),
      gw = xw(66060);

    function wd(ww) {
      let {
        ring: dw
      } = ww;
      const [xw, sw] = (0, Kw.useState)(null);
      return (0, Kw.useLayoutEffect)((() => {
        var ww, xw;
        sw(null !== (ww = null === (xw = (0, gw.c)(dw.slot)) || void 0 === xw ? void 0 : xw.getBoundingClientRect()) && void 0 !== ww ? ww : null)
      }), [dw]), xw ? (0, lw.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: xw.left,
          top: xw.top,
          width: xw.width,
          height: xw.height,
          "--ringColour": dw.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function dd(ww) {
      let {
        slot: dw
      } = ww;
      const [xw, sw] = (0, Kw.useState)(null);
      return (0, Kw.useLayoutEffect)((() => {
        const ww = new MutationObserver((() => {
          Kw()
        }));
        let xw = null;
        const Kw = () => {
          var Kw, ow;
          const vw = null !== (Kw = null !== (ow = document.querySelector(".BottomMiddleElements")) && void 0 !== ow ? ow : document.querySelector(".InGameUi")) && void 0 !== Kw ? Kw : document.body;
          vw !== xw && (ww.disconnect(), ww.observe(vw, {
            childList: !0,
            subtree: !0
          }), xw = vw), sw((0, gw.c)(dw))
        };
        return Kw(), () => {
          ww.disconnect()
        }
      }), [dw]), xw ? (0, Nw.createPortal)((0, lw.jsx)("div", {
        className: "LuckyGearUnseen"
      }), xw) : null
    }

    function xd(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, Lw.j)(Fw, dw.getView());
      return (0, lw.jsxs)(lw.Fragment, {
        children: [xw.rings.map((ww => (0, lw.jsx)(wd, {
          ring: ww
        }, ww.id))), xw.unseenSlots.map((ww => (0, lw.jsx)(dd, {
          slot: ww
        }, ww)))]
      })
    }
    const sd = function(ww, dw, xw, vw) {
      let Ow, {
        localPlayerId: Ww
      } = vw;
      const Sw = new Iw.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Cw = new nw({
          itemAt: ww => Ow.getItemSlot(Ww, ww),
          selectedSlot: () => Ow.getSelectedInventorySlotI(Ww),
          swap: (ww, dw) => {
            Ow.swapInventorySlots(ww, dw)
          }
        }),
        Hw = new Bw((() => Ow.getSelectedInventorySlotI(Ww)), (ww => {
          var dw;
          return null === (dw = Ow.getItemSlot(Ww, ww)) || void 0 === dw ? void 0 : dw.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, ow.b)()
        },
        onCreate: ww => {
          Ow = ww, Sw.open(Ow, (0, Kw.createElement)(Kw.Fragment, null, (0, Kw.createElement)(Rw), (0, Kw.createElement)(xd, {
            controller: Hw
          })))
        },
        onClose: () => {
          Sw.close()
        },
        rb: () => {
          Cw.rb(), Hw.rb()
        },
        onReceivedMessageFromServer: (ww, dw) => {
          "luckyGearUpgrade" !== ww ? Sw.qb(ww, dw) : Hw.qb(dw)
        },
        onPlayerChangeBlock: (ww, dw, xw, sw, Kw, ow) => {
          "Air" !== ow && Cw.onPlace(ow)
        },
        onPlayerDropItem: (ww, dw, xw, sw) => {
          Cw.onDrop(dw, sw)
        },
        onPlayerAltAction: (ww, dw, xw, Kw, ow, vw) => {
          if (!vw || "Mesh" !== Ow.getEntityType(vw)) return;
          const Ww = Ow.getEntityName(vw),
            Sw = Object.values(sw).find((ww => ww.name === Ww));
          Sw && Ow.openShop(ww, !1, Sw.shopTab)
        }
      }
    }
  },
  66060: (ww, dw, xw) => {
    function sw(ww) {
      return document.querySelector(`.HotBar [data-inven-idx="${ww}"]`)
    }
    xw.d(dw, {
      c: () => sw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
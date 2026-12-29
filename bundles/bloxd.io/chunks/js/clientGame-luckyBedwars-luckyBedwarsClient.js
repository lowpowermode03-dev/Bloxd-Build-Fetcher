export const id = 24;
export const ids = [24];
export const modules = {
  66521: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Bb
    });
    const xh = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Vh = Bh(52),
      kh = Bh(66061),
      Oh = Bh(133);
    const vh = ["Basic", "Rare", "Super"];

    function Zh(hh, bh) {
      return `${"Basic"===bh?"":`${bh} `}${"Simple"===hh?"":`${hh} `}Lucky Block`
    }
    const Rh = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((hh => vh.map((bh => [Zh(hh, bh), {
      category: hh,
      rarity: bh
    }])))));
    Rh.keys();

    function nh(hh) {
      return Rh.get(hh)
    }
    const oh = "Obsidian",
      Wh = ["Cobweb"],
      Th = [...["Red", "Blue", "Green", "Yellow"].map((hh => `${(0,Oh.E)(hh)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", oh, ...Wh];

    function Hh(hh) {
      return Th.includes(hh)
    }
    var th = Bh(419);

    function fh(hh, bh) {
      const Bh = nh(hh);
      if (Bh) {
        const hh = nh(bh);
        if (!hh) return;
        const xh = vh.length - 1 - vh.indexOf(hh.rarity);
        return (hh.category === Bh.category ? 0 : 1) * vh.length + xh
      }
      if (!Hh(hh)) return;
      if (bh === hh) return 0;
      const xh = hh => Hh(hh) && !Wh.includes(hh) && hh !== oh;
      return xh(hh) && xh(bh) ? 1 : void 0
    }
    const Xh = [...Array.from({
      length: th.s - th.p
    }, ((hh, bh) => th.p + bh)), ...Array.from({
      length: th.p
    }, ((hh, bh) => bh))];
    class Kh {
      constructor(hh) {
        this.inventory = hh, this.pending = new Map
      }
      onPlace(hh) {
        var bh;
        const Bh = this.inventory.selectedSlot(),
          xh = this.inventory.itemAt(Bh);
        (null === xh || void 0 === xh ? void 0 : xh.name) === hh && (null !== (bh = xh.amount) && void 0 !== bh ? bh : 1) <= 1 && mh(hh) && this.pending.set(Bh, hh)
      }
      onDrop(hh, bh) {
        bh < th.p && null === this.inventory.itemAt(bh) && mh(hh) && this.refill(bh, hh)
      }
      pW() {
        const hh = [...this.pending];
        this.pending.clear();
        for (const [bh, Bh] of hh) null === this.inventory.itemAt(bh) && this.refill(bh, Bh)
      }
      refill(hh, bh) {
        const Bh = function(hh, bh, Bh, xh) {
          let Vh, kh = 1 / 0;
          for (const Oh of Xh) {
            if (Oh === bh) continue;
            const vh = xh(Oh);
            if (!vh || Oh < th.p && bh !== Bh) continue;
            const Zh = fh(hh, vh.name);
            void 0 !== Zh && Zh < kh && (Vh = Oh, kh = Zh)
          }
          return Vh
        }(bh, hh, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Bh && this.inventory.swap(hh, Bh)
      }
    }

    function mh(hh) {
      return !!nh(hh) || Hh(hh)
    }
    var wh = Bh(66067),
      lh = Bh(66),
      Ch = Bh(1326),
      ih = Bh.n(Ch);
    const Yh = "Lucky Clover",
      Qh = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Lh(hh) {
      return Qh[hh][0]
    }

    function ph(hh) {
      return vh.filter((bh => hh >= Lh(bh)))
    }
    var dh = Bh(429),
      Ih = Bh(4869),
      Jh = Bh(1334),
      Sh = Bh(1342),
      ah = Bh(5972),
      Nh = Bh(2802),
      gh = Bh(42840),
      Fh = Bh(1835);
    var sh = Bh(3689),
      qh = Bh(1916),
      zh = Bh(1364);
    const ch = {
      Basic: Oh.q.whiteUiText,
      Rare: Oh.q.goldUiText,
      Super: Oh.q.cyanUiText
    };
    let Dh = 1;

    function jh() {
      const hh = (0, Ih.h)("currencyAmounts"),
        bh = null === hh || void 0 === hh ? void 0 : hh.Clovers;
      return !bh || bh.hidden ? null : (0, zh.jsx)(gh.g, {
        children: (0, zh.jsx)(eh, {
          amount: bh.amount
        })
      })
    }

    function eh(hh) {
      var bh, Bh, xh;
      let {
        amount: kh
      } = hh;
      const Zh = (0, Jh.n)(),
        Rh = (0, ah.c)(),
        [nh, oh] = (0, Vh.useState)(kh),
        [Wh, Th] = (0, Vh.useState)(null),
        [Hh, th] = (0, Vh.useState)(0),
        [fh, Xh] = (0, Vh.useState)([]),
        Kh = (0, Vh.useRef)(kh),
        mh = (0, Vh.useRef)(!1),
        wh = (0, Vh.useRef)(null),
        Ch = (0, Sh.l)(Zh, dh.o.SHOP);
      (0, Vh.useEffect)((() => {
        const hh = Kh.current;
        if (Kh.current = kh, kh <= hh || Ch) return void oh(kh);
        const bh = Rh || fh.length > 0 || (0, sh.d)() ? 0 : (Bh = kh - hh, xh = !mh.current, Bh <= 0 || !xh && Bh < 40 ? 0 : Math.min(4, Math.ceil(Bh / 30)));
        var Bh, xh;
        if (mh.current = !0, ph(kh).length > ph(hh).length && th(Dh++), bh > 0) {
          const hh = [];
          for (let Bh = 0; Bh < bh; Bh++) hh.push({
            id: Dh++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Bh
          });
          Xh((bh => [...bh, ...hh]))
        }
        const Vh = bh > 0 ? 600 : 0;
        Th({
          id: Dh++,
          delayMs: Vh
        });
        const vh = performance.now() + Vh;
        let Zh = 0;
        const nh = bh => {
          const Bh = Oh.e.clamp((bh - vh) / 600, 0, 1);
          oh(Math.round(hh + (kh - hh) * Bh)), Bh < 1 && (Zh = requestAnimationFrame(nh))
        };
        return Zh = requestAnimationFrame(nh), () => {
          cancelAnimationFrame(Zh)
        }
      }), [kh, Ch]);
      const Qh = function(hh) {
          var bh;
          const Bh = null !== (bh = vh.find((bh => hh < Lh(bh)))) && void 0 !== bh ? bh : "Super";
          return {
            rarity: Bh,
            progress: Oh.e.clamp(hh / Lh(Bh), 0, 1)
          }
        }(nh),
        Ih = ph(nh).at(-1);
      return (0, zh.jsxs)(zh.Fragment, {
        children: [(0, zh.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, zh.jsxs)("div", {
            className: ih()("LuckyCloverWallet", {
              Capped: Ih && "Basic" !== Ih
            }),
            style: Ih && {
              "--luckyTierColour": ch[Ih]
            },
            children: [(0, zh.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Qh.progress})`
              }
            }), Hh > 0 && (0, zh.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(bh=null===Wh||void 0===Wh?void 0:Wh.delayMs)&&void 0!==bh?bh:0}ms`
              }
            }, Hh), (0, zh.jsx)("div", {
              ref: wh,
              className: ih()("LuckyCloverWalletIcon", Wh && "Bounce"),
              style: {
                animationDelay: `${null!==(xh=null===Wh||void 0===Wh?void 0:Wh.delayMs)&&void 0!==xh?xh:0}ms`
              },
              children: (0, zh.jsx)(Nh.e, {
                itemName: Yh,
                amount: 0
              })
            }, null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.id) && void 0 !== Bh ? Bh : 0), (0, zh.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: nh
            }), Ih && (0, zh.jsx)(Fh.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, lh.createPortal)(fh.map((hh => (0, zh.jsx)(Gh, {
          flyer: hh,
          target: wh,
          onDone: () => {
            Xh((bh => bh.filter((bh => bh.id !== hh.id))))
          }
        }, hh.id))), (0, qh.e)())]
      })
    }

    function Gh(hh) {
      let {
        flyer: bh,
        target: Bh,
        onDone: xh
      } = hh;
      const kh = (0, Vh.useRef)(null);
      return (0, Vh.useEffect)((() => {
        var hh;
        const Vh = null === (hh = Bh.current) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
        if (!kh.current || !Vh) return void xh();
        const {
          x: Oh,
          y: vh
        } = bh, Zh = Oh + 140 * (Math.random() - .5), Rh = vh - 30 - 40 * Math.random(), nh = kh.current.offsetWidth || Vh.width, oh = Vh.left + (Vh.width - nh) / 2, Wh = Vh.top + (Vh.height - nh) / 2, Th = kh.current.animate([{
          transform: `translate(${Oh}px, ${vh}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Zh}px, ${Rh}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${oh}px, ${Wh}px) scale(${Vh.width/nh})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: bh.delayMs,
          fill: "backwards"
        });
        return Th.onfinish = xh, () => {
          Th.cancel()
        }
      }), []), (0, zh.jsx)("div", {
        ref: kh,
        className: "LuckyCloverFlying",
        children: (0, zh.jsx)(Nh.e, {
          itemName: Yh,
          amount: 0
        })
      })
    }
    var yh = Bh(23);
    const Ph = "luckyGearUpgradeView",
      rh = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Uh(hh) {
      var bh;
      return null !== (bh = rh[hh.split(" ")[0]]) && void 0 !== bh ? bh : "#e07bff"
    }
    class Ah {
      constructor(hh, bh) {
        this.selectedSlot = hh, this.itemAt = bh, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      QW(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Bh, xh, Vh] of hh) this.rings.push({
          id: this.nextId++,
          slot: Bh,
          colour: Uh(Vh),
          until: bh + 1200
        }), Bh !== this.selectedSlot() && this.unseen.set(Bh, {
          from: xh,
          to: Vh
        });
        this.OW()
      }
      pW() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const bh = this.rings.filter((bh => bh.until > hh));
        let Bh = bh.length !== this.rings.length;
        this.rings = bh;
        for (const [xh, {
            from: Vh,
            to: kh
          }] of this.unseen) {
          const hh = this.itemAt(xh);
          (xh === this.selectedSlot() || hh !== kh && hh !== Vh) && (this.unseen.delete(xh), Bh = !0)
        }
        Bh && this.OW()
      }
      OW() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, yh.i.OW(Ph, this.view)
      }
    }
    var Mh = Bh(1910),
      Eh = Bh(66438);

    function uh(hh) {
      let {
        ring: bh
      } = hh;
      const [Bh, xh] = (0, Vh.useState)(null);
      return (0, Vh.useLayoutEffect)((() => {
        var hh, Bh;
        xh(null !== (hh = null === (Bh = (0, Eh.c)(bh.slot)) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect()) && void 0 !== hh ? hh : null)
      }), [bh]), Bh ? (0, zh.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Bh.left,
          top: Bh.top,
          width: Bh.width,
          height: Bh.height,
          "--ringColour": bh.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function hb(hh) {
      let {
        slot: bh
      } = hh;
      const [Bh, xh] = (0, Vh.useState)(null);
      return (0, Vh.useLayoutEffect)((() => {
        const hh = new MutationObserver((() => {
          Vh()
        }));
        let Bh = null;
        const Vh = () => {
          var Vh, kh;
          const Oh = null !== (Vh = null !== (kh = document.querySelector(".BottomMiddleElements")) && void 0 !== kh ? kh : document.querySelector(".InGameUi")) && void 0 !== Vh ? Vh : document.body;
          Oh !== Bh && (hh.disconnect(), hh.observe(Oh, {
            childList: !0,
            subtree: !0
          }), Bh = Oh), xh((0, Eh.c)(bh))
        };
        return Vh(), () => {
          hh.disconnect()
        }
      }), [bh]), Bh ? (0, lh.createPortal)((0, zh.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Bh) : null
    }

    function bb(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, Mh.i)(Ph, bh.getView());
      return (0, zh.jsxs)(zh.Fragment, {
        children: [Bh.rings.map((hh => (0, zh.jsx)(uh, {
          ring: hh
        }, hh.id))), Bh.unseenSlots.map((hh => (0, zh.jsx)(hb, {
          slot: hh
        }, hh)))]
      })
    }
    const Bb = function(hh, bh, Bh, Oh) {
      let vh, {
        localPlayerId: Zh
      } = Oh;
      const Rh = new wh.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        nh = new Kh({
          itemAt: hh => vh.getItemSlot(Zh, hh),
          selectedSlot: () => vh.getSelectedInventorySlotI(Zh),
          swap: (hh, bh) => {
            vh.swapInventorySlots(hh, bh)
          }
        }),
        oh = new Ah((() => vh.getSelectedInventorySlotI(Zh)), (hh => {
          var bh;
          return null === (bh = vh.getItemSlot(Zh, hh)) || void 0 === bh ? void 0 : bh.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, kh.e)()
        },
        onCreate: hh => {
          vh = hh, Rh.open(vh, (0, Vh.createElement)(Vh.Fragment, null, (0, Vh.createElement)(jh), (0, Vh.createElement)(bb, {
            controller: oh
          })))
        },
        onClose: () => {
          Rh.close()
        },
        pW: () => {
          nh.pW(), oh.pW()
        },
        onReceivedMessageFromServer: (hh, bh) => {
          "luckyGearUpgrade" !== hh ? Rh.QW(hh, bh) : oh.QW(bh)
        },
        onPlayerChangeBlock: (hh, bh, Bh, xh, Vh, kh) => {
          "Air" !== kh && nh.onPlace(kh)
        },
        onPlayerDropItem: (hh, bh, Bh, xh) => {
          nh.onDrop(bh, xh)
        },
        onPlayerAltAction: (hh, bh, Bh, Vh, kh, Oh) => {
          if (!Oh || "Mesh" !== vh.getEntityType(Oh)) return;
          const Zh = vh.getEntityName(Oh),
            Rh = Object.values(xh).find((hh => hh.name === Zh));
          Rh && vh.openShop(hh, !1, Rh.shopTab)
        }
      }
    }
  },
  66438: (hh, bh, Bh) => {
    function xh(hh) {
      return document.querySelector(`.HotBar [data-inven-idx="${hh}"]`)
    }
    Bh.d(bh, {
      c: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
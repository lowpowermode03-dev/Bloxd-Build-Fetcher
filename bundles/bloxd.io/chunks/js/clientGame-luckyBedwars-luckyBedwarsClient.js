export const id = 24;
export const ids = [24];
export const modules = {
  66303: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => ax
    });
    const am = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Xm = Qm(54),
      Om = Qm(65822),
      nm = Qm(135);
    const gm = ["Basic", "Rare", "Super"];

    function Ym(mm, xm) {
      return `${"Basic"===xm?"":`${xm} `}${"Simple"===mm?"":`${mm} `}Lucky Block`
    }
    const cm = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((mm => gm.map((xm => [Ym(mm, xm), {
      category: mm,
      rarity: xm
    }])))));
    cm.keys();

    function Km(mm) {
      return cm.get(mm)
    }
    const ym = "Obsidian",
      em = ["Cobweb"],
      Fm = [...["Red", "Blue", "Green", "Yellow"].map((mm => `${(0,nm.y)(mm)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", ym, ...em];

    function bm(mm) {
      return Fm.includes(mm)
    }
    var Vm = Qm(447);

    function Dm(mm, xm) {
      const Qm = Km(mm);
      if (Qm) {
        const mm = Km(xm);
        if (!mm) return;
        const am = gm.length - 1 - gm.indexOf(mm.rarity);
        return (mm.category === Qm.category ? 0 : 1) * gm.length + am
      }
      if (!bm(mm)) return;
      if (xm === mm) return 0;
      const am = mm => bm(mm) && !em.includes(mm) && mm !== ym;
      return am(mm) && am(xm) ? 1 : void 0
    }
    const um = [...Array.from({
      length: Vm.j - Vm.f
    }, ((mm, xm) => Vm.f + xm)), ...Array.from({
      length: Vm.f
    }, ((mm, xm) => xm))];
    class Pm {
      constructor(mm) {
        this.inventory = mm, this.pending = new Map
      }
      onPlace(mm) {
        var xm;
        const Qm = this.inventory.selectedSlot(),
          am = this.inventory.itemAt(Qm);
        (null === am || void 0 === am ? void 0 : am.name) === mm && (null !== (xm = am.amount) && void 0 !== xm ? xm : 1) <= 1 && tm(mm) && this.pending.set(Qm, mm)
      }
      onDrop(mm, xm) {
        xm < Vm.f && null === this.inventory.itemAt(xm) && tm(mm) && this.refill(xm, mm)
      }
      Py() {
        const mm = [...this.pending];
        this.pending.clear();
        for (const [xm, Qm] of mm) null === this.inventory.itemAt(xm) && this.refill(xm, Qm)
      }
      refill(mm, xm) {
        const Qm = function(mm, xm, Qm, am) {
          let Xm, Om = 1 / 0;
          for (const nm of um) {
            if (nm === xm) continue;
            const gm = am(nm);
            if (!gm || nm < Vm.f && xm !== Qm) continue;
            const Ym = Dm(mm, gm.name);
            void 0 !== Ym && Ym < Om && (Xm = nm, Om = Ym)
          }
          return Xm
        }(xm, mm, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Qm && this.inventory.swap(mm, Qm)
      }
    }

    function tm(mm) {
      return !!Km(mm) || bm(mm)
    }
    var Jm = Qm(65831),
      Am = Qm(63),
      Zm = Qm(1349),
      km = Qm.n(Zm);
    const om = "Lucky Clover",
      Sm = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Tm(mm) {
      return Sm[mm][0]
    }

    function rm(mm) {
      return gm.filter((xm => mm >= Tm(xm)))
    }
    var dm = Qm(454),
      sm = Qm(5067),
      Gm = Qm(1351),
      fm = Qm(1361),
      hm = Qm(6199),
      Um = Qm(2873),
      Nm = Qm(42764),
      wm = Qm(1835);
    var Im = Qm(3821),
      Em = Qm(1929),
      Bm = Qm(1375);
    const pm = {
      Basic: nm.s.whiteUiText,
      Rare: nm.s.goldUiText,
      Super: nm.s.cyanUiText
    };
    let lm = 1;

    function Mm() {
      const mm = (0, sm.j)("currencyAmounts"),
        xm = null === mm || void 0 === mm ? void 0 : mm.Clovers;
      return !xm || xm.hidden ? null : (0, Bm.jsx)(Nm.c, {
        children: (0, Bm.jsx)(im, {
          amount: xm.amount
        })
      })
    }

    function im(mm) {
      var xm, Qm, am;
      let {
        amount: Om
      } = mm;
      const Ym = (0, Gm.m)(),
        cm = (0, hm.b)(),
        [Km, ym] = (0, Xm.useState)(Om),
        [em, Fm] = (0, Xm.useState)(null),
        [bm, Vm] = (0, Xm.useState)(0),
        [Dm, um] = (0, Xm.useState)([]),
        Pm = (0, Xm.useRef)(Om),
        tm = (0, Xm.useRef)(!1),
        Jm = (0, Xm.useRef)(null),
        Zm = (0, fm.o)(Ym, dm.r.SHOP);
      (0, Xm.useEffect)((() => {
        const mm = Pm.current;
        if (Pm.current = Om, Om <= mm || Zm) return void ym(Om);
        const xm = cm || Dm.length > 0 || (0, Im.d)() ? 0 : (Qm = Om - mm, am = !tm.current, Qm <= 0 || !am && Qm < 40 ? 0 : Math.min(4, Math.ceil(Qm / 30)));
        var Qm, am;
        if (tm.current = !0, rm(Om).length > rm(mm).length && Vm(lm++), xm > 0) {
          const mm = [];
          for (let Qm = 0; Qm < xm; Qm++) mm.push({
            id: lm++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Qm
          });
          um((xm => [...xm, ...mm]))
        }
        const Xm = xm > 0 ? 600 : 0;
        Fm({
          id: lm++,
          delayMs: Xm
        });
        const gm = performance.now() + Xm;
        let Ym = 0;
        const Km = xm => {
          const Qm = nm.c.clamp((xm - gm) / 600, 0, 1);
          ym(Math.round(mm + (Om - mm) * Qm)), Qm < 1 && (Ym = requestAnimationFrame(Km))
        };
        return Ym = requestAnimationFrame(Km), () => {
          cancelAnimationFrame(Ym)
        }
      }), [Om, Zm]);
      const Sm = function(mm) {
          var xm;
          const Qm = null !== (xm = gm.find((xm => mm < Tm(xm)))) && void 0 !== xm ? xm : "Super";
          return {
            rarity: Qm,
            progress: nm.c.clamp(mm / Tm(Qm), 0, 1)
          }
        }(Km),
        sm = rm(Km).at(-1);
      return (0, Bm.jsxs)(Bm.Fragment, {
        children: [(0, Bm.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Bm.jsxs)("div", {
            className: km()("LuckyCloverWallet", {
              Capped: sm && "Basic" !== sm
            }),
            style: sm && {
              "--luckyTierColour": pm[sm]
            },
            children: [(0, Bm.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Sm.progress})`
              }
            }), bm > 0 && (0, Bm.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(xm=null===em||void 0===em?void 0:em.delayMs)&&void 0!==xm?xm:0}ms`
              }
            }, bm), (0, Bm.jsx)("div", {
              ref: Jm,
              className: km()("LuckyCloverWalletIcon", em && "Bounce"),
              style: {
                animationDelay: `${null!==(am=null===em||void 0===em?void 0:em.delayMs)&&void 0!==am?am:0}ms`
              },
              children: (0, Bm.jsx)(Um.d, {
                itemName: om,
                amount: 0
              })
            }, null !== (Qm = null === em || void 0 === em ? void 0 : em.id) && void 0 !== Qm ? Qm : 0), (0, Bm.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Km
            }), sm && (0, Bm.jsx)(wm.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Am.createPortal)(Dm.map((mm => (0, Bm.jsx)(Wm, {
          flyer: mm,
          target: Jm,
          onDone: () => {
            um((xm => xm.filter((xm => xm.id !== mm.id))))
          }
        }, mm.id))), (0, Em.g)())]
      })
    }

    function Wm(mm) {
      let {
        flyer: xm,
        target: Qm,
        onDone: am
      } = mm;
      const Om = (0, Xm.useRef)(null);
      return (0, Xm.useEffect)((() => {
        var mm;
        const Xm = null === (mm = Qm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        if (!Om.current || !Xm) return void am();
        const {
          x: nm,
          y: gm
        } = xm, Ym = nm + 140 * (Math.random() - .5), cm = gm - 30 - 40 * Math.random(), Km = Om.current.offsetWidth || Xm.width, ym = Xm.left + (Xm.width - Km) / 2, em = Xm.top + (Xm.height - Km) / 2, Fm = Om.current.animate([{
          transform: `translate(${nm}px, ${gm}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Ym}px, ${cm}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${ym}px, ${em}px) scale(${Xm.width/Km})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: xm.delayMs,
          fill: "backwards"
        });
        return Fm.onfinish = am, () => {
          Fm.cancel()
        }
      }), []), (0, Bm.jsx)("div", {
        ref: Om,
        className: "LuckyCloverFlying",
        children: (0, Bm.jsx)(Um.d, {
          itemName: om,
          amount: 0
        })
      })
    }
    var jm = Qm(23);
    const qm = "luckyGearUpgradeView",
      zm = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Lm(mm) {
      var xm;
      return null !== (xm = zm[mm.split(" ")[0]]) && void 0 !== xm ? xm : "#e07bff"
    }
    class Cm {
      constructor(mm, xm) {
        this.selectedSlot = mm, this.itemAt = xm, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Dy(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Qm, am, Xm] of mm) this.rings.push({
          id: this.nextId++,
          slot: Qm,
          colour: Lm(Xm),
          until: xm + 1200
        }), Qm !== this.selectedSlot() && this.unseen.set(Qm, {
          from: am,
          to: Xm
        });
        this.LK()
      }
      Py() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const xm = this.rings.filter((xm => xm.until > mm));
        let Qm = xm.length !== this.rings.length;
        this.rings = xm;
        for (const [am, {
            from: Xm,
            to: Om
          }] of this.unseen) {
          const mm = this.itemAt(am);
          (am === this.selectedSlot() || mm !== Om && mm !== Xm) && (this.unseen.delete(am), Qm = !0)
        }
        Qm && this.LK()
      }
      LK() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, jm.k.LK(qm, this.view)
      }
    }
    var Rm = Qm(1920),
      Hm = Qm(66222);

    function mx(mm) {
      let {
        ring: xm
      } = mm;
      const [Qm, am] = (0, Xm.useState)(null);
      return (0, Xm.useLayoutEffect)((() => {
        var mm, Qm;
        am(null !== (mm = null === (Qm = (0, Hm.d)(xm.slot)) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect()) && void 0 !== mm ? mm : null)
      }), [xm]), Qm ? (0, Bm.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Qm.left,
          top: Qm.top,
          width: Qm.width,
          height: Qm.height,
          "--ringColour": xm.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function xx(mm) {
      let {
        slot: xm
      } = mm;
      const [Qm, am] = (0, Xm.useState)(null);
      return (0, Xm.useLayoutEffect)((() => {
        const mm = new MutationObserver((() => {
          Xm()
        }));
        let Qm = null;
        const Xm = () => {
          var Xm, Om;
          const nm = null !== (Xm = null !== (Om = document.querySelector(".BottomMiddleElements")) && void 0 !== Om ? Om : document.querySelector(".InGameUi")) && void 0 !== Xm ? Xm : document.body;
          nm !== Qm && (mm.disconnect(), mm.observe(nm, {
            childList: !0,
            subtree: !0
          }), Qm = nm), am((0, Hm.d)(xm))
        };
        return Xm(), () => {
          mm.disconnect()
        }
      }), [xm]), Qm ? (0, Am.createPortal)((0, Bm.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Qm) : null
    }

    function Qx(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Rm.h)(qm, xm.getView());
      return (0, Bm.jsxs)(Bm.Fragment, {
        children: [Qm.rings.map((mm => (0, Bm.jsx)(mx, {
          ring: mm
        }, mm.id))), Qm.unseenSlots.map((mm => (0, Bm.jsx)(xx, {
          slot: mm
        }, mm)))]
      })
    }
    const ax = function(mm, xm, Qm, nm) {
      let gm, {
        localPlayerId: Ym
      } = nm;
      const cm = new Jm.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Km = new Pm({
          itemAt: mm => gm.getItemSlot(Ym, mm),
          selectedSlot: () => gm.getSelectedInventorySlotI(Ym),
          swap: (mm, xm) => {
            gm.swapInventorySlots(mm, xm)
          }
        }),
        ym = new Cm((() => gm.getSelectedInventorySlotI(Ym)), (mm => {
          var xm;
          return null === (xm = gm.getItemSlot(Ym, mm)) || void 0 === xm ? void 0 : xm.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Om.c)()
        },
        onCreate: mm => {
          gm = mm, cm.open(gm, (0, Xm.createElement)(Xm.Fragment, null, (0, Xm.createElement)(Mm), (0, Xm.createElement)(Qx, {
            controller: ym
          })))
        },
        onClose: () => {
          cm.close()
        },
        Py: () => {
          Km.Py(), ym.Py()
        },
        onReceivedMessageFromServer: (mm, xm) => {
          "luckyGearUpgrade" !== mm ? cm.Dy(mm, xm) : ym.Dy(xm)
        },
        onPlayerChangeBlock: (mm, xm, Qm, am, Xm, Om) => {
          "Air" !== Om && Km.onPlace(Om)
        },
        onPlayerDropItem: (mm, xm, Qm, am) => {
          Km.onDrop(xm, am)
        },
        onPlayerAltAction: (mm, xm, Qm, Xm, Om, nm) => {
          if (!nm || "Mesh" !== gm.getEntityType(nm)) return;
          const Ym = gm.getEntityName(nm),
            cm = Object.values(am).find((mm => mm.name === Ym));
          cm && gm.openShop(mm, !1, cm.shopTab)
        }
      }
    }
  },
  66222: (mm, xm, Qm) => {
    function am(mm) {
      return document.querySelector(`.HotBar [data-inven-idx="${mm}"]`)
    }
    Qm.d(xm, {
      d: () => am
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
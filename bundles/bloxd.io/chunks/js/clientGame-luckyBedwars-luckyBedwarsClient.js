export const id = 24;
export const ids = [24];
export const modules = {
  66540: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => dH
    });
    const dm = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var xm = Um(50),
      Am = Um(66106),
      Dm = Um(151);
    const Bm = ["Basic", "Rare", "Super"];

    function Pm(mm, Hm) {
      return `${"Basic"===Hm?"":`${Hm} `}${"Simple"===mm?"":`${mm} `}Lucky Block`
    }
    const Lm = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((mm => Bm.map((Hm => [Pm(mm, Hm), {
      category: mm,
      rarity: Hm
    }])))));
    Lm.keys();

    function Fm(mm) {
      return Lm.get(mm)
    }
    const hm = "Obsidian",
      bm = ["Cobweb"],
      am = [...["Red", "Blue", "Green", "Yellow"].map((mm => `${(0,Dm.A)(mm)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", hm, ...bm];

    function km(mm) {
      return am.includes(mm)
    }
    var Rm = Um(469);

    function lm(mm, Hm) {
      const Um = Fm(mm);
      if (Um) {
        const mm = Fm(Hm);
        if (!mm) return;
        const dm = Bm.length - 1 - Bm.indexOf(mm.rarity);
        return (mm.category === Um.category ? 0 : 1) * Bm.length + dm
      }
      if (!km(mm)) return;
      if (Hm === mm) return 0;
      const dm = mm => km(mm) && !bm.includes(mm) && mm !== hm;
      return dm(mm) && dm(Hm) ? 1 : void 0
    }
    const Im = [...Array.from({
      length: Rm.q - Rm.m
    }, ((mm, Hm) => Rm.m + Hm)), ...Array.from({
      length: Rm.m
    }, ((mm, Hm) => Hm))];
    class Nm {
      constructor(mm) {
        this.inventory = mm, this.pending = new Map
      }
      onPlace(mm) {
        var Hm;
        const Um = this.inventory.selectedSlot(),
          dm = this.inventory.itemAt(Um);
        (null === dm || void 0 === dm ? void 0 : dm.name) === mm && (null !== (Hm = dm.amount) && void 0 !== Hm ? Hm : 1) <= 1 && sm(mm) && this.pending.set(Um, mm)
      }
      onDrop(mm, Hm) {
        Hm < Rm.m && null === this.inventory.itemAt(Hm) && sm(mm) && this.refill(Hm, mm)
      }
      Rb() {
        const mm = [...this.pending];
        this.pending.clear();
        for (const [Hm, Um] of mm) null === this.inventory.itemAt(Hm) && this.refill(Hm, Um)
      }
      refill(mm, Hm) {
        const Um = function(mm, Hm, Um, dm) {
          let xm, Am = 1 / 0;
          for (const Dm of Im) {
            if (Dm === Hm) continue;
            const Bm = dm(Dm);
            if (!Bm || Dm < Rm.m && Hm !== Um) continue;
            const Pm = lm(mm, Bm.name);
            void 0 !== Pm && Pm < Am && (xm = Dm, Am = Pm)
          }
          return xm
        }(Hm, mm, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Um && this.inventory.swap(mm, Um)
      }
    }

    function sm(mm) {
      return !!Fm(mm) || km(mm)
    }
    var pm = Um(66113),
      Mm = Um(65),
      Km = Um(1319),
      Qm = Um.n(Km);
    const qm = "Lucky Clover",
      cm = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Xm(mm) {
      return cm[mm][0]
    }

    function tm(mm) {
      return Bm.filter((Hm => mm >= Xm(Hm)))
    }
    var jm = Um(483),
      Zm = Um(4965),
      Cm = Um(1321),
      nm = Um(1336),
      om = Um(6075),
      zm = Um(2888),
      Jm = Um(43162),
      um = Um(1844);
    var Tm = Um(3805),
      em = Um(1943),
      Sm = Um(1361);
    const rm = {
      Basic: Dm.q.whiteUiText,
      Rare: Dm.q.goldUiText,
      Super: Dm.q.cyanUiText
    };
    let gm = 1;

    function ym() {
      const mm = (0, Zm.n)("currencyAmounts"),
        Hm = null === mm || void 0 === mm ? void 0 : mm.Clovers;
      return !Hm || Hm.hidden ? null : (0, Sm.jsx)(Jm.c, {
        children: (0, Sm.jsx)(Em, {
          amount: Hm.amount
        })
      })
    }

    function Em(mm) {
      var Hm, Um, dm;
      let {
        amount: Am
      } = mm;
      const Pm = (0, Cm.n)(),
        Lm = (0, om.e)(),
        [Fm, hm] = (0, xm.useState)(Am),
        [bm, am] = (0, xm.useState)(null),
        [km, Rm] = (0, xm.useState)(0),
        [lm, Im] = (0, xm.useState)([]),
        Nm = (0, xm.useRef)(Am),
        sm = (0, xm.useRef)(!1),
        pm = (0, xm.useRef)(null),
        Km = (0, nm.n)(Pm, jm.q.SHOP);
      (0, xm.useEffect)((() => {
        const mm = Nm.current;
        if (Nm.current = Am, Am <= mm || Km) return void hm(Am);
        const Hm = Lm || lm.length > 0 || (0, Tm.c)() ? 0 : (Um = Am - mm, dm = !sm.current, Um <= 0 || !dm && Um < 40 ? 0 : Math.min(4, Math.ceil(Um / 30)));
        var Um, dm;
        if (sm.current = !0, tm(Am).length > tm(mm).length && Rm(gm++), Hm > 0) {
          const mm = [];
          for (let Um = 0; Um < Hm; Um++) mm.push({
            id: gm++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Um
          });
          Im((Hm => [...Hm, ...mm]))
        }
        const xm = Hm > 0 ? 600 : 0;
        am({
          id: gm++,
          delayMs: xm
        });
        const Bm = performance.now() + xm;
        let Pm = 0;
        const Fm = Hm => {
          const Um = Dm.d.clamp((Hm - Bm) / 600, 0, 1);
          hm(Math.round(mm + (Am - mm) * Um)), Um < 1 && (Pm = requestAnimationFrame(Fm))
        };
        return Pm = requestAnimationFrame(Fm), () => {
          cancelAnimationFrame(Pm)
        }
      }), [Am, Km]);
      const cm = function(mm) {
          var Hm;
          const Um = null !== (Hm = Bm.find((Hm => mm < Xm(Hm)))) && void 0 !== Hm ? Hm : "Super";
          return {
            rarity: Um,
            progress: Dm.d.clamp(mm / Xm(Um), 0, 1)
          }
        }(Fm),
        Zm = tm(Fm).at(-1);
      return (0, Sm.jsxs)(Sm.Fragment, {
        children: [(0, Sm.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Sm.jsxs)("div", {
            className: Qm()("LuckyCloverWallet", {
              Capped: Zm && "Basic" !== Zm
            }),
            style: Zm && {
              "--luckyTierColour": rm[Zm]
            },
            children: [(0, Sm.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${cm.progress})`
              }
            }), km > 0 && (0, Sm.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Hm=null===bm||void 0===bm?void 0:bm.delayMs)&&void 0!==Hm?Hm:0}ms`
              }
            }, km), (0, Sm.jsx)("div", {
              ref: pm,
              className: Qm()("LuckyCloverWalletIcon", bm && "Bounce"),
              style: {
                animationDelay: `${null!==(dm=null===bm||void 0===bm?void 0:bm.delayMs)&&void 0!==dm?dm:0}ms`
              },
              children: (0, Sm.jsx)(zm.c, {
                itemName: qm,
                amount: 0
              })
            }, null !== (Um = null === bm || void 0 === bm ? void 0 : bm.id) && void 0 !== Um ? Um : 0), (0, Sm.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Fm
            }), Zm && (0, Sm.jsx)(um.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Mm.createPortal)(lm.map((mm => (0, Sm.jsx)(Vm, {
          flyer: mm,
          target: pm,
          onDone: () => {
            Im((Hm => Hm.filter((Hm => Hm.id !== mm.id))))
          }
        }, mm.id))), (0, em.e)())]
      })
    }

    function Vm(mm) {
      let {
        flyer: Hm,
        target: Um,
        onDone: dm
      } = mm;
      const Am = (0, xm.useRef)(null);
      return (0, xm.useEffect)((() => {
        var mm;
        const xm = null === (mm = Um.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        if (!Am.current || !xm) return void dm();
        const {
          x: Dm,
          y: Bm
        } = Hm, Pm = Dm + 140 * (Math.random() - .5), Lm = Bm - 30 - 40 * Math.random(), Fm = Am.current.offsetWidth || xm.width, hm = xm.left + (xm.width - Fm) / 2, bm = xm.top + (xm.height - Fm) / 2, am = Am.current.animate([{
          transform: `translate(${Dm}px, ${Bm}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Pm}px, ${Lm}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${hm}px, ${bm}px) scale(${xm.width/Fm})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Hm.delayMs,
          fill: "backwards"
        });
        return am.onfinish = dm, () => {
          am.cancel()
        }
      }), []), (0, Sm.jsx)("div", {
        ref: Am,
        className: "LuckyCloverFlying",
        children: (0, Sm.jsx)(zm.c, {
          itemName: qm,
          amount: 0
        })
      })
    }
    var Wm = Um(17);
    const Om = "luckyGearUpgradeView",
      fm = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Gm(mm) {
      var Hm;
      return null !== (Hm = fm[mm.split(" ")[0]]) && void 0 !== Hm ? Hm : "#e07bff"
    }
    class wm {
      constructor(mm, Hm) {
        this.selectedSlot = mm, this.itemAt = Hm, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ab(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Um, dm, xm] of mm) this.rings.push({
          id: this.nextId++,
          slot: Um,
          colour: Gm(xm),
          until: Hm + 1200
        }), Um !== this.selectedSlot() && this.unseen.set(Um, {
          from: dm,
          to: xm
        });
        this.Oh()
      }
      Rb() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Hm = this.rings.filter((Hm => Hm.until > mm));
        let Um = Hm.length !== this.rings.length;
        this.rings = Hm;
        for (const [dm, {
            from: xm,
            to: Am
          }] of this.unseen) {
          const mm = this.itemAt(dm);
          (dm === this.selectedSlot() || mm !== Am && mm !== xm) && (this.unseen.delete(dm), Um = !0)
        }
        Um && this.Oh()
      }
      Oh() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Wm.l.Oh(Om, this.view)
      }
    }
    var Ym = Um(1934),
      im = Um(66476);

    function mH(mm) {
      let {
        ring: Hm
      } = mm;
      const [Um, dm] = (0, xm.useState)(null);
      return (0, xm.useLayoutEffect)((() => {
        var mm, Um;
        dm(null !== (mm = null === (Um = (0, im.e)(Hm.slot)) || void 0 === Um ? void 0 : Um.getBoundingClientRect()) && void 0 !== mm ? mm : null)
      }), [Hm]), Um ? (0, Sm.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Um.left,
          top: Um.top,
          width: Um.width,
          height: Um.height,
          "--ringColour": Hm.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function HH(mm) {
      let {
        slot: Hm
      } = mm;
      const [Um, dm] = (0, xm.useState)(null);
      return (0, xm.useLayoutEffect)((() => {
        const mm = new MutationObserver((() => {
          xm()
        }));
        let Um = null;
        const xm = () => {
          var xm, Am;
          const Dm = null !== (xm = null !== (Am = document.querySelector(".BottomMiddleElements")) && void 0 !== Am ? Am : document.querySelector(".InGameUi")) && void 0 !== xm ? xm : document.body;
          Dm !== Um && (mm.disconnect(), mm.observe(Dm, {
            childList: !0,
            subtree: !0
          }), Um = Dm), dm((0, im.e)(Hm))
        };
        return xm(), () => {
          mm.disconnect()
        }
      }), [Hm]), Um ? (0, Mm.createPortal)((0, Sm.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Um) : null
    }

    function UH(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, Ym.h)(Om, Hm.getView());
      return (0, Sm.jsxs)(Sm.Fragment, {
        children: [Um.rings.map((mm => (0, Sm.jsx)(mH, {
          ring: mm
        }, mm.id))), Um.unseenSlots.map((mm => (0, Sm.jsx)(HH, {
          slot: mm
        }, mm)))]
      })
    }
    const dH = function(mm, Hm, Um, Dm) {
      let Bm, {
        localPlayerId: Pm
      } = Dm;
      const Lm = new pm.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Fm = new Nm({
          itemAt: mm => Bm.getItemSlot(Pm, mm),
          selectedSlot: () => Bm.getSelectedInventorySlotI(Pm),
          swap: (mm, Hm) => {
            Bm.swapInventorySlots(mm, Hm)
          }
        }),
        hm = new wm((() => Bm.getSelectedInventorySlotI(Pm)), (mm => {
          var Hm;
          return null === (Hm = Bm.getItemSlot(Pm, mm)) || void 0 === Hm ? void 0 : Hm.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Am.b)()
        },
        onCreate: mm => {
          Bm = mm, Lm.open(Bm, (0, xm.createElement)(xm.Fragment, null, (0, xm.createElement)(ym), (0, xm.createElement)(UH, {
            controller: hm
          })))
        },
        onClose: () => {
          Lm.close()
        },
        Rb: () => {
          Fm.Rb(), hm.Rb()
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          "luckyGearUpgrade" !== mm ? Lm.ab(mm, Hm) : hm.ab(Hm)
        },
        onPlayerChangeBlock: (mm, Hm, Um, dm, xm, Am) => {
          "Air" !== Am && Fm.onPlace(Am)
        },
        onPlayerDropItem: (mm, Hm, Um, dm) => {
          Fm.onDrop(Hm, dm)
        },
        onPlayerAltAction: (mm, Hm, Um, xm, Am, Dm) => {
          if (!Dm || "Mesh" !== Bm.getEntityType(Dm)) return;
          const Pm = Bm.getEntityName(Dm),
            Lm = Object.values(dm).find((mm => mm.name === Pm));
          Lm && Bm.openShop(mm, !1, Lm.shopTab)
        }
      }
    }
  },
  66476: (mm, Hm, Um) => {
    function dm(mm) {
      return document.querySelector(`.HotBar [data-inven-idx="${mm}"]`)
    }
    Um.d(Hm, {
      e: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
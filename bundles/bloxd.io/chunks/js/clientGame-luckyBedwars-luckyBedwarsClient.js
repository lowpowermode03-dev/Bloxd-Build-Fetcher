export const id = 24;
export const ids = [24];
export const modules = {
  65832: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => eu
    });
    const ei = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Ri = Ui(80),
      Wi = Ui(65327),
      mi = Ui(171);
    const li = ["Basic", "Rare", "Super"];

    function Gi(ii, ui) {
      return `${"Basic"===ui?"":`${ui} `}${"Simple"===ii?"":`${ii} `}Lucky Block`
    }
    const Ii = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ii => li.map((ui => [Gi(ii, ui), {
      category: ii,
      rarity: ui
    }])))));
    Ii.keys();

    function vi(ii) {
      return Ii.get(ii)
    }
    const Si = "Obsidian",
      Pi = ["Cobweb"],
      Di = [...["Red", "Blue", "Green", "Yellow"].map((ii => `${(0,mi.K)(ii)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Si, ...Pi];

    function Zi(ii) {
      return Di.includes(ii)
    }
    var Xi = Ui(458);

    function Qi(ii, ui) {
      const Ui = vi(ii);
      if (Ui) {
        const ii = vi(ui);
        if (!ii) return;
        const ei = li.length - 1 - li.indexOf(ii.rarity);
        return (ii.category === Ui.category ? 0 : 1) * li.length + ei
      }
      if (!Zi(ii)) return;
      if (ui === ii) return 0;
      const ei = ii => Zi(ii) && !Pi.includes(ii) && ii !== Si;
      return ei(ii) && ei(ui) ? 1 : void 0
    }
    const zi = [...Array.from({
      length: Xi.m - Xi.k
    }, ((ii, ui) => Xi.k + ui)), ...Array.from({
      length: Xi.k
    }, ((ii, ui) => ui))];
    class Yi {
      constructor(ii) {
        this.inventory = ii, this.pending = new Map
      }
      onPlace(ii) {
        var ui;
        const Ui = this.inventory.selectedSlot(),
          ei = this.inventory.itemAt(Ui);
        (null === ei || void 0 === ei ? void 0 : ei.name) === ii && (null !== (ui = ei.amount) && void 0 !== ui ? ui : 1) <= 1 && di(ii) && this.pending.set(Ui, ii)
      }
      onDrop(ii, ui) {
        ui < Xi.k && null === this.inventory.itemAt(ui) && di(ii) && this.refill(ui, ii)
      }
      xS() {
        const ii = [...this.pending];
        this.pending.clear();
        for (const [ui, Ui] of ii) null === this.inventory.itemAt(ui) && this.refill(ui, Ui)
      }
      refill(ii, ui) {
        const Ui = function(ii, ui, Ui, ei) {
          let Ri, Wi = 1 / 0;
          for (const mi of zi) {
            if (mi === ui) continue;
            const li = ei(mi);
            if (!li || mi < Xi.k && ui !== Ui) continue;
            const Gi = Qi(ii, li.name);
            void 0 !== Gi && Gi < Wi && (Ri = mi, Wi = Gi)
          }
          return Ri
        }(ui, ii, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Ui && this.inventory.swap(ii, Ui)
      }
    }

    function di(ii) {
      return !!vi(ii) || Zi(ii)
    }
    var si = Ui(65333),
      Oi = Ui(96),
      ti = Ui(1320),
      Ti = Ui.n(ti);
    const qi = "Lucky Clover",
      gi = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ri(ii) {
      return gi[ii][0]
    }

    function ki(ii) {
      return li.filter((ui => ii >= ri(ui)))
    }
    var ji = Ui(476),
      ni = Ui(4538),
      Vi = Ui(1329),
      Hi = Ui(1347),
      Ei = Ui(5671),
      fi = Ui(2778),
      Ni = Ui(42352),
      yi = Ui(1845);
    var Ki = Ui(4800),
      ci = Ui(1366);
    const oi = {
      Basic: mi.v.whiteUiText,
      Rare: mi.v.goldUiText,
      Super: mi.v.cyanUiText
    };
    let Fi = 1;

    function xi() {
      const ii = (0, ni.o)("currencyAmounts"),
        ui = null === ii || void 0 === ii ? void 0 : ii.Clovers;
      return !ui || ui.hidden ? null : (0, ci.jsx)(Ni.g, {
        children: (0, ci.jsx)(ai, {
          amount: ui.amount
        })
      })
    }

    function ai(ii) {
      var ui, Ui, ei;
      let {
        amount: Wi
      } = ii;
      const Gi = (0, Vi.l)(),
        Ii = (0, Ei.c)(),
        [vi, Si] = (0, Ri.useState)(Wi),
        [Pi, Di] = (0, Ri.useState)(null),
        [Zi, Xi] = (0, Ri.useState)(0),
        [Qi, zi] = (0, Ri.useState)([]),
        Yi = (0, Ri.useRef)(Wi),
        di = (0, Ri.useRef)(!1),
        si = (0, Ri.useRef)(null),
        ti = (0, Hi.k)(Gi, ji.r.SHOP);
      (0, Ri.useEffect)((() => {
        const ii = Yi.current;
        if (Yi.current = Wi, Wi <= ii || ti) return void Si(Wi);
        const ui = Ii || Qi.length > 0 || (0, Ki.e)() ? 0 : (Ui = Wi - ii, ei = !di.current, Ui <= 0 || !ei && Ui < 40 ? 0 : Math.min(4, Math.ceil(Ui / 30)));
        var Ui, ei;
        if (di.current = !0, ki(Wi).length > ki(ii).length && Xi(Fi++), ui > 0) {
          const ii = [];
          for (let Ui = 0; Ui < ui; Ui++) ii.push({
            id: Fi++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Ui
          });
          zi((ui => [...ui, ...ii]))
        }
        const Ri = ui > 0 ? 600 : 0;
        Di({
          id: Fi++,
          delayMs: Ri
        });
        const li = performance.now() + Ri;
        let Gi = 0;
        const vi = ui => {
          const Ui = mi.c.clamp((ui - li) / 600, 0, 1);
          Si(Math.round(ii + (Wi - ii) * Ui)), Ui < 1 && (Gi = requestAnimationFrame(vi))
        };
        return Gi = requestAnimationFrame(vi), () => {
          cancelAnimationFrame(Gi)
        }
      }), [Wi, ti]);
      const gi = function(ii) {
          var ui;
          const Ui = null !== (ui = li.find((ui => ii < ri(ui)))) && void 0 !== ui ? ui : "Super";
          return {
            rarity: Ui,
            progress: mi.c.clamp(ii / ri(Ui), 0, 1)
          }
        }(vi),
        ni = ki(vi).at(-1);
      return (0, ci.jsxs)(ci.Fragment, {
        children: [(0, ci.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, ci.jsxs)("div", {
            className: Ti()("LuckyCloverWallet", {
              Capped: ni && "Basic" !== ni
            }),
            style: ni && {
              "--luckyTierColour": oi[ni]
            },
            children: [(0, ci.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${gi.progress})`
              }
            }), Zi > 0 && (0, ci.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ui=null===Pi||void 0===Pi?void 0:Pi.delayMs)&&void 0!==ui?ui:0}ms`
              }
            }, Zi), (0, ci.jsx)("div", {
              ref: si,
              className: Ti()("LuckyCloverWalletIcon", Pi && "Bounce"),
              style: {
                animationDelay: `${null!==(ei=null===Pi||void 0===Pi?void 0:Pi.delayMs)&&void 0!==ei?ei:0}ms`
              },
              children: (0, ci.jsx)(fi.c, {
                itemName: qi,
                amount: 0
              })
            }, null !== (Ui = null === Pi || void 0 === Pi ? void 0 : Pi.id) && void 0 !== Ui ? Ui : 0), (0, ci.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: vi
            }), ni && (0, ci.jsx)(yi.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Oi.createPortal)(Qi.map((ii => (0, ci.jsx)(Ai, {
          flyer: ii,
          target: si,
          onDone: () => {
            zi((ui => ui.filter((ui => ui.id !== ii.id))))
          }
        }, ii.id))), document.body)]
      })
    }

    function Ai(ii) {
      let {
        flyer: ui,
        target: Ui,
        onDone: ei
      } = ii;
      const Wi = (0, Ri.useRef)(null);
      return (0, Ri.useEffect)((() => {
        var ii;
        const Ri = null === (ii = Ui.current) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
        if (!Wi.current || !Ri) return void ei();
        const {
          x: mi,
          y: li
        } = ui, Gi = mi + 140 * (Math.random() - .5), Ii = li - 30 - 40 * Math.random(), vi = Wi.current.offsetWidth || Ri.width, Si = Ri.left + (Ri.width - vi) / 2, Pi = Ri.top + (Ri.height - vi) / 2, Di = Wi.current.animate([{
          transform: `translate(${mi}px, ${li}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Gi}px, ${Ii}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Si}px, ${Pi}px) scale(${Ri.width/vi})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ui.delayMs,
          fill: "backwards"
        });
        return Di.onfinish = ei, () => {
          Di.cancel()
        }
      }), []), (0, ci.jsx)("div", {
        ref: Wi,
        className: "LuckyCloverFlying",
        children: (0, ci.jsx)(fi.c, {
          itemName: qi,
          amount: 0
        })
      })
    }
    var Mi = Ui(31);
    const bi = "luckyGearUpgradeView",
      Ji = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function wi(ii) {
      var ui;
      return null !== (ui = Ji[ii.split(" ")[0]]) && void 0 !== ui ? ui : "#e07bff"
    }
    class Bi {
      constructor(ii, ui) {
        this.selectedSlot = ii, this.itemAt = ui, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      oS(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Ui, ei, Ri] of ii) this.rings.push({
          id: this.nextId++,
          slot: Ui,
          colour: wi(Ri),
          until: ui + 1200
        }), Ui !== this.selectedSlot() && this.unseen.set(Ui, {
          from: ei,
          to: Ri
        });
        this.dS()
      }
      xS() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ui = this.rings.filter((ui => ui.until > ii));
        let Ui = ui.length !== this.rings.length;
        this.rings = ui;
        for (const [ei, {
            from: Ri,
            to: Wi
          }] of this.unseen) {
          const ii = this.itemAt(ei);
          (ei === this.selectedSlot() || ii !== Wi && ii !== Ri) && (this.unseen.delete(ei), Ui = !0)
        }
        Ui && this.dS()
      }
      dS() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Mi.h.dS(bi, this.view)
      }
    }
    var Li = Ui(1928),
      Ci = Ui(65757);

    function iu(ii) {
      let {
        ring: ui
      } = ii;
      const [Ui, ei] = (0, Ri.useState)(null);
      return (0, Ri.useLayoutEffect)((() => {
        var ii, Ui;
        ei(null !== (ii = null === (Ui = (0, Ci.d)(ui.slot)) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect()) && void 0 !== ii ? ii : null)
      }), [ui]), Ui ? (0, ci.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Ui.left,
          top: Ui.top,
          width: Ui.width,
          height: Ui.height,
          "--ringColour": ui.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function uu(ii) {
      let {
        slot: ui
      } = ii;
      const [Ui, ei] = (0, Ri.useState)(null);
      return (0, Ri.useLayoutEffect)((() => {
        const ii = new MutationObserver((() => {
          Ri()
        }));
        let Ui = null;
        const Ri = () => {
          var Ri, Wi;
          const mi = null !== (Ri = null !== (Wi = document.querySelector(".BottomMiddleElements")) && void 0 !== Wi ? Wi : document.querySelector(".InGameUi")) && void 0 !== Ri ? Ri : document.body;
          mi !== Ui && (ii.disconnect(), ii.observe(mi, {
            childList: !0,
            subtree: !0
          }), Ui = mi), ei((0, Ci.d)(ui))
        };
        return Ri(), () => {
          ii.disconnect()
        }
      }), [ui]), Ui ? (0, Oi.createPortal)((0, ci.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Ui) : null
    }

    function Uu(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, Li.i)(bi, ui.getView());
      return (0, ci.jsxs)(ci.Fragment, {
        children: [Ui.rings.map((ii => (0, ci.jsx)(iu, {
          ring: ii
        }, ii.id))), Ui.unseenSlots.map((ii => (0, ci.jsx)(uu, {
          slot: ii
        }, ii)))]
      })
    }
    const eu = function(ii, ui, Ui, mi) {
      let li, {
        localPlayerId: Gi
      } = mi;
      const Ii = new si.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        vi = new Yi({
          itemAt: ii => li.getItemSlot(Gi, ii),
          selectedSlot: () => li.getSelectedInventorySlotI(Gi),
          swap: (ii, ui) => {
            li.swapInventorySlots(ii, ui)
          }
        }),
        Si = new Bi((() => li.getSelectedInventorySlotI(Gi)), (ii => {
          var ui;
          return null === (ui = li.getItemSlot(Gi, ii)) || void 0 === ui ? void 0 : ui.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Wi.c)()
        },
        onCreate: ii => {
          li = ii, Ii.open(li, (0, Ri.createElement)(Ri.Fragment, null, (0, Ri.createElement)(xi), (0, Ri.createElement)(Uu, {
            controller: Si
          })))
        },
        onClose: () => {
          Ii.close()
        },
        xS: () => {
          vi.xS(), Si.xS()
        },
        onReceivedMessageFromServer: (ii, ui) => {
          "luckyGearUpgrade" !== ii ? Ii.oS(ii, ui) : Si.oS(ui)
        },
        onPlayerChangeBlock: (ii, ui, Ui, ei, Ri, Wi) => {
          "Air" !== Wi && vi.onPlace(Wi)
        },
        onPlayerDropItem: (ii, ui, Ui, ei) => {
          vi.onDrop(ui, ei)
        },
        onPlayerAltAction: (ii, ui, Ui, Ri, Wi, mi) => {
          if (!mi || "Mesh" !== li.getEntityType(mi)) return;
          const Gi = li.getEntityName(mi),
            Ii = Object.values(ei).find((ii => ii.name === Gi));
          Ii && li.openShop(ii, !1, Ii.shopTab)
        }
      }
    }
  },
  65757: (ii, ui, Ui) => {
    function ei(ii) {
      return document.querySelector(`.HotBar [data-inven-idx="${ii}"]`)
    }
    Ui.d(ui, {
      d: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
export const id = 24;
export const ids = [24];
export const modules = {
  65693: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Br
    });
    const kt = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var St = Bt(69),
      Nt = Bt(65208),
      gt = Bt(155);
    const Lt = ["Basic", "Rare", "Super"];

    function Yt(tt, rt) {
      return `${"Basic"===rt?"":`${rt} `}${"Simple"===tt?"":`${tt} `}Lucky Block`
    }
    const Dt = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((tt => Lt.map((rt => [Yt(tt, rt), {
      category: tt,
      rarity: rt
    }])))));
    Dt.keys();

    function dt(tt) {
      return Dt.get(tt)
    }
    const xt = "Obsidian",
      nt = ["Cobweb"],
      Ut = [...["Red", "Blue", "Green", "Yellow"].map((tt => `${(0,gt.H)(tt)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", xt, ...nt];

    function Mt(tt) {
      return Ut.includes(tt)
    }
    var it = Bt(467);

    function Wt(tt, rt) {
      const Bt = dt(tt);
      if (Bt) {
        const tt = dt(rt);
        if (!tt) return;
        const kt = Lt.length - 1 - Lt.indexOf(tt.rarity);
        return (tt.category === Bt.category ? 0 : 1) * Lt.length + kt
      }
      if (!Mt(tt)) return;
      if (rt === tt) return 0;
      const kt = tt => Mt(tt) && !nt.includes(tt) && tt !== xt;
      return kt(tt) && kt(rt) ? 1 : void 0
    }
    const ft = [...Array.from({
      length: it.o - it.k
    }, ((tt, rt) => it.k + rt)), ...Array.from({
      length: it.k
    }, ((tt, rt) => rt))];
    class Kt {
      constructor(tt) {
        this.inventory = tt, this.pending = new Map
      }
      onPlace(tt) {
        var rt;
        const Bt = this.inventory.selectedSlot(),
          kt = this.inventory.itemAt(Bt);
        (null === kt || void 0 === kt ? void 0 : kt.name) === tt && (null !== (rt = kt.amount) && void 0 !== rt ? rt : 1) <= 1 && Zt(tt) && this.pending.set(Bt, tt)
      }
      onDrop(tt, rt) {
        rt < it.k && null === this.inventory.itemAt(rt) && Zt(tt) && this.refill(rt, tt)
      }
      kn() {
        const tt = [...this.pending];
        this.pending.clear();
        for (const [rt, Bt] of tt) null === this.inventory.itemAt(rt) && this.refill(rt, Bt)
      }
      refill(tt, rt) {
        const Bt = function(tt, rt, Bt, kt) {
          let St, Nt = 1 / 0;
          for (const gt of ft) {
            if (gt === rt) continue;
            const Lt = kt(gt);
            if (!Lt || gt < it.k && rt !== Bt) continue;
            const Yt = Wt(tt, Lt.name);
            void 0 !== Yt && Yt < Nt && (St = gt, Nt = Yt)
          }
          return St
        }(rt, tt, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Bt && this.inventory.swap(tt, Bt)
      }
    }

    function Zt(tt) {
      return !!dt(tt) || Mt(tt)
    }
    var Xt = Bt(65216),
      Qt = Bt(91),
      wt = Bt(1313),
      ht = Bt.n(wt);
    const Ot = "Lucky Clover",
      jt = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Pt(tt) {
      return jt[tt][0]
    }

    function ct(tt) {
      return Lt.filter((rt => tt >= Pt(rt)))
    }
    var bt = Bt(471),
      mt = Bt(4414),
      yt = Bt(1316),
      Ft = Bt(1326),
      pt = Bt(5548),
      st = Bt(2755),
      Ct = Bt(42447),
      Vt = Bt(1815);
    var Tt = Bt(4688),
      ut = Bt(1338);
    const Jt = {
      Basic: gt.w.whiteUiText,
      Rare: gt.w.goldUiText,
      Super: gt.w.cyanUiText
    };
    let At = 1;

    function qt() {
      const tt = (0, mt.n)("currencyAmounts"),
        rt = null === tt || void 0 === tt ? void 0 : tt.Clovers;
      return !rt || rt.hidden ? null : (0, ut.jsx)(Ct.i, {
        children: (0, ut.jsx)(zt, {
          amount: rt.amount
        })
      })
    }

    function zt(tt) {
      var rt, Bt, kt;
      let {
        amount: Nt
      } = tt;
      const Yt = (0, yt.m)(),
        Dt = (0, pt.e)(),
        [dt, xt] = (0, St.useState)(Nt),
        [nt, Ut] = (0, St.useState)(null),
        [Mt, it] = (0, St.useState)(0),
        [Wt, ft] = (0, St.useState)([]),
        Kt = (0, St.useRef)(Nt),
        Zt = (0, St.useRef)(!1),
        Xt = (0, St.useRef)(null),
        wt = (0, Ft.j)(Yt, bt.j.SHOP);
      (0, St.useEffect)((() => {
        const tt = Kt.current;
        if (Kt.current = Nt, Nt <= tt || wt) return void xt(Nt);
        const rt = Dt || Wt.length > 0 || (0, Tt.d)() ? 0 : (Bt = Nt - tt, kt = !Zt.current, Bt <= 0 || !kt && Bt < 40 ? 0 : Math.min(4, Math.ceil(Bt / 30)));
        var Bt, kt;
        if (Zt.current = !0, ct(Nt).length > ct(tt).length && it(At++), rt > 0) {
          const tt = [];
          for (let Bt = 0; Bt < rt; Bt++) tt.push({
            id: At++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Bt
          });
          ft((rt => [...rt, ...tt]))
        }
        const St = rt > 0 ? 600 : 0;
        Ut({
          id: At++,
          delayMs: St
        });
        const Lt = performance.now() + St;
        let Yt = 0;
        const dt = rt => {
          const Bt = gt.c.clamp((rt - Lt) / 600, 0, 1);
          xt(Math.round(tt + (Nt - tt) * Bt)), Bt < 1 && (Yt = requestAnimationFrame(dt))
        };
        return Yt = requestAnimationFrame(dt), () => {
          cancelAnimationFrame(Yt)
        }
      }), [Nt, wt]);
      const jt = function(tt) {
          var rt;
          const Bt = null !== (rt = Lt.find((rt => tt < Pt(rt)))) && void 0 !== rt ? rt : "Super";
          return {
            rarity: Bt,
            progress: gt.c.clamp(tt / Pt(Bt), 0, 1)
          }
        }(dt),
        mt = ct(dt).at(-1);
      return (0, ut.jsxs)(ut.Fragment, {
        children: [(0, ut.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, ut.jsxs)("div", {
            className: ht()("LuckyCloverWallet", {
              Capped: mt && "Basic" !== mt
            }),
            style: mt && {
              "--luckyTierColour": Jt[mt]
            },
            children: [(0, ut.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${jt.progress})`
              }
            }), Mt > 0 && (0, ut.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(rt=null===nt||void 0===nt?void 0:nt.delayMs)&&void 0!==rt?rt:0}ms`
              }
            }, Mt), (0, ut.jsx)("div", {
              ref: Xt,
              className: ht()("LuckyCloverWalletIcon", nt && "Bounce"),
              style: {
                animationDelay: `${null!==(kt=null===nt||void 0===nt?void 0:nt.delayMs)&&void 0!==kt?kt:0}ms`
              },
              children: (0, ut.jsx)(st.e, {
                itemName: Ot,
                amount: 0
              })
            }, null !== (Bt = null === nt || void 0 === nt ? void 0 : nt.id) && void 0 !== Bt ? Bt : 0), (0, ut.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: dt
            }), mt && (0, ut.jsx)(Vt.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Qt.createPortal)(Wt.map((tt => (0, ut.jsx)(lt, {
          flyer: tt,
          target: Xt,
          onDone: () => {
            ft((rt => rt.filter((rt => rt.id !== tt.id))))
          }
        }, tt.id))), document.body)]
      })
    }

    function lt(tt) {
      let {
        flyer: rt,
        target: Bt,
        onDone: kt
      } = tt;
      const Nt = (0, St.useRef)(null);
      return (0, St.useEffect)((() => {
        var tt;
        const St = null === (tt = Bt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (!Nt.current || !St) return void kt();
        const {
          x: gt,
          y: Lt
        } = rt, Yt = gt + 140 * (Math.random() - .5), Dt = Lt - 30 - 40 * Math.random(), dt = Nt.current.offsetWidth || St.width, xt = St.left + (St.width - dt) / 2, nt = St.top + (St.height - dt) / 2, Ut = Nt.current.animate([{
          transform: `translate(${gt}px, ${Lt}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Yt}px, ${Dt}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${xt}px, ${nt}px) scale(${St.width/dt})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: rt.delayMs,
          fill: "backwards"
        });
        return Ut.onfinish = kt, () => {
          Ut.cancel()
        }
      }), []), (0, ut.jsx)("div", {
        ref: Nt,
        className: "LuckyCloverFlying",
        children: (0, ut.jsx)(st.e, {
          itemName: Ot,
          amount: 0
        })
      })
    }
    var ot = Bt(19);
    const et = "luckyGearUpgradeView",
      Ht = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function vt(tt) {
      var rt;
      return null !== (rt = Ht[tt.split(" ")[0]]) && void 0 !== rt ? rt : "#e07bff"
    }
    class It {
      constructor(tt, rt) {
        this.selectedSlot = tt, this.itemAt = rt, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      rn(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Bt, kt, St] of tt) this.rings.push({
          id: this.nextId++,
          slot: Bt,
          colour: vt(St),
          until: rt + 1200
        }), Bt !== this.selectedSlot() && this.unseen.set(Bt, {
          from: kt,
          to: St
        });
        this.Fx()
      }
      kn() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const rt = this.rings.filter((rt => rt.until > tt));
        let Bt = rt.length !== this.rings.length;
        this.rings = rt;
        for (const [kt, {
            from: St,
            to: Nt
          }] of this.unseen) {
          const tt = this.itemAt(kt);
          (kt === this.selectedSlot() || tt !== Nt && tt !== St) && (this.unseen.delete(kt), Bt = !0)
        }
        Bt && this.Fx()
      }
      Fx() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, ot.g.Fx(et, this.view)
      }
    }
    var Gt = Bt(1895),
      Rt = Bt(65604);

    function Et(tt) {
      let {
        ring: rt
      } = tt;
      const [Bt, kt] = (0, St.useState)(null);
      return (0, St.useLayoutEffect)((() => {
        var tt, Bt;
        kt(null !== (tt = null === (Bt = (0, Rt.b)(rt.slot)) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect()) && void 0 !== tt ? tt : null)
      }), [rt]), Bt ? (0, ut.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Bt.left,
          top: Bt.top,
          width: Bt.width,
          height: Bt.height,
          "--ringColour": rt.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function tr(tt) {
      let {
        slot: rt
      } = tt;
      const [Bt, kt] = (0, St.useState)(null);
      return (0, St.useLayoutEffect)((() => {
        const tt = new MutationObserver((() => {
          St()
        }));
        let Bt = null;
        const St = () => {
          var St, Nt;
          const gt = null !== (St = null !== (Nt = document.querySelector(".BottomMiddleElements")) && void 0 !== Nt ? Nt : document.querySelector(".InGameUi")) && void 0 !== St ? St : document.body;
          gt !== Bt && (tt.disconnect(), tt.observe(gt, {
            childList: !0,
            subtree: !0
          }), Bt = gt), kt((0, Rt.b)(rt))
        };
        return St(), () => {
          tt.disconnect()
        }
      }), [rt]), Bt ? (0, Qt.createPortal)((0, ut.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Bt) : null
    }

    function rr(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Gt.g)(et, rt.getView());
      return (0, ut.jsxs)(ut.Fragment, {
        children: [Bt.rings.map((tt => (0, ut.jsx)(Et, {
          ring: tt
        }, tt.id))), Bt.unseenSlots.map((tt => (0, ut.jsx)(tr, {
          slot: tt
        }, tt)))]
      })
    }
    const Br = function(tt, rt, Bt, gt) {
      let Lt, {
        localPlayerId: Yt
      } = gt;
      const Dt = new Xt.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        dt = new Kt({
          itemAt: tt => Lt.getItemSlot(Yt, tt),
          selectedSlot: () => Lt.getSelectedInventorySlotI(Yt),
          swap: (tt, rt) => {
            Lt.swapInventorySlots(tt, rt)
          }
        }),
        xt = new It((() => Lt.getSelectedInventorySlotI(Yt)), (tt => {
          var rt;
          return null === (rt = Lt.getItemSlot(Yt, tt)) || void 0 === rt ? void 0 : rt.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Nt.d)()
        },
        onCreate: tt => {
          Lt = tt, Dt.open(Lt, (0, St.createElement)(St.Fragment, null, (0, St.createElement)(qt), (0, St.createElement)(rr, {
            controller: xt
          })))
        },
        onClose: () => {
          Dt.close()
        },
        kn: () => {
          dt.kn(), xt.kn()
        },
        onReceivedMessageFromServer: (tt, rt) => {
          "luckyGearUpgrade" !== tt ? Dt.rn(tt, rt) : xt.rn(rt)
        },
        onPlayerChangeBlock: (tt, rt, Bt, kt, St, Nt) => {
          "Air" !== Nt && dt.onPlace(Nt)
        },
        onPlayerDropItem: (tt, rt, Bt, kt) => {
          dt.onDrop(rt, kt)
        },
        onPlayerAltAction: (tt, rt, Bt, St, Nt, gt) => {
          if (!gt || "Mesh" !== Lt.getEntityType(gt)) return;
          const Yt = Lt.getEntityName(gt),
            Dt = Object.values(kt).find((tt => tt.name === Yt));
          Dt && Lt.openShop(tt, !1, Dt.shopTab)
        }
      }
    }
  },
  65604: (tt, rt, Bt) => {
    function kt(tt) {
      return document.querySelector(`.HotBar [data-inven-idx="${tt}"]`)
    }
    Bt.d(rt, {
      b: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
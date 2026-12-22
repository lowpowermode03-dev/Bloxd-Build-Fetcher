export const id = 24;
export const ids = [24];
export const modules = {
  65860: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Gm
    });
    const Qk = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var hk = Gk(68),
      ck = Gk(65363),
      xk = Gk(450);
    const Hk = ["Basic", "Rare", "Super"];

    function Jk(kk, mk) {
      return `${"Basic"===mk?"":`${mk} `}${"Simple"===kk?"":`${kk} `}Lucky Block`
    }
    const dk = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((kk => Hk.map((mk => [Jk(kk, mk), {
      category: kk,
      rarity: mk
    }])))));
    dk.keys();

    function Zk(kk) {
      return dk.get(kk)
    }
    const jk = "Obsidian",
      Mk = ["Cobweb"],
      nk = [...["Red", "Blue", "Green", "Yellow"].map((kk => `${(0,xk.I)(kk)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", jk, ...Mk];

    function ek(kk) {
      return nk.includes(kk)
    }
    var Xk = Gk(745);

    function Uk(kk, mk) {
      const Gk = Zk(kk);
      if (Gk) {
        const kk = Zk(mk);
        if (!kk) return;
        const Qk = Hk.length - 1 - Hk.indexOf(kk.rarity);
        return (kk.category === Gk.category ? 0 : 1) * Hk.length + Qk
      }
      if (!ek(kk)) return;
      if (mk === kk) return 0;
      const Qk = kk => ek(kk) && !Mk.includes(kk) && kk !== jk;
      return Qk(kk) && Qk(mk) ? 1 : void 0
    }
    const gk = [...Array.from({
      length: Xk.n - Xk.k
    }, ((kk, mk) => Xk.k + mk)), ...Array.from({
      length: Xk.k
    }, ((kk, mk) => mk))];
    class lk {
      constructor(kk) {
        this.inventory = kk, this.pending = new Map
      }
      onPlace(kk) {
        var mk;
        const Gk = this.inventory.selectedSlot(),
          Qk = this.inventory.itemAt(Gk);
        (null === Qk || void 0 === Qk ? void 0 : Qk.name) === kk && (null !== (mk = Qk.amount) && void 0 !== mk ? mk : 1) <= 1 && pk(kk) && this.pending.set(Gk, kk)
      }
      onDrop(kk, mk) {
        mk < Xk.k && null === this.inventory.itemAt(mk) && pk(kk) && this.refill(mk, kk)
      }
      kM() {
        const kk = [...this.pending];
        this.pending.clear();
        for (const [mk, Gk] of kk) null === this.inventory.itemAt(mk) && this.refill(mk, Gk)
      }
      refill(kk, mk) {
        const Gk = function(kk, mk, Gk, Qk) {
          let hk, ck = 1 / 0;
          for (const xk of gk) {
            if (xk === mk) continue;
            const Hk = Qk(xk);
            if (!Hk || xk < Xk.k && mk !== Gk) continue;
            const Jk = Uk(kk, Hk.name);
            void 0 !== Jk && Jk < ck && (hk = xk, ck = Jk)
          }
          return hk
        }(mk, kk, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Gk && this.inventory.swap(kk, Gk)
      }
    }

    function pk(kk) {
      return !!Zk(kk) || ek(kk)
    }
    var qk = Gk(65372),
      Ck = Gk(87),
      Rk = Gk(1291),
      Pk = Gk.n(Rk);
    const Lk = "Lucky Clover",
      ik = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Ik(kk) {
      return ik[kk][0]
    }

    function Tk(kk) {
      return Hk.filter((mk => kk >= Ik(mk)))
    }
    var vk = Gk(439),
      Sk = Gk(4249),
      uk = Gk(1298),
      Dk = Gk(1307),
      ak = Gk(5408),
      wk = Gk(2748),
      Ek = Gk(42350),
      Yk = Gk(1807);
    var Ok = Gk(4513),
      Kk = Gk(1322);
    const bk = {
      Basic: xk.t.whiteUiText,
      Rare: xk.t.goldUiText,
      Super: xk.t.cyanUiText
    };
    let tk = 1;

    function Bk() {
      const kk = (0, Sk.n)("currencyAmounts"),
        mk = null === kk || void 0 === kk ? void 0 : kk.Clovers;
      return !mk || mk.hidden ? null : (0, Kk.jsx)(Ek.g, {
        children: (0, Kk.jsx)(Nk, {
          amount: mk.amount
        })
      })
    }

    function Nk(kk) {
      var mk, Gk, Qk;
      let {
        amount: ck
      } = kk;
      const Jk = (0, uk.j)(),
        dk = (0, ak.e)(),
        [Zk, jk] = (0, hk.useState)(ck),
        [Mk, nk] = (0, hk.useState)(null),
        [ek, Xk] = (0, hk.useState)(0),
        [Uk, gk] = (0, hk.useState)([]),
        lk = (0, hk.useRef)(ck),
        pk = (0, hk.useRef)(!1),
        qk = (0, hk.useRef)(null),
        Rk = (0, Dk.g)(Jk, vk.p.SHOP);
      (0, hk.useEffect)((() => {
        const kk = lk.current;
        if (lk.current = ck, ck <= kk || Rk) return void jk(ck);
        const mk = dk || Uk.length > 0 || (0, Ok.c)() ? 0 : (Gk = ck - kk, Qk = !pk.current, Gk <= 0 || !Qk && Gk < 40 ? 0 : Math.min(4, Math.ceil(Gk / 30)));
        var Gk, Qk;
        if (pk.current = !0, Tk(ck).length > Tk(kk).length && Xk(tk++), mk > 0) {
          const kk = [];
          for (let Gk = 0; Gk < mk; Gk++) kk.push({
            id: tk++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Gk
          });
          gk((mk => [...mk, ...kk]))
        }
        const hk = mk > 0 ? 600 : 0;
        nk({
          id: tk++,
          delayMs: hk
        });
        const Hk = performance.now() + hk;
        let Jk = 0;
        const Zk = mk => {
          const Gk = xk.d.clamp((mk - Hk) / 600, 0, 1);
          jk(Math.round(kk + (ck - kk) * Gk)), Gk < 1 && (Jk = requestAnimationFrame(Zk))
        };
        return Jk = requestAnimationFrame(Zk), () => {
          cancelAnimationFrame(Jk)
        }
      }), [ck, Rk]);
      const ik = function(kk) {
          var mk;
          const Gk = null !== (mk = Hk.find((mk => kk < Ik(mk)))) && void 0 !== mk ? mk : "Super";
          return {
            rarity: Gk,
            progress: xk.d.clamp(kk / Ik(Gk), 0, 1)
          }
        }(Zk),
        Sk = Tk(Zk).at(-1);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Kk.jsxs)("div", {
            className: Pk()("LuckyCloverWallet", {
              Capped: Sk && "Basic" !== Sk
            }),
            style: Sk && {
              "--luckyTierColour": bk[Sk]
            },
            children: [(0, Kk.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ik.progress})`
              }
            }), ek > 0 && (0, Kk.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(mk=null===Mk||void 0===Mk?void 0:Mk.delayMs)&&void 0!==mk?mk:0}ms`
              }
            }, ek), (0, Kk.jsx)("div", {
              ref: qk,
              className: Pk()("LuckyCloverWalletIcon", Mk && "Bounce"),
              style: {
                animationDelay: `${null!==(Qk=null===Mk||void 0===Mk?void 0:Mk.delayMs)&&void 0!==Qk?Qk:0}ms`
              },
              children: (0, Kk.jsx)(wk.b, {
                itemName: Lk,
                amount: 0
              })
            }, null !== (Gk = null === Mk || void 0 === Mk ? void 0 : Mk.id) && void 0 !== Gk ? Gk : 0), (0, Kk.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Zk
            }), Sk && (0, Kk.jsx)(Yk.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Ck.createPortal)(Uk.map((kk => (0, Kk.jsx)(Wk, {
          flyer: kk,
          target: qk,
          onDone: () => {
            gk((mk => mk.filter((mk => mk.id !== kk.id))))
          }
        }, kk.id))), document.body)]
      })
    }

    function Wk(kk) {
      let {
        flyer: mk,
        target: Gk,
        onDone: Qk
      } = kk;
      const ck = (0, hk.useRef)(null);
      return (0, hk.useEffect)((() => {
        var kk;
        const hk = null === (kk = Gk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        if (!ck.current || !hk) return void Qk();
        const {
          x: xk,
          y: Hk
        } = mk, Jk = xk + 140 * (Math.random() - .5), dk = Hk - 30 - 40 * Math.random(), Zk = ck.current.offsetWidth || hk.width, jk = hk.left + (hk.width - Zk) / 2, Mk = hk.top + (hk.height - Zk) / 2, nk = ck.current.animate([{
          transform: `translate(${xk}px, ${Hk}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Jk}px, ${dk}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${jk}px, ${Mk}px) scale(${hk.width/Zk})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: mk.delayMs,
          fill: "backwards"
        });
        return nk.onfinish = Qk, () => {
          nk.cancel()
        }
      }), []), (0, Kk.jsx)("div", {
        ref: ck,
        className: "LuckyCloverFlying",
        children: (0, Kk.jsx)(wk.b, {
          itemName: Lk,
          amount: 0
        })
      })
    }
    var Vk = Gk(27);
    const zk = "luckyGearUpgradeView",
      Ak = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function yk(kk) {
      var mk;
      return null !== (mk = Ak[kk.split(" ")[0]]) && void 0 !== mk ? mk : "#e07bff"
    }
    class Fk {
      constructor(kk, mk) {
        this.selectedSlot = kk, this.itemAt = mk, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      fj(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Gk, Qk, hk] of kk) this.rings.push({
          id: this.nextId++,
          slot: Gk,
          colour: yk(hk),
          until: mk + 1200
        }), Gk !== this.selectedSlot() && this.unseen.set(Gk, {
          from: Qk,
          to: hk
        });
        this.Ij()
      }
      kM() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const mk = this.rings.filter((mk => mk.until > kk));
        let Gk = mk.length !== this.rings.length;
        this.rings = mk;
        for (const [Qk, {
            from: hk,
            to: ck
          }] of this.unseen) {
          const kk = this.itemAt(Qk);
          (Qk === this.selectedSlot() || kk !== ck && kk !== hk) && (this.unseen.delete(Qk), Gk = !0)
        }
        Gk && this.Ij()
      }
      Ij() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Vk.l.Ij(zk, this.view)
      }
    }
    var fk = Gk(1905),
      rk = Gk(65783);

    function sk(kk) {
      let {
        ring: mk
      } = kk;
      const [Gk, Qk] = (0, hk.useState)(null);
      return (0, hk.useLayoutEffect)((() => {
        var kk, Gk;
        Qk(null !== (kk = null === (Gk = (0, rk.d)(mk.slot)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect()) && void 0 !== kk ? kk : null)
      }), [mk]), Gk ? (0, Kk.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Gk.left,
          top: Gk.top,
          width: Gk.width,
          height: Gk.height,
          "--ringColour": mk.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function km(kk) {
      let {
        slot: mk
      } = kk;
      const [Gk, Qk] = (0, hk.useState)(null);
      return (0, hk.useLayoutEffect)((() => {
        const kk = new MutationObserver((() => {
          hk()
        }));
        let Gk = null;
        const hk = () => {
          var hk, ck;
          const xk = null !== (hk = null !== (ck = document.querySelector(".BottomMiddleElements")) && void 0 !== ck ? ck : document.querySelector(".InGameUi")) && void 0 !== hk ? hk : document.body;
          xk !== Gk && (kk.disconnect(), kk.observe(xk, {
            childList: !0,
            subtree: !0
          }), Gk = xk), Qk((0, rk.d)(mk))
        };
        return hk(), () => {
          kk.disconnect()
        }
      }), [mk]), Gk ? (0, Ck.createPortal)((0, Kk.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Gk) : null
    }

    function mm(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, fk.k)(zk, mk.getView());
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [Gk.rings.map((kk => (0, Kk.jsx)(sk, {
          ring: kk
        }, kk.id))), Gk.unseenSlots.map((kk => (0, Kk.jsx)(km, {
          slot: kk
        }, kk)))]
      })
    }
    const Gm = function(kk, mk, Gk, xk) {
      let Hk, {
        localPlayerId: Jk
      } = xk;
      const dk = new qk.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Zk = new lk({
          itemAt: kk => Hk.getItemSlot(Jk, kk),
          selectedSlot: () => Hk.getSelectedInventorySlotI(Jk),
          swap: (kk, mk) => {
            Hk.swapInventorySlots(kk, mk)
          }
        }),
        jk = new Fk((() => Hk.getSelectedInventorySlotI(Jk)), (kk => {
          var mk;
          return null === (mk = Hk.getItemSlot(Jk, kk)) || void 0 === mk ? void 0 : mk.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, ck.c)()
        },
        onCreate: kk => {
          Hk = kk, dk.open(Hk, (0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(Bk), (0, hk.createElement)(mm, {
            controller: jk
          })))
        },
        onClose: () => {
          dk.close()
        },
        kM: () => {
          Zk.kM(), jk.kM()
        },
        onReceivedMessageFromServer: (kk, mk) => {
          "luckyGearUpgrade" !== kk ? dk.fj(kk, mk) : jk.fj(mk)
        },
        onPlayerChangeBlock: (kk, mk, Gk, Qk, hk, ck) => {
          "Air" !== ck && Zk.onPlace(ck)
        },
        onPlayerDropItem: (kk, mk, Gk, Qk) => {
          Zk.onDrop(mk, Qk)
        },
        onPlayerAltAction: (kk, mk, Gk, hk, ck, xk) => {
          if (!xk || "Mesh" !== Hk.getEntityType(xk)) return;
          const Jk = Hk.getEntityName(xk),
            dk = Object.values(Qk).find((kk => kk.name === Jk));
          dk && Hk.openShop(kk, !1, dk.shopTab)
        }
      }
    }
  },
  65783: (kk, mk, Gk) => {
    function Qk(kk) {
      return document.querySelector(`.HotBar [data-inven-idx="${kk}"]`)
    }
    Gk.d(mk, {
      d: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
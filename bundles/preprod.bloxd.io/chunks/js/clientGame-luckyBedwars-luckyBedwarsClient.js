export const id = 24;
export const ids = [24];
export const modules = {
  66566: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Qf
    });
    const aZ = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var sZ = QZ(74),
      GZ = QZ(66043),
      pZ = QZ(167);
    const yZ = ["Basic", "Rare", "Super"];

    function rZ(ZZ, fZ) {
      return `${"Basic"===fZ?"":`${fZ} `}${"Simple"===ZZ?"":`${ZZ} `}Lucky Block`
    }
    const NZ = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ZZ => yZ.map((fZ => [rZ(ZZ, fZ), {
      category: ZZ,
      rarity: fZ
    }])))));
    NZ.keys();

    function gZ(ZZ) {
      return NZ.get(ZZ)
    }
    const IZ = "Obsidian",
      CZ = ["Cobweb"],
      KZ = [...["Red", "Blue", "Green", "Yellow"].map((ZZ => `${(0,pZ.J)(ZZ)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", IZ, ...CZ];

    function vZ(ZZ) {
      return KZ.includes(ZZ)
    }
    var uZ = QZ(472);

    function qZ(ZZ, fZ) {
      const QZ = gZ(ZZ);
      if (QZ) {
        const ZZ = gZ(fZ);
        if (!ZZ) return;
        const aZ = yZ.length - 1 - yZ.indexOf(ZZ.rarity);
        return (ZZ.category === QZ.category ? 0 : 1) * yZ.length + aZ
      }
      if (!vZ(ZZ)) return;
      if (fZ === ZZ) return 0;
      const aZ = ZZ => vZ(ZZ) && !CZ.includes(ZZ) && ZZ !== IZ;
      return aZ(ZZ) && aZ(fZ) ? 1 : void 0
    }
    const zZ = [...Array.from({
      length: uZ.q - uZ.m
    }, ((ZZ, fZ) => uZ.m + fZ)), ...Array.from({
      length: uZ.m
    }, ((ZZ, fZ) => fZ))];
    class hZ {
      constructor(ZZ) {
        this.inventory = ZZ, this.pending = new Map
      }
      onPlace(ZZ) {
        var fZ;
        const QZ = this.inventory.selectedSlot(),
          aZ = this.inventory.itemAt(QZ);
        (null === aZ || void 0 === aZ ? void 0 : aZ.name) === ZZ && (null !== (fZ = aZ.amount) && void 0 !== fZ ? fZ : 1) <= 1 && oZ(ZZ) && this.pending.set(QZ, ZZ)
      }
      onDrop(ZZ, fZ) {
        fZ < uZ.m && null === this.inventory.itemAt(fZ) && oZ(ZZ) && this.refill(fZ, ZZ)
      }
      oC() {
        const ZZ = [...this.pending];
        this.pending.clear();
        for (const [fZ, QZ] of ZZ) null === this.inventory.itemAt(fZ) && this.refill(fZ, QZ)
      }
      refill(ZZ, fZ) {
        const QZ = function(ZZ, fZ, QZ, aZ) {
          let sZ, GZ = 1 / 0;
          for (const pZ of zZ) {
            if (pZ === fZ) continue;
            const yZ = aZ(pZ);
            if (!yZ || pZ < uZ.m && fZ !== QZ) continue;
            const rZ = qZ(ZZ, yZ.name);
            void 0 !== rZ && rZ < GZ && (sZ = pZ, GZ = rZ)
          }
          return sZ
        }(fZ, ZZ, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== QZ && this.inventory.swap(ZZ, QZ)
      }
    }

    function oZ(ZZ) {
      return !!gZ(ZZ) || vZ(ZZ)
    }
    var nZ = QZ(66047),
      JZ = QZ(92),
      cZ = QZ(1360),
      bZ = QZ.n(cZ);
    const AZ = "Lucky Clover",
      WZ = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function SZ(ZZ) {
      return WZ[ZZ][0]
    }

    function LZ(ZZ) {
      return yZ.filter((fZ => ZZ >= SZ(fZ)))
    }
    var eZ = QZ(481),
      MZ = QZ(4573),
      XZ = QZ(1364),
      dZ = QZ(1381),
      EZ = QZ(5803),
      tZ = QZ(2820),
      iZ = QZ(42900),
      HZ = QZ(1829);
    var PZ = QZ(4844),
      UZ = QZ(1902),
      kZ = QZ(1395);
    const VZ = {
      Basic: pZ.t.whiteUiText,
      Rare: pZ.t.goldUiText,
      Super: pZ.t.cyanUiText
    };
    let DZ = 1;

    function YZ() {
      const ZZ = (0, MZ.i)("currencyAmounts"),
        fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.Clovers;
      return !fZ || fZ.hidden ? null : (0, kZ.jsx)(iZ.e, {
        children: (0, kZ.jsx)(OZ, {
          amount: fZ.amount
        })
      })
    }

    function OZ(ZZ) {
      var fZ, QZ, aZ;
      let {
        amount: GZ
      } = ZZ;
      const rZ = (0, XZ.p)(),
        NZ = (0, EZ.d)(),
        [gZ, IZ] = (0, sZ.useState)(GZ),
        [CZ, KZ] = (0, sZ.useState)(null),
        [vZ, uZ] = (0, sZ.useState)(0),
        [qZ, zZ] = (0, sZ.useState)([]),
        hZ = (0, sZ.useRef)(GZ),
        oZ = (0, sZ.useRef)(!1),
        nZ = (0, sZ.useRef)(null),
        cZ = (0, dZ.m)(rZ, eZ.s.SHOP);
      (0, sZ.useEffect)((() => {
        const ZZ = hZ.current;
        if (hZ.current = GZ, GZ <= ZZ || cZ) return void IZ(GZ);
        const fZ = NZ || qZ.length > 0 || (0, PZ.b)() ? 0 : (QZ = GZ - ZZ, aZ = !oZ.current, QZ <= 0 || !aZ && QZ < 40 ? 0 : Math.min(4, Math.ceil(QZ / 30)));
        var QZ, aZ;
        if (oZ.current = !0, LZ(GZ).length > LZ(ZZ).length && uZ(DZ++), fZ > 0) {
          const ZZ = [];
          for (let QZ = 0; QZ < fZ; QZ++) ZZ.push({
            id: DZ++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * QZ
          });
          zZ((fZ => [...fZ, ...ZZ]))
        }
        const sZ = fZ > 0 ? 600 : 0;
        KZ({
          id: DZ++,
          delayMs: sZ
        });
        const yZ = performance.now() + sZ;
        let rZ = 0;
        const gZ = fZ => {
          const QZ = pZ.d.clamp((fZ - yZ) / 600, 0, 1);
          IZ(Math.round(ZZ + (GZ - ZZ) * QZ)), QZ < 1 && (rZ = requestAnimationFrame(gZ))
        };
        return rZ = requestAnimationFrame(gZ), () => {
          cancelAnimationFrame(rZ)
        }
      }), [GZ, cZ]);
      const WZ = function(ZZ) {
          var fZ;
          const QZ = null !== (fZ = yZ.find((fZ => ZZ < SZ(fZ)))) && void 0 !== fZ ? fZ : "Super";
          return {
            rarity: QZ,
            progress: pZ.d.clamp(ZZ / SZ(QZ), 0, 1)
          }
        }(gZ),
        MZ = LZ(gZ).at(-1);
      return (0, kZ.jsxs)(kZ.Fragment, {
        children: [(0, kZ.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, kZ.jsxs)("div", {
            className: bZ()("LuckyCloverWallet", {
              Capped: MZ && "Basic" !== MZ
            }),
            style: MZ && {
              "--luckyTierColour": VZ[MZ]
            },
            children: [(0, kZ.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${WZ.progress})`
              }
            }), vZ > 0 && (0, kZ.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(fZ=null===CZ||void 0===CZ?void 0:CZ.delayMs)&&void 0!==fZ?fZ:0}ms`
              }
            }, vZ), (0, kZ.jsx)("div", {
              ref: nZ,
              className: bZ()("LuckyCloverWalletIcon", CZ && "Bounce"),
              style: {
                animationDelay: `${null!==(aZ=null===CZ||void 0===CZ?void 0:CZ.delayMs)&&void 0!==aZ?aZ:0}ms`
              },
              children: (0, kZ.jsx)(tZ.d, {
                itemName: AZ,
                amount: 0
              })
            }, null !== (QZ = null === CZ || void 0 === CZ ? void 0 : CZ.id) && void 0 !== QZ ? QZ : 0), (0, kZ.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: gZ
            }), MZ && (0, kZ.jsx)(HZ.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, JZ.createPortal)(qZ.map((ZZ => (0, kZ.jsx)(FZ, {
          flyer: ZZ,
          target: nZ,
          onDone: () => {
            zZ((fZ => fZ.filter((fZ => fZ.id !== ZZ.id))))
          }
        }, ZZ.id))), (0, UZ.f)())]
      })
    }

    function FZ(ZZ) {
      let {
        flyer: fZ,
        target: QZ,
        onDone: aZ
      } = ZZ;
      const GZ = (0, sZ.useRef)(null);
      return (0, sZ.useEffect)((() => {
        var ZZ;
        const sZ = null === (ZZ = QZ.current) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
        if (!GZ.current || !sZ) return void aZ();
        const {
          x: pZ,
          y: yZ
        } = fZ, rZ = pZ + 140 * (Math.random() - .5), NZ = yZ - 30 - 40 * Math.random(), gZ = GZ.current.offsetWidth || sZ.width, IZ = sZ.left + (sZ.width - gZ) / 2, CZ = sZ.top + (sZ.height - gZ) / 2, KZ = GZ.current.animate([{
          transform: `translate(${pZ}px, ${yZ}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${rZ}px, ${NZ}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${IZ}px, ${CZ}px) scale(${sZ.width/gZ})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: fZ.delayMs,
          fill: "backwards"
        });
        return KZ.onfinish = aZ, () => {
          KZ.cancel()
        }
      }), []), (0, kZ.jsx)("div", {
        ref: GZ,
        className: "LuckyCloverFlying",
        children: (0, kZ.jsx)(tZ.d, {
          itemName: AZ,
          amount: 0
        })
      })
    }
    var TZ = QZ(23);
    const RZ = "luckyGearUpgradeView",
      mZ = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function lZ(ZZ) {
      var fZ;
      return null !== (fZ = mZ[ZZ.split(" ")[0]]) && void 0 !== fZ ? fZ : "#e07bff"
    }
    class xZ {
      constructor(ZZ, fZ) {
        this.selectedSlot = ZZ, this.itemAt = fZ, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      zC(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [QZ, aZ, sZ] of ZZ) this.rings.push({
          id: this.nextId++,
          slot: QZ,
          colour: lZ(sZ),
          until: fZ + 1200
        }), QZ !== this.selectedSlot() && this.unseen.set(QZ, {
          from: aZ,
          to: sZ
        });
        this.jI()
      }
      oC() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const fZ = this.rings.filter((fZ => fZ.until > ZZ));
        let QZ = fZ.length !== this.rings.length;
        this.rings = fZ;
        for (const [aZ, {
            from: sZ,
            to: GZ
          }] of this.unseen) {
          const ZZ = this.itemAt(aZ);
          (aZ === this.selectedSlot() || ZZ !== GZ && ZZ !== sZ) && (this.unseen.delete(aZ), QZ = !0)
        }
        QZ && this.jI()
      }
      jI() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, TZ.l.jI(RZ, this.view)
      }
    }
    var wZ = QZ(1900),
      jZ = QZ(66476);

    function BZ(ZZ) {
      let {
        ring: fZ
      } = ZZ;
      const [QZ, aZ] = (0, sZ.useState)(null);
      return (0, sZ.useLayoutEffect)((() => {
        var ZZ, QZ;
        aZ(null !== (ZZ = null === (QZ = (0, jZ.d)(fZ.slot)) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect()) && void 0 !== ZZ ? ZZ : null)
      }), [fZ]), QZ ? (0, kZ.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: QZ.left,
          top: QZ.top,
          width: QZ.width,
          height: QZ.height,
          "--ringColour": fZ.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Zf(ZZ) {
      let {
        slot: fZ
      } = ZZ;
      const [QZ, aZ] = (0, sZ.useState)(null);
      return (0, sZ.useLayoutEffect)((() => {
        const ZZ = new MutationObserver((() => {
          sZ()
        }));
        let QZ = null;
        const sZ = () => {
          var sZ, GZ;
          const pZ = null !== (sZ = null !== (GZ = document.querySelector(".BottomMiddleElements")) && void 0 !== GZ ? GZ : document.querySelector(".InGameUi")) && void 0 !== sZ ? sZ : document.body;
          pZ !== QZ && (ZZ.disconnect(), ZZ.observe(pZ, {
            childList: !0,
            subtree: !0
          }), QZ = pZ), aZ((0, jZ.d)(fZ))
        };
        return sZ(), () => {
          ZZ.disconnect()
        }
      }), [fZ]), QZ ? (0, JZ.createPortal)((0, kZ.jsx)("div", {
        className: "LuckyGearUnseen"
      }), QZ) : null
    }

    function ff(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, wZ.k)(RZ, fZ.getView());
      return (0, kZ.jsxs)(kZ.Fragment, {
        children: [QZ.rings.map((ZZ => (0, kZ.jsx)(BZ, {
          ring: ZZ
        }, ZZ.id))), QZ.unseenSlots.map((ZZ => (0, kZ.jsx)(Zf, {
          slot: ZZ
        }, ZZ)))]
      })
    }
    const Qf = function(ZZ, fZ, QZ, pZ) {
      let yZ, {
        localPlayerId: rZ
      } = pZ;
      const NZ = new nZ.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        gZ = new hZ({
          itemAt: ZZ => yZ.getItemSlot(rZ, ZZ),
          selectedSlot: () => yZ.getSelectedInventorySlotI(rZ),
          swap: (ZZ, fZ) => {
            yZ.swapInventorySlots(ZZ, fZ)
          }
        }),
        IZ = new xZ((() => yZ.getSelectedInventorySlotI(rZ)), (ZZ => {
          var fZ;
          return null === (fZ = yZ.getItemSlot(rZ, ZZ)) || void 0 === fZ ? void 0 : fZ.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, GZ.d)()
        },
        onCreate: ZZ => {
          yZ = ZZ, NZ.open(yZ, (0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(YZ), (0, sZ.createElement)(ff, {
            controller: IZ
          })))
        },
        onClose: () => {
          NZ.close()
        },
        oC: () => {
          gZ.oC(), IZ.oC()
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          "luckyGearUpgrade" !== ZZ ? NZ.zC(ZZ, fZ) : IZ.zC(fZ)
        },
        onPlayerChangeBlock: (ZZ, fZ, QZ, aZ, sZ, GZ) => {
          "Air" !== GZ && gZ.onPlace(GZ)
        },
        onPlayerDropItem: (ZZ, fZ, QZ, aZ) => {
          gZ.onDrop(fZ, aZ)
        },
        onPlayerAltAction: (ZZ, fZ, QZ, sZ, GZ, pZ) => {
          if (!pZ || "Mesh" !== yZ.getEntityType(pZ)) return;
          const rZ = yZ.getEntityName(pZ),
            NZ = Object.values(aZ).find((ZZ => ZZ.name === rZ));
          NZ && yZ.openShop(ZZ, !1, NZ.shopTab)
        }
      }
    }
  },
  66476: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return document.querySelector(`.HotBar [data-inven-idx="${ZZ}"]`)
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
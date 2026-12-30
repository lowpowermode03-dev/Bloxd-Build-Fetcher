export const id = 24;
export const ids = [24];
export const modules = {
  66738: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => aE
    });
    const cD = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var mD = aD(70),
      kD = aD(66272),
      TD = aD(148);
    const vD = ["Basic", "Rare", "Super"];

    function nD(DD, ED) {
      return `${"Basic"===ED?"":`${ED} `}${"Simple"===DD?"":`${DD} `}Lucky Block`
    }
    const sD = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((DD => vD.map((ED => [nD(DD, ED), {
      category: DD,
      rarity: ED
    }])))));
    sD.keys();

    function ID(DD) {
      return sD.get(DD)
    }
    const uD = "Obsidian",
      yD = ["Cobweb"],
      SD = [...["Red", "Blue", "Green", "Yellow"].map((DD => `${(0,TD.J)(DD)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", uD, ...yD];

    function CD(DD) {
      return SD.includes(DD)
    }
    var FD = aD(433);

    function jD(DD, ED) {
      const aD = ID(DD);
      if (aD) {
        const DD = ID(ED);
        if (!DD) return;
        const cD = vD.length - 1 - vD.indexOf(DD.rarity);
        return (DD.category === aD.category ? 0 : 1) * vD.length + cD
      }
      if (!CD(DD)) return;
      if (ED === DD) return 0;
      const cD = DD => CD(DD) && !yD.includes(DD) && DD !== uD;
      return cD(DD) && cD(ED) ? 1 : void 0
    }
    const VD = [...Array.from({
      length: FD.k - FD.h
    }, ((DD, ED) => FD.h + ED)), ...Array.from({
      length: FD.h
    }, ((DD, ED) => ED))];
    class eD {
      constructor(DD) {
        this.inventory = DD, this.pending = new Map
      }
      onPlace(DD) {
        var ED;
        const aD = this.inventory.selectedSlot(),
          cD = this.inventory.itemAt(aD);
        (null === cD || void 0 === cD ? void 0 : cD.name) === DD && (null !== (ED = cD.amount) && void 0 !== ED ? ED : 1) <= 1 && bD(DD) && this.pending.set(aD, DD)
      }
      onDrop(DD, ED) {
        ED < FD.h && null === this.inventory.itemAt(ED) && bD(DD) && this.refill(ED, DD)
      }
      My() {
        const DD = [...this.pending];
        this.pending.clear();
        for (const [ED, aD] of DD) null === this.inventory.itemAt(ED) && this.refill(ED, aD)
      }
      refill(DD, ED) {
        const aD = function(DD, ED, aD, cD) {
          let mD, kD = 1 / 0;
          for (const TD of VD) {
            if (TD === ED) continue;
            const vD = cD(TD);
            if (!vD || TD < FD.h && ED !== aD) continue;
            const nD = jD(DD, vD.name);
            void 0 !== nD && nD < kD && (mD = TD, kD = nD)
          }
          return mD
        }(ED, DD, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== aD && this.inventory.swap(DD, aD)
      }
    }

    function bD(DD) {
      return !!ID(DD) || CD(DD)
    }
    var WD = aD(66277),
      wD = aD(85),
      MD = aD(1399),
      AD = aD.n(MD);
    const PD = "Lucky Clover",
      ND = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function GD(DD) {
      return ND[DD][0]
    }

    function tD(DD) {
      return vD.filter((ED => DD >= GD(ED)))
    }
    var KD = aD(442),
      HD = aD(4967),
      QD = aD(1407),
      rD = aD(1415),
      qD = aD(6175),
      BD = aD(2915),
      JD = aD(43128),
      RD = aD(1911);
    var XD = aD(3836),
      oD = aD(2007),
      LD = aD(1435);
    const xD = {
      Basic: TD.w.whiteUiText,
      Rare: TD.w.goldUiText,
      Super: TD.w.cyanUiText
    };
    let iD = 1;

    function zD() {
      const DD = (0, HD.l)("currencyAmounts"),
        ED = null === DD || void 0 === DD ? void 0 : DD.Clovers;
      return !ED || ED.hidden ? null : (0, LD.jsx)(JD.e, {
        children: (0, LD.jsx)(fD, {
          amount: ED.amount
        })
      })
    }

    function fD(DD) {
      var ED, aD, cD;
      let {
        amount: kD
      } = DD;
      const nD = (0, QD.p)(),
        sD = (0, qD.b)(),
        [ID, uD] = (0, mD.useState)(kD),
        [yD, SD] = (0, mD.useState)(null),
        [CD, FD] = (0, mD.useState)(0),
        [jD, VD] = (0, mD.useState)([]),
        eD = (0, mD.useRef)(kD),
        bD = (0, mD.useRef)(!1),
        WD = (0, mD.useRef)(null),
        MD = (0, rD.g)(nD, KD.p.SHOP);
      (0, mD.useEffect)((() => {
        const DD = eD.current;
        if (eD.current = kD, kD <= DD || MD) return void uD(kD);
        const ED = sD || jD.length > 0 || (0, XD.e)() ? 0 : (aD = kD - DD, cD = !bD.current, aD <= 0 || !cD && aD < 40 ? 0 : Math.min(4, Math.ceil(aD / 30)));
        var aD, cD;
        if (bD.current = !0, tD(kD).length > tD(DD).length && FD(iD++), ED > 0) {
          const DD = [];
          for (let aD = 0; aD < ED; aD++) DD.push({
            id: iD++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * aD
          });
          VD((ED => [...ED, ...DD]))
        }
        const mD = ED > 0 ? 600 : 0;
        SD({
          id: iD++,
          delayMs: mD
        });
        const vD = performance.now() + mD;
        let nD = 0;
        const ID = ED => {
          const aD = TD.c.clamp((ED - vD) / 600, 0, 1);
          uD(Math.round(DD + (kD - DD) * aD)), aD < 1 && (nD = requestAnimationFrame(ID))
        };
        return nD = requestAnimationFrame(ID), () => {
          cancelAnimationFrame(nD)
        }
      }), [kD, MD]);
      const ND = function(DD) {
          var ED;
          const aD = null !== (ED = vD.find((ED => DD < GD(ED)))) && void 0 !== ED ? ED : "Super";
          return {
            rarity: aD,
            progress: TD.c.clamp(DD / GD(aD), 0, 1)
          }
        }(ID),
        HD = tD(ID).at(-1);
      return (0, LD.jsxs)(LD.Fragment, {
        children: [(0, LD.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, LD.jsxs)("div", {
            className: AD()("LuckyCloverWallet", {
              Capped: HD && "Basic" !== HD
            }),
            style: HD && {
              "--luckyTierColour": xD[HD]
            },
            children: [(0, LD.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ND.progress})`
              }
            }), CD > 0 && (0, LD.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ED=null===yD||void 0===yD?void 0:yD.delayMs)&&void 0!==ED?ED:0}ms`
              }
            }, CD), (0, LD.jsx)("div", {
              ref: WD,
              className: AD()("LuckyCloverWalletIcon", yD && "Bounce"),
              style: {
                animationDelay: `${null!==(cD=null===yD||void 0===yD?void 0:yD.delayMs)&&void 0!==cD?cD:0}ms`
              },
              children: (0, LD.jsx)(BD.e, {
                itemName: PD,
                amount: 0
              })
            }, null !== (aD = null === yD || void 0 === yD ? void 0 : yD.id) && void 0 !== aD ? aD : 0), (0, LD.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: ID
            }), HD && (0, LD.jsx)(RD.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, wD.createPortal)(jD.map((DD => (0, LD.jsx)(lD, {
          flyer: DD,
          target: WD,
          onDone: () => {
            VD((ED => ED.filter((ED => ED.id !== DD.id))))
          }
        }, DD.id))), (0, oD.d)())]
      })
    }

    function lD(DD) {
      let {
        flyer: ED,
        target: aD,
        onDone: cD
      } = DD;
      const kD = (0, mD.useRef)(null);
      return (0, mD.useEffect)((() => {
        var DD;
        const mD = null === (DD = aD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        if (!kD.current || !mD) return void cD();
        const {
          x: TD,
          y: vD
        } = ED, nD = TD + 140 * (Math.random() - .5), sD = vD - 30 - 40 * Math.random(), ID = kD.current.offsetWidth || mD.width, uD = mD.left + (mD.width - ID) / 2, yD = mD.top + (mD.height - ID) / 2, SD = kD.current.animate([{
          transform: `translate(${TD}px, ${vD}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${nD}px, ${sD}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${uD}px, ${yD}px) scale(${mD.width/ID})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ED.delayMs,
          fill: "backwards"
        });
        return SD.onfinish = cD, () => {
          SD.cancel()
        }
      }), []), (0, LD.jsx)("div", {
        ref: kD,
        className: "LuckyCloverFlying",
        children: (0, LD.jsx)(BD.e, {
          itemName: PD,
          amount: 0
        })
      })
    }
    var hD = aD(28);
    const YD = "luckyGearUpgradeView",
      UD = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function pD(DD) {
      var ED;
      return null !== (ED = UD[DD.split(" ")[0]]) && void 0 !== ED ? ED : "#e07bff"
    }
    class gD {
      constructor(DD, ED) {
        this.selectedSlot = DD, this.itemAt = ED, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Wy(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [aD, cD, mD] of DD) this.rings.push({
          id: this.nextId++,
          slot: aD,
          colour: pD(mD),
          until: ED + 1200
        }), aD !== this.selectedSlot() && this.unseen.set(aD, {
          from: cD,
          to: mD
        });
        this.Ou()
      }
      My() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ED = this.rings.filter((ED => ED.until > DD));
        let aD = ED.length !== this.rings.length;
        this.rings = ED;
        for (const [cD, {
            from: mD,
            to: kD
          }] of this.unseen) {
          const DD = this.itemAt(cD);
          (cD === this.selectedSlot() || DD !== kD && DD !== mD) && (this.unseen.delete(cD), aD = !0)
        }
        aD && this.Ou()
      }
      Ou() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, hD.l.Ou(YD, this.view)
      }
    }
    var ZD = aD(2e3),
      OD = aD(66652);

    function dD(DD) {
      let {
        ring: ED
      } = DD;
      const [aD, cD] = (0, mD.useState)(null);
      return (0, mD.useLayoutEffect)((() => {
        var DD, aD;
        cD(null !== (DD = null === (aD = (0, OD.e)(ED.slot)) || void 0 === aD ? void 0 : aD.getBoundingClientRect()) && void 0 !== DD ? DD : null)
      }), [ED]), aD ? (0, LD.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: aD.left,
          top: aD.top,
          width: aD.width,
          height: aD.height,
          "--ringColour": ED.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function DE(DD) {
      let {
        slot: ED
      } = DD;
      const [aD, cD] = (0, mD.useState)(null);
      return (0, mD.useLayoutEffect)((() => {
        const DD = new MutationObserver((() => {
          mD()
        }));
        let aD = null;
        const mD = () => {
          var mD, kD;
          const TD = null !== (mD = null !== (kD = document.querySelector(".BottomMiddleElements")) && void 0 !== kD ? kD : document.querySelector(".InGameUi")) && void 0 !== mD ? mD : document.body;
          TD !== aD && (DD.disconnect(), DD.observe(TD, {
            childList: !0,
            subtree: !0
          }), aD = TD), cD((0, OD.e)(ED))
        };
        return mD(), () => {
          DD.disconnect()
        }
      }), [ED]), aD ? (0, wD.createPortal)((0, LD.jsx)("div", {
        className: "LuckyGearUnseen"
      }), aD) : null
    }

    function EE(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, ZD.i)(YD, ED.getView());
      return (0, LD.jsxs)(LD.Fragment, {
        children: [aD.rings.map((DD => (0, LD.jsx)(dD, {
          ring: DD
        }, DD.id))), aD.unseenSlots.map((DD => (0, LD.jsx)(DE, {
          slot: DD
        }, DD)))]
      })
    }
    const aE = function(DD, ED, aD, TD) {
      let vD, {
        localPlayerId: nD
      } = TD;
      const sD = new WD.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        ID = new eD({
          itemAt: DD => vD.getItemSlot(nD, DD),
          selectedSlot: () => vD.getSelectedInventorySlotI(nD),
          swap: (DD, ED) => {
            vD.swapInventorySlots(DD, ED)
          }
        }),
        uD = new gD((() => vD.getSelectedInventorySlotI(nD)), (DD => {
          var ED;
          return null === (ED = vD.getItemSlot(nD, DD)) || void 0 === ED ? void 0 : ED.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, kD.b)()
        },
        onCreate: DD => {
          vD = DD, sD.open(vD, (0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(zD), (0, mD.createElement)(EE, {
            controller: uD
          })))
        },
        onClose: () => {
          sD.close()
        },
        My: () => {
          ID.My(), uD.My()
        },
        onReceivedMessageFromServer: (DD, ED) => {
          "luckyGearUpgrade" !== DD ? sD.Wy(DD, ED) : uD.Wy(ED)
        },
        onPlayerChangeBlock: (DD, ED, aD, cD, mD, kD) => {
          "Air" !== kD && ID.onPlace(kD)
        },
        onPlayerDropItem: (DD, ED, aD, cD) => {
          ID.onDrop(ED, cD)
        },
        onPlayerAltAction: (DD, ED, aD, mD, kD, TD) => {
          if (!TD || "Mesh" !== vD.getEntityType(TD)) return;
          const nD = vD.getEntityName(TD),
            sD = Object.values(cD).find((DD => DD.name === nD));
          sD && vD.openShop(DD, !1, sD.shopTab)
        }
      }
    }
  },
  66652: (DD, ED, aD) => {
    function cD(DD) {
      return document.querySelector(`.HotBar [data-inven-idx="${DD}"]`)
    }
    aD.d(ED, {
      e: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
export const id = 182;
export const ids = [182];
export const modules = {
  10854: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(5915),
      cU = aU(4937),
      XU = aU(6098),
      dU = aU(1455);

    function HU(UU) {
      switch (UU.kind) {
        case "xpBoost":
          return {
            kind: "xpBoost", multiplier: UU.multiplier
          };
        case "gameGold":
          return {
            kind: "gameCurrency", currency: UU.currency, amount: UU.amount
          };
        default:
          return null
      }
    }

    function sU(UU) {
      let {
        item: pU
      } = UU;
      if ("giftVoucher" === pU.kind) {
        const UU = (0, EU.e)(pU.pack);
        return null === UU ? null : (0, dU.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: UU,
          alt: "",
          draggable: !1
        })
      }
      const aU = HU(pU);
      return null === aU ? null : (0, dU.jsx)(XU.d, {
        reward: aU
      })
    }

    function hU(UU, pU) {
      switch (UU.kind) {
        case "giftVoucher":
          return {
            title: (0, cU.h)(UU.pack), detail: pU("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: pU("metaInventory:xpBoostTitle", {
              multiplier: UU.multiplier
            }), detail: pU("metaInventory:xpBoostDetail", {
              minutes: UU.minutes
            })
          };
        case "gameGold":
          return {
            title: pU(`metaInventory:goldTitle_${UU.currency}`, {
              amount: UU.amount
            }), detail: pU(`metaInventory:goldArrives_${UU.currency}`)
          }
      }
    }
  },
  10840: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => jU
    });
    aU(10845);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(76),
      HU = aU(783),
      sU = aU(8067),
      hU = aU(1609),
      DU = aU(2265),
      vU = aU(1932),
      AU = aU(2027),
      nU = aU(2071),
      MU = aU(2018),
      KU = aU(8121),
      VU = aU(1482),
      bU = aU(7481),
      CU = aU(1641),
      rU = aU(2243),
      TU = aU(1897),
      fU = aU(4937),
      WU = aU(4038),
      qU = aU(1702),
      lU = aU(2370),
      RU = aU(6188),
      FU = aU(6191),
      PU = aU(10854),
      IU = aU(5467),
      ZU = aU(1455);

    function xU(UU) {
      let {
        item: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), {
        userContext: cU
      } = (0, VU.d)(), {
        friends: XU
      } = (0, rU.k)(), HU = (0, dU.useMemo)((() => (0, rU.g)(XU).slice(0, 5)), [XU]), [sU, AU] = (0, dU.useState)(""), [nU, KU] = (0, dU.useState)(null), [bU, TU] = (0, dU.useState)(null), xU = (0, dU.useRef)(null), zU = (0, FU.j)(), {
        suggestions: BU,
        loaded: uU
      } = (0, FU.m)({
        selfName: cU.getPlayerName(),
        max: zU ? void 0 : 0
      }), [YU, NU] = (0, dU.useState)(null), {
        showPicker: LU,
        showChooseFriendLink: GU,
        typeNameInstead: SU,
        chooseFriendInstead: iU
      } = (0, FU.h)({
        pickerOn: zU,
        suggestions: BU,
        loaded: uU,
        typedName: !1,
        friendChosen: !1,
        inputRef: xU
      }), jU = async UU => {
        const XU = UU.trim();
        if ("" === XU || null !== nU) return;
        KU(XU), TU(null);
        const dU = await (0, IU.e)(cU, pU.id, XU);
        if (KU(null), "gifted" === dU) return DU.k.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: XU
          }
        }), void aU();
        TU(EU(`metaInventory:giftError_${dU}`))
      };
      return (0, ZU.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, ZU.jsx)(qU.c, {
          children: EU("metaInventory:giftTitle", {
            name: (0, fU.h)(pU.pack)
          })
        }), (0, ZU.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, ZU.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, ZU.jsx)(PU.d, {
              item: pU
            })
          }), (0, ZU.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: EU("metaInventory:giftFree")
          })]
        }), LU && (0, ZU.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, ZU.jsx)(RU.c, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: BU,
            loaded: uU,
            chosenName: YU,
            onChoose: UU => {
              NU(UU.name), TU(null)
            },
            onTypeNameInstead: () => {
              AU(""), TU(null), SU()
            },
            disabled: null !== nU
          }), (0, ZU.jsx)(MU.c, {
            disabled: null !== nU || null === YU,
            loading: null !== nU && nU === YU,
            onClick: () => {
              null !== YU && jU(YU)
            },
            children: EU("metaInventory:gift")
          })]
        }), !zU && HU.length > 0 && (0, ZU.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: HU.map((UU => UU.isError ? null : (0, ZU.jsx)(WU.h, {
            playerSocialPreview: UU,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, ZU.jsx)(MU.c, {
              disabled: null !== nU,
              loading: nU === UU.name,
              onClick: () => {
                jU(UU.name)
              },
              children: EU("metaInventory:gift")
            })
          }, UU.name)))
        }), !LU && (0, ZU.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, ZU.jsx)(lU.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: xU,
            placeholderText: EU("metaInventory:giftSearch"),
            maxLength: CU.g,
            ariaLabel: EU("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: UU => {
              AU(UU)
            },
            onEnter: () => {
              jU(sU)
            }
          }), (0, ZU.jsx)(MU.c, {
            disabled: null !== nU || "" === sU.trim(),
            loading: null !== nU && nU === sU.trim(),
            onClick: () => {
              jU(sU)
            },
            children: EU("metaInventory:gift")
          })]
        }), GU && (0, ZU.jsx)(RU.b, {
          disabled: null !== nU,
          onClick: () => {
            AU(""), TU(null), iU()
          }
        }), null !== bU && (0, ZU.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, ZU.jsx)(vU.d, {
            name: "triangle-exclamation"
          }), " ", bU]
        })]
      })
    }

    function zU(UU) {
      TU.NotificationProvider.showCustomPopup({
        body: pU => (0, ZU.jsx)(xU, {
          item: UU,
          close: pU
        })
      })
    }
    var BU = aU(6078);

    function uU(UU, pU, aU) {
      if (null === UU.expiresAt) return pU("metaInventory:noExpiry");
      if (UU.expiresAt <= aU) return pU("metaInventory:expired");
      const EU = (0, BU.b)(Math.ceil((UU.expiresAt - aU) / 6e4));
      return "blockPass" === UU.source ? pU("metaInventory:expiresWithSeason", {
        time: EU
      }) : pU("metaInventory:expiresIn", {
        time: EU
      })
    }
    var YU = aU(10857);

    function NU(UU) {
      let {
        item: pU,
        busy: aU,
        onAct: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), XU = () => {
        EU(pU)
      };
      switch (pU.kind) {
        case "xpBoost":
          return (0, ZU.jsx)(MU.j, {
            className: "MetaInventoryItemAction",
            disabled: aU,
            onClick: XU,
            children: cU("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, ZU.jsx)(MU.c, {
            className: "MetaInventoryItemAction",
            disabled: aU,
            onClick: XU,
            children: cU("giftVoucher" === pU.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const LU = new Set;

    function GU(UU) {
      let {
        stack: pU,
        busy: aU,
        newIds: EU,
        onAct: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), [HU, sU] = (0, dU.useState)(!1), [DU] = pU.items, vU = pU.items.some((UU => EU.has(UU.id))), {
        title: AU,
        detail: nU
      } = (0, PU.h)(DU, XU), KU = () => {
        sU((UU => !UU))
      };
      return (0, ZU.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: KU,
        children: [vU && (0, ZU.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: XU("metaInventory:new")
        }), (0, ZU.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, ZU.jsx)(PU.d, {
            item: DU
          }), pU.items.length > 1 && (0, ZU.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", pU.items.length]
          })]
        }), (0, ZU.jsxs)("div", {
          ...(0, MU.bb)(),
          "data-pad-focusable": !0,
          "aria-expanded": HU,
          className: "MetaInventoryItemText",
          onClick: UU => {
            UU.stopPropagation(), KU()
          },
          children: [(0, ZU.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: AU
          }), (0, ZU.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: nU
          }), HU && (0, ZU.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: uU(DU, XU, Date.now())
          })]
        }), (0, ZU.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: UU => {
            UU.stopPropagation()
          },
          children: (0, ZU.jsx)(NU, {
            item: DU,
            busy: aU,
            onAct: cU
          })
        })]
      })
    }

    function SU(UU) {
      let {
        boost: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)();
      return (0, ZU.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: aU("metaInventory:running", {
          multiplier: pU.multiplier,
          minutes: Math.max(1, Math.ceil(pU.endsInMs / 6e4))
        })
      })
    }

    function iU(UU) {
      let {
        title: pU,
        stacks: aU,
        busy: EU,
        newIds: cU,
        onAct: XU,
        note: dU
      } = UU;
      return 0 === aU.length ? null : (0, ZU.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, ZU.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [pU, dU]
        }), (0, ZU.jsx)("div", {
          className: "MetaInventoryGrid",
          children: aU.map((UU => (0, ZU.jsx)(GU, {
            stack: UU,
            busy: EU,
            newIds: cU,
            onAct: XU
          }, UU.key)))
        })]
      })
    }

    function jU() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, nU.useNavigatePreserveSearch)(), {
        userContext: aU,
        isUserContextUpdating: EU
      } = (0, VU.d)(), CU = (0, IU.z)(aU), rU = (0, IU.m)(), [TU, fU] = (0, dU.useState)(!1), WU = (0, KU.h)(), qU = (0, IU.v)();
      (0, dU.useEffect)((() => {
        qU && pU((0, HU.g)({
          name: aU.getPlayerName()
        }), {
          replace: !0
        })
      }), [qU, pU, aU]);
      const [lU, RU] = (0, dU.useState)(null);
      (0, dU.useEffect)((() => {
        RU(null)
      }), [aU]), (0, dU.useEffect)((() => {
        if (null === CU || null !== lU) return;
        const UU = CU.items.filter((UU => UU.isNew));
        RU(UU.length < CU.items.length ? new Set(UU.map((UU => UU.id))) : LU), (0, IU.k)(aU, !0)
      }), [CU, lU, aU]);
      const FU = async UU => {
        if ("giftVoucher" !== UU.kind) {
          if (fU(!0), "xpBoost" === UU.kind) {
            const pU = await (0, IU.r)(aU, UU.id);
            DU.k.showMessage("used" === pU ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(UU.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${pU}`
            })
          } else {
            const pU = await (0, IU.b)(aU, UU.id);
            DU.k.showMessage("claimed" === pU ? {
              translationKey: `metaInventory:goldClaimed_${UU.currency}`,
              params: {
                amount: String(UU.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${pU}`
            })
          }
          fU(!1)
        } else zU(UU)
      }, PU = UU => {
        FU(UU)
      }, xU = null === CU ? [] : (0, YU.c)(CU.items), BU = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return xU.filter((UU => pU.includes(UU.items[0].kind)))
      }, uU = null === CU && (!rU || EU), NU = null !== lU && void 0 !== lU ? lU : LU;
      return (0, ZU.jsxs)("div", {
        className: cU()("MetaInventoryPage", (0, XU.k)()),
        children: [(0, ZU.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, ZU.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${sU})`
            }
          })
        }), (0, ZU.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, ZU.jsx)(MU.b, {
            padBack: !0,
            onClick: WU,
            children: UU("general:back")
          })
        }), (0, ZU.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, ZU.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, ZU.jsx)(bU.e, {}), UU("metaInventory:title")]
          }), uU && (0, ZU.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, ZU.jsx)(AU.c, {})
          }), null === CU && !uU && (0, ZU.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ZU.jsx)(vU.d, {
              name: "face-dizzy"
            }), (0, ZU.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: UU("metaInventory:loadFailed")
            }), (0, ZU.jsx)(MU.c, {
              onClick: () => {
                (0, IU.q)(aU)
              },
              children: UU("general:tryAgain")
            })]
          }), null !== CU && 0 === xU.length && (0, ZU.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ZU.jsx)(bU.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, ZU.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: UU("metaInventory:empty")
            }), (0, ZU.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: UU("metaInventory:emptyDetail")
            })]
          }), null !== CU && (0, ZU.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, ZU.jsx)(iU, {
              title: UU("metaInventory:boosts"),
              stacks: BU("xpBoost"),
              busy: TU,
              newIds: NU,
              onAct: PU,
              note: null !== CU.runningBoost && (0, ZU.jsx)(SU, {
                boost: CU.runningBoost
              })
            }), (0, ZU.jsx)(iU, {
              title: UU("metaInventory:toGift"),
              stacks: BU("giftVoucher"),
              busy: TU,
              newIds: NU,
              onAct: PU
            }), (0, ZU.jsx)(iU, {
              title: UU("metaInventory:gold"),
              stacks: BU("gameGold"),
              busy: TU,
              newIds: NU,
              onAct: PU
            })]
          })]
        })]
      })
    }
  },
  10857: (UU, pU, aU) => {
    function EU(UU) {
      switch (UU.kind) {
        case "giftVoucher":
          return `voucher:${UU.pack}`;
        case "xpBoost":
          return `boost:${UU.multiplier}:${UU.minutes}`;
        case "gameGold":
          return `gold:${UU.currency}:${UU.amount}`
      }
    }

    function cU(UU) {
      const pU = new Map;
      for (const cU of UU) {
        var aU;
        const UU = EU(cU);
        pU.set(UU, [...null !== (aU = pU.get(UU)) && void 0 !== aU ? aU : [], cU])
      }
      return [...pU.entries()].map((UU => {
        let [pU, aU] = UU;
        return {
          key: pU,
          items: [...aU].sort(((UU, pU) => {
            var aU, EU;
            return (null !== (aU = UU.expiresAt) && void 0 !== aU ? aU : 1 / 0) - (null !== (EU = pU.expiresAt) && void 0 !== EU ? EU : 1 / 0) || UU.createdAt - pU.createdAt
          }))
        }
      }))
    }
    aU.d(pU, {
      c: () => cU
    })
  },
  10845: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
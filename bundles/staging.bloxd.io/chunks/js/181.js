export const id = 181;
export const ids = [181];
export const modules = {
  10844: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      g: () => rK
    });
    var pK = iK(5766),
      aK = iK(4844),
      AK = iK(5948),
      XK = iK(1368);

    function VK(KK) {
      let {
        item: wK
      } = KK;
      if ("giftVoucher" === wK.kind) {
        const KK = (0, pK.d)(wK.pack);
        return null === KK ? null : (0, XK.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: KK,
          alt: "",
          draggable: !1
        })
      }
      const iK = function(KK) {
        switch (KK.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: KK.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: KK.currency, amount: KK.amount
            };
          default:
            return null
        }
      }(wK);
      return null === iK ? null : (0, XK.jsx)(AK.b, {
        reward: iK
      })
    }

    function rK(KK, wK) {
      switch (KK.kind) {
        case "giftVoucher":
          return {
            title: (0, aK.k)(KK.pack), detail: wK("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: wK("metaInventory:xpBoostTitle", {
              multiplier: KK.multiplier
            }), detail: wK("metaInventory:xpBoostDetail", {
              minutes: KK.minutes
            })
          };
        case "gameGold":
          return {
            title: wK(`metaInventory:goldTitle_${KK.currency}`, {
              amount: KK.amount
            }), detail: wK(`metaInventory:goldArrives_${KK.currency}`)
          }
      }
    }
  },
  10833: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => ZK
    });
    iK(10836);
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(59),
      VK = iK(718),
      rK = iK(7958),
      QK = iK(1496),
      WK = iK(2219),
      UK = iK(1884),
      vK = iK(1988),
      sK = iK(2029),
      jK = iK(1974),
      tK = iK(8030),
      RK = iK(1397),
      cK = iK(7349),
      PK = iK(1561),
      uK = iK(2198),
      YK = iK(1854),
      qK = iK(4844),
      gK = iK(3974),
      IK = iK(1606),
      LK = iK(2337),
      HK = iK(6037),
      hK = iK(6039),
      NK = iK(10844),
      bK = iK(5360),
      CK = iK(1368);

    function DK(KK) {
      let {
        item: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), {
        userContext: aK
      } = (0, RK.c)(), {
        friends: AK
      } = (0, uK.h)(), VK = (0, XK.useMemo)((() => (0, uK.e)(AK).slice(0, 5)), [AK]), [rK, vK] = (0, XK.useState)(""), [sK, tK] = (0, XK.useState)(null), [cK, YK] = (0, XK.useState)(null), DK = (0, XK.useRef)(null), JK = (0, hK.g)(), {
        suggestions: MK,
        loaded: OK
      } = (0, hK.j)({
        selfName: aK.getPlayerName(),
        max: JK ? void 0 : 0
      }), [dK, fK] = (0, XK.useState)(null), {
        showPicker: eK,
        showChooseFriendLink: oK,
        typeNameInstead: FK,
        chooseFriendInstead: ZK
      } = (0, hK.e)({
        pickerOn: JK,
        suggestions: MK,
        loaded: OK,
        typedName: !1,
        friendChosen: !1,
        inputRef: DK
      }), xK = async KK => {
        const AK = KK.trim();
        if ("" === AK || null !== sK) return;
        tK(AK), YK(null);
        const XK = await (0, bK.f)(aK, wK.id, AK);
        if (tK(null), "gifted" === XK) return WK.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: AK
          }
        }), void iK();
        YK(pK(`metaInventory:giftError_${XK}`))
      };
      return (0, CK.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, CK.jsx)(IK.d, {
          children: pK("metaInventory:giftTitle", {
            name: (0, qK.k)(wK.pack)
          })
        }), (0, CK.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, CK.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, CK.jsx)(NK.c, {
              item: wK
            })
          }), (0, CK.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: pK("metaInventory:giftFree")
          })]
        }), eK && (0, CK.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, CK.jsx)(HK.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: MK,
            loaded: OK,
            chosenName: dK,
            onChoose: KK => {
              fK(KK.name), YK(null)
            },
            onTypeNameInstead: () => {
              vK(""), YK(null), FK()
            },
            disabled: null !== sK
          }), (0, CK.jsx)(jK.f, {
            disabled: null !== sK || null === dK,
            loading: null !== sK && sK === dK,
            onClick: () => {
              null !== dK && xK(dK)
            },
            children: pK("metaInventory:gift")
          })]
        }), !JK && VK.length > 0 && (0, CK.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: VK.map((KK => KK.isError ? null : (0, CK.jsx)(gK.h, {
            playerSocialPreview: KK,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, CK.jsx)(jK.f, {
              disabled: null !== sK,
              loading: sK === KK.name,
              onClick: () => {
                xK(KK.name)
              },
              children: pK("metaInventory:gift")
            })
          }, KK.name)))
        }), !eK && (0, CK.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, CK.jsx)(LK.d, {
            className: "MetaInventoryGiftPopupInput",
            domRef: DK,
            placeholderText: pK("metaInventory:giftSearch"),
            maxLength: PK.h,
            ariaLabel: pK("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: KK => {
              vK(KK)
            },
            onEnter: () => {
              xK(rK)
            }
          }), (0, CK.jsx)(jK.f, {
            disabled: null !== sK || "" === rK.trim(),
            loading: null !== sK && sK === rK.trim(),
            onClick: () => {
              xK(rK)
            },
            children: pK("metaInventory:gift")
          })]
        }), oK && (0, CK.jsx)(HK.c, {
          disabled: null !== sK,
          onClick: () => {
            vK(""), YK(null), ZK()
          }
        }), null !== cK && (0, CK.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, CK.jsx)(UK.b, {
            name: "triangle-exclamation"
          }), " ", cK]
        })]
      })
    }
    var JK = iK(5929);

    function MK(KK, wK, iK) {
      if (null === KK.expiresAt) return wK("metaInventory:noExpiry");
      if (KK.expiresAt <= iK) return wK("metaInventory:expired");
      const pK = (0, JK.c)(Math.ceil((KK.expiresAt - iK) / 6e4));
      return "blockPass" === KK.source ? wK("metaInventory:expiresWithSeason", {
        time: pK
      }) : wK("metaInventory:expiresIn", {
        time: pK
      })
    }
    var OK = iK(10846);

    function dK(KK) {
      let {
        item: wK,
        busy: iK,
        onAct: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), AK = () => {
        pK(wK)
      };
      switch (wK.kind) {
        case "xpBoost":
          return (0, CK.jsx)(jK.k, {
            className: "MetaInventoryItemAction",
            disabled: iK,
            onClick: AK,
            children: aK("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, CK.jsx)(jK.f, {
            className: "MetaInventoryItemAction",
            disabled: iK,
            onClick: AK,
            children: aK("giftVoucher" === wK.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const fK = new Set;

    function eK(KK) {
      let {
        stack: wK,
        busy: iK,
        newIds: pK,
        onAct: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), [VK, rK] = (0, XK.useState)(!1), [WK] = wK.items, UK = wK.items.some((KK => pK.has(KK.id))), {
        title: vK,
        detail: sK
      } = (0, NK.g)(WK, AK), tK = () => {
        rK((KK => !KK))
      };
      return (0, CK.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: tK,
        children: [UK && (0, CK.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: AK("metaInventory:new")
        }), (0, CK.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, CK.jsx)(NK.c, {
            item: WK
          }), wK.items.length > 1 && (0, CK.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", wK.items.length]
          })]
        }), (0, CK.jsxs)("div", {
          ...(0, jK.kb)(),
          "data-pad-focusable": !0,
          "aria-expanded": VK,
          className: "MetaInventoryItemText",
          onClick: KK => {
            KK.stopPropagation(), tK()
          },
          children: [(0, CK.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: vK
          }), (0, CK.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: sK
          }), VK && (0, CK.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: MK(WK, AK, Date.now())
          })]
        }), (0, CK.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: KK => {
            KK.stopPropagation()
          },
          children: (0, CK.jsx)(dK, {
            item: WK,
            busy: iK,
            onAct: aK
          })
        })]
      })
    }

    function oK(KK) {
      let {
        boost: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)();
      return (0, CK.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: iK("metaInventory:running", {
          multiplier: wK.multiplier,
          minutes: Math.max(1, Math.ceil(wK.endsInMs / 6e4))
        })
      })
    }

    function FK(KK) {
      let {
        title: wK,
        stacks: iK,
        busy: pK,
        newIds: aK,
        onAct: AK,
        note: XK
      } = KK;
      return 0 === iK.length ? null : (0, CK.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, CK.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [wK, XK]
        }), (0, CK.jsx)("div", {
          className: "MetaInventoryGrid",
          children: iK.map((KK => (0, CK.jsx)(eK, {
            stack: KK,
            busy: pK,
            newIds: aK,
            onAct: AK
          }, KK.key)))
        })]
      })
    }

    function ZK() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, sK.useNavigatePreserveSearch)(), {
        userContext: iK,
        isUserContextUpdating: pK
      } = (0, RK.c)(), PK = (0, bK.A)(iK), uK = (0, bK.n)(), [qK, gK] = (0, XK.useState)(!1), IK = (0, tK.e)(), LK = (0, bK.v)();
      (0, XK.useEffect)((() => {
        LK && wK((0, VK.i)({
          name: iK.getPlayerName()
        }), {
          replace: !0
        })
      }), [LK, wK, iK]);
      const [HK, hK] = (0, XK.useState)(null);
      (0, XK.useEffect)((() => {
        hK(null)
      }), [iK]), (0, XK.useEffect)((() => {
        if (null === PK || null !== HK) return;
        const KK = PK.items.filter((KK => KK.isNew));
        hK(KK.length < PK.items.length ? new Set(KK.map((KK => KK.id))) : fK), (0, bK.k)(iK, !0)
      }), [PK, HK, iK]);
      const NK = async KK => {
        if ("giftVoucher" !== KK.kind) {
          if (gK(!0), "xpBoost" === KK.kind) {
            const wK = await (0, bK.s)(iK, KK.id);
            WK.i.showMessage("used" === wK ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(KK.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${wK}`
            })
          } else {
            const wK = await (0, bK.d)(iK, KK.id);
            WK.i.showMessage("claimed" === wK ? {
              translationKey: `metaInventory:goldClaimed_${KK.currency}`,
              params: {
                amount: String(KK.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${wK}`
            })
          }
          gK(!1)
        } else ! function(KK) {
          YK.NotificationProvider.showCustomPopup({
            body: wK => (0, CK.jsx)(DK, {
              item: KK,
              close: wK
            })
          })
        }(KK)
      }, JK = KK => {
        NK(KK)
      }, MK = null === PK ? [] : (0, OK.b)(PK.items), dK = function() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return MK.filter((KK => wK.includes(KK.items[0].kind)))
      }, eK = null === PK && (!uK || pK), ZK = null !== HK && void 0 !== HK ? HK : fK;
      return (0, CK.jsxs)("div", {
        className: aK()("MetaInventoryPage", (0, AK.o)()),
        children: [(0, CK.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, CK.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${rK})`
            }
          })
        }), (0, CK.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, CK.jsx)(jK.b, {
            onClick: IK,
            children: KK("general:back")
          })
        }), (0, CK.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, CK.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, CK.jsx)(cK.d, {}), KK("metaInventory:title")]
          }), eK && (0, CK.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, CK.jsx)(vK.e, {})
          }), null === PK && !eK && (0, CK.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CK.jsx)(UK.b, {
              name: "face-dizzy"
            }), (0, CK.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: KK("metaInventory:loadFailed")
            }), (0, CK.jsx)(jK.f, {
              onClick: () => {
                (0, bK.r)(iK)
              },
              children: KK("general:tryAgain")
            })]
          }), null !== PK && 0 === MK.length && (0, CK.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CK.jsx)(cK.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, CK.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: KK("metaInventory:empty")
            }), (0, CK.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: KK("metaInventory:emptyDetail")
            })]
          }), null !== PK && (0, CK.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, CK.jsx)(FK, {
              title: KK("metaInventory:boosts"),
              stacks: dK("xpBoost"),
              busy: qK,
              newIds: ZK,
              onAct: JK,
              note: null !== PK.runningBoost && (0, CK.jsx)(oK, {
                boost: PK.runningBoost
              })
            }), (0, CK.jsx)(FK, {
              title: KK("metaInventory:toGift"),
              stacks: dK("giftVoucher"),
              busy: qK,
              newIds: ZK,
              onAct: JK
            }), (0, CK.jsx)(FK, {
              title: KK("metaInventory:gold"),
              stacks: dK("gameGold"),
              busy: qK,
              newIds: ZK,
              onAct: JK
            })]
          })]
        })]
      })
    }
  },
  10846: (KK, wK, iK) => {
    function pK(KK) {
      switch (KK.kind) {
        case "giftVoucher":
          return `voucher:${KK.pack}`;
        case "xpBoost":
          return `boost:${KK.multiplier}:${KK.minutes}`;
        case "gameGold":
          return `gold:${KK.currency}:${KK.amount}`
      }
    }

    function aK(KK) {
      const wK = new Map;
      for (const aK of KK) {
        var iK;
        const KK = pK(aK);
        wK.set(KK, [...null !== (iK = wK.get(KK)) && void 0 !== iK ? iK : [], aK])
      }
      return [...wK.entries()].map((KK => {
        let [wK, iK] = KK;
        return {
          key: wK,
          items: [...iK].sort(((KK, wK) => {
            var iK, pK;
            return (null !== (iK = KK.expiresAt) && void 0 !== iK ? iK : 1 / 0) - (null !== (pK = wK.expiresAt) && void 0 !== pK ? pK : 1 / 0) || KK.createdAt - wK.createdAt
          }))
        }
      }))
    }
    iK.d(wK, {
      b: () => aK
    })
  },
  10836: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
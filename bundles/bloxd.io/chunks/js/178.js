export const id = 178;
export const ids = [178];
export const modules = {
  9936: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      g: () => uF
    });
    var EF = yF(4963),
      VF = yF(3960),
      UF = yF(5170),
      ZF = yF(1343);

    function pF(FF) {
      let {
        item: LF
      } = FF;
      if ("giftVoucher" === LF.kind) {
        const FF = (0, EF.c)(LF.pack);
        return null === FF ? null : (0, ZF.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: FF,
          alt: "",
          draggable: !1
        })
      }
      const yF = function(FF) {
        switch (FF.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: FF.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: FF.currency, amount: FF.amount
            };
          default:
            return null
        }
      }(LF);
      return null === yF ? null : (0, ZF.jsx)(UF.c, {
        reward: yF
      })
    }

    function uF(FF, LF) {
      switch (FF.kind) {
        case "giftVoucher":
          return {
            title: (0, VF.i)(FF.pack), detail: LF("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: LF("metaInventory:xpBoostTitle", {
              multiplier: FF.multiplier
            }), detail: LF("metaInventory:xpBoostDetail", {
              minutes: FF.minutes
            })
          };
        case "gameGold":
          return {
            title: LF(`metaInventory:goldTitle_${FF.currency}`, {
              amount: FF.amount
            }), detail: LF(`metaInventory:goldArrives_${FF.currency}`)
          }
      }
    }
  },
  9908: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => KF
    });
    yF(9915);
    var EF = yF(70),
      VF = yF(725),
      UF = yF(7540),
      ZF = yF(1469),
      pF = yF(2194),
      uF = yF(1824),
      HF = yF(1945),
      NF = yF(2001),
      rF = yF(1936),
      AF = yF(9923),
      CF = yF(1374),
      JF = yF(6622),
      GF = yF(1533),
      eF = yF(2184),
      bF = yF(1789),
      vF = yF(3960),
      QF = yF(5392),
      MF = yF(2289),
      wF = yF(5263),
      aF = yF(5272),
      RF = yF(9936),
      qF = yF(5350),
      gF = yF(1343);

    function fF(FF) {
      let {
        item: LF,
        close: yF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), {
        userContext: UF
      } = (0, CF.e)(), {
        friends: HF
      } = (0, eF.l)(), NF = (0, EF.useMemo)((() => (0, eF.f)(HF).slice(0, 5)), [HF]), [AF, JF] = (0, EF.useState)(""), [bF, fF] = (0, EF.useState)(null), [tF, XF] = (0, EF.useState)(null), kF = (0, EF.useRef)(null), PF = (0, aF.g)(), {
        suggestions: nF,
        loaded: IF
      } = (0, aF.k)({
        selfName: UF.getPlayerName(),
        max: PF ? void 0 : 0
      }), [DF, WF] = (0, EF.useState)(null), {
        showPicker: KF,
        showChooseFriendLink: cF,
        typeNameInstead: mF,
        chooseFriendInstead: hF
      } = (0, aF.f)({
        pickerOn: PF,
        suggestions: nF,
        loaded: IF,
        typedName: !1,
        friendChosen: !1,
        inputRef: kF
      }), zF = async FF => {
        const EF = FF.trim();
        if ("" === EF || null !== bF) return;
        fF(EF), XF(null);
        const ZF = await (0, qF.d)(UF, LF.id, EF);
        if (fF(null), "gifted" === ZF) return pF.g.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: EF
          }
        }), void yF();
        XF(VF(`metaInventory:giftError_${ZF}`))
      };
      return (0, gF.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, gF.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, gF.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, gF.jsx)(RF.d, {
              item: LF
            })
          }), (0, gF.jsxs)("div", {
            children: [(0, gF.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: VF("metaInventory:giftTitle", {
                name: (0, vF.i)(LF.pack)
              })
            }), (0, gF.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: VF("metaInventory:giftFree")
            })]
          })]
        }), KF && (0, gF.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, gF.jsx)(wF.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: nF,
            loaded: IF,
            chosenName: DF,
            onChoose: FF => {
              WF(FF.name), XF(null)
            },
            onTypeNameInstead: () => {
              JF(""), XF(null), mF()
            },
            disabled: null !== bF
          }), (0, gF.jsx)(rF.d, {
            disabled: null !== bF || null === DF,
            loading: null !== bF && bF === DF,
            onClick: () => {
              null !== DF && zF(DF)
            },
            children: VF("metaInventory:gift")
          })]
        }), !PF && NF.map((FF => FF.isError ? null : (0, gF.jsx)(QF.g, {
          playerSocialPreview: FF,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, gF.jsx)(rF.d, {
            disabled: null !== bF,
            loading: bF === FF.name,
            onClick: () => {
              zF(FF.name)
            },
            children: VF("metaInventory:gift")
          })
        }, FF.name))), !KF && (0, gF.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, gF.jsx)(MF.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: kF,
            placeholderText: VF("metaInventory:giftSearch"),
            maxLength: GF.j,
            ariaLabel: VF("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: FF => {
              JF(FF)
            },
            onEnter: () => {
              zF(AF)
            }
          }), (0, gF.jsx)(rF.d, {
            disabled: null !== bF || "" === AF.trim(),
            loading: null !== bF && bF === AF.trim(),
            onClick: () => {
              zF(AF)
            },
            children: VF("metaInventory:gift")
          })]
        }), cF && (0, gF.jsx)(wF.d, {
          disabled: null !== bF,
          onClick: () => {
            JF(""), XF(null), hF()
          }
        }), null !== tF && (0, gF.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, gF.jsx)(uF.b, {
            name: "triangle-exclamation"
          }), " ", tF]
        })]
      })
    }
    var tF = yF(5124);

    function XF(FF, LF, yF) {
      if (null === FF.expiresAt) return LF("metaInventory:noExpiry");
      if (FF.expiresAt <= yF) return LF("metaInventory:expired");
      const EF = (0, tF.d)(Math.ceil((FF.expiresAt - yF) / 6e4));
      return "blockPass" === FF.source ? LF("metaInventory:expiresWithSeason", {
        time: EF
      }) : LF("metaInventory:expiresIn", {
        time: EF
      })
    }
    var kF = yF(9939);

    function PF(FF) {
      let {
        item: LF,
        busy: yF,
        onAct: EF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), UF = () => {
        EF(LF)
      };
      switch (LF.kind) {
        case "xpBoost":
          return (0, gF.jsx)(rF.i, {
            className: "MetaInventoryItemAction",
            disabled: yF,
            onClick: UF,
            children: VF("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, gF.jsx)(rF.d, {
            className: "MetaInventoryItemAction",
            disabled: yF,
            onClick: UF,
            children: VF("giftVoucher" === LF.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const nF = new Set;

    function IF(FF) {
      let {
        stack: LF,
        busy: yF,
        newIds: VF,
        onAct: UF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)(), [uF, HF] = (0, EF.useState)(!1), [NF] = LF.items, AF = LF.items.some((FF => VF.has(FF.id))), {
        title: CF,
        detail: JF
      } = (0, RF.g)(NF, pF), GF = () => {
        HF((FF => !FF))
      };
      return (0, gF.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: GF,
        children: [AF && (0, gF.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: pF("metaInventory:new")
        }), (0, gF.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, gF.jsx)(RF.d, {
            item: NF
          }), LF.items.length > 1 && (0, gF.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", LF.items.length]
          })]
        }), (0, gF.jsxs)("div", {
          ...(0, rF.cb)(),
          "data-pad-focusable": !0,
          "aria-expanded": uF,
          className: "MetaInventoryItemText",
          onClick: FF => {
            FF.stopPropagation(), GF()
          },
          children: [(0, gF.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: CF
          }), (0, gF.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: JF
          }), uF && (0, gF.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: XF(NF, pF, Date.now())
          })]
        }), (0, gF.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: FF => {
            FF.stopPropagation()
          },
          children: (0, gF.jsx)(PF, {
            item: NF,
            busy: yF,
            onAct: UF
          })
        })]
      })
    }

    function DF(FF) {
      let {
        boost: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return (0, gF.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: yF("metaInventory:running", {
          multiplier: LF.multiplier,
          minutes: Math.max(1, Math.ceil(LF.endsInMs / 6e4))
        })
      })
    }

    function WF(FF) {
      let {
        title: LF,
        stacks: yF,
        busy: EF,
        newIds: VF,
        onAct: UF,
        note: ZF
      } = FF;
      return 0 === yF.length ? null : (0, gF.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, gF.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [LF, ZF]
        }), (0, gF.jsx)("div", {
          className: "MetaInventoryGrid",
          children: yF.map((FF => (0, gF.jsx)(IF, {
            stack: FF,
            busy: EF,
            newIds: VF,
            onAct: UF
          }, FF.key)))
        })]
      })
    }

    function KF() {
      const {
        t: FF
      } = (0, ZF.H)(), LF = (0, NF.useNavigatePreserveSearch)(), {
        userContext: yF,
        isUserContextUpdating: GF
      } = (0, CF.e)(), eF = (0, qF.D)(yF), vF = (0, qF.o)(), [QF, MF] = (0, EF.useState)(!1), wF = (0, AF.e)(), aF = (0, qF.A)();
      (0, EF.useEffect)((() => {
        aF && LF((0, VF.g)({
          name: yF.getPlayerName()
        }), {
          replace: !0
        })
      }), [aF, LF, yF]);
      const [RF, tF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        tF(null)
      }), [yF]), (0, EF.useEffect)((() => {
        if (null === eF || null !== RF) return;
        const FF = eF.items.filter((FF => FF.isNew));
        tF(FF.length < eF.items.length ? new Set(FF.map((FF => FF.id))) : nF), (0, qF.l)(yF, !0)
      }), [eF, RF, yF]);
      const XF = async FF => {
        if ("giftVoucher" !== FF.kind) {
          if (MF(!0), "xpBoost" === FF.kind) {
            const LF = await (0, qF.x)(yF, FF.id);
            pF.g.showMessage("used" === LF ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(FF.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${LF}`
            })
          } else {
            const LF = await (0, qF.b)(yF, FF.id);
            pF.g.showMessage("claimed" === LF ? {
              translationKey: `metaInventory:goldClaimed_${FF.currency}`,
              params: {
                amount: String(FF.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${LF}`
            })
          }
          MF(!1)
        } else ! function(FF) {
          bF.NotificationProvider.showCustomPopup({
            body: LF => (0, gF.jsx)(fF, {
              item: FF,
              close: LF
            })
          })
        }(FF)
      }, PF = FF => {
        XF(FF)
      }, IF = null === eF ? [] : (0, kF.c)(eF.items), KF = function() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return IF.filter((FF => LF.includes(FF.items[0].kind)))
      }, cF = null === eF && (!vF || GF), mF = null !== RF && void 0 !== RF ? RF : nF;
      return (0, gF.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, gF.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, gF.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${UF})`
            }
          })
        }), (0, gF.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, gF.jsx)(rF.c, {
            onClick: wF,
            children: FF("general:back")
          })
        }), (0, gF.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, gF.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, gF.jsx)(JF.e, {}), FF("metaInventory:title")]
          }), cF && (0, gF.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, gF.jsx)(HF.c, {})
          }), null === eF && !cF && (0, gF.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, gF.jsx)(uF.b, {
              name: "face-dizzy"
            }), (0, gF.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: FF("metaInventory:loadFailed")
            }), (0, gF.jsx)(rF.d, {
              onClick: () => {
                (0, qF.u)(yF)
              },
              children: FF("general:tryAgain")
            })]
          }), null !== eF && 0 === IF.length && (0, gF.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, gF.jsx)(JF.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, gF.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: FF("metaInventory:empty")
            }), (0, gF.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: FF("metaInventory:emptyDetail")
            })]
          }), null !== eF && (0, gF.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, gF.jsx)(WF, {
              title: FF("metaInventory:boosts"),
              stacks: KF("xpBoost"),
              busy: QF,
              newIds: mF,
              onAct: PF,
              note: null !== eF.runningBoost && (0, gF.jsx)(DF, {
                boost: eF.runningBoost
              })
            }), (0, gF.jsx)(WF, {
              title: FF("metaInventory:toGift"),
              stacks: KF("giftVoucher"),
              busy: QF,
              newIds: mF,
              onAct: PF
            }), (0, gF.jsx)(WF, {
              title: FF("metaInventory:gold"),
              stacks: KF("gameGold"),
              busy: QF,
              newIds: mF,
              onAct: PF
            })]
          })]
        })]
      })
    }
  },
  9939: (FF, LF, yF) => {
    function EF(FF) {
      switch (FF.kind) {
        case "giftVoucher":
          return `voucher:${FF.pack}`;
        case "xpBoost":
          return `boost:${FF.multiplier}:${FF.minutes}`;
        case "gameGold":
          return `gold:${FF.currency}:${FF.amount}`
      }
    }

    function VF(FF) {
      const LF = new Map;
      for (const VF of FF) {
        var yF;
        const FF = EF(VF);
        LF.set(FF, [...null !== (yF = LF.get(FF)) && void 0 !== yF ? yF : [], VF])
      }
      return [...LF.entries()].map((FF => {
        let [LF, yF] = FF;
        return {
          key: LF,
          items: [...yF].sort(((FF, LF) => {
            var yF, EF;
            return (null !== (yF = FF.expiresAt) && void 0 !== yF ? yF : 1 / 0) - (null !== (EF = LF.expiresAt) && void 0 !== EF ? EF : 1 / 0) || FF.createdAt - LF.createdAt
          }))
        }
      }))
    }
    yF.d(LF, {
      c: () => VF
    })
  },
  9932: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(2639),
      ZF = yF(1309);

    function pF() {
      const FF = (0, VF.l)();
      (0, EF.useEffect)((() => {
        UF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ZF.e.close({
          gameState: "landingPage"
        })
      }), [FF.key])
    }
  },
  9923: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(725),
      VF = yF(2001),
      UF = yF(7023),
      ZF = yF(9932),
      pF = yF(1374);

    function uF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LF = (0, VF.useNavigatePreserveSearch)(),
        {
          userContext: yF
        } = (0, pF.e)();
      (0, ZF.d)();
      const uF = () => {
        const UF = (0, VF.getPreviousLocation)();
        null !== FF ? LF(UF === FF ? -1 : FF) : null === UF || UF.startsWith("/play") ? LF((0, EF.g)({
          name: yF.getPlayerName()
        })) : LF(-1)
      };
      return (0, UF.b)(uF), uF
    }
  },
  9915: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
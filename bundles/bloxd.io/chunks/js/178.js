export const id = 178;
export const ids = [178];
export const modules = {
  9750: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => fI
    });
    var AI = eI(4895),
      XI = eI(3917),
      aI = eI(5076),
      KI = eI(1336);

    function SI(II) {
      let {
        item: LI
      } = II;
      if ("giftVoucher" === LI.kind) {
        const II = (0, AI.d)(LI.pack);
        return null === II ? null : (0, KI.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: II,
          alt: "",
          draggable: !1
        })
      }
      const eI = function(II) {
        switch (II.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: II.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: II.currency, amount: II.amount
            };
          default:
            return null
        }
      }(LI);
      return null === eI ? null : (0, KI.jsx)(aI.d, {
        reward: eI
      })
    }

    function fI(II, LI) {
      switch (II.kind) {
        case "giftVoucher":
          return {
            title: (0, XI.g)(II.pack), detail: LI("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: LI("metaInventory:xpBoostTitle", {
              multiplier: II.multiplier
            }), detail: LI("metaInventory:xpBoostDetail", {
              minutes: II.minutes
            })
          };
        case "gameGold":
          return {
            title: LI(`metaInventory:goldTitle_${II.currency}`, {
              amount: II.amount
            }), detail: LI(`metaInventory:goldArrives_${II.currency}`)
          }
      }
    }
  },
  9728: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => ZI
    });
    eI(9736);
    var AI = eI(73),
      XI = eI(748),
      aI = eI(7421),
      KI = eI(1438),
      SI = eI(2120),
      fI = eI(1771),
      GI = eI(1864),
      uI = eI(1921),
      yI = eI(1853),
      TI = eI(9745),
      HI = eI(1367),
      vI = eI(6493),
      cI = eI(1518),
      JI = eI(2102),
      BI = eI(1736),
      hI = eI(3917),
      pI = eI(5274),
      zI = eI(2203),
      dI = eI(5147),
      CI = eI(5149),
      wI = eI(9750),
      mI = eI(5231),
      UI = eI(1336);

    function sI(II) {
      let {
        item: LI,
        close: eI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), {
        userContext: aI
      } = (0, HI.d)(), {
        friends: GI
      } = (0, JI.i)(), uI = (0, AI.useMemo)((() => (0, JI.f)(GI).slice(0, 5)), [GI]), [TI, vI] = (0, AI.useState)(""), [BI, sI] = (0, AI.useState)(null), [WI, FI] = (0, AI.useState)(null), lI = (0, AI.useRef)(null), nI = (0, CI.k)(), {
        suggestions: DI,
        loaded: OI
      } = (0, CI.m)({
        selfName: aI.getPlayerName(),
        max: nI ? void 0 : 0
      }), [MI, NI] = (0, AI.useState)(null), {
        showPicker: ZI,
        showChooseFriendLink: jI,
        typeNameInstead: QI,
        chooseFriendInstead: iI
      } = (0, CI.h)({
        pickerOn: nI,
        suggestions: DI,
        loaded: OI,
        typedName: !1,
        friendChosen: !1,
        inputRef: lI
      }), VI = async II => {
        const AI = II.trim();
        if ("" === AI || null !== BI) return;
        sI(AI), FI(null);
        const KI = await (0, mI.e)(aI, LI.id, AI);
        if (sI(null), "gifted" === KI) return SI.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: AI
          }
        }), void eI();
        FI(XI(`metaInventory:giftError_${KI}`))
      };
      return (0, UI.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, UI.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, UI.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, UI.jsx)(wI.c, {
              item: LI
            })
          }), (0, UI.jsxs)("div", {
            children: [(0, UI.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: XI("metaInventory:giftTitle", {
                name: (0, hI.g)(LI.pack)
              })
            }), (0, UI.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: XI("metaInventory:giftFree")
            })]
          })]
        }), ZI && (0, UI.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, UI.jsx)(dI.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: DI,
            loaded: OI,
            chosenName: MI,
            onChoose: II => {
              NI(II.name), FI(null)
            },
            onTypeNameInstead: () => {
              vI(""), FI(null), QI()
            },
            disabled: null !== BI
          }), (0, UI.jsx)(yI.f, {
            disabled: null !== BI || null === MI,
            loading: null !== BI && BI === MI,
            onClick: () => {
              null !== MI && VI(MI)
            },
            children: XI("metaInventory:gift")
          })]
        }), !nI && uI.map((II => II.isError ? null : (0, UI.jsx)(pI.c, {
          playerSocialPreview: II,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, UI.jsx)(yI.f, {
            disabled: null !== BI,
            loading: BI === II.name,
            onClick: () => {
              VI(II.name)
            },
            children: XI("metaInventory:gift")
          })
        }, II.name))), !ZI && (0, UI.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, UI.jsx)(zI.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: lI,
            placeholderText: XI("metaInventory:giftSearch"),
            maxLength: cI.g,
            ariaLabel: XI("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: II => {
              vI(II)
            },
            onEnter: () => {
              VI(TI)
            }
          }), (0, UI.jsx)(yI.f, {
            disabled: null !== BI || "" === TI.trim(),
            loading: null !== BI && BI === TI.trim(),
            onClick: () => {
              VI(TI)
            },
            children: XI("metaInventory:gift")
          })]
        }), jI && (0, UI.jsx)(dI.b, {
          disabled: null !== BI,
          onClick: () => {
            vI(""), FI(null), iI()
          }
        }), null !== WI && (0, UI.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, UI.jsx)(fI.d, {
            name: "triangle-exclamation"
          }), " ", WI]
        })]
      })
    }
    var WI = eI(5036);

    function FI(II, LI, eI) {
      if (null === II.expiresAt) return LI("metaInventory:noExpiry");
      if (II.expiresAt <= eI) return LI("metaInventory:expired");
      const AI = (0, WI.d)(Math.ceil((II.expiresAt - eI) / 6e4));
      return "blockPass" === II.source ? LI("metaInventory:expiresWithSeason", {
        time: AI
      }) : LI("metaInventory:expiresIn", {
        time: AI
      })
    }
    var lI = eI(9758);

    function nI(II) {
      let {
        item: LI,
        busy: eI,
        onAct: AI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), aI = () => {
        AI(LI)
      };
      switch (LI.kind) {
        case "xpBoost":
          return (0, UI.jsx)(yI.k, {
            className: "MetaInventoryItemAction",
            disabled: eI,
            onClick: aI,
            children: XI("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, UI.jsx)(yI.f, {
            className: "MetaInventoryItemAction",
            disabled: eI,
            onClick: aI,
            children: XI("giftVoucher" === LI.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const DI = new Set;

    function OI(II) {
      let {
        stack: LI,
        busy: eI,
        newIds: XI,
        onAct: aI
      } = II;
      const {
        t: SI
      } = (0, KI.C)(), [fI, GI] = (0, AI.useState)(!1), [uI] = LI.items, TI = LI.items.some((II => XI.has(II.id))), {
        title: HI,
        detail: vI
      } = (0, wI.d)(uI, SI), cI = () => {
        GI((II => !II))
      };
      return (0, UI.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: cI,
        children: [TI && (0, UI.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: SI("metaInventory:new")
        }), (0, UI.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, UI.jsx)(wI.c, {
            item: uI
          }), LI.items.length > 1 && (0, UI.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", LI.items.length]
          })]
        }), (0, UI.jsxs)("div", {
          ...(0, yI.fb)(),
          "data-pad-focusable": !0,
          "aria-expanded": fI,
          className: "MetaInventoryItemText",
          onClick: II => {
            II.stopPropagation(), cI()
          },
          children: [(0, UI.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: HI
          }), (0, UI.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: vI
          }), fI && (0, UI.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: FI(uI, SI, Date.now())
          })]
        }), (0, UI.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: II => {
            II.stopPropagation()
          },
          children: (0, UI.jsx)(nI, {
            item: uI,
            busy: eI,
            onAct: aI
          })
        })]
      })
    }

    function MI(II) {
      let {
        boost: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return (0, UI.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: eI("metaInventory:running", {
          multiplier: LI.multiplier,
          minutes: Math.max(1, Math.ceil(LI.endsInMs / 6e4))
        })
      })
    }

    function NI(II) {
      let {
        title: LI,
        stacks: eI,
        busy: AI,
        newIds: XI,
        onAct: aI,
        note: KI
      } = II;
      return 0 === eI.length ? null : (0, UI.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, UI.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [LI, KI]
        }), (0, UI.jsx)("div", {
          className: "MetaInventoryGrid",
          children: eI.map((II => (0, UI.jsx)(OI, {
            stack: II,
            busy: AI,
            newIds: XI,
            onAct: aI
          }, II.key)))
        })]
      })
    }

    function ZI() {
      const {
        t: II
      } = (0, KI.C)(), LI = (0, uI.useNavigatePreserveSearch)(), {
        userContext: eI,
        isUserContextUpdating: cI
      } = (0, HI.d)(), JI = (0, mI.y)(eI), hI = (0, mI.k)(), [pI, zI] = (0, AI.useState)(!1), dI = (0, TI.d)(), CI = (0, mI.u)();
      (0, AI.useEffect)((() => {
        CI && LI((0, XI.h)({
          name: eI.getPlayerName()
        }), {
          replace: !0
        })
      }), [CI, LI, eI]);
      const [wI, WI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        WI(null)
      }), [eI]), (0, AI.useEffect)((() => {
        if (null === JI || null !== wI) return;
        const II = JI.items.filter((II => II.isNew));
        WI(II.length < JI.items.length ? new Set(II.map((II => II.id))) : DI), (0, mI.j)(eI, !0)
      }), [JI, wI, eI]);
      const FI = async II => {
        if ("giftVoucher" !== II.kind) {
          if (zI(!0), "xpBoost" === II.kind) {
            const LI = await (0, mI.s)(eI, II.id);
            SI.i.showMessage("used" === LI ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(II.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${LI}`
            })
          } else {
            const LI = await (0, mI.c)(eI, II.id);
            SI.i.showMessage("claimed" === LI ? {
              translationKey: `metaInventory:goldClaimed_${II.currency}`,
              params: {
                amount: String(II.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${LI}`
            })
          }
          zI(!1)
        } else ! function(II) {
          BI.NotificationProvider.showCustomPopup({
            body: LI => (0, UI.jsx)(sI, {
              item: II,
              close: LI
            })
          })
        }(II)
      }, nI = II => {
        FI(II)
      }, OI = null === JI ? [] : (0, lI.b)(JI.items), ZI = function() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return OI.filter((II => LI.includes(II.items[0].kind)))
      }, jI = null === JI && (!hI || cI), QI = null !== wI && void 0 !== wI ? wI : DI;
      return (0, UI.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, UI.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, UI.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${aI})`
            }
          })
        }), (0, UI.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, UI.jsx)(yI.e, {
            onClick: dI,
            children: II("general:back")
          })
        }), (0, UI.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, UI.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, UI.jsx)(vI.d, {}), II("metaInventory:title")]
          }), jI && (0, UI.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, UI.jsx)(GI.e, {})
          }), null === JI && !jI && (0, UI.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, UI.jsx)(fI.d, {
              name: "face-dizzy"
            }), (0, UI.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: II("metaInventory:loadFailed")
            }), (0, UI.jsx)(yI.f, {
              onClick: () => {
                (0, mI.p)(eI)
              },
              children: II("general:tryAgain")
            })]
          }), null !== JI && 0 === OI.length && (0, UI.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, UI.jsx)(vI.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, UI.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: II("metaInventory:empty")
            }), (0, UI.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: II("metaInventory:emptyDetail")
            })]
          }), null !== JI && (0, UI.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, UI.jsx)(NI, {
              title: II("metaInventory:boosts"),
              stacks: ZI("xpBoost"),
              busy: pI,
              newIds: QI,
              onAct: nI,
              note: null !== JI.runningBoost && (0, UI.jsx)(MI, {
                boost: JI.runningBoost
              })
            }), (0, UI.jsx)(NI, {
              title: II("metaInventory:toGift"),
              stacks: ZI("giftVoucher"),
              busy: pI,
              newIds: QI,
              onAct: nI
            }), (0, UI.jsx)(NI, {
              title: II("metaInventory:gold"),
              stacks: ZI("gameGold"),
              busy: pI,
              newIds: QI,
              onAct: nI
            })]
          })]
        })]
      })
    }
  },
  9758: (II, LI, eI) => {
    function AI(II) {
      switch (II.kind) {
        case "giftVoucher":
          return `voucher:${II.pack}`;
        case "xpBoost":
          return `boost:${II.multiplier}:${II.minutes}`;
        case "gameGold":
          return `gold:${II.currency}:${II.amount}`
      }
    }

    function XI(II) {
      const LI = new Map;
      for (const XI of II) {
        var eI;
        const II = AI(XI);
        LI.set(II, [...null !== (eI = LI.get(II)) && void 0 !== eI ? eI : [], XI])
      }
      return [...LI.entries()].map((II => {
        let [LI, eI] = II;
        return {
          key: LI,
          items: [...eI].sort(((II, LI) => {
            var eI, AI;
            return (null !== (eI = II.expiresAt) && void 0 !== eI ? eI : 1 / 0) - (null !== (AI = LI.expiresAt) && void 0 !== AI ? AI : 1 / 0) || II.createdAt - LI.createdAt
          }))
        }
      }))
    }
    eI.d(LI, {
      b: () => XI
    })
  },
  9747: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(2532),
      KI = eI(1315);

    function SI() {
      const II = (0, XI.r)();
      (0, AI.useEffect)((() => {
        aI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KI.h.close({
          gameState: "landingPage"
        })
      }), [II.key])
    }
  },
  9745: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(748),
      XI = eI(1921),
      aI = eI(6855),
      KI = eI(9747),
      SI = eI(1367);

    function fI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LI = (0, XI.useNavigatePreserveSearch)(),
        {
          userContext: eI
        } = (0, SI.d)();
      (0, KI.e)();
      const fI = () => {
        const aI = (0, XI.getPreviousLocation)();
        null !== II ? LI(aI === II ? -1 : II) : null === aI || aI.startsWith("/play") ? LI((0, AI.h)({
          name: eI.getPlayerName()
        })) : LI(-1)
      };
      return (0, aI.e)(fI), fI
    }
  },
  9736: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
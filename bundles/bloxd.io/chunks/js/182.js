export const id = 182;
export const ids = [182];
export const modules = {
  10941: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => GC
    });
    var IC = zC(5884),
      wC = zC(4947),
      cC = zC(6091),
      gC = zC(1449);

    function yC(CC) {
      switch (CC.kind) {
        case "xpBoost":
          return {
            kind: "xpBoost", multiplier: CC.multiplier
          };
        case "gameGold":
          return {
            kind: "gameCurrency", currency: CC.currency, amount: CC.amount
          };
        default:
          return null
      }
    }

    function kC(CC) {
      let {
        item: FC
      } = CC;
      if ("giftVoucher" === FC.kind) {
        const CC = (0, IC.e)(FC.pack);
        return null === CC ? null : (0, gC.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: CC,
          alt: "",
          draggable: !1
        })
      }
      const zC = yC(FC);
      return null === zC ? null : (0, gC.jsx)(cC.e, {
        reward: zC
      })
    }

    function GC(CC, FC) {
      switch (CC.kind) {
        case "giftVoucher":
          return {
            title: (0, wC.j)(CC.pack), detail: FC("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: FC("metaInventory:xpBoostTitle", {
              multiplier: CC.multiplier
            }), detail: FC("metaInventory:xpBoostDetail", {
              minutes: CC.minutes
            })
          };
        case "gameGold":
          return {
            title: FC(`metaInventory:goldTitle_${CC.currency}`, {
              amount: CC.amount
            }), detail: FC(`metaInventory:goldArrives_${CC.currency}`)
          }
      }
    }
  },
  10929: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => XC
    });
    zC(10936);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(81),
      yC = zC(822),
      kC = zC(8070),
      GC = zC(1598),
      vC = zC(2251),
      pC = zC(1918),
      nC = zC(2009),
      MC = zC(2068),
      NC = zC(1992),
      iC = zC(8140),
      tC = zC(1473),
      JC = zC(7492),
      fC = zC(1631),
      UC = zC(2239),
      SC = zC(1874),
      PC = zC(4947),
      WC = zC(4046),
      VC = zC(1692),
      aC = zC(2346),
      HC = zC(6191),
      RC = zC(6193),
      OC = zC(10941),
      bC = zC(5459),
      xC = zC(1449);

    function ZC(CC) {
      let {
        item: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), {
        userContext: wC
      } = (0, tC.d)(), {
        friends: cC
      } = (0, UC.h)(), yC = (0, gC.useMemo)((() => (0, UC.f)(cC).slice(0, 5)), [cC]), [kC, nC] = (0, gC.useState)(""), [MC, iC] = (0, gC.useState)(null), [JC, SC] = (0, gC.useState)(null), ZC = (0, gC.useRef)(null), EC = (0, RC.j)(), {
        suggestions: QC,
        loaded: DC
      } = (0, RC.k)({
        selfName: wC.getPlayerName(),
        max: EC ? void 0 : 0
      }), [uC, qC] = (0, gC.useState)(null), {
        showPicker: dC,
        showChooseFriendLink: hC,
        typeNameInstead: TC,
        chooseFriendInstead: BC
      } = (0, RC.g)({
        pickerOn: EC,
        suggestions: QC,
        loaded: DC,
        typedName: !1,
        friendChosen: !1,
        inputRef: ZC
      }), XC = async CC => {
        const cC = CC.trim();
        if ("" === cC || null !== MC) return;
        iC(cC), SC(null);
        const gC = await (0, bC.d)(wC, FC.id, cC);
        if (iC(null), "gifted" === gC) return vC.f.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: cC
          }
        }), void zC();
        SC(IC(`metaInventory:giftError_${gC}`))
      };
      return (0, xC.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, xC.jsx)(VC.c, {
          children: IC("metaInventory:giftTitle", {
            name: (0, PC.j)(FC.pack)
          })
        }), (0, xC.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, xC.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, xC.jsx)(OC.b, {
              item: FC
            })
          }), (0, xC.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: IC("metaInventory:giftFree")
          })]
        }), dC && (0, xC.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, xC.jsx)(HC.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: QC,
            loaded: DC,
            chosenName: uC,
            onChoose: CC => {
              qC(CC.name), SC(null)
            },
            onTypeNameInstead: () => {
              nC(""), SC(null), TC()
            },
            disabled: null !== MC
          }), (0, xC.jsx)(NC.h, {
            disabled: null !== MC || null === uC,
            loading: null !== MC && MC === uC,
            onClick: () => {
              null !== uC && XC(uC)
            },
            children: IC("metaInventory:gift")
          })]
        }), !EC && yC.length > 0 && (0, xC.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: yC.map((CC => CC.isError ? null : (0, xC.jsx)(WC.f, {
            playerSocialPreview: CC,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, xC.jsx)(NC.h, {
              disabled: null !== MC,
              loading: MC === CC.name,
              onClick: () => {
                XC(CC.name)
              },
              children: IC("metaInventory:gift")
            })
          }, CC.name)))
        }), !dC && (0, xC.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, xC.jsx)(aC.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: ZC,
            placeholderText: IC("metaInventory:giftSearch"),
            maxLength: fC.g,
            ariaLabel: IC("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: CC => {
              nC(CC)
            },
            onEnter: () => {
              XC(kC)
            }
          }), (0, xC.jsx)(NC.h, {
            disabled: null !== MC || "" === kC.trim(),
            loading: null !== MC && MC === kC.trim(),
            onClick: () => {
              XC(kC)
            },
            children: IC("metaInventory:gift")
          })]
        }), hC && (0, xC.jsx)(HC.c, {
          disabled: null !== MC,
          onClick: () => {
            nC(""), SC(null), BC()
          }
        }), null !== JC && (0, xC.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, xC.jsx)(pC.d, {
            name: "triangle-exclamation"
          }), " ", JC]
        })]
      })
    }

    function EC(CC) {
      SC.NotificationProvider.showCustomPopup({
        body: FC => (0, xC.jsx)(ZC, {
          item: CC,
          close: FC
        })
      })
    }
    var QC = zC(6068);

    function DC(CC, FC, zC) {
      if (null === CC.expiresAt) return FC("metaInventory:noExpiry");
      if (CC.expiresAt <= zC) return FC("metaInventory:expired");
      const IC = (0, QC.e)(Math.ceil((CC.expiresAt - zC) / 6e4));
      return "blockPass" === CC.source ? FC("metaInventory:expiresWithSeason", {
        time: IC
      }) : FC("metaInventory:expiresIn", {
        time: IC
      })
    }
    var uC = zC(10947);

    function qC(CC) {
      let {
        item: FC,
        busy: zC,
        onAct: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), cC = () => {
        IC(FC)
      };
      switch (FC.kind) {
        case "xpBoost":
          return (0, xC.jsx)(NC.q, {
            className: "MetaInventoryItemAction",
            disabled: zC,
            onClick: cC,
            children: wC("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, xC.jsx)(NC.h, {
            className: "MetaInventoryItemAction",
            disabled: zC,
            onClick: cC,
            children: wC("giftVoucher" === FC.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const dC = new Set;

    function hC(CC) {
      let {
        stack: FC,
        busy: zC,
        newIds: IC,
        onAct: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), [yC, kC] = (0, gC.useState)(!1), [vC] = FC.items, pC = FC.items.some((CC => IC.has(CC.id))), {
        title: nC,
        detail: MC
      } = (0, OC.d)(vC, cC), iC = () => {
        kC((CC => !CC))
      };
      return (0, xC.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: iC,
        children: [pC && (0, xC.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: cC("metaInventory:new")
        }), (0, xC.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, xC.jsx)(OC.b, {
            item: vC
          }), FC.items.length > 1 && (0, xC.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", FC.items.length]
          })]
        }), (0, xC.jsxs)("div", {
          ...(0, NC.mb)(),
          "data-pad-focusable": !0,
          "aria-expanded": yC,
          className: "MetaInventoryItemText",
          onClick: CC => {
            CC.stopPropagation(), iC()
          },
          children: [(0, xC.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: nC
          }), (0, xC.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: MC
          }), yC && (0, xC.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: DC(vC, cC, Date.now())
          })]
        }), (0, xC.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: CC => {
            CC.stopPropagation()
          },
          children: (0, xC.jsx)(qC, {
            item: vC,
            busy: zC,
            onAct: wC
          })
        })]
      })
    }

    function TC(CC) {
      let {
        boost: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)();
      return (0, xC.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: zC("metaInventory:running", {
          multiplier: FC.multiplier,
          minutes: Math.max(1, Math.ceil(FC.endsInMs / 6e4))
        })
      })
    }

    function BC(CC) {
      let {
        title: FC,
        stacks: zC,
        busy: IC,
        newIds: wC,
        onAct: cC,
        note: gC
      } = CC;
      return 0 === zC.length ? null : (0, xC.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, xC.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [FC, gC]
        }), (0, xC.jsx)("div", {
          className: "MetaInventoryGrid",
          children: zC.map((CC => (0, xC.jsx)(hC, {
            stack: CC,
            busy: IC,
            newIds: wC,
            onAct: cC
          }, CC.key)))
        })]
      })
    }

    function XC() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, MC.useNavigatePreserveSearch)(), {
        userContext: zC,
        isUserContextUpdating: IC
      } = (0, tC.d)(), fC = (0, bC.B)(zC), UC = (0, bC.k)(), [SC, PC] = (0, gC.useState)(!1), WC = (0, iC.d)(), VC = (0, bC.w)();
      (0, gC.useEffect)((() => {
        VC && FC((0, yC.f)({
          name: zC.getPlayerName()
        }), {
          replace: !0
        })
      }), [VC, FC, zC]);
      const [aC, HC] = (0, gC.useState)(null);
      (0, gC.useEffect)((() => {
        HC(null)
      }), [zC]), (0, gC.useEffect)((() => {
        if (null === fC || null !== aC) return;
        const CC = fC.items.filter((CC => CC.isNew));
        HC(CC.length < fC.items.length ? new Set(CC.map((CC => CC.id))) : dC), (0, bC.g)(zC, !0)
      }), [fC, aC, zC]);
      const RC = async CC => {
        if ("giftVoucher" !== CC.kind) {
          if (PC(!0), "xpBoost" === CC.kind) {
            const FC = await (0, bC.s)(zC, CC.id);
            vC.f.showMessage("used" === FC ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(CC.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${FC}`
            })
          } else {
            const FC = await (0, bC.b)(zC, CC.id);
            vC.f.showMessage("claimed" === FC ? {
              translationKey: `metaInventory:goldClaimed_${CC.currency}`,
              params: {
                amount: String(CC.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${FC}`
            })
          }
          PC(!1)
        } else EC(CC)
      }, OC = CC => {
        RC(CC)
      }, ZC = null === fC ? [] : (0, uC.e)(fC.items), QC = function() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return ZC.filter((CC => FC.includes(CC.items[0].kind)))
      }, DC = null === fC && (!UC || IC), qC = null !== aC && void 0 !== aC ? aC : dC;
      return (0, xC.jsxs)("div", {
        className: wC()("MetaInventoryPage", (0, cC.l)()),
        children: [(0, xC.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, xC.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kC})`
            }
          })
        }), (0, xC.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, xC.jsx)(NC.d, {
            padBack: !0,
            onClick: WC,
            children: CC("general:back")
          })
        }), (0, xC.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, xC.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, xC.jsx)(JC.c, {}), CC("metaInventory:title")]
          }), DC && (0, xC.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, xC.jsx)(nC.b, {})
          }), null === fC && !DC && (0, xC.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, xC.jsx)(pC.d, {
              name: "face-dizzy"
            }), (0, xC.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: CC("metaInventory:loadFailed")
            }), (0, xC.jsx)(NC.h, {
              onClick: () => {
                (0, bC.r)(zC)
              },
              children: CC("general:tryAgain")
            })]
          }), null !== fC && 0 === ZC.length && (0, xC.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, xC.jsx)(JC.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, xC.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: CC("metaInventory:empty")
            }), (0, xC.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: CC("metaInventory:emptyDetail")
            })]
          }), null !== fC && (0, xC.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, xC.jsx)(BC, {
              title: CC("metaInventory:boosts"),
              stacks: QC("xpBoost"),
              busy: SC,
              newIds: qC,
              onAct: OC,
              note: null !== fC.runningBoost && (0, xC.jsx)(TC, {
                boost: fC.runningBoost
              })
            }), (0, xC.jsx)(BC, {
              title: CC("metaInventory:toGift"),
              stacks: QC("giftVoucher"),
              busy: SC,
              newIds: qC,
              onAct: OC
            }), (0, xC.jsx)(BC, {
              title: CC("metaInventory:gold"),
              stacks: QC("gameGold"),
              busy: SC,
              newIds: qC,
              onAct: OC
            })]
          })]
        })]
      })
    }
  },
  10947: (CC, FC, zC) => {
    function IC(CC) {
      switch (CC.kind) {
        case "giftVoucher":
          return `voucher:${CC.pack}`;
        case "xpBoost":
          return `boost:${CC.multiplier}:${CC.minutes}`;
        case "gameGold":
          return `gold:${CC.currency}:${CC.amount}`
      }
    }

    function wC(CC) {
      const FC = new Map;
      for (const wC of CC) {
        var zC;
        const CC = IC(wC);
        FC.set(CC, [...null !== (zC = FC.get(CC)) && void 0 !== zC ? zC : [], wC])
      }
      return [...FC.entries()].map((CC => {
        let [FC, zC] = CC;
        return {
          key: FC,
          items: [...zC].sort(((CC, FC) => {
            var zC, IC;
            return (null !== (zC = CC.expiresAt) && void 0 !== zC ? zC : 1 / 0) - (null !== (IC = FC.expiresAt) && void 0 !== IC ? IC : 1 / 0) || CC.createdAt - FC.createdAt
          }))
        }
      }))
    }
    zC.d(FC, {
      e: () => wC
    })
  },
  10936: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
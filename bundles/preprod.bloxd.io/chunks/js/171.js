export const id = 171;
export const ids = [171];
export const modules = {
  9924: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      e: () => DE
    });
    var uE = XE(4976),
      OE = XE(4016),
      pE = XE(5193),
      lE = XE(1412);

    function UE(EE) {
      let {
        item: mE
      } = EE;
      if ("giftVoucher" === mE.kind) {
        const EE = (0, uE.c)(mE.pack);
        return null === EE ? null : (0, lE.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: EE,
          alt: "",
          draggable: !1
        })
      }
      const XE = function(EE) {
        switch (EE.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: EE.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: EE.currency, amount: EE.amount
            };
          default:
            return null
        }
      }(mE);
      return null === XE ? null : (0, lE.jsx)(pE.d, {
        reward: XE
      })
    }

    function DE(EE, mE) {
      switch (EE.kind) {
        case "giftVoucher":
          return {
            title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: mE("metaInventory:xpBoostTitle", {
              multiplier: EE.multiplier
            }), detail: mE("metaInventory:xpBoostDetail", {
              minutes: EE.minutes
            })
          };
        case "gameGold":
          return {
            title: mE(`metaInventory:goldTitle_${EE.currency}`, {
              amount: EE.amount
            }), detail: mE(`metaInventory:goldArrives_${EE.currency}`)
          }
      }
    }
  },
  9896: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => fE
    });
    XE(9902);
    var uE = XE(86),
      OE = XE(780),
      pE = XE(7593),
      lE = XE(1530),
      UE = XE(2219),
      DE = XE(1897),
      qE = XE(2001),
      CE = XE(2050),
      IE = XE(1991),
      cE = XE(9908),
      LE = XE(1441),
      ME = XE(6682),
      eE = XE(1595),
      AE = XE(2210),
      PE = XE(1850),
      oE = XE(4016),
      JE = XE(5374),
      TE = XE(2306),
      yE = XE(9924),
      bE = XE(5339),
      HE = XE(1412);

    function hE(EE) {
      let {
        item: mE,
        close: XE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), {
        userContext: pE
      } = (0, LE.d)(), {
        friends: qE
      } = (0, AE.n)(), CE = (0, uE.useMemo)((() => (0, AE.g)(qE).slice(0, 5)), [qE]), [cE, ME] = (0, uE.useState)(""), [PE, hE] = (0, uE.useState)(null), [jE, zE] = (0, uE.useState)(null), QE = (0, uE.useRef)(null), SE = async EE => {
        const uE = EE.trim();
        if ("" === uE || null !== PE) return;
        hE(uE), zE(null);
        const lE = await (0, bE.i)(pE, mE.id, uE);
        if (hE(null), "gifted" === lE) return UE.g.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: uE
          }
        }), void XE();
        zE(OE(`metaInventory:giftError_${lE}`))
      };
      return (0, HE.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, HE.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, HE.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, HE.jsx)(yE.b, {
              item: mE
            })
          }), (0, HE.jsxs)("div", {
            children: [(0, HE.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: OE("metaInventory:giftTitle", {
                name: (0, oE.e)(mE.pack)
              })
            }), (0, HE.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: OE("metaInventory:giftFree")
            })]
          })]
        }), CE.map((EE => EE.isError ? null : (0, HE.jsx)(JE.g, {
          playerSocialPreview: EE,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, HE.jsx)(IE.f, {
            disabled: null !== PE,
            loading: PE === EE.name,
            onClick: () => {
              SE(EE.name)
            },
            children: OE("metaInventory:gift")
          })
        }, EE.name))), (0, HE.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, HE.jsx)(TE.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: QE,
            placeholderText: OE("metaInventory:giftSearch"),
            maxLength: eE.j,
            ariaLabel: OE("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: EE => {
              ME(EE)
            },
            onEnter: () => {
              SE(cE)
            }
          }), (0, HE.jsx)(IE.f, {
            disabled: null !== PE || "" === cE.trim(),
            loading: null !== PE && PE === cE.trim(),
            onClick: () => {
              SE(cE)
            },
            children: OE("metaInventory:gift")
          })]
        }), null !== jE && (0, HE.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, HE.jsx)(DE.d, {
            name: "triangle-exclamation"
          }), " ", jE]
        })]
      })
    }
    var jE = XE(5145);

    function zE(EE, mE, XE) {
      if (null === EE.expiresAt) return mE("metaInventory:noExpiry");
      if (EE.expiresAt <= XE) return mE("metaInventory:expired");
      const uE = (0, jE.e)(Math.ceil((EE.expiresAt - XE) / 6e4));
      return "blockPass" === EE.source ? mE("metaInventory:expiresWithSeason", {
        time: uE
      }) : mE("metaInventory:expiresIn", {
        time: uE
      })
    }
    var QE = XE(9931);

    function SE(EE) {
      let {
        item: mE,
        busy: XE,
        onAct: uE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), pE = () => {
        uE(mE)
      };
      switch (mE.kind) {
        case "xpBoost":
          return (0, HE.jsx)(IE.o, {
            className: "MetaInventoryItemAction",
            disabled: XE,
            onClick: pE,
            children: OE("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, HE.jsx)(IE.f, {
            className: "MetaInventoryItemAction",
            disabled: XE,
            onClick: pE,
            children: OE("giftVoucher" === mE.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const iE = new Set;

    function sE(EE) {
      let {
        stack: mE,
        busy: XE,
        newIds: OE,
        onAct: pE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)(), [DE, qE] = (0, uE.useState)(!1), [CE] = mE.items, cE = mE.items.some((EE => OE.has(EE.id))), {
        title: LE,
        detail: ME
      } = (0, yE.e)(CE, UE), eE = () => {
        qE((EE => !EE))
      };
      return (0, HE.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: eE,
        children: [cE && (0, HE.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: UE("metaInventory:new")
        }), (0, HE.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, HE.jsx)(yE.b, {
            item: CE
          }), mE.items.length > 1 && (0, HE.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", mE.items.length]
          })]
        }), (0, HE.jsxs)("div", {
          ...(0, IE.db)(),
          "data-pad-focusable": !0,
          "aria-expanded": DE,
          className: "MetaInventoryItemText",
          onClick: EE => {
            EE.stopPropagation(), eE()
          },
          children: [(0, HE.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: LE
          }), (0, HE.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: ME
          }), DE && (0, HE.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: zE(CE, UE, Date.now())
          })]
        }), (0, HE.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: EE => {
            EE.stopPropagation()
          },
          children: (0, HE.jsx)(SE, {
            item: CE,
            busy: XE,
            onAct: pE
          })
        })]
      })
    }

    function RE(EE) {
      let {
        boost: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return (0, HE.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: XE("metaInventory:running", {
          multiplier: mE.multiplier,
          minutes: Math.max(1, Math.ceil(mE.endsInMs / 6e4))
        })
      })
    }

    function BE(EE) {
      let {
        title: mE,
        stacks: XE,
        busy: uE,
        newIds: OE,
        onAct: pE,
        note: lE
      } = EE;
      return 0 === XE.length ? null : (0, HE.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, HE.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [mE, lE]
        }), (0, HE.jsx)("div", {
          className: "MetaInventoryGrid",
          children: XE.map((EE => (0, HE.jsx)(sE, {
            stack: EE,
            busy: uE,
            newIds: OE,
            onAct: pE
          }, EE.key)))
        })]
      })
    }

    function fE() {
      const {
        t: EE
      } = (0, lE.F)(), mE = (0, CE.useNavigatePreserveSearch)(), {
        userContext: XE,
        isUserContextUpdating: eE
      } = (0, LE.d)(), AE = (0, bE.I)(XE), oE = (0, bE.s)(), [JE, TE] = (0, uE.useState)(!1), yE = (0, cE.b)(), jE = (0, bE.F)();
      (0, uE.useEffect)((() => {
        jE && mE((0, OE.i)({
          name: XE.getPlayerName()
        }), {
          replace: !0
        })
      }), [jE, mE, XE]);
      const [zE, SE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        SE(null)
      }), [XE]), (0, uE.useEffect)((() => {
        if (null === AE || null !== zE) return;
        const EE = AE.items.filter((EE => EE.isNew));
        SE(EE.length < AE.items.length ? new Set(EE.map((EE => EE.id))) : iE), (0, bE.o)(XE, !0)
      }), [AE, zE, XE]);
      const sE = async EE => {
        if ("giftVoucher" !== EE.kind) {
          if (TE(!0), "xpBoost" === EE.kind) {
            const mE = await (0, bE.B)(XE, EE.id);
            UE.g.showMessage("used" === mE ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(EE.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${mE}`
            })
          } else {
            const mE = await (0, bE.e)(XE, EE.id);
            UE.g.showMessage("claimed" === mE ? {
              translationKey: `metaInventory:goldClaimed_${EE.currency}`,
              params: {
                amount: String(EE.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${mE}`
            })
          }
          TE(!1)
        } else ! function(EE) {
          PE.NotificationProvider.showCustomPopup({
            body: mE => (0, HE.jsx)(hE, {
              item: EE,
              close: mE
            })
          })
        }(EE)
      }, fE = EE => {
        sE(EE)
      }, KE = null === AE ? [] : (0, QE.d)(AE.items), gE = function() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return KE.filter((EE => mE.includes(EE.items[0].kind)))
      }, WE = null === AE && (!oE || eE), xE = null !== zE && void 0 !== zE ? zE : iE;
      return (0, HE.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, HE.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, HE.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${pE})`
            }
          })
        }), (0, HE.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, HE.jsx)(IE.d, {
            onClick: yE,
            children: EE("general:back")
          })
        }), (0, HE.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, HE.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, HE.jsx)(ME.d, {}), EE("metaInventory:title")]
          }), WE && (0, HE.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, HE.jsx)(qE.b, {})
          }), null === AE && !WE && (0, HE.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, HE.jsx)(DE.d, {
              name: "face-dizzy"
            }), (0, HE.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: EE("metaInventory:loadFailed")
            }), (0, HE.jsx)(IE.f, {
              onClick: () => {
                (0, bE.x)(XE)
              },
              children: EE("general:tryAgain")
            })]
          }), null !== AE && 0 === KE.length && (0, HE.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, HE.jsx)(ME.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, HE.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: EE("metaInventory:empty")
            }), (0, HE.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: EE("metaInventory:emptyDetail")
            })]
          }), null !== AE && (0, HE.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, HE.jsx)(BE, {
              title: EE("metaInventory:boosts"),
              stacks: gE("xpBoost"),
              busy: JE,
              newIds: xE,
              onAct: fE,
              note: null !== AE.runningBoost && (0, HE.jsx)(RE, {
                boost: AE.runningBoost
              })
            }), (0, HE.jsx)(BE, {
              title: EE("metaInventory:toGift"),
              stacks: gE("giftVoucher"),
              busy: JE,
              newIds: xE,
              onAct: fE
            }), (0, HE.jsx)(BE, {
              title: EE("metaInventory:gold"),
              stacks: gE("gameGold"),
              busy: JE,
              newIds: xE,
              onAct: fE
            })]
          })]
        })]
      })
    }
  },
  9931: (EE, mE, XE) => {
    function uE(EE) {
      switch (EE.kind) {
        case "giftVoucher":
          return `voucher:${EE.pack}`;
        case "xpBoost":
          return `boost:${EE.multiplier}:${EE.minutes}`;
        case "gameGold":
          return `gold:${EE.currency}:${EE.amount}`
      }
    }

    function OE(EE) {
      const mE = new Map;
      for (const OE of EE) {
        var XE;
        const EE = uE(OE);
        mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
      }
      return [...mE.entries()].map((EE => {
        let [mE, XE] = EE;
        return {
          key: mE,
          items: [...XE].sort(((EE, mE) => {
            var XE, uE;
            return (null !== (XE = EE.expiresAt) && void 0 !== XE ? XE : 1 / 0) - (null !== (uE = mE.expiresAt) && void 0 !== uE ? uE : 1 / 0) || EE.createdAt - mE.createdAt
          }))
        }
      }))
    }
    XE.d(mE, {
      d: () => OE
    })
  },
  9916: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(2630),
      lE = XE(1394);

    function UE() {
      const EE = (0, OE.w)();
      (0, uE.useEffect)((() => {
        pE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), lE.f.close({
          gameState: "landingPage"
        })
      }), [EE.key])
    }
  },
  9908: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    var uE = XE(780),
      OE = XE(2050),
      pE = XE(7050),
      lE = XE(9916),
      UE = XE(1441);

    function DE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mE = (0, OE.useNavigatePreserveSearch)(),
        {
          userContext: XE
        } = (0, UE.d)();
      (0, lE.d)();
      const DE = () => {
        const pE = (0, OE.getPreviousLocation)();
        null !== EE ? mE(pE === EE ? -1 : EE) : null === pE || pE.startsWith("/play") ? mE((0, uE.i)({
          name: XE.getPlayerName()
        })) : mE(-1)
      };
      return (0, pE.d)(DE), DE
    }
  },
  9902: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
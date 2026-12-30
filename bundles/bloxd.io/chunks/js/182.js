export const id = 182;
export const ids = [182];
export const modules = {
  10738: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => nD
    });
    var cD = aD(5801),
      mD = aD(4800),
      kD = aD(6001),
      TD = aD(1435);

    function vD(DD) {
      let {
        item: ED
      } = DD;
      if ("giftVoucher" === ED.kind) {
        const DD = (0, cD.e)(ED.pack);
        return null === DD ? null : (0, TD.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: DD,
          alt: "",
          draggable: !1
        })
      }
      const aD = function(DD) {
        switch (DD.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: DD.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: DD.currency, amount: DD.amount
            };
          default:
            return null
        }
      }(ED);
      return null === aD ? null : (0, TD.jsx)(kD.c, {
        reward: aD
      })
    }

    function nD(DD, ED) {
      switch (DD.kind) {
        case "giftVoucher":
          return {
            title: (0, mD.k)(DD.pack), detail: ED("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ED("metaInventory:xpBoostTitle", {
              multiplier: DD.multiplier
            }), detail: ED("metaInventory:xpBoostDetail", {
              minutes: DD.minutes
            })
          };
        case "gameGold":
          return {
            title: ED(`metaInventory:goldTitle_${DD.currency}`, {
              amount: DD.amount
            }), detail: ED(`metaInventory:goldArrives_${DD.currency}`)
          }
      }
    }
  },
  10729: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => xD
    });
    aD(10734);
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(70),
      vD = aD(724),
      nD = aD(7934),
      sD = aD(1522),
      ID = aD(2255),
      uD = aD(1911),
      yD = aD(2025),
      SD = aD(2079),
      CD = aD(2012),
      FD = aD(7986),
      jD = aD(1454),
      VD = aD(7418),
      eD = aD(1574),
      bD = aD(2246),
      WD = aD(1870),
      wD = aD(4800),
      MD = aD(4014),
      AD = aD(1642),
      PD = aD(2361),
      ND = aD(6094),
      GD = aD(6103),
      tD = aD(10738),
      KD = aD(5351),
      HD = aD(1435);

    function QD(DD) {
      let {
        item: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), {
        userContext: mD
      } = (0, jD.d)(), {
        friends: kD
      } = (0, bD.j)(), vD = (0, TD.useMemo)((() => (0, bD.c)(kD).slice(0, 5)), [kD]), [nD, yD] = (0, TD.useState)(""), [SD, FD] = (0, TD.useState)(null), [VD, WD] = (0, TD.useState)(null), QD = (0, TD.useRef)(null), rD = (0, GD.g)(), {
        suggestions: qD,
        loaded: BD
      } = (0, GD.h)({
        selfName: mD.getPlayerName(),
        max: rD ? void 0 : 0
      }), [JD, RD] = (0, TD.useState)(null), {
        showPicker: XD,
        showChooseFriendLink: oD,
        typeNameInstead: LD,
        chooseFriendInstead: xD
      } = (0, GD.c)({
        pickerOn: rD,
        suggestions: qD,
        loaded: BD,
        typedName: !1,
        friendChosen: !1,
        inputRef: QD
      }), iD = async DD => {
        const kD = DD.trim();
        if ("" === kD || null !== SD) return;
        FD(kD), WD(null);
        const TD = await (0, KD.g)(mD, ED.id, kD);
        if (FD(null), "gifted" === TD) return ID.h.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kD
          }
        }), void aD();
        WD(cD(`metaInventory:giftError_${TD}`))
      };
      return (0, HD.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, HD.jsx)(AD.e, {
          children: cD("metaInventory:giftTitle", {
            name: (0, wD.k)(ED.pack)
          })
        }), (0, HD.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, HD.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, HD.jsx)(tD.b, {
              item: ED
            })
          }), (0, HD.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: cD("metaInventory:giftFree")
          })]
        }), XD && (0, HD.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, HD.jsx)(ND.i, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: qD,
            loaded: BD,
            chosenName: JD,
            onChoose: DD => {
              RD(DD.name), WD(null)
            },
            onTypeNameInstead: () => {
              yD(""), WD(null), LD()
            },
            disabled: null !== SD
          }), (0, HD.jsx)(CD.h, {
            disabled: null !== SD || null === JD,
            loading: null !== SD && SD === JD,
            onClick: () => {
              null !== JD && iD(JD)
            },
            children: cD("metaInventory:gift")
          })]
        }), !rD && vD.length > 0 && (0, HD.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: vD.map((DD => DD.isError ? null : (0, HD.jsx)(MD.g, {
            playerSocialPreview: DD,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, HD.jsx)(CD.h, {
              disabled: null !== SD,
              loading: SD === DD.name,
              onClick: () => {
                iD(DD.name)
              },
              children: cD("metaInventory:gift")
            })
          }, DD.name)))
        }), !XD && (0, HD.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, HD.jsx)(PD.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: QD,
            placeholderText: cD("metaInventory:giftSearch"),
            maxLength: eD.j,
            ariaLabel: cD("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: DD => {
              yD(DD)
            },
            onEnter: () => {
              iD(nD)
            }
          }), (0, HD.jsx)(CD.h, {
            disabled: null !== SD || "" === nD.trim(),
            loading: null !== SD && SD === nD.trim(),
            onClick: () => {
              iD(nD)
            },
            children: cD("metaInventory:gift")
          })]
        }), oD && (0, HD.jsx)(ND.e, {
          disabled: null !== SD,
          onClick: () => {
            yD(""), WD(null), xD()
          }
        }), null !== VD && (0, HD.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, HD.jsx)(uD.e, {
            name: "triangle-exclamation"
          }), " ", VD]
        })]
      })
    }
    var rD = aD(5980);

    function qD(DD, ED, aD) {
      if (null === DD.expiresAt) return ED("metaInventory:noExpiry");
      if (DD.expiresAt <= aD) return ED("metaInventory:expired");
      const cD = (0, rD.d)(Math.ceil((DD.expiresAt - aD) / 6e4));
      return "blockPass" === DD.source ? ED("metaInventory:expiresWithSeason", {
        time: cD
      }) : ED("metaInventory:expiresIn", {
        time: cD
      })
    }
    var BD = aD(10746);

    function JD(DD) {
      let {
        item: ED,
        busy: aD,
        onAct: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), kD = () => {
        cD(ED)
      };
      switch (ED.kind) {
        case "xpBoost":
          return (0, HD.jsx)(CD.m, {
            className: "MetaInventoryItemAction",
            disabled: aD,
            onClick: kD,
            children: mD("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, HD.jsx)(CD.h, {
            className: "MetaInventoryItemAction",
            disabled: aD,
            onClick: kD,
            children: mD("giftVoucher" === ED.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const RD = new Set;

    function XD(DD) {
      let {
        stack: ED,
        busy: aD,
        newIds: cD,
        onAct: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), [vD, nD] = (0, TD.useState)(!1), [ID] = ED.items, uD = ED.items.some((DD => cD.has(DD.id))), {
        title: yD,
        detail: SD
      } = (0, tD.f)(ID, kD), FD = () => {
        nD((DD => !DD))
      };
      return (0, HD.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: FD,
        children: [uD && (0, HD.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: kD("metaInventory:new")
        }), (0, HD.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, HD.jsx)(tD.b, {
            item: ID
          }), ED.items.length > 1 && (0, HD.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", ED.items.length]
          })]
        }), (0, HD.jsxs)("div", {
          ...(0, CD.cb)(),
          "data-pad-focusable": !0,
          "aria-expanded": vD,
          className: "MetaInventoryItemText",
          onClick: DD => {
            DD.stopPropagation(), FD()
          },
          children: [(0, HD.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: yD
          }), (0, HD.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: SD
          }), vD && (0, HD.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: qD(ID, kD, Date.now())
          })]
        }), (0, HD.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: DD => {
            DD.stopPropagation()
          },
          children: (0, HD.jsx)(JD, {
            item: ID,
            busy: aD,
            onAct: mD
          })
        })]
      })
    }

    function oD(DD) {
      let {
        boost: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)();
      return (0, HD.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: aD("metaInventory:running", {
          multiplier: ED.multiplier,
          minutes: Math.max(1, Math.ceil(ED.endsInMs / 6e4))
        })
      })
    }

    function LD(DD) {
      let {
        title: ED,
        stacks: aD,
        busy: cD,
        newIds: mD,
        onAct: kD,
        note: TD
      } = DD;
      return 0 === aD.length ? null : (0, HD.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, HD.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [ED, TD]
        }), (0, HD.jsx)("div", {
          className: "MetaInventoryGrid",
          children: aD.map((DD => (0, HD.jsx)(XD, {
            stack: DD,
            busy: cD,
            newIds: mD,
            onAct: kD
          }, DD.key)))
        })]
      })
    }

    function xD() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, SD.useNavigatePreserveSearch)(), {
        userContext: aD,
        isUserContextUpdating: cD
      } = (0, jD.d)(), eD = (0, KD.E)(aD), bD = (0, KD.k)(), [wD, MD] = (0, TD.useState)(!1), AD = (0, FD.d)(), PD = (0, KD.z)();
      (0, TD.useEffect)((() => {
        PD && ED((0, vD.g)({
          name: aD.getPlayerName()
        }), {
          replace: !0
        })
      }), [PD, ED, aD]);
      const [ND, GD] = (0, TD.useState)(null);
      (0, TD.useEffect)((() => {
        GD(null)
      }), [aD]), (0, TD.useEffect)((() => {
        if (null === eD || null !== ND) return;
        const DD = eD.items.filter((DD => DD.isNew));
        GD(DD.length < eD.items.length ? new Set(DD.map((DD => DD.id))) : RD), (0, KD.j)(aD, !0)
      }), [eD, ND, aD]);
      const tD = async DD => {
        if ("giftVoucher" !== DD.kind) {
          if (MD(!0), "xpBoost" === DD.kind) {
            const ED = await (0, KD.v)(aD, DD.id);
            ID.h.showMessage("used" === ED ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(DD.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${ED}`
            })
          } else {
            const ED = await (0, KD.d)(aD, DD.id);
            ID.h.showMessage("claimed" === ED ? {
              translationKey: `metaInventory:goldClaimed_${DD.currency}`,
              params: {
                amount: String(DD.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${ED}`
            })
          }
          MD(!1)
        } else ! function(DD) {
          WD.NotificationProvider.showCustomPopup({
            body: ED => (0, HD.jsx)(QD, {
              item: DD,
              close: ED
            })
          })
        }(DD)
      }, rD = DD => {
        tD(DD)
      }, qD = null === eD ? [] : (0, BD.e)(eD.items), JD = function() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return qD.filter((DD => ED.includes(DD.items[0].kind)))
      }, XD = null === eD && (!bD || cD), xD = null !== ND && void 0 !== ND ? ND : RD;
      return (0, HD.jsxs)("div", {
        className: mD()("MetaInventoryPage", (0, kD.p)()),
        children: [(0, HD.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, HD.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${nD})`
            }
          })
        }), (0, HD.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, HD.jsx)(CD.d, {
            padBack: !0,
            onClick: AD,
            children: DD("general:back")
          })
        }), (0, HD.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, HD.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, HD.jsx)(VD.b, {}), DD("metaInventory:title")]
          }), XD && (0, HD.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, HD.jsx)(yD.c, {})
          }), null === eD && !XD && (0, HD.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, HD.jsx)(uD.e, {
              name: "face-dizzy"
            }), (0, HD.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: DD("metaInventory:loadFailed")
            }), (0, HD.jsx)(CD.h, {
              onClick: () => {
                (0, KD.r)(aD)
              },
              children: DD("general:tryAgain")
            })]
          }), null !== eD && 0 === qD.length && (0, HD.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, HD.jsx)(VD.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, HD.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: DD("metaInventory:empty")
            }), (0, HD.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: DD("metaInventory:emptyDetail")
            })]
          }), null !== eD && (0, HD.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, HD.jsx)(LD, {
              title: DD("metaInventory:boosts"),
              stacks: JD("xpBoost"),
              busy: wD,
              newIds: xD,
              onAct: rD,
              note: null !== eD.runningBoost && (0, HD.jsx)(oD, {
                boost: eD.runningBoost
              })
            }), (0, HD.jsx)(LD, {
              title: DD("metaInventory:toGift"),
              stacks: JD("giftVoucher"),
              busy: wD,
              newIds: xD,
              onAct: rD
            }), (0, HD.jsx)(LD, {
              title: DD("metaInventory:gold"),
              stacks: JD("gameGold"),
              busy: wD,
              newIds: xD,
              onAct: rD
            })]
          })]
        })]
      })
    }
  },
  10746: (DD, ED, aD) => {
    function cD(DD) {
      switch (DD.kind) {
        case "giftVoucher":
          return `voucher:${DD.pack}`;
        case "xpBoost":
          return `boost:${DD.multiplier}:${DD.minutes}`;
        case "gameGold":
          return `gold:${DD.currency}:${DD.amount}`
      }
    }

    function mD(DD) {
      const ED = new Map;
      for (const mD of DD) {
        var aD;
        const DD = cD(mD);
        ED.set(DD, [...null !== (aD = ED.get(DD)) && void 0 !== aD ? aD : [], mD])
      }
      return [...ED.entries()].map((DD => {
        let [ED, aD] = DD;
        return {
          key: ED,
          items: [...aD].sort(((DD, ED) => {
            var aD, cD;
            return (null !== (aD = DD.expiresAt) && void 0 !== aD ? aD : 1 / 0) - (null !== (cD = ED.expiresAt) && void 0 !== cD ? cD : 1 / 0) || DD.createdAt - ED.createdAt
          }))
        }
      }))
    }
    aD.d(ED, {
      e: () => mD
    })
  },
  10734: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
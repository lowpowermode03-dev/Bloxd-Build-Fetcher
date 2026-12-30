export const id = 181;
export const ids = [181];
export const modules = {
  10713: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Pm
    });
    var dm = Um(5682),
      xm = Um(4815),
      Am = Um(5878),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        item: Hm
      } = mm;
      if ("giftVoucher" === Hm.kind) {
        const mm = (0, dm.c)(Hm.pack);
        return null === mm ? null : (0, Dm.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: mm,
          alt: "",
          draggable: !1
        })
      }
      const Um = function(mm) {
        switch (mm.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: mm.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: mm.currency, amount: mm.amount
            };
          default:
            return null
        }
      }(Hm);
      return null === Um ? null : (0, Dm.jsx)(Am.c, {
        reward: Um
      })
    }

    function Pm(mm, Hm) {
      switch (mm.kind) {
        case "giftVoucher":
          return {
            title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Hm("metaInventory:xpBoostTitle", {
              multiplier: mm.multiplier
            }), detail: Hm("metaInventory:xpBoostDetail", {
              minutes: mm.minutes
            })
          };
        case "gameGold":
          return {
            title: Hm(`metaInventory:goldTitle_${mm.currency}`, {
              amount: mm.amount
            }), detail: Hm(`metaInventory:goldArrives_${mm.currency}`)
          }
      }
    }
  },
  10696: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => rm
    });
    Um(10705);
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(50),
      Bm = Um(785),
      Pm = Um(7903),
      Lm = Um(1471),
      Fm = Um(2202),
      hm = Um(1844),
      bm = Um(1957),
      am = Um(1997),
      km = Um(1946),
      Rm = Um(7958),
      lm = Um(1376),
      Im = Um(7291),
      Nm = Um(1533),
      sm = Um(2191),
      pm = Um(1814),
      Mm = Um(4815),
      Km = Um(3979),
      Qm = Um(1585),
      qm = Um(2317),
      cm = Um(5973),
      Xm = Um(5982),
      tm = Um(10713),
      jm = Um(5265),
      Zm = Um(1361);

    function Cm(mm) {
      let {
        item: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), {
        userContext: xm
      } = (0, lm.e)(), {
        friends: Am
      } = (0, sm.l)(), Bm = (0, Dm.useMemo)((() => (0, sm.f)(Am).slice(0, 5)), [Am]), [Pm, bm] = (0, Dm.useState)(""), [am, Rm] = (0, Dm.useState)(null), [Im, pm] = (0, Dm.useState)(null), Cm = (0, Dm.useRef)(null), nm = (0, Xm.i)(), {
        suggestions: om,
        loaded: zm
      } = (0, Xm.j)({
        selfName: xm.getPlayerName(),
        max: nm ? void 0 : 0
      }), [Jm, um] = (0, Dm.useState)(null), {
        showPicker: Tm,
        showChooseFriendLink: em,
        typeNameInstead: Sm,
        chooseFriendInstead: rm
      } = (0, Xm.g)({
        pickerOn: nm,
        suggestions: om,
        loaded: zm,
        typedName: !1,
        friendChosen: !1,
        inputRef: Cm
      }), gm = async mm => {
        const Am = mm.trim();
        if ("" === Am || null !== am) return;
        Rm(Am), pm(null);
        const Dm = await (0, jm.d)(xm, Hm.id, Am);
        if (Rm(null), "gifted" === Dm) return Fm.h.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Am
          }
        }), void Um();
        pm(dm(`metaInventory:giftError_${Dm}`))
      };
      return (0, Zm.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, Zm.jsx)(Qm.b, {
          children: dm("metaInventory:giftTitle", {
            name: (0, Mm.i)(Hm.pack)
          })
        }), (0, Zm.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, Zm.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, Zm.jsx)(tm.d, {
              item: Hm
            })
          }), (0, Zm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: dm("metaInventory:giftFree")
          })]
        }), Tm && (0, Zm.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, Zm.jsx)(cm.g, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: om,
            loaded: zm,
            chosenName: Jm,
            onChoose: mm => {
              um(mm.name), pm(null)
            },
            onTypeNameInstead: () => {
              bm(""), pm(null), Sm()
            },
            disabled: null !== am
          }), (0, Zm.jsx)(km.d, {
            disabled: null !== am || null === Jm,
            loading: null !== am && am === Jm,
            onClick: () => {
              null !== Jm && gm(Jm)
            },
            children: dm("metaInventory:gift")
          })]
        }), !nm && Bm.length > 0 && (0, Zm.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: Bm.map((mm => mm.isError ? null : (0, Zm.jsx)(Km.f, {
            playerSocialPreview: mm,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, Zm.jsx)(km.d, {
              disabled: null !== am,
              loading: am === mm.name,
              onClick: () => {
                gm(mm.name)
              },
              children: dm("metaInventory:gift")
            })
          }, mm.name)))
        }), !Tm && (0, Zm.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, Zm.jsx)(qm.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: Cm,
            placeholderText: dm("metaInventory:giftSearch"),
            maxLength: Nm.h,
            ariaLabel: dm("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: mm => {
              bm(mm)
            },
            onEnter: () => {
              gm(Pm)
            }
          }), (0, Zm.jsx)(km.d, {
            disabled: null !== am || "" === Pm.trim(),
            loading: null !== am && am === Pm.trim(),
            onClick: () => {
              gm(Pm)
            },
            children: dm("metaInventory:gift")
          })]
        }), em && (0, Zm.jsx)(cm.e, {
          disabled: null !== am,
          onClick: () => {
            bm(""), pm(null), rm()
          }
        }), null !== Im && (0, Zm.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, Zm.jsx)(hm.d, {
            name: "triangle-exclamation"
          }), " ", Im]
        })]
      })
    }
    var nm = Um(5853);

    function om(mm, Hm, Um) {
      if (null === mm.expiresAt) return Hm("metaInventory:noExpiry");
      if (mm.expiresAt <= Um) return Hm("metaInventory:expired");
      const dm = (0, nm.c)(Math.ceil((mm.expiresAt - Um) / 6e4));
      return "blockPass" === mm.source ? Hm("metaInventory:expiresWithSeason", {
        time: dm
      }) : Hm("metaInventory:expiresIn", {
        time: dm
      })
    }
    var zm = Um(10716);

    function Jm(mm) {
      let {
        item: Hm,
        busy: Um,
        onAct: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), Am = () => {
        dm(Hm)
      };
      switch (Hm.kind) {
        case "xpBoost":
          return (0, Zm.jsx)(km.h, {
            className: "MetaInventoryItemAction",
            disabled: Um,
            onClick: Am,
            children: xm("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, Zm.jsx)(km.d, {
            className: "MetaInventoryItemAction",
            disabled: Um,
            onClick: Am,
            children: xm("giftVoucher" === Hm.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const um = new Set;

    function Tm(mm) {
      let {
        stack: Hm,
        busy: Um,
        newIds: dm,
        onAct: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), [Bm, Pm] = (0, Dm.useState)(!1), [Fm] = Hm.items, hm = Hm.items.some((mm => dm.has(mm.id))), {
        title: bm,
        detail: am
      } = (0, tm.f)(Fm, Am), Rm = () => {
        Pm((mm => !mm))
      };
      return (0, Zm.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: Rm,
        children: [hm && (0, Zm.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Am("metaInventory:new")
        }), (0, Zm.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, Zm.jsx)(tm.d, {
            item: Fm
          }), Hm.items.length > 1 && (0, Zm.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", Hm.items.length]
          })]
        }), (0, Zm.jsxs)("div", {
          ...(0, km.gb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Bm,
          className: "MetaInventoryItemText",
          onClick: mm => {
            mm.stopPropagation(), Rm()
          },
          children: [(0, Zm.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: bm
          }), (0, Zm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: am
          }), Bm && (0, Zm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: om(Fm, Am, Date.now())
          })]
        }), (0, Zm.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: mm => {
            mm.stopPropagation()
          },
          children: (0, Zm.jsx)(Jm, {
            item: Fm,
            busy: Um,
            onAct: xm
          })
        })]
      })
    }

    function em(mm) {
      let {
        boost: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)();
      return (0, Zm.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Um("metaInventory:running", {
          multiplier: Hm.multiplier,
          minutes: Math.max(1, Math.ceil(Hm.endsInMs / 6e4))
        })
      })
    }

    function Sm(mm) {
      let {
        title: Hm,
        stacks: Um,
        busy: dm,
        newIds: xm,
        onAct: Am,
        note: Dm
      } = mm;
      return 0 === Um.length ? null : (0, Zm.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, Zm.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [Hm, Dm]
        }), (0, Zm.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Um.map((mm => (0, Zm.jsx)(Tm, {
            stack: mm,
            busy: dm,
            newIds: xm,
            onAct: Am
          }, mm.key)))
        })]
      })
    }

    function rm() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, am.useNavigatePreserveSearch)(), {
        userContext: Um,
        isUserContextUpdating: dm
      } = (0, lm.e)(), Nm = (0, jm.B)(Um), sm = (0, jm.l)(), [Mm, Km] = (0, Dm.useState)(!1), Qm = (0, Rm.h)(), qm = (0, jm.t)();
      (0, Dm.useEffect)((() => {
        qm && Hm((0, Bm.h)({
          name: Um.getPlayerName()
        }), {
          replace: !0
        })
      }), [qm, Hm, Um]);
      const [cm, Xm] = (0, Dm.useState)(null);
      (0, Dm.useEffect)((() => {
        Xm(null)
      }), [Um]), (0, Dm.useEffect)((() => {
        if (null === Nm || null !== cm) return;
        const mm = Nm.items.filter((mm => mm.isNew));
        Xm(mm.length < Nm.items.length ? new Set(mm.map((mm => mm.id))) : um), (0, jm.j)(Um, !0)
      }), [Nm, cm, Um]);
      const tm = async mm => {
        if ("giftVoucher" !== mm.kind) {
          if (Km(!0), "xpBoost" === mm.kind) {
            const Hm = await (0, jm.s)(Um, mm.id);
            Fm.h.showMessage("used" === Hm ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(mm.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${Hm}`
            })
          } else {
            const Hm = await (0, jm.b)(Um, mm.id);
            Fm.h.showMessage("claimed" === Hm ? {
              translationKey: `metaInventory:goldClaimed_${mm.currency}`,
              params: {
                amount: String(mm.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${Hm}`
            })
          }
          Km(!1)
        } else ! function(mm) {
          pm.NotificationProvider.showCustomPopup({
            body: Hm => (0, Zm.jsx)(Cm, {
              item: mm,
              close: Hm
            })
          })
        }(mm)
      }, nm = mm => {
        tm(mm)
      }, om = null === Nm ? [] : (0, zm.e)(Nm.items), Jm = function() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return om.filter((mm => Hm.includes(mm.items[0].kind)))
      }, Tm = null === Nm && (!sm || dm), rm = null !== cm && void 0 !== cm ? cm : um;
      return (0, Zm.jsxs)("div", {
        className: xm()("MetaInventoryPage", (0, Am.k)()),
        children: [(0, Zm.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, Zm.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Pm})`
            }
          })
        }), (0, Zm.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, Zm.jsx)(km.b, {
            onClick: Qm,
            children: mm("general:back")
          })
        }), (0, Zm.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, Zm.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, Zm.jsx)(Im.d, {}), mm("metaInventory:title")]
          }), Tm && (0, Zm.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, Zm.jsx)(bm.e, {})
          }), null === Nm && !Tm && (0, Zm.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Zm.jsx)(hm.d, {
              name: "face-dizzy"
            }), (0, Zm.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: mm("metaInventory:loadFailed")
            }), (0, Zm.jsx)(km.d, {
              onClick: () => {
                (0, jm.p)(Um)
              },
              children: mm("general:tryAgain")
            })]
          }), null !== Nm && 0 === om.length && (0, Zm.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Zm.jsx)(Im.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, Zm.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: mm("metaInventory:empty")
            }), (0, Zm.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: mm("metaInventory:emptyDetail")
            })]
          }), null !== Nm && (0, Zm.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, Zm.jsx)(Sm, {
              title: mm("metaInventory:boosts"),
              stacks: Jm("xpBoost"),
              busy: Mm,
              newIds: rm,
              onAct: nm,
              note: null !== Nm.runningBoost && (0, Zm.jsx)(em, {
                boost: Nm.runningBoost
              })
            }), (0, Zm.jsx)(Sm, {
              title: mm("metaInventory:toGift"),
              stacks: Jm("giftVoucher"),
              busy: Mm,
              newIds: rm,
              onAct: nm
            }), (0, Zm.jsx)(Sm, {
              title: mm("metaInventory:gold"),
              stacks: Jm("gameGold"),
              busy: Mm,
              newIds: rm,
              onAct: nm
            })]
          })]
        })]
      })
    }
  },
  10716: (mm, Hm, Um) => {
    function dm(mm) {
      switch (mm.kind) {
        case "giftVoucher":
          return `voucher:${mm.pack}`;
        case "xpBoost":
          return `boost:${mm.multiplier}:${mm.minutes}`;
        case "gameGold":
          return `gold:${mm.currency}:${mm.amount}`
      }
    }

    function xm(mm) {
      const Hm = new Map;
      for (const xm of mm) {
        var Um;
        const mm = dm(xm);
        Hm.set(mm, [...null !== (Um = Hm.get(mm)) && void 0 !== Um ? Um : [], xm])
      }
      return [...Hm.entries()].map((mm => {
        let [Hm, Um] = mm;
        return {
          key: Hm,
          items: [...Um].sort(((mm, Hm) => {
            var Um, dm;
            return (null !== (Um = mm.expiresAt) && void 0 !== Um ? Um : 1 / 0) - (null !== (dm = Hm.expiresAt) && void 0 !== dm ? dm : 1 / 0) || mm.createdAt - Hm.createdAt
          }))
        }
      }))
    }
    Um.d(Hm, {
      e: () => xm
    })
  },
  10705: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
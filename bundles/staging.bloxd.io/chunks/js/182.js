export const id = 182;
export const ids = [182];
export const modules = {
  10691: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      e: () => Ym
    });
    var am = Qm(5862),
      Xm = Qm(4893),
      Om = Qm(6041),
      nm = Qm(1375);

    function gm(mm) {
      let {
        item: xm
      } = mm;
      if ("giftVoucher" === xm.kind) {
        const mm = (0, am.b)(xm.pack);
        return null === mm ? null : (0, nm.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: mm,
          alt: "",
          draggable: !1
        })
      }
      const Qm = function(mm) {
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
      }(xm);
      return null === Qm ? null : (0, nm.jsx)(Om.d, {
        reward: Qm
      })
    }

    function Ym(mm, xm) {
      switch (mm.kind) {
        case "giftVoucher":
          return {
            title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: xm("metaInventory:xpBoostTitle", {
              multiplier: mm.multiplier
            }), detail: xm("metaInventory:xpBoostDetail", {
              minutes: mm.minutes
            })
          };
        case "gameGold":
          return {
            title: xm(`metaInventory:goldTitle_${mm.currency}`, {
              amount: mm.amount
            }), detail: xm(`metaInventory:goldArrives_${mm.currency}`)
          }
      }
    }
  },
  10675: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => pm
    });
    Qm(10682);
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(54),
      gm = Qm(727),
      Ym = Qm(7912),
      cm = Qm(1469),
      Km = Qm(2196),
      ym = Qm(1835),
      em = Qm(1949),
      Fm = Qm(2007),
      bm = Qm(1934),
      Vm = Qm(7978),
      Dm = Qm(1394),
      um = Qm(7333),
      Pm = Qm(1518),
      tm = Qm(2177),
      Jm = Qm(1805),
      Am = Qm(4893),
      Zm = Qm(3999),
      km = Qm(1577),
      om = Qm(2307),
      Sm = Qm(6122),
      Tm = Qm(6124),
      rm = Qm(10691),
      dm = Qm(5425),
      sm = Qm(1375);

    function Gm(mm) {
      let {
        item: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), {
        userContext: Xm
      } = (0, Dm.d)(), {
        friends: Om
      } = (0, tm.i)(), gm = (0, nm.useMemo)((() => (0, tm.e)(Om).slice(0, 5)), [Om]), [Ym, em] = (0, nm.useState)(""), [Fm, Vm] = (0, nm.useState)(null), [um, Jm] = (0, nm.useState)(null), Gm = (0, nm.useRef)(null), fm = (0, Tm.j)(), {
        suggestions: hm,
        loaded: Um
      } = (0, Tm.l)({
        selfName: Xm.getPlayerName(),
        max: fm ? void 0 : 0
      }), [Nm, wm] = (0, nm.useState)(null), {
        showPicker: Im,
        showChooseFriendLink: Em,
        typeNameInstead: Bm,
        chooseFriendInstead: pm
      } = (0, Tm.f)({
        pickerOn: fm,
        suggestions: hm,
        loaded: Um,
        typedName: !1,
        friendChosen: !1,
        inputRef: Gm
      }), lm = async mm => {
        const Om = mm.trim();
        if ("" === Om || null !== Fm) return;
        Vm(Om), Jm(null);
        const nm = await (0, dm.d)(Xm, xm.id, Om);
        if (Vm(null), "gifted" === nm) return Km.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Om
          }
        }), void Qm();
        Jm(am(`metaInventory:giftError_${nm}`))
      };
      return (0, sm.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, sm.jsx)(km.c, {
          children: am("metaInventory:giftTitle", {
            name: (0, Am.k)(xm.pack)
          })
        }), (0, sm.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, sm.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, sm.jsx)(rm.d, {
              item: xm
            })
          }), (0, sm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: am("metaInventory:giftFree")
          })]
        }), Im && (0, sm.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, sm.jsx)(Sm.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: hm,
            loaded: Um,
            chosenName: Nm,
            onChoose: mm => {
              wm(mm.name), Jm(null)
            },
            onTypeNameInstead: () => {
              em(""), Jm(null), Bm()
            },
            disabled: null !== Fm
          }), (0, sm.jsx)(bm.f, {
            disabled: null !== Fm || null === Nm,
            loading: null !== Fm && Fm === Nm,
            onClick: () => {
              null !== Nm && lm(Nm)
            },
            children: am("metaInventory:gift")
          })]
        }), !fm && gm.length > 0 && (0, sm.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: gm.map((mm => mm.isError ? null : (0, sm.jsx)(Zm.f, {
            playerSocialPreview: mm,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, sm.jsx)(bm.f, {
              disabled: null !== Fm,
              loading: Fm === mm.name,
              onClick: () => {
                lm(mm.name)
              },
              children: am("metaInventory:gift")
            })
          }, mm.name)))
        }), !Im && (0, sm.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, sm.jsx)(om.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: Gm,
            placeholderText: am("metaInventory:giftSearch"),
            maxLength: Pm.g,
            ariaLabel: am("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: mm => {
              em(mm)
            },
            onEnter: () => {
              lm(Ym)
            }
          }), (0, sm.jsx)(bm.f, {
            disabled: null !== Fm || "" === Ym.trim(),
            loading: null !== Fm && Fm === Ym.trim(),
            onClick: () => {
              lm(Ym)
            },
            children: am("metaInventory:gift")
          })]
        }), Em && (0, sm.jsx)(Sm.d, {
          disabled: null !== Fm,
          onClick: () => {
            em(""), Jm(null), pm()
          }
        }), null !== um && (0, sm.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, sm.jsx)(ym.d, {
            name: "triangle-exclamation"
          }), " ", um]
        })]
      })
    }
    var fm = Qm(6017);

    function hm(mm, xm, Qm) {
      if (null === mm.expiresAt) return xm("metaInventory:noExpiry");
      if (mm.expiresAt <= Qm) return xm("metaInventory:expired");
      const am = (0, fm.c)(Math.ceil((mm.expiresAt - Qm) / 6e4));
      return "blockPass" === mm.source ? xm("metaInventory:expiresWithSeason", {
        time: am
      }) : xm("metaInventory:expiresIn", {
        time: am
      })
    }
    var Um = Qm(10693);

    function Nm(mm) {
      let {
        item: xm,
        busy: Qm,
        onAct: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), Om = () => {
        am(xm)
      };
      switch (xm.kind) {
        case "xpBoost":
          return (0, sm.jsx)(bm.l, {
            className: "MetaInventoryItemAction",
            disabled: Qm,
            onClick: Om,
            children: Xm("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, sm.jsx)(bm.f, {
            className: "MetaInventoryItemAction",
            disabled: Qm,
            onClick: Om,
            children: Xm("giftVoucher" === xm.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const wm = new Set;

    function Im(mm) {
      let {
        stack: xm,
        busy: Qm,
        newIds: am,
        onAct: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), [gm, Ym] = (0, nm.useState)(!1), [Km] = xm.items, ym = xm.items.some((mm => am.has(mm.id))), {
        title: em,
        detail: Fm
      } = (0, rm.e)(Km, Om), Vm = () => {
        Ym((mm => !mm))
      };
      return (0, sm.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: Vm,
        children: [ym && (0, sm.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Om("metaInventory:new")
        }), (0, sm.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, sm.jsx)(rm.d, {
            item: Km
          }), xm.items.length > 1 && (0, sm.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", xm.items.length]
          })]
        }), (0, sm.jsxs)("div", {
          ...(0, bm.ib)(),
          "data-pad-focusable": !0,
          "aria-expanded": gm,
          className: "MetaInventoryItemText",
          onClick: mm => {
            mm.stopPropagation(), Vm()
          },
          children: [(0, sm.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: em
          }), (0, sm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Fm
          }), gm && (0, sm.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: hm(Km, Om, Date.now())
          })]
        }), (0, sm.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: mm => {
            mm.stopPropagation()
          },
          children: (0, sm.jsx)(Nm, {
            item: Km,
            busy: Qm,
            onAct: Xm
          })
        })]
      })
    }

    function Em(mm) {
      let {
        boost: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)();
      return (0, sm.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Qm("metaInventory:running", {
          multiplier: xm.multiplier,
          minutes: Math.max(1, Math.ceil(xm.endsInMs / 6e4))
        })
      })
    }

    function Bm(mm) {
      let {
        title: xm,
        stacks: Qm,
        busy: am,
        newIds: Xm,
        onAct: Om,
        note: nm
      } = mm;
      return 0 === Qm.length ? null : (0, sm.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, sm.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [xm, nm]
        }), (0, sm.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Qm.map((mm => (0, sm.jsx)(Im, {
            stack: mm,
            busy: am,
            newIds: Xm,
            onAct: Om
          }, mm.key)))
        })]
      })
    }

    function pm() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Fm.useNavigatePreserveSearch)(), {
        userContext: Qm,
        isUserContextUpdating: am
      } = (0, Dm.d)(), Pm = (0, dm.x)(Qm), tm = (0, dm.k)(), [Am, Zm] = (0, nm.useState)(!1), km = (0, Vm.h)(), om = (0, dm.u)();
      (0, nm.useEffect)((() => {
        om && xm((0, gm.h)({
          name: Qm.getPlayerName()
        }), {
          replace: !0
        })
      }), [om, xm, Qm]);
      const [Sm, Tm] = (0, nm.useState)(null);
      (0, nm.useEffect)((() => {
        Tm(null)
      }), [Qm]), (0, nm.useEffect)((() => {
        if (null === Pm || null !== Sm) return;
        const mm = Pm.items.filter((mm => mm.isNew));
        Tm(mm.length < Pm.items.length ? new Set(mm.map((mm => mm.id))) : wm), (0, dm.j)(Qm, !0)
      }), [Pm, Sm, Qm]);
      const rm = async mm => {
        if ("giftVoucher" !== mm.kind) {
          if (Zm(!0), "xpBoost" === mm.kind) {
            const xm = await (0, dm.t)(Qm, mm.id);
            Km.i.showMessage("used" === xm ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(mm.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${xm}`
            })
          } else {
            const xm = await (0, dm.b)(Qm, mm.id);
            Km.i.showMessage("claimed" === xm ? {
              translationKey: `metaInventory:goldClaimed_${mm.currency}`,
              params: {
                amount: String(mm.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${xm}`
            })
          }
          Zm(!1)
        } else ! function(mm) {
          Jm.NotificationProvider.showCustomPopup({
            body: xm => (0, sm.jsx)(Gm, {
              item: mm,
              close: xm
            })
          })
        }(mm)
      }, fm = mm => {
        rm(mm)
      }, hm = null === Pm ? [] : (0, Um.e)(Pm.items), Nm = function() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return hm.filter((mm => xm.includes(mm.items[0].kind)))
      }, Im = null === Pm && (!tm || am), pm = null !== Sm && void 0 !== Sm ? Sm : wm;
      return (0, sm.jsxs)("div", {
        className: Xm()("MetaInventoryPage", (0, Om.o)()),
        children: [(0, sm.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, sm.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Ym})`
            }
          })
        }), (0, sm.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, sm.jsx)(bm.e, {
            padBack: !0,
            onClick: km,
            children: mm("general:back")
          })
        }), (0, sm.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, sm.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, sm.jsx)(um.d, {}), mm("metaInventory:title")]
          }), Im && (0, sm.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, sm.jsx)(em.c, {})
          }), null === Pm && !Im && (0, sm.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, sm.jsx)(ym.d, {
              name: "face-dizzy"
            }), (0, sm.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: mm("metaInventory:loadFailed")
            }), (0, sm.jsx)(bm.f, {
              onClick: () => {
                (0, dm.p)(Qm)
              },
              children: mm("general:tryAgain")
            })]
          }), null !== Pm && 0 === hm.length && (0, sm.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, sm.jsx)(um.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, sm.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: mm("metaInventory:empty")
            }), (0, sm.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: mm("metaInventory:emptyDetail")
            })]
          }), null !== Pm && (0, sm.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, sm.jsx)(Bm, {
              title: mm("metaInventory:boosts"),
              stacks: Nm("xpBoost"),
              busy: Am,
              newIds: pm,
              onAct: fm,
              note: null !== Pm.runningBoost && (0, sm.jsx)(Em, {
                boost: Pm.runningBoost
              })
            }), (0, sm.jsx)(Bm, {
              title: mm("metaInventory:toGift"),
              stacks: Nm("giftVoucher"),
              busy: Am,
              newIds: pm,
              onAct: fm
            }), (0, sm.jsx)(Bm, {
              title: mm("metaInventory:gold"),
              stacks: Nm("gameGold"),
              busy: Am,
              newIds: pm,
              onAct: fm
            })]
          })]
        })]
      })
    }
  },
  10693: (mm, xm, Qm) => {
    function am(mm) {
      switch (mm.kind) {
        case "giftVoucher":
          return `voucher:${mm.pack}`;
        case "xpBoost":
          return `boost:${mm.multiplier}:${mm.minutes}`;
        case "gameGold":
          return `gold:${mm.currency}:${mm.amount}`
      }
    }

    function Xm(mm) {
      const xm = new Map;
      for (const Xm of mm) {
        var Qm;
        const mm = am(Xm);
        xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
      }
      return [...xm.entries()].map((mm => {
        let [xm, Qm] = mm;
        return {
          key: xm,
          items: [...Qm].sort(((mm, xm) => {
            var Qm, am;
            return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
          }))
        }
      }))
    }
    Qm.d(xm, {
      e: () => Xm
    })
  },
  10682: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
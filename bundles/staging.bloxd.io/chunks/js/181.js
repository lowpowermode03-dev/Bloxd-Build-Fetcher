export const id = 181;
export const ids = [181];
export const modules = {
  10623: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => Ww
    });
    var sw = xw(5703),
      Kw = xw(4855),
      ow = xw(5894),
      vw = xw(1446);

    function Ow(ww) {
      let {
        item: dw
      } = ww;
      if ("giftVoucher" === dw.kind) {
        const ww = (0, sw.e)(dw.pack);
        return null === ww ? null : (0, vw.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ww,
          alt: "",
          draggable: !1
        })
      }
      const xw = function(ww) {
        switch (ww.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ww.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ww.currency, amount: ww.amount
            };
          default:
            return null
        }
      }(dw);
      return null === xw ? null : (0, vw.jsx)(ow.e, {
        reward: xw
      })
    }

    function Ww(ww, dw) {
      switch (ww.kind) {
        case "giftVoucher":
          return {
            title: (0, Kw.l)(ww.pack), detail: dw("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: dw("metaInventory:xpBoostTitle", {
              multiplier: ww.multiplier
            }), detail: dw("metaInventory:xpBoostDetail", {
              minutes: ww.minutes
            })
          };
        case "gameGold":
          return {
            title: dw(`metaInventory:goldTitle_${ww.currency}`, {
              amount: ww.amount
            }), detail: dw(`metaInventory:goldArrives_${ww.currency}`)
          }
      }
    }
  },
  10612: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => kw
    });
    xw(10616);
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(66),
      Ow = xw(816),
      Ww = xw(7886),
      Sw = xw(1567),
      Cw = xw(2337),
      Hw = xw(1943),
      bw = xw(2059),
      mw = xw(2125),
      Dw = xw(2053),
      Yw = xw(7950),
      tw = xw(1473),
      Mw = xw(7288),
      nw = xw(1635),
      Vw = xw(2314),
      Iw = xw(1897),
      Nw = xw(4855),
      Pw = xw(4008),
      yw = xw(1685),
      Ew = xw(2456),
      fw = xw(5997),
      Jw = xw(6e3),
      pw = xw(10623),
      Tw = xw(5318),
      Uw = xw(1446);

    function iw(ww) {
      let {
        item: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), {
        userContext: Kw
      } = (0, tw.b)(), {
        friends: ow
      } = (0, Vw.i)(), Ow = (0, vw.useMemo)((() => (0, Vw.f)(ow).slice(0, 5)), [ow]), [Ww, bw] = (0, vw.useState)(""), [mw, Yw] = (0, vw.useState)(null), [Mw, Iw] = (0, vw.useState)(null), iw = (0, vw.useRef)(null), aw = (0, Jw.g)(), {
        suggestions: Aw,
        loaded: jw
      } = (0, Jw.i)({
        selfName: Kw.getPlayerName(),
        max: aw ? void 0 : 0
      }), [hw, qw] = (0, vw.useState)(null), {
        showPicker: uw,
        showChooseFriendLink: rw,
        typeNameInstead: lw,
        chooseFriendInstead: kw
      } = (0, Jw.d)({
        pickerOn: aw,
        suggestions: Aw,
        loaded: jw,
        typedName: !1,
        friendChosen: !1,
        inputRef: iw
      }), Qw = async ww => {
        const ow = ww.trim();
        if ("" === ow || null !== mw) return;
        Yw(ow), Iw(null);
        const vw = await (0, Tw.g)(Kw, dw.id, ow);
        if (Yw(null), "gifted" === vw) return Cw.f.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: ow
          }
        }), void xw();
        Iw(sw(`metaInventory:giftError_${vw}`))
      };
      return (0, Uw.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, Uw.jsx)(yw.d, {
          children: sw("metaInventory:giftTitle", {
            name: (0, Nw.l)(dw.pack)
          })
        }), (0, Uw.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, Uw.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, Uw.jsx)(pw.d, {
              item: dw
            })
          }), (0, Uw.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: sw("metaInventory:giftFree")
          })]
        }), uw && (0, Uw.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, Uw.jsx)(fw.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: Aw,
            loaded: jw,
            chosenName: hw,
            onChoose: ww => {
              qw(ww.name), Iw(null)
            },
            onTypeNameInstead: () => {
              bw(""), Iw(null), lw()
            },
            disabled: null !== mw
          }), (0, Uw.jsx)(Dw.f, {
            disabled: null !== mw || null === hw,
            loading: null !== mw && mw === hw,
            onClick: () => {
              null !== hw && Qw(hw)
            },
            children: sw("metaInventory:gift")
          })]
        }), !aw && Ow.length > 0 && (0, Uw.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: Ow.map((ww => ww.isError ? null : (0, Uw.jsx)(Pw.h, {
            playerSocialPreview: ww,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, Uw.jsx)(Dw.f, {
              disabled: null !== mw,
              loading: mw === ww.name,
              onClick: () => {
                Qw(ww.name)
              },
              children: sw("metaInventory:gift")
            })
          }, ww.name)))
        }), !uw && (0, Uw.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, Uw.jsx)(Ew.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: iw,
            placeholderText: sw("metaInventory:giftSearch"),
            maxLength: nw.j,
            ariaLabel: sw("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: ww => {
              bw(ww)
            },
            onEnter: () => {
              Qw(Ww)
            }
          }), (0, Uw.jsx)(Dw.f, {
            disabled: null !== mw || "" === Ww.trim(),
            loading: null !== mw && mw === Ww.trim(),
            onClick: () => {
              Qw(Ww)
            },
            children: sw("metaInventory:gift")
          })]
        }), rw && (0, Uw.jsx)(fw.d, {
          disabled: null !== mw,
          onClick: () => {
            bw(""), Iw(null), kw()
          }
        }), null !== Mw && (0, Uw.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, Uw.jsx)(Hw.b, {
            name: "triangle-exclamation"
          }), " ", Mw]
        })]
      })
    }
    var aw = xw(5865);

    function Aw(ww, dw, xw) {
      if (null === ww.expiresAt) return dw("metaInventory:noExpiry");
      if (ww.expiresAt <= xw) return dw("metaInventory:expired");
      const sw = (0, aw.c)(Math.ceil((ww.expiresAt - xw) / 6e4));
      return "blockPass" === ww.source ? dw("metaInventory:expiresWithSeason", {
        time: sw
      }) : dw("metaInventory:expiresIn", {
        time: sw
      })
    }
    var jw = xw(10626);

    function hw(ww) {
      let {
        item: dw,
        busy: xw,
        onAct: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), ow = () => {
        sw(dw)
      };
      switch (dw.kind) {
        case "xpBoost":
          return (0, Uw.jsx)(Dw.m, {
            className: "MetaInventoryItemAction",
            disabled: xw,
            onClick: ow,
            children: Kw("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, Uw.jsx)(Dw.f, {
            className: "MetaInventoryItemAction",
            disabled: xw,
            onClick: ow,
            children: Kw("giftVoucher" === dw.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const qw = new Set;

    function uw(ww) {
      let {
        stack: dw,
        busy: xw,
        newIds: sw,
        onAct: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), [Ow, Ww] = (0, vw.useState)(!1), [Cw] = dw.items, Hw = dw.items.some((ww => sw.has(ww.id))), {
        title: bw,
        detail: mw
      } = (0, pw.h)(Cw, ow), Yw = () => {
        Ww((ww => !ww))
      };
      return (0, Uw.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: Yw,
        children: [Hw && (0, Uw.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: ow("metaInventory:new")
        }), (0, Uw.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, Uw.jsx)(pw.d, {
            item: Cw
          }), dw.items.length > 1 && (0, Uw.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", dw.items.length]
          })]
        }), (0, Uw.jsxs)("div", {
          ...(0, Dw.hb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Ow,
          className: "MetaInventoryItemText",
          onClick: ww => {
            ww.stopPropagation(), Yw()
          },
          children: [(0, Uw.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: bw
          }), (0, Uw.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: mw
          }), Ow && (0, Uw.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Aw(Cw, ow, Date.now())
          })]
        }), (0, Uw.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: ww => {
            ww.stopPropagation()
          },
          children: (0, Uw.jsx)(hw, {
            item: Cw,
            busy: xw,
            onAct: Kw
          })
        })]
      })
    }

    function rw(ww) {
      let {
        boost: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)();
      return (0, Uw.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: xw("metaInventory:running", {
          multiplier: dw.multiplier,
          minutes: Math.max(1, Math.ceil(dw.endsInMs / 6e4))
        })
      })
    }

    function lw(ww) {
      let {
        title: dw,
        stacks: xw,
        busy: sw,
        newIds: Kw,
        onAct: ow,
        note: vw
      } = ww;
      return 0 === xw.length ? null : (0, Uw.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, Uw.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [dw, vw]
        }), (0, Uw.jsx)("div", {
          className: "MetaInventoryGrid",
          children: xw.map((ww => (0, Uw.jsx)(uw, {
            stack: ww,
            busy: sw,
            newIds: Kw,
            onAct: ow
          }, ww.key)))
        })]
      })
    }

    function kw() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, mw.useNavigatePreserveSearch)(), {
        userContext: xw,
        isUserContextUpdating: sw
      } = (0, tw.b)(), nw = (0, Tw.G)(xw), Vw = (0, Tw.r)(), [Nw, Pw] = (0, vw.useState)(!1), yw = (0, Yw.h)(), Ew = (0, Tw.C)();
      (0, vw.useEffect)((() => {
        Ew && dw((0, Ow.i)({
          name: xw.getPlayerName()
        }), {
          replace: !0
        })
      }), [Ew, dw, xw]);
      const [fw, Jw] = (0, vw.useState)(null);
      (0, vw.useEffect)((() => {
        Jw(null)
      }), [xw]), (0, vw.useEffect)((() => {
        if (null === nw || null !== fw) return;
        const ww = nw.items.filter((ww => ww.isNew));
        Jw(ww.length < nw.items.length ? new Set(ww.map((ww => ww.id))) : qw), (0, Tw.o)(xw, !0)
      }), [nw, fw, xw]);
      const pw = async ww => {
        if ("giftVoucher" !== ww.kind) {
          if (Pw(!0), "xpBoost" === ww.kind) {
            const dw = await (0, Tw.B)(xw, ww.id);
            Cw.f.showMessage("used" === dw ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(ww.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${dw}`
            })
          } else {
            const dw = await (0, Tw.c)(xw, ww.id);
            Cw.f.showMessage("claimed" === dw ? {
              translationKey: `metaInventory:goldClaimed_${ww.currency}`,
              params: {
                amount: String(ww.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${dw}`
            })
          }
          Pw(!1)
        } else ! function(ww) {
          Iw.NotificationProvider.showCustomPopup({
            body: dw => (0, Uw.jsx)(iw, {
              item: ww,
              close: dw
            })
          })
        }(ww)
      }, aw = ww => {
        pw(ww)
      }, Aw = null === nw ? [] : (0, jw.e)(nw.items), hw = function() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return Aw.filter((ww => dw.includes(ww.items[0].kind)))
      }, uw = null === nw && (!Vw || sw), kw = null !== fw && void 0 !== fw ? fw : qw;
      return (0, Uw.jsxs)("div", {
        className: Kw()("MetaInventoryPage", (0, ow.j)()),
        children: [(0, Uw.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, Uw.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Ww})`
            }
          })
        }), (0, Uw.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, Uw.jsx)(Dw.c, {
            onClick: yw,
            children: ww("general:back")
          })
        }), (0, Uw.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, Uw.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, Uw.jsx)(Mw.e, {}), ww("metaInventory:title")]
          }), uw && (0, Uw.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, Uw.jsx)(bw.b, {})
          }), null === nw && !uw && (0, Uw.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Uw.jsx)(Hw.b, {
              name: "face-dizzy"
            }), (0, Uw.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ww("metaInventory:loadFailed")
            }), (0, Uw.jsx)(Dw.f, {
              onClick: () => {
                (0, Tw.y)(xw)
              },
              children: ww("general:tryAgain")
            })]
          }), null !== nw && 0 === Aw.length && (0, Uw.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Uw.jsx)(Mw.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, Uw.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ww("metaInventory:empty")
            }), (0, Uw.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: ww("metaInventory:emptyDetail")
            })]
          }), null !== nw && (0, Uw.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, Uw.jsx)(lw, {
              title: ww("metaInventory:boosts"),
              stacks: hw("xpBoost"),
              busy: Nw,
              newIds: kw,
              onAct: aw,
              note: null !== nw.runningBoost && (0, Uw.jsx)(rw, {
                boost: nw.runningBoost
              })
            }), (0, Uw.jsx)(lw, {
              title: ww("metaInventory:toGift"),
              stacks: hw("giftVoucher"),
              busy: Nw,
              newIds: kw,
              onAct: aw
            }), (0, Uw.jsx)(lw, {
              title: ww("metaInventory:gold"),
              stacks: hw("gameGold"),
              busy: Nw,
              newIds: kw,
              onAct: aw
            })]
          })]
        })]
      })
    }
  },
  10626: (ww, dw, xw) => {
    function sw(ww) {
      switch (ww.kind) {
        case "giftVoucher":
          return `voucher:${ww.pack}`;
        case "xpBoost":
          return `boost:${ww.multiplier}:${ww.minutes}`;
        case "gameGold":
          return `gold:${ww.currency}:${ww.amount}`
      }
    }

    function Kw(ww) {
      const dw = new Map;
      for (const Kw of ww) {
        var xw;
        const ww = sw(Kw);
        dw.set(ww, [...null !== (xw = dw.get(ww)) && void 0 !== xw ? xw : [], Kw])
      }
      return [...dw.entries()].map((ww => {
        let [dw, xw] = ww;
        return {
          key: dw,
          items: [...xw].sort(((ww, dw) => {
            var xw, sw;
            return (null !== (xw = ww.expiresAt) && void 0 !== xw ? xw : 1 / 0) - (null !== (sw = dw.expiresAt) && void 0 !== sw ? sw : 1 / 0) || ww.createdAt - dw.createdAt
          }))
        }
      }))
    }
    xw.d(dw, {
      e: () => Kw
    })
  },
  10616: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
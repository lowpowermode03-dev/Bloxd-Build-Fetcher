export const id = 181;
export const ids = [181];
export const modules = {
  10516: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => Zh
    });
    var xh = Bh(5596),
      Vh = Bh(4715),
      kh = Bh(5781),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        item: bh
      } = hh;
      if ("giftVoucher" === bh.kind) {
        const hh = (0, xh.c)(bh.pack);
        return null === hh ? null : (0, Oh.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: hh,
          alt: "",
          draggable: !1
        })
      }
      const Bh = function(hh) {
        switch (hh.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: hh.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: hh.currency, amount: hh.amount
            };
          default:
            return null
        }
      }(bh);
      return null === Bh ? null : (0, Oh.jsx)(kh.b, {
        reward: Bh
      })
    }

    function Zh(hh, bh) {
      switch (hh.kind) {
        case "giftVoucher":
          return {
            title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: bh("metaInventory:xpBoostTitle", {
              multiplier: hh.multiplier
            }), detail: bh("metaInventory:xpBoostDetail", {
              minutes: hh.minutes
            })
          };
        case "gameGold":
          return {
            title: bh(`metaInventory:goldTitle_${hh.currency}`, {
              amount: hh.amount
            }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
          }
      }
    }
  },
  10512: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => ch
    });
    Bh(10514);
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(52),
      vh = Bh(745),
      Zh = Bh(7726),
      Rh = Bh(1467),
      nh = Bh(2150),
      oh = Bh(1835),
      Wh = Bh(1937),
      Th = Bh(1974),
      Hh = Bh(1924),
      th = Bh(7792),
      fh = Bh(1388),
      Xh = Bh(7174),
      Kh = Bh(1535),
      mh = Bh(2139),
      wh = Bh(1804),
      lh = Bh(4715),
      Ch = Bh(3860),
      ih = Bh(1569),
      Yh = Bh(2240),
      Qh = Bh(5878),
      Lh = Bh(5882),
      ph = Bh(10516),
      dh = Bh(5208),
      Ih = Bh(1364);

    function Jh(hh) {
      let {
        item: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), {
        userContext: Vh
      } = (0, fh.e)(), {
        friends: kh
      } = (0, mh.n)(), vh = (0, Oh.useMemo)((() => (0, mh.g)(kh).slice(0, 5)), [kh]), [Zh, Wh] = (0, Oh.useState)(""), [Th, th] = (0, Oh.useState)(null), [Xh, wh] = (0, Oh.useState)(null), Jh = (0, Oh.useRef)(null), Sh = (0, Lh.k)(), {
        suggestions: ah,
        loaded: Nh
      } = (0, Lh.m)({
        selfName: Vh.getPlayerName(),
        max: Sh ? void 0 : 0
      }), [gh, Fh] = (0, Oh.useState)(null), {
        showPicker: sh,
        showChooseFriendLink: qh,
        typeNameInstead: zh,
        chooseFriendInstead: ch
      } = (0, Lh.h)({
        pickerOn: Sh,
        suggestions: ah,
        loaded: Nh,
        typedName: !1,
        friendChosen: !1,
        inputRef: Jh
      }), Dh = async hh => {
        const kh = hh.trim();
        if ("" === kh || null !== Th) return;
        th(kh), wh(null);
        const Oh = await (0, dh.e)(Vh, bh.id, kh);
        if (th(null), "gifted" === Oh) return nh.f.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kh
          }
        }), void Bh();
        wh(xh(`metaInventory:giftError_${Oh}`))
      };
      return (0, Ih.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, Ih.jsx)(ih.e, {
          children: xh("metaInventory:giftTitle", {
            name: (0, lh.f)(bh.pack)
          })
        }), (0, Ih.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, Ih.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, Ih.jsx)(ph.e, {
              item: bh
            })
          }), (0, Ih.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: xh("metaInventory:giftFree")
          })]
        }), sh && (0, Ih.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, Ih.jsx)(Qh.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: ah,
            loaded: Nh,
            chosenName: gh,
            onChoose: hh => {
              Fh(hh.name), wh(null)
            },
            onTypeNameInstead: () => {
              Wh(""), wh(null), zh()
            },
            disabled: null !== Th
          }), (0, Ih.jsx)(Hh.c, {
            disabled: null !== Th || null === gh,
            loading: null !== Th && Th === gh,
            onClick: () => {
              null !== gh && Dh(gh)
            },
            children: xh("metaInventory:gift")
          })]
        }), !Sh && vh.length > 0 && (0, Ih.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: vh.map((hh => hh.isError ? null : (0, Ih.jsx)(Ch.g, {
            playerSocialPreview: hh,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, Ih.jsx)(Hh.c, {
              disabled: null !== Th,
              loading: Th === hh.name,
              onClick: () => {
                Dh(hh.name)
              },
              children: xh("metaInventory:gift")
            })
          }, hh.name)))
        }), !sh && (0, Ih.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, Ih.jsx)(Yh.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: Jh,
            placeholderText: xh("metaInventory:giftSearch"),
            maxLength: Kh.h,
            ariaLabel: xh("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: hh => {
              Wh(hh)
            },
            onEnter: () => {
              Dh(Zh)
            }
          }), (0, Ih.jsx)(Hh.c, {
            disabled: null !== Th || "" === Zh.trim(),
            loading: null !== Th && Th === Zh.trim(),
            onClick: () => {
              Dh(Zh)
            },
            children: xh("metaInventory:gift")
          })]
        }), qh && (0, Ih.jsx)(Qh.b, {
          disabled: null !== Th,
          onClick: () => {
            Wh(""), wh(null), ch()
          }
        }), null !== Xh && (0, Ih.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, Ih.jsx)(oh.b, {
            name: "triangle-exclamation"
          }), " ", Xh]
        })]
      })
    }
    var Sh = Bh(5764);

    function ah(hh, bh, Bh) {
      if (null === hh.expiresAt) return bh("metaInventory:noExpiry");
      if (hh.expiresAt <= Bh) return bh("metaInventory:expired");
      const xh = (0, Sh.e)(Math.ceil((hh.expiresAt - Bh) / 6e4));
      return "blockPass" === hh.source ? bh("metaInventory:expiresWithSeason", {
        time: xh
      }) : bh("metaInventory:expiresIn", {
        time: xh
      })
    }
    var Nh = Bh(10518);

    function gh(hh) {
      let {
        item: bh,
        busy: Bh,
        onAct: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), kh = () => {
        xh(bh)
      };
      switch (bh.kind) {
        case "xpBoost":
          return (0, Ih.jsx)(Hh.l, {
            className: "MetaInventoryItemAction",
            disabled: Bh,
            onClick: kh,
            children: Vh("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, Ih.jsx)(Hh.c, {
            className: "MetaInventoryItemAction",
            disabled: Bh,
            onClick: kh,
            children: Vh("giftVoucher" === bh.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Fh = new Set;

    function sh(hh) {
      let {
        stack: bh,
        busy: Bh,
        newIds: xh,
        onAct: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), [vh, Zh] = (0, Oh.useState)(!1), [nh] = bh.items, oh = bh.items.some((hh => xh.has(hh.id))), {
        title: Wh,
        detail: Th
      } = (0, ph.h)(nh, kh), th = () => {
        Zh((hh => !hh))
      };
      return (0, Ih.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: th,
        children: [oh && (0, Ih.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: kh("metaInventory:new")
        }), (0, Ih.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, Ih.jsx)(ph.e, {
            item: nh
          }), bh.items.length > 1 && (0, Ih.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", bh.items.length]
          })]
        }), (0, Ih.jsxs)("div", {
          ...(0, Hh.ib)(),
          "data-pad-focusable": !0,
          "aria-expanded": vh,
          className: "MetaInventoryItemText",
          onClick: hh => {
            hh.stopPropagation(), th()
          },
          children: [(0, Ih.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: Wh
          }), (0, Ih.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Th
          }), vh && (0, Ih.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: ah(nh, kh, Date.now())
          })]
        }), (0, Ih.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: hh => {
            hh.stopPropagation()
          },
          children: (0, Ih.jsx)(gh, {
            item: nh,
            busy: Bh,
            onAct: Vh
          })
        })]
      })
    }

    function qh(hh) {
      let {
        boost: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)();
      return (0, Ih.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Bh("metaInventory:running", {
          multiplier: bh.multiplier,
          minutes: Math.max(1, Math.ceil(bh.endsInMs / 6e4))
        })
      })
    }

    function zh(hh) {
      let {
        title: bh,
        stacks: Bh,
        busy: xh,
        newIds: Vh,
        onAct: kh,
        note: Oh
      } = hh;
      return 0 === Bh.length ? null : (0, Ih.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, Ih.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [bh, Oh]
        }), (0, Ih.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Bh.map((hh => (0, Ih.jsx)(sh, {
            stack: hh,
            busy: xh,
            newIds: Vh,
            onAct: kh
          }, hh.key)))
        })]
      })
    }

    function ch() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, Th.useNavigatePreserveSearch)(), {
        userContext: Bh,
        isUserContextUpdating: xh
      } = (0, fh.e)(), Kh = (0, dh.u)(Bh), mh = (0, dh.k)(), [lh, Ch] = (0, Oh.useState)(!1), ih = (0, th.c)(), Yh = (0, dh.q)();
      (0, Oh.useEffect)((() => {
        Yh && bh((0, vh.e)({
          name: Bh.getPlayerName()
        }), {
          replace: !0
        })
      }), [Yh, bh, Bh]);
      const [Qh, Lh] = (0, Oh.useState)(null);
      (0, Oh.useEffect)((() => {
        Lh(null)
      }), [Bh]), (0, Oh.useEffect)((() => {
        if (null === Kh || null !== Qh) return;
        const hh = Kh.items.filter((hh => hh.isNew));
        Lh(hh.length < Kh.items.length ? new Set(hh.map((hh => hh.id))) : Fh), (0, dh.j)(Bh, !0)
      }), [Kh, Qh, Bh]);
      const ph = async hh => {
        if ("giftVoucher" !== hh.kind) {
          if (Ch(!0), "xpBoost" === hh.kind) {
            const bh = await (0, dh.p)(Bh, hh.id);
            nh.f.showMessage("used" === bh ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(hh.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${bh}`
            })
          } else {
            const bh = await (0, dh.d)(Bh, hh.id);
            nh.f.showMessage("claimed" === bh ? {
              translationKey: `metaInventory:goldClaimed_${hh.currency}`,
              params: {
                amount: String(hh.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${bh}`
            })
          }
          Ch(!1)
        } else ! function(hh) {
          wh.NotificationProvider.showCustomPopup({
            body: bh => (0, Ih.jsx)(Jh, {
              item: hh,
              close: bh
            })
          })
        }(hh)
      }, Sh = hh => {
        ph(hh)
      }, ah = null === Kh ? [] : (0, Nh.b)(Kh.items), gh = function() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return ah.filter((hh => bh.includes(hh.items[0].kind)))
      }, sh = null === Kh && (!mh || xh), ch = null !== Qh && void 0 !== Qh ? Qh : Fh;
      return (0, Ih.jsxs)("div", {
        className: Vh()("MetaInventoryPage", (0, kh.o)()),
        children: [(0, Ih.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, Ih.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Zh})`
            }
          })
        }), (0, Ih.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, Ih.jsx)(Hh.b, {
            onClick: ih,
            children: hh("general:back")
          })
        }), (0, Ih.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, Ih.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, Ih.jsx)(Xh.e, {}), hh("metaInventory:title")]
          }), sh && (0, Ih.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, Ih.jsx)(Wh.c, {})
          }), null === Kh && !sh && (0, Ih.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Ih.jsx)(oh.b, {
              name: "face-dizzy"
            }), (0, Ih.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: hh("metaInventory:loadFailed")
            }), (0, Ih.jsx)(Hh.c, {
              onClick: () => {
                (0, dh.o)(Bh)
              },
              children: hh("general:tryAgain")
            })]
          }), null !== Kh && 0 === ah.length && (0, Ih.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Ih.jsx)(Xh.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, Ih.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: hh("metaInventory:empty")
            }), (0, Ih.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: hh("metaInventory:emptyDetail")
            })]
          }), null !== Kh && (0, Ih.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, Ih.jsx)(zh, {
              title: hh("metaInventory:boosts"),
              stacks: gh("xpBoost"),
              busy: lh,
              newIds: ch,
              onAct: Sh,
              note: null !== Kh.runningBoost && (0, Ih.jsx)(qh, {
                boost: Kh.runningBoost
              })
            }), (0, Ih.jsx)(zh, {
              title: hh("metaInventory:toGift"),
              stacks: gh("giftVoucher"),
              busy: lh,
              newIds: ch,
              onAct: Sh
            }), (0, Ih.jsx)(zh, {
              title: hh("metaInventory:gold"),
              stacks: gh("gameGold"),
              busy: lh,
              newIds: ch,
              onAct: Sh
            })]
          })]
        })]
      })
    }
  },
  10518: (hh, bh, Bh) => {
    function xh(hh) {
      switch (hh.kind) {
        case "giftVoucher":
          return `voucher:${hh.pack}`;
        case "xpBoost":
          return `boost:${hh.multiplier}:${hh.minutes}`;
        case "gameGold":
          return `gold:${hh.currency}:${hh.amount}`
      }
    }

    function Vh(hh) {
      const bh = new Map;
      for (const Vh of hh) {
        var Bh;
        const hh = xh(Vh);
        bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
      }
      return [...bh.entries()].map((hh => {
        let [bh, Bh] = hh;
        return {
          key: bh,
          items: [...Bh].sort(((hh, bh) => {
            var Bh, xh;
            return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
          }))
        }
      }))
    }
    Bh.d(bh, {
      b: () => Vh
    })
  },
  10514: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
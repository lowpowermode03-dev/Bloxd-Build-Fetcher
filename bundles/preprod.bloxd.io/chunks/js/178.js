export const id = 178;
export const ids = [178];
export const modules = {
  9988: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => Jk
    });
    var Qk = Gk(4999),
      hk = Gk(3999),
      ck = Gk(5236),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        item: mk
      } = kk;
      if ("giftVoucher" === mk.kind) {
        const kk = (0, Qk.b)(mk.pack);
        return null === kk ? null : (0, xk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const Gk = function(kk) {
        switch (kk.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: kk.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: kk.currency, amount: kk.amount
            };
          default:
            return null
        }
      }(mk);
      return null === Gk ? null : (0, xk.jsx)(ck.b, {
        reward: Gk
      })
    }

    function Jk(kk, mk) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: mk("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: mk("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: mk(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: mk(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  9959: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Yk
    });
    Gk(9968);
    var Qk = Gk(68),
      hk = Gk(763),
      ck = Gk(7534),
      xk = Gk(1424),
      Hk = Gk(2132),
      Jk = Gk(1807),
      dk = Gk(1922),
      Zk = Gk(1976),
      jk = Gk(1913),
      Mk = Gk(9976),
      nk = Gk(1355),
      ek = Gk(6624),
      Xk = Gk(1494),
      Uk = Gk(2122),
      gk = Gk(1757),
      lk = Gk(3999),
      pk = Gk(5426),
      qk = Gk(2214),
      Ck = Gk(5310),
      Rk = Gk(5318),
      Pk = Gk(9988),
      Lk = Gk(5395),
      ik = Gk(1322);

    function Ik(kk) {
      let {
        item: mk,
        close: Gk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), {
        userContext: ck
      } = (0, nk.b)(), {
        friends: dk
      } = (0, Uk.k)(), Zk = (0, Qk.useMemo)((() => (0, Uk.f)(dk).slice(0, 5)), [dk]), [Mk, ek] = (0, Qk.useState)(""), [gk, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(null), uk = (0, Rk.i)(), {
        suggestions: Dk,
        loaded: ak
      } = (0, Rk.k)({
        selfName: ck.getPlayerName(),
        max: uk ? void 0 : 0
      }), [wk, Ek] = (0, Qk.useState)(null), {
        showPicker: Yk,
        showChooseFriendLink: Ok,
        typeNameInstead: Kk,
        chooseFriendInstead: bk
      } = (0, Rk.e)({
        pickerOn: uk,
        suggestions: Dk,
        loaded: ak,
        typedName: !1,
        friendChosen: !1,
        inputRef: Sk
      }), tk = async kk => {
        const Qk = kk.trim();
        if ("" === Qk || null !== gk) return;
        Ik(Qk), vk(null);
        const xk = await (0, Lk.f)(ck, mk.id, Qk);
        if (Ik(null), "gifted" === xk) return Hk.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Qk
          }
        }), void Gk();
        vk(hk(`metaInventory:giftError_${xk}`))
      };
      return (0, ik.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, ik.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, ik.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, ik.jsx)(Pk.b, {
              item: mk
            })
          }), (0, ik.jsxs)("div", {
            children: [(0, ik.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: hk("metaInventory:giftTitle", {
                name: (0, lk.h)(mk.pack)
              })
            }), (0, ik.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: hk("metaInventory:giftFree")
            })]
          })]
        }), Yk && (0, ik.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, ik.jsx)(Ck.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: Dk,
            loaded: ak,
            chosenName: wk,
            onChoose: kk => {
              Ek(kk.name), vk(null)
            },
            onTypeNameInstead: () => {
              ek(""), vk(null), Kk()
            },
            disabled: null !== gk
          }), (0, ik.jsx)(jk.d, {
            disabled: null !== gk || null === wk,
            loading: null !== gk && gk === wk,
            onClick: () => {
              null !== wk && tk(wk)
            },
            children: hk("metaInventory:gift")
          })]
        }), !uk && Zk.map((kk => kk.isError ? null : (0, ik.jsx)(pk.g, {
          playerSocialPreview: kk,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, ik.jsx)(jk.d, {
            disabled: null !== gk,
            loading: gk === kk.name,
            onClick: () => {
              tk(kk.name)
            },
            children: hk("metaInventory:gift")
          })
        }, kk.name))), !Yk && (0, ik.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, ik.jsx)(qk.d, {
            className: "MetaInventoryGiftPopupInput",
            domRef: Sk,
            placeholderText: hk("metaInventory:giftSearch"),
            maxLength: Xk.h,
            ariaLabel: hk("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: kk => {
              ek(kk)
            },
            onEnter: () => {
              tk(Mk)
            }
          }), (0, ik.jsx)(jk.d, {
            disabled: null !== gk || "" === Mk.trim(),
            loading: null !== gk && gk === Mk.trim(),
            onClick: () => {
              tk(Mk)
            },
            children: hk("metaInventory:gift")
          })]
        }), Ok && (0, ik.jsx)(Ck.c, {
          disabled: null !== gk,
          onClick: () => {
            ek(""), vk(null), bk()
          }
        }), null !== Tk && (0, ik.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, ik.jsx)(Jk.c, {
            name: "triangle-exclamation"
          }), " ", Tk]
        })]
      })
    }
    var Tk = Gk(5182);

    function vk(kk, mk, Gk) {
      if (null === kk.expiresAt) return mk("metaInventory:noExpiry");
      if (kk.expiresAt <= Gk) return mk("metaInventory:expired");
      const Qk = (0, Tk.e)(Math.ceil((kk.expiresAt - Gk) / 6e4));
      return "blockPass" === kk.source ? mk("metaInventory:expiresWithSeason", {
        time: Qk
      }) : mk("metaInventory:expiresIn", {
        time: Qk
      })
    }
    var Sk = Gk(9994);

    function uk(kk) {
      let {
        item: mk,
        busy: Gk,
        onAct: Qk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), ck = () => {
        Qk(mk)
      };
      switch (mk.kind) {
        case "xpBoost":
          return (0, ik.jsx)(jk.k, {
            className: "MetaInventoryItemAction",
            disabled: Gk,
            onClick: ck,
            children: hk("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, ik.jsx)(jk.d, {
            className: "MetaInventoryItemAction",
            disabled: Gk,
            onClick: ck,
            children: hk("giftVoucher" === mk.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Dk = new Set;

    function ak(kk) {
      let {
        stack: mk,
        busy: Gk,
        newIds: hk,
        onAct: ck
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)(), [Jk, dk] = (0, Qk.useState)(!1), [Zk] = mk.items, Mk = mk.items.some((kk => hk.has(kk.id))), {
        title: nk,
        detail: ek
      } = (0, Pk.f)(Zk, Hk), Xk = () => {
        dk((kk => !kk))
      };
      return (0, ik.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: Xk,
        children: [Mk && (0, ik.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Hk("metaInventory:new")
        }), (0, ik.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, ik.jsx)(Pk.b, {
            item: Zk
          }), mk.items.length > 1 && (0, ik.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", mk.items.length]
          })]
        }), (0, ik.jsxs)("div", {
          ...(0, jk.pb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Jk,
          className: "MetaInventoryItemText",
          onClick: kk => {
            kk.stopPropagation(), Xk()
          },
          children: [(0, ik.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: nk
          }), (0, ik.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: ek
          }), Jk && (0, ik.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: vk(Zk, Hk, Date.now())
          })]
        }), (0, ik.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: kk => {
            kk.stopPropagation()
          },
          children: (0, ik.jsx)(uk, {
            item: Zk,
            busy: Gk,
            onAct: ck
          })
        })]
      })
    }

    function wk(kk) {
      let {
        boost: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return (0, ik.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Gk("metaInventory:running", {
          multiplier: mk.multiplier,
          minutes: Math.max(1, Math.ceil(mk.endsInMs / 6e4))
        })
      })
    }

    function Ek(kk) {
      let {
        title: mk,
        stacks: Gk,
        busy: Qk,
        newIds: hk,
        onAct: ck,
        note: xk
      } = kk;
      return 0 === Gk.length ? null : (0, ik.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, ik.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [mk, xk]
        }), (0, ik.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Gk.map((kk => (0, ik.jsx)(ak, {
            stack: kk,
            busy: Qk,
            newIds: hk,
            onAct: ck
          }, kk.key)))
        })]
      })
    }

    function Yk() {
      const {
        t: kk
      } = (0, xk.F)(), mk = (0, Zk.useNavigatePreserveSearch)(), {
        userContext: Gk,
        isUserContextUpdating: Xk
      } = (0, nk.b)(), Uk = (0, Lk.G)(Gk), lk = (0, Lk.r)(), [pk, qk] = (0, Qk.useState)(!1), Ck = (0, Mk.e)(), Rk = (0, Lk.z)();
      (0, Qk.useEffect)((() => {
        Rk && mk((0, hk.d)({
          name: Gk.getPlayerName()
        }), {
          replace: !0
        })
      }), [Rk, mk, Gk]);
      const [Pk, Tk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        Tk(null)
      }), [Gk]), (0, Qk.useEffect)((() => {
        if (null === Uk || null !== Pk) return;
        const kk = Uk.items.filter((kk => kk.isNew));
        Tk(kk.length < Uk.items.length ? new Set(kk.map((kk => kk.id))) : Dk), (0, Lk.n)(Gk, !0)
      }), [Uk, Pk, Gk]);
      const vk = async kk => {
        if ("giftVoucher" !== kk.kind) {
          if (qk(!0), "xpBoost" === kk.kind) {
            const mk = await (0, Lk.x)(Gk, kk.id);
            Hk.i.showMessage("used" === mk ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(kk.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${mk}`
            })
          } else {
            const mk = await (0, Lk.c)(Gk, kk.id);
            Hk.i.showMessage("claimed" === mk ? {
              translationKey: `metaInventory:goldClaimed_${kk.currency}`,
              params: {
                amount: String(kk.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${mk}`
            })
          }
          qk(!1)
        } else ! function(kk) {
          gk.NotificationProvider.showCustomPopup({
            body: mk => (0, ik.jsx)(Ik, {
              item: kk,
              close: mk
            })
          })
        }(kk)
      }, uk = kk => {
        vk(kk)
      }, ak = null === Uk ? [] : (0, Sk.b)(Uk.items), Yk = function() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return ak.filter((kk => mk.includes(kk.items[0].kind)))
      }, Ok = null === Uk && (!lk || Xk), Kk = null !== Pk && void 0 !== Pk ? Pk : Dk;
      return (0, ik.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, ik.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, ik.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ck})`
            }
          })
        }), (0, ik.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, ik.jsx)(jk.b, {
            onClick: Ck,
            children: kk("general:back")
          })
        }), (0, ik.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, ik.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, ik.jsx)(ek.e, {}), kk("metaInventory:title")]
          }), Ok && (0, ik.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, ik.jsx)(dk.b, {})
          }), null === Uk && !Ok && (0, ik.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ik.jsx)(Jk.c, {
              name: "face-dizzy"
            }), (0, ik.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:loadFailed")
            }), (0, ik.jsx)(jk.d, {
              onClick: () => {
                (0, Lk.w)(Gk)
              },
              children: kk("general:tryAgain")
            })]
          }), null !== Uk && 0 === ak.length && (0, ik.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ik.jsx)(ek.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, ik.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:empty")
            }), (0, ik.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: kk("metaInventory:emptyDetail")
            })]
          }), null !== Uk && (0, ik.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, ik.jsx)(Ek, {
              title: kk("metaInventory:boosts"),
              stacks: Yk("xpBoost"),
              busy: pk,
              newIds: Kk,
              onAct: uk,
              note: null !== Uk.runningBoost && (0, ik.jsx)(wk, {
                boost: Uk.runningBoost
              })
            }), (0, ik.jsx)(Ek, {
              title: kk("metaInventory:toGift"),
              stacks: Yk("giftVoucher"),
              busy: pk,
              newIds: Kk,
              onAct: uk
            }), (0, ik.jsx)(Ek, {
              title: kk("metaInventory:gold"),
              stacks: Yk("gameGold"),
              busy: pk,
              newIds: Kk,
              onAct: uk
            })]
          })]
        })]
      })
    }
  },
  9994: (kk, mk, Gk) => {
    function Qk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function hk(kk) {
      const mk = new Map;
      for (const hk of kk) {
        var Gk;
        const kk = Qk(hk);
        mk.set(kk, [...null !== (Gk = mk.get(kk)) && void 0 !== Gk ? Gk : [], hk])
      }
      return [...mk.entries()].map((kk => {
        let [mk, Gk] = kk;
        return {
          key: mk,
          items: [...Gk].sort(((kk, mk) => {
            var Gk, Qk;
            return (null !== (Gk = kk.expiresAt) && void 0 !== Gk ? Gk : 1 / 0) - (null !== (Qk = mk.expiresAt) && void 0 !== Qk ? Qk : 1 / 0) || kk.createdAt - mk.createdAt
          }))
        }
      }))
    }
    Gk.d(mk, {
      b: () => hk
    })
  },
  9981: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(2579),
      xk = Gk(1298);

    function Hk() {
      const kk = (0, hk.n)();
      (0, Qk.useEffect)((() => {
        ck.gameBridge.send("leaveGame", {
          reloadPath: null
        }), xk.f.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  9976: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk
    });
    var Qk = Gk(763),
      hk = Gk(1976),
      ck = Gk(6983),
      xk = Gk(9981),
      Hk = Gk(1355);

    function Jk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mk = (0, hk.useNavigatePreserveSearch)(),
        {
          userContext: Gk
        } = (0, Hk.b)();
      (0, xk.b)();
      const Jk = () => {
        const ck = (0, hk.getPreviousLocation)();
        null !== kk ? mk(ck === kk ? -1 : kk) : null === ck || ck.startsWith("/play") ? mk((0, Qk.d)({
          name: Gk.getPlayerName()
        })) : mk(-1)
      };
      return (0, ck.c)(Jk), Jk
    }
  },
  9968: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
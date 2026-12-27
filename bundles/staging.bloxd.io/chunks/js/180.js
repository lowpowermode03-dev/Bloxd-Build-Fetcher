export const id = 180;
export const ids = [180];
export const modules = {
  10463: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(5396),
      sZ = QZ(4066),
      GZ = QZ(5609),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        item: fZ
      } = ZZ;
      if ("giftVoucher" === fZ.kind) {
        const ZZ = (0, aZ.b)(fZ.pack);
        return null === ZZ ? null : (0, pZ.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ZZ,
          alt: "",
          draggable: !1
        })
      }
      const QZ = function(ZZ) {
        switch (ZZ.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ZZ.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ZZ.currency, amount: ZZ.amount
            };
          default:
            return null
        }
      }(fZ);
      return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
        reward: QZ
      })
    }

    function rZ(ZZ, fZ) {
      switch (ZZ.kind) {
        case "giftVoucher":
          return {
            title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: fZ("metaInventory:xpBoostTitle", {
              multiplier: ZZ.multiplier
            }), detail: fZ("metaInventory:xpBoostDetail", {
              minutes: ZZ.minutes
            })
          };
        case "gameGold":
          return {
            title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
              amount: ZZ.amount
            }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
          }
      }
    }
  },
  10448: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => VZ
    });
    QZ(10455);
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(74),
      yZ = QZ(757),
      rZ = QZ(7703),
      NZ = QZ(1509),
      gZ = QZ(2158),
      IZ = QZ(1829),
      CZ = QZ(1923),
      KZ = QZ(1970),
      vZ = QZ(1909),
      uZ = QZ(7772),
      qZ = QZ(1422),
      zZ = QZ(7108),
      hZ = QZ(1573),
      oZ = QZ(2143),
      nZ = QZ(1782),
      JZ = QZ(4066),
      cZ = QZ(5824),
      bZ = QZ(1599),
      AZ = QZ(2253),
      WZ = QZ(5706),
      SZ = QZ(5712),
      LZ = QZ(10463),
      eZ = QZ(5100),
      MZ = QZ(1395);

    function XZ(ZZ) {
      let {
        item: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), {
        userContext: sZ
      } = (0, qZ.d)(), {
        friends: GZ
      } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
        suggestions: EZ,
        loaded: tZ
      } = (0, SZ.n)({
        selfName: sZ.getPlayerName(),
        max: dZ ? void 0 : 0
      }), [iZ, HZ] = (0, pZ.useState)(null), {
        showPicker: PZ,
        showChooseFriendLink: UZ,
        typeNameInstead: kZ,
        chooseFriendInstead: VZ
      } = (0, SZ.g)({
        pickerOn: dZ,
        suggestions: EZ,
        loaded: tZ,
        typedName: !1,
        friendChosen: !1,
        inputRef: XZ
      }), DZ = async ZZ => {
        const GZ = ZZ.trim();
        if ("" === GZ || null !== KZ) return;
        uZ(GZ), nZ(null);
        const pZ = await (0, eZ.g)(sZ, fZ.id, GZ);
        if (uZ(null), "gifted" === pZ) return gZ.k.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: GZ
          }
        }), void QZ();
        nZ(aZ(`metaInventory:giftError_${pZ}`))
      };
      return (0, MZ.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, MZ.jsx)(bZ.d, {
          children: aZ("metaInventory:giftTitle", {
            name: (0, JZ.i)(fZ.pack)
          })
        }), (0, MZ.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, MZ.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, MZ.jsx)(LZ.e, {
              item: fZ
            })
          }), (0, MZ.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: aZ("metaInventory:giftFree")
          })]
        }), PZ && (0, MZ.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, MZ.jsx)(WZ.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: EZ,
            loaded: tZ,
            chosenName: iZ,
            onChoose: ZZ => {
              HZ(ZZ.name), nZ(null)
            },
            onTypeNameInstead: () => {
              CZ(""), nZ(null), kZ()
            },
            disabled: null !== KZ
          }), (0, MZ.jsx)(vZ.d, {
            disabled: null !== KZ || null === iZ,
            loading: null !== KZ && KZ === iZ,
            onClick: () => {
              null !== iZ && DZ(iZ)
            },
            children: aZ("metaInventory:gift")
          })]
        }), !dZ && yZ.length > 0 && (0, MZ.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: yZ.map((ZZ => ZZ.isError ? null : (0, MZ.jsx)(cZ.e, {
            playerSocialPreview: ZZ,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, MZ.jsx)(vZ.d, {
              disabled: null !== KZ,
              loading: KZ === ZZ.name,
              onClick: () => {
                DZ(ZZ.name)
              },
              children: aZ("metaInventory:gift")
            })
          }, ZZ.name)))
        }), !PZ && (0, MZ.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, MZ.jsx)(AZ.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: XZ,
            placeholderText: aZ("metaInventory:giftSearch"),
            maxLength: hZ.k,
            ariaLabel: aZ("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: ZZ => {
              CZ(ZZ)
            },
            onEnter: () => {
              DZ(rZ)
            }
          }), (0, MZ.jsx)(vZ.d, {
            disabled: null !== KZ || "" === rZ.trim(),
            loading: null !== KZ && KZ === rZ.trim(),
            onClick: () => {
              DZ(rZ)
            },
            children: aZ("metaInventory:gift")
          })]
        }), UZ && (0, MZ.jsx)(WZ.b, {
          disabled: null !== KZ,
          onClick: () => {
            CZ(""), nZ(null), VZ()
          }
        }), null !== zZ && (0, MZ.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, MZ.jsx)(IZ.d, {
            name: "triangle-exclamation"
          }), " ", zZ]
        })]
      })
    }
    var dZ = QZ(5594);

    function EZ(ZZ, fZ, QZ) {
      if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
      if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
      const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
      return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
        time: aZ
      }) : fZ("metaInventory:expiresIn", {
        time: aZ
      })
    }
    var tZ = QZ(10471);

    function iZ(ZZ) {
      let {
        item: fZ,
        busy: QZ,
        onAct: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), GZ = () => {
        aZ(fZ)
      };
      switch (fZ.kind) {
        case "xpBoost":
          return (0, MZ.jsx)(vZ.k, {
            className: "MetaInventoryItemAction",
            disabled: QZ,
            onClick: GZ,
            children: sZ("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, MZ.jsx)(vZ.d, {
            className: "MetaInventoryItemAction",
            disabled: QZ,
            onClick: GZ,
            children: sZ("giftVoucher" === fZ.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const HZ = new Set;

    function PZ(ZZ) {
      let {
        stack: fZ,
        busy: QZ,
        newIds: aZ,
        onAct: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), [yZ, rZ] = (0, pZ.useState)(!1), [gZ] = fZ.items, IZ = fZ.items.some((ZZ => aZ.has(ZZ.id))), {
        title: CZ,
        detail: KZ
      } = (0, LZ.f)(gZ, GZ), uZ = () => {
        rZ((ZZ => !ZZ))
      };
      return (0, MZ.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: uZ,
        children: [IZ && (0, MZ.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: GZ("metaInventory:new")
        }), (0, MZ.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, MZ.jsx)(LZ.e, {
            item: gZ
          }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", fZ.items.length]
          })]
        }), (0, MZ.jsxs)("div", {
          ...(0, vZ.db)(),
          "data-pad-focusable": !0,
          "aria-expanded": yZ,
          className: "MetaInventoryItemText",
          onClick: ZZ => {
            ZZ.stopPropagation(), uZ()
          },
          children: [(0, MZ.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: CZ
          }), (0, MZ.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: KZ
          }), yZ && (0, MZ.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: EZ(gZ, GZ, Date.now())
          })]
        }), (0, MZ.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: ZZ => {
            ZZ.stopPropagation()
          },
          children: (0, MZ.jsx)(iZ, {
            item: gZ,
            busy: QZ,
            onAct: sZ
          })
        })]
      })
    }

    function UZ(ZZ) {
      let {
        boost: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)();
      return (0, MZ.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: QZ("metaInventory:running", {
          multiplier: fZ.multiplier,
          minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
        })
      })
    }

    function kZ(ZZ) {
      let {
        title: fZ,
        stacks: QZ,
        busy: aZ,
        newIds: sZ,
        onAct: GZ,
        note: pZ
      } = ZZ;
      return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, MZ.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [fZ, pZ]
        }), (0, MZ.jsx)("div", {
          className: "MetaInventoryGrid",
          children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
            stack: ZZ,
            busy: aZ,
            newIds: sZ,
            onAct: GZ
          }, ZZ.key)))
        })]
      })
    }

    function VZ() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
        userContext: QZ,
        isUserContextUpdating: aZ
      } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
      (0, pZ.useEffect)((() => {
        AZ && fZ((0, yZ.i)({
          name: QZ.getPlayerName()
        }), {
          replace: !0
        })
      }), [AZ, fZ, QZ]);
      const [WZ, SZ] = (0, pZ.useState)(null);
      (0, pZ.useEffect)((() => {
        SZ(null)
      }), [QZ]), (0, pZ.useEffect)((() => {
        if (null === hZ || null !== WZ) return;
        const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
        SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
      }), [hZ, WZ, QZ]);
      const LZ = async ZZ => {
        if ("giftVoucher" !== ZZ.kind) {
          if (cZ(!0), "xpBoost" === ZZ.kind) {
            const fZ = await (0, eZ.v)(QZ, ZZ.id);
            gZ.k.showMessage("used" === fZ ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(ZZ.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${fZ}`
            })
          } else {
            const fZ = await (0, eZ.e)(QZ, ZZ.id);
            gZ.k.showMessage("claimed" === fZ ? {
              translationKey: `metaInventory:goldClaimed_${ZZ.currency}`,
              params: {
                amount: String(ZZ.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${fZ}`
            })
          }
          cZ(!1)
        } else ! function(ZZ) {
          nZ.NotificationProvider.showCustomPopup({
            body: fZ => (0, MZ.jsx)(XZ, {
              item: ZZ,
              close: fZ
            })
          })
        }(ZZ)
      }, dZ = ZZ => {
        LZ(ZZ)
      }, EZ = null === hZ ? [] : (0, tZ.d)(hZ.items), iZ = function() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return EZ.filter((ZZ => fZ.includes(ZZ.items[0].kind)))
      }, PZ = null === hZ && (!oZ || aZ), VZ = null !== WZ && void 0 !== WZ ? WZ : HZ;
      return (0, MZ.jsxs)("div", {
        className: sZ()("MetaInventoryPage", (0, GZ.n)()),
        children: [(0, MZ.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, MZ.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${rZ})`
            }
          })
        }), (0, MZ.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, MZ.jsx)(vZ.b, {
            onClick: bZ,
            children: ZZ("general:back")
          })
        }), (0, MZ.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, MZ.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, MZ.jsx)(zZ.d, {}), ZZ("metaInventory:title")]
          }), PZ && (0, MZ.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, MZ.jsx)(CZ.d, {})
          }), null === hZ && !PZ && (0, MZ.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, MZ.jsx)(IZ.d, {
              name: "face-dizzy"
            }), (0, MZ.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ZZ("metaInventory:loadFailed")
            }), (0, MZ.jsx)(vZ.d, {
              onClick: () => {
                (0, eZ.r)(QZ)
              },
              children: ZZ("general:tryAgain")
            })]
          }), null !== hZ && 0 === EZ.length && (0, MZ.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, MZ.jsx)(zZ.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, MZ.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ZZ("metaInventory:empty")
            }), (0, MZ.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: ZZ("metaInventory:emptyDetail")
            })]
          }), null !== hZ && (0, MZ.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, MZ.jsx)(kZ, {
              title: ZZ("metaInventory:boosts"),
              stacks: iZ("xpBoost"),
              busy: JZ,
              newIds: VZ,
              onAct: dZ,
              note: null !== hZ.runningBoost && (0, MZ.jsx)(UZ, {
                boost: hZ.runningBoost
              })
            }), (0, MZ.jsx)(kZ, {
              title: ZZ("metaInventory:toGift"),
              stacks: iZ("giftVoucher"),
              busy: JZ,
              newIds: VZ,
              onAct: dZ
            }), (0, MZ.jsx)(kZ, {
              title: ZZ("metaInventory:gold"),
              stacks: iZ("gameGold"),
              busy: JZ,
              newIds: VZ,
              onAct: dZ
            })]
          })]
        })]
      })
    }
  },
  10471: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      switch (ZZ.kind) {
        case "giftVoucher":
          return `voucher:${ZZ.pack}`;
        case "xpBoost":
          return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
        case "gameGold":
          return `gold:${ZZ.currency}:${ZZ.amount}`
      }
    }

    function sZ(ZZ) {
      const fZ = new Map;
      for (const sZ of ZZ) {
        var QZ;
        const ZZ = aZ(sZ);
        fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
      }
      return [...fZ.entries()].map((ZZ => {
        let [fZ, QZ] = ZZ;
        return {
          key: fZ,
          items: [...QZ].sort(((ZZ, fZ) => {
            var QZ, aZ;
            return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
          }))
        }
      }))
    }
    QZ.d(fZ, {
      d: () => sZ
    })
  },
  10455: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
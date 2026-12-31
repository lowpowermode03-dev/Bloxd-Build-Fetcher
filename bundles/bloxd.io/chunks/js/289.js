export const id = 289;
export const ids = [289];
export const modules = {
  40073: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    class EU {
      constructor(UU, pU) {
        this.delayMs = UU, this.now = pU, this.readyAt = null, this.pressStartedAt = null
      }
      open() {
        this.readyAt = this.now() + this.delayMs
      }
      isReady() {
        return null !== this.readyAt && this.now() >= this.readyAt
      }
      pressStarted() {
        this.pressStartedAt = this.now()
      }
      takeClick() {
        const UU = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === UU || UU >= this.readyAt)
      }
    }
  },
  40078: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      const [pU, aU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        UU.open();
        const pU = setTimeout((() => {
          aU(!0)
        }), UU.delayMs);
        return () => {
          clearTimeout(pU)
        }
      }), [UU]), {
        ready: pU,
        wrapperProps: {
          "data-pad-arming": pU ? void 0 : "",
          onPointerDownCapture: () => {
            UU.pressStarted()
          },
          onKeyDownCapture: pU => {
            if ("Enter" === pU.key || " " === pU.key) return pU.repeat || !UU.isReady() ? (pU.preventDefault(), void pU.stopPropagation()) : void UU.pressStarted()
          }
        }
      }
    }
  },
  40066: (UU, pU, aU) => {
    aU.d(pU, {
      showDeviceAccountChoice: () => RU
    });
    var EU = aU(76),
      cU = aU(1641),
      XU = aU(3190),
      dU = aU(419),
      HU = aU(153),
      sU = aU(2038),
      hU = aU(40073),
      DU = aU(40078),
      vU = aU(3787),
      AU = aU(4987),
      nU = aU(5038),
      MU = aU(1651),
      KU = aU(2018),
      VU = aU(1702),
      bU = aU(3212),
      CU = aU(106),
      rU = aU(6078),
      TU = aU(1609),
      fU = aU(1897),
      WU = aU(6470),
      qU = aU(1455);
    const lU = 900;

    function RU(UU, pU) {
      let aU = !1;
      return fU.NotificationProvider.showCustomPopup({
        body: EU => (0, qU.jsx)(ZU, {
          accounts: UU,
          guests: pU,
          onKept: () => {
            aU = !0, EU()
          }
        }),
        onClose: () => {
          aU || (0, sU.reportAnalyticsClick)({
            id: "device_accounts.close"
          })
        },
        middleScreenPopupClassName: "DeviceAccountChoicePopup",
        ignoreBackgroundPress: !0
      })
    }

    function FU(UU) {
      let {
        name: pU
      } = UU;
      return (0, cU.b)(pU, !CU.featureFlags.canSeeRealPlayerNames)
    }

    function PU(UU) {
      return FU(UU).replaceAll("_", "_\u200b")
    }

    function IU(UU) {
      return {
        "--nameLength": FU(UU).length
      }
    }

    function ZU(UU) {
      let {
        accounts: pU,
        guests: aU,
        onKept: cU
      } = UU;
      const {
        t: dU
      } = (0, TU.J)(), HU = (0, bU.b)(), [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), [nU, CU] = (0, EU.useState)(!1);
      async function rU(UU) {
        AU(!0), CU(!1);
        const pU = await (0, WU.e)(UU, aU, (() => HU.current));
        "failed" === pU && (0, sU.reportAnalyticsClick)({
          id: "device_accounts.failed",
          value: UU
        }), HU.current ? "pA" === pU ? cU() : (AU(!1), CU(!0)) : "failed" === pU && fU.NotificationProvider.showAlertPopup({
          title: "deviceAccounts:switchFailed",
          confirmText: "general:ok"
        })
      }
      if ((0, EU.useEffect)((() => {
          (0, sU.reportAnalyticsClick)({
            id: "device_accounts.shown"
          })
        }), []), null === hU) return (0, qU.jsxs)("div", {
        className: "DeviceAccountChoice",
        children: [(0, qU.jsx)(VU.c, {
          children: dU("deviceAccounts:title")
        }), (0, qU.jsx)("div", {
          className: "DeviceAccountChoiceText SmallTextLight",
          children: dU("deviceAccounts:text")
        }), (0, qU.jsx)("div", {
          className: "DeviceAccountChoiceCards",
          children: XU.j.map((UU => (0, qU.jsxs)(MU.e, {
            level: 2,
            surface: "card",
            className: "DeviceAccountChoiceCard",
            children: [(0, qU.jsx)(YU, {
              account: pU[UU],
              isPlaying: "playing" === UU
            }), (0, qU.jsx)(KU.c, {
              className: "DeviceAccountChoiceButton",
              onClick: () => {
                DU(UU)
              },
              children: dU("deviceAccounts:keepThis")
            })]
          }, UU)))
        })]
      });
      const lU = pU[hU],
        RU = pU["playing" === hU ? "waiting" : "playing"];
      return (0, qU.jsxs)("div", {
        className: "DeviceAccountChoice",
        style: IU(lU),
        children: [(0, qU.jsx)(VU.c, {
          className: "DeviceAccountChoiceConfirmTitle",
          children: dU("deviceAccounts:confirmTitle", {
            name: PU(lU)
          })
        }), (0, qU.jsxs)("div", {
          className: "DeviceAccountChoiceCards",
          children: [(0, qU.jsx)(uU, {
            label: dU("deviceAccounts:keeping"),
            account: lU
          }), (0, qU.jsx)(uU, {
            label: dU("deviceAccounts:losing"),
            account: RU
          })]
        }), (0, qU.jsx)("div", {
          className: "DeviceAccountChoiceWarning SmallTextBold",
          children: dU(RU.hasLogin ? "deviceAccounts:losesHere" : "deviceAccounts:loses", {
            name: PU(RU)
          })
        }), RU.hadSubscription && (0, qU.jsx)("div", {
          className: "DeviceAccountChoiceText SmallTextLight",
          children: dU("deviceAccounts:subscription", {
            name: PU(RU)
          })
        }), nU && (0, qU.jsx)("div", {
          className: "DeviceAccountChoiceError SmallTextBold",
          children: dU("deviceAccounts:failed")
        }), (0, qU.jsxs)("div", {
          className: "DeviceAccountChoiceButtons",
          children: [(0, qU.jsx)(KU.e, {
            className: "DeviceAccountChoiceButton",
            disabled: vU,
            padDefaultFocus: !0,
            onClick: () => {
              DU(null), CU(!1)
            },
            children: dU("general:back")
          }), (0, qU.jsx)(xU, {
            loading: vU,
            onConfirm: () => {
              rU(hU)
            },
            children: dU("deviceAccounts:confirm", {
              name: PU(lU)
            })
          })]
        })]
      })
    }

    function xU(UU) {
      let {
        loading: pU,
        onConfirm: aU,
        children: cU
      } = UU;
      const [XU] = (0, EU.useState)((() => new hU.b(lU, (() => performance.now())))), {
        wrapperProps: dU
      } = (0, DU.b)(XU);
      return (0, qU.jsx)("div", {
        className: "DeviceAccountChoiceConfirmPresses",
        ...dU,
        children: (0, qU.jsx)(KU.K, {
          className: "DeviceAccountChoiceButton DeviceAccountChoiceConfirm",
          loading: pU,
          onClick: () => {
            XU.takeClick() && aU()
          },
          children: cU
        })
      })
    }

    function zU(UU) {
      var pU;
      const aU = dU.p.findLast((pU => {
        let {
          rank: aU
        } = pU;
        return UU.includes(aU)
      }));
      return null !== (pU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null
    }

    function BU(UU) {
      let {
        account: pU
      } = UU;
      return (0, qU.jsx)("div", {
        className: "DeviceAccountChoiceName SmallTextBold",
        style: IU(pU),
        children: PU(pU)
      })
    }

    function uU(UU) {
      let {
        label: pU,
        account: aU
      } = UU;
      return (0, qU.jsxs)(MU.e, {
        level: 2,
        surface: "card",
        className: "DeviceAccountChoiceCard",
        children: [(0, qU.jsx)("div", {
          className: "SmallTextBold",
          children: pU
        }), (0, qU.jsx)("div", {
          className: "DeviceAccountChoicePicture",
          children: (0, qU.jsx)(vU.e, {
            cosmetics: aU.cosmetics
          })
        }), (0, qU.jsx)(BU, {
          account: aU
        }), (0, qU.jsx)("div", {
          className: "SmallTextLight",
          children: (0, rU.b)(aU.totalPlayMinutes)
        })]
      })
    }

    function YU(UU) {
      let {
        account: pU,
        isPlaying: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, TU.J)(), XU = zU(pU.ranks), dU = null === pU.lastOnline ? null : EU("homePage:profileTimeAgo", {
        time: (0, HU.T)((0, TU.s)(cU.code, "homePage:profileTimeAgo"), pU.lastOnline, Date.now())
      });
      return (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsx)("div", {
          className: "DeviceAccountChoicePicture",
          children: (0, qU.jsx)(vU.e, {
            cosmetics: pU.cosmetics
          })
        }), (0, qU.jsx)(BU, {
          account: pU
        }), (0, qU.jsxs)("dl", {
          className: "DeviceAccountChoiceFacts SmallTextLight",
          children: [(0, qU.jsx)(NU, {
            label: EU("deviceAccounts:lastPlayed"),
            children: aU ? EU("deviceAccounts:playingNow") : null !== dU && void 0 !== dU ? dU : EU("homePage:profileUnknown")
          }), (0, qU.jsx)(NU, {
            label: EU("homePage:profileTimePlayed"),
            children: (0, rU.b)(pU.totalPlayMinutes)
          }), (0, qU.jsx)(NU, {
            label: EU("deviceAccounts:superGems"),
            children: (0, qU.jsx)(nU.j, {
              amount: pU.superGems
            })
          }), (0, qU.jsx)(NU, {
            label: EU("general:rank"),
            children: null === XU ? EU("deviceAccounts:none") : (0, qU.jsx)(AU.g, {
              tierId: XU
            })
          }), (0, qU.jsx)(NU, {
            label: EU("deviceAccounts:purchases"),
            children: EU(pU.hasPurchases ? "general:yes" : "deviceAccounts:none")
          })]
        })]
      })
    }

    function NU(UU) {
      let {
        label: pU,
        children: aU
      } = UU;
      return (0, qU.jsxs)("div", {
        className: "DeviceAccountChoiceFact",
        children: [(0, qU.jsx)("dt", {
          children: pU
        }), (0, qU.jsx)("dd", {
          children: aU
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
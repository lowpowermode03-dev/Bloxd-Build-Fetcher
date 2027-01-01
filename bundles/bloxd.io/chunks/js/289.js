export const id = 289;
export const ids = [289];
export const modules = {
  39759: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC {
      constructor(CC, FC) {
        this.delayMs = CC, this.now = FC, this.readyAt = null, this.pressStartedAt = null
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
        const CC = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === CC || CC >= this.readyAt)
      }
    }
  },
  39766: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      const [FC, zC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        CC.open();
        const FC = setTimeout((() => {
          zC(!0)
        }), CC.delayMs);
        return () => {
          clearTimeout(FC)
        }
      }), [CC]), {
        ready: FC,
        wrapperProps: {
          "data-pad-arming": FC ? void 0 : "",
          onPointerDownCapture: () => {
            CC.pressStarted()
          },
          onKeyDownCapture: FC => {
            if ("Enter" === FC.key || " " === FC.key) return FC.repeat || !CC.isReady() ? (FC.preventDefault(), void FC.stopPropagation()) : void CC.pressStarted()
          }
        }
      }
    }
  },
  39756: (CC, FC, zC) => {
    zC.d(FC, {
      showDeviceAccountChoice: () => HC
    });
    var IC = zC(81),
      wC = zC(1631),
      cC = zC(3188),
      gC = zC(433),
      yC = zC(169),
      kC = zC(2028),
      GC = zC(39759),
      vC = zC(39766),
      pC = zC(3819),
      nC = zC(4990),
      MC = zC(5043),
      NC = zC(1644),
      iC = zC(1992),
      tC = zC(1692),
      JC = zC(3209),
      fC = zC(119),
      UC = zC(6068),
      SC = zC(1598),
      PC = zC(1874),
      WC = zC(6447),
      VC = zC(1449);
    const aC = 900;

    function HC(CC, FC) {
      let zC = !1;
      return PC.NotificationProvider.showCustomPopup({
        body: IC => (0, VC.jsx)(xC, {
          accounts: CC,
          guests: FC,
          onKept: () => {
            zC = !0, IC()
          }
        }),
        onClose: () => {
          zC || (0, kC.reportAnalyticsClick)({
            id: "device_accounts.close"
          })
        },
        middleScreenPopupClassName: "DeviceAccountChoicePopup",
        ignoreBackgroundPress: !0
      })
    }

    function RC(CC) {
      let {
        name: FC
      } = CC;
      return (0, wC.d)(FC, !fC.featureFlags.canSeeRealPlayerNames)
    }

    function OC(CC) {
      return RC(CC).replaceAll("_", "_\u200b")
    }

    function bC(CC) {
      return {
        "--nameLength": RC(CC).length
      }
    }

    function xC(CC) {
      let {
        accounts: FC,
        guests: zC,
        onKept: wC
      } = CC;
      const {
        t: gC
      } = (0, SC.D)(), yC = (0, JC.c)(), [GC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(!1), [MC, fC] = (0, IC.useState)(!1);
      async function UC(CC) {
        nC(!0), fC(!1);
        const FC = await (0, WC.g)(CC, zC, (() => yC.current));
        "failed" === FC && (0, kC.reportAnalyticsClick)({
          id: "device_accounts.failed",
          value: CC
        }), yC.current ? "Kp" === FC ? wC() : (nC(!1), fC(!0)) : "failed" === FC && PC.NotificationProvider.showAlertPopup({
          title: "deviceAccounts:switchFailed",
          confirmText: "general:ok"
        })
      }
      if ((0, IC.useEffect)((() => {
          (0, kC.reportAnalyticsClick)({
            id: "device_accounts.shown"
          })
        }), []), null === GC) return (0, VC.jsxs)("div", {
        className: "DeviceAccountChoice",
        children: [(0, VC.jsx)(tC.c, {
          children: gC("deviceAccounts:title")
        }), (0, VC.jsx)("div", {
          className: "DeviceAccountChoiceText SmallTextLight",
          children: gC("deviceAccounts:text")
        }), (0, VC.jsx)("div", {
          className: "DeviceAccountChoiceCards",
          children: cC.m.map((CC => (0, VC.jsxs)(NC.d, {
            level: 2,
            surface: "card",
            className: "DeviceAccountChoiceCard",
            children: [(0, VC.jsx)(uC, {
              account: FC[CC],
              isPlaying: "playing" === CC
            }), (0, VC.jsx)(iC.h, {
              className: "DeviceAccountChoiceButton",
              onClick: () => {
                vC(CC)
              },
              children: gC("deviceAccounts:keepThis")
            })]
          }, CC)))
        })]
      });
      const aC = FC[GC],
        HC = FC["playing" === GC ? "waiting" : "playing"];
      return (0, VC.jsxs)("div", {
        className: "DeviceAccountChoice",
        style: bC(aC),
        children: [(0, VC.jsx)(tC.c, {
          className: "DeviceAccountChoiceConfirmTitle",
          children: gC("deviceAccounts:confirmTitle", {
            name: OC(aC)
          })
        }), (0, VC.jsxs)("div", {
          className: "DeviceAccountChoiceCards",
          children: [(0, VC.jsx)(DC, {
            label: gC("deviceAccounts:keeping"),
            account: aC
          }), (0, VC.jsx)(DC, {
            label: gC("deviceAccounts:losing"),
            account: HC
          })]
        }), (0, VC.jsx)("div", {
          className: "DeviceAccountChoiceWarning SmallTextBold",
          children: gC(HC.hasLogin ? "deviceAccounts:losesHere" : "deviceAccounts:loses", {
            name: OC(HC)
          })
        }), HC.hadSubscription && (0, VC.jsx)("div", {
          className: "DeviceAccountChoiceText SmallTextLight",
          children: gC("deviceAccounts:subscription", {
            name: OC(HC)
          })
        }), MC && (0, VC.jsx)("div", {
          className: "DeviceAccountChoiceError SmallTextBold",
          children: gC("deviceAccounts:failed")
        }), (0, VC.jsxs)("div", {
          className: "DeviceAccountChoiceButtons",
          children: [(0, VC.jsx)(iC.k, {
            className: "DeviceAccountChoiceButton",
            disabled: pC,
            padDefaultFocus: !0,
            onClick: () => {
              vC(null), fC(!1)
            },
            children: gC("general:back")
          }), (0, VC.jsx)(ZC, {
            loading: pC,
            onConfirm: () => {
              UC(GC)
            },
            children: gC("deviceAccounts:confirm", {
              name: OC(aC)
            })
          })]
        })]
      })
    }

    function ZC(CC) {
      let {
        loading: FC,
        onConfirm: zC,
        children: wC
      } = CC;
      const [cC] = (0, IC.useState)((() => new GC.e(aC, (() => performance.now())))), {
        wrapperProps: gC
      } = (0, vC.d)(cC);
      return (0, VC.jsx)("div", {
        className: "DeviceAccountChoiceConfirmPresses",
        ...gC,
        children: (0, VC.jsx)(iC.V, {
          className: "DeviceAccountChoiceButton DeviceAccountChoiceConfirm",
          loading: FC,
          onClick: () => {
            cC.takeClick() && zC()
          },
          children: wC
        })
      })
    }

    function EC(CC) {
      var FC;
      const zC = gC.n.findLast((FC => {
        let {
          rank: zC
        } = FC;
        return CC.includes(zC)
      }));
      return null !== (FC = null === zC || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : null
    }

    function QC(CC) {
      let {
        account: FC
      } = CC;
      return (0, VC.jsx)("div", {
        className: "DeviceAccountChoiceName SmallTextBold",
        style: bC(FC),
        children: OC(FC)
      })
    }

    function DC(CC) {
      let {
        label: FC,
        account: zC
      } = CC;
      return (0, VC.jsxs)(NC.d, {
        level: 2,
        surface: "card",
        className: "DeviceAccountChoiceCard",
        children: [(0, VC.jsx)("div", {
          className: "SmallTextBold",
          children: FC
        }), (0, VC.jsx)("div", {
          className: "DeviceAccountChoicePicture",
          children: (0, VC.jsx)(pC.c, {
            cosmetics: zC.cosmetics
          })
        }), (0, VC.jsx)(QC, {
          account: zC
        }), (0, VC.jsx)("div", {
          className: "SmallTextLight",
          children: (0, UC.e)(zC.totalPlayMinutes)
        })]
      })
    }

    function uC(CC) {
      let {
        account: FC,
        isPlaying: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, SC.D)(), cC = EC(FC.ranks), gC = null === FC.lastOnline ? null : IC("homePage:profileTimeAgo", {
        time: (0, yC.Y)((0, SC.q)(wC.code, "homePage:profileTimeAgo"), FC.lastOnline, Date.now())
      });
      return (0, VC.jsxs)(VC.Fragment, {
        children: [(0, VC.jsx)("div", {
          className: "DeviceAccountChoicePicture",
          children: (0, VC.jsx)(pC.c, {
            cosmetics: FC.cosmetics
          })
        }), (0, VC.jsx)(QC, {
          account: FC
        }), (0, VC.jsxs)("dl", {
          className: "DeviceAccountChoiceFacts SmallTextLight",
          children: [(0, VC.jsx)(qC, {
            label: IC("deviceAccounts:lastPlayed"),
            children: zC ? IC("deviceAccounts:playingNow") : null !== gC && void 0 !== gC ? gC : IC("homePage:profileUnknown")
          }), (0, VC.jsx)(qC, {
            label: IC("homePage:profileTimePlayed"),
            children: (0, UC.e)(FC.totalPlayMinutes)
          }), (0, VC.jsx)(qC, {
            label: IC("deviceAccounts:superGems"),
            children: (0, VC.jsx)(MC.g, {
              amount: FC.superGems
            })
          }), (0, VC.jsx)(qC, {
            label: IC("general:rank"),
            children: null === cC ? IC("deviceAccounts:none") : (0, VC.jsx)(nC.f, {
              tierId: cC
            })
          }), (0, VC.jsx)(qC, {
            label: IC("deviceAccounts:purchases"),
            children: IC(FC.hasPurchases ? "general:yes" : "deviceAccounts:none")
          })]
        })]
      })
    }

    function qC(CC) {
      let {
        label: FC,
        children: zC
      } = CC;
      return (0, VC.jsxs)("div", {
        className: "DeviceAccountChoiceFact",
        children: [(0, VC.jsx)("dt", {
          children: FC
        }), (0, VC.jsx)("dd", {
          children: zC
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
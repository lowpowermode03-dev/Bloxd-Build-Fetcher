export const id = 276;
export const ids = [276];
export const modules = {
  42631: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      isMoreOptionsInFooter: () => TZ,
      isOnboardingShort: () => RZ,
      showOnboardingPopup: () => mZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1593),
      rZ = QZ(1782),
      NZ = QZ(2987),
      gZ = QZ(1909),
      IZ = QZ(1599),
      CZ = QZ(1167),
      KZ = QZ(7167),
      vZ = QZ(2017),
      uZ = QZ(167),
      qZ = QZ(2010),
      zZ = QZ(3348),
      hZ = QZ(1428),
      oZ = QZ(39508),
      nZ = QZ(4500),
      JZ = QZ(3040),
      cZ = QZ(1422),
      bZ = QZ(1829),
      AZ = QZ(1395);
    const WZ = "OnboardingMorePanel";

    function SZ(ZZ) {
      let {
        open: fZ,
        onToggle: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)();
      return (0, AZ.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": fZ,
        "aria-controls": fZ ? WZ : void 0,
        onClick: () => {
          fZ || (0, KZ.p)("more"), QZ()
        },
        children: [aZ("homePage:onboardingMoreOptions"), (0, AZ.jsx)(bZ.d, {
          name: fZ ? "caret-up" : "caret-down"
        })]
      })
    }
    const LZ = Object.entries(vZ.e).filter((ZZ => {
      let [, fZ] = ZZ;
      return "default" === fZ.cosmeticPack
    }));

    function eZ(ZZ) {
      return qZ.e.default.colourGroups[ZZ].colours.map(((ZZ, fZ) => {
        let {
          rbg: QZ,
          order: aZ
        } = ZZ;
        return {
          rbg: QZ,
          order: aZ,
          index: fZ
        }
      })).sort(((ZZ, fZ) => ZZ.order - fZ.order))
    }
    const MZ = eZ("eyes"),
      XZ = eZ("skin");

    function dZ(ZZ, fZ) {
      var QZ;
      if (void 0 === fZ || "default" !== (null === (QZ = (0, zZ.i)(ZZ, fZ)) || void 0 === QZ ? void 0 : QZ.cosmeticPack)) return null;
      const aZ = (0, zZ.e)(fZ);
      return aZ && [aZ[0], Number(aZ[1])]
    }

    function EZ(ZZ, fZ, QZ) {
      return `${ZZ}_${fZ}_${QZ}`
    }

    function tZ(ZZ) {
      let {
        label: fZ,
        colours: QZ,
        picked: aZ,
        onPick: sZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)();
      return (0, AZ.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, AZ.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: fZ
        }), (0, AZ.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": fZ,
          children: QZ.map(((ZZ, fZ) => {
            let {
              rbg: QZ,
              index: pZ
            } = ZZ;
            return (0, AZ.jsx)("button", {
              type: "button",
              className: GZ()("OnboardingSwatch", {
                OnboardingSwatchSelected: pZ === aZ
              }),
              style: {
                backgroundColor: `rgb(${QZ.join(",")})`
              },
              role: "radio",
              "aria-checked": pZ === aZ,
              "aria-label": yZ("homePage:onboardingColour", {
                number: fZ + 1
              }),
              onClick: () => {
                sZ(pZ)
              }
            }, pZ)
          }))
        })]
      })
    }

    function iZ(ZZ) {
      let {
        moreOptions: fZ,
        onToggleMoreOptions: QZ,
        moreOptionsBelowPresets: sZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)(), {
        userContext: rZ,
        isUserContextUpdating: NZ
      } = (0, cZ.d)(), [, gZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0), IZ = (0, aZ.useRef)({}), CZ = (0, aZ.useRef)(null), vZ = (0, aZ.useRef)({}), qZ = (0, JZ.b)(), zZ = {
        ...rZ.getPlayerCosmetics(),
        ...CZ.current
      }, bZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        var ZZ;
        fZ && (null === (ZZ = bZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
          block: "nearest"
        }))
      }), [fZ]);
      const eZ = (ZZ, fZ) => {
          (0, oZ.e)(ZZ, Object.entries(fZ)), qZ.current ? gZ() : ZZ.publishUpdateIfCurrent()
        },
        iZ = function(ZZ) {
          let {
            isDefault: fZ = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const QZ = {
            ...!NZ && rZ.isLoggedIn() ? vZ.current : CZ.current,
            ...ZZ
          };
          if (!NZ) return CZ.current = null, vZ.current = {}, void eZ(rZ, QZ);
          CZ.current = QZ, fZ || (vZ.current = {
            ...vZ.current,
            ...ZZ
          }), gZ(), hZ.userContextManager.getCurrentUserContext().then((ZZ => {
            if (CZ.current !== QZ) return;
            CZ.current = null;
            const fZ = vZ.current;
            vZ.current = {};
            const aZ = ZZ.isLoggedIn() ? fZ : QZ;
            0 !== Object.keys(aZ).length ? eZ(ZZ, aZ) : qZ.current && gZ()
          })).catch((ZZ => {
            console.warn("Couldn't put on the onboarding look held for the account", ZZ), CZ.current === QZ && (CZ.current = null, vZ.current = {}, qZ.current && gZ())
          }))
        },
        HZ = (0, aZ.useRef)(!1);
      (0, aZ.useEffect)((() => {
        HZ.current || (HZ.current = !0, !NZ && rZ.isLoggedIn() || iZ((0, uZ.Yb)(LZ)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, aZ.useEffect)((() => () => {
        rZ.publishUpdateIfCurrent()
      }), [rZ]);
      const PZ = dZ("eyes", zZ.eyes),
        UZ = dZ("skin", zZ.skin);
      return (0, AZ.jsxs)(AZ.Fragment, {
        children: [(0, AZ.jsx)("div", {
          className: "OnboardingPresets",
          children: LZ.map(((ZZ, fZ) => {
            let [QZ, {
              cosmetics: aZ
            }] = ZZ;
            const sZ = function(ZZ, fZ) {
              return Object.entries(fZ).every((fZ => {
                let [QZ, aZ] = fZ;
                return "skin" === QZ || ("eyes" === QZ ? (null === (sZ = dZ("eyes", ZZ.eyes)) || void 0 === sZ ? void 0 : sZ[0]) === (null === (GZ = dZ("eyes", aZ)) || void 0 === GZ ? void 0 : GZ[0]) : ZZ[QZ] === aZ);
                var sZ, GZ
              }))
            }(zZ, aZ);
            return (0, AZ.jsx)("button", {
              type: "button",
              className: GZ()("OnboardingPreset", {
                OnboardingPresetSelected: sZ
              }),
              "aria-label": yZ("homePage:onboardingPreset", {
                number: fZ + 1
              }),
              "aria-pressed": sZ,
              onClick: () => {
                (0, KZ.p)(`preset.${QZ}`);
                const {
                  eyes: ZZ,
                  skin: fZ
                } = IZ.current;
                iZ({
                  ...aZ,
                  ...void 0 !== ZZ && {
                    eyes: EZ("eyes", dZ("eyes", aZ.eyes)[0], ZZ)
                  },
                  ...void 0 !== fZ && {
                    skin: EZ("skin", "0", fZ)
                  }
                })
              },
              children: (0, AZ.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${QZ}_preview.png)`
                }
              })
            }, QZ)
          }))
        }), sZ && (0, AZ.jsx)(SZ, {
          open: fZ,
          onToggle: QZ
        }), fZ && (0, AZ.jsxs)("div", {
          ref: bZ,
          id: WZ,
          className: "OnboardingMore",
          children: [(0, AZ.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, AZ.jsx)(nZ.d, {
              cosmetics: zZ
            })
          }), (0, AZ.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, AZ.jsx)(tZ, {
              label: yZ("homePage:onboardingEyeColour"),
              colours: MZ,
              picked: null === PZ || void 0 === PZ ? void 0 : PZ[1],
              onPick: ZZ => {
                var fZ;
                (0, KZ.p)("eyes"), IZ.current.eyes = ZZ, iZ({
                  eyes: EZ("eyes", null !== (fZ = null === PZ || void 0 === PZ ? void 0 : PZ[0]) && void 0 !== fZ ? fZ : "0", ZZ)
                })
              }
            }), (0, AZ.jsx)(tZ, {
              label: yZ("homePage:onboardingSkinColour"),
              colours: XZ,
              picked: null === UZ || void 0 === UZ ? void 0 : UZ[1],
              onPick: ZZ => {
                (0, KZ.p)("skin"), IZ.current.skin = ZZ, iZ({
                  skin: EZ("skin", "0", ZZ)
                })
              }
            })]
          })]
        })]
      })
    }
    var HZ = QZ(806),
      PZ = QZ(2966);

    function UZ(ZZ) {
      let {
        disabled: fZ,
        loading: QZ,
        onPress: aZ,
        held: sZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)();
      return (0, AZ.jsxs)("div", {
        className: GZ()("OnboardingSignIn", {
          OnboardingSignInHeld: sZ
        }),
        "aria-hidden": sZ || void 0,
        children: [(0, AZ.jsx)(bZ.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, AZ.jsx)("div", {
          className: "OnboardingSignInText",
          children: yZ("appPrompts:signInTitleOptional")
        }), (0, AZ.jsx)(gZ.d, {
          className: "OnboardingSignInButton",
          disabled: fZ || sZ,
          loading: QZ,
          onClick: aZ,
          children: yZ("appPrompts:signInAction")
        })]
      })
    }
    var kZ = QZ(1573),
      VZ = QZ(20),
      DZ = QZ(39506),
      YZ = QZ(1923),
      OZ = QZ(2253);

    function FZ(ZZ) {
      const {
        t: fZ
      } = (0, pZ.J)(), {
        userContext: QZ,
        isUserContextUpdating: sZ
      } = (0, cZ.d)(), GZ = sZ ? null : QZ.getPlayerName(), yZ = (0, aZ.useRef)(null), [rZ, NZ] = (0, aZ.useState)((() => null === GZ ? (0, kZ.i)() : null)), [IZ, CZ] = (0, aZ.useState)(null), [vZ, uZ] = (0, aZ.useState)(!1), [qZ, zZ] = (0, aZ.useState)(!1), hZ = (0, aZ.useRef)("ZC"), oZ = (0, JZ.b)(), nZ = (0, aZ.useRef)(null !== rZ), WZ = (0, aZ.useRef)(!1), SZ = (0, aZ.useRef)(null), LZ = null !== rZ && void 0 !== rZ ? rZ : GZ, eZ = (0, aZ.useRef)(null), MZ = ZZ => {
        yZ.current && (yZ.current.value = ZZ), NZ(ZZ)
      }, XZ = (0, aZ.useRef)(!1);
      (0, aZ.useEffect)((() => {
        var ZZ, fZ;
        !qZ && XZ.current && (XZ.current = !1, null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.focus(), null === (fZ = yZ.current) || void 0 === fZ || fZ.select())
      }), [qZ]);
      const dZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        var ZZ;
        null !== IZ && (null === (ZZ = dZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
          block: "nearest"
        }))
      }), [IZ]);
      const EZ = (ZZ, fZ) => {
        const QZ = document.activeElement === yZ.current || XZ.current;
        zZ(!0), CZ(null), ZZ.then((ZZ => {
          oZ.current && (zZ(!1), XZ.current = QZ, fZ(ZZ))
        }))
      };
      (0, aZ.useEffect)((() => {
        var ZZ, fZ;
        VZ.e.get("isTouchScreen") || (null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.focus(), null === (fZ = yZ.current) || void 0 === fZ || fZ.select())
      }), []);
      const tZ = () => {
          (0, KZ.t)(hZ.current), ZZ()
        },
        iZ = (ZZ, fZ) => {
          var QZ, aZ;
          if (SZ.current === ZZ) return hZ.current = null !== (QZ = null === (aZ = eZ.current) || void 0 === aZ ? void 0 : aZ.outcome) && void 0 !== QZ ? QZ : "ZC", void tZ();
          SZ.current = ZZ, CZ(fZ)
        },
        HZ = ZZ => "refused" === ZZ.outcome ? ZZ.message : fZ((0, DZ.c)(ZZ.failure)),
        PZ = ZZ => !(ZZ.length >= kZ.m) && (CZ({
          kind: "error",
          message: fZ("homePage:changeNameMinLengthError", {
            length: kZ.m
          })
        }), !0),
        UZ = ZZ => {
          var aZ, sZ, pZ;
          ZZ.toLowerCase() !== (null === (aZ = null !== (sZ = null === (pZ = eZ.current) || void 0 === pZ ? void 0 : pZ.name) && void 0 !== sZ ? sZ : GZ) || void 0 === aZ ? void 0 : aZ.toLowerCase()) ? PZ(ZZ) || EZ((0, DZ.b)(QZ, ZZ), (QZ => {
            "taken" !== QZ.outcome ? "refused" !== QZ.outcome && "failed" !== QZ.outcome ? QZ.name !== ZZ ? (hZ.current = "suffixed", eZ.current = {
              name: QZ.name,
              outcome: hZ.current
            }, MZ(QZ.name), CZ({
              kind: "suffixed",
              taken: ZZ,
              name: QZ.name
            })) : tZ() : iZ(ZZ, {
              kind: "error",
              message: HZ(QZ)
            }) : iZ(ZZ, {
              kind: "error",
              message: fZ("homePage:onboardingNameAllTaken")
            })
          })) : tZ()
        };
      (0, aZ.useEffect)((() => {
        if (!qZ || null !== GZ || !WZ.current) return;
        const ZZ = setTimeout((() => {
          WZ.current = !1, zZ(!1), iZ(LZ, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ZZ)
        }
      }), [qZ, GZ]), (0, aZ.useEffect)((() => {
        if (null === GZ) return;
        const ZZ = nZ.current && "ZC" === hZ.current && QZ.isLoggedIn();
        nZ.current = !1, SZ.current = null, "noAccount" === (null === IZ || void 0 === IZ ? void 0 : IZ.kind) && CZ(null), ZZ && MZ(GZ), WZ.current && (WZ.current = !1, zZ(!1), UZ(ZZ ? GZ : LZ))
      }), [GZ]);
      const FZ = "error" === (null === IZ || void 0 === IZ ? void 0 : IZ.kind) ? IZ.message : "noAccount" === (null === IZ || void 0 === IZ ? void 0 : IZ.kind) ? fZ("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, AZ.jsxs)("div", {
          className: "OnboardingNameField",
          ref: dZ,
          onFocus: ZZ => {
            ZZ.target === yZ.current && uZ(!0)
          },
          children: [(0, AZ.jsx)("div", {
            className: "OnboardingSubtitle",
            children: fZ("general:name")
          }), null === LZ && (0, AZ.jsx)(YZ.d, {}), null !== LZ && (0, AZ.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, AZ.jsx)(OZ.e, {
              className: "OnboardingNameInput",
              ariaLabel: fZ("general:name"),
              maxLength: kZ.k,
              defaultValue: LZ,
              domRef: yZ,
              forcedText: qZ ? LZ : null,
              onEnter: () => {
                var ZZ;
                null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.blur()
              },
              onValueChange: ZZ => {
                const QZ = (0, kZ.u)(ZZ);
                QZ !== ZZ && yZ.current && (yZ.current.value = QZ), CZ(QZ !== ZZ ? {
                  kind: "error",
                  message: fZ("homePage:nameCharacters")
                } : null), QZ !== LZ && (hZ.current = "changed"), NZ(QZ)
              }
            }), (0, AZ.jsx)(gZ.d, {
              className: "OnboardingRandomName",
              ariaLabel: fZ("homePage:onboardingRandomName"),
              disabled: qZ,
              onClick: () => {
                (() => {
                  if (CZ(null), null === GZ || QZ.isLoggedIn()) return MZ((0, kZ.i)()), void(hZ.current = "rolled");
                  EZ((0, DZ.f)(QZ), (ZZ => {
                    var fZ, aZ;
                    if ("refused" === ZZ.outcome || "failed" === ZZ.outcome) return MZ(QZ.getPlayerName()), hZ.current = null !== (fZ = null === (aZ = eZ.current) || void 0 === aZ ? void 0 : aZ.outcome) && void 0 !== fZ ? fZ : "ZC", void CZ({
                      kind: "error",
                      message: HZ(ZZ)
                    });
                    hZ.current = "rolled", eZ.current = {
                      name: ZZ.name,
                      outcome: "rolled"
                    }, MZ(ZZ.name)
                  }))
                })()
              },
              children: (0, AZ.jsx)(bZ.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === IZ || void 0 === IZ ? void 0 : IZ.kind) && (0, AZ.jsx)("div", {
            className: "OnboardingNameNote",
            children: fZ("homePage:onboardingNameSuffixed", {
              taken: IZ.taken,
              name: IZ.name
            })
          }), null !== FZ && (0, AZ.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: FZ
          })]
        }),
        submit: () => {
          if (!qZ && null !== LZ) {
            if (null === GZ) {
              if (PZ(LZ)) return;
              return XZ.current = document.activeElement === yZ.current, WZ.current = !0, zZ(!0), void CZ(null)
            }
            UZ(LZ)
          }
        },
        busy: qZ,
        ready: null !== LZ,
        hadFocus: vZ
      }
    }

    function TZ(ZZ) {
      return ZZ < 500
    }

    function RZ(ZZ) {
      return ZZ < 320
    }

    function mZ() {
      const ZZ = {
          finished: !1,
          signIn: !1
        },
        fZ = {
          press: null
        };
      return rZ.NotificationProvider.showCustomPopup({
        body: QZ => (0, AZ.jsx)(lZ, {
          onFinish: fZ => {
            ZZ.finished || ((0, KZ.l)(), fZ && (0, KZ.A)(), ZZ.finished = !0, ZZ.signIn = fZ, QZ())
          },
          doneRef: fZ
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ZZ;
          null === (ZZ = fZ.press) || void 0 === ZZ || ZZ.call(fZ)
        },
        onClose: () => {
          ZZ.finished || (0, KZ.i)(), ZZ.signIn && (0, NZ.e)()
        }
      })
    }

    function lZ(ZZ) {
      let {
        onFinish: fZ,
        doneRef: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)(), [rZ, NZ] = (0, aZ.useState)(!1), vZ = (0, aZ.useRef)(!1), uZ = FZ((() => {
        fZ(vZ.current)
      })), qZ = ZZ => {
        vZ.current = ZZ, NZ(ZZ), uZ.submit()
      };
      (0, aZ.useEffect)((() => {
        !uZ.busy && rZ && NZ(!1)
      }), [uZ.busy, rZ]);
      const zZ = uZ.busy ? rZ ? "signIn" : "done" : null,
        hZ = ZZ => ({
          loading: zZ === ZZ,
          disabled: !uZ.ready || null !== zZ && zZ !== ZZ
        }),
        oZ = uZ.ready && !uZ.busy ? () => {
          qZ(!1)
        } : null,
        nZ = function() {
          const ZZ = "one_screen_signin" === HZ.c.onboarding_popup_v1,
            [fZ, QZ] = (0, aZ.useState)(null),
            sZ = (0, JZ.b)();
          (0, aZ.useEffect)((() => {
            ZZ && (0, PZ.e)().then((ZZ => {
              sZ.current && QZ(ZZ)
            }))
          }), [ZZ, sZ]);
          const {
            userContext: GZ,
            isUserContextUpdating: pZ
          } = (0, cZ.d)(), [yZ, rZ] = (0, aZ.useState)(!pZ);
          (0, aZ.useEffect)((() => {
            pZ || rZ(!0)
          }), [pZ]);
          const NZ = yZ && GZ.isLoggedIn(),
            gZ = ZZ && !0 === fZ && yZ && !NZ,
            IZ = ZZ && !1 !== fZ && !NZ && (null === fZ || !yZ),
            CZ = (0, aZ.useRef)(!1);
          return (0, aZ.useEffect)((() => {
            gZ && !CZ.current && (CZ.current = !0, (0, KZ.w)())
          }), [gZ]), gZ ? "shown" : IZ ? "held" : null
        }();
      (0, aZ.useEffect)((() => (QZ.press = oZ, () => {
        QZ.press = null
      })));
      const [bZ, WZ] = (0, aZ.useState)(!1), LZ = function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)(!1);
        return (0, aZ.useLayoutEffect)((() => {
          if (ZZ) return (0, yZ.d)((ZZ => {
            let {
              height: fZ
            } = ZZ;
            QZ(RZ(fZ))
          }))
        }), [ZZ]), ZZ && fZ
      }(uZ.hadFocus), eZ = (0, aZ.useRef)(null);
      (0, aZ.useLayoutEffect)((() => {
        LZ && eZ.current && (eZ.current.scrollTop = 0)
      }), [LZ]);
      const MZ = (0, CZ.o)(((ZZ, fZ) => TZ(fZ))) || LZ,
        XZ = () => {
          WZ(!bZ)
        };
      return (0, aZ.useEffect)((() => {
        (0, KZ.u)()
      }), []), (0, AZ.jsxs)("div", {
        className: GZ()("Onboarding", {
          OnboardingShort: LZ
        }),
        children: [(0, AZ.jsx)(IZ.d, {
          children: sZ("homePage:onboardingTitle")
        }), (0, AZ.jsxs)("div", {
          className: "OnboardingBody",
          ref: eZ,
          children: [uZ.field, null !== nZ && (0, AZ.jsx)(UZ, {
            ...hZ("signIn"),
            onPress: () => {
              qZ(!0)
            },
            held: "held" === nZ
          }), (0, AZ.jsx)(iZ, {
            moreOptions: bZ,
            onToggleMoreOptions: XZ,
            moreOptionsBelowPresets: !MZ
          })]
        }), (0, AZ.jsxs)("div", {
          className: "OnboardingFooter",
          children: [MZ && (0, AZ.jsx)(SZ, {
            open: bZ,
            onToggle: XZ
          }), (0, AZ.jsx)(gZ.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...hZ("done"),
            onClick: () => {
              qZ(!1)
            },
            children: sZ("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ
    });
    var aZ = QZ(2637),
      sZ = QZ(1957);
    const GZ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ZZ, fZ) {
        ZZ !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ZZ;
        for (const [aZ, sZ] of fZ) this.pending.set(aZ, sZ);
        if (null !== this.timer) return;
        const QZ = this.lastSentAt + 1100 - Date.now();
        QZ <= 0 ? this.send(ZZ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), QZ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ZZ) {
        const fZ = Array.from(this.pending, (ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            JZ: fZ,
            cZ: QZ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const QZ = ++this.sends;
        for (const {
            JZ: sZ
          }
          of fZ) this.latestSend.set(sZ, QZ);
        const aZ = ZZ => {
            for (const {
                JZ: aZ
              }
              of fZ) this.latestSend.get(aZ) === QZ && (ZZ ? this.unsaved.delete(aZ) : this.unsaved.set(aZ, QZ))
          },
          GZ = this.heldWaiters;
        this.heldWaiters = [];
        const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
          yZ = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yZ, pZ]).then((ZZ => {
          let [fZ, QZ] = ZZ;
          return this.sendsInFlight--, fZ && QZ
        })), this.inFlight.then((ZZ => {
          for (const fZ of GZ) fZ(ZZ)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ZZ) {
        return [...this.unsaved.values()].some((fZ => fZ > ZZ))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ZZ => {
          this.heldWaiters.push(ZZ)
        }))
      }
    };

    function pZ() {
      const ZZ = GZ.sendCount;
      return {
        whenSaved: async () => {
          const fZ = await GZ.whenSaved();
          return GZ.failedSince(ZZ) ? "failed" : fZ ? "saved" : "unsaved"
        }
      }
    }

    function yZ(ZZ, fZ) {
      for (const [QZ, aZ] of fZ) ZZ.setPlayerCosmetics(QZ, aZ);
      if (null === aZ.gameBridge.latest("connectedGame").websocketUrl) GZ.save(ZZ, fZ);
      else
        for (const [QZ, sZ] of fZ) aZ.gameBridge.send("updateMyCosmetic", {
          JZ: QZ,
          cZ: sZ
        })
    }
  },
  39506: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => hZ,
      c: () => NZ,
      e: () => uZ,
      f: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(1573),
      GZ = QZ(1514),
      pZ = QZ(1428),
      yZ = QZ(2325);
    const rZ = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function NZ(ZZ) {
      return rZ[ZZ]
    }

    function gZ(ZZ) {
      return (0, yZ.d)(ZZ) ? "outdated" : ZZ instanceof aZ.e ? 429 === ZZ.httpCode ? "busy" : "server" : "offline"
    }

    function IZ(ZZ, fZ, QZ) {
      return (0, pZ.postJsonWithMetricsCookiesAndJsonResponse)(`${GZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
        retries: 3
      }, ZZ.getMetricsCookies()).catch((ZZ => (console.error("Bad response from the server when trying to change name:", fZ, ZZ), {
        outcome: "failed",
        failure: gZ(ZZ)
      })))
    }

    function CZ(ZZ) {
      return "outcome" in ZZ && "failed" === ZZ.outcome
    }

    function KZ(ZZ) {
      return console.error("Error when trying to get with new name from DB", ZZ), {
        outcome: "refused",
        message: ZZ
      }
    }
    async function vZ(ZZ) {
      const fZ = await IZ(ZZ, "/index/name/random", {});
      return CZ(fZ) ? fZ : "err" in fZ ? KZ(fZ.err) : (ZZ.setPlayerName(fZ.name), {
        outcome: "changed",
        name: fZ.name
      })
    }
    async function uZ(ZZ, fZ) {
      const QZ = await IZ(ZZ, "/index/name/update", {
        name: fZ
      });
      return CZ(QZ) ? QZ : "err" in QZ ? KZ(QZ.err) : QZ.nameExists ? {
        outcome: "taken"
      } : (ZZ.setPlayerName(fZ), {
        outcome: "changed",
        name: fZ
      })
    }

    function qZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const aZ = 1 === fZ ? 1 : 10 ** (fZ - 1),
        GZ = String(aZ + Math.floor(QZ() * (10 ** fZ - aZ)));
      return `${ZZ.slice(0,sZ.k-fZ)}${GZ}`
    }
    const zZ = [1, 2, 3, 4];
    async function hZ(ZZ, fZ) {
      const QZ = await uZ(ZZ, fZ);
      if ("taken" !== QZ.outcome) return QZ;
      for (const aZ of zZ) {
        const QZ = qZ(fZ, aZ),
          sZ = await uZ(ZZ, QZ);
        if ("taken" !== sZ.outcome) return sZ
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
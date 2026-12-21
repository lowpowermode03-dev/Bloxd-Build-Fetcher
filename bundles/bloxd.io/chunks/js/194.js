export const id = 194;
export const ids = [194];
export const modules = {
  12764: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE
    });
    var uE = XE(25),
      OE = XE(1530),
      pE = XE(10156),
      lE = XE(1412);

    function UE(EE) {
      let {
        note: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)(), {
        clientEscMenuOptions: UE
      } = (0, uE.m)(["clientEscMenuOptions"]);
      return (0, lE.jsx)(pE.d, {
        label: XE("touchSettings:actionButtons"),
        checked: UE.touchActionButtons,
        onClick: EE => {
          uE.e.setClientEscMenuOptions({
            touchActionButtons: EE
          })
        },
        circleInfoText: XE("touchSettings:actionButtonsInfo"),
        note: mE
      })
    }
  },
  12752: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qu,
      g: () => Du
    });
    var uE = XE(1530),
      OE = XE(86),
      pE = XE(2605),
      lE = XE(2614),
      UE = XE(1392),
      DE = XE.n(UE),
      qE = XE(1607),
      CE = XE(1991),
      IE = XE(25),
      cE = XE(129),
      LE = XE(799),
      ME = XE(10156),
      eE = XE(4247),
      AE = XE(2619),
      PE = XE(2625),
      oE = XE(12757),
      JE = XE(12764),
      TE = XE(452),
      yE = XE(1412);
    const bE = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function HE() {
      const {
        t: EE
      } = (0, uE.F)(), {
        joystickMode: mE,
        touchSpeedCurve: XE,
        autorun: OE,
        jumpLock: pE,
        touchEdgeGuard: lE
      } = (0, IE.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(ME.f, {
          label: EE("settingsMenu:joystick"),
          options: TE.Zb.map((mE => ({
            value: mE,
            label: EE(bE[mE])
          }))),
          value: mE,
          onChange: EE => {
            IE.e.setClientEscMenuOptions({
              joystickMode: EE
            })
          },
          circleInfoText: EE("settingsMenu:joystickInfo")
        }), (0, yE.jsx)(ME.d, {
          label: EE("settingsMenu:preciseWalking"),
          checked: XE,
          onClick: EE => {
            IE.e.setClientEscMenuOptions({
              touchSpeedCurve: EE
            })
          },
          circleInfoText: EE("settingsMenu:preciseWalkingInfo")
        }), (0, yE.jsx)(ME.d, {
          label: EE("settingsMenu:autoRun"),
          checked: OE,
          onClick: EE => {
            IE.e.setClientEscMenuOptions({
              autorun: EE
            })
          },
          circleInfoText: EE("settingsMenu:autoRunInfo")
        }), (0, yE.jsx)(ME.d, {
          label: EE("settingsMenu:jumpLock"),
          checked: pE,
          onClick: EE => {
            IE.e.setClientEscMenuOptions({
              jumpLock: EE
            })
          },
          circleInfoText: EE("settingsMenu:jumpLockInfo")
        }), (0, yE.jsx)(ME.d, {
          label: EE("touchSettings:stopAtEdges"),
          checked: lE,
          onClick: EE => {
            IE.e.setClientEscMenuOptions({
              touchEdgeGuard: EE
            })
          },
          circleInfoText: EE("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var hE = XE(2018),
      jE = XE(12766),
      zE = XE(4307),
      QE = XE(4387);

    function SE() {
      const {
        t: EE
      } = (0, uE.F)(), {
        gameState: mE
      } = (0, IE.m)(["gameState"]), XE = (0, jE.l)((0, eE.l)("runningSpeed"), (0, eE.l)("walkingSpeed")), OE = !(0, zE.v)((0, QE.f)().hudElements, "sprint");
      return "inGame" !== mE || XE ? (0, yE.jsx)(ME.d, {
        label: EE("touchSettings:sprintKey"),
        checked: OE,
        onClick: EE => {
          (0, zE.ib)("sprint", !EE), (0, hE.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: EE ? "show" : "hide"
          })
        },
        circleInfoText: EE("touchSettings:sprintKeyInfo")
      }) : null
    }
    var iE = XE(12769);

    function sE() {
      const {
        t: EE
      } = (0, uE.F)(), {
        clientEscMenuOptions: mE
      } = (0, IE.m)(["clientEscMenuOptions"]);
      return (0, iE.e)() ? (0, yE.jsx)(ME.d, {
        label: EE("settingsMenu:vibration"),
        checked: mE.vibration,
        onClick: EE => {
          IE.e.setClientEscMenuOptions({
            vibration: EE
          })
        },
        circleInfoText: EE("settingsMenu:vibrationInfo")
      }) : null
    }
    var RE = XE(105),
      BE = XE(12777),
      fE = XE(1897),
      KE = XE(1859),
      gE = XE(1931),
      WE = XE(12781);

    function xE(EE) {
      let {
        className: mE,
        keepPlace: XE
      } = EE;
      return XE ? (0, yE.jsx)("div", {
        className: DE()(mE, "Placeholder")
      }) : null
    }

    function NE(EE) {
      let {
        id: mE,
        elements: XE,
        actionButtons: OE,
        keyNames: pE,
        className: lE,
        keepPlace: UE,
        onHidden: DE
      } = EE;
      const {
        t: qE
      } = (0, uE.F)();
      if (!WE.k[mE].hide) return (0, yE.jsx)(xE, {
        className: lE,
        keepPlace: UE
      });
      const IE = (0, zE.v)(XE, mE);
      return (0, yE.jsx)(CE.V, {
        className: lE,
        ariaLabel: qE(IE ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, WE.C)(mE, OE, qE, pE)
        }),
        pressed: !IE,
        onClick: () => {
          DE(mE, !IE)
        },
        children: (0, yE.jsx)(fE.d, {
          name: IE ? "eye-slash" : "eye"
        })
      })
    }

    function FE(EE) {
      var mE, XE;
      let {
        id: OE,
        elements: pE,
        actionButtons: lE,
        keyNames: UE,
        className: DE,
        keepPlace: qE,
        onlyWhenMoved: IE,
        locked: cE,
        sizeOnly: LE = !1,
        onReset: ME
      } = EE;
      const {
        t: eE
      } = (0, uE.F)(), AE = LE ? 1 === (null !== (mE = null === (XE = pE[OE]) || void 0 === XE ? void 0 : XE[2]) && void 0 !== mE ? mE : 1) : (0, zE.T)(pE[OE]);
      return IE && AE ? (0, yE.jsx)(xE, {
        className: DE,
        keepPlace: qE
      }) : (0, yE.jsx)(CE.V, {
        className: DE,
        disabled: AE || cE,
        ariaLabel: eE("hudLayout:resetElement", {
          name: (0, WE.C)(OE, lE, eE, UE)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: OE
        },
        onClick: EE => {
          IE && vE(EE.currentTarget), ME(OE)
        },
        children: (0, yE.jsx)(fE.d, {
          name: "rotate-left"
        })
      })
    }

    function wE(EE) {
      let {
        id: mE,
        actionButtons: XE,
        keyNames: OE,
        className: pE,
        keepPlace: lE,
        locked: UE,
        lockable: DE,
        onLocked: qE
      } = EE;
      const {
        t: IE
      } = (0, uE.F)();
      return DE || UE ? (0, yE.jsx)(CE.V, {
        className: pE,
        ariaLabel: IE(UE ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, WE.C)(mE, XE, IE, OE)
        }),
        pressed: UE,
        active: UE,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${UE?"unlock":"lock"}:${mE}`
        },
        onClick: () => {
          qE(mE, !UE)
        },
        children: (0, yE.jsx)(fE.d, {
          name: UE ? "lock" : "lock-open"
        })
      }) : (0, yE.jsx)(xE, {
        className: pE,
        keepPlace: lE
      })
    }

    function GE(EE) {
      let {
        className: mE,
        open: XE,
        name: OE,
        onToggle: pE
      } = EE;
      const {
        t: lE
      } = (0, uE.F)();
      return (0, yE.jsx)(CE.V, {
        className: mE,
        ariaLabel: lE(XE ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: OE
        }),
        pressed: XE,
        analyticsClick: {
          id: "hud_layout.children",
          value: XE ? "close" : "open"
        },
        onClick: () => {
          pE(!XE)
        },
        children: (0, yE.jsx)(fE.d, {
          name: XE ? "angle-up" : "angle-down"
        })
      })
    }

    function vE(EE) {
      const mE = EE.closest("[data-hud-row]"),
        XE = null === mE || void 0 === mE ? void 0 : mE.querySelector(".HudElementRowName");
      mE && XE && function(EE, mE) {
        var XE;
        EE.contains(document.activeElement) && mE.focus({
          preventScroll: !0
        }), null === (XE = (0, gE.h)()) || void 0 === XE || XE.handOverPadFocus(EE, mE)
      }(mE, XE)
    }

    function nE() {
      const {
        t: EE
      } = (0, uE.F)();
      return (0, yE.jsx)(CE.V, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: EE => {
          vE(EE.currentTarget), IE.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: EE("hudLayout:fixJoystick")
      })
    }
    var VE = XE(1623),
      YE = XE(4989),
      kE = XE(5680),
      rE = XE(12787),
      ZE = XE(12789);
    const dE = 1.65,
      aE = .68,
      tE = 1,
      Em = 14,
      mm = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Xm = 5,
      um = ["Above", "Below", "Left", "Right"],
      Om = (EE, mE) => EE.left <= mE.left && EE.top <= mE.top && EE.right >= mE.right && EE.bottom >= mE.bottom;
    var pm = XE(4384),
      lm = XE(4396),
      Um = XE(6181),
      Dm = XE(460),
      qm = XE(2001),
      Cm = XE(12797),
      Im = XE(4292);
    const cm = EE => ({
      [WE.g]: EE
    });

    function Lm(EE) {
      let {
        id: mE,
        slot: XE,
        icon: uE,
        label: pE,
        hidden: lE,
        className: UE,
        face: qE
      } = EE;
      const CE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        qE && CE.current && (0, Cm.n)(CE.current, qE)
      }), [qE]), (0, yE.jsxs)("div", {
        className: DE()("TouchKeyHit", `TouchSlot${XE}`, UE, {
          HudPreviewGhost: lE.has(mE)
        }),
        ...cm(mE),
        children: [qE && (0, yE.jsx)("div", {
          ref: CE,
          className: DE()("TouchKey", {
            Labelled: qE.classList.contains("Labelled")
          })
        }), !qE && (0, yE.jsxs)("div", {
          className: DE()("TouchKey", {
            Labelled: void 0 !== pE
          }),
          children: [uE && (0, yE.jsx)(fE.d, {
            name: uE
          }), void 0 !== pE && (0, yE.jsx)("span", {
            className: "TouchKeyLabel",
            children: pE
          })]
        })]
      })
    }

    function Mm(EE) {
      let {
        item: mE,
        selected: XE
      } = EE;
      const uE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        uE.current && (0, Cm.n)(uE.current, mE)
      }), [mE]), (0, yE.jsx)("div", {
        ref: uE,
        className: DE()("InvenItem", {
          Selected: XE
        })
      })
    }
    const em = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function Am(EE) {
      let {
        id: mE,
        hidden: XE,
        parked: uE,
        unslotted: OE
      } = EE;
      return (0, yE.jsx)("div", {
        className: DE()("TopRightIcon", lm.q[mE], {
          HudPreviewGhost: XE.has(mE),
          [pm.d]: void 0 !== uE,
          [pm.f]: OE
        }),
        style: void 0 === uE ? void 0 : {
          "--parked": uE
        },
        children: (0, yE.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...cm(mE),
          children: (0, yE.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, yE.jsx)(fE.d, {
              name: em[mE]
            })
          })
        })
      })
    }

    function Pm(EE) {
      let {
        portraitPhone: mE,
        hidden: XE,
        moved: uE
      } = EE;
      const OE = [...zE.M].reverse(),
        pE = OE.filter((EE => XE.has(EE) && !uE.has(EE))),
        lE = (0, Im.e)();
      return (0, yE.jsx)("div", {
        className: DE()("TopRightIcons TouchInGame", {
          Column: mE
        }),
        children: OE.map((EE => {
          const mE = pE.indexOf(EE);
          return [(0, yE.jsx)(Am, {
            id: EE,
            hidden: XE,
            parked: mE < 0 ? void 0 : mE,
            unslotted: XE.has(EE) && uE.has(EE)
          }, EE), "settings" === EE && lE && (0, yE.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, yE.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, yE.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, yE.jsx)(fE.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function om(EE) {
      let {
        social: mE,
        hidden: XE,
        moved: uE
      } = EE;
      const OE = zE.ab.filter((EE => mE || "social" !== EE)),
        pE = OE.filter((EE => XE.has(EE) && !uE.has(EE)));
      return (0, yE.jsx)("div", {
        className: "LeftMenuButtons",
        ...cm("menuRow"),
        children: OE.map((EE => {
          const mE = pE.indexOf(EE);
          return (0, yE.jsxs)("div", {
            className: DE()("SecondaryButton LeftMenuButton", lm.q[EE], {
              HudPreviewGhost: XE.has(EE),
              [pm.d]: mE >= 0
            }),
            style: mE < 0 ? void 0 : {
              "--parked": mE
            },
            ...cm(EE),
            children: ["settings" === EE && (0, yE.jsx)(qm.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== EE && (0, yE.jsx)(fE.d, {
              name: em[EE]
            })]
          }, EE)
        }))
      })
    }

    function Jm() {
      return (0, yE.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, yE.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, yE.jsx)("div", {
            className: "SocialBar",
            children: (0, yE.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, yE.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, yE.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, yE.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, yE.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, yE.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, yE.jsx)(fE.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, yE.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, yE.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, yE.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, yE.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, yE.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, yE.jsx)(fE.d, {
                        name: "user"
                      })
                    })]
                  })]
                })
              })
            })
          })
        })
      })
    }
    const Tm = [{
      icon: "person-running",
      labelKey: "hudLayout:previewEffectSpeed",
      level: 2,
      leftMs: 45e3
    }, {
      icon: "angles-up",
      labelKey: "hudLayout:previewEffectJump",
      level: 1,
      leftMs: 9e4
    }, {
      icon: "paw",
      labelKey: "hudLayout:previewEffectBunnyHop",
      level: 3,
      leftMs: null
    }];

    function ym(EE) {
      let {
        ghost: mE
      } = EE;
      const {
        t: XE
      } = (0, uE.F)();
      return (0, yE.jsx)("div", {
        className: DE()("EffectInfosWrapper", {
          HudPreviewGhost: mE
        }),
        ...cm("effects"),
        children: Tm.map((EE => {
          let {
            icon: mE,
            labelKey: uE,
            level: OE,
            leftMs: pE
          } = EE;
          return (0, yE.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, yE.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, yE.jsx)(fE.d, {
                name: mE
              })
            }), (0, yE.jsxs)("div", {
              className: DE()("EffectInfoRightSide", {
                Untimed: null === pE
              }),
              children: [(0, yE.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, yE.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: XE(uE)
                }), OE > 1 && (0, yE.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Dm.v)(OE)
                })]
              }), null !== pE && (0, yE.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Dm.R)(pE)
              })]
            })]
          }, uE)
        }))
      })
    }
    var bm = XE(6925),
      Hm = XE(12805);
    const hm = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      jm = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      zm = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Qm = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Sm(EE) {
      let {
        presence: mE,
        portraitPhone: XE,
        hidden: OE,
        actionButtons: pE,
        joystickFixed: lE,
        keysAbove: UE,
        auraBar: CE,
        moved: IE,
        newHud: LE = !1
      } = EE;
      const {
        t: ME
      } = (0, uE.F)(), {
        faces: eE,
        items: AE
      } = mE, PE = EE => ({
        HudPreviewGhost: (0, WE.O)(EE, LE).some((EE => OE.has(EE)))
      }), oE = (0, yE.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, yE.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, yE.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, yE.jsx)("div", {
          className: "InGameHeaderGameName",
          children: ME("hudLayout:previewGameName")
        })]
      });
      return (0, yE.jsxs)("div", {
        className: DE()("InGameUi HudPreviewInGameUi", {
          [bm.c]: LE
        }),
        children: [LE && (0, yE.jsxs)("div", {
          className: Hm.p,
          children: [oE, (0, yE.jsx)(om, {
            social: cE.featureFlags.useSocialFeatures,
            hidden: OE,
            moved: IE
          })]
        }), !LE && (0, yE.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: oE
        }), (0, yE.jsx)("div", {
          className: "TopLeftElements",
          children: (0, yE.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, yE.jsxs)("div", {
              className: DE()("Chat", {
                MinTouchText: LE
              }),
              children: [(0, yE.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [ME("hudLayout:previewChatLine"), ME("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), ME("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((EE => (0, yE.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, yE.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, yE.jsx)("div", {
                      className: "IndividualText",
                      children: EE
                    })
                  })
                }, EE)))
              }), !LE && (0, yE.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, yE.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: DE()("ChatIconWrapper SmallTextLight", PE("chat")),
                  ...cm("chat"),
                  children: (0, yE.jsx)(fE.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, yE.jsx)("div", {
                  className: "QuickChat",
                  children: (0, yE.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: DE()("QuickChatIconWrapper SmallTextLight", PE("quickChat")),
                    ...cm("quickChat"),
                    children: (0, yE.jsx)(fE.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !LE && (0, yE.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, yE.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, yE.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, yE.jsx)("div", {
                className: "TopRightIconsContainer",
                ...cm("menu"),
                children: (0, yE.jsx)(Pm, {
                  portraitPhone: XE,
                  hidden: OE,
                  moved: IE
                })
              })
            }), cE.featureFlags.useSocialFeatures && (0, yE.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, yE.jsx)(Jm, {})
            })]
          })
        }), (0, yE.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, yE.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, yE.jsxs)("div", {
            className: "TouchInteractKey",
            ...cm("interact"),
            children: [(0, yE.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, yE.jsx)(fE.d, {
                name: "hand-back-point-up"
              })
            }), (0, yE.jsx)("div", {
              children: ME("hudLayout:previewInteract")
            })]
          })
        }), (0, yE.jsx)("div", {
          className: "BottomCentre",
          children: (0, yE.jsxs)("div", {
            className: "BottomElements",
            children: [(0, yE.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, yE.jsx)(ym, {
                ghost: OE.has("effects")
              })
            }), (0, yE.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, yE.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...cm("hotbar"),
                children: (0, yE.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, yE.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, yE.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, yE.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, yE.jsx)(fE.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), CE && (0, yE.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, yE.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, yE.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Um.g)("glint"),
                    alt: ""
                  }), (0, yE.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, yE.jsx)(qE.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, yE.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, yE.jsx)("div", {
                className: "HotBarRow",
                children: (0, yE.jsx)("div", {
                  className: DE()("HotBarContainer Touch", {
                    KeysAbove: UE
                  }),
                  children: (0, yE.jsxs)("div", {
                    className: "HotBar",
                    ...cm("hotbar"),
                    children: [(0, yE.jsxs)("div", {
                      className: DE()("TouchInventoryKeys", {
                        NoAuraBar: !CE
                      }),
                      children: [(0, yE.jsx)("div", {
                        className: DE()("TouchInventoryKey ShopKey", PE("shop"), {
                          Hidden: !mE.shop
                        }),
                        ...cm("shop"),
                        children: (0, yE.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, yE.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, yE.jsx)(fE.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, yE.jsx)("div", {
                        className: DE()("TouchInventoryKey BagKey", PE("bag"), {
                          Hidden: !mE.bag
                        }),
                        ...cm("bag"),
                        children: (0, yE.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, yE.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, yE.jsx)(fE.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, yE.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== AE && AE.map(((EE, mE) => (0, yE.jsx)(Mm, {
                        item: EE,
                        selected: EE.classList.contains("Selected")
                      }, mE))), null === AE && zm.map((EE => {
                        const mE = Qm[EE];
                        return (0, yE.jsx)("div", {
                          className: DE()("InvenItem", {
                            Selected: 0 === EE
                          }),
                          children: mE && (0, yE.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, yE.jsx)(fE.d, {
                              name: mE
                            })
                          })
                        }, EE)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, yE.jsx)("div", {
              className: "BottomRightElements",
              children: (0, yE.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== eE && Cm.h.map((EE => {
                  const mE = eE[EE];
                  return !mE && "U" === EE && pE && eE.A ? (0, yE.jsx)(Lm, {
                    id: "use",
                    slot: EE,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: OE
                  }, EE) : mE && (0, yE.jsx)(Lm, {
                    id: Cm.f[EE],
                    slot: EE,
                    face: mE,
                    className: hm[EE],
                    hidden: OE
                  }, EE)
                })), (0, Cm.r)(mE, pE).map((EE => (0, yE.jsx)(Lm, {
                  id: Cm.f[EE],
                  slot: EE,
                  icon: jm[EE].icon,
                  label: ME(jm[EE].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: OE
                }, EE))), null === eE && (0, yE.jsxs)(yE.Fragment, {
                  children: [(0, yE.jsx)(Lm, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: OE
                  }), (0, yE.jsx)(Lm, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: OE
                  }), pE && (0, yE.jsxs)(yE.Fragment, {
                    children: [(0, yE.jsx)(Lm, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: OE
                    }), (0, yE.jsx)(Lm, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: OE
                    })]
                  }), (0, Cm.k)(pE).map((EE => (0, yE.jsx)(Lm, {
                    id: Cm.f[EE],
                    slot: EE,
                    icon: jm[EE].icon,
                    label: ME(jm[EE].labelKey),
                    hidden: OE
                  }, EE))), (0, yE.jsx)(Lm, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: OE
                  }), (0, yE.jsx)(Lm, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: OE
                  }), (0, yE.jsx)(Lm, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: OE
                  })]
                })]
              })
            })]
          })
        }), (0, yE.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, yE.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, yE.jsxs)("div", {
              className: DE()("Joystick Resting HudPreviewJoystick", {
                Floating: !lE
              }),
              ...cm("joystick"),
              children: [(0, yE.jsx)("div", {
                className: "JoystickBase"
              }), (0, yE.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), mE.sprint && (0, yE.jsx)("div", {
            className: DE()("TouchSprintHit", PE("sprint"), {
              AtHome: !lE
            }),
            ...cm("sprint"),
            children: (0, yE.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, yE.jsx)(fE.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var im = XE(1433),
      sm = XE(6919),
      Rm = XE(6929);
    const Bm = "HudPreviewDoc",
      fm = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Km = new Set([Bm, ...Object.values(fm), ...Object.values(Rm.c)]),
      gm = new Set(zE.B.map(lm.E)),
      Wm = new Set(lm.e),
      xm = 'style, link[rel="stylesheet"]';

    function Nm(EE, mE, XE, uE) {
      const OE = new Map,
        pE = new Set,
        lE = new URL(EE.baseURI).origin,
        UE = mE => {
          var XE;
          if ("LINK" !== mE.nodeName) return !0;
          const uE = null === (XE = mE.getAttribute("href")) || void 0 === XE ? void 0 : XE.trim();
          if (!uE) return !1;
          try {
            return new URL(uE, EE.baseURI).origin === lE
          } catch {
            return !1
          }
        };
      let DE = null;
      const qE = () => {
          DE !== (0 === pE.size) && (DE = 0 === pE.size, null === uE || void 0 === uE || uE(DE))
        },
        CE = EE => {
          const mE = EE.cloneNode(!0);
          if ("LINK" === mE.tagName) {
            pE.add(mE);
            const EE = () => {
              pE.delete(mE), qE()
            };
            mE.addEventListener("load", EE), mE.addEventListener("error", EE), XE && mE.addEventListener("load", XE)
          }
          return mE
        },
        IE = () => {
          const uE = function(EE) {
              const mE = [...EE.body.children].filter((EE => EE.matches(xm)));
              return [...EE.head.querySelectorAll(xm), ...mE]
            }(EE).filter(UE),
            lE = new Set(uE);
          for (const [EE, mE] of OE) lE.has(EE) || (mE.remove(), OE.delete(EE), pE.delete(mE));
          let DE = null;
          for (let EE = uE.length - 1; EE >= 0; EE--) {
            const pE = uE[EE];
            let lE = OE.get(pE);
            lE ? "STYLE" === pE.tagName && lE.textContent !== pE.textContent && (lE.textContent = pE.textContent, null === XE || void 0 === XE || XE()) : (lE = CE(pE), OE.set(pE, lE), mE.head.insertBefore(lE, DE)), DE = lE
          }
          qE()
        };
      IE();
      const cE = new MutationObserver(IE);
      return cE.observe(EE.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), cE.observe(EE.body, {
        childList: !0
      }), () => {
        cE.disconnect()
      }
    }

    function Fm(EE, mE, XE) {
      const uE = [...EE.documentElement.classList].filter((EE => !Km.has(EE) && !Wm.has(EE))),
        OE = [...mE.documentElement.classList].filter((EE => Wm.has(EE))),
        pE = [Bm, fm.hotbar, fm.hasShop, fm.hasBag, ...Object.values(Rm.c)];
      "above" === XE ? pE.push(fm.keysAbove) : "bagOnly" === XE && pE.push(fm.bagOnly), mE.documentElement.className = [...uE, ...pE, ...OE].join(" ")
    }
    const wm = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      Gm = Object.values(Rm.g);

    function nm(EE, mE, XE, uE, OE) {
      let pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const lE = (0, zE.F)(XE, uE, "joystick"),
        UE = (0, lm.F)((0, lm.R)(XE, uE, OE), uE),
        DE = UE.classes.filter((EE => !gm.has(EE))),
        qE = mE.documentElement,
        CE = XE.hudLayouts[uE].hudSafe,
        IE = (0, lm.K)(CE, window.innerWidth, window.innerHeight, Vm(), CE ? (0, lm.U)(mE) : 0);
      (0, lm.Y)({
        ...UE,
        classes: DE
      }, {
        vars: qE,
        safe: qE,
        classes: qE
      }), qE.style.setProperty("--preview-joystick-shift-left", `${IE[3]}px`), qE.style.setProperty("--preview-joystick-shift-bottom", `${IE[2]}px`), qE.style.setProperty("--preview-joystick-scale", String(lE[2])), (0, sm.e)(qE, mE, XE, uE, pE);
      for (const cE of wm) qE.style.setProperty(cE, EE.documentElement.style.getPropertyValue(cE) || "0px");
      for (const cE of Gm) qE.style.setProperty(cE, EE.documentElement.style.getPropertyValue(cE))
    }

    function Vm() {
      return (0, lm.Q)(IE.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Ym(EE) {
      return (0, lm.y)(Vm(), (0, lm.U)(EE))
    }

    function km(EE, mE, XE) {
      const uE = EE.documentElement.style,
        OE = (0, lm.O)(mE),
        pE = uE.getPropertyValue(OE);
      try {
        return XE((EE => {
          uE.setProperty(OE, String(EE))
        }))
      } finally {
        "" === pE ? uE.removeProperty(OE) : uE.setProperty(OE, pE)
      }
    }

    function rm(EE, mE) {
      const [XE, uE] = km(EE, "hotbar", (mE => {
        const XE = XE => {
          var uE, OE;
          return mE(XE), null !== (uE = null === (OE = EE.querySelector(".HotBarGameItemsContainer")) || void 0 === OE ? void 0 : OE.getBoundingClientRect().width) && void 0 !== uE ? uE : 0
        };
        return [XE(1), XE(zE.k)]
      }));
      return XE <= 0 ? zE.k : Math.min(zE.k, Math.max(1, Math.floor(uE / XE / mE + 1e-6) * mE))
    }
    const Zm = 3,
      dm = .5,
      am = EE => EE.right - EE.left;
    const tm = (EE, mE) => Math.abs((0, rE.e)(EE).x - (0, rE.e)(mE).x) + Math.abs((0, rE.e)(EE).y - (0, rE.e)(mE).y) + Math.abs(am(EE) - am(mE));

    function EX(EE, mE, XE, uE, OE) {
      let {
        canKeep: pE = () => !0,
        passes: lE = Zm,
        before: UE
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const DE = mE.hudLayouts[XE].hudLocked.filter(pE);
      if (0 === DE.length) return mE;
      const qE = [...WE.e].filter((uE => !DE.includes(uE) && (0, zE.F)(EE, XE, uE).join() === (0, zE.F)(mE, XE, uE).join())),
        CE = EE => {
          const mE = (0, rE.H)(qE.flatMap((mE => EE[mE] ? [EE[mE]] : [])));
          return {
            ...EE,
            cluster: null !== mE && void 0 !== mE ? mE : void 0
          }
        };
      let IE = null;
      const cE = EE => {
          IE = EE;
          const mE = OE(EE);
          return mE && {
            ...mE,
            boxes: CE(mE.boxes)
          }
        },
        LE = UE ? {
          ...UE,
          boxes: CE(UE.boxes)
        } : cE(EE),
        ME = LE && cE(mE);
      if (!LE || !ME) return mE;
      const eE = LE.boxes;
      let AE = ME.boxes;
      const PE = LE.keysAbove !== ME.keysAbove,
        oE = PE || Boolean(LE.shopAlone) !== Boolean(ME.shopAlone),
        JE = new Set(DE.filter((EE => !(0, WE.D)(EE) || !("bag" === EE ? PE : oE))));
      let TE = mE;
      for (let HE = 0; HE < lE && JE.size > 0; HE++) {
        var yE, bE;
        const EE = new Map;
        for (const mE of JE) {
          const OE = eE[mE],
            pE = AE[mE],
            lE = OE && pE ? mX((0, zE.F)(TE, XE, mE), OE, pE, uE) : null;
          lE ? EE.set(mE, lE) : JE.delete(mE)
        }
        if (0 === EE.size) break;
        let OE = TE;
        for (const [mE, uE] of EE) OE = (0, zE.wb)(OE, XE, mE, uE);
        const pE = null === (yE = cE(OE)) || void 0 === yE ? void 0 : yE.boxes;
        if (!pE) return mE;
        let lE = TE;
        for (const [mE, uE] of EE) {
          const EE = pE[mE];
          EE && tm(eE[mE], EE) < tm(eE[mE], AE[mE]) - dm ? lE = (0, zE.wb)(lE, XE, mE, uE) : JE.delete(mE)
        }
        if (lE === TE) break;
        const UE = [...EE.keys()].every((EE => JE.has(EE)));
        TE = UE ? OE : lE;
        const DE = UE ? pE : null === (bE = cE(TE)) || void 0 === bE ? void 0 : bE.boxes;
        if (!DE) return mE;
        AE = DE
      }
      return IE !== TE && OE(TE), TE
    }

    function mX(EE, mE, XE, uE) {
      let [OE, pE, lE] = EE;
      const UE = {};
      am(XE) > 0 && Math.abs(am(mE) - am(XE)) > dm && (UE.scale = Math.max(zE.l, Math.min(zE.k, lE * am(mE) / am(XE))));
      const DE = (0, rE.e)(mE).x - (0, rE.e)(XE).x,
        qE = (0, rE.e)(mE).y - (0, rE.e)(XE).y;
      return (Math.abs(DE) > dm || Math.abs(qE) > dm) && (UE.dx = OE + DE / uE.width, UE.dy = pE + qE / uE.height), void 0 === UE.scale && void 0 === UE.dx ? null : UE
    }
    const XX = 40,
      uX = 5,
      OX = 6,
      pX = XX / 2,
      lX = 8;
    let UX = 0;

    function DX() {
      return UX > 0
    }
    const qX = EE => 0 === EE.dx && 0 === EE.dy,
      CX = .001,
      IX = EE => Math.abs(EE.dx) >= 5e-4 || Math.abs(EE.dy) >= 5e-4 ? EE : {
        dx: EE.dx,
        dy: EE.dy < 0 ? -.001 : CX
      };

    function cX(EE) {
      let {
        preview: mE,
        stageRef: XE,
        ringRef: uE,
        centreLineRef: pE,
        snapCentre: lE,
        ready: UE,
        measure: DE,
        k: qE,
        viewport: CE,
        boxes: IE,
        pieces: cE,
        selected: LE,
        insets: ME,
        layout: eE,
        canMove: AE,
        onSelect: PE,
        onMove: oE,
        newHud: JE = !1
      } = EE;
      const TE = (0, OE.useRef)(null),
        yE = (0, OE.useCallback)((() => null !== TE.current), []),
        bE = (EE, mE) => {
          if (!mE) return null;
          const XE = (0, rE.e)(EE.origin),
            uE = (0, rE.e)(mE),
            OE = (EE.to.dx - EE.from.dx) * CE.width,
            pE = (EE.to.dy - EE.from.dy) * CE.height,
            lE = mE.right - mE.left,
            UE = mE.bottom - mE.top;
          return {
            skew: {
              x: uE.x - XE.x - OE,
              y: uE.y - XE.y - pE
            },
            box: {
              left: XE.x - lE / 2,
              top: XE.y - UE / 2,
              right: XE.x + lE / 2,
              bottom: XE.y + UE / 2
            }
          }
        },
        HE = (EE, XE) => {
          var OE;
          const lE = TE.current;
          if (!lE || lE.pointerId !== EE.pointerId) return;
          TE.current = null, null === (OE = pE.current) || void 0 === OE || OE.classList.remove("Shown", "Snapped");
          const UE = uE.current;
          if (UE && null !== lE.ringStyle && UE.setAttribute("style", lE.ringStyle), XE && lE.moved) {
            const EE = qX(lE.to) ? null : DE(lE.id),
              mE = EE ? (0, rE.E)(EE, (0, rE.D)(CE.width, CE.height, ME)) : {
                x: 0,
                y: 0
              },
              XE = {
                dx: lE.to.dx + mE.x / CE.width,
                dy: lE.to.dy + mE.y / CE.height
              },
              uE = qX(lE.to) ? XE : IX(XE);
            oE(lE.id, uE.dx, uE.dy)
          } else mE(lE.id, null), XE && lE.tapPick && PE(lE.tapPick)
        };
      return {
        busy: yE,
        handlers: {
          onPointerDown: EE => {
            var mE;
            if (!UE || TE.current || !EE.target.closest(".HudPreviewHandle")) return;
            const uE = XE.current.getBoundingClientRect(),
              OE = {
                x: (EE.clientX - uE.left) / qE,
                y: (EE.clientY - uE.top) / qE
              },
              pE = (0, rE.y)(OE, cE, XX / qE),
              lE = null !== LE ? WE.s.get(LE) : void 0,
              DE = void 0 !== lE && null !== (0, rE.y)(OE, cE.filter((EE => {
                let {
                  id: mE
                } = EE;
                return lE.has(mE)
              })), XX / qE),
              CE = null !== LE && (0, zE.$)(LE) ? IE[LE] : void 0,
              ME = void 0 !== CE && (0, rE.g)(CE, OE) && (pE === LE || null !== pE && (0, pm.v)(pE, eE.hudElements[pE], JE)),
              oE = DE || ME ? LE : null,
              yE = null !== oE,
              bE = null !== oE && void 0 !== oE ? oE : pE;
            if (!bE) return;
            if (function(EE) {
                UX++;
                const mE = XE => {
                  XE.pointerId === EE && (UX = Math.max(0, UX - 1), window.removeEventListener("pointerup", mE, !0), window.removeEventListener("pointercancel", mE, !0))
                };
                window.addEventListener("pointerup", mE, !0), window.addEventListener("pointercancel", mE, !0)
              }(EE.pointerId), !AE(bE)) return void PE(yE && pE ? pE : bE);
            PE(bE);
            const [HE, hE] = null !== (mE = eE.hudElements[bE]) && void 0 !== mE ? mE : [0, 0], jE = {
              dx: HE,
              dy: hE
            }, QE = {
              skew: {
                x: 0,
                y: 0
              },
              box: IE[bE]
            };
            TE.current = {
              id: bE,
              pointerId: EE.pointerId,
              startX: EE.clientX,
              startY: EE.clientY,
              origin: IE[bE],
              from: jE,
              to: jE,
              moved: !1,
              home: qX(jE) ? {
                centre: (0, rE.e)(IE[bE]),
                anchor: QE
              } : null,
              away: qX(jE) ? null : QE,
              anchor: QE,
              ringStyle: null,
              tapPick: yE ? pE : null
            }, EE.currentTarget.setPointerCapture(EE.pointerId)
          },
          onPointerMove: EE => {
            const XE = TE.current;
            if (!XE || XE.pointerId !== EE.pointerId) return;
            const OE = EE.clientX - XE.startX,
              UE = EE.clientY - XE.startY;
            if (!XE.moved && Math.hypot(OE, UE) < uX) return;
            const IE = !XE.moved;
            var cE, LE;
            (XE.moved = !0, IE) && (XE.ringStyle = null !== (cE = null === (LE = uE.current) || void 0 === LE ? void 0 : LE.getAttribute("style")) && void 0 !== cE ? cE : null);
            const eE = (0, rE.D)(CE.width, CE.height, ME);
            if (!XE.home) {
              var AE;
              XE.to = {
                dx: 0,
                dy: 0
              }, mE(XE.id, XE.to);
              const EE = DE(XE.id),
                uE = null !== (AE = bE(XE, EE)) && void 0 !== AE ? AE : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: XE.origin
                },
                OE = (0, rE.e)(XE.origin);
              XE.home = {
                centre: EE ? (0, rE.e)(EE) : {
                  x: OE.x - XE.from.dx * CE.width,
                  y: OE.y - XE.from.dy * CE.height
                },
                anchor: uE
              }
            }
            const PE = XE.home;
            let oE = !1;
            const yE = EE => {
                oE = !1;
                let uE = (0, rE.o)(EE.box, OE / qE, UE / qE, eE);
                const pE = CE.width / 2;
                if (lE && Math.abs((0, rE.e)(XE.origin).x + uE.x - pE) <= lX / qE) {
                  const mE = pE - (0, rE.e)(XE.origin).x,
                    OE = (0, rE.o)(EE.box, mE, uE.y, eE);
                  oE = Math.abs(OE.x - mE) < .01, oE && (uE = OE)
                }
                const DE = (0, rE.v)(XE.from, uE.x - EE.skew.x, uE.y - EE.skew.y, CE.width, CE.height);
                XE.to = IX(DE), XE.anchor = EE, mE(XE.id, XE.to)
              },
              HE = (0, rE.o)(PE.anchor.box, OE / qE, UE / qE, eE),
              hE = pE.current,
              jE = (0, rE.e)(XE.origin),
              QE = ((0, zE.Z)(XE.id, JE) ? pX : OX) / qE;
            if (Math.abs(jE.x + HE.x - PE.centre.x) <= QE && Math.abs(jE.y + HE.y - PE.centre.y) <= QE) XE.to = {
              dx: 0,
              dy: 0
            }, XE.anchor = PE.anchor, oE = lE && Math.abs(PE.centre.x - CE.width / 2) < 1, mE(XE.id, XE.to);
            else if (XE.away) yE(XE.away);
            else {
              var SE;
              yE(PE.anchor), XE.away = null !== (SE = bE(XE, DE(XE.id))) && void 0 !== SE ? SE : PE.anchor, yE(XE.away)
            }
            null === hE || void 0 === hE || hE.classList.add("Shown"), null === hE || void 0 === hE || hE.classList.toggle("Snapped", oE), (EE => {
              const mE = uE.current;
              if (mE) {
                const {
                  skew: XE,
                  box: uE
                } = EE.anchor;
                mE.style.left = uE.left * qE + "px", mE.style.top = uE.top * qE + "px", mE.style.width = (uE.right - uE.left) * qE + "px", mE.style.height = (uE.bottom - uE.top) * qE + "px", mE.style.translate = `${((EE.to.dx-EE.from.dx)*CE.width+XE.x)*qE}px ${((EE.to.dy-EE.from.dy)*CE.height+XE.y)*qE}px`
              }
            })(XE)
          },
          onPointerUp: EE => {
            HE(EE, !0)
          },
          onPointerCancel: EE => {
            HE(EE, !1)
          }
        }
      }
    }
    var LX = XE(10185),
      MX = XE(12814),
      eX = XE(12833),
      AX = XE(12839),
      PX = XE(12841);
    const oX = "<!DOCTYPE html><html><head></head><body></body></html>";

    function JX(EE) {
      return EE.map((EE => {
        let {
          id: mE,
          box: XE
        } = EE;
        return `${mE}:${XE.left},${XE.top},${XE.right},${XE.bottom}`
      })).join(";")
    }

    function TX(EE) {
      const mE = [],
        XE = mE => (0, zE.Z)(mE) && !EE.documentElement.classList.contains((0, lm.I)(mE));
      for (const UE of EE.querySelectorAll(`[${WE.g}]`)) {
        if (UE.matches(".TouchInventoryKey.Hidden")) continue;
        const EE = XE(UE.getAttribute(WE.g)) ? UE.querySelector(".ScaleOnHover") : null,
          uE = (null !== EE && void 0 !== EE ? EE : UE).getBoundingClientRect();
        (uE.width > 0 || uE.height > 0) && mE.push({
          id: UE.getAttribute(WE.g),
          box: (0, rE.j)(uE)
        })
      }
      const uE = EE => (0, rE.H)(mE.filter((mE => {
          let {
            id: XE
          } = mE;
          return EE(XE)
        })).map((EE => {
          let {
            box: mE
          } = EE;
          return mE
        }))),
        OE = {};
      for (const UE of new Set(mE.map((EE => EE.id)))) OE[UE] = uE((EE => EE === UE));
      for (const [UE, DE] of WE.s) {
        const EE = uE((EE => DE.has(EE)));
        EE && (OE[UE] = EE)
      }
      const pE = EE.querySelector(".TouchInventoryKeys"),
        lE = pE ? (0, rE.j)(pE.getBoundingClientRect()) : null;
      return {
        boxes: OE,
        pieces: mE,
        pairHome: lE
      }
    }

    function yX(EE, mE, XE) {
      const uE = mE.right - mE.left,
        OE = mE.bottom - mE.top;
      return km(EE, "cluster", (mE => {
        const pE = XE => {
            mE(XE);
            const uE = [...EE.querySelectorAll(`[${WE.g}]:not(.HudPreviewGhost)`)].filter((EE => WE.e.has(EE.getAttribute(WE.g)))).map((EE => (0, rE.j)(EE.getBoundingClientRect()))),
              OE = (0, rE.H)(uE);
            return OE ? {
              w: OE.right - OE.left,
              h: OE.bottom - OE.top
            } : null
          },
          lE = EE => !EE || EE.w <= uE && EE.h <= OE,
          UE = pE(1),
          DE = pE(zE.k);
        if (!UE || lE(DE)) return zE.k;
        const qE = (EE, mE, XE) => mE > EE ? 1 + (XE - EE) * (zE.k - 1) / (mE - EE) : zE.k;
        let CE = Math.floor(Math.min(zE.k, qE(UE.w, DE.w, uE), qE(UE.h, DE.h, OE)) / XE + 1e-6) * XE;
        for (; CE > 1 && !lE(pE(CE));) CE = Math.round(100 * (CE - XE)) / 100;
        return Math.max(1, CE)
      }))
    }

    function bX(EE) {
      Fm(document, EE, "ends");
      const mE = (0, PX.c)(EE);
      return Fm(document, EE, mE), (0, eX.e)(EE, {
        inGame: !1
      }), mE
    }

    function HX(EE) {
      return "above" === bX(EE)
    }

    function hX(EE) {
      const mE = EE.querySelector(".TouchInventoryKey.ShopKey");
      return null !== mE && "1" === getComputedStyle(mE).getPropertyValue("--touch-shop-above").trim()
    }

    function jX(EE, mE) {
      let {
        layout: XE,
        orientation: uE,
        viewport: pE,
        replicaKey: lE,
        joystickFixed: UE,
        newHud: DE = !1,
        busy: qE
      } = mE;
      const [CE, IE] = (0, OE.useState)(null), [cE, LE] = (0, OE.useState)({
        boxes: {},
        pieces: []
      }), [ME, eE] = (0, OE.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [AE, PE] = (0, OE.useState)("ends"), [oE, JE] = (0, OE.useState)(!1), [TE, yE] = (0, OE.useState)(!1), bE = (0, OE.useCallback)((EE => {
        JE(EE), EE && yE(!0)
      }), []), HE = XE.hudLayouts[uE].hudSafe;
      (0, OE.useLayoutEffect)((() => function(EE, mE) {
        const XE = EE.contentDocument;
        try {
          XE.open(), XE.write(oX), XE.close()
        } catch {
          const XE = () => {
            const uE = EE.contentDocument;
            "about:srcdoc" === (null === uE || void 0 === uE ? void 0 : uE.URL) && "complete" === uE.readyState && (EE.removeEventListener("load", XE), mE(uE))
          };
          return EE.addEventListener("load", XE), EE.srcdoc = oX, () => {
            EE.removeEventListener("load", XE)
          }
        }
        return mE(XE), () => {}
      }(EE.current, IE)), [EE]);
      const hE = (0, OE.useCallback)((() => {
          CE && ((0, pm.y)(CE), function(EE) {
            const mE = EE.querySelector(`.${Hm.p}`),
              XE = mE ? `${mE.offsetHeight}px` : "",
              uE = EE.documentElement.style;
            uE.getPropertyValue(Hm.j) !== XE && uE.setProperty(Hm.j, XE)
          }(CE), LE(TX(CE)), eE(function(EE, mE) {
            const XE = Ym(EE),
              [uE, OE, pE, lE] = mE ? (0, lm.B)(mE, window.innerWidth, window.innerHeight, XE) : XE;
            return {
              top: uE,
              right: OE,
              bottom: pE,
              left: lE
            }
          }(CE, HE)))
        }), [CE, HE]),
        jE = (0, OE.useCallback)((() => {
          CE && PE(bX(CE))
        }), [CE]),
        zE = (0, OE.useRef)((() => {}));
      return zE.current = () => {
        jE(), qE() || hE()
      }, (0, OE.useLayoutEffect)((() => {
        if (CE) return Nm(document, CE, (() => {
          zE.current()
        }), bE)
      }), [CE, bE]), (0, OE.useLayoutEffect)(jE, [jE, pE]), (0, OE.useLayoutEffect)((() => {
        CE && (Fm(document, CE, AE), nm(document, CE, XE, uE, UE, DE), jE(), hE())
      }), [CE, XE, uE, AE, lE, UE, DE, pE, hE, jE]), (0, OE.useEffect)((() => {
        var EE;
        if (!CE) return;
        const mE = new ResizeObserver((() => {
          qE() || hE()
        }));
        for (const XE of CE.querySelectorAll(`[${WE.g}]`)) mE.observe(XE);
        return null === (EE = CE.fonts) || void 0 === EE || EE.ready.then(hE), () => {
          mE.disconnect()
        }
      }), [CE, hE, qE, lE]), {
        doc: CE,
        boxes: cE.boxes,
        pieces: cE.pieces,
        insets: ME,
        keysAbove: "above" === AE,
        ready: oE,
        settled: TE
      }
    }
    const zX = 250;

    function QX(EE) {
      var mE;
      const {
        layout: XE,
        orientation: pE,
        selected: lE,
        onSelect: UE,
        onMove: qE,
        canMove: CE,
        actionButtons: IE,
        joystickFixed: cE,
        presence: LE,
        keyNames: ME,
        maxHeight: AE,
        apiRef: PE,
        newHud: oE
      } = EE, {
        t: JE
      } = (0, uE.F)(), TE = function() {
        const [EE, mE] = (0, YE.b)();
        return (0, OE.useMemo)((() => ({
          width: EE,
          height: mE
        })), [EE, mE])
      }(), bE = (null !== (mE = (0, eE.d)("maxAuraLevel")) && void 0 !== mE ? mE : 0) > 0, HE = XE.hudLayouts[pE], hE = (0, OE.useRef)(null), jE = (0, OE.useRef)(null), QE = (0, OE.useRef)(null), SE = (0, OE.useRef)(null), iE = (0, OE.useRef)(null), sE = (0, OE.useRef)(null), BE = (0, kE.d)(hE).width, KE = BE > 0 ? (0, rE.A)(BE, TE.width, TE.height, AE) : 0, gE = (0, OE.useRef)((() => !1)), xE = (0, OE.useCallback)((() => gE.current()), []), NE = `${IE}:${cE}:${bE}:${oE}`, {
        doc: FE,
        boxes: wE,
        pieces: GE,
        insets: vE,
        keysAbove: nE,
        ready: VE,
        settled: Um
      } = jX(QE, {
        layout: XE,
        orientation: pE,
        viewport: TE,
        replicaKey: NE,
        joystickFixed: cE,
        newHud: oE,
        busy: xE
      }), Dm = (0, OE.useCallback)((function(EE) {
        FE && function(EE, mE, XE, uE, OE) {
          nm(document, EE, mE, XE, uE, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === OE ? HX(EE) : ("bag" !== OE && "inventory" !== OE && "hotbar" !== OE || (0, MX.d)(EE), (0, AX.q)(EE))
        }(FE, EE, pE, cE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, oE)
      }), [FE, pE, cE, oE]), qm = (0, OE.useCallback)((EE => {
        if (!FE || !Um) return null;
        Dm(EE);
        const mE = HX(FE),
          XE = function(EE, mE) {
            let {
              boxes: XE,
              pieces: uE,
              pairHome: OE
            } = EE;
            const pE = uE.find((EE => WE.o.has(EE.id)));
            if (!pE || !OE) return XE;
            const lE = (0, rE.e)(OE),
              UE = mE(pE.id),
              DE = am(pE.box) / UE / 2,
              qE = (pE.box.bottom - pE.box.top) / UE / 2;
            return {
              ...XE,
              inventory: {
                left: lE.x - DE,
                top: lE.y - qE,
                right: lE.x + DE,
                bottom: lE.y + qE
              }
            }
          }(TX(FE), (mE => (0, zE.F)(EE, pE, mE)[2]));
        return {
          boxes: XE,
          keysAbove: mE,
          shopAlone: hX(FE)
        }
      }), [FE, Um, Dm, pE]), Cm = (0, OE.useRef)(null), Im = (0, OE.useRef)(null), cm = (0, OE.useRef)(XE);
      cm.current = XE;
      const Lm = (0, OE.useCallback)((() => {
        null !== Cm.current && (cancelAnimationFrame(Cm.current), Cm.current = null)
      }), []);
      (0, OE.useEffect)((() => Lm), [XE, Lm]);
      const Mm = (0, OE.useRef)(-1 / 0),
        {
          lockable: em
        } = EE,
        Am = (0, OE.useCallback)((function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Dm(EE, mE), Mm.current = performance.now(), !Um || 0 === XE.hudLayouts[pE].hudLocked.length) return;
          const uE = XE;
          Lm(), Cm.current = requestAnimationFrame((() => {
            var XE;
            if (Cm.current = null, cm.current !== uE) return;
            const OE = (null === (XE = Im.current) || void 0 === XE ? void 0 : XE.from) === uE ? Im.current.measured : qm(uE);
            OE && (Im.current = {
              from: uE,
              measured: OE
            }), Dm(OE ? EX(uE, EE, pE, TE, qm, {
              canKeep: em,
              passes: 1,
              before: OE
            }) : EE, mE)
          }))
        }), [Dm, Um, XE, pE, TE, qm, em, Lm]),
        Pm = cX({
          preview: (EE, mE) => {
            mE ? Am((0, zE.wb)(XE, pE, EE, mE), EE) : (Lm(), Dm(XE, EE))
          },
          stageRef: jE,
          ringRef: SE,
          centreLineRef: iE,
          snapCentre: XE.hudSnapCentre,
          ready: Um,
          measure: EE => {
            const mE = FE && VE ? TX(FE).boxes[EE] : void 0;
            return mE && (0, rE.l)(mE, TE.width, TE.height) ? mE : null
          },
          k: KE,
          viewport: TE,
          boxes: wE,
          pieces: GE,
          selected: lE,
          insets: vE,
          layout: HE,
          canMove: CE,
          onSelect: UE,
          onMove: (EE, mE, XE) => {
            Lm(), qE(EE, mE, XE)
          },
          newHud: oE
        });
      (0, OE.useLayoutEffect)((() => {
        gE.current = Pm.busy
      }), [Pm.busy]);
      const om = (0, OE.useRef)([]),
        Jm = (0, OE.useRef)(HE.hudElements);
      (0, OE.useEffect)((() => {
        for (const OE of Object.keys(HE.hudElements)) {
          var EE, mE, XE, uE;
          (null !== (EE = null === (mE = HE.hudElements[OE]) || void 0 === mE ? void 0 : mE[2]) && void 0 !== EE ? EE : 1) > (null !== (XE = null === (uE = Jm.current[OE]) || void 0 === uE ? void 0 : uE[2]) && void 0 !== XE ? XE : 1) && CE(OE) && !(0, pm.v)(OE, HE.hudElements[OE], oE) && om.current.push(...(0, WE.L)(OE, nE, CE))
        }
        Jm.current = HE.hudElements
      }), [HE.hudElements, CE, nE, oE]), (0, OE.useEffect)((() => {
        if (!VE) return;
        const EE = (0, rE.D)(TE.width, TE.height, vE);
        for (const XE of (0, WE.H)(om.current.splice(0), wE, EE, CE)) {
          const uE = wE[XE];
          if (!uE || Pm.busy() || !(0, rE.l)(uE, TE.width, TE.height)) continue;
          const OE = (0, rE.E)(uE, EE);
          if (0 !== OE.x || 0 !== OE.y) {
            var mE;
            const [EE, uE] = null !== (mE = HE.hudElements[XE]) && void 0 !== mE ? mE : [0, 0];
            qE(XE, EE + OE.x / TE.width, uE + OE.y / TE.height, !0)
          }
        }
      }), [wE, VE]), (0, OE.useImperativeHandle)(PE, (() => ({
        setScale: (EE, mE) => {
          Am((0, zE.wb)(XE, pE, EE, {
            scale: mE
          }))
        },
        setKeyStyle: EE => {
          Dm({
            ...XE,
            ...EE
          })
        },
        keepLocks: (EE, mE) => (Lm(), EX(EE, mE, pE, TE, qm, {
          canKeep: em
        })),
        setSafe: EE => {
          const mE = (0, lm.B)(EE, TE.width, TE.height, Ym(null !== FE && void 0 !== FE ? FE : document));
          Am((0, zE.zb)(XE, pE, EE)), sE.current && (sE.current.style.inset = mE.map((EE => EE * KE + "px")).join(" "))
        }
      })), [Dm, Am, qm, Lm, em, FE, XE, pE, TE, KE]);
      const Tm = (0, zE.t)(HE.hudElements),
        ym = lE ? wE[lE] : void 0,
        bm = lE ? (0, WE.C)(lE, IE, JE, ME) : "",
        Hm = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        hm = lE && ym ? function(EE, mE, XE, uE, OE, pE, lE) {
          var UE;
          let DE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const qE = (mE.left + mE.right) / 2,
            CE = (mE.top + mE.bottom) / 2,
            IE = ([...XE].reduce(((EE, mE) => EE + (mm.test(mE) ? tE : aE)), 0) * lE + Em) / OE,
            cE = dE * lE / OE,
            LE = Xm / OE,
            ME = {
              Above: {
                left: qE - IE / 2,
                top: mE.top - LE - cE,
                right: qE + IE / 2,
                bottom: mE.top - LE
              },
              Below: {
                left: qE - IE / 2,
                top: mE.bottom + LE,
                right: qE + IE / 2,
                bottom: mE.bottom + LE + cE
              },
              Left: {
                left: mE.left - LE - IE,
                top: CE - cE / 2,
                right: mE.left - LE,
                bottom: CE + cE / 2
              },
              Right: {
                left: mE.right + LE,
                top: CE - cE / 2,
                right: mE.right + LE + IE,
                bottom: CE + cE / 2
              }
            },
            eE = (0, WE.t)(EE, DE),
            AE = uE.filter((XE => {
              let {
                id: uE,
                box: OE
              } = XE;
              return uE !== EE && !(eE.includes(uE) && Om(OE, mE))
            }));
          return null !== (UE = um.find((EE => {
            const mE = ME[EE];
            return mE.left >= 0 && mE.top >= 0 && mE.right <= pE.width && mE.bottom <= pE.height && !AE.some((EE => {
              let {
                box: XE
              } = EE;
              return (0, rE.n)(mE, XE, 0)
            }))
          }))) && void 0 !== UE ? UE : null
        }(lE, ym, bm, GE, KE, TE, Hm, oE) : null,
        jm = lE ? (0, ZE.i)(lE, GE, HE, oE) : [],
        zm = new Set((0, pm.s)(HE.hudElements, oE)),
        Qm = jm.join(),
        sm = (0, OE.useRef)(EE.onReady);
      sm.current = EE.onReady, (0, OE.useEffect)((() => {
        var EE;
        null === (EE = sm.current) || void 0 === EE || EE.call(sm, Um)
      }), [Um]);
      const Rm = (0, OE.useRef)(EE.onMeasured);
      (0, OE.useLayoutEffect)((() => {
        Rm.current = EE.onMeasured
      }));
      const Bm = (0, OE.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        fm = [JX(GE), TE.width, TE.height, vE.top, vE.right, vE.bottom, vE.left, VE, NE].join("|");
      (0, OE.useEffect)((() => {
        const EE = Qm ? Qm.split(",") : [],
          mE = () => {
            var mE;
            null === (mE = Rm.current) || void 0 === mE || mE.call(Rm, wE, EE, Bm.current.caps)
          };
        let XE;
        const uE = () => {
          const EE = cm.current;
          if (!FE || EE === Bm.current.layout && fm === Bm.current.input) return !1;
          const OE = Mm.current + zX - performance.now();
          return EE === Bm.current.layout && (OE > 0 || xE()) ? (XE = setTimeout((() => {
            uE() && mE()
          }), Math.max(OE, zX / 4)), !1) : (Bm.current = {
            layout: EE,
            input: fm,
            caps: {
              hotbar: rm(FE, zE.m),
              cluster: yX(FE, (0, rE.D)(TE.width, TE.height, vE), zE.m)
            }
          }, !0)
        };
        return uE(), mE(), () => {
          clearTimeout(XE)
        }
      }), [wE, Qm, FE, TE, vE, fm, xE]);
      const Km = EE => ({
        left: EE.left * KE,
        top: EE.top * KE,
        width: (EE.right - EE.left) * KE,
        height: (EE.bottom - EE.top) * KE
      });
      return (0, yE.jsx)("div", {
        ref: hE,
        className: "HudPreviewBox",
        style: {
          height: TE.height * KE
        },
        children: (0, yE.jsxs)("div", {
          ref: jE,
          className: "HudPreviewStage",
          style: {
            width: TE.width * KE,
            height: TE.height * KE
          },
          children: [(0, yE.jsx)("iframe", {
            ref: QE,
            className: "HudPreviewFrame",
            title: JE("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: TE.width,
              height: TE.height,
              transform: `scale(${KE})`
            }
          }), FE && (0, RE.createPortal)((0, yE.jsx)(Sm, {
            presence: LE,
            portraitPhone: (0, im.r)(TE.width, TE.height),
            hidden: Tm,
            actionButtons: IE,
            joystickFixed: cE,
            keysAbove: nE,
            auraBar: bE,
            moved: zm,
            newHud: oE
          }), FE.body), (0, yE.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Pm.handlers,
            ...LX.b,
            children: [(0, yE.jsx)("div", {
              ref: sE,
              className: "HudPreviewSafeZone",
              style: {
                top: vE.top * KE,
                right: vE.right * KE,
                bottom: vE.bottom * KE,
                left: vE.left * KE
              }
            }), GE.map(((EE, mE) => {
              let {
                id: XE,
                box: uE
              } = EE;
              return (0, yE.jsx)("div", {
                className: "HudPreviewHandle",
                style: Km((0, rE.s)(uE, XX / KE))
              }, `${XE}:${mE}`)
            })), HE.hudLocked.filter((EE => !(0, pm.n)(EE, oE))).map((EE => {
              const mE = wE[EE];
              return mE && (0, yE.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: mE.right * KE,
                  top: mE.top * KE
                },
                children: (0, yE.jsx)(fE.d, {
                  name: "lock"
                })
              }, EE)
            })), (0, yE.jsx)("div", {
              ref: iE,
              className: "HudPreviewCentreLine",
              style: {
                left: TE.width / 2 * KE
              }
            }), lE && ym && (0, yE.jsx)("div", {
              ref: SE,
              className: DE()("HudPreviewRing", {
                Fixed: !CE(lE),
                Overlap: jm.length > 0
              }),
              style: Km(ym),
              children: hm && (0, yE.jsx)("span", {
                className: DE()("HudPreviewRingLabel", hm),
                children: bm
              })
            })]
          })]
        })
      })
    }
    var SX = XE(5683);
    const iX = "hudFullScreen";

    function sX(EE) {
      let {
        onClose: mE,
        onUndo: XE,
        undoSteps: pE,
        closePopup: lE,
        children: UE,
        ...qE
      } = EE;
      const {
        t: IE
      } = (0, uE.F)(), cE = (0, OE.useRef)(null);
      (0, VE.q)("popup", cE, mE),
      function(EE) {
        const mE = (0, OE.useRef)(EE);
        mE.current = EE, (0, OE.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [iX]: !0
          }, "");
          let EE = !1;
          const XE = () => {
            EE = !0, mE.current()
          };
          return window.addEventListener("popstate", XE), () => {
            var mE;
            window.removeEventListener("popstate", XE), !EE && null !== (mE = window.history.state) && void 0 !== mE && mE[iX] && window.history.back()
          }
        }), [])
      }(mE), (0, OE.useEffect)((() => {
        function EE(EE) {
          if ("Escape" === EE.key) {
            if (EE.stopPropagation(), EE.repeat) return;
            (null !== lE && void 0 !== lE ? lE : mE)()
          }
        }
        return window.addEventListener("keydown", EE, !0), () => {
          window.removeEventListener("keydown", EE, !0)
        }
      }), [mE, lE]);
      const [LE, ME] = (0, OE.useState)(!1), {
        onReady: eE
      } = qE, AE = (0, OE.useCallback)((EE => {
        ME(EE), null === eE || void 0 === eE || eE(EE)
      }), [eE]), PE = (0, OE.useRef)(null), oE = (0, OE.useRef)(null);
      (0, SX.e)(PE, !LE), (0, SX.e)(oE, !LE);
      const JE = (0, OE.useRef)(null),
        TE = (0, kE.d)(JE).height;
      return (0, RE.createPortal)((0, yE.jsxs)("div", {
        ref: cE,
        className: DE()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === qE.orientation
        }),
        children: [(0, yE.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, yE.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, yE.jsx)("div", {
              ref: PE,
              children: (0, yE.jsx)(CE.V, {
                className: "HudEditorUndo",
                disabled: 0 === pE,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: XE,
                children: IE("hudLayout:undo")
              })
            }), (0, yE.jsx)(CE.f, {
              className: "HudEditorDone",
              onClick: mE,
              padDefaultFocus: !0,
              children: IE("hudLayout:done")
            })]
          }), (0, yE.jsx)("div", {
            ref: oE,
            className: "HudEditorScroll",
            children: UE
          })]
        }), (0, yE.jsx)("div", {
          ref: JE,
          className: "HudEditorStage",
          children: TE > 0 && (0, yE.jsx)(QX, {
            ...qE,
            maxHeight: TE,
            onReady: AE
          })
        })]
      }), document.body)
    }
    var RX = XE(12847);
    const BX = [{
        colour: XE(4315).d,
        name: "default"
      }, {
        colour: "#e34f4f",
        name: "red"
      }, {
        colour: "#e8590c",
        name: "orange"
      }, {
        colour: "#07940e",
        name: "green"
      }, {
        colour: "#2671d7",
        name: "blue"
      }, {
        colour: "#9b39d5",
        name: "purple"
      }, {
        colour: "#c16088",
        name: "pink"
      }, {
        colour: "#0f0f0f",
        name: "black"
      }],
      fX = 250;

    function KX(EE) {
      let {
        colour: mE,
        previewApi: XE,
        flushRef: pE
      } = EE;
      const {
        t: lE
      } = (0, uE.F)(), [UE, DE] = (0, OE.useState)(null), qE = (0, OE.useRef)(null), CE = (0, OE.useRef)(), IE = (0, OE.useRef)(!1), cE = (0, OE.useCallback)((() => {
        clearTimeout(CE.current), null !== qE.current && ((0, zE.kb)(qE.current), qE.current = null)
      }), []);
      (0, OE.useEffect)((() => cE), [cE]);
      const LE = (0, OE.useCallback)((() => {
        cE(), DE(null)
      }), [cE]);
      return (0, OE.useImperativeHandle)(pE, (() => LE), [LE]), (0, yE.jsx)(RX.b, {
        label: lE("hudLayout:keyColour"),
        value: null !== UE && void 0 !== UE ? UE : mE,
        swatches: BX.map((EE => ({
          colour: EE.colour,
          label: lE(`hudLayout:keyColour_${EE.name}`)
        }))),
        customLabel: lE("hudLayout:keyColourCustom"),
        onChange: EE => {
          var mE;
          qE.current = EE, DE(EE), null === (mE = XE.current) || void 0 === mE || mE.setKeyStyle({
            hudKeyColour: EE
          }), clearTimeout(CE.current), CE.current = setTimeout(LE, fX), IE.current || (IE.current = !0, (0, hE.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const gX = ".HudEditorScroll",
      WX = 150,
      xX = 1500;
    const NX = EE => `${Math.round(100*EE)}%`;

    function FX(EE) {
      let {
        info: mE,
        tuple: XE,
        props: OE
      } = EE;
      const {
        t: pE
      } = (0, uE.F)();
      return (0, yE.jsx)(ME.j, {
        name: pE("hudLayout:size"),
        min: zE.l,
        max: zE.k,
        step: zE.m,
        initValue: XE[2],
        disabled: OE.locked.has(mE.id),
        selectableMax: OE.scaleCaps[mE.id],
        cappedNote: pE("hudLayout:sizeCapped"),
        format: NX,
        onChange: EE => {
          OE.onScalePreview(mE.id, EE)
        },
        onChangeComplete: EE => {
          OE.onScale(mE.id, EE)
        }
      })
    }

    function wX(EE) {
      const {
        t: mE
      } = (0, uE.F)(), {
        present: XE,
        elements: pE,
        selected: lE,
        onSelect: UE,
        onHidden: qE,
        onReset: CE,
        note: IE,
        actionButtons: cE,
        keyNames: LE,
        locked: ME,
        lockable: eE,
        onLocked: AE
      } = EE, {
        rowIconsOpen: PE,
        onRowIconsOpen: oE,
        newHud: JE = !1
      } = EE, TE = (0, OE.useRef)(null), bE = null !== lE && (PE || !(0, zE.Z)(lE, JE));
      return (0, OE.useEffect)((() => {
        var EE;
        const mE = lE ? null === (EE = TE.current) || void 0 === EE ? void 0 : EE.querySelector(`[data-hud-row="${lE}"]`) : null;
        if (!mE) return;
        const XE = mE.closest(gX),
          uE = performance.now();
        let OE = null;
        const pE = () => {
            clearInterval(DE), null === XE || void 0 === XE || XE.removeEventListener("scroll", UE)
          },
          UE = () => {
            DX() || pE()
          },
          DE = setInterval((() => {
            const EE = performance.now();
            EE - uE > xX ? pE() : DX() ? OE = null : null === OE ? OE = EE : EE - OE >= WX && (pE(), function(EE) {
              const mE = EE.closest(gX);
              if (!mE) return;
              const {
                top: XE,
                bottom: uE
              } = mE.getBoundingClientRect(), OE = XE + 8, pE = uE - 8, lE = EE.getBoundingClientRect();
              lE.top < OE ? mE.scrollBy({
                top: lE.top - OE,
                behavior: "smooth"
              }) : lE.bottom > pE && mE.scrollBy({
                top: Math.min(lE.bottom - pE, lE.top - OE),
                behavior: "smooth"
              })
            }(mE))
          }), 50);
        return null === XE || void 0 === XE || XE.addEventListener("scroll", UE, {
          passive: !0
        }), pE
      }), [lE, bE]), (0, yE.jsx)("div", {
        ref: TE,
        className: "SettingBoxGroup HudElementList",
        children: (0, WE.x)(JE).filter((EE => XE.has(EE.id) && (PE || !(0, zE.Z)(EE.id, JE)))).map((XE => {
          const uE = (0, zE.I)(pE, XE.id),
            OE = (0, zE.v)(pE, XE.id),
            TE = XE.id === lE,
            bE = IE(XE.id, TE);
          return (0, yE.jsxs)("div", {
            "data-hud-row": XE.id,
            className: DE()("SettingBox HudElementRow", {
              Open: TE,
              Hidden: OE,
              Child: void 0 !== XE.parent,
              Grandchild: (0, WE.t)(XE.id, JE).length > 1
            }),
            children: [(0, yE.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, yE.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": TE,
                onClick: () => {
                  UE(XE.id)
                },
                children: (0, yE.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, WE.C)(XE.id, cE, mE, LE), 1 !== uE[2] && !TE && (0, yE.jsxs)(yE.Fragment, {
                    children: [" ", (0, yE.jsx)("span", {
                      className: "HudElementRowSize",
                      children: NX(uE[2])
                    })]
                  }), " ", (0, yE.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, yE.jsx)(wE, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: XE.id,
                actionButtons: cE,
                keyNames: LE,
                locked: ME.has(XE.id),
                lockable: eE(XE.id),
                onLocked: AE
              }), (0, zE.$)(XE.id) && (0, yE.jsx)(GE, {
                className: "HudElementRowIcon",
                open: PE,
                name: (0, WE.C)(XE.id, cE, mE, LE),
                onToggle: oE
              }), !(0, zE.$)(XE.id) && (0, yE.jsx)(NE, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: XE.id,
                elements: pE,
                actionButtons: cE,
                keyNames: LE,
                onHidden: qE
              }), (0, yE.jsx)(FE, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: ME.has(XE.id),
                sizeOnly: (0, pm.n)(XE.id, JE),
                id: XE.id,
                elements: pE,
                actionButtons: cE,
                keyNames: LE,
                onReset: CE
              })]
            }), TE && (0, yE.jsx)(FX, {
              info: XE,
              tuple: uE,
              props: EE
            }), bE && (0, yE.jsx)("div", {
              className: "HudElementNote",
              children: bE
            })]
          }, XE.id)
        }))
      })
    }
    var GX = XE(6910);
    const vX = 2,
      nX = EE => {
        const mE = lm.r * ("sides" === EE ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(mE / vX) * vX)
      };

    function VX(EE, mE, XE) {
      const [uE, OE, pE, lE] = EE;
      return "sides" === mE ? [uE, XE, pE, XE] : [XE, OE, XE, lE]
    }
    const YX = [null, null, null, null],
      kX = EE => `${EE}px`;

    function rX(EE) {
      let {
        safe: mE,
        onPreview: XE,
        onCommit: pE
      } = EE;
      const {
        t: lE
      } = (0, uE.F)(), UE = (0, lm.B)(null !== mE && void 0 !== mE ? mE : YX, window.innerWidth, window.innerHeight, Ym(document).map(Math.round)), DE = (0, OE.useRef)(null !== mE && void 0 !== mE ? mE : YX);
      DE.current = null !== mE && void 0 !== mE ? mE : YX;
      const qE = EE => {
        const mE = Math.min(nX(EE), "sides" === EE ? Math.max(UE[1], UE[3]) : Math.max(UE[0], UE[2]));
        return (0, yE.jsx)(ME.j, {
          name: lE("sides" === EE ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: nX(EE),
          step: vX,
          initValue: mE,
          format: kX,
          onChange: mE => {
            XE(VX(DE.current, EE, mE))
          },
          onChangeComplete: uE => {
            if (uE === mE) return void XE(DE.current);
            const OE = VX(DE.current, EE, uE);
            DE.current = OE, pE(OE), (0, hE.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: EE
            })
          }
        })
      };
      return (0, yE.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, yE.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, yE.jsx)("div", {
            children: lE("hudLayout:safeZone")
          }), (0, yE.jsx)(CE.V, {
            active: null === mE,
            pressed: null === mE,
            onClick: () => {
              pE(null)
            },
            children: lE("hudLayout:safeZoneAuto")
          })]
        }), qE("sides"), qE("ends")]
      })
    }
    const ZX = 50;
    const dX = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function aX(EE) {
      let {
        onClose: mE
      } = EE;
      const {
        t: XE
      } = (0, uE.F)(), pE = (0, zE.vb)(), {
        clientEscMenuOptions: lE
      } = (0, IE.m)(["clientEscMenuOptions"]), UE = (0, QE.g)(), DE = lE.experimentalNewHud, qE = pE.hudLayouts[UE], [cE, LE] = (0, OE.useState)(null), {
        rowIconsOpen: eE,
        onRowIconsOpen: AE,
        select: PE
      } = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [uE, pE] = (0, OE.useState)((() => (0, zE.gb)(XE).some((mE => void 0 !== EE.hudElements[mE] || EE.hudLocked.includes(mE))))), lE = (0, OE.useCallback)((EE => {
          mE(EE), (0, zE.Z)(EE, XE) && pE(!0)
        }), [mE, XE]);
        return {
          rowIconsOpen: uE,
          onRowIconsOpen: pE,
          select: lE
        }
      }(qE, LE, DE), [oE, JE] = (0, OE.useState)([]), [TE, bE] = (0, OE.useState)(null), [HE, jE] = function() {
        const [EE, mE] = (0, OE.useState)({}), XE = (0, OE.useCallback)((EE => {
          mE((mE => [...new Set([...Object.keys(mE), ...Object.keys(EE)])].every((XE => mE[XE] === EE[XE])) ? mE : EE))
        }), []);
        return [EE, XE]
      }(), SE = (0, OE.useCallback)(((EE, mE, XE) => {
        JE(mE), jE(XE);
        const uE = Object.keys(EE);
        bE((EE => (null === EE || void 0 === EE ? void 0 : EE.size) === uE.length && uE.every((mE => EE.has(mE))) ? EE : new Set(uE)))
      }), [jE]), {
        gameState: iE
      } = (0, IE.m)(["gameState"]), [sE] = (0, OE.useState)((() => "inGame" === iE ? (0, Cm.w)(document) : Cm.e)), RE = (0, OE.useRef)(null), BE = (0, GX.t)(lE.joystickMode), KE = lE.touchActionButtons, gE = (0, OE.useMemo)((() => (0, Cm.s)(sE, KE)), [sE, KE]), xE = (0, OE.useMemo)((() => new Set((0, Cm.r)(sE, KE).map((EE => Cm.f[EE])))), [sE, KE]);
      (0, OE.useEffect)((() => {
        (0, hE.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const NE = function(EE, mE) {
          const XE = (0, OE.useRef)([]),
            uE = (0, OE.useRef)(EE),
            [pE, lE] = (0, OE.useState)(0),
            UE = (0, OE.useCallback)((EE => {
              EE !== uE.current && (XE.current.push(uE.current), XE.current.length > ZX && XE.current.shift(), uE.current = EE, lE(XE.current.length))
            }), []);
          (0, OE.useEffect)((() => {
            UE((0, zE.p)())
          }), [EE, UE]), (0, OE.useEffect)((() => {
            XE.current = [], lE(0)
          }), [mE]);
          const DE = (0, OE.useCallback)((EE => {
            UE((0, zE.p)()), EE() && (uE.current = (0, zE.p)())
          }), [UE]);
          return {
            steps: pE,
            onUndo: (0, OE.useCallback)((() => {
              UE((0, zE.p)());
              const EE = XE.current.pop();
              lE(XE.current.length), EE && DE((() => (0, zE.rb)(EE)))
            }), [UE, DE]),
            amend: DE
          }
        }(pE, UE),
        FE = (0, OE.useRef)(null),
        [wE, GE] = (0, OE.useState)(!1),
        vE = (0, OE.useCallback)((() => {
          GE(!1)
        }), []),
        VE = (0, OE.useMemo)((() => new Set(qE.hudLocked.filter((EE => !(0, pm.n)(EE, DE))))), [qE.hudLocked, DE]),
        YE = EE => {
          var mE, XE;
          const uE = (0, zE.p)(),
            OE = EE(uE);
          return (0, zE.rb)(null !== (mE = null === (XE = RE.current) || void 0 === XE ? void 0 : XE.keepLocks(uE, OE)) && void 0 !== mE ? mE : OE)
        },
        kE = (EE, mE) => YE((XE => (0, zE.wb)(XE, UE, EE, mE))),
        rE = EE => ("joystick" !== EE || BE) && !(0, pm.v)(EE, qE.hudElements[EE], DE),
        ZE = EE => ("joystick" !== EE || BE) && !VE.has(EE) && !(0, pm.n)(EE, DE),
        dE = new Set((0, WE.x)(DE).map((EE => EE.id)).filter((EE => {
          const mE = zE.x[EE].hiddenByDefault && !(0, Cm.q)(sE, EE);
          return null === TE || TE.has(EE) || (0, zE.v)(qE.hudElements, EE) && !mE
        }))),
        aE = {
          present: dE,
          actionButtons: KE,
          keyNames: gE,
          scaleCaps: HE,
          elements: qE.hudElements,
          selected: cE,
          onSelect: PE,
          rowIconsOpen: eE,
          onRowIconsOpen: AE,
          newHud: DE,
          onScalePreview: (EE, mE) => {
            var XE;
            null === (XE = RE.current) || void 0 === XE || XE.setScale(EE, mE)
          },
          onScale: (EE, mE) => {
            kE(EE, {
              scale: mE
            }), (0, hE.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${EE}`
            })
          },
          onHidden: (EE, mE) => {
            kE(EE, {
              hidden: mE
            }), (0, hE.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${mE?"hide":"show"}:${EE}`
            })
          },
          onReset: EE => {
            kE(EE, (0, pm.n)(EE, DE) ? {
              scale: 1
            } : zE.c)
          },
          locked: VE,
          lockable: rE,
          onLocked: (EE, mE) => {
            YE((XE => (0, zE.xb)(XE, UE, EE, mE)))
          },
          note: (EE, mE) => {
            const uE = mE && oE.length > 0 ? (0, yE.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, yE.jsx)(fE.d, {
                name: "triangle-exclamation"
              }), XE("hudLayout:overlapsNote", {
                names: (0, WE.z)(oE, KE, XE, gE)
              })]
            }) : null;
            if (mE && function(EE, mE) {
                return "joystick" === EE && !mE
              }(EE, BE)) return (0, yE.jsxs)(yE.Fragment, {
              children: [uE, (0, yE.jsx)("span", {
                children: XE("hudLayout:floatingJoystickNote")
              }), (0, yE.jsx)(nE, {})]
            });
            if (uE) return uE;
            const OE = mE && VE.has(EE) ? XE("hudLayout:lockedNote") : null,
              pE = mE && xE.has(EE) ? XE("hudLayout:contextSlotNote") : null;
            if (OE || pE) return (0, yE.jsxs)(yE.Fragment, {
              children: [OE && (0, yE.jsx)("span", {
                children: OE
              }), pE && (0, yE.jsx)("span", {
                children: pE
              })]
            });
            if (mE && (0, pm.v)(EE, qE.hudElements[EE], DE) && ZE(EE)) return XE("hudLayout:rowIconNote");
            const lE = (0, pm.n)(EE, DE) ? "hudLayout:menuKeyNote" : dX[EE];
            return mE && lE ? XE(lE) : (0, WE.D)(EE) && (0, zE.v)(qE.hudElements, EE) ? XE("hudLayout:inventoryHiddenNote", {
              name: (0, WE.C)(EE, KE, XE, gE)
            }) : null
          }
        };
      return (0, yE.jsxs)(sX, {
        layout: pE,
        orientation: UE,
        selected: cE,
        onSelect: PE,
        onMove: function(EE, mE, XE) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? NE.amend((() => kE(EE, {
            dx: mE,
            dy: XE
          }))) : (kE(EE, {
            dx: mE,
            dy: XE
          }), (0, hE.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${EE}`
          }))
        },
        canMove: ZE,
        actionButtons: KE,
        joystickFixed: BE,
        presence: sE,
        keyNames: gE,
        apiRef: RE,
        onMeasured: SE,
        lockable: rE,
        newHud: DE,
        onClose: mE,
        onUndo: () => {
          var EE;
          null === (EE = FE.current) || void 0 === EE || EE.call(FE), NE.onUndo()
        },
        undoSteps: NE.steps,
        closePopup: wE ? vE : null,
        children: [(0, yE.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, yE.jsx)("div", {
            className: "HudLayoutHint",
            children: XE("hudLayout:editorHint")
          }), (0, yE.jsx)("div", {
            className: "HudLayoutOrientation",
            children: XE("landscape" === UE ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, yE.jsx)(wX, {
            ...aE
          }), (0, yE.jsx)("div", {
            className: "HudLayoutHeading",
            children: XE("hudLayout:lookHeading")
          }), (0, yE.jsx)(KX, {
            colour: pE.hudKeyColour,
            flushRef: FE,
            previewApi: RE
          }), (0, yE.jsx)(ME.j, {
            name: XE("hudLayout:opacity"),
            min: zE.g,
            max: 1,
            step: .05,
            initValue: pE.hudKeyOpacity,
            format: EE => `${Math.round(100*EE)}%`,
            circleInfoText: XE("hudLayout:opacityInfo"),
            onChange: EE => {
              var mE;
              null === (mE = RE.current) || void 0 === mE || mE.setKeyStyle({
                hudKeyOpacity: EE
              })
            },
            onChangeComplete: EE => {
              (0, zE.ob)(EE), (0, hE.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, yE.jsx)(ME.f, {
            label: XE("hudLayout:shape"),
            options: zE.Q.map((EE => ({
              value: EE,
              label: XE(`hudLayout:shape_${EE}`)
            }))),
            value: pE.hudShape,
            onChange: EE => {
              YE((mE => ({
                ...mE,
                hudShape: EE
              }))), (0, hE.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: EE
              })
            }
          }), (0, yE.jsx)("div", {
            className: "HudLayoutHeading",
            children: XE("hudLayout:layoutHeading")
          }), (0, yE.jsx)(rX, {
            safe: qE.hudSafe,
            onCommit: EE => {
              YE((mE => (0, zE.zb)(mE, UE, EE)))
            },
            onPreview: EE => {
              var mE;
              null === (mE = RE.current) || void 0 === mE || mE.setSafe(EE)
            }
          }), (0, yE.jsx)(ME.d, {
            label: XE("hudLayout:snapCentre"),
            checked: pE.hudSnapCentre,
            onClick: EE => {
              (0, zE.qb)(EE)
            },
            circleInfoText: XE("hudLayout:snapCentreInfo")
          }), (0, yE.jsx)(CE.P, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              GE(!0)
            },
            children: XE("hudLayout:resetAll")
          })]
        }), wE && (0, yE.jsx)(tX, {
          close: vE
        })]
      })
    }

    function tX(EE) {
      let {
        close: mE
      } = EE;
      return (0, RE.createPortal)((0, yE.jsx)(KE.d, {
        close: mE,
        disableExitButton: !0,
        body: (0, yE.jsx)(KE.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              mE(), (0, zE.eb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: mE
          }
        })
      }), document.body)
    }

    function Eu() {
      const {
        t: EE
      } = (0, uE.F)(), [mE, XE] = (0, OE.useState)(!1), pE = (0, OE.useCallback)((() => {
        XE(!1)
      }), []);
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(BE.c, {
          icon: "arrows-up-down-left-right",
          title: EE("hudLayout:title"),
          sub: EE("hudLayout:entrySub"),
          onClick: () => {
            XE(!0)
          }
        }), mE && (0, yE.jsx)(aX, {
          onClose: pE
        })]
      })
    }

    function mu() {
      return (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsx)(Eu, {}), (0, yE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yE.jsx)(SE, {}), (0, yE.jsx)(HE, {}), (0, yE.jsx)(JE.d, {}), (0, yE.jsx)(sE, {})]
        })]
      })
    }
    var Xu = XE(12630),
      uu = XE(12621),
      Ou = XE(2306);

    function pu() {
      const {
        t: EE
      } = (0, uE.F)(), mE = (0, Xu.m)(), XE = uu.g.filter((EE => void 0 !== mE[EE])).length;
      return (0, yE.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, yE.jsxs)(qu, {
          title: EE("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [uu.g.map(((EE, XE) => (0, yE.jsx)(lu, {
            phraseKey: EE,
            number: XE + 1,
            custom: mE[EE]
          }, EE))), XE > 1 && (0, yE.jsx)(CE.P, {
            className: "QuickChatPhrasesResetAll",
            onClick: Xu.d,
            children: EE("quickChat:resetAll")
          })]
        })
      })
    }

    function lu(EE) {
      let {
        phraseKey: mE,
        number: XE,
        custom: pE
      } = EE;
      const {
        t: lE
      } = (0, uE.F)(), UE = lE(mE), DE = null !== pE && void 0 !== pE ? pE : UE, IE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        const EE = IE.current;
        return () => {
          var XE;
          EE && (null !== (XE = (0, Xu.b)()[mE]) && void 0 !== XE ? XE : UE) === DE && (0, Xu.i)(mE, EE.value, UE)
        }
      }), [mE, UE, DE]), (0, yE.jsxs)(qE.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, yE.jsx)(Ou.e, {
          domRef: IE,
          className: "QuickChatPhraseInput",
          defaultValue: DE,
          maxLength: Dm.Dc,
          ariaLabel: lE("quickChat:phraseNumber", {
            number: XE
          }),
          onEnter: () => {
            var EE;
            null === (EE = IE.current) || void 0 === EE || EE.blur()
          },
          onBlur: () => {
            var EE;
            const XE = IE.current;
            XE && ((0, Xu.i)(mE, XE.value, UE), XE.value = null !== (EE = (0, Xu.b)()[mE]) && void 0 !== EE ? EE : UE)
          }
        }, DE), (0, yE.jsx)(CE.V, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === pE,
          ariaLabel: lE("quickChat:resetPhrase", {
            number: XE
          }),
          onClick: () => {
            (0, Xu.e)(mE)
          },
          children: (0, yE.jsx)(fE.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Uu = XE(6832);

    function Du() {
      const {
        t: EE
      } = (0, uE.F)(), {
        isTouchScreen: mE,
        clientEscMenuOptions: XE,
        gameState: lE
      } = (0, IE.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), UE = (0, eE.l)("ezBridging"), DE = (0, eE.l)("ezTowering"), qE = "inGame" !== lE || !0 === UE, AE = "inGame" !== lE || !0 === DE, [, PE] = (0, OE.useReducer)((EE => EE + 1), 0), JE = (0, oE.g)(), [TE, bE] = (0, OE.useState)(Uu.d);
      return (0, yE.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [JE && (0, yE.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, yE.jsx)("div", {
            children: EE("controller:settingsControlsNote")
          }), (0, yE.jsx)(CE.V, {
            onClick: () => {
              IE.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: EE("controller:settingsOpenController")
          })]
        }), (0, cE.isTouchscreen)() && !(0, cE.isMobile)() && (0, yE.jsx)(ME.d, {
          label: EE("settingsMenu:useTouchControls"),
          checked: TE,
          onClick: EE => {
            (0, Uu.c)(EE), bE(EE)
          }
        }), mE && (0, yE.jsx)(mu, {}), "mouseOnly" !== (0, LE.d)() && (0, yE.jsx)(ME.j, {
          name: EE("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: XE.touchscreenSensitivity,
          onChange: EE => {
            IE.e.setClientEscMenuOptions({
              touchscreenSensitivity: EE
            })
          }
        }), !(0, cE.isMobile)() && (0, yE.jsx)(ME.j, {
          name: EE("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: XE.mouseSensitivity,
          onChange: EE => {
            IE.e.setClientEscMenuOptions({
              mouseSensitivity: EE
            })
          }
        }), (0, yE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [qE && (0, yE.jsx)(ME.d, {
            label: EE("settingsMenu:ezBridging"),
            checked: XE.ezBridging,
            onClick: EE => {
              IE.e.setClientEscMenuOptions({
                ezBridging: EE
              })
            },
            circleInfoText: EE("settingsMenu:ezBridgingInfo")
          }), AE && (0, yE.jsx)(ME.d, {
            label: EE("settingsMenu:ezTowering"),
            checked: XE.ezTowering,
            onClick: EE => {
              IE.e.setClientEscMenuOptions({
                ezTowering: EE
              })
            },
            circleInfoText: EE("settingsMenu:ezToweringInfo")
          }), (0, yE.jsx)(ME.d, {
            label: EE("settingsMenu:disableBunnyHopping"),
            checked: XE.disableBunnyHopping,
            onClick: EE => {
              IE.e.setClientEscMenuOptions({
                disableBunnyHopping: EE
              })
            }
          }), (0, yE.jsx)(ME.d, {
            label: EE("settingsMenu:crouchToggle"),
            checked: XE.crouchIsToggle,
            onClick: EE => {
              IE.e.setClientEscMenuOptions({
                crouchIsToggle: EE
              })
            },
            circleInfoText: EE("settingsMenu:crouchToggleInfo")
          }), (0, yE.jsx)(ME.d, {
            label: EE("settingsMenu:hideUiToggle"),
            checked: XE.hideUiIsToggle,
            onClick: EE => {
              IE.e.setClientEscMenuOptions({
                hideUiIsToggle: EE
              })
            },
            circleInfoText: EE("settingsMenu:hideUiToggleInfo")
          })]
        }), (mE || JE) && (0, yE.jsx)(pu, {}), !(0, cE.isMobile)() && (0, yE.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, yE.jsx)("div", {
            className: "SliderText",
            children: EE("settingsMenu:keyBindings")
          }), pE.f.map((mE => (0, yE.jsx)(qu, {
            title: EE(mE.name.translationKey, mE.name.params),
            defaultOpen: pE.g.has(mE.id),
            children: mE.actions.map((EE => (0, yE.jsx)(Cu, {
              noaAction: EE,
              forceUpdate: PE,
              clashesWith: mE.clashesWith,
              showPadGlyph: JE
            }, EE)))
          }, mE.name.translationKey))), (0, yE.jsx)(CE.P, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, pE.G)(), PE()
            },
            children: EE("controls:resetBindings")
          })]
        })]
      })
    }

    function qu(EE) {
      let {
        title: mE,
        defaultOpen: XE,
        children: uE
      } = EE;
      const [pE, lE] = (0, OE.useState)(XE);
      return (0, yE.jsxs)("div", {
        className: DE()("ControlsSection", {
          Collapsed: !pE
        }),
        children: [(0, yE.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            lE(!pE)
          },
          children: [(0, yE.jsx)("div", {
            className: "ControlsSectionTitle",
            children: mE
          }), (0, yE.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), pE && (0, yE.jsx)("div", {
          className: "ControlsSectionRows",
          children: uE
        })]
      })
    }

    function Cu(EE) {
      let {
        noaAction: mE,
        forceUpdate: XE,
        clashesWith: UE,
        showPadGlyph: IE
      } = EE;
      const {
        t: cE
      } = (0, uE.F)(), LE = (0, PE.b)(mE), [ME, eE] = (0, OE.useState)(!1), [oE, JE] = (0, OE.useState)("controls:clickToEnterNewBinding"), [TE, bE] = (0, OE.useState)(null), [HE, hE] = (0, OE.useState)(null), jE = (0, OE.useRef)(null);
      (0, OE.useEffect)((() => {
        ME && jE.current && jE.current.focus()
      }), [ME]);
      const zE = pE.v[mE].filter((EE => lE.h[EE]));
      let QE = null;
      const SE = [],
        iE = UE.flatMap((EE => {
          var mE, XE;
          return null !== (mE = null === (XE = pE.f.find((mE => mE.id === EE))) || void 0 === XE ? void 0 : XE.actions) && void 0 !== mE ? mE : []
        }));
      for (const uE of iE) {
        if (uE === mE) continue;
        const EE = pE.v[uE];
        for (const mE of EE) zE.includes(mE) && SE.push(cE(pE.y[uE].translationKey, pE.y[uE].params))
      }
      SE.length > 0 && (QE = cE("controls:sharedBindingsWarning") + " ", QE += SE.join(", "));
      const sE = () => {
          eE(!1), bE(null), JE("controls:clickToEnterNewBinding"), hE(null)
        },
        RE = () => "BindingInput_" + mE;
      return (0, yE.jsxs)(qE.e, {
        level: 3,
        surface: "panel",
        className: DE()("ControlRow", {
          WarningBorder: null !== QE
        }),
        children: [(0, yE.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, yE.jsxs)("div", {
            className: "ControlName",
            children: [cE(pE.y[mE].translationKey, pE.y[mE].params), IE && LE && (0, yE.jsx)(AE.e, {
              glyph: LE,
              className: "ControlPadGlyph"
            })]
          }), (0, yE.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, yE.jsxs)("div", {
              className: "ControlBindingsList",
              children: [zE.map((EE => (0, yE.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, yE.jsx)("div", {
                  children: (0, pE.l)(EE)
                }), (0, yE.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const uE = (0, pE.z)(mE, EE);
                    uE.isError() ? hE(uE.asError().message) : hE(null), XE()
                  },
                  children: "\xd7"
                })]
              }, EE))), !ME && (0, yE.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  eE(!0), hE(null)
                },
                children: (0, yE.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), ME && (0, yE.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, yE.jsxs)("div", {
                className: "InputContainer",
                children: [(0, yE.jsx)("div", {
                  className: "InputOverlay",
                  children: TE ? (0, pE.l)(TE) : (0, yE.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: cE(oE)
                  })
                }), (0, yE.jsx)("input", {
                  ref: jE,
                  id: RE(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: EE => {
                    if ("Escape" === EE.code) return sE(), EE.preventDefault(), void EE.stopPropagation();
                    const mE = EE.code;
                    lE.b.includes(mE) ? (hE(null), bE(mE)) : (hE("controls:keyIsReserved"), bE(null)), EE.preventDefault(), EE.stopPropagation()
                  },
                  onMouseDown: EE => {
                    const mE = "Mouse" + (EE.button + 1);
                    document.activeElement && document.activeElement.id === RE() ? lE.b.includes(mE) ? (hE(null), bE(mE)) : (hE("controls:keyIsReserved"), bE(null)) : JE("controls:enterNewBinding"), EE.stopPropagation()
                  },
                  onBlur: () => {
                    JE("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, yE.jsx)(CE.f, {
                onPointerDown: EE => {
                  EE.preventDefault()
                },
                onClick: () => {
                  (0, pE.b)(mE, TE), XE(), sE()
                },
                className: "ControlBindingAddButton",
                disabled: null === TE,
                children: cE("general:add")
              }), (0, yE.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  sE()
                },
                children: "\xd7"
              })]
            }), HE && (0, yE.jsx)("div", {
              className: "ControlBindingError",
              children: cE(HE)
            })]
          })]
        }), QE && (0, yE.jsx)("div", {
          className: "ControlRowWarning",
          children: QE
        })]
      })
    }
  },
  12777: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(86),
      OE = XE(1897),
      pE = XE(1412);
    const lE = (0, uE.forwardRef)((function(EE, mE) {
      let {
        icon: XE,
        title: uE,
        sub: lE,
        expanded: UE,
        onClick: DE
      } = EE;
      return (0, pE.jsxs)("button", {
        ref: mE,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": UE,
        onClick: DE,
        children: [(0, pE.jsx)(OE.d, {
          name: XE,
          className: "FeaturedSettingsEntryIcon"
        }), (0, pE.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, pE.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: uE
          }), (0, pE.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: lE
          })]
        }), (0, pE.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12847: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1412);

    function lE(EE) {
      let {
        label: mE,
        value: XE,
        swatches: uE,
        customLabel: lE,
        onChange: UE
      } = EE;
      const DE = !uE.some((EE => EE.colour === XE));
      return (0, pE.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, pE.jsx)("div", {
          className: "SliderText",
          children: mE
        }), (0, pE.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": mE,
          children: [uE.map((EE => (0, pE.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": EE.colour === XE,
            "aria-label": EE.label,
            "data-pad-focusable": !0,
            className: OE()("SettingsSwatch", {
              Selected: EE.colour === XE
            }),
            style: {
              background: EE.colour
            },
            onClick: () => {
              UE(EE.colour)
            }
          }, EE.colour))), (0, pE.jsx)("label", {
            className: OE()("SettingsSwatch SettingsSwatchCustom", {
              Selected: DE
            }),
            style: DE ? {
              background: XE
            } : void 0,
            title: lE,
            "data-pad-focusable": !0,
            children: (0, pE.jsx)("input", {
              type: "color",
              "aria-label": lE,
              value: XE,
              onChange: EE => {
                UE(EE.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10156: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE,
      f: () => HE,
      j: () => oE,
      m: () => bE
    });
    var uE = XE(86),
      OE = XE(10162),
      pE = XE(6828),
      lE = XE(1865),
      UE = XE(5044),
      DE = XE(1392),
      qE = XE.n(DE),
      CE = XE(25),
      IE = XE(2200),
      cE = XE(1850),
      LE = XE(2391),
      ME = XE(10151),
      eE = XE(10185),
      AE = XE(1412);

    function PE(EE) {
      let {
        label: mE,
        onClick: XE,
        checked: uE,
        circleInfoText: OE,
        className: UE,
        disabled: DE,
        note: CE
      } = EE;
      return (0, AE.jsxs)("div", {
        "aria-disabled": DE || void 0,
        "data-pad-focusable": !0,
        className: qE()("SettingBox CheckboxContainer", {
          [UE]: UE,
          SettingBoxDisabled: DE
        }),
        onClick: () => {
          DE || XE(!uE)
        },
        children: [(0, AE.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, AE.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, AE.jsx)(pE.c, {
              className: "SettingsCheckbox",
              checked: uE,
              disabled: DE,
              onChange: () => {}
            })
          }), (0, AE.jsxs)("div", {
            className: "CheckboxText",
            children: [mE, OE && (0, AE.jsx)("span", {
              onClick: EE => EE.stopPropagation(),
              children: (0, AE.jsx)(lE.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: OE
              })
            })]
          })]
        }), CE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: CE
        })]
      })
    }

    function oE(EE) {
      let {
        name: mE,
        onChange: XE,
        min: OE,
        max: pE,
        step: UE,
        initValue: DE,
        circleInfoText: CE,
        format: IE,
        formatLabel: cE = IE,
        className: LE,
        padStep: ME,
        disabled: eE = !1,
        selectableMax: PE,
        cappedNote: oE,
        cappedNoteOnPush: JE = !1,
        note: TE,
        onChangeComplete: bE,
        labelAction: HE
      } = EE;
      const [hE, jE] = (0, uE.useState)(DE), zE = (0, uE.useRef)(DE), [QE, SE] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        DE !== zE.current && SE(!1), zE.current = DE, jE(DE)
      }), [DE]), (0, uE.useEffect)((() => {
        SE(!1)
      }), [PE]);
      const iE = void 0 !== PE && PE < pE,
        sE = iE ? {
          "--slider-selectable": (PE - OE) / (pE - OE)
        } : void 0,
        RE = iE && oE && (!JE || QE) ? oE : TE,
        BE = (0, AE.jsxs)("div", {
          className: "SliderText",
          children: [`${mE}: ${cE?cE(hE):hE}`, CE && (0, AE.jsx)(lE.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: CE
          })]
        });
      return (0, AE.jsxs)("div", {
        className: qE()("SettingBox SettingsSliderDiv", {
          [LE]: LE,
          SettingBoxDisabled: eE,
          SliderCapped: iE
        }),
        style: sE,
        children: [void 0 === HE && BE, void 0 !== HE && (0, AE.jsxs)("div", {
          className: "SliderHeader",
          children: [BE, HE]
        }), (0, AE.jsx)("div", {
          className: "SliderDiv",
          children: (0, AE.jsx)(yE, {
            value: hE,
            min: OE,
            max: pE,
            step: UE,
            onChange: EE => {
              if (iE && EE > PE && SE(!0), iE && EE >= PE && hE === PE) return;
              const mE = iE ? Math.min(EE, PE) : EE;
              iE && mE < PE && SE(!1), zE.current = mE, jE(mE), XE(mE)
            },
            onChangeComplete: bE && (() => {
              bE(zE.current)
            }),
            format: IE,
            padStep: ME,
            disabled: eE
          })
        }), RE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: RE
        })]
      })
    }
    const JE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function TE(EE) {
      var mE;
      return (null !== (mE = String(EE).split(".")[1]) && void 0 !== mE ? mE : "").length
    }

    function yE(EE) {
      let {
        value: mE,
        min: XE,
        max: pE,
        step: lE,
        onChange: UE,
        orientation: DE,
        reverse: qE,
        setIsChanging: CE,
        tooltip: IE,
        labels: cE,
        handleLabel: LE,
        format: PE,
        onChangeStart: oE,
        onChangeComplete: yE,
        padStep: bE,
        disabled: HE = !1
      } = EE;
      const hE = (0, uE.useRef)(null),
        jE = (0, uE.useRef)(null);
      (0, uE.useLayoutEffect)((() => {
        var EE, mE, XE;
        const uE = null !== (EE = null === (mE = hE.current) || void 0 === mE ? void 0 : mE.querySelector(".rangeslider")) && void 0 !== EE ? EE : null;
        null === uE || void 0 === uE || uE.setAttribute("data-pad-slider", ""), null === uE || void 0 === uE || uE.setAttribute("data-pad-focusable", ""), null === uE || void 0 === uE || null === (XE = uE.querySelector(".rangeslider__handle")) || void 0 === XE || XE.setAttribute("data-pad-slider-handle", ""), jE.current = uE
      }), []), (0, uE.useLayoutEffect)((() => {
        var EE, mE;
        HE ? null === (EE = jE.current) || void 0 === EE || EE.setAttribute("aria-disabled", "true") : null === (mE = jE.current) || void 0 === mE || mE.removeAttribute("aria-disabled")
      }), [HE]);
      const zE = Math.max(TE(lE), TE(XE)),
        QE = EE => {
          if (EE >= pE) return pE;
          if (EE <= XE) return XE;
          const mE = Number((Math.round((EE - XE) / lE) * lE + XE).toFixed(zE));
          return Math.min(pE, Math.max(XE, mE))
        },
        SE = (0, uE.useRef)(yE);
      SE.current = yE, (0, uE.useEffect)((() => {
        const EE = hE.current;
        if (!EE) return;
        const mE = EE => {
          var mE;
          JE.has(EE.key) && (null === (mE = SE.current) || void 0 === mE || mE.call(SE))
        };
        return EE.addEventListener("keyup", mE), () => {
          EE.removeEventListener("keyup", mE)
        }
      }), []);
      const iE = (0, uE.useRef)(null),
        sE = (0, uE.useRef)((() => {}));
      sE.current = () => {
        null === CE || void 0 === CE || CE(!1), null === yE || void 0 === yE || yE()
      }, (0, uE.useLayoutEffect)((() => {
        const EE = iE.current,
          mE = hE.current;
        let XE = !1;
        const uE = () => {
            EE.state.active && EE.handleEnd()
          },
          OE = EE => {
            XE = Array.from(EE.touches).some((EE => EE.target instanceof Node && mE.contains(EE.target))), "touchcancel" !== EE.type || XE || uE()
          },
          pE = () => {
            XE || document.hasFocus() || uE()
          },
          lE = EE => {
            XE || EE.buttons !== 1 << [0, 2, 1][EE.button] || uE()
          };
        return mE.addEventListener("touchstart", OE, !0), mE.addEventListener("touchend", OE, !0), mE.addEventListener("touchcancel", OE, !0), window.addEventListener("blur", pE), document.addEventListener("mousedown", lE, !0), () => {
          mE.removeEventListener("touchstart", OE, !0), mE.removeEventListener("touchend", OE, !0), mE.removeEventListener("touchcancel", OE, !0), window.removeEventListener("blur", pE), document.removeEventListener("mousedown", lE, !0), document.removeEventListener("mousemove", EE.handleDrag), document.removeEventListener("mouseup", EE.handleEnd), EE.state.active && sE.current()
        }
      }), []);
      const RE = (0, uE.useRef)(!1);
      return (0, ME.g)(jE, {
        adjust: EE => {
          if (HE) return;
          const uE = null !== bE && void 0 !== bE ? bE : Math.max(lE, Math.round((pE - XE) / 20 / lE) * lE),
            OE = QE(mE + EE * uE * (qE ? -1 : 1));
          OE !== mE && (null === oE || void 0 === oE || oE(), UE(OE), null === yE || void 0 === yE || yE())
        },
        setFraction: EE => {
          if (HE) return;
          const uE = QE(XE + (qE ? 1 - EE : EE) * (pE - XE));
          uE !== mE && (RE.current || (RE.current = !0, null === oE || void 0 === oE || oE()), UE(uE))
        },
        endDrag: () => {
          RE.current && (RE.current = !1, null === yE || void 0 === yE || yE())
        }
      }), (0, AE.jsx)("div", {
        ref: hE,
        style: {
          display: "contents"
        },
        ...eE.b,
        children: (0, AE.jsx)(OE.e, {
          ref: iE,
          value: mE,
          min: XE,
          max: pE,
          step: lE,
          onChange: (EE, mE) => {
            if ("keydown" !== mE.type) {
              if ("mousemove" === mE.type && 0 === mE.buttons) return void iE.current.handleEnd();
              if (iE.current.state.limit <= 0) return
            }
            UE(QE(EE))
          },
          orientation: DE,
          reverse: qE,
          tooltip: IE,
          labels: cE,
          handleLabel: LE,
          format: PE,
          onChangeStart: () => {
            null === oE || void 0 === oE || oE(), null === CE || void 0 === CE || CE(!0)
          },
          onChangeComplete: () => {
            sE.current()
          }
        })
      })
    }
    async function bE() {
      const EE = cE.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== CE.e.get("gameState") || (0, IE.v)() ? "confirm" : "cancel"
      });
      !0 === await EE.getResult() && (0, LE.reloadBloxd)()
    }

    function HE(EE) {
      let {
        label: mE,
        options: XE,
        value: uE,
        onChange: OE,
        circleInfoText: pE,
        note: DE
      } = EE;
      return (0, AE.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, AE.jsxs)("div", {
          className: "SliderText",
          children: [mE, pE && (0, AE.jsx)(lE.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: pE
          })]
        }), (0, AE.jsx)(UE.c, {
          ariaLabel: mE,
          options: XE,
          value: uE,
          onChange: OE
        }), DE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: DE
        })]
      })
    }
  },
  12496: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => PE,
      f: () => AE,
      g: () => CE,
      i: () => oE,
      j: () => JE,
      k: () => cE
    });
    var uE = XE(2288),
      OE = XE(2394);
    const pE = EE => EE >= 56320 && EE <= 57343,
      lE = EE => EE >= 55296 && EE <= 56319,
      UE = (EE, mE) => mE >= 2 && pE(EE.charCodeAt(mE - 1)) && lE(EE.charCodeAt(mE - 2)) ? mE - 2 : Math.max(0, mE - 1),
      DE = (EE, mE) => {
        let XE;
        var uE, OE;
        return XE = EE.start !== EE.end ? mE < 0 ? EE.start : EE.end : mE < 0 ? UE(EE.value, EE.start) : (uE = EE.value, (OE = EE.start) + 1 < uE.length && lE(uE.charCodeAt(OE)) && pE(uE.charCodeAt(OE + 1)) ? OE + 2 : Math.min(uE.length, OE + 1)), {
          value: EE.value,
          start: XE,
          end: XE
        }
      },
      qE = ["text", "search", "url", "email", "tel", "password", "number"],
      CE = EE => !(!(0, OE.f)(EE) || EE.isContentEditable || EE.hasAttribute("data-pad-no-osk")) && (EE instanceof HTMLTextAreaElement || EE instanceof HTMLInputElement && qE.includes(EE.type)),
      IE = EE => null !== EE.selectionStart,
      cE = EE => {
        var mE, XE;
        const {
          value: uE
        } = EE;
        return {
          value: uE,
          start: null !== (mE = EE.selectionStart) && void 0 !== mE ? mE : uE.length,
          end: null !== (XE = EE.selectionEnd) && void 0 !== XE ? XE : uE.length
        }
      },
      LE = (EE, mE, XE) => {
        if (EE.readOnly) return;
        const OE = EE instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(OE, "value").set.call(EE, mE.value), IE(EE) && EE.setSelectionRange(mE.start, mE.end), (0, uE.e)(EE, new InputEvent("input", {
          bubbles: !0,
          inputType: XE
        }))
      };
    let ME = !1;
    const eE = (EE, mE) => !!document.execCommand(EE, !1, mE) || (ME || (ME = !0, console.warn(`execCommand("${EE}") failed; the on-screen keyboard is setting the value directly`)), !1),
      AE = (EE, mE) => {
        eE("insertText", mE) || LE(EE, function(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const uE = EE.value.slice(0, EE.start),
            OE = EE.value.slice(EE.end);
          let pE = XE < 0 ? mE.length : Math.max(0, XE - uE.length - OE.length);
          pE > 0 && pE < mE.length && lE(mE.charCodeAt(pE - 1)) && pE--;
          const UE = mE.slice(0, pE),
            DE = uE.length + UE.length;
          return {
            value: uE + UE + OE,
            start: DE,
            end: DE
          }
        }(cE(EE), mE, EE.maxLength), "insertText")
      },
      PE = EE => {
        eE("delete") || LE(EE, (EE => {
          const mE = EE.start === EE.end ? UE(EE.value, EE.start) : EE.start;
          return {
            value: EE.value.slice(0, mE) + EE.value.slice(EE.end),
            start: mE,
            end: mE
          }
        })(cE(EE)), "deleteContentBackward")
      },
      oE = (EE, mE) => {
        if (!IE(EE)) return;
        const XE = DE(cE(EE), mE);
        EE.setSelectionRange(XE.start, XE.end)
      },
      JE = EE => {
        IE(EE) && 0 === EE.selectionStart && 0 === EE.selectionEnd && EE.setSelectionRange(EE.value.length, EE.value.length)
      }
  },
  12742: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      i: () => pE,
      l: () => lE,
      p: () => OE,
      s: () => UE
    });
    var uE = XE(2663);
    const OE = "controllerPadShopOpen",
      pE = EE => uE.m.includes(EE),
      lE = EE => Object.values(EE).some((EE => !1 !== EE.canBuy && !EE.isRewardedAd)),
      UE = (EE, mE, XE) => {
        var uE, OE, lE, UE;
        const DE = EE.filter((EE => !pE(EE))),
          qE = null !== mE && EE.includes(mE) ? mE : null;
        return null !== qE && !pE(qE) && XE(qE) ? qE : null !== (uE = null !== (OE = null !== (lE = null !== (UE = DE.find(XE)) && void 0 !== UE ? UE : DE[0]) && void 0 !== lE ? lE : qE) && void 0 !== OE ? OE : EE[0]) && void 0 !== uE ? uE : null
      },
      DE = EE => EE.userInput || EE.isRewardedAd || "boolean" === typeof EE.isSelected ? null : JSON.stringify([EE.image, EE.cost, EE.currency, EE.amount, EE.customTitle, EE.buyButtonText, EE.description, EE.canBuy])
  },
  12757: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => CE
    });
    var uE = XE(86),
      OE = XE(1979),
      pE = XE(2628),
      lE = XE(1931),
      UE = XE(1959),
      DE = XE(1412);
    const qE = () => {
        const EE = (0, lE.r)();
        if ((0, uE.useEffect)((() => {
            (0, lE.l)()
          }), []), !EE) return null;
        const {
          ControllerCategory: mE
        } = EE;
        return (0, DE.jsx)(UE.b, {
          children: (0, DE.jsx)(mE, {})
        })
      },
      CE = () => {
        var EE;
        const mE = (0, lE.r)(),
          [, XE] = (0, uE.useReducer)((EE => EE + 1), 0);
        return (0, OE.c)(pE.b, XE), null !== (EE = null === mE || void 0 === mE ? void 0 : mE.hasActivePad()) && void 0 !== EE && EE
      }
  },
  12485: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => hE,
      D: () => qE,
      F: () => zE,
      J: () => bE,
      L: () => HE,
      P: () => AE,
      R: () => DE,
      V: () => CE,
      d: () => PE,
      h: () => jE,
      i: () => yE,
      m: () => TE,
      p: () => ME,
      t: () => eE,
      v: () => cE,
      x: () => LE
    });
    var uE = XE(33),
      OE = XE(2288),
      pE = XE(12491),
      lE = XE(12496),
      UE = XE(3152);
    const DE = EE => (0, lE.g)(EE),
      qE = EE => {
        const mE = EE.getBoundingClientRect();
        return {
          x: mE.left + mE.width / 2,
          y: mE.top + mE.height / 2
        }
      },
      CE = (EE, mE, XE) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: EE.x,
        clientY: EE.y,
        screenX: EE.x,
        screenY: EE.y,
        button: mE,
        buttons: XE,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      IE = (EE, mE) => {
        (0, OE.e)(EE, mE)
      },
      cE = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const uE = 0 === XE ? 1 : 2;
        IE(EE, new PointerEvent("pointerdown", CE(mE, XE, uE))), IE(EE, new MouseEvent("mousedown", CE(mE, XE, uE)))
      },
      LE = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        IE(EE, new PointerEvent("pointerup", CE(mE, XE, 0))), IE(EE, new MouseEvent("mouseup", CE(mE, XE, 0)))
      },
      ME = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        cE(EE, mE, XE), LE(EE, mE, XE), IE(EE, 0 === XE ? new MouseEvent("click", CE(mE, 0, 0)) : new MouseEvent("contextmenu", CE(mE, 2, 0)))
      },
      eE = function(EE, mE, XE) {
        let {
          leaveBelow: uE = null,
          enterBelow: OE = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (EE !== mE) {
          if (null !== EE && void 0 !== EE && EE.isConnected) {
            const OE = {
              ...CE(XE, 0, 0),
              relatedTarget: mE
            };
            IE(EE, new PointerEvent("pointerout", OE)), IE(EE, new MouseEvent("mouseout", OE));
            const pE = EE => !!mE && EE.contains(mE) || !!uE && EE.contains(uE);
            for (let mE = EE; mE && !pE(mE); mE = mE.parentElement) IE(mE, new PointerEvent("pointerleave", {
              ...OE,
              bubbles: !1
            })), IE(mE, new MouseEvent("mouseleave", {
              ...OE,
              bubbles: !1
            }))
          }
          if (mE) {
            const uE = {
              ...CE(XE, 0, 0),
              relatedTarget: EE
            };
            IE(mE, new PointerEvent("pointerover", uE)), IE(mE, new MouseEvent("mouseover", uE));
            const pE = [],
              lE = mE => !(null === EE || void 0 === EE || !EE.isConnected) && mE.contains(EE) || !!OE && mE.contains(OE);
            for (let EE = mE; EE && !lE(EE); EE = EE.parentElement) pE.push(EE);
            for (const EE of pE.reverse()) IE(EE, new PointerEvent("pointerenter", {
              ...uE,
              bubbles: !1
            })), IE(EE, new MouseEvent("mouseenter", {
              ...uE,
              bubbles: !1
            }));
            IE(mE, new PointerEvent("pointermove", CE(XE, 0, 0))), IE(mE, new MouseEvent("mousemove", CE(XE, 0, 0)))
          }
        } else mE && (IE(mE, new PointerEvent("pointermove", CE(XE, 0, 0))), IE(mE, new MouseEvent("mousemove", CE(XE, 0, 0))))
      },
      AE = EE => {
        uE.n.DI(pE.h, EE)
      },
      PE = EE => {
        if (DE(EE)) return void AE(EE);
        const mE = EE.hasAttribute("data-pad-focusable") ? EE.querySelector("a[href]") : null,
          XE = null !== mE && void 0 !== mE ? mE : EE;
        ME(XE, qE(XE))
      },
      oE = ".Dropdown-root.is-open",
      JE = EE => {
        const mE = EE.querySelector(".Dropdown-control");
        return PE(mE), mE
      },
      TE = EE => {
        var mE;
        const XE = null !== (mE = EE.closest(oE)) && void 0 !== mE ? mE : EE.querySelector(oE);
        return XE ? JE(XE) : null
      },
      yE = EE => {
        for (const mE of document.querySelectorAll(oE)) mE.contains(EE) || JE(mE)
      },
      bE = EE => null !== EE.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      HE = EE => {
        const mE = EE ? document.elementFromPoint(EE.x, EE.y) : null;
        return !(null === mE || void 0 === mE || !mE.closest("[data-pad-repeat]"))
      },
      hE = EE => {
        var mE;
        return null !== (mE = [...EE.querySelectorAll("[data-pad-back]")].find(UE.p)) && void 0 !== mE ? mE : null
      },
      jE = EE => {
        const mE = hE(EE);
        return !!mE && (PE(mE), !0)
      },
      zE = EE => {
        var mE, XE, uE, OE;
        return null !== (mE = null !== (XE = null !== (uE = EE.getAttribute("data-pad-key")) && void 0 !== uE ? uE : EE.getAttribute("href")) && void 0 !== XE ? XE : null === (OE = EE.querySelector("a[href]")) || void 0 === OE ? void 0 : OE.getAttribute("href")) && void 0 !== mE ? mE : null
      }
  },
  10151: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      g: () => lE
    });
    var uE = XE(86);
    const OE = new WeakMap,
      pE = EE => {
        var mE;
        const XE = EE.closest("[data-pad-slider]");
        return XE && null !== (mE = OE.get(XE)) && void 0 !== mE ? mE : null
      },
      lE = (EE, mE) => {
        const XE = (0, uE.useRef)(mE);
        XE.current = mE, (0, uE.useEffect)((() => {
          if (EE.current) return ((EE, mE) => (OE.set(EE, mE), () => {
            OE.get(EE) === mE && OE.delete(EE)
          }))(EE.current, {
            adjust: EE => {
              XE.current.adjust(EE)
            },
            setFraction: EE => {
              XE.current.setFraction(EE)
            },
            endDrag: () => {
              XE.current.endDrag()
            }
          })
        }), [EE])
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
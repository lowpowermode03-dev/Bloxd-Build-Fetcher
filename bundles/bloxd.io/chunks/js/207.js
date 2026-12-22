export const id = 207;
export const ids = [207];
export const modules = {
  12816: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(26),
      XI = eI(1438),
      aI = eI(10176),
      KI = eI(1336);

    function SI(II) {
      let {
        note: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)(), {
        clientEscMenuOptions: SI
      } = (0, AI.n)(["clientEscMenuOptions"]);
      return (0, KI.jsx)(aI.e, {
        label: eI("touchSettings:actionButtons"),
        checked: SI.touchActionButtons,
        onClick: II => {
          AI.e.setClientEscMenuOptions({
            touchActionButtons: II
          })
        },
        circleInfoText: eI("touchSettings:actionButtonsInfo"),
        note: LI
      })
    }
  },
  12808: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fA,
      e: () => SA
    });
    var AI = eI(1438),
      XI = eI(73),
      aI = eI(2502),
      KI = eI(2510),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(1533),
      uI = eI(1853),
      yI = eI(26),
      TI = eI(121),
      HI = eI(767),
      vI = eI(10176),
      cI = eI(4126),
      JI = eI(2516),
      BI = eI(2523),
      hI = eI(12814),
      pI = eI(12816),
      zI = eI(435),
      dI = eI(1336);
    const CI = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function wI() {
      const {
        t: II
      } = (0, AI.C)(), {
        joystickMode: LI,
        touchSpeedCurve: eI,
        autorun: XI,
        jumpLock: aI,
        touchEdgeGuard: KI
      } = (0, yI.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(vI.g, {
          label: II("settingsMenu:joystick"),
          options: zI.Xb.map((LI => ({
            value: LI,
            label: II(CI[LI])
          }))),
          value: LI,
          onChange: II => {
            yI.e.setClientEscMenuOptions({
              joystickMode: II
            })
          },
          circleInfoText: II("settingsMenu:joystickInfo")
        }), (0, dI.jsx)(vI.e, {
          label: II("settingsMenu:preciseWalking"),
          checked: eI,
          onClick: II => {
            yI.e.setClientEscMenuOptions({
              touchSpeedCurve: II
            })
          },
          circleInfoText: II("settingsMenu:preciseWalkingInfo")
        }), (0, dI.jsx)(vI.e, {
          label: II("settingsMenu:autoRun"),
          checked: XI,
          onClick: II => {
            yI.e.setClientEscMenuOptions({
              autorun: II
            })
          },
          circleInfoText: II("settingsMenu:autoRunInfo")
        }), (0, dI.jsx)(vI.e, {
          label: II("settingsMenu:jumpLock"),
          checked: aI,
          onClick: II => {
            yI.e.setClientEscMenuOptions({
              jumpLock: II
            })
          },
          circleInfoText: II("settingsMenu:jumpLockInfo")
        }), (0, dI.jsx)(vI.e, {
          label: II("touchSettings:stopAtEdges"),
          checked: KI,
          onClick: II => {
            yI.e.setClientEscMenuOptions({
              touchEdgeGuard: II
            })
          },
          circleInfoText: II("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var mI = eI(1887),
      UI = eI(12825),
      sI = eI(4191),
      WI = eI(4275);

    function FI() {
      const {
        t: II
      } = (0, AI.C)(), {
        gameState: LI
      } = (0, yI.n)(["gameState"]), eI = (0, UI.i)((0, cI.j)("runningSpeed"), (0, cI.j)("walkingSpeed")), XI = !(0, sI.w)((0, WI.f)().hudElements, "sprint");
      return "inGame" !== LI || eI ? (0, dI.jsx)(vI.e, {
        label: II("touchSettings:sprintKey"),
        checked: XI,
        onClick: II => {
          (0, sI.cb)("sprint", !II), (0, mI.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: II ? "show" : "hide"
          })
        },
        circleInfoText: II("touchSettings:sprintKeyInfo")
      }) : null
    }
    var lI = eI(12827);

    function nI() {
      const {
        t: II
      } = (0, AI.C)(), {
        clientEscMenuOptions: LI
      } = (0, yI.n)(["clientEscMenuOptions"]);
      return (0, lI.d)() ? (0, dI.jsx)(vI.e, {
        label: II("settingsMenu:vibration"),
        checked: LI.vibration,
        onClick: II => {
          yI.e.setClientEscMenuOptions({
            vibration: II
          })
        },
        circleInfoText: II("settingsMenu:vibrationInfo")
      }) : null
    }
    var DI = eI(97),
      OI = eI(12832),
      MI = eI(1771),
      NI = eI(1743),
      ZI = eI(1794),
      jI = eI(12837);

    function QI(II) {
      let {
        className: LI,
        keepPlace: eI
      } = II;
      return eI ? (0, dI.jsx)("div", {
        className: fI()(LI, "Placeholder")
      }) : null
    }

    function iI(II) {
      let {
        id: LI,
        elements: eI,
        actionButtons: XI,
        keyNames: aI,
        className: KI,
        keepPlace: SI,
        onHidden: fI
      } = II;
      const {
        t: GI
      } = (0, AI.C)();
      if (!jI.k[LI].hide) return (0, dI.jsx)(QI, {
        className: KI,
        keepPlace: SI
      });
      const yI = (0, sI.w)(eI, LI);
      return (0, dI.jsx)(uI.W, {
        className: KI,
        ariaLabel: GI(yI ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, jI.t)(LI, XI, GI, aI)
        }),
        pressed: !yI,
        onClick: () => {
          fI(LI, !yI)
        },
        children: (0, dI.jsx)(MI.d, {
          name: yI ? "eye-slash" : "eye"
        })
      })
    }

    function VI(II) {
      var LI, eI;
      let {
        id: XI,
        elements: aI,
        actionButtons: KI,
        keyNames: SI,
        className: fI,
        keepPlace: GI,
        onlyWhenMoved: yI,
        locked: TI,
        sizeOnly: HI = !1,
        onReset: vI
      } = II;
      const {
        t: cI
      } = (0, AI.C)(), JI = HI ? 1 === (null !== (LI = null === (eI = aI[XI]) || void 0 === eI ? void 0 : eI[2]) && void 0 !== LI ? LI : 1) : (0, sI.M)(aI[XI]);
      return yI && JI ? (0, dI.jsx)(QI, {
        className: fI,
        keepPlace: GI
      }) : (0, dI.jsx)(uI.W, {
        className: fI,
        disabled: JI || TI,
        ariaLabel: cI("hudLayout:resetElement", {
          name: (0, jI.t)(XI, KI, cI, SI)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: XI
        },
        onClick: II => {
          yI && YI(II.currentTarget), vI(XI)
        },
        children: (0, dI.jsx)(MI.d, {
          name: "rotate-left"
        })
      })
    }

    function EI(II) {
      let {
        id: LI,
        actionButtons: eI,
        keyNames: XI,
        className: aI,
        keepPlace: KI,
        locked: SI,
        lockable: fI,
        onLocked: GI
      } = II;
      const {
        t: yI
      } = (0, AI.C)();
      return fI || SI ? (0, dI.jsx)(uI.W, {
        className: aI,
        ariaLabel: yI(SI ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, jI.t)(LI, eI, yI, XI)
        }),
        pressed: SI,
        active: SI,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${SI?"unlock":"lock"}:${LI}`
        },
        onClick: () => {
          GI(LI, !SI)
        },
        children: (0, dI.jsx)(MI.d, {
          name: SI ? "lock" : "lock-open"
        })
      }) : (0, dI.jsx)(QI, {
        className: aI,
        keepPlace: KI
      })
    }

    function xI(II) {
      let {
        className: LI,
        open: eI,
        name: XI,
        onToggle: aI
      } = II;
      const {
        t: KI
      } = (0, AI.C)();
      return (0, dI.jsx)(uI.W, {
        className: LI,
        ariaLabel: KI(eI ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: XI
        }),
        pressed: eI,
        analyticsClick: {
          id: "hud_layout.children",
          value: eI ? "close" : "open"
        },
        onClick: () => {
          aI(!eI)
        },
        children: (0, dI.jsx)(MI.d, {
          name: eI ? "angle-up" : "angle-down"
        })
      })
    }

    function YI(II) {
      const LI = II.closest("[data-hud-row]"),
        eI = null === LI || void 0 === LI ? void 0 : LI.querySelector(".HudElementRowName");
      LI && eI && function(II, LI) {
        var eI;
        II.contains(document.activeElement) && LI.focus({
          preventScroll: !0
        }), null === (eI = (0, ZI.i)()) || void 0 === eI || eI.handOverPadFocus(II, LI)
      }(LI, eI)
    }

    function rI() {
      const {
        t: II
      } = (0, AI.C)();
      return (0, dI.jsx)(uI.W, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: II => {
          YI(II.currentTarget), yI.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: II("hudLayout:fixJoystick")
      })
    }
    var RI = eI(1543),
      qI = eI(4910),
      tI = eI(5594),
      gI = eI(12844),
      PI = eI(12846);
    const bI = 1.65,
      kI = .68,
      oI = 1,
      IL = 14,
      LL = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      eL = 5,
      AL = ["Above", "Below", "Left", "Right"],
      XL = (II, LI) => II.left <= LI.left && II.top <= LI.top && II.right >= LI.right && II.bottom >= LI.bottom;
    var aL = eI(4269),
      KL = eI(4284),
      SL = eI(5982),
      fL = eI(441),
      GL = eI(1864),
      uL = eI(12850),
      yL = eI(4177);
    const TL = II => ({
      [jI.g]: II
    });

    function HL(II) {
      let {
        id: LI,
        slot: eI,
        icon: AI,
        label: aI,
        hidden: KI,
        className: SI,
        face: GI
      } = II;
      const uI = (0, XI.useRef)(null);
      return (0, XI.useLayoutEffect)((() => {
        GI && uI.current && (0, uL.i)(uI.current, GI)
      }), [GI]), (0, dI.jsxs)("div", {
        className: fI()("TouchKeyHit", `TouchSlot${eI}`, SI, {
          HudPreviewGhost: KI.has(LI)
        }),
        ...TL(LI),
        children: [GI && (0, dI.jsx)("div", {
          ref: uI,
          className: fI()("TouchKey", {
            Labelled: GI.classList.contains("Labelled")
          })
        }), !GI && (0, dI.jsxs)("div", {
          className: fI()("TouchKey", {
            Labelled: void 0 !== aI
          }),
          children: [AI && (0, dI.jsx)(MI.d, {
            name: AI
          }), void 0 !== aI && (0, dI.jsx)("span", {
            className: "TouchKeyLabel",
            children: aI
          })]
        })]
      })
    }

    function vL(II) {
      let {
        item: LI,
        selected: eI
      } = II;
      const AI = (0, XI.useRef)(null);
      return (0, XI.useLayoutEffect)((() => {
        AI.current && (0, uL.i)(AI.current, LI)
      }), [LI]), (0, dI.jsx)("div", {
        ref: AI,
        className: fI()("InvenItem", {
          Selected: eI
        })
      })
    }
    const cL = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function JL(II) {
      let {
        id: LI,
        hidden: eI,
        parked: AI,
        unslotted: XI
      } = II;
      return (0, dI.jsx)("div", {
        className: fI()("TopRightIcon", KL.s[LI], {
          HudPreviewGhost: eI.has(LI),
          [aL.d]: void 0 !== AI,
          [aL.f]: XI
        }),
        style: void 0 === AI ? void 0 : {
          "--parked": AI
        },
        children: (0, dI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...TL(LI),
          children: (0, dI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, dI.jsx)(MI.d, {
              name: cL[LI]
            })
          })
        })
      })
    }

    function BL(II) {
      let {
        portraitPhone: LI,
        hidden: eI,
        moved: AI
      } = II;
      const XI = [...sI.H].reverse(),
        aI = XI.filter((II => eI.has(II) && !AI.has(II))),
        KI = (0, yL.d)();
      return (0, dI.jsx)("div", {
        className: fI()("TopRightIcons TouchInGame", {
          Column: LI
        }),
        children: XI.map((II => {
          const LI = aI.indexOf(II);
          return [(0, dI.jsx)(JL, {
            id: II,
            hidden: eI,
            parked: LI < 0 ? void 0 : LI,
            unslotted: eI.has(II) && AI.has(II)
          }, II), "settings" === II && KI && (0, dI.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, dI.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, dI.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, dI.jsx)(MI.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function hL(II) {
      let {
        social: LI,
        hidden: eI,
        moved: AI
      } = II;
      const XI = sI.Y.filter((II => LI || "social" !== II)),
        aI = XI.filter((II => eI.has(II) && !AI.has(II)));
      return (0, dI.jsx)("div", {
        className: "LeftMenuButtons",
        ...TL("menuRow"),
        children: XI.map((II => {
          const LI = aI.indexOf(II);
          return (0, dI.jsxs)("div", {
            className: fI()("SecondaryButton LeftMenuButton", KL.s[II], {
              HudPreviewGhost: eI.has(II),
              [aL.d]: LI >= 0
            }),
            style: LI < 0 ? void 0 : {
              "--parked": LI
            },
            ...TL(II),
            children: ["settings" === II && (0, dI.jsx)(GL.e, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== II && (0, dI.jsx)(MI.d, {
              name: cL[II]
            })]
          }, II)
        }))
      })
    }

    function pL() {
      return (0, dI.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, dI.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, dI.jsx)("div", {
            className: "SocialBar",
            children: (0, dI.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, dI.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, dI.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, dI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, dI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, dI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, dI.jsx)(MI.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, dI.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, dI.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, dI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, dI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, dI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, dI.jsx)(MI.d, {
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
    const zL = [{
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

    function dL(II) {
      let {
        ghost: LI
      } = II;
      const {
        t: eI
      } = (0, AI.C)();
      return (0, dI.jsx)("div", {
        className: fI()("EffectInfosWrapper", {
          HudPreviewGhost: LI
        }),
        ...TL("effects"),
        children: zL.map((II => {
          let {
            icon: LI,
            labelKey: AI,
            level: XI,
            leftMs: aI
          } = II;
          return (0, dI.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, dI.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, dI.jsx)(MI.d, {
                name: LI
              })
            }), (0, dI.jsxs)("div", {
              className: fI()("EffectInfoRightSide", {
                Untimed: null === aI
              }),
              children: [(0, dI.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, dI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: eI(AI)
                }), XI > 1 && (0, dI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, fL.G)(XI)
                })]
              }), null !== aI && (0, dI.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, fL._)(aI)
              })]
            })]
          }, AI)
        }))
      })
    }
    var CL = eI(6744),
      wL = eI(12858);
    const mL = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      UL = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      sL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      WL = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function FL(II) {
      let {
        presence: LI,
        portraitPhone: eI,
        hidden: XI,
        actionButtons: aI,
        joystickFixed: KI,
        keysAbove: SI,
        auraBar: uI,
        moved: yI,
        newHud: HI = !1
      } = II;
      const {
        t: vI
      } = (0, AI.C)(), {
        faces: cI,
        items: JI
      } = LI, BI = II => ({
        HudPreviewGhost: (0, jI.D)(II, HI).some((II => XI.has(II)))
      }), hI = (0, dI.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, dI.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, dI.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, dI.jsx)("div", {
          className: "InGameHeaderGameName",
          children: vI("hudLayout:previewGameName")
        })]
      });
      return (0, dI.jsxs)("div", {
        className: fI()("InGameUi HudPreviewInGameUi", {
          [CL.e]: HI
        }),
        children: [HI && (0, dI.jsxs)("div", {
          className: wL.i,
          children: [hI, (0, dI.jsx)(hL, {
            social: TI.featureFlags.useSocialFeatures,
            hidden: XI,
            moved: yI
          })]
        }), !HI && (0, dI.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: hI
        }), (0, dI.jsx)("div", {
          className: "TopLeftElements",
          children: (0, dI.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, dI.jsxs)("div", {
              className: fI()("Chat", {
                MinTouchText: HI
              }),
              children: [(0, dI.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [vI("hudLayout:previewChatLine"), vI("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), vI("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((II => (0, dI.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, dI.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, dI.jsx)("div", {
                      className: "IndividualText",
                      children: II
                    })
                  })
                }, II)))
              }), !HI && (0, dI.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, dI.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: fI()("ChatIconWrapper SmallTextLight", BI("chat")),
                  ...TL("chat"),
                  children: (0, dI.jsx)(MI.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, dI.jsx)("div", {
                  className: "QuickChat",
                  children: (0, dI.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: fI()("QuickChatIconWrapper SmallTextLight", BI("quickChat")),
                    ...TL("quickChat"),
                    children: (0, dI.jsx)(MI.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !HI && (0, dI.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, dI.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, dI.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, dI.jsx)("div", {
                className: "TopRightIconsContainer",
                ...TL("menu"),
                children: (0, dI.jsx)(BL, {
                  portraitPhone: eI,
                  hidden: XI,
                  moved: yI
                })
              })
            }), TI.featureFlags.useSocialFeatures && (0, dI.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, dI.jsx)(pL, {})
            })]
          })
        }), (0, dI.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, dI.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, dI.jsxs)("div", {
            className: "TouchInteractKey",
            ...TL("interact"),
            children: [(0, dI.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, dI.jsx)(MI.d, {
                name: "hand-back-point-up"
              })
            }), (0, dI.jsx)("div", {
              children: vI("hudLayout:previewInteract")
            })]
          })
        }), (0, dI.jsx)("div", {
          className: "BottomCentre",
          children: (0, dI.jsxs)("div", {
            className: "BottomElements",
            children: [(0, dI.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, dI.jsx)(dL, {
                ghost: XI.has("effects")
              })
            }), (0, dI.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, dI.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...TL("hotbar"),
                children: (0, dI.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, dI.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, dI.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, dI.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, dI.jsx)(MI.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), uI && (0, dI.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, dI.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, dI.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, SL.f)("glint"),
                    alt: ""
                  }), (0, dI.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, dI.jsx)(GI.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, dI.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, dI.jsx)("div", {
                className: "HotBarRow",
                children: (0, dI.jsx)("div", {
                  className: fI()("HotBarContainer Touch", {
                    KeysAbove: SI
                  }),
                  children: (0, dI.jsxs)("div", {
                    className: "HotBar",
                    ...TL("hotbar"),
                    children: [(0, dI.jsxs)("div", {
                      className: fI()("TouchInventoryKeys", {
                        NoAuraBar: !uI
                      }),
                      children: [(0, dI.jsx)("div", {
                        className: fI()("TouchInventoryKey ShopKey", BI("shop"), {
                          Hidden: !LI.shop
                        }),
                        ...TL("shop"),
                        children: (0, dI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, dI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, dI.jsx)(MI.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, dI.jsx)("div", {
                        className: fI()("TouchInventoryKey BagKey", BI("bag"), {
                          Hidden: !LI.bag
                        }),
                        ...TL("bag"),
                        children: (0, dI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, dI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, dI.jsx)(MI.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, dI.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== JI && JI.map(((II, LI) => (0, dI.jsx)(vL, {
                        item: II,
                        selected: II.classList.contains("Selected")
                      }, LI))), null === JI && sL.map((II => {
                        const LI = WL[II];
                        return (0, dI.jsx)("div", {
                          className: fI()("InvenItem", {
                            Selected: 0 === II
                          }),
                          children: LI && (0, dI.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, dI.jsx)(MI.d, {
                              name: LI
                            })
                          })
                        }, II)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, dI.jsx)("div", {
              className: "BottomRightElements",
              children: (0, dI.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== cI && uL.g.map((II => {
                  const LI = cI[II];
                  return !LI && "U" === II && aI && cI.A ? (0, dI.jsx)(HL, {
                    id: "use",
                    slot: II,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: XI
                  }, II) : LI && (0, dI.jsx)(HL, {
                    id: uL.e[II],
                    slot: II,
                    face: LI,
                    className: mL[II],
                    hidden: XI
                  }, II)
                })), (0, uL.p)(LI, aI).map((II => (0, dI.jsx)(HL, {
                  id: uL.e[II],
                  slot: II,
                  icon: UL[II].icon,
                  label: vI(UL[II].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: XI
                }, II))), null === cI && (0, dI.jsxs)(dI.Fragment, {
                  children: [(0, dI.jsx)(HL, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: XI
                  }), (0, dI.jsx)(HL, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: XI
                  }), aI && (0, dI.jsxs)(dI.Fragment, {
                    children: [(0, dI.jsx)(HL, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: XI
                    }), (0, dI.jsx)(HL, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: XI
                    })]
                  }), (0, uL.h)(aI).map((II => (0, dI.jsx)(HL, {
                    id: uL.e[II],
                    slot: II,
                    icon: UL[II].icon,
                    label: vI(UL[II].labelKey),
                    hidden: XI
                  }, II))), (0, dI.jsx)(HL, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: XI
                  }), (0, dI.jsx)(HL, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: XI
                  }), (0, dI.jsx)(HL, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: XI
                  })]
                })]
              })
            })]
          })
        }), (0, dI.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, dI.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, dI.jsxs)("div", {
              className: fI()("Joystick Resting HudPreviewJoystick", {
                Floating: !KI
              }),
              ...TL("joystick"),
              children: [(0, dI.jsx)("div", {
                className: "JoystickBase"
              }), (0, dI.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), LI.sprint && (0, dI.jsx)("div", {
            className: fI()("TouchSprintHit", BI("sprint"), {
              AtHome: !KI
            }),
            ...TL("sprint"),
            children: (0, dI.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, dI.jsx)(MI.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var lL = eI(1360),
      nL = eI(6735),
      DL = eI(6747);
    const OL = "HudPreviewDoc",
      ML = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      NL = new Set([OL, ...Object.values(ML), ...Object.values(DL.c)]),
      ZL = new Set(sI.z.map(KL.G)),
      jL = new Set(KL.m),
      QL = 'style, link[rel="stylesheet"]';

    function iL(II, LI, eI, AI) {
      const XI = new Map,
        aI = new Set,
        KI = new URL(II.baseURI).origin,
        SI = LI => {
          var eI;
          if ("LINK" !== LI.nodeName) return !0;
          const AI = null === (eI = LI.getAttribute("href")) || void 0 === eI ? void 0 : eI.trim();
          if (!AI) return !1;
          try {
            return new URL(AI, II.baseURI).origin === KI
          } catch {
            return !1
          }
        };
      let fI = null;
      const GI = () => {
          fI !== (0 === aI.size) && (fI = 0 === aI.size, null === AI || void 0 === AI || AI(fI))
        },
        uI = II => {
          const LI = II.cloneNode(!0);
          if ("LINK" === LI.tagName) {
            aI.add(LI);
            const II = () => {
              aI.delete(LI), GI()
            };
            LI.addEventListener("load", II), LI.addEventListener("error", II), eI && LI.addEventListener("load", eI)
          }
          return LI
        },
        yI = () => {
          const AI = function(II) {
              const LI = [...II.body.children].filter((II => II.matches(QL)));
              return [...II.head.querySelectorAll(QL), ...LI]
            }(II).filter(SI),
            KI = new Set(AI);
          for (const [II, LI] of XI) KI.has(II) || (LI.remove(), XI.delete(II), aI.delete(LI));
          let fI = null;
          for (let II = AI.length - 1; II >= 0; II--) {
            const aI = AI[II];
            let KI = XI.get(aI);
            KI ? "STYLE" === aI.tagName && KI.textContent !== aI.textContent && (KI.textContent = aI.textContent, null === eI || void 0 === eI || eI()) : (KI = uI(aI), XI.set(aI, KI), LI.head.insertBefore(KI, fI)), fI = KI
          }
          GI()
        };
      yI();
      const TI = new MutationObserver(yI);
      return TI.observe(II.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), TI.observe(II.body, {
        childList: !0
      }), () => {
        TI.disconnect()
      }
    }

    function VL(II, LI, eI) {
      const AI = [...II.documentElement.classList].filter((II => !NL.has(II) && !jL.has(II))),
        XI = [...LI.documentElement.classList].filter((II => jL.has(II))),
        aI = [OL, ML.hotbar, ML.hasShop, ML.hasBag, ...Object.values(DL.c)];
      "above" === eI ? aI.push(ML.keysAbove) : "bagOnly" === eI && aI.push(ML.bagOnly), LI.documentElement.className = [...AI, ...aI, ...XI].join(" ")
    }
    const EL = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      xL = Object.values(DL.d);

    function YL(II, LI, eI, AI, XI) {
      let aI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const KI = (0, sI.D)(eI, AI, "joystick"),
        SI = (0, KL.I)((0, KL.V)(eI, AI, XI), AI),
        fI = SI.classes.filter((II => !ZL.has(II))),
        GI = LI.documentElement,
        uI = eI.hudLayouts[AI].hudSafe,
        yI = (0, KL.M)(uI, window.innerWidth, window.innerHeight, rL(), uI ? (0, KL.Z)(LI) : 0);
      (0, KL.$)({
        ...SI,
        classes: fI
      }, {
        vars: GI,
        safe: GI,
        classes: GI
      }), GI.style.setProperty("--preview-joystick-shift-left", `${yI[3]}px`), GI.style.setProperty("--preview-joystick-shift-bottom", `${yI[2]}px`), GI.style.setProperty("--preview-joystick-scale", String(KI[2])), (0, nL.d)(GI, LI, eI, AI, aI);
      for (const TI of EL) GI.style.setProperty(TI, II.documentElement.style.getPropertyValue(TI) || "0px");
      for (const TI of xL) GI.style.setProperty(TI, II.documentElement.style.getPropertyValue(TI))
    }

    function rL() {
      return (0, KL.R)(yI.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function RL(II) {
      return (0, KL.A)(rL(), (0, KL.Z)(II))
    }

    function qL(II, LI, eI) {
      const AI = II.documentElement.style,
        XI = (0, KL.O)(LI),
        aI = AI.getPropertyValue(XI);
      try {
        return eI((II => {
          AI.setProperty(XI, String(II))
        }))
      } finally {
        "" === aI ? AI.removeProperty(XI) : AI.setProperty(XI, aI)
      }
    }

    function tL(II, LI) {
      const [eI, AI] = qL(II, "hotbar", (LI => {
        const eI = eI => {
          var AI, XI;
          return LI(eI), null !== (AI = null === (XI = II.querySelector(".HotBarGameItemsContainer")) || void 0 === XI ? void 0 : XI.getBoundingClientRect().width) && void 0 !== AI ? AI : 0
        };
        return [eI(1), eI(sI.g)]
      }));
      return eI <= 0 ? sI.g : Math.min(sI.g, Math.max(1, Math.floor(AI / eI / LI + 1e-6) * LI))
    }
    const gL = 3,
      PL = .5,
      bL = II => II.right - II.left;
    const kL = (II, LI) => Math.abs((0, gI.c)(II).x - (0, gI.c)(LI).x) + Math.abs((0, gI.c)(II).y - (0, gI.c)(LI).y) + Math.abs(bL(II) - bL(LI));

    function oL(II, LI, eI, AI, XI) {
      let {
        canKeep: aI = () => !0,
        passes: KI = gL,
        before: SI
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const fI = LI.hudLayouts[eI].hudLocked.filter(aI);
      if (0 === fI.length) return LI;
      const GI = [...jI.c].filter((AI => !fI.includes(AI) && (0, sI.D)(II, eI, AI).join() === (0, sI.D)(LI, eI, AI).join())),
        uI = II => {
          const LI = (0, gI.R)(GI.flatMap((LI => II[LI] ? [II[LI]] : [])));
          return {
            ...II,
            cluster: null !== LI && void 0 !== LI ? LI : void 0
          }
        };
      let yI = null;
      const TI = II => {
          yI = II;
          const LI = XI(II);
          return LI && {
            ...LI,
            boxes: uI(LI.boxes)
          }
        },
        HI = SI ? {
          ...SI,
          boxes: uI(SI.boxes)
        } : TI(II),
        vI = HI && TI(LI);
      if (!HI || !vI) return LI;
      const cI = HI.boxes;
      let JI = vI.boxes;
      const BI = HI.keysAbove !== vI.keysAbove,
        hI = BI || Boolean(HI.shopAlone) !== Boolean(vI.shopAlone),
        pI = new Set(fI.filter((II => !(0, jI.x)(II) || !("bag" === II ? BI : hI))));
      let zI = LI;
      for (let wI = 0; wI < KI && pI.size > 0; wI++) {
        var dI, CI;
        const II = new Map;
        for (const LI of pI) {
          const XI = cI[LI],
            aI = JI[LI],
            KI = XI && aI ? Ie((0, sI.D)(zI, eI, LI), XI, aI, AI) : null;
          KI ? II.set(LI, KI) : pI.delete(LI)
        }
        if (0 === II.size) break;
        let XI = zI;
        for (const [LI, AI] of II) XI = (0, sI.pb)(XI, eI, LI, AI);
        const aI = null === (dI = TI(XI)) || void 0 === dI ? void 0 : dI.boxes;
        if (!aI) return LI;
        let KI = zI;
        for (const [LI, AI] of II) {
          const II = aI[LI];
          II && kL(cI[LI], II) < kL(cI[LI], JI[LI]) - PL ? KI = (0, sI.pb)(KI, eI, LI, AI) : pI.delete(LI)
        }
        if (KI === zI) break;
        const SI = [...II.keys()].every((II => pI.has(II)));
        zI = SI ? XI : KI;
        const fI = SI ? aI : null === (CI = TI(zI)) || void 0 === CI ? void 0 : CI.boxes;
        if (!fI) return LI;
        JI = fI
      }
      return yI !== zI && XI(zI), zI
    }

    function Ie(II, LI, eI, AI) {
      let [XI, aI, KI] = II;
      const SI = {};
      bL(eI) > 0 && Math.abs(bL(LI) - bL(eI)) > PL && (SI.scale = Math.max(sI.k, Math.min(sI.g, KI * bL(LI) / bL(eI))));
      const fI = (0, gI.c)(LI).x - (0, gI.c)(eI).x,
        GI = (0, gI.c)(LI).y - (0, gI.c)(eI).y;
      return (Math.abs(fI) > PL || Math.abs(GI) > PL) && (SI.dx = XI + fI / AI.width, SI.dy = aI + GI / AI.height), void 0 === SI.scale && void 0 === SI.dx ? null : SI
    }
    const Le = 40,
      ee = 5,
      Ae = 6,
      Xe = Le / 2,
      ae = 8;
    let Ke = 0;

    function Se() {
      return Ke > 0
    }
    const fe = II => 0 === II.dx && 0 === II.dy,
      Ge = .001,
      ue = II => Math.abs(II.dx) >= 5e-4 || Math.abs(II.dy) >= 5e-4 ? II : {
        dx: II.dx,
        dy: II.dy < 0 ? -.001 : Ge
      };

    function ye(II) {
      let {
        preview: LI,
        stageRef: eI,
        ringRef: AI,
        centreLineRef: aI,
        snapCentre: KI,
        ready: SI,
        measure: fI,
        k: GI,
        viewport: uI,
        boxes: yI,
        pieces: TI,
        selected: HI,
        insets: vI,
        layout: cI,
        canMove: JI,
        onSelect: BI,
        onMove: hI,
        newHud: pI = !1
      } = II;
      const zI = (0, XI.useRef)(null),
        dI = (0, XI.useCallback)((() => null !== zI.current), []),
        CI = (II, LI) => {
          if (!LI) return null;
          const eI = (0, gI.c)(II.origin),
            AI = (0, gI.c)(LI),
            XI = (II.to.dx - II.from.dx) * uI.width,
            aI = (II.to.dy - II.from.dy) * uI.height,
            KI = LI.right - LI.left,
            SI = LI.bottom - LI.top;
          return {
            skew: {
              x: AI.x - eI.x - XI,
              y: AI.y - eI.y - aI
            },
            box: {
              left: eI.x - KI / 2,
              top: eI.y - SI / 2,
              right: eI.x + KI / 2,
              bottom: eI.y + SI / 2
            }
          }
        },
        wI = (II, eI) => {
          var XI;
          const KI = zI.current;
          if (!KI || KI.pointerId !== II.pointerId) return;
          zI.current = null, null === (XI = aI.current) || void 0 === XI || XI.classList.remove("Shown", "Snapped");
          const SI = AI.current;
          if (SI && null !== KI.ringStyle && SI.setAttribute("style", KI.ringStyle), eI && KI.moved) {
            const II = fe(KI.to) ? null : fI(KI.id),
              LI = II ? (0, gI.P)(II, (0, gI.L)(uI.width, uI.height, vI)) : {
                x: 0,
                y: 0
              },
              eI = {
                dx: KI.to.dx + LI.x / uI.width,
                dy: KI.to.dy + LI.y / uI.height
              },
              AI = fe(KI.to) ? eI : ue(eI);
            hI(KI.id, AI.dx, AI.dy)
          } else LI(KI.id, null), eI && KI.tapPick && BI(KI.tapPick)
        };
      return {
        busy: dI,
        handlers: {
          onPointerDown: II => {
            var LI;
            if (!SI || zI.current || !II.target.closest(".HudPreviewHandle")) return;
            const AI = eI.current.getBoundingClientRect(),
              XI = {
                x: (II.clientX - AI.left) / GI,
                y: (II.clientY - AI.top) / GI
              },
              aI = (0, gI.H)(XI, TI, Le / GI),
              KI = null !== HI ? jI.o.get(HI) : void 0,
              fI = void 0 !== KI && null !== (0, gI.H)(XI, TI.filter((II => {
                let {
                  id: LI
                } = II;
                return KI.has(LI)
              })), Le / GI),
              uI = null !== HI && (0, sI.W)(HI) ? yI[HI] : void 0,
              vI = void 0 !== uI && (0, gI.g)(uI, XI) && (aI === HI || null !== aI && (0, aL.u)(aI, cI.hudElements[aI], pI)),
              hI = fI || vI ? HI : null,
              dI = null !== hI,
              CI = null !== hI && void 0 !== hI ? hI : aI;
            if (!CI) return;
            if (function(II) {
                Ke++;
                const LI = eI => {
                  eI.pointerId === II && (Ke = Math.max(0, Ke - 1), window.removeEventListener("pointerup", LI, !0), window.removeEventListener("pointercancel", LI, !0))
                };
                window.addEventListener("pointerup", LI, !0), window.addEventListener("pointercancel", LI, !0)
              }(II.pointerId), !JI(CI)) return void BI(dI && aI ? aI : CI);
            BI(CI);
            const [wI, mI] = null !== (LI = cI.hudElements[CI]) && void 0 !== LI ? LI : [0, 0], UI = {
              dx: wI,
              dy: mI
            }, WI = {
              skew: {
                x: 0,
                y: 0
              },
              box: yI[CI]
            };
            zI.current = {
              id: CI,
              pointerId: II.pointerId,
              startX: II.clientX,
              startY: II.clientY,
              origin: yI[CI],
              from: UI,
              to: UI,
              moved: !1,
              home: fe(UI) ? {
                centre: (0, gI.c)(yI[CI]),
                anchor: WI
              } : null,
              away: fe(UI) ? null : WI,
              anchor: WI,
              ringStyle: null,
              tapPick: dI ? aI : null
            }, II.currentTarget.setPointerCapture(II.pointerId)
          },
          onPointerMove: II => {
            const eI = zI.current;
            if (!eI || eI.pointerId !== II.pointerId) return;
            const XI = II.clientX - eI.startX,
              SI = II.clientY - eI.startY;
            if (!eI.moved && Math.hypot(XI, SI) < ee) return;
            const yI = !eI.moved;
            var TI, HI;
            (eI.moved = !0, yI) && (eI.ringStyle = null !== (TI = null === (HI = AI.current) || void 0 === HI ? void 0 : HI.getAttribute("style")) && void 0 !== TI ? TI : null);
            const cI = (0, gI.L)(uI.width, uI.height, vI);
            if (!eI.home) {
              var JI;
              eI.to = {
                dx: 0,
                dy: 0
              }, LI(eI.id, eI.to);
              const II = fI(eI.id),
                AI = null !== (JI = CI(eI, II)) && void 0 !== JI ? JI : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: eI.origin
                },
                XI = (0, gI.c)(eI.origin);
              eI.home = {
                centre: II ? (0, gI.c)(II) : {
                  x: XI.x - eI.from.dx * uI.width,
                  y: XI.y - eI.from.dy * uI.height
                },
                anchor: AI
              }
            }
            const BI = eI.home;
            let hI = !1;
            const dI = II => {
                hI = !1;
                let AI = (0, gI.r)(II.box, XI / GI, SI / GI, cI);
                const aI = uI.width / 2;
                if (KI && Math.abs((0, gI.c)(eI.origin).x + AI.x - aI) <= ae / GI) {
                  const LI = aI - (0, gI.c)(eI.origin).x,
                    XI = (0, gI.r)(II.box, LI, AI.y, cI);
                  hI = Math.abs(XI.x - LI) < .01, hI && (AI = XI)
                }
                const fI = (0, gI.A)(eI.from, AI.x - II.skew.x, AI.y - II.skew.y, uI.width, uI.height);
                eI.to = ue(fI), eI.anchor = II, LI(eI.id, eI.to)
              },
              wI = (0, gI.r)(BI.anchor.box, XI / GI, SI / GI, cI),
              mI = aI.current,
              UI = (0, gI.c)(eI.origin),
              WI = ((0, sI.S)(eI.id, pI) ? Xe : Ae) / GI;
            if (Math.abs(UI.x + wI.x - BI.centre.x) <= WI && Math.abs(UI.y + wI.y - BI.centre.y) <= WI) eI.to = {
              dx: 0,
              dy: 0
            }, eI.anchor = BI.anchor, hI = KI && Math.abs(BI.centre.x - uI.width / 2) < 1, LI(eI.id, eI.to);
            else if (eI.away) dI(eI.away);
            else {
              var FI;
              dI(BI.anchor), eI.away = null !== (FI = CI(eI, fI(eI.id))) && void 0 !== FI ? FI : BI.anchor, dI(eI.away)
            }
            null === mI || void 0 === mI || mI.classList.add("Shown"), null === mI || void 0 === mI || mI.classList.toggle("Snapped", hI), (II => {
              const LI = AI.current;
              if (LI) {
                const {
                  skew: eI,
                  box: AI
                } = II.anchor;
                LI.style.left = AI.left * GI + "px", LI.style.top = AI.top * GI + "px", LI.style.width = (AI.right - AI.left) * GI + "px", LI.style.height = (AI.bottom - AI.top) * GI + "px", LI.style.translate = `${((II.to.dx-II.from.dx)*uI.width+eI.x)*GI}px ${((II.to.dy-II.from.dy)*uI.height+eI.y)*GI}px`
              }
            })(eI)
          },
          onPointerUp: II => {
            wI(II, !0)
          },
          onPointerCancel: II => {
            wI(II, !1)
          }
        }
      }
    }
    var Te = eI(10203),
      He = eI(12863),
      ve = eI(12883),
      ce = eI(12890),
      Je = eI(12897);
    const Be = "<!DOCTYPE html><html><head></head><body></body></html>";

    function he(II) {
      return II.map((II => {
        let {
          id: LI,
          box: eI
        } = II;
        return `${LI}:${eI.left},${eI.top},${eI.right},${eI.bottom}`
      })).join(";")
    }

    function pe(II) {
      const LI = [],
        eI = LI => (0, sI.S)(LI) && !II.documentElement.classList.contains((0, KL.K)(LI));
      for (const SI of II.querySelectorAll(`[${jI.g}]`)) {
        if (SI.matches(".TouchInventoryKey.Hidden")) continue;
        const II = eI(SI.getAttribute(jI.g)) ? SI.querySelector(".ScaleOnHover") : null,
          AI = (null !== II && void 0 !== II ? II : SI).getBoundingClientRect();
        (AI.width > 0 || AI.height > 0) && LI.push({
          id: SI.getAttribute(jI.g),
          box: (0, gI.h)(AI)
        })
      }
      const AI = II => (0, gI.R)(LI.filter((LI => {
          let {
            id: eI
          } = LI;
          return II(eI)
        })).map((II => {
          let {
            box: LI
          } = II;
          return LI
        }))),
        XI = {};
      for (const SI of new Set(LI.map((II => II.id)))) XI[SI] = AI((II => II === SI));
      for (const [SI, fI] of jI.o) {
        const II = AI((II => fI.has(II)));
        II && (XI[SI] = II)
      }
      const aI = II.querySelector(".TouchInventoryKeys"),
        KI = aI ? (0, gI.h)(aI.getBoundingClientRect()) : null;
      return {
        boxes: XI,
        pieces: LI,
        pairHome: KI
      }
    }

    function ze(II, LI, eI) {
      const AI = LI.right - LI.left,
        XI = LI.bottom - LI.top;
      return qL(II, "cluster", (LI => {
        const aI = eI => {
            LI(eI);
            const AI = [...II.querySelectorAll(`[${jI.g}]:not(.HudPreviewGhost)`)].filter((II => jI.c.has(II.getAttribute(jI.g)))).map((II => (0, gI.h)(II.getBoundingClientRect()))),
              XI = (0, gI.R)(AI);
            return XI ? {
              w: XI.right - XI.left,
              h: XI.bottom - XI.top
            } : null
          },
          KI = II => !II || II.w <= AI && II.h <= XI,
          SI = aI(1),
          fI = aI(sI.g);
        if (!SI || KI(fI)) return sI.g;
        const GI = (II, LI, eI) => LI > II ? 1 + (eI - II) * (sI.g - 1) / (LI - II) : sI.g;
        let uI = Math.floor(Math.min(sI.g, GI(SI.w, fI.w, AI), GI(SI.h, fI.h, XI)) / eI + 1e-6) * eI;
        for (; uI > 1 && !KI(aI(uI));) uI = Math.round(100 * (uI - eI)) / 100;
        return Math.max(1, uI)
      }))
    }

    function de(II) {
      VL(document, II, "ends");
      const LI = (0, Je.b)(II);
      return VL(document, II, LI), (0, ve.b)(II, {
        inGame: !1
      }), LI
    }

    function Ce(II) {
      return "above" === de(II)
    }

    function we(II) {
      const LI = II.querySelector(".TouchInventoryKey.ShopKey");
      return null !== LI && "1" === getComputedStyle(LI).getPropertyValue("--touch-shop-above").trim()
    }

    function me(II, LI) {
      let {
        layout: eI,
        orientation: AI,
        viewport: aI,
        replicaKey: KI,
        joystickFixed: SI,
        newHud: fI = !1,
        busy: GI
      } = LI;
      const [uI, yI] = (0, XI.useState)(null), [TI, HI] = (0, XI.useState)({
        boxes: {},
        pieces: []
      }), [vI, cI] = (0, XI.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [JI, BI] = (0, XI.useState)("ends"), [hI, pI] = (0, XI.useState)(!1), [zI, dI] = (0, XI.useState)(!1), CI = (0, XI.useCallback)((II => {
        pI(II), II && dI(!0)
      }), []), wI = eI.hudLayouts[AI].hudSafe;
      (0, XI.useLayoutEffect)((() => function(II, LI) {
        const eI = II.contentDocument;
        try {
          eI.open(), eI.write(Be), eI.close()
        } catch {
          const eI = () => {
            const AI = II.contentDocument;
            "about:srcdoc" === (null === AI || void 0 === AI ? void 0 : AI.URL) && "complete" === AI.readyState && (II.removeEventListener("load", eI), LI(AI))
          };
          return II.addEventListener("load", eI), II.srcdoc = Be, () => {
            II.removeEventListener("load", eI)
          }
        }
        return LI(eI), () => {}
      }(II.current, yI)), [II]);
      const mI = (0, XI.useCallback)((() => {
          uI && ((0, aL.w)(uI), function(II) {
            const LI = II.querySelector(`.${wL.i}`),
              eI = LI ? `${LI.offsetHeight}px` : "",
              AI = II.documentElement.style;
            AI.getPropertyValue(wL.d) !== eI && AI.setProperty(wL.d, eI)
          }(uI), HI(pe(uI)), cI(function(II, LI) {
            const eI = RL(II),
              [AI, XI, aI, KI] = LI ? (0, KL.C)(LI, window.innerWidth, window.innerHeight, eI) : eI;
            return {
              top: AI,
              right: XI,
              bottom: aI,
              left: KI
            }
          }(uI, wI)))
        }), [uI, wI]),
        UI = (0, XI.useCallback)((() => {
          uI && BI(de(uI))
        }), [uI]),
        sI = (0, XI.useRef)((() => {}));
      return sI.current = () => {
        UI(), GI() || mI()
      }, (0, XI.useLayoutEffect)((() => {
        if (uI) return iL(document, uI, (() => {
          sI.current()
        }), CI)
      }), [uI, CI]), (0, XI.useLayoutEffect)(UI, [UI, aI]), (0, XI.useLayoutEffect)((() => {
        uI && (VL(document, uI, JI), YL(document, uI, eI, AI, SI, fI), UI(), mI())
      }), [uI, eI, AI, JI, KI, SI, fI, aI, mI, UI]), (0, XI.useEffect)((() => {
        var II;
        if (!uI) return;
        const LI = new ResizeObserver((() => {
          GI() || mI()
        }));
        for (const eI of uI.querySelectorAll(`[${jI.g}]`)) LI.observe(eI);
        return null === (II = uI.fonts) || void 0 === II || II.ready.then(mI), () => {
          LI.disconnect()
        }
      }), [uI, mI, GI, KI]), {
        doc: uI,
        boxes: TI.boxes,
        pieces: TI.pieces,
        insets: vI,
        keysAbove: "above" === JI,
        ready: hI,
        settled: zI
      }
    }
    const Ue = 250;

    function se(II) {
      var LI;
      const {
        layout: eI,
        orientation: aI,
        selected: KI,
        onSelect: SI,
        onMove: GI,
        canMove: uI,
        actionButtons: yI,
        joystickFixed: TI,
        presence: HI,
        keyNames: vI,
        maxHeight: JI,
        apiRef: BI,
        newHud: hI
      } = II, {
        t: pI
      } = (0, AI.C)(), zI = function() {
        const [II, LI] = (0, qI.e)();
        return (0, XI.useMemo)((() => ({
          width: II,
          height: LI
        })), [II, LI])
      }(), CI = (null !== (LI = (0, cI.c)("maxAuraLevel")) && void 0 !== LI ? LI : 0) > 0, wI = eI.hudLayouts[aI], mI = (0, XI.useRef)(null), UI = (0, XI.useRef)(null), WI = (0, XI.useRef)(null), FI = (0, XI.useRef)(null), lI = (0, XI.useRef)(null), nI = (0, XI.useRef)(null), OI = (0, tI.c)(mI).width, NI = OI > 0 ? (0, gI.J)(OI, zI.width, zI.height, JI) : 0, ZI = (0, XI.useRef)((() => !1)), QI = (0, XI.useCallback)((() => ZI.current()), []), iI = `${yI}:${TI}:${CI}:${hI}`, {
        doc: VI,
        boxes: EI,
        pieces: xI,
        insets: YI,
        keysAbove: rI,
        ready: RI,
        settled: SL
      } = me(WI, {
        layout: eI,
        orientation: aI,
        viewport: zI,
        replicaKey: iI,
        joystickFixed: TI,
        newHud: hI,
        busy: QI
      }), fL = (0, XI.useCallback)((function(II) {
        VI && function(II, LI, eI, AI, XI) {
          YL(document, II, LI, eI, AI, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === XI ? Ce(II) : ("bag" !== XI && "inventory" !== XI && "hotbar" !== XI || (0, He.b)(II), (0, ce.o)(II))
        }(VI, II, aI, TI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, hI)
      }), [VI, aI, TI, hI]), GL = (0, XI.useCallback)((II => {
        if (!VI || !SL) return null;
        fL(II);
        const LI = Ce(VI),
          eI = function(II, LI) {
            let {
              boxes: eI,
              pieces: AI,
              pairHome: XI
            } = II;
            const aI = AI.find((II => jI.m.has(II.id)));
            if (!aI || !XI) return eI;
            const KI = (0, gI.c)(XI),
              SI = LI(aI.id),
              fI = bL(aI.box) / SI / 2,
              GI = (aI.box.bottom - aI.box.top) / SI / 2;
            return {
              ...eI,
              inventory: {
                left: KI.x - fI,
                top: KI.y - GI,
                right: KI.x + fI,
                bottom: KI.y + GI
              }
            }
          }(pe(VI), (LI => (0, sI.D)(II, aI, LI)[2]));
        return {
          boxes: eI,
          keysAbove: LI,
          shopAlone: we(VI)
        }
      }), [VI, SL, fL, aI]), uL = (0, XI.useRef)(null), yL = (0, XI.useRef)(null), TL = (0, XI.useRef)(eI);
      TL.current = eI;
      const HL = (0, XI.useCallback)((() => {
        null !== uL.current && (cancelAnimationFrame(uL.current), uL.current = null)
      }), []);
      (0, XI.useEffect)((() => HL), [eI, HL]);
      const vL = (0, XI.useRef)(-1 / 0),
        {
          lockable: cL
        } = II,
        JL = (0, XI.useCallback)((function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (fL(II, LI), vL.current = performance.now(), !SL || 0 === eI.hudLayouts[aI].hudLocked.length) return;
          const AI = eI;
          HL(), uL.current = requestAnimationFrame((() => {
            var eI;
            if (uL.current = null, TL.current !== AI) return;
            const XI = (null === (eI = yL.current) || void 0 === eI ? void 0 : eI.from) === AI ? yL.current.measured : GL(AI);
            XI && (yL.current = {
              from: AI,
              measured: XI
            }), fL(XI ? oL(AI, II, aI, zI, GL, {
              canKeep: cL,
              passes: 1,
              before: XI
            }) : II, LI)
          }))
        }), [fL, SL, eI, aI, zI, GL, cL, HL]),
        BL = ye({
          preview: (II, LI) => {
            LI ? JL((0, sI.pb)(eI, aI, II, LI), II) : (HL(), fL(eI, II))
          },
          stageRef: UI,
          ringRef: FI,
          centreLineRef: lI,
          snapCentre: eI.hudSnapCentre,
          ready: SL,
          measure: II => {
            const LI = VI && RI ? pe(VI).boxes[II] : void 0;
            return LI && (0, gI.k)(LI, zI.width, zI.height) ? LI : null
          },
          k: NI,
          viewport: zI,
          boxes: EI,
          pieces: xI,
          selected: KI,
          insets: YI,
          layout: wI,
          canMove: uI,
          onSelect: SI,
          onMove: (II, LI, eI) => {
            HL(), GI(II, LI, eI)
          },
          newHud: hI
        });
      (0, XI.useLayoutEffect)((() => {
        ZI.current = BL.busy
      }), [BL.busy]);
      const hL = (0, XI.useRef)([]),
        pL = (0, XI.useRef)(wI.hudElements);
      (0, XI.useEffect)((() => {
        for (const XI of Object.keys(wI.hudElements)) {
          var II, LI, eI, AI;
          (null !== (II = null === (LI = wI.hudElements[XI]) || void 0 === LI ? void 0 : LI[2]) && void 0 !== II ? II : 1) > (null !== (eI = null === (AI = pL.current[XI]) || void 0 === AI ? void 0 : AI[2]) && void 0 !== eI ? eI : 1) && uI(XI) && !(0, aL.u)(XI, wI.hudElements[XI], hI) && hL.current.push(...(0, jI.C)(XI, rI, uI))
        }
        pL.current = wI.hudElements
      }), [wI.hudElements, uI, rI, hI]), (0, XI.useEffect)((() => {
        if (!RI) return;
        const II = (0, gI.L)(zI.width, zI.height, YI);
        for (const eI of (0, jI.y)(hL.current.splice(0), EI, II, uI)) {
          const AI = EI[eI];
          if (!AI || BL.busy() || !(0, gI.k)(AI, zI.width, zI.height)) continue;
          const XI = (0, gI.P)(AI, II);
          if (0 !== XI.x || 0 !== XI.y) {
            var LI;
            const [II, AI] = null !== (LI = wI.hudElements[eI]) && void 0 !== LI ? LI : [0, 0];
            GI(eI, II + XI.x / zI.width, AI + XI.y / zI.height, !0)
          }
        }
      }), [EI, RI]), (0, XI.useImperativeHandle)(BI, (() => ({
        setScale: (II, LI) => {
          JL((0, sI.pb)(eI, aI, II, {
            scale: LI
          }))
        },
        setKeyStyle: II => {
          fL({
            ...eI,
            ...II
          })
        },
        keepLocks: (II, LI) => (HL(), oL(II, LI, aI, zI, GL, {
          canKeep: cL
        })),
        setSafe: II => {
          const LI = (0, KL.C)(II, zI.width, zI.height, RL(null !== VI && void 0 !== VI ? VI : document));
          JL((0, sI.wb)(eI, aI, II)), nI.current && (nI.current.style.inset = LI.map((II => II * NI + "px")).join(" "))
        }
      })), [fL, JL, GL, HL, cL, VI, eI, aI, zI, NI]);
      const zL = (0, sI.v)(wI.hudElements),
        dL = KI ? EI[KI] : void 0,
        CL = KI ? (0, jI.t)(KI, yI, pI, vI) : "",
        wL = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        mL = KI && dL ? function(II, LI, eI, AI, XI, aI, KI) {
          var SI;
          let fI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const GI = (LI.left + LI.right) / 2,
            uI = (LI.top + LI.bottom) / 2,
            yI = ([...eI].reduce(((II, LI) => II + (LL.test(LI) ? oI : kI)), 0) * KI + IL) / XI,
            TI = bI * KI / XI,
            HI = eL / XI,
            vI = {
              Above: {
                left: GI - yI / 2,
                top: LI.top - HI - TI,
                right: GI + yI / 2,
                bottom: LI.top - HI
              },
              Below: {
                left: GI - yI / 2,
                top: LI.bottom + HI,
                right: GI + yI / 2,
                bottom: LI.bottom + HI + TI
              },
              Left: {
                left: LI.left - HI - yI,
                top: uI - TI / 2,
                right: LI.left - HI,
                bottom: uI + TI / 2
              },
              Right: {
                left: LI.right + HI,
                top: uI - TI / 2,
                right: LI.right + HI + yI,
                bottom: uI + TI / 2
              }
            },
            cI = (0, jI.p)(II, fI),
            JI = AI.filter((eI => {
              let {
                id: AI,
                box: XI
              } = eI;
              return AI !== II && !(cI.includes(AI) && XL(XI, LI))
            }));
          return null !== (SI = AL.find((II => {
            const LI = vI[II];
            return LI.left >= 0 && LI.top >= 0 && LI.right <= aI.width && LI.bottom <= aI.height && !JI.some((II => {
              let {
                box: eI
              } = II;
              return (0, gI.o)(LI, eI, 0)
            }))
          }))) && void 0 !== SI ? SI : null
        }(KI, dL, CL, xI, NI, zI, wL, hI) : null,
        UL = KI ? (0, PI.c)(KI, xI, wI, hI) : [],
        sL = new Set((0, aL.s)(wI.hudElements, hI)),
        WL = UL.join(),
        nL = (0, XI.useRef)(II.onReady);
      nL.current = II.onReady, (0, XI.useEffect)((() => {
        var II;
        null === (II = nL.current) || void 0 === II || II.call(nL, SL)
      }), [SL]);
      const DL = (0, XI.useRef)(II.onMeasured);
      (0, XI.useLayoutEffect)((() => {
        DL.current = II.onMeasured
      }));
      const OL = (0, XI.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ML = [he(xI), zI.width, zI.height, YI.top, YI.right, YI.bottom, YI.left, RI, iI].join("|");
      (0, XI.useEffect)((() => {
        const II = WL ? WL.split(",") : [],
          LI = () => {
            var LI;
            null === (LI = DL.current) || void 0 === LI || LI.call(DL, EI, II, OL.current.caps)
          };
        let eI;
        const AI = () => {
          const II = TL.current;
          if (!VI || II === OL.current.layout && ML === OL.current.input) return !1;
          const XI = vL.current + Ue - performance.now();
          return II === OL.current.layout && (XI > 0 || QI()) ? (eI = setTimeout((() => {
            AI() && LI()
          }), Math.max(XI, Ue / 4)), !1) : (OL.current = {
            layout: II,
            input: ML,
            caps: {
              hotbar: tL(VI, sI.m),
              cluster: ze(VI, (0, gI.L)(zI.width, zI.height, YI), sI.m)
            }
          }, !0)
        };
        return AI(), LI(), () => {
          clearTimeout(eI)
        }
      }), [EI, WL, VI, zI, YI, ML, QI]);
      const NL = II => ({
        left: II.left * NI,
        top: II.top * NI,
        width: (II.right - II.left) * NI,
        height: (II.bottom - II.top) * NI
      });
      return (0, dI.jsx)("div", {
        ref: mI,
        className: "HudPreviewBox",
        style: {
          height: zI.height * NI
        },
        children: (0, dI.jsxs)("div", {
          ref: UI,
          className: "HudPreviewStage",
          style: {
            width: zI.width * NI,
            height: zI.height * NI
          },
          children: [(0, dI.jsx)("iframe", {
            ref: WI,
            className: "HudPreviewFrame",
            title: pI("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: zI.width,
              height: zI.height,
              transform: `scale(${NI})`
            }
          }), VI && (0, DI.createPortal)((0, dI.jsx)(FL, {
            presence: HI,
            portraitPhone: (0, lL.q)(zI.width, zI.height),
            hidden: zL,
            actionButtons: yI,
            joystickFixed: TI,
            keysAbove: rI,
            auraBar: CI,
            moved: sL,
            newHud: hI
          }), VI.body), (0, dI.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...BL.handlers,
            ...Te.b,
            children: [(0, dI.jsx)("div", {
              ref: nI,
              className: "HudPreviewSafeZone",
              style: {
                top: YI.top * NI,
                right: YI.right * NI,
                bottom: YI.bottom * NI,
                left: YI.left * NI
              }
            }), xI.map(((II, LI) => {
              let {
                id: eI,
                box: AI
              } = II;
              return (0, dI.jsx)("div", {
                className: "HudPreviewHandle",
                style: NL((0, gI.s)(AI, Le / NI))
              }, `${eI}:${LI}`)
            })), wI.hudLocked.filter((II => !(0, aL.p)(II, hI))).map((II => {
              const LI = EI[II];
              return LI && (0, dI.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: LI.right * NI,
                  top: LI.top * NI
                },
                children: (0, dI.jsx)(MI.d, {
                  name: "lock"
                })
              }, II)
            })), (0, dI.jsx)("div", {
              ref: lI,
              className: "HudPreviewCentreLine",
              style: {
                left: zI.width / 2 * NI
              }
            }), KI && dL && (0, dI.jsx)("div", {
              ref: FI,
              className: fI()("HudPreviewRing", {
                Fixed: !uI(KI),
                Overlap: UL.length > 0
              }),
              style: NL(dL),
              children: mL && (0, dI.jsx)("span", {
                className: fI()("HudPreviewRingLabel", mL),
                children: CL
              })
            })]
          })]
        })
      })
    }
    var We = eI(5600);
    const Fe = "hudFullScreen";

    function le(II) {
      let {
        onClose: LI,
        onUndo: eI,
        undoSteps: aI,
        closePopup: KI,
        children: SI,
        ...GI
      } = II;
      const {
        t: yI
      } = (0, AI.C)(), TI = (0, XI.useRef)(null);
      (0, RI.p)("popup", TI, LI),
      function(II) {
        const LI = (0, XI.useRef)(II);
        LI.current = II, (0, XI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Fe]: !0
          }, "");
          let II = !1;
          const eI = () => {
            II = !0, LI.current()
          };
          return window.addEventListener("popstate", eI), () => {
            var LI;
            window.removeEventListener("popstate", eI), !II && null !== (LI = window.history.state) && void 0 !== LI && LI[Fe] && window.history.back()
          }
        }), [])
      }(LI), (0, XI.useEffect)((() => {
        function II(II) {
          if ("Escape" === II.key) {
            if (II.stopPropagation(), II.repeat) return;
            (null !== KI && void 0 !== KI ? KI : LI)()
          }
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [LI, KI]);
      const [HI, vI] = (0, XI.useState)(!1), {
        onReady: cI
      } = GI, JI = (0, XI.useCallback)((II => {
        vI(II), null === cI || void 0 === cI || cI(II)
      }), [cI]), BI = (0, XI.useRef)(null), hI = (0, XI.useRef)(null);
      (0, We.c)(BI, !HI), (0, We.c)(hI, !HI);
      const pI = (0, XI.useRef)(null),
        zI = (0, tI.c)(pI).height;
      return (0, DI.createPortal)((0, dI.jsxs)("div", {
        ref: TI,
        className: fI()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === GI.orientation
        }),
        children: [(0, dI.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, dI.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, dI.jsx)("div", {
              ref: BI,
              children: (0, dI.jsx)(uI.W, {
                className: "HudEditorUndo",
                disabled: 0 === aI,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: eI,
                children: yI("hudLayout:undo")
              })
            }), (0, dI.jsx)(uI.f, {
              className: "HudEditorDone",
              onClick: LI,
              padDefaultFocus: !0,
              children: yI("hudLayout:done")
            })]
          }), (0, dI.jsx)("div", {
            ref: hI,
            className: "HudEditorScroll",
            children: SI
          })]
        }), (0, dI.jsx)("div", {
          ref: pI,
          className: "HudEditorStage",
          children: zI > 0 && (0, dI.jsx)(se, {
            ...GI,
            maxHeight: zI,
            onReady: JI
          })
        })]
      }), document.body)
    }
    var ne = eI(12900);
    const De = [{
        colour: eI(4200).b,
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
      Oe = 250;

    function Me(II) {
      let {
        colour: LI,
        previewApi: eI,
        flushRef: aI
      } = II;
      const {
        t: KI
      } = (0, AI.C)(), [SI, fI] = (0, XI.useState)(null), GI = (0, XI.useRef)(null), uI = (0, XI.useRef)(), yI = (0, XI.useRef)(!1), TI = (0, XI.useCallback)((() => {
        clearTimeout(uI.current), null !== GI.current && ((0, sI.fb)(GI.current), GI.current = null)
      }), []);
      (0, XI.useEffect)((() => TI), [TI]);
      const HI = (0, XI.useCallback)((() => {
        TI(), fI(null)
      }), [TI]);
      return (0, XI.useImperativeHandle)(aI, (() => HI), [HI]), (0, dI.jsx)(ne.e, {
        label: KI("hudLayout:keyColour"),
        value: null !== SI && void 0 !== SI ? SI : LI,
        swatches: De.map((II => ({
          colour: II.colour,
          label: KI(`hudLayout:keyColour_${II.name}`)
        }))),
        customLabel: KI("hudLayout:keyColourCustom"),
        onChange: II => {
          var LI;
          GI.current = II, fI(II), null === (LI = eI.current) || void 0 === LI || LI.setKeyStyle({
            hudKeyColour: II
          }), clearTimeout(uI.current), uI.current = setTimeout(HI, Oe), yI.current || (yI.current = !0, (0, mI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ne = ".HudEditorScroll",
      Ze = 150,
      je = 1500;
    const Qe = II => `${Math.round(100*II)}%`;

    function ie(II) {
      let {
        info: LI,
        tuple: eI,
        props: XI
      } = II;
      const {
        t: aI
      } = (0, AI.C)();
      return (0, dI.jsx)(vI.i, {
        name: aI("hudLayout:size"),
        min: sI.k,
        max: sI.g,
        step: sI.m,
        initValue: eI[2],
        disabled: XI.locked.has(LI.id),
        selectableMax: XI.scaleCaps[LI.id],
        cappedNote: aI("hudLayout:sizeCapped"),
        format: Qe,
        onChange: II => {
          XI.onScalePreview(LI.id, II)
        },
        onChangeComplete: II => {
          XI.onScale(LI.id, II)
        }
      })
    }

    function Ve(II) {
      const {
        t: LI
      } = (0, AI.C)(), {
        present: eI,
        elements: aI,
        selected: KI,
        onSelect: SI,
        onHidden: GI,
        onReset: uI,
        note: yI,
        actionButtons: TI,
        keyNames: HI,
        locked: vI,
        lockable: cI,
        onLocked: JI
      } = II, {
        rowIconsOpen: BI,
        onRowIconsOpen: hI,
        newHud: pI = !1
      } = II, zI = (0, XI.useRef)(null), CI = null !== KI && (BI || !(0, sI.S)(KI, pI));
      return (0, XI.useEffect)((() => {
        var II;
        const LI = KI ? null === (II = zI.current) || void 0 === II ? void 0 : II.querySelector(`[data-hud-row="${KI}"]`) : null;
        if (!LI) return;
        const eI = LI.closest(Ne),
          AI = performance.now();
        let XI = null;
        const aI = () => {
            clearInterval(fI), null === eI || void 0 === eI || eI.removeEventListener("scroll", SI)
          },
          SI = () => {
            Se() || aI()
          },
          fI = setInterval((() => {
            const II = performance.now();
            II - AI > je ? aI() : Se() ? XI = null : null === XI ? XI = II : II - XI >= Ze && (aI(), function(II) {
              const LI = II.closest(Ne);
              if (!LI) return;
              const {
                top: eI,
                bottom: AI
              } = LI.getBoundingClientRect(), XI = eI + 8, aI = AI - 8, KI = II.getBoundingClientRect();
              KI.top < XI ? LI.scrollBy({
                top: KI.top - XI,
                behavior: "smooth"
              }) : KI.bottom > aI && LI.scrollBy({
                top: Math.min(KI.bottom - aI, KI.top - XI),
                behavior: "smooth"
              })
            }(LI))
          }), 50);
        return null === eI || void 0 === eI || eI.addEventListener("scroll", SI, {
          passive: !0
        }), aI
      }), [KI, CI]), (0, dI.jsx)("div", {
        ref: zI,
        className: "SettingBoxGroup HudElementList",
        children: (0, jI.q)(pI).filter((II => eI.has(II.id) && (BI || !(0, sI.S)(II.id, pI)))).map((eI => {
          const AI = (0, sI.F)(aI, eI.id),
            XI = (0, sI.w)(aI, eI.id),
            zI = eI.id === KI,
            CI = yI(eI.id, zI);
          return (0, dI.jsxs)("div", {
            "data-hud-row": eI.id,
            className: fI()("SettingBox HudElementRow", {
              Open: zI,
              Hidden: XI,
              Child: void 0 !== eI.parent,
              Grandchild: (0, jI.p)(eI.id, pI).length > 1
            }),
            children: [(0, dI.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, dI.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": zI,
                onClick: () => {
                  SI(eI.id)
                },
                children: (0, dI.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, jI.t)(eI.id, TI, LI, HI), 1 !== AI[2] && !zI && (0, dI.jsxs)(dI.Fragment, {
                    children: [" ", (0, dI.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Qe(AI[2])
                    })]
                  }), " ", (0, dI.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, dI.jsx)(EI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eI.id,
                actionButtons: TI,
                keyNames: HI,
                locked: vI.has(eI.id),
                lockable: cI(eI.id),
                onLocked: JI
              }), (0, sI.W)(eI.id) && (0, dI.jsx)(xI, {
                className: "HudElementRowIcon",
                open: BI,
                name: (0, jI.t)(eI.id, TI, LI, HI),
                onToggle: hI
              }), !(0, sI.W)(eI.id) && (0, dI.jsx)(iI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eI.id,
                elements: aI,
                actionButtons: TI,
                keyNames: HI,
                onHidden: GI
              }), (0, dI.jsx)(VI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: vI.has(eI.id),
                sizeOnly: (0, aL.p)(eI.id, pI),
                id: eI.id,
                elements: aI,
                actionButtons: TI,
                keyNames: HI,
                onReset: uI
              })]
            }), zI && (0, dI.jsx)(ie, {
              info: eI,
              tuple: AI,
              props: II
            }), CI && (0, dI.jsx)("div", {
              className: "HudElementNote",
              children: CI
            })]
          }, eI.id)
        }))
      })
    }
    var Ee = eI(6727);
    const xe = 2,
      Ye = II => {
        const LI = KL.v * ("sides" === II ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(LI / xe) * xe)
      };

    function re(II, LI, eI) {
      const [AI, XI, aI, KI] = II;
      return "sides" === LI ? [AI, eI, aI, eI] : [eI, XI, eI, KI]
    }
    const Re = [null, null, null, null],
      qe = II => `${II}px`;

    function te(II) {
      let {
        safe: LI,
        onPreview: eI,
        onCommit: aI
      } = II;
      const {
        t: KI
      } = (0, AI.C)(), SI = (0, KL.C)(null !== LI && void 0 !== LI ? LI : Re, window.innerWidth, window.innerHeight, RL(document).map(Math.round)), fI = (0, XI.useRef)(null !== LI && void 0 !== LI ? LI : Re);
      fI.current = null !== LI && void 0 !== LI ? LI : Re;
      const GI = II => {
        const LI = Math.min(Ye(II), "sides" === II ? Math.max(SI[1], SI[3]) : Math.max(SI[0], SI[2]));
        return (0, dI.jsx)(vI.i, {
          name: KI("sides" === II ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Ye(II),
          step: xe,
          initValue: LI,
          format: qe,
          onChange: LI => {
            eI(re(fI.current, II, LI))
          },
          onChangeComplete: AI => {
            if (AI === LI) return void eI(fI.current);
            const XI = re(fI.current, II, AI);
            fI.current = XI, aI(XI), (0, mI.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: II
            })
          }
        })
      };
      return (0, dI.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, dI.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, dI.jsx)("div", {
            children: KI("hudLayout:safeZone")
          }), (0, dI.jsx)(uI.W, {
            active: null === LI,
            pressed: null === LI,
            onClick: () => {
              aI(null)
            },
            children: KI("hudLayout:safeZoneAuto")
          })]
        }), GI("sides"), GI("ends")]
      })
    }
    const ge = 50;
    const Pe = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function be(II) {
      let {
        onClose: LI
      } = II;
      const {
        t: eI
      } = (0, AI.C)(), aI = (0, sI.ob)(), {
        clientEscMenuOptions: KI
      } = (0, yI.n)(["clientEscMenuOptions"]), SI = (0, WI.g)(), fI = KI.experimentalNewHud, GI = aI.hudLayouts[SI], [TI, HI] = (0, XI.useState)(null), {
        rowIconsOpen: cI,
        onRowIconsOpen: JI,
        select: BI
      } = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [AI, aI] = (0, XI.useState)((() => (0, sI.bb)(eI).some((LI => void 0 !== II.hudElements[LI] || II.hudLocked.includes(LI))))), KI = (0, XI.useCallback)((II => {
          LI(II), (0, sI.S)(II, eI) && aI(!0)
        }), [LI, eI]);
        return {
          rowIconsOpen: AI,
          onRowIconsOpen: aI,
          select: KI
        }
      }(GI, HI, fI), [hI, pI] = (0, XI.useState)([]), [zI, CI] = (0, XI.useState)(null), [wI, UI] = function() {
        const [II, LI] = (0, XI.useState)({}), eI = (0, XI.useCallback)((II => {
          LI((LI => [...new Set([...Object.keys(LI), ...Object.keys(II)])].every((eI => LI[eI] === II[eI])) ? LI : II))
        }), []);
        return [II, eI]
      }(), FI = (0, XI.useCallback)(((II, LI, eI) => {
        pI(LI), UI(eI);
        const AI = Object.keys(II);
        CI((II => (null === II || void 0 === II ? void 0 : II.size) === AI.length && AI.every((LI => II.has(LI))) ? II : new Set(AI)))
      }), [UI]), {
        gameState: lI
      } = (0, yI.n)(["gameState"]), [nI] = (0, XI.useState)((() => "inGame" === lI ? (0, uL.u)(document) : uL.d)), DI = (0, XI.useRef)(null), OI = (0, Ee.u)(KI.joystickMode), NI = KI.touchActionButtons, ZI = (0, XI.useMemo)((() => (0, uL.q)(nI, NI)), [nI, NI]), QI = (0, XI.useMemo)((() => new Set((0, uL.p)(nI, NI).map((II => uL.e[II])))), [nI, NI]);
      (0, XI.useEffect)((() => {
        (0, mI.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const iI = function(II, LI) {
          const eI = (0, XI.useRef)([]),
            AI = (0, XI.useRef)(II),
            [aI, KI] = (0, XI.useState)(0),
            SI = (0, XI.useCallback)((II => {
              II !== AI.current && (eI.current.push(AI.current), eI.current.length > ge && eI.current.shift(), AI.current = II, KI(eI.current.length))
            }), []);
          (0, XI.useEffect)((() => {
            SI((0, sI.r)())
          }), [II, SI]), (0, XI.useEffect)((() => {
            eI.current = [], KI(0)
          }), [LI]);
          const fI = (0, XI.useCallback)((II => {
            SI((0, sI.r)()), II() && (AI.current = (0, sI.r)())
          }), [SI]);
          return {
            steps: aI,
            onUndo: (0, XI.useCallback)((() => {
              SI((0, sI.r)());
              const II = eI.current.pop();
              KI(eI.current.length), II && fI((() => (0, sI.kb)(II)))
            }), [SI, fI]),
            amend: fI
          }
        }(aI, SI),
        VI = (0, XI.useRef)(null),
        [EI, xI] = (0, XI.useState)(!1),
        YI = (0, XI.useCallback)((() => {
          xI(!1)
        }), []),
        RI = (0, XI.useMemo)((() => new Set(GI.hudLocked.filter((II => !(0, aL.p)(II, fI))))), [GI.hudLocked, fI]),
        qI = II => {
          var LI, eI;
          const AI = (0, sI.r)(),
            XI = II(AI);
          return (0, sI.kb)(null !== (LI = null === (eI = DI.current) || void 0 === eI ? void 0 : eI.keepLocks(AI, XI)) && void 0 !== LI ? LI : XI)
        },
        tI = (II, LI) => qI((eI => (0, sI.pb)(eI, SI, II, LI))),
        gI = II => ("joystick" !== II || OI) && !(0, aL.u)(II, GI.hudElements[II], fI),
        PI = II => ("joystick" !== II || OI) && !RI.has(II) && !(0, aL.p)(II, fI),
        bI = new Set((0, jI.q)(fI).map((II => II.id)).filter((II => {
          const LI = sI.x[II].hiddenByDefault && !(0, uL.l)(nI, II);
          return null === zI || zI.has(II) || (0, sI.w)(GI.hudElements, II) && !LI
        }))),
        kI = {
          present: bI,
          actionButtons: NI,
          keyNames: ZI,
          scaleCaps: wI,
          elements: GI.hudElements,
          selected: TI,
          onSelect: BI,
          rowIconsOpen: cI,
          onRowIconsOpen: JI,
          newHud: fI,
          onScalePreview: (II, LI) => {
            var eI;
            null === (eI = DI.current) || void 0 === eI || eI.setScale(II, LI)
          },
          onScale: (II, LI) => {
            tI(II, {
              scale: LI
            }), (0, mI.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${II}`
            })
          },
          onHidden: (II, LI) => {
            tI(II, {
              hidden: LI
            }), (0, mI.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${LI?"hide":"show"}:${II}`
            })
          },
          onReset: II => {
            tI(II, (0, aL.p)(II, fI) ? {
              scale: 1
            } : sI.c)
          },
          locked: RI,
          lockable: gI,
          onLocked: (II, LI) => {
            qI((eI => (0, sI.tb)(eI, SI, II, LI)))
          },
          note: (II, LI) => {
            const AI = LI && hI.length > 0 ? (0, dI.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, dI.jsx)(MI.d, {
                name: "triangle-exclamation"
              }), eI("hudLayout:overlapsNote", {
                names: (0, jI.r)(hI, NI, eI, ZI)
              })]
            }) : null;
            if (LI && function(II, LI) {
                return "joystick" === II && !LI
              }(II, OI)) return (0, dI.jsxs)(dI.Fragment, {
              children: [AI, (0, dI.jsx)("span", {
                children: eI("hudLayout:floatingJoystickNote")
              }), (0, dI.jsx)(rI, {})]
            });
            if (AI) return AI;
            const XI = LI && RI.has(II) ? eI("hudLayout:lockedNote") : null,
              aI = LI && QI.has(II) ? eI("hudLayout:contextSlotNote") : null;
            if (XI || aI) return (0, dI.jsxs)(dI.Fragment, {
              children: [XI && (0, dI.jsx)("span", {
                children: XI
              }), aI && (0, dI.jsx)("span", {
                children: aI
              })]
            });
            if (LI && (0, aL.u)(II, GI.hudElements[II], fI) && PI(II)) return eI("hudLayout:rowIconNote");
            const KI = (0, aL.p)(II, fI) ? "hudLayout:menuKeyNote" : Pe[II];
            return LI && KI ? eI(KI) : (0, jI.x)(II) && (0, sI.w)(GI.hudElements, II) ? eI("hudLayout:inventoryHiddenNote", {
              name: (0, jI.t)(II, NI, eI, ZI)
            }) : null
          }
        };
      return (0, dI.jsxs)(le, {
        layout: aI,
        orientation: SI,
        selected: TI,
        onSelect: BI,
        onMove: function(II, LI, eI) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? iI.amend((() => tI(II, {
            dx: LI,
            dy: eI
          }))) : (tI(II, {
            dx: LI,
            dy: eI
          }), (0, mI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${II}`
          }))
        },
        canMove: PI,
        actionButtons: NI,
        joystickFixed: OI,
        presence: nI,
        keyNames: ZI,
        apiRef: DI,
        onMeasured: FI,
        lockable: gI,
        newHud: fI,
        onClose: LI,
        onUndo: () => {
          var II;
          null === (II = VI.current) || void 0 === II || II.call(VI), iI.onUndo()
        },
        undoSteps: iI.steps,
        closePopup: EI ? YI : null,
        children: [(0, dI.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, dI.jsx)("div", {
            className: "HudLayoutHint",
            children: eI("hudLayout:editorHint")
          }), (0, dI.jsx)("div", {
            className: "HudLayoutOrientation",
            children: eI("landscape" === SI ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, dI.jsx)(Ve, {
            ...kI
          }), (0, dI.jsx)("div", {
            className: "HudLayoutHeading",
            children: eI("hudLayout:lookHeading")
          }), (0, dI.jsx)(Me, {
            colour: aI.hudKeyColour,
            flushRef: VI,
            previewApi: DI
          }), (0, dI.jsx)(vI.i, {
            name: eI("hudLayout:opacity"),
            min: sI.f,
            max: 1,
            step: .05,
            initValue: aI.hudKeyOpacity,
            format: II => `${Math.round(100*II)}%`,
            circleInfoText: eI("hudLayout:opacityInfo"),
            onChange: II => {
              var LI;
              null === (LI = DI.current) || void 0 === LI || LI.setKeyStyle({
                hudKeyOpacity: II
              })
            },
            onChangeComplete: II => {
              (0, sI.ib)(II), (0, mI.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, dI.jsx)(vI.g, {
            label: eI("hudLayout:shape"),
            options: sI.I.map((II => ({
              value: II,
              label: eI(`hudLayout:shape_${II}`)
            }))),
            value: aI.hudShape,
            onChange: II => {
              qI((LI => ({
                ...LI,
                hudShape: II
              }))), (0, mI.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: II
              })
            }
          }), (0, dI.jsx)("div", {
            className: "HudLayoutHeading",
            children: eI("hudLayout:layoutHeading")
          }), (0, dI.jsx)(te, {
            safe: GI.hudSafe,
            onCommit: II => {
              qI((LI => (0, sI.wb)(LI, SI, II)))
            },
            onPreview: II => {
              var LI;
              null === (LI = DI.current) || void 0 === LI || LI.setSafe(II)
            }
          }), (0, dI.jsx)(vI.e, {
            label: eI("hudLayout:snapCentre"),
            checked: aI.hudSnapCentre,
            onClick: II => {
              (0, sI.jb)(II)
            },
            circleInfoText: eI("hudLayout:snapCentreInfo")
          }), (0, dI.jsx)(uI.N, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              xI(!0)
            },
            children: eI("hudLayout:resetAll")
          })]
        }), EI && (0, dI.jsx)(ke, {
          close: YI
        })]
      })
    }

    function ke(II) {
      let {
        close: LI
      } = II;
      return (0, DI.createPortal)((0, dI.jsx)(NI.d, {
        close: LI,
        disableExitButton: !0,
        body: (0, dI.jsx)(NI.m, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              LI(), (0, sI.Z)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: LI
          }
        })
      }), document.body)
    }

    function oe() {
      const {
        t: II
      } = (0, AI.C)(), [LI, eI] = (0, XI.useState)(!1), aI = (0, XI.useCallback)((() => {
        eI(!1)
      }), []);
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(OI.d, {
          icon: "arrows-up-down-left-right",
          title: II("hudLayout:title"),
          sub: II("hudLayout:entrySub"),
          onClick: () => {
            eI(!0)
          }
        }), LI && (0, dI.jsx)(be, {
          onClose: aI
        })]
      })
    }

    function IA() {
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(oe, {}), (0, dI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dI.jsx)(FI, {}), (0, dI.jsx)(wI, {}), (0, dI.jsx)(pI.d, {}), (0, dI.jsx)(nI, {})]
        })]
      })
    }
    var LA = eI(12672),
      eA = eI(12669),
      AA = eI(2203);

    function XA() {
      const {
        t: II
      } = (0, AI.C)(), LI = (0, LA.n)(), eI = eA.g.filter((II => void 0 !== LI[II])).length;
      return (0, dI.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, dI.jsxs)(fA, {
          title: II("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [eA.g.map(((II, eI) => (0, dI.jsx)(aA, {
            phraseKey: II,
            number: eI + 1,
            custom: LI[II]
          }, II))), eI > 1 && (0, dI.jsx)(uI.N, {
            className: "QuickChatPhrasesResetAll",
            onClick: LA.h,
            children: II("quickChat:resetAll")
          })]
        })
      })
    }

    function aA(II) {
      let {
        phraseKey: LI,
        number: eI,
        custom: aI
      } = II;
      const {
        t: KI
      } = (0, AI.C)(), SI = KI(LI), fI = null !== aI && void 0 !== aI ? aI : SI, yI = (0, XI.useRef)(null);
      return (0, XI.useEffect)((() => {
        const II = yI.current;
        return () => {
          var eI;
          II && (null !== (eI = (0, LA.d)()[LI]) && void 0 !== eI ? eI : SI) === fI && (0, LA.l)(LI, II.value, SI)
        }
      }), [LI, SI, fI]), (0, dI.jsxs)(GI.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, dI.jsx)(AA.c, {
          domRef: yI,
          className: "QuickChatPhraseInput",
          defaultValue: fI,
          maxLength: fL.Gc,
          ariaLabel: KI("quickChat:phraseNumber", {
            number: eI
          }),
          onEnter: () => {
            var II;
            null === (II = yI.current) || void 0 === II || II.blur()
          },
          onBlur: () => {
            var II;
            const eI = yI.current;
            eI && ((0, LA.l)(LI, eI.value, SI), eI.value = null !== (II = (0, LA.d)()[LI]) && void 0 !== II ? II : SI)
          }
        }, fI), (0, dI.jsx)(uI.W, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === aI,
          ariaLabel: KI("quickChat:resetPhrase", {
            number: eI
          }),
          onClick: () => {
            (0, LA.i)(LI)
          },
          children: (0, dI.jsx)(MI.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var KA = eI(6643);

    function SA() {
      const {
        t: II
      } = (0, AI.C)(), {
        isTouchScreen: LI,
        clientEscMenuOptions: eI,
        gameState: KI
      } = (0, yI.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), SI = (0, cI.j)("ezBridging"), fI = (0, cI.j)("ezTowering"), GI = "inGame" !== KI || !0 === SI, JI = "inGame" !== KI || !0 === fI, [, BI] = (0, XI.useReducer)((II => II + 1), 0), pI = (0, hI.h)(), [zI, CI] = (0, XI.useState)(KA.e);
      return (0, dI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [pI && (0, dI.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, dI.jsx)("div", {
            children: II("controller:settingsControlsNote")
          }), (0, dI.jsx)(uI.W, {
            onClick: () => {
              yI.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: II("controller:settingsOpenController")
          })]
        }), (0, TI.isTouchscreen)() && !(0, TI.isMobile)() && (0, dI.jsx)(vI.e, {
          label: II("settingsMenu:useTouchControls"),
          checked: zI,
          onClick: II => {
            (0, KA.d)(II), CI(II)
          }
        }), LI && (0, dI.jsx)(IA, {}), "mouseOnly" !== (0, HI.d)() && (0, dI.jsx)(vI.i, {
          name: II("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: eI.touchscreenSensitivity,
          onChange: II => {
            yI.e.setClientEscMenuOptions({
              touchscreenSensitivity: II
            })
          }
        }), !(0, TI.isMobile)() && (0, dI.jsx)(vI.i, {
          name: II("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: eI.mouseSensitivity,
          onChange: II => {
            yI.e.setClientEscMenuOptions({
              mouseSensitivity: II
            })
          }
        }), (0, dI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GI && (0, dI.jsx)(vI.e, {
            label: II("settingsMenu:ezBridging"),
            checked: eI.ezBridging,
            onClick: II => {
              yI.e.setClientEscMenuOptions({
                ezBridging: II
              })
            },
            circleInfoText: II("settingsMenu:ezBridgingInfo")
          }), JI && (0, dI.jsx)(vI.e, {
            label: II("settingsMenu:ezTowering"),
            checked: eI.ezTowering,
            onClick: II => {
              yI.e.setClientEscMenuOptions({
                ezTowering: II
              })
            },
            circleInfoText: II("settingsMenu:ezToweringInfo")
          }), (0, dI.jsx)(vI.e, {
            label: II("settingsMenu:disableBunnyHopping"),
            checked: eI.disableBunnyHopping,
            onClick: II => {
              yI.e.setClientEscMenuOptions({
                disableBunnyHopping: II
              })
            }
          }), (0, dI.jsx)(vI.e, {
            label: II("settingsMenu:crouchToggle"),
            checked: eI.crouchIsToggle,
            onClick: II => {
              yI.e.setClientEscMenuOptions({
                crouchIsToggle: II
              })
            },
            circleInfoText: II("settingsMenu:crouchToggleInfo")
          }), (0, dI.jsx)(vI.e, {
            label: II("settingsMenu:hideUiToggle"),
            checked: eI.hideUiIsToggle,
            onClick: II => {
              yI.e.setClientEscMenuOptions({
                hideUiIsToggle: II
              })
            },
            circleInfoText: II("settingsMenu:hideUiToggleInfo")
          })]
        }), (LI || pI) && (0, dI.jsx)(XA, {}), !(0, TI.isMobile)() && (0, dI.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, dI.jsx)("div", {
            className: "SliderText",
            children: II("settingsMenu:keyBindings")
          }), aI.h.map((LI => (0, dI.jsx)(fA, {
            title: II(LI.name.translationKey, LI.name.params),
            defaultOpen: aI.j.has(LI.id),
            children: LI.actions.map((II => (0, dI.jsx)(GA, {
              noaAction: II,
              forceUpdate: BI,
              clashesWith: LI.clashesWith,
              showPadGlyph: pI
            }, II)))
          }, LI.name.translationKey))), (0, dI.jsx)(uI.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, aI.F)(), BI()
            },
            children: II("controls:resetBindings")
          })]
        })]
      })
    }

    function fA(II) {
      let {
        title: LI,
        defaultOpen: eI,
        children: AI
      } = II;
      const [aI, KI] = (0, XI.useState)(eI);
      return (0, dI.jsxs)("div", {
        className: fI()("ControlsSection", {
          Collapsed: !aI
        }),
        children: [(0, dI.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            KI(!aI)
          },
          children: [(0, dI.jsx)("div", {
            className: "ControlsSectionTitle",
            children: LI
          }), (0, dI.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), aI && (0, dI.jsx)("div", {
          className: "ControlsSectionRows",
          children: AI
        })]
      })
    }

    function GA(II) {
      let {
        noaAction: LI,
        forceUpdate: eI,
        clashesWith: SI,
        showPadGlyph: yI
      } = II;
      const {
        t: TI
      } = (0, AI.C)(), HI = (0, BI.d)(LI), [vI, cI] = (0, XI.useState)(!1), [hI, pI] = (0, XI.useState)("controls:clickToEnterNewBinding"), [zI, CI] = (0, XI.useState)(null), [wI, mI] = (0, XI.useState)(null), UI = (0, XI.useRef)(null);
      (0, XI.useEffect)((() => {
        vI && UI.current && UI.current.focus()
      }), [vI]);
      const sI = aI.y[LI].filter((II => KI.l[II]));
      let WI = null;
      const FI = [],
        lI = SI.flatMap((II => {
          var LI, eI;
          return null !== (LI = null === (eI = aI.h.find((LI => LI.id === II))) || void 0 === eI ? void 0 : eI.actions) && void 0 !== LI ? LI : []
        }));
      for (const AI of lI) {
        if (AI === LI) continue;
        const II = aI.y[AI];
        for (const LI of II) sI.includes(LI) && FI.push(TI(aI.A[AI].translationKey, aI.A[AI].params))
      }
      FI.length > 0 && (WI = TI("controls:sharedBindingsWarning") + " ", WI += FI.join(", "));
      const nI = () => {
          cI(!1), CI(null), pI("controls:clickToEnterNewBinding"), mI(null)
        },
        DI = () => "BindingInput_" + LI;
      return (0, dI.jsxs)(GI.b, {
        level: 3,
        surface: "panel",
        className: fI()("ControlRow", {
          WarningBorder: null !== WI
        }),
        children: [(0, dI.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, dI.jsxs)("div", {
            className: "ControlName",
            children: [TI(aI.A[LI].translationKey, aI.A[LI].params), yI && HI && (0, dI.jsx)(JI.b, {
              glyph: HI,
              className: "ControlPadGlyph"
            })]
          }), (0, dI.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, dI.jsxs)("div", {
              className: "ControlBindingsList",
              children: [sI.map((II => (0, dI.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, dI.jsx)("div", {
                  children: (0, aI.o)(II)
                }), (0, dI.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const AI = (0, aI.C)(LI, II);
                    AI.isError() ? mI(AI.asError().message) : mI(null), eI()
                  },
                  children: "\xd7"
                })]
              }, II))), !vI && (0, dI.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  cI(!0), mI(null)
                },
                children: (0, dI.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), vI && (0, dI.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, dI.jsxs)("div", {
                className: "InputContainer",
                children: [(0, dI.jsx)("div", {
                  className: "InputOverlay",
                  children: zI ? (0, aI.o)(zI) : (0, dI.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: TI(hI)
                  })
                }), (0, dI.jsx)("input", {
                  ref: UI,
                  id: DI(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: II => {
                    if ("Escape" === II.code) return nI(), II.preventDefault(), void II.stopPropagation();
                    const LI = II.code;
                    KI.d.includes(LI) ? (mI(null), CI(LI)) : (mI("controls:keyIsReserved"), CI(null)), II.preventDefault(), II.stopPropagation()
                  },
                  onMouseDown: II => {
                    const LI = "Mouse" + (II.button + 1);
                    document.activeElement && document.activeElement.id === DI() ? KI.d.includes(LI) ? (mI(null), CI(LI)) : (mI("controls:keyIsReserved"), CI(null)) : pI("controls:enterNewBinding"), II.stopPropagation()
                  },
                  onBlur: () => {
                    pI("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, dI.jsx)(uI.f, {
                onPointerDown: II => {
                  II.preventDefault()
                },
                onClick: () => {
                  (0, aI.e)(LI, zI), eI(), nI()
                },
                className: "ControlBindingAddButton",
                disabled: null === zI,
                children: TI("general:add")
              }), (0, dI.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  nI()
                },
                children: "\xd7"
              })]
            }), wI && (0, dI.jsx)("div", {
              className: "ControlBindingError",
              children: TI(wI)
            })]
          })]
        }), WI && (0, dI.jsx)("div", {
          className: "ControlRowWarning",
          children: WI
        })]
      })
    }
  },
  12832: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73),
      XI = eI(1771),
      aI = eI(1336);
    const KI = (0, AI.forwardRef)((function(II, LI) {
      let {
        icon: eI,
        title: AI,
        sub: KI,
        expanded: SI,
        onClick: fI
      } = II;
      return (0, aI.jsxs)("button", {
        ref: LI,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": SI,
        onClick: fI,
        children: [(0, aI.jsx)(XI.d, {
          name: eI,
          className: "FeaturedSettingsEntryIcon"
        }), (0, aI.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, aI.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: AI
          }), (0, aI.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: KI
          })]
        }), (0, aI.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12900: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1336);

    function KI(II) {
      let {
        label: LI,
        value: eI,
        swatches: AI,
        customLabel: KI,
        onChange: SI
      } = II;
      const fI = !AI.some((II => II.colour === eI));
      return (0, aI.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, aI.jsx)("div", {
          className: "SliderText",
          children: LI
        }), (0, aI.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": LI,
          children: [AI.map((II => (0, aI.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": II.colour === eI,
            "aria-label": II.label,
            "data-pad-focusable": !0,
            className: XI()("SettingsSwatch", {
              Selected: II.colour === eI
            }),
            style: {
              background: II.colour
            },
            onClick: () => {
              SI(II.colour)
            }
          }, II.colour))), (0, aI.jsx)("label", {
            className: XI()("SettingsSwatch SettingsSwatchCustom", {
              Selected: fI
            }),
            style: fI ? {
              background: eI
            } : void 0,
            title: KI,
            "data-pad-focusable": !0,
            children: (0, aI.jsx)("input", {
              type: "color",
              "aria-label": KI,
              value: eI,
              onChange: II => {
                SI(II.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10176: (II, LI, eI) => {
    eI.d(LI, {
      e: () => BI,
      g: () => wI,
      i: () => hI,
      j: () => CI
    });
    var AI = eI(73),
      XI = eI(10184),
      aI = eI(6636),
      KI = eI(1745),
      SI = eI(4953),
      fI = eI(1309),
      GI = eI.n(fI),
      uI = eI(26),
      yI = eI(2089),
      TI = eI(1736),
      HI = eI(2294),
      vI = eI(10171),
      cI = eI(10203),
      JI = eI(1336);

    function BI(II) {
      let {
        label: LI,
        onClick: eI,
        checked: AI,
        circleInfoText: XI,
        className: SI,
        disabled: fI,
        note: uI
      } = II;
      return (0, JI.jsxs)("div", {
        "aria-disabled": fI || void 0,
        "data-pad-focusable": !0,
        className: GI()("SettingBox CheckboxContainer", {
          [SI]: SI,
          SettingBoxDisabled: fI
        }),
        onClick: () => {
          fI || eI(!AI)
        },
        children: [(0, JI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, JI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, JI.jsx)(aI.e, {
              className: "SettingsCheckbox",
              checked: AI,
              disabled: fI,
              onChange: () => {}
            })
          }), (0, JI.jsxs)("div", {
            className: "CheckboxText",
            children: [LI, XI && (0, JI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, JI.jsx)(KI.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: XI
              })
            })]
          })]
        }), uI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: uI
        })]
      })
    }

    function hI(II) {
      let {
        name: LI,
        onChange: eI,
        min: XI,
        max: aI,
        step: SI,
        initValue: fI,
        circleInfoText: uI,
        format: yI,
        formatLabel: TI = yI,
        className: HI,
        padStep: vI,
        disabled: cI = !1,
        selectableMax: BI,
        cappedNote: hI,
        cappedNoteOnPush: pI = !1,
        note: zI,
        onChangeComplete: CI,
        labelAction: wI
      } = II;
      const [mI, UI] = (0, AI.useState)(fI), sI = (0, AI.useRef)(fI), [WI, FI] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        fI !== sI.current && FI(!1), sI.current = fI, UI(fI)
      }), [fI]), (0, AI.useEffect)((() => {
        FI(!1)
      }), [BI]);
      const lI = void 0 !== BI && BI < aI,
        nI = lI ? {
          "--slider-selectable": (BI - XI) / (aI - XI)
        } : void 0,
        DI = lI && hI && (!pI || WI) ? hI : zI,
        OI = (0, JI.jsxs)("div", {
          className: "SliderText",
          children: [`${LI}: ${TI?TI(mI):mI}`, uI && (0, JI.jsx)(KI.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uI
          })]
        });
      return (0, JI.jsxs)("div", {
        className: GI()("SettingBox SettingsSliderDiv", {
          [HI]: HI,
          SettingBoxDisabled: cI,
          SliderCapped: lI
        }),
        style: nI,
        children: [void 0 === wI && OI, void 0 !== wI && (0, JI.jsxs)("div", {
          className: "SliderHeader",
          children: [OI, wI]
        }), (0, JI.jsx)("div", {
          className: "SliderDiv",
          children: (0, JI.jsx)(dI, {
            value: mI,
            min: XI,
            max: aI,
            step: SI,
            onChange: II => {
              if (lI && II > BI && FI(!0), lI && II >= BI && mI === BI) return;
              const LI = lI ? Math.min(II, BI) : II;
              lI && LI < BI && FI(!1), sI.current = LI, UI(LI), eI(LI)
            },
            onChangeComplete: CI && (() => {
              CI(sI.current)
            }),
            format: yI,
            padStep: vI,
            disabled: cI
          })
        }), DI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: DI
        })]
      })
    }
    const pI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function zI(II) {
      var LI;
      return (null !== (LI = String(II).split(".")[1]) && void 0 !== LI ? LI : "").length
    }

    function dI(II) {
      let {
        value: LI,
        min: eI,
        max: aI,
        step: KI,
        onChange: SI,
        orientation: fI,
        reverse: GI,
        setIsChanging: uI,
        tooltip: yI,
        labels: TI,
        handleLabel: HI,
        format: BI,
        onChangeStart: hI,
        onChangeComplete: dI,
        padStep: CI,
        disabled: wI = !1
      } = II;
      const mI = (0, AI.useRef)(null),
        UI = (0, AI.useRef)(null);
      (0, AI.useLayoutEffect)((() => {
        var II, LI, eI;
        const AI = null !== (II = null === (LI = mI.current) || void 0 === LI ? void 0 : LI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === AI || void 0 === AI || AI.setAttribute("data-pad-slider", ""), null === AI || void 0 === AI || AI.setAttribute("data-pad-focusable", ""), null === AI || void 0 === AI || null === (eI = AI.querySelector(".rangeslider__handle")) || void 0 === eI || eI.setAttribute("data-pad-slider-handle", ""), UI.current = AI
      }), []), (0, AI.useLayoutEffect)((() => {
        var II, LI;
        wI ? null === (II = UI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (LI = UI.current) || void 0 === LI || LI.removeAttribute("aria-disabled")
      }), [wI]);
      const sI = Math.max(zI(KI), zI(eI)),
        WI = II => {
          if (II >= aI) return aI;
          if (II <= eI) return eI;
          const LI = Number((Math.round((II - eI) / KI) * KI + eI).toFixed(sI));
          return Math.min(aI, Math.max(eI, LI))
        },
        FI = (0, AI.useRef)(dI);
      FI.current = dI, (0, AI.useEffect)((() => {
        const II = mI.current;
        if (!II) return;
        const LI = II => {
          var LI;
          pI.has(II.key) && (null === (LI = FI.current) || void 0 === LI || LI.call(FI))
        };
        return II.addEventListener("keyup", LI), () => {
          II.removeEventListener("keyup", LI)
        }
      }), []);
      const lI = (0, AI.useRef)(null),
        nI = (0, AI.useRef)((() => {}));
      nI.current = () => {
        null === uI || void 0 === uI || uI(!1), null === dI || void 0 === dI || dI()
      }, (0, AI.useLayoutEffect)((() => {
        const II = lI.current,
          LI = mI.current;
        let eI = !1;
        const AI = () => {
            II.state.active && II.handleEnd()
          },
          XI = II => {
            eI = Array.from(II.touches).some((II => II.target instanceof Node && LI.contains(II.target))), "touchcancel" !== II.type || eI || AI()
          },
          aI = () => {
            eI || document.hasFocus() || AI()
          },
          KI = II => {
            eI || II.buttons !== 1 << [0, 2, 1][II.button] || AI()
          };
        return LI.addEventListener("touchstart", XI, !0), LI.addEventListener("touchend", XI, !0), LI.addEventListener("touchcancel", XI, !0), window.addEventListener("blur", aI), document.addEventListener("mousedown", KI, !0), () => {
          LI.removeEventListener("touchstart", XI, !0), LI.removeEventListener("touchend", XI, !0), LI.removeEventListener("touchcancel", XI, !0), window.removeEventListener("blur", aI), document.removeEventListener("mousedown", KI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && nI.current()
        }
      }), []);
      const DI = (0, AI.useRef)(!1);
      return (0, vI.e)(UI, {
        adjust: II => {
          if (wI) return;
          const AI = null !== CI && void 0 !== CI ? CI : Math.max(KI, Math.round((aI - eI) / 20 / KI) * KI),
            XI = WI(LI + II * AI * (GI ? -1 : 1));
          XI !== LI && (null === hI || void 0 === hI || hI(), SI(XI), null === dI || void 0 === dI || dI())
        },
        setFraction: II => {
          if (wI) return;
          const AI = WI(eI + (GI ? 1 - II : II) * (aI - eI));
          AI !== LI && (DI.current || (DI.current = !0, null === hI || void 0 === hI || hI()), SI(AI))
        },
        endDrag: () => {
          DI.current && (DI.current = !1, null === dI || void 0 === dI || dI())
        }
      }), (0, JI.jsx)("div", {
        ref: mI,
        style: {
          display: "contents"
        },
        ...cI.b,
        children: (0, JI.jsx)(XI.d, {
          ref: lI,
          value: LI,
          min: eI,
          max: aI,
          step: KI,
          onChange: (II, LI) => {
            if ("keydown" !== LI.type) {
              if ("mousemove" === LI.type && 0 === LI.buttons) return void lI.current.handleEnd();
              if (lI.current.state.limit <= 0) return
            }
            SI(WI(II))
          },
          orientation: fI,
          reverse: GI,
          tooltip: yI,
          labels: TI,
          handleLabel: HI,
          format: BI,
          onChangeStart: () => {
            null === hI || void 0 === hI || hI(), null === uI || void 0 === uI || uI(!0)
          },
          onChangeComplete: () => {
            nI.current()
          }
        })
      })
    }
    async function CI() {
      const II = TI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== uI.e.get("gameState") || (0, yI.x)() ? "confirm" : "cancel"
      });
      !0 === await II.getResult() && (0, HI.reloadBloxd)()
    }

    function wI(II) {
      let {
        label: LI,
        options: eI,
        value: AI,
        onChange: XI,
        circleInfoText: aI,
        note: fI
      } = II;
      return (0, JI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, JI.jsxs)("div", {
          className: "SliderText",
          children: [LI, aI && (0, JI.jsx)(KI.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: aI
          })]
        }), (0, JI.jsx)(SI.b, {
          ariaLabel: LI,
          options: eI,
          value: AI,
          onChange: XI
        }), fI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: fI
        })]
      })
    }
  },
  12858: (II, LI, eI) => {
    eI.d(LI, {
      B: () => UI,
      C: () => JI,
      G: () => lI,
      I: () => vI,
      b: () => CI,
      c: () => dI,
      d: () => HI,
      f: () => pI,
      g: () => zI,
      i: () => uI,
      j: () => fI,
      n: () => GI,
      r: () => yI,
      s: () => TI,
      u: () => cI,
      y: () => wI,
      z: () => mI
    });
    var AI = eI(73),
      XI = eI(4910),
      aI = eI(4284),
      KI = eI(29),
      SI = eI(6466);
    const fI = 8,
      GI = "InGameHeaderContainer",
      uI = "TopLeftStack",
      yI = `.${GI}, .${uI}`,
      TI = "TopRightElements",
      HI = "--InGameHeaderRowsHeight";

    function vI(II, LI, eI) {
      const AI = new ResizeObserver((() => {
        const AI = `${II.offsetHeight}px`;
        LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
      }));
      return AI.observe(II), () => {
        AI.disconnect(), LI.style.removeProperty(eI)
      }
    }
    const cI = "TopRightAlerts";

    function JI(II) {
      const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const LI = document.querySelector(yI),
          eI = document.querySelector(`.${TI}`),
          AI = () => {
            const AI = II.getBoundingClientRect(),
              XI = LI ? LI.getBoundingClientRect().right : 0,
              KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
              SI = AI.left < XI + fI,
              GI = AI.right > KI - fI;
            aI(SI || GI)
          };
        AI();
        const XI = new ResizeObserver(AI);
        return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
          XI.disconnect()
        }
      }), [II, LI]), eI
    }
    const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
      hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pI = `.InGameUi .${TI}`,
      zI = `${pI} .${SI.d}`,
      dI = "cornerPushed",
      CI = 1e3;

    function wI(II, LI, eI) {
      for (const AI of eI) LI.includes(AI) || II.observe(AI);
      for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
      return eI
    }

    function mI(II, LI) {
      return sI(II).some((II => WI(II, LI)))
    }

    function UI(II, LI) {
      return sI(II).some((II => {
        var eI;
        return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
      }))
    }

    function sI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
    }

    function WI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
    }
    const FI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const AI = new ResizeObserver((() => {
          vI()
        }));
        AI.observe(II), LI && LI !== II && AI.observe(LI);
        let SI = [],
          yI = null;

        function TI(II, LI, eI) {
          GI((AI => AI.top === II && AI.bottom === LI && AI.belowToasts === eI ? AI : {
            top: II,
            bottom: LI,
            belowToasts: eI
          }))
        }

        function HI(II) {
          var eI, AI;
          const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          return Math.ceil(II + fI / 2) - Math.round(XI)
        }

        function vI() {
          var LI;
          const aI = II.getBoundingClientRect(),
            KI = Math.ceil(aI.bottom),
            GI = function() {
              var II, LI;
              const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
              yI = XI ? document.querySelector(zI) : null;
              const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
                KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
              return SI = wI(AI, SI, yI && aI && KI ? [...eI, yI, aI, KI] : eI), eI
            }(),
            uI = function(II) {
              if (!yI) return null;
              const LI = yI.getBoundingClientRect();
              return LI.height <= 0 ? null : mI(yI, II) ? HI(LI.bottom) : null
            }(aI),
            vI = GI.filter((II => {
              const LI = II.getBoundingClientRect();
              return LI.width > 0 && LI.height > 0 && aI.left < LI.right + fI && aI.right > LI.left - fI
            }));
          if (0 === vI.length && !eI) return void TI(null, KI, uI);
          const JI = GI.find((II => II.matches(BI)));
          TI(HI(Math.max(null !== (LI = null === JI || void 0 === JI ? void 0 : JI.getBoundingClientRect().bottom) && void 0 !== LI ? LI : 0, ...vI.map((II => II.getBoundingClientRect().bottom)))), KI, uI)
        }
        uI.current = vI;
        const JI = setInterval(vI, CI);
        vI(), window.addEventListener("resize", vI);
        const dI = (0, KI.j)(aI.i, vI);
        return () => {
          uI.current = null, AI.disconnect(), clearInterval(JI), window.removeEventListener("resize", vI), dI()
        }
      }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [SI.top, SI.belowToasts]), SI
    }
  },
  12540: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI,
      d: () => JI,
      h: () => uI,
      l: () => hI,
      n: () => pI,
      r: () => TI
    });
    var AI = eI(2191),
      XI = eI(2299);
    const aI = II => II >= 56320 && II <= 57343,
      KI = II => II >= 55296 && II <= 56319,
      SI = (II, LI) => LI >= 2 && aI(II.charCodeAt(LI - 1)) && KI(II.charCodeAt(LI - 2)) ? LI - 2 : Math.max(0, LI - 1),
      fI = (II, LI) => {
        let eI;
        var AI, XI;
        return eI = II.start !== II.end ? LI < 0 ? II.start : II.end : LI < 0 ? SI(II.value, II.start) : (AI = II.value, (XI = II.start) + 1 < AI.length && KI(AI.charCodeAt(XI)) && aI(AI.charCodeAt(XI + 1)) ? XI + 2 : Math.min(AI.length, XI + 1)), {
          value: II.value,
          start: eI,
          end: eI
        }
      },
      GI = ["text", "search", "url", "email", "tel", "password", "number"],
      uI = II => !(!(0, XI.i)(II) || II.isContentEditable || II.hasAttribute("data-pad-no-osk")) && (II instanceof HTMLTextAreaElement || II instanceof HTMLInputElement && GI.includes(II.type)),
      yI = II => null !== II.selectionStart,
      TI = II => {
        var LI, eI;
        const {
          value: AI
        } = II;
        return {
          value: AI,
          start: null !== (LI = II.selectionStart) && void 0 !== LI ? LI : AI.length,
          end: null !== (eI = II.selectionEnd) && void 0 !== eI ? eI : AI.length
        }
      },
      HI = (II, LI, eI) => {
        if (II.readOnly) return;
        const XI = II instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(XI, "value").set.call(II, LI.value), yI(II) && II.setSelectionRange(LI.start, LI.end), (0, AI.g)(II, new InputEvent("input", {
          bubbles: !0,
          inputType: eI
        }))
      };
    let vI = !1;
    const cI = (II, LI) => !!document.execCommand(II, !1, LI) || (vI || (vI = !0, console.warn(`execCommand("${II}") failed; the on-screen keyboard is setting the value directly`)), !1),
      JI = (II, LI) => {
        cI("insertText", LI) || HI(II, function(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const AI = II.value.slice(0, II.start),
            XI = II.value.slice(II.end);
          let aI = eI < 0 ? LI.length : Math.max(0, eI - AI.length - XI.length);
          aI > 0 && aI < LI.length && KI(LI.charCodeAt(aI - 1)) && aI--;
          const SI = LI.slice(0, aI),
            fI = AI.length + SI.length;
          return {
            value: AI + SI + XI,
            start: fI,
            end: fI
          }
        }(TI(II), LI, II.maxLength), "insertText")
      },
      BI = II => {
        cI("delete") || HI(II, (II => {
          const LI = II.start === II.end ? SI(II.value, II.start) : II.start;
          return {
            value: II.value.slice(0, LI) + II.value.slice(II.end),
            start: LI,
            end: LI
          }
        })(TI(II)), "deleteContentBackward")
      },
      hI = (II, LI) => {
        if (!yI(II)) return;
        const eI = fI(TI(II), LI);
        II.setSelectionRange(eI.start, eI.end)
      },
      pI = II => {
        yI(II) && 0 === II.selectionStart && 0 === II.selectionEnd && II.setSelectionRange(II.value.length, II.value.length)
      }
  },
  12783: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      f: () => aI,
      g: () => KI,
      h: () => XI,
      i: () => SI
    });
    var AI = eI(2565);
    const XI = "controllerPadShopOpen",
      aI = II => AI.r.includes(II),
      KI = II => Object.values(II).some((II => !1 !== II.canBuy && !II.isRewardedAd)),
      SI = (II, LI, eI) => {
        var AI, XI, KI, SI;
        const fI = II.filter((II => !aI(II))),
          GI = null !== LI && II.includes(LI) ? LI : null;
        return null !== GI && !aI(GI) && eI(GI) ? GI : null !== (AI = null !== (XI = null !== (KI = null !== (SI = fI.find(eI)) && void 0 !== SI ? SI : fI[0]) && void 0 !== KI ? KI : GI) && void 0 !== XI ? XI : II[0]) && void 0 !== AI ? AI : null
      },
      fI = II => II.userInput || II.isRewardedAd || "boolean" === typeof II.isSelected ? null : JSON.stringify([II.image, II.cost, II.currency, II.amount, II.customTitle, II.buyButtonText, II.description, II.canBuy])
  },
  12814: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      h: () => uI
    });
    var AI = eI(73),
      XI = eI(1840),
      aI = eI(2528),
      KI = eI(1794),
      SI = eI(1821),
      fI = eI(1336);
    const GI = () => {
        const II = (0, KI.u)();
        if ((0, AI.useEffect)((() => {
            (0, KI.p)()
          }), []), !II) return null;
        const {
          ControllerCategory: LI
        } = II;
        return (0, fI.jsx)(SI.e, {
          children: (0, fI.jsx)(LI, {})
        })
      },
      uI = () => {
        var II;
        const LI = (0, KI.u)(),
          [, eI] = (0, AI.useReducer)((II => II + 1), 0);
        return (0, XI.i)(aI.d, eI), null !== (II = null === LI || void 0 === LI ? void 0 : LI.hasActivePad()) && void 0 !== II && II
      }
  },
  12526: (II, LI, eI) => {
    eI.d(LI, {
      A: () => GI,
      D: () => sI,
      E: () => CI,
      G: () => wI,
      I: () => JI,
      M: () => fI,
      P: () => uI,
      d: () => BI,
      f: () => UI,
      h: () => dI,
      k: () => zI,
      l: () => vI,
      o: () => cI,
      r: () => TI,
      t: () => HI,
      x: () => mI
    });
    var AI = eI(29),
      XI = eI(2191),
      aI = eI(12532),
      KI = eI(12540),
      SI = eI(3084);
    const fI = II => (0, KI.h)(II),
      GI = II => {
        const LI = II.getBoundingClientRect();
        return {
          x: LI.left + LI.width / 2,
          y: LI.top + LI.height / 2
        }
      },
      uI = (II, LI, eI) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: II.x,
        clientY: II.y,
        screenX: II.x,
        screenY: II.y,
        button: LI,
        buttons: eI,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      yI = (II, LI) => {
        (0, XI.g)(II, LI)
      },
      TI = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const AI = 0 === eI ? 1 : 2;
        yI(II, new PointerEvent("pointerdown", uI(LI, eI, AI))), yI(II, new MouseEvent("mousedown", uI(LI, eI, AI)))
      },
      HI = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        yI(II, new PointerEvent("pointerup", uI(LI, eI, 0))), yI(II, new MouseEvent("mouseup", uI(LI, eI, 0)))
      },
      vI = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        TI(II, LI, eI), HI(II, LI, eI), yI(II, 0 === eI ? new MouseEvent("click", uI(LI, 0, 0)) : new MouseEvent("contextmenu", uI(LI, 2, 0)))
      },
      cI = function(II, LI, eI) {
        let {
          leaveBelow: AI = null,
          enterBelow: XI = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (II !== LI) {
          if (null !== II && void 0 !== II && II.isConnected) {
            const XI = {
              ...uI(eI, 0, 0),
              relatedTarget: LI
            };
            yI(II, new PointerEvent("pointerout", XI)), yI(II, new MouseEvent("mouseout", XI));
            const aI = II => !!LI && II.contains(LI) || !!AI && II.contains(AI);
            for (let LI = II; LI && !aI(LI); LI = LI.parentElement) yI(LI, new PointerEvent("pointerleave", {
              ...XI,
              bubbles: !1
            })), yI(LI, new MouseEvent("mouseleave", {
              ...XI,
              bubbles: !1
            }))
          }
          if (LI) {
            const AI = {
              ...uI(eI, 0, 0),
              relatedTarget: II
            };
            yI(LI, new PointerEvent("pointerover", AI)), yI(LI, new MouseEvent("mouseover", AI));
            const aI = [],
              KI = LI => !(null === II || void 0 === II || !II.isConnected) && LI.contains(II) || !!XI && LI.contains(XI);
            for (let II = LI; II && !KI(II); II = II.parentElement) aI.push(II);
            for (const II of aI.reverse()) yI(II, new PointerEvent("pointerenter", {
              ...AI,
              bubbles: !1
            })), yI(II, new MouseEvent("mouseenter", {
              ...AI,
              bubbles: !1
            }));
            yI(LI, new PointerEvent("pointermove", uI(eI, 0, 0))), yI(LI, new MouseEvent("mousemove", uI(eI, 0, 0)))
          }
        } else LI && (yI(LI, new PointerEvent("pointermove", uI(eI, 0, 0))), yI(LI, new MouseEvent("mousemove", uI(eI, 0, 0))))
      },
      JI = II => {
        AI.i.zy(aI.e, II)
      },
      BI = II => {
        if (fI(II)) return void JI(II);
        const LI = II.hasAttribute("data-pad-focusable") ? II.querySelector("a[href]") : null,
          eI = null !== LI && void 0 !== LI ? LI : II;
        vI(eI, GI(eI))
      },
      hI = ".Dropdown-root.is-open",
      pI = II => {
        const LI = II.querySelector(".Dropdown-control");
        return BI(LI), LI
      },
      zI = II => {
        var LI;
        const eI = null !== (LI = II.closest(hI)) && void 0 !== LI ? LI : II.querySelector(hI);
        return eI ? pI(eI) : null
      },
      dI = II => {
        for (const LI of document.querySelectorAll(hI)) LI.contains(II) || pI(LI)
      },
      CI = II => null !== II.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      wI = II => {
        const LI = II ? document.elementFromPoint(II.x, II.y) : null;
        return !(null === LI || void 0 === LI || !LI.closest("[data-pad-repeat]"))
      },
      mI = II => {
        var LI;
        return null !== (LI = [...II.querySelectorAll("[data-pad-back]")].find(SI.j)) && void 0 !== LI ? LI : null
      },
      UI = II => {
        const LI = mI(II);
        return !!LI && (BI(LI), !0)
      },
      sI = II => {
        var LI, eI, AI, XI;
        return null !== (LI = null !== (eI = null !== (AI = II.getAttribute("data-pad-key")) && void 0 !== AI ? AI : II.getAttribute("href")) && void 0 !== eI ? eI : null === (XI = II.querySelector("a[href]")) || void 0 === XI ? void 0 : XI.getAttribute("href")) && void 0 !== LI ? LI : null
      }
  },
  10171: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => KI
    });
    var AI = eI(73);
    const XI = new WeakMap,
      aI = II => {
        var LI;
        const eI = II.closest("[data-pad-slider]");
        return eI && null !== (LI = XI.get(eI)) && void 0 !== LI ? LI : null
      },
      KI = (II, LI) => {
        const eI = (0, AI.useRef)(LI);
        eI.current = LI, (0, AI.useEffect)((() => {
          if (II.current) return ((II, LI) => (XI.set(II, LI), () => {
            XI.get(II) === LI && XI.delete(II)
          }))(II.current, {
            adjust: II => {
              eI.current.adjust(II)
            },
            setFraction: II => {
              eI.current.setFraction(II)
            },
            endDrag: () => {
              eI.current.endDrag()
            }
          })
        }), [II])
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
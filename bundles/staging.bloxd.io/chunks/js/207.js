export const id = 207;
export const ids = [207];
export const modules = {
  12963: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF
    });
    var EF = yF(15),
      VF = yF(1469),
      UF = yF(10365),
      ZF = yF(1343);

    function pF(FF) {
      let {
        note: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)(), {
        clientEscMenuOptions: pF
      } = (0, EF.k)(["clientEscMenuOptions"]);
      return (0, ZF.jsx)(UF.e, {
        label: yF("touchSettings:actionButtons"),
        checked: pF.touchActionButtons,
        onClick: FF => {
          EF.b.setClientEscMenuOptions({
            touchActionButtons: FF
          })
        },
        circleInfoText: yF("touchSettings:actionButtonsInfo"),
        note: LF
      })
    }
  },
  12950: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uE,
      h: () => pE
    });
    var EF = yF(1469),
      VF = yF(70),
      UF = yF(2611),
      ZF = yF(2618),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(1546),
      NF = yF(1936),
      rF = yF(15),
      AF = yF(104),
      CF = yF(736),
      JF = yF(10365),
      GF = yF(4224),
      eF = yF(2621),
      bF = yF(2625),
      vF = yF(12958),
      QF = yF(12963),
      MF = yF(430),
      wF = yF(1343);
    const aF = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function RF() {
      const {
        t: FF
      } = (0, EF.H)(), {
        joystickMode: LF,
        touchSpeedCurve: yF,
        autorun: VF,
        jumpLock: UF,
        touchEdgeGuard: ZF
      } = (0, rF.k)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(JF.f, {
          label: FF("settingsMenu:joystick"),
          options: MF.Nb.map((LF => ({
            value: LF,
            label: FF(aF[LF])
          }))),
          value: LF,
          onChange: FF => {
            rF.b.setClientEscMenuOptions({
              joystickMode: FF
            })
          },
          circleInfoText: FF("settingsMenu:joystickInfo")
        }), (0, wF.jsx)(JF.e, {
          label: FF("settingsMenu:preciseWalking"),
          checked: yF,
          onClick: FF => {
            rF.b.setClientEscMenuOptions({
              touchSpeedCurve: FF
            })
          },
          circleInfoText: FF("settingsMenu:preciseWalkingInfo")
        }), (0, wF.jsx)(JF.e, {
          label: FF("settingsMenu:autoRun"),
          checked: VF,
          onClick: FF => {
            rF.b.setClientEscMenuOptions({
              autorun: FF
            })
          },
          circleInfoText: FF("settingsMenu:autoRunInfo")
        }), (0, wF.jsx)(JF.e, {
          label: FF("settingsMenu:jumpLock"),
          checked: UF,
          onClick: FF => {
            rF.b.setClientEscMenuOptions({
              jumpLock: FF
            })
          },
          circleInfoText: FF("settingsMenu:jumpLockInfo")
        }), (0, wF.jsx)(JF.e, {
          label: FF("touchSettings:stopAtEdges"),
          checked: ZF,
          onClick: FF => {
            rF.b.setClientEscMenuOptions({
              touchEdgeGuard: FF
            })
          },
          circleInfoText: FF("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var qF = yF(1965),
      gF = yF(12972),
      fF = yF(4299),
      tF = yF(4376);

    function XF() {
      const {
        t: FF
      } = (0, EF.H)(), {
        gameState: LF
      } = (0, rF.k)(["gameState"]), yF = (0, gF.l)((0, GF.j)("runningSpeed"), (0, GF.j)("walkingSpeed")), VF = !(0, fF.z)((0, tF.c)().hudElements, "sprint");
      return "inGame" !== LF || yF ? (0, wF.jsx)(JF.e, {
        label: FF("touchSettings:sprintKey"),
        checked: VF,
        onClick: FF => {
          (0, fF.nb)("sprint", !FF), (0, qF.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: FF ? "show" : "hide"
          })
        },
        circleInfoText: FF("touchSettings:sprintKeyInfo")
      }) : null
    }
    var kF = yF(12980);

    function PF() {
      const {
        t: FF
      } = (0, EF.H)(), {
        clientEscMenuOptions: LF
      } = (0, rF.k)(["clientEscMenuOptions"]);
      return (0, kF.c)() ? (0, wF.jsx)(JF.e, {
        label: FF("settingsMenu:vibration"),
        checked: LF.vibration,
        onClick: FF => {
          rF.b.setClientEscMenuOptions({
            vibration: FF
          })
        },
        circleInfoText: FF("settingsMenu:vibrationInfo")
      }) : null
    }
    var nF = yF(87),
      IF = yF(12989),
      DF = yF(1824),
      WF = yF(1798),
      KF = yF(1867),
      cF = yF(12994);

    function mF(FF) {
      let {
        className: LF,
        keepPlace: yF
      } = FF;
      return yF ? (0, wF.jsx)("div", {
        className: uF()(LF, "Placeholder")
      }) : null
    }

    function hF(FF) {
      let {
        id: LF,
        elements: yF,
        actionButtons: VF,
        keyNames: UF,
        className: ZF,
        keepPlace: pF,
        onHidden: uF
      } = FF;
      const {
        t: HF
      } = (0, EF.H)();
      if (!cF.h[LF].hide) return (0, wF.jsx)(mF, {
        className: ZF,
        keepPlace: pF
      });
      const rF = (0, fF.z)(yF, LF);
      return (0, wF.jsx)(NF.R, {
        className: ZF,
        ariaLabel: HF(rF ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, cF.w)(LF, VF, HF, UF)
        }),
        pressed: !rF,
        onClick: () => {
          uF(LF, !rF)
        },
        children: (0, wF.jsx)(DF.b, {
          name: rF ? "eye-slash" : "eye"
        })
      })
    }

    function zF(FF) {
      var LF, yF;
      let {
        id: VF,
        elements: UF,
        actionButtons: ZF,
        keyNames: pF,
        className: uF,
        keepPlace: HF,
        onlyWhenMoved: rF,
        locked: AF,
        sizeOnly: CF = !1,
        onReset: JF
      } = FF;
      const {
        t: GF
      } = (0, EF.H)(), eF = CF ? 1 === (null !== (LF = null === (yF = UF[VF]) || void 0 === yF ? void 0 : yF[2]) && void 0 !== LF ? LF : 1) : (0, fF.W)(UF[VF]);
      return rF && eF ? (0, wF.jsx)(mF, {
        className: uF,
        keepPlace: HF
      }) : (0, wF.jsx)(NF.R, {
        className: uF,
        disabled: eF || AF,
        ariaLabel: GF("hudLayout:resetElement", {
          name: (0, cF.w)(VF, ZF, GF, pF)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: VF
        },
        onClick: FF => {
          rF && sF(FF.currentTarget), JF(VF)
        },
        children: (0, wF.jsx)(DF.b, {
          name: "rotate-left"
        })
      })
    }

    function BF(FF) {
      let {
        id: LF,
        actionButtons: yF,
        keyNames: VF,
        className: UF,
        keepPlace: ZF,
        locked: pF,
        lockable: uF,
        onLocked: HF
      } = FF;
      const {
        t: rF
      } = (0, EF.H)();
      return uF || pF ? (0, wF.jsx)(NF.R, {
        className: UF,
        ariaLabel: rF(pF ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, cF.w)(LF, yF, rF, VF)
        }),
        pressed: pF,
        active: pF,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${pF?"unlock":"lock"}:${LF}`
        },
        onClick: () => {
          HF(LF, !pF)
        },
        children: (0, wF.jsx)(DF.b, {
          name: pF ? "lock" : "lock-open"
        })
      }) : (0, wF.jsx)(mF, {
        className: UF,
        keepPlace: ZF
      })
    }

    function oF(FF) {
      let {
        className: LF,
        open: yF,
        name: VF,
        onToggle: UF
      } = FF;
      const {
        t: ZF
      } = (0, EF.H)();
      return (0, wF.jsx)(NF.R, {
        className: LF,
        ariaLabel: ZF(yF ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: VF
        }),
        pressed: yF,
        analyticsClick: {
          id: "hud_layout.children",
          value: yF ? "close" : "open"
        },
        onClick: () => {
          UF(!yF)
        },
        children: (0, wF.jsx)(DF.b, {
          name: yF ? "angle-up" : "angle-down"
        })
      })
    }

    function sF(FF) {
      const LF = FF.closest("[data-hud-row]"),
        yF = null === LF || void 0 === LF ? void 0 : LF.querySelector(".HudElementRowName");
      LF && yF && function(FF, LF) {
        var yF;
        FF.contains(document.activeElement) && LF.focus({
          preventScroll: !0
        }), null === (yF = (0, KF.d)()) || void 0 === yF || yF.handOverPadFocus(FF, LF)
      }(LF, yF)
    }

    function SF() {
      const {
        t: FF
      } = (0, EF.H)();
      return (0, wF.jsx)(NF.R, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: FF => {
          sF(FF.currentTarget), rF.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: FF("hudLayout:fixJoystick")
      })
    }
    var lF = yF(1563),
      OF = yF(4973),
      jF = yF(5726),
      YF = yF(13002),
      xF = yF(13009);
    const TF = 1.65,
      iF = .68,
      dF = 1,
      FL = 14,
      LL = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      yL = 5,
      EL = ["Above", "Below", "Left", "Right"],
      VL = (FF, LF) => FF.left <= LF.left && FF.top <= LF.top && FF.right >= LF.right && FF.bottom >= LF.bottom;
    var UL = yF(4367),
      ZL = yF(4380),
      pL = yF(6148),
      uL = yF(439),
      HL = yF(1945),
      NL = yF(13016),
      rL = yF(4288);
    const AL = FF => ({
      [cF.d]: FF
    });

    function CL(FF) {
      let {
        id: LF,
        slot: yF,
        icon: EF,
        label: UF,
        hidden: ZF,
        className: pF,
        face: HF
      } = FF;
      const NF = (0, VF.useRef)(null);
      return (0, VF.useLayoutEffect)((() => {
        HF && NF.current && (0, NL.l)(NF.current, HF)
      }), [HF]), (0, wF.jsxs)("div", {
        className: uF()("TouchKeyHit", `TouchSlot${yF}`, pF, {
          HudPreviewGhost: ZF.has(LF)
        }),
        ...AL(LF),
        children: [HF && (0, wF.jsx)("div", {
          ref: NF,
          className: uF()("TouchKey", {
            Labelled: HF.classList.contains("Labelled")
          })
        }), !HF && (0, wF.jsxs)("div", {
          className: uF()("TouchKey", {
            Labelled: void 0 !== UF
          }),
          children: [EF && (0, wF.jsx)(DF.b, {
            name: EF
          }), void 0 !== UF && (0, wF.jsx)("span", {
            className: "TouchKeyLabel",
            children: UF
          })]
        })]
      })
    }

    function JL(FF) {
      let {
        item: LF,
        selected: yF
      } = FF;
      const EF = (0, VF.useRef)(null);
      return (0, VF.useLayoutEffect)((() => {
        EF.current && (0, NL.l)(EF.current, LF)
      }), [LF]), (0, wF.jsx)("div", {
        ref: EF,
        className: uF()("InvenItem", {
          Selected: yF
        })
      })
    }
    const GL = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function eL(FF) {
      let {
        id: LF,
        hidden: yF,
        parked: EF,
        unslotted: VF
      } = FF;
      return (0, wF.jsx)("div", {
        className: uF()("TopRightIcon", ZL.n[LF], {
          HudPreviewGhost: yF.has(LF),
          [UL.c]: void 0 !== EF,
          [UL.d]: VF
        }),
        style: void 0 === EF ? void 0 : {
          "--parked": EF
        },
        children: (0, wF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...AL(LF),
          children: (0, wF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, wF.jsx)(DF.b, {
              name: GL[LF]
            })
          })
        })
      })
    }

    function bL(FF) {
      let {
        portraitPhone: LF,
        hidden: yF,
        moved: EF
      } = FF;
      const VF = [...fF.S].reverse(),
        UF = VF.filter((FF => yF.has(FF) && !EF.has(FF))),
        ZF = (0, rL.c)();
      return (0, wF.jsx)("div", {
        className: uF()("TopRightIcons TouchInGame", {
          Column: LF
        }),
        children: VF.map((FF => {
          const LF = UF.indexOf(FF);
          return [(0, wF.jsx)(eL, {
            id: FF,
            hidden: yF,
            parked: LF < 0 ? void 0 : LF,
            unslotted: yF.has(FF) && EF.has(FF)
          }, FF), "settings" === FF && ZF && (0, wF.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, wF.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, wF.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, wF.jsx)(DF.b, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function vL(FF) {
      let {
        social: LF,
        hidden: yF,
        moved: EF
      } = FF;
      const VF = fF.db.filter((FF => LF || "social" !== FF)),
        UF = VF.filter((FF => yF.has(FF) && !EF.has(FF)));
      return (0, wF.jsx)("div", {
        className: "LeftMenuButtons",
        ...AL("menuRow"),
        children: VF.map((FF => {
          const LF = UF.indexOf(FF);
          return (0, wF.jsxs)("div", {
            className: uF()("SecondaryButton LeftMenuButton", ZL.n[FF], {
              HudPreviewGhost: yF.has(FF),
              [UL.c]: LF >= 0
            }),
            style: LF < 0 ? void 0 : {
              "--parked": LF
            },
            ...AL(FF),
            children: ["settings" === FF && (0, wF.jsx)(HL.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== FF && (0, wF.jsx)(DF.b, {
              name: GL[FF]
            })]
          }, FF)
        }))
      })
    }

    function QL() {
      return (0, wF.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, wF.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, wF.jsx)("div", {
            className: "SocialBar",
            children: (0, wF.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, wF.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, wF.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, wF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, wF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wF.jsx)(DF.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, wF.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, wF.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, wF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, wF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wF.jsx)(DF.b, {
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
    const ML = [{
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

    function wL(FF) {
      let {
        ghost: LF
      } = FF;
      const {
        t: yF
      } = (0, EF.H)();
      return (0, wF.jsx)("div", {
        className: uF()("EffectInfosWrapper", {
          HudPreviewGhost: LF
        }),
        ...AL("effects"),
        children: ML.map((FF => {
          let {
            icon: LF,
            labelKey: EF,
            level: VF,
            leftMs: UF
          } = FF;
          return (0, wF.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, wF.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, wF.jsx)(DF.b, {
                name: LF
              })
            }), (0, wF.jsxs)("div", {
              className: uF()("EffectInfoRightSide", {
                Untimed: null === UF
              }),
              children: [(0, wF.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, wF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: yF(EF)
                }), VF > 1 && (0, wF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, uL.B)(VF)
                })]
              }), null !== UF && (0, wF.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, uL.X)(UF)
              })]
            })]
          }, EF)
        }))
      })
    }
    var aL = yF(6874),
      RL = yF(13025);
    const qL = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      gL = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      fL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      tL = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function XL(FF) {
      let {
        presence: LF,
        portraitPhone: yF,
        hidden: VF,
        actionButtons: UF,
        joystickFixed: ZF,
        keysAbove: pF,
        auraBar: NF,
        moved: rF,
        newHud: CF = !1
      } = FF;
      const {
        t: JF
      } = (0, EF.H)(), {
        faces: GF,
        items: eF
      } = LF, bF = FF => ({
        HudPreviewGhost: (0, cF.L)(FF, CF).some((FF => VF.has(FF)))
      }), vF = (0, wF.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, wF.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, wF.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, wF.jsx)("div", {
          className: "InGameHeaderGameName",
          children: JF("hudLayout:previewGameName")
        })]
      });
      return (0, wF.jsxs)("div", {
        className: uF()("InGameUi HudPreviewInGameUi", {
          [aL.e]: CF
        }),
        children: [CF && (0, wF.jsxs)("div", {
          className: RL.o,
          children: [vF, (0, wF.jsx)(vL, {
            social: AF.featureFlags.useSocialFeatures,
            hidden: VF,
            moved: rF
          })]
        }), !CF && (0, wF.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: vF
        }), (0, wF.jsx)("div", {
          className: "TopLeftElements",
          children: (0, wF.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, wF.jsxs)("div", {
              className: uF()("Chat", {
                MinTouchText: CF
              }),
              children: [(0, wF.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [JF("hudLayout:previewChatLine"), JF("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), JF("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((FF => (0, wF.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, wF.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, wF.jsx)("div", {
                      className: "IndividualText",
                      children: FF
                    })
                  })
                }, FF)))
              }), !CF && (0, wF.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, wF.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: uF()("ChatIconWrapper SmallTextLight", bF("chat")),
                  ...AL("chat"),
                  children: (0, wF.jsx)(DF.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, wF.jsx)("div", {
                  className: "QuickChat",
                  children: (0, wF.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: uF()("QuickChatIconWrapper SmallTextLight", bF("quickChat")),
                    ...AL("quickChat"),
                    children: (0, wF.jsx)(DF.b, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !CF && (0, wF.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, wF.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, wF.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, wF.jsx)("div", {
                className: "TopRightIconsContainer",
                ...AL("menu"),
                children: (0, wF.jsx)(bL, {
                  portraitPhone: yF,
                  hidden: VF,
                  moved: rF
                })
              })
            }), AF.featureFlags.useSocialFeatures && (0, wF.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, wF.jsx)(QL, {})
            })]
          })
        }), (0, wF.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, wF.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, wF.jsxs)("div", {
            className: "TouchInteractKey",
            ...AL("interact"),
            children: [(0, wF.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, wF.jsx)(DF.b, {
                name: "hand-back-point-up"
              })
            }), (0, wF.jsx)("div", {
              children: JF("hudLayout:previewInteract")
            })]
          })
        }), (0, wF.jsx)("div", {
          className: "BottomCentre",
          children: (0, wF.jsxs)("div", {
            className: "BottomElements",
            children: [(0, wF.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, wF.jsx)(wL, {
                ghost: VF.has("effects")
              })
            }), (0, wF.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, wF.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...AL("hotbar"),
                children: (0, wF.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, wF.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, wF.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, wF.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, wF.jsx)(DF.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), NF && (0, wF.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, wF.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, wF.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, pL.e)("glint"),
                    alt: ""
                  }), (0, wF.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, wF.jsx)(HF.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, wF.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, wF.jsx)("div", {
                className: "HotBarRow",
                children: (0, wF.jsx)("div", {
                  className: uF()("HotBarContainer Touch", {
                    KeysAbove: pF
                  }),
                  children: (0, wF.jsxs)("div", {
                    className: "HotBar",
                    ...AL("hotbar"),
                    children: [(0, wF.jsxs)("div", {
                      className: uF()("TouchInventoryKeys", {
                        NoAuraBar: !NF
                      }),
                      children: [(0, wF.jsx)("div", {
                        className: uF()("TouchInventoryKey ShopKey", bF("shop"), {
                          Hidden: !LF.shop
                        }),
                        ...AL("shop"),
                        children: (0, wF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wF.jsx)(DF.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, wF.jsx)("div", {
                        className: uF()("TouchInventoryKey BagKey", bF("bag"), {
                          Hidden: !LF.bag
                        }),
                        ...AL("bag"),
                        children: (0, wF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wF.jsx)(DF.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, wF.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== eF && eF.map(((FF, LF) => (0, wF.jsx)(JL, {
                        item: FF,
                        selected: FF.classList.contains("Selected")
                      }, LF))), null === eF && fL.map((FF => {
                        const LF = tL[FF];
                        return (0, wF.jsx)("div", {
                          className: uF()("InvenItem", {
                            Selected: 0 === FF
                          }),
                          children: LF && (0, wF.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, wF.jsx)(DF.b, {
                              name: LF
                            })
                          })
                        }, FF)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, wF.jsx)("div", {
              className: "BottomRightElements",
              children: (0, wF.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== GF && NL.h.map((FF => {
                  const LF = GF[FF];
                  return !LF && "U" === FF && UF && GF.A ? (0, wF.jsx)(CL, {
                    id: "use",
                    slot: FF,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: VF
                  }, FF) : LF && (0, wF.jsx)(CL, {
                    id: NL.e[FF],
                    slot: FF,
                    face: LF,
                    className: qL[FF],
                    hidden: VF
                  }, FF)
                })), (0, NL.r)(LF, UF).map((FF => (0, wF.jsx)(CL, {
                  id: NL.e[FF],
                  slot: FF,
                  icon: gL[FF].icon,
                  label: JF(gL[FF].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: VF
                }, FF))), null === GF && (0, wF.jsxs)(wF.Fragment, {
                  children: [(0, wF.jsx)(CL, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: VF
                  }), (0, wF.jsx)(CL, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: VF
                  }), UF && (0, wF.jsxs)(wF.Fragment, {
                    children: [(0, wF.jsx)(CL, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: VF
                    }), (0, wF.jsx)(CL, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: VF
                    })]
                  }), (0, NL.j)(UF).map((FF => (0, wF.jsx)(CL, {
                    id: NL.e[FF],
                    slot: FF,
                    icon: gL[FF].icon,
                    label: JF(gL[FF].labelKey),
                    hidden: VF
                  }, FF))), (0, wF.jsx)(CL, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: VF
                  }), (0, wF.jsx)(CL, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: VF
                  }), (0, wF.jsx)(CL, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: VF
                  })]
                })]
              })
            })]
          })
        }), (0, wF.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, wF.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, wF.jsxs)("div", {
              className: uF()("Joystick Resting HudPreviewJoystick", {
                Floating: !ZF
              }),
              ...AL("joystick"),
              children: [(0, wF.jsx)("div", {
                className: "JoystickBase"
              }), (0, wF.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), LF.sprint && (0, wF.jsx)("div", {
            className: uF()("TouchSprintHit", bF("sprint"), {
              AtHome: !ZF
            }),
            ...AL("sprint"),
            children: (0, wF.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, wF.jsx)(DF.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var kL = yF(1368),
      PL = yF(6867),
      nL = yF(6878);
    const IL = "HudPreviewDoc",
      DL = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      WL = new Set([IL, ...Object.values(DL), ...Object.values(nL.b)]),
      KL = new Set(fF.H.map(ZL.y)),
      cL = new Set(ZL.h),
      mL = 'style, link[rel="stylesheet"]';

    function hL(FF, LF, yF, EF) {
      const VF = new Map,
        UF = new Set,
        ZF = new URL(FF.baseURI).origin,
        pF = LF => {
          var yF;
          if ("LINK" !== LF.nodeName) return !0;
          const EF = null === (yF = LF.getAttribute("href")) || void 0 === yF ? void 0 : yF.trim();
          if (!EF) return !1;
          try {
            return new URL(EF, FF.baseURI).origin === ZF
          } catch {
            return !1
          }
        };
      let uF = null;
      const HF = () => {
          uF !== (0 === UF.size) && (uF = 0 === UF.size, null === EF || void 0 === EF || EF(uF))
        },
        NF = FF => {
          const LF = FF.cloneNode(!0);
          if ("LINK" === LF.tagName) {
            UF.add(LF);
            const FF = () => {
              UF.delete(LF), HF()
            };
            LF.addEventListener("load", FF), LF.addEventListener("error", FF), yF && LF.addEventListener("load", yF)
          }
          return LF
        },
        rF = () => {
          const EF = function(FF) {
              const LF = [...FF.body.children].filter((FF => FF.matches(mL)));
              return [...FF.head.querySelectorAll(mL), ...LF]
            }(FF).filter(pF),
            ZF = new Set(EF);
          for (const [FF, LF] of VF) ZF.has(FF) || (LF.remove(), VF.delete(FF), UF.delete(LF));
          let uF = null;
          for (let FF = EF.length - 1; FF >= 0; FF--) {
            const UF = EF[FF];
            let ZF = VF.get(UF);
            ZF ? "STYLE" === UF.tagName && ZF.textContent !== UF.textContent && (ZF.textContent = UF.textContent, null === yF || void 0 === yF || yF()) : (ZF = NF(UF), VF.set(UF, ZF), LF.head.insertBefore(ZF, uF)), uF = ZF
          }
          HF()
        };
      rF();
      const AF = new MutationObserver(rF);
      return AF.observe(FF.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), AF.observe(FF.body, {
        childList: !0
      }), () => {
        AF.disconnect()
      }
    }

    function zL(FF, LF, yF) {
      const EF = [...FF.documentElement.classList].filter((FF => !WL.has(FF) && !cL.has(FF))),
        VF = [...LF.documentElement.classList].filter((FF => cL.has(FF))),
        UF = [IL, DL.hotbar, DL.hasShop, DL.hasBag, ...Object.values(nL.b)];
      "above" === yF ? UF.push(DL.keysAbove) : "bagOnly" === yF && UF.push(DL.bagOnly), LF.documentElement.className = [...EF, ...UF, ...VF].join(" ")
    }
    const BL = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      oL = Object.values(nL.e);

    function sL(FF, LF, yF, EF, VF) {
      let UF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const ZF = (0, fF.K)(yF, EF, "joystick"),
        pF = (0, ZL.A)((0, ZL.N)(yF, EF, VF), EF),
        uF = pF.classes.filter((FF => !KL.has(FF))),
        HF = LF.documentElement,
        NF = yF.hudLayouts[EF].hudSafe,
        rF = (0, ZL.E)(NF, window.innerWidth, window.innerHeight, SL(), NF ? (0, ZL.O)(LF) : 0);
      (0, ZL.R)({
        ...pF,
        classes: uF
      }, {
        vars: HF,
        safe: HF,
        classes: HF
      }), HF.style.setProperty("--preview-joystick-shift-left", `${rF[3]}px`), HF.style.setProperty("--preview-joystick-shift-bottom", `${rF[2]}px`), HF.style.setProperty("--preview-joystick-scale", String(ZF[2])), (0, PL.e)(HF, LF, yF, EF, UF);
      for (const AF of BL) HF.style.setProperty(AF, FF.documentElement.style.getPropertyValue(AF) || "0px");
      for (const AF of oL) HF.style.setProperty(AF, FF.documentElement.style.getPropertyValue(AF))
    }

    function SL() {
      return (0, ZL.J)(rF.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function lL(FF) {
      return (0, ZL.u)(SL(), (0, ZL.O)(FF))
    }

    function OL(FF, LF, yF) {
      const EF = FF.documentElement.style,
        VF = (0, ZL.I)(LF),
        UF = EF.getPropertyValue(VF);
      try {
        return yF((FF => {
          EF.setProperty(VF, String(FF))
        }))
      } finally {
        "" === UF ? EF.removeProperty(VF) : EF.setProperty(VF, UF)
      }
    }

    function jL(FF, LF) {
      const [yF, EF] = OL(FF, "hotbar", (LF => {
        const yF = yF => {
          var EF, VF;
          return LF(yF), null !== (EF = null === (VF = FF.querySelector(".HotBarGameItemsContainer")) || void 0 === VF ? void 0 : VF.getBoundingClientRect().width) && void 0 !== EF ? EF : 0
        };
        return [yF(1), yF(fF.j)]
      }));
      return yF <= 0 ? fF.j : Math.min(fF.j, Math.max(1, Math.floor(EF / yF / LF + 1e-6) * LF))
    }
    const YL = 3,
      xL = .5,
      TL = FF => FF.right - FF.left;
    const iL = (FF, LF) => Math.abs((0, YF.c)(FF).x - (0, YF.c)(LF).x) + Math.abs((0, YF.c)(FF).y - (0, YF.c)(LF).y) + Math.abs(TL(FF) - TL(LF));

    function dL(FF, LF, yF, EF, VF) {
      let {
        canKeep: UF = () => !0,
        passes: ZF = YL,
        before: pF
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const uF = LF.hudLayouts[yF].hudLocked.filter(UF);
      if (0 === uF.length) return LF;
      const HF = [...cF.c].filter((EF => !uF.includes(EF) && (0, fF.K)(FF, yF, EF).join() === (0, fF.K)(LF, yF, EF).join())),
        NF = FF => {
          const LF = (0, YF.Q)(HF.flatMap((LF => FF[LF] ? [FF[LF]] : [])));
          return {
            ...FF,
            cluster: null !== LF && void 0 !== LF ? LF : void 0
          }
        };
      let rF = null;
      const AF = FF => {
          rF = FF;
          const LF = VF(FF);
          return LF && {
            ...LF,
            boxes: NF(LF.boxes)
          }
        },
        CF = pF ? {
          ...pF,
          boxes: NF(pF.boxes)
        } : AF(FF),
        JF = CF && AF(LF);
      if (!CF || !JF) return LF;
      const GF = CF.boxes;
      let eF = JF.boxes;
      const bF = CF.keysAbove !== JF.keysAbove,
        vF = bF || Boolean(CF.shopAlone) !== Boolean(JF.shopAlone),
        QF = new Set(uF.filter((FF => !(0, cF.z)(FF) || !("bag" === FF ? bF : vF))));
      let MF = LF;
      for (let RF = 0; RF < ZF && QF.size > 0; RF++) {
        var wF, aF;
        const FF = new Map;
        for (const LF of QF) {
          const VF = GF[LF],
            UF = eF[LF],
            ZF = VF && UF ? Fy((0, fF.K)(MF, yF, LF), VF, UF, EF) : null;
          ZF ? FF.set(LF, ZF) : QF.delete(LF)
        }
        if (0 === FF.size) break;
        let VF = MF;
        for (const [LF, EF] of FF) VF = (0, fF.Db)(VF, yF, LF, EF);
        const UF = null === (wF = AF(VF)) || void 0 === wF ? void 0 : wF.boxes;
        if (!UF) return LF;
        let ZF = MF;
        for (const [LF, EF] of FF) {
          const FF = UF[LF];
          FF && iL(GF[LF], FF) < iL(GF[LF], eF[LF]) - xL ? ZF = (0, fF.Db)(ZF, yF, LF, EF) : QF.delete(LF)
        }
        if (ZF === MF) break;
        const pF = [...FF.keys()].every((FF => QF.has(FF)));
        MF = pF ? VF : ZF;
        const uF = pF ? UF : null === (aF = AF(MF)) || void 0 === aF ? void 0 : aF.boxes;
        if (!uF) return LF;
        eF = uF
      }
      return rF !== MF && VF(MF), MF
    }

    function Fy(FF, LF, yF, EF) {
      let [VF, UF, ZF] = FF;
      const pF = {};
      TL(yF) > 0 && Math.abs(TL(LF) - TL(yF)) > xL && (pF.scale = Math.max(fF.k, Math.min(fF.j, ZF * TL(LF) / TL(yF))));
      const uF = (0, YF.c)(LF).x - (0, YF.c)(yF).x,
        HF = (0, YF.c)(LF).y - (0, YF.c)(yF).y;
      return (Math.abs(uF) > xL || Math.abs(HF) > xL) && (pF.dx = VF + uF / EF.width, pF.dy = UF + HF / EF.height), void 0 === pF.scale && void 0 === pF.dx ? null : pF
    }
    const Ly = 40,
      yy = 5,
      Ey = 6,
      Vy = Ly / 2,
      Uy = 8;
    let Zy = 0;

    function py() {
      return Zy > 0
    }
    const uy = FF => 0 === FF.dx && 0 === FF.dy,
      Hy = .001,
      Ny = FF => Math.abs(FF.dx) >= 5e-4 || Math.abs(FF.dy) >= 5e-4 ? FF : {
        dx: FF.dx,
        dy: FF.dy < 0 ? -.001 : Hy
      };

    function ry(FF) {
      let {
        preview: LF,
        stageRef: yF,
        ringRef: EF,
        centreLineRef: UF,
        snapCentre: ZF,
        ready: pF,
        measure: uF,
        k: HF,
        viewport: NF,
        boxes: rF,
        pieces: AF,
        selected: CF,
        insets: JF,
        layout: GF,
        canMove: eF,
        onSelect: bF,
        onMove: vF,
        newHud: QF = !1
      } = FF;
      const MF = (0, VF.useRef)(null),
        wF = (0, VF.useCallback)((() => null !== MF.current), []),
        aF = (FF, LF) => {
          if (!LF) return null;
          const yF = (0, YF.c)(FF.origin),
            EF = (0, YF.c)(LF),
            VF = (FF.to.dx - FF.from.dx) * NF.width,
            UF = (FF.to.dy - FF.from.dy) * NF.height,
            ZF = LF.right - LF.left,
            pF = LF.bottom - LF.top;
          return {
            skew: {
              x: EF.x - yF.x - VF,
              y: EF.y - yF.y - UF
            },
            box: {
              left: yF.x - ZF / 2,
              top: yF.y - pF / 2,
              right: yF.x + ZF / 2,
              bottom: yF.y + pF / 2
            }
          }
        },
        RF = (FF, yF) => {
          var VF;
          const ZF = MF.current;
          if (!ZF || ZF.pointerId !== FF.pointerId) return;
          MF.current = null, null === (VF = UF.current) || void 0 === VF || VF.classList.remove("Shown", "Snapped");
          const pF = EF.current;
          if (pF && null !== ZF.ringStyle && pF.setAttribute("style", ZF.ringStyle), yF && ZF.moved) {
            const FF = uy(ZF.to) ? null : uF(ZF.id),
              LF = FF ? (0, YF.M)(FF, (0, YF.J)(NF.width, NF.height, JF)) : {
                x: 0,
                y: 0
              },
              yF = {
                dx: ZF.to.dx + LF.x / NF.width,
                dy: ZF.to.dy + LF.y / NF.height
              },
              EF = uy(ZF.to) ? yF : Ny(yF);
            vF(ZF.id, EF.dx, EF.dy)
          } else LF(ZF.id, null), yF && ZF.tapPick && bF(ZF.tapPick)
        };
      return {
        busy: wF,
        handlers: {
          onPointerDown: FF => {
            var LF;
            if (!pF || MF.current || !FF.target.closest(".HudPreviewHandle")) return;
            const EF = yF.current.getBoundingClientRect(),
              VF = {
                x: (FF.clientX - EF.left) / HF,
                y: (FF.clientY - EF.top) / HF
              },
              UF = (0, YF.D)(VF, AF, Ly / HF),
              ZF = null !== CF ? cF.l.get(CF) : void 0,
              uF = void 0 !== ZF && null !== (0, YF.D)(VF, AF.filter((FF => {
                let {
                  id: LF
                } = FF;
                return ZF.has(LF)
              })), Ly / HF),
              NF = null !== CF && (0, fF.bb)(CF) ? rF[CF] : void 0,
              JF = void 0 !== NF && (0, YF.g)(NF, VF) && (UF === CF || null !== UF && (0, UL.v)(UF, GF.hudElements[UF], QF)),
              vF = uF || JF ? CF : null,
              wF = null !== vF,
              aF = null !== vF && void 0 !== vF ? vF : UF;
            if (!aF) return;
            if (function(FF) {
                Zy++;
                const LF = yF => {
                  yF.pointerId === FF && (Zy = Math.max(0, Zy - 1), window.removeEventListener("pointerup", LF, !0), window.removeEventListener("pointercancel", LF, !0))
                };
                window.addEventListener("pointerup", LF, !0), window.addEventListener("pointercancel", LF, !0)
              }(FF.pointerId), !eF(aF)) return void bF(wF && UF ? UF : aF);
            bF(aF);
            const [RF, qF] = null !== (LF = GF.hudElements[aF]) && void 0 !== LF ? LF : [0, 0], gF = {
              dx: RF,
              dy: qF
            }, tF = {
              skew: {
                x: 0,
                y: 0
              },
              box: rF[aF]
            };
            MF.current = {
              id: aF,
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startY: FF.clientY,
              origin: rF[aF],
              from: gF,
              to: gF,
              moved: !1,
              home: uy(gF) ? {
                centre: (0, YF.c)(rF[aF]),
                anchor: tF
              } : null,
              away: uy(gF) ? null : tF,
              anchor: tF,
              ringStyle: null,
              tapPick: wF ? UF : null
            }, FF.currentTarget.setPointerCapture(FF.pointerId)
          },
          onPointerMove: FF => {
            const yF = MF.current;
            if (!yF || yF.pointerId !== FF.pointerId) return;
            const VF = FF.clientX - yF.startX,
              pF = FF.clientY - yF.startY;
            if (!yF.moved && Math.hypot(VF, pF) < yy) return;
            const rF = !yF.moved;
            var AF, CF;
            (yF.moved = !0, rF) && (yF.ringStyle = null !== (AF = null === (CF = EF.current) || void 0 === CF ? void 0 : CF.getAttribute("style")) && void 0 !== AF ? AF : null);
            const GF = (0, YF.J)(NF.width, NF.height, JF);
            if (!yF.home) {
              var eF;
              yF.to = {
                dx: 0,
                dy: 0
              }, LF(yF.id, yF.to);
              const FF = uF(yF.id),
                EF = null !== (eF = aF(yF, FF)) && void 0 !== eF ? eF : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: yF.origin
                },
                VF = (0, YF.c)(yF.origin);
              yF.home = {
                centre: FF ? (0, YF.c)(FF) : {
                  x: VF.x - yF.from.dx * NF.width,
                  y: VF.y - yF.from.dy * NF.height
                },
                anchor: EF
              }
            }
            const bF = yF.home;
            let vF = !1;
            const wF = FF => {
                vF = !1;
                let EF = (0, YF.n)(FF.box, VF / HF, pF / HF, GF);
                const UF = NF.width / 2;
                if (ZF && Math.abs((0, YF.c)(yF.origin).x + EF.x - UF) <= Uy / HF) {
                  const LF = UF - (0, YF.c)(yF.origin).x,
                    VF = (0, YF.n)(FF.box, LF, EF.y, GF);
                  vF = Math.abs(VF.x - LF) < .01, vF && (EF = VF)
                }
                const uF = (0, YF.w)(yF.from, EF.x - FF.skew.x, EF.y - FF.skew.y, NF.width, NF.height);
                yF.to = Ny(uF), yF.anchor = FF, LF(yF.id, yF.to)
              },
              RF = (0, YF.n)(bF.anchor.box, VF / HF, pF / HF, GF),
              qF = UF.current,
              gF = (0, YF.c)(yF.origin),
              tF = ((0, fF.$)(yF.id, QF) ? Vy : Ey) / HF;
            if (Math.abs(gF.x + RF.x - bF.centre.x) <= tF && Math.abs(gF.y + RF.y - bF.centre.y) <= tF) yF.to = {
              dx: 0,
              dy: 0
            }, yF.anchor = bF.anchor, vF = ZF && Math.abs(bF.centre.x - NF.width / 2) < 1, LF(yF.id, yF.to);
            else if (yF.away) wF(yF.away);
            else {
              var XF;
              wF(bF.anchor), yF.away = null !== (XF = aF(yF, uF(yF.id))) && void 0 !== XF ? XF : bF.anchor, wF(yF.away)
            }
            null === qF || void 0 === qF || qF.classList.add("Shown"), null === qF || void 0 === qF || qF.classList.toggle("Snapped", vF), (FF => {
              const LF = EF.current;
              if (LF) {
                const {
                  skew: yF,
                  box: EF
                } = FF.anchor;
                LF.style.left = EF.left * HF + "px", LF.style.top = EF.top * HF + "px", LF.style.width = (EF.right - EF.left) * HF + "px", LF.style.height = (EF.bottom - EF.top) * HF + "px", LF.style.translate = `${((FF.to.dx-FF.from.dx)*NF.width+yF.x)*HF}px ${((FF.to.dy-FF.from.dy)*NF.height+yF.y)*HF}px`
              }
            })(yF)
          },
          onPointerUp: FF => {
            RF(FF, !0)
          },
          onPointerCancel: FF => {
            RF(FF, !1)
          }
        }
      }
    }
    var Ay = yF(10395),
      Cy = yF(13027),
      Jy = yF(13043),
      Gy = yF(13046),
      ey = yF(13051);
    const by = "<!DOCTYPE html><html><head></head><body></body></html>";

    function vy(FF) {
      return FF.map((FF => {
        let {
          id: LF,
          box: yF
        } = FF;
        return `${LF}:${yF.left},${yF.top},${yF.right},${yF.bottom}`
      })).join(";")
    }

    function Qy(FF) {
      const LF = [],
        yF = LF => (0, fF.$)(LF) && !FF.documentElement.classList.contains((0, ZL.B)(LF));
      for (const pF of FF.querySelectorAll(`[${cF.d}]`)) {
        if (pF.matches(".TouchInventoryKey.Hidden")) continue;
        const FF = yF(pF.getAttribute(cF.d)) ? pF.querySelector(".ScaleOnHover") : null,
          EF = (null !== FF && void 0 !== FF ? FF : pF).getBoundingClientRect();
        (EF.width > 0 || EF.height > 0) && LF.push({
          id: pF.getAttribute(cF.d),
          box: (0, YF.h)(EF)
        })
      }
      const EF = FF => (0, YF.Q)(LF.filter((LF => {
          let {
            id: yF
          } = LF;
          return FF(yF)
        })).map((FF => {
          let {
            box: LF
          } = FF;
          return LF
        }))),
        VF = {};
      for (const pF of new Set(LF.map((FF => FF.id)))) VF[pF] = EF((FF => FF === pF));
      for (const [pF, uF] of cF.l) {
        const FF = EF((FF => uF.has(FF)));
        FF && (VF[pF] = FF)
      }
      const UF = FF.querySelector(".TouchInventoryKeys"),
        ZF = UF ? (0, YF.h)(UF.getBoundingClientRect()) : null;
      return {
        boxes: VF,
        pieces: LF,
        pairHome: ZF
      }
    }

    function My(FF, LF, yF) {
      const EF = LF.right - LF.left,
        VF = LF.bottom - LF.top;
      return OL(FF, "cluster", (LF => {
        const UF = yF => {
            LF(yF);
            const EF = [...FF.querySelectorAll(`[${cF.d}]:not(.HudPreviewGhost)`)].filter((FF => cF.c.has(FF.getAttribute(cF.d)))).map((FF => (0, YF.h)(FF.getBoundingClientRect()))),
              VF = (0, YF.Q)(EF);
            return VF ? {
              w: VF.right - VF.left,
              h: VF.bottom - VF.top
            } : null
          },
          ZF = FF => !FF || FF.w <= EF && FF.h <= VF,
          pF = UF(1),
          uF = UF(fF.j);
        if (!pF || ZF(uF)) return fF.j;
        const HF = (FF, LF, yF) => LF > FF ? 1 + (yF - FF) * (fF.j - 1) / (LF - FF) : fF.j;
        let NF = Math.floor(Math.min(fF.j, HF(pF.w, uF.w, EF), HF(pF.h, uF.h, VF)) / yF + 1e-6) * yF;
        for (; NF > 1 && !ZF(UF(NF));) NF = Math.round(100 * (NF - yF)) / 100;
        return Math.max(1, NF)
      }))
    }

    function wy(FF) {
      zL(document, FF, "ends");
      const LF = (0, ey.d)(FF);
      return zL(document, FF, LF), (0, Jy.c)(FF, {
        inGame: !1
      }), LF
    }

    function ay(FF) {
      return "above" === wy(FF)
    }

    function Ry(FF) {
      const LF = FF.querySelector(".TouchInventoryKey.ShopKey");
      return null !== LF && "1" === getComputedStyle(LF).getPropertyValue("--touch-shop-above").trim()
    }

    function qy(FF, LF) {
      let {
        layout: yF,
        orientation: EF,
        viewport: UF,
        replicaKey: ZF,
        joystickFixed: pF,
        newHud: uF = !1,
        busy: HF
      } = LF;
      const [NF, rF] = (0, VF.useState)(null), [AF, CF] = (0, VF.useState)({
        boxes: {},
        pieces: []
      }), [JF, GF] = (0, VF.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [eF, bF] = (0, VF.useState)("ends"), [vF, QF] = (0, VF.useState)(!1), [MF, wF] = (0, VF.useState)(!1), aF = (0, VF.useCallback)((FF => {
        QF(FF), FF && wF(!0)
      }), []), RF = yF.hudLayouts[EF].hudSafe;
      (0, VF.useLayoutEffect)((() => function(FF, LF) {
        const yF = FF.contentDocument;
        try {
          yF.open(), yF.write(by), yF.close()
        } catch {
          const yF = () => {
            const EF = FF.contentDocument;
            "about:srcdoc" === (null === EF || void 0 === EF ? void 0 : EF.URL) && "complete" === EF.readyState && (FF.removeEventListener("load", yF), LF(EF))
          };
          return FF.addEventListener("load", yF), FF.srcdoc = by, () => {
            FF.removeEventListener("load", yF)
          }
        }
        return LF(yF), () => {}
      }(FF.current, rF)), [FF]);
      const qF = (0, VF.useCallback)((() => {
          NF && ((0, UL.y)(NF), function(FF) {
            const LF = FF.querySelector(`.${RL.o}`),
              yF = LF ? `${LF.offsetHeight}px` : "",
              EF = FF.documentElement.style;
            EF.getPropertyValue(RL.h) !== yF && EF.setProperty(RL.h, yF)
          }(NF), CF(Qy(NF)), GF(function(FF, LF) {
            const yF = lL(FF),
              [EF, VF, UF, ZF] = LF ? (0, ZL.v)(LF, window.innerWidth, window.innerHeight, yF) : yF;
            return {
              top: EF,
              right: VF,
              bottom: UF,
              left: ZF
            }
          }(NF, RF)))
        }), [NF, RF]),
        gF = (0, VF.useCallback)((() => {
          NF && bF(wy(NF))
        }), [NF]),
        fF = (0, VF.useRef)((() => {}));
      return fF.current = () => {
        gF(), HF() || qF()
      }, (0, VF.useLayoutEffect)((() => {
        if (NF) return hL(document, NF, (() => {
          fF.current()
        }), aF)
      }), [NF, aF]), (0, VF.useLayoutEffect)(gF, [gF, UF]), (0, VF.useLayoutEffect)((() => {
        NF && (zL(document, NF, eF), sL(document, NF, yF, EF, pF, uF), gF(), qF())
      }), [NF, yF, EF, eF, ZF, pF, uF, UF, qF, gF]), (0, VF.useEffect)((() => {
        var FF;
        if (!NF) return;
        const LF = new ResizeObserver((() => {
          HF() || qF()
        }));
        for (const yF of NF.querySelectorAll(`[${cF.d}]`)) LF.observe(yF);
        return null === (FF = NF.fonts) || void 0 === FF || FF.ready.then(qF), () => {
          LF.disconnect()
        }
      }), [NF, qF, HF, ZF]), {
        doc: NF,
        boxes: AF.boxes,
        pieces: AF.pieces,
        insets: JF,
        keysAbove: "above" === eF,
        ready: vF,
        settled: MF
      }
    }
    const gy = 250;

    function fy(FF) {
      var LF;
      const {
        layout: yF,
        orientation: UF,
        selected: ZF,
        onSelect: pF,
        onMove: HF,
        canMove: NF,
        actionButtons: rF,
        joystickFixed: AF,
        presence: CF,
        keyNames: JF,
        maxHeight: eF,
        apiRef: bF,
        newHud: vF
      } = FF, {
        t: QF
      } = (0, EF.H)(), MF = function() {
        const [FF, LF] = (0, OF.b)();
        return (0, VF.useMemo)((() => ({
          width: FF,
          height: LF
        })), [FF, LF])
      }(), aF = (null !== (LF = (0, GF.e)("maxAuraLevel")) && void 0 !== LF ? LF : 0) > 0, RF = yF.hudLayouts[UF], qF = (0, VF.useRef)(null), gF = (0, VF.useRef)(null), tF = (0, VF.useRef)(null), XF = (0, VF.useRef)(null), kF = (0, VF.useRef)(null), PF = (0, VF.useRef)(null), IF = (0, jF.b)(qF).width, WF = IF > 0 ? (0, YF.G)(IF, MF.width, MF.height, eF) : 0, KF = (0, VF.useRef)((() => !1)), mF = (0, VF.useCallback)((() => KF.current()), []), hF = `${rF}:${AF}:${aF}:${vF}`, {
        doc: zF,
        boxes: BF,
        pieces: oF,
        insets: sF,
        keysAbove: SF,
        ready: lF,
        settled: pL
      } = qy(tF, {
        layout: yF,
        orientation: UF,
        viewport: MF,
        replicaKey: hF,
        joystickFixed: AF,
        newHud: vF,
        busy: mF
      }), uL = (0, VF.useCallback)((function(FF) {
        zF && function(FF, LF, yF, EF, VF) {
          sL(document, FF, LF, yF, EF, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === VF ? ay(FF) : ("bag" !== VF && "inventory" !== VF && "hotbar" !== VF || (0, Cy.d)(FF), (0, Gy.j)(FF))
        }(zF, FF, UF, AF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, vF)
      }), [zF, UF, AF, vF]), HL = (0, VF.useCallback)((FF => {
        if (!zF || !pL) return null;
        uL(FF);
        const LF = ay(zF),
          yF = function(FF, LF) {
            let {
              boxes: yF,
              pieces: EF,
              pairHome: VF
            } = FF;
            const UF = EF.find((FF => cF.i.has(FF.id)));
            if (!UF || !VF) return yF;
            const ZF = (0, YF.c)(VF),
              pF = LF(UF.id),
              uF = TL(UF.box) / pF / 2,
              HF = (UF.box.bottom - UF.box.top) / pF / 2;
            return {
              ...yF,
              inventory: {
                left: ZF.x - uF,
                top: ZF.y - HF,
                right: ZF.x + uF,
                bottom: ZF.y + HF
              }
            }
          }(Qy(zF), (LF => (0, fF.K)(FF, UF, LF)[2]));
        return {
          boxes: yF,
          keysAbove: LF,
          shopAlone: Ry(zF)
        }
      }), [zF, pL, uL, UF]), NL = (0, VF.useRef)(null), rL = (0, VF.useRef)(null), AL = (0, VF.useRef)(yF);
      AL.current = yF;
      const CL = (0, VF.useCallback)((() => {
        null !== NL.current && (cancelAnimationFrame(NL.current), NL.current = null)
      }), []);
      (0, VF.useEffect)((() => CL), [yF, CL]);
      const JL = (0, VF.useRef)(-1 / 0),
        {
          lockable: GL
        } = FF,
        eL = (0, VF.useCallback)((function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (uL(FF, LF), JL.current = performance.now(), !pL || 0 === yF.hudLayouts[UF].hudLocked.length) return;
          const EF = yF;
          CL(), NL.current = requestAnimationFrame((() => {
            var yF;
            if (NL.current = null, AL.current !== EF) return;
            const VF = (null === (yF = rL.current) || void 0 === yF ? void 0 : yF.from) === EF ? rL.current.measured : HL(EF);
            VF && (rL.current = {
              from: EF,
              measured: VF
            }), uL(VF ? dL(EF, FF, UF, MF, HL, {
              canKeep: GL,
              passes: 1,
              before: VF
            }) : FF, LF)
          }))
        }), [uL, pL, yF, UF, MF, HL, GL, CL]),
        bL = ry({
          preview: (FF, LF) => {
            LF ? eL((0, fF.Db)(yF, UF, FF, LF), FF) : (CL(), uL(yF, FF))
          },
          stageRef: gF,
          ringRef: XF,
          centreLineRef: kF,
          snapCentre: yF.hudSnapCentre,
          ready: pL,
          measure: FF => {
            const LF = zF && lF ? Qy(zF).boxes[FF] : void 0;
            return LF && (0, YF.k)(LF, MF.width, MF.height) ? LF : null
          },
          k: WF,
          viewport: MF,
          boxes: BF,
          pieces: oF,
          selected: ZF,
          insets: sF,
          layout: RF,
          canMove: NF,
          onSelect: pF,
          onMove: (FF, LF, yF) => {
            CL(), HF(FF, LF, yF)
          },
          newHud: vF
        });
      (0, VF.useLayoutEffect)((() => {
        KF.current = bL.busy
      }), [bL.busy]);
      const vL = (0, VF.useRef)([]),
        QL = (0, VF.useRef)(RF.hudElements);
      (0, VF.useEffect)((() => {
        for (const VF of Object.keys(RF.hudElements)) {
          var FF, LF, yF, EF;
          (null !== (FF = null === (LF = RF.hudElements[VF]) || void 0 === LF ? void 0 : LF[2]) && void 0 !== FF ? FF : 1) > (null !== (yF = null === (EF = QL.current[VF]) || void 0 === EF ? void 0 : EF[2]) && void 0 !== yF ? yF : 1) && NF(VF) && !(0, UL.v)(VF, RF.hudElements[VF], vF) && vL.current.push(...(0, cF.H)(VF, SF, NF))
        }
        QL.current = RF.hudElements
      }), [RF.hudElements, NF, SF, vF]), (0, VF.useEffect)((() => {
        if (!lF) return;
        const FF = (0, YF.J)(MF.width, MF.height, sF);
        for (const yF of (0, cF.D)(vL.current.splice(0), BF, FF, NF)) {
          const EF = BF[yF];
          if (!EF || bL.busy() || !(0, YF.k)(EF, MF.width, MF.height)) continue;
          const VF = (0, YF.M)(EF, FF);
          if (0 !== VF.x || 0 !== VF.y) {
            var LF;
            const [FF, EF] = null !== (LF = RF.hudElements[yF]) && void 0 !== LF ? LF : [0, 0];
            HF(yF, FF + VF.x / MF.width, EF + VF.y / MF.height, !0)
          }
        }
      }), [BF, lF]), (0, VF.useImperativeHandle)(bF, (() => ({
        setScale: (FF, LF) => {
          eL((0, fF.Db)(yF, UF, FF, {
            scale: LF
          }))
        },
        setKeyStyle: FF => {
          uL({
            ...yF,
            ...FF
          })
        },
        keepLocks: (FF, LF) => (CL(), dL(FF, LF, UF, MF, HL, {
          canKeep: GL
        })),
        setSafe: FF => {
          const LF = (0, ZL.v)(FF, MF.width, MF.height, lL(null !== zF && void 0 !== zF ? zF : document));
          eL((0, fF.Ib)(yF, UF, FF)), PF.current && (PF.current.style.inset = LF.map((FF => FF * WF + "px")).join(" "))
        }
      })), [uL, eL, HL, CL, GL, zF, yF, UF, MF, WF]);
      const ML = (0, fF.v)(RF.hudElements),
        wL = ZF ? BF[ZF] : void 0,
        aL = ZF ? (0, cF.w)(ZF, rF, QF, JF) : "",
        RL = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        qL = ZF && wL ? function(FF, LF, yF, EF, VF, UF, ZF) {
          var pF;
          let uF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const HF = (LF.left + LF.right) / 2,
            NF = (LF.top + LF.bottom) / 2,
            rF = ([...yF].reduce(((FF, LF) => FF + (LL.test(LF) ? dF : iF)), 0) * ZF + FL) / VF,
            AF = TF * ZF / VF,
            CF = yL / VF,
            JF = {
              Above: {
                left: HF - rF / 2,
                top: LF.top - CF - AF,
                right: HF + rF / 2,
                bottom: LF.top - CF
              },
              Below: {
                left: HF - rF / 2,
                top: LF.bottom + CF,
                right: HF + rF / 2,
                bottom: LF.bottom + CF + AF
              },
              Left: {
                left: LF.left - CF - rF,
                top: NF - AF / 2,
                right: LF.left - CF,
                bottom: NF + AF / 2
              },
              Right: {
                left: LF.right + CF,
                top: NF - AF / 2,
                right: LF.right + CF + rF,
                bottom: NF + AF / 2
              }
            },
            GF = (0, cF.n)(FF, uF),
            eF = EF.filter((yF => {
              let {
                id: EF,
                box: VF
              } = yF;
              return EF !== FF && !(GF.includes(EF) && VL(VF, LF))
            }));
          return null !== (pF = EL.find((FF => {
            const LF = JF[FF];
            return LF.left >= 0 && LF.top >= 0 && LF.right <= UF.width && LF.bottom <= UF.height && !eF.some((FF => {
              let {
                box: yF
              } = FF;
              return (0, YF.m)(LF, yF, 0)
            }))
          }))) && void 0 !== pF ? pF : null
        }(ZF, wL, aL, oF, WF, MF, RL, vF) : null,
        gL = ZF ? (0, xF.h)(ZF, oF, RF, vF) : [],
        fL = new Set((0, UL.r)(RF.hudElements, vF)),
        tL = gL.join(),
        PL = (0, VF.useRef)(FF.onReady);
      PL.current = FF.onReady, (0, VF.useEffect)((() => {
        var FF;
        null === (FF = PL.current) || void 0 === FF || FF.call(PL, pL)
      }), [pL]);
      const nL = (0, VF.useRef)(FF.onMeasured);
      (0, VF.useLayoutEffect)((() => {
        nL.current = FF.onMeasured
      }));
      const IL = (0, VF.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        DL = [vy(oF), MF.width, MF.height, sF.top, sF.right, sF.bottom, sF.left, lF, hF].join("|");
      (0, VF.useEffect)((() => {
        const FF = tL ? tL.split(",") : [],
          LF = () => {
            var LF;
            null === (LF = nL.current) || void 0 === LF || LF.call(nL, BF, FF, IL.current.caps)
          };
        let yF;
        const EF = () => {
          const FF = AL.current;
          if (!zF || FF === IL.current.layout && DL === IL.current.input) return !1;
          const VF = JL.current + gy - performance.now();
          return FF === IL.current.layout && (VF > 0 || mF()) ? (yF = setTimeout((() => {
            EF() && LF()
          }), Math.max(VF, gy / 4)), !1) : (IL.current = {
            layout: FF,
            input: DL,
            caps: {
              hotbar: jL(zF, fF.n),
              cluster: My(zF, (0, YF.J)(MF.width, MF.height, sF), fF.n)
            }
          }, !0)
        };
        return EF(), LF(), () => {
          clearTimeout(yF)
        }
      }), [BF, tL, zF, MF, sF, DL, mF]);
      const WL = FF => ({
        left: FF.left * WF,
        top: FF.top * WF,
        width: (FF.right - FF.left) * WF,
        height: (FF.bottom - FF.top) * WF
      });
      return (0, wF.jsx)("div", {
        ref: qF,
        className: "HudPreviewBox",
        style: {
          height: MF.height * WF
        },
        children: (0, wF.jsxs)("div", {
          ref: gF,
          className: "HudPreviewStage",
          style: {
            width: MF.width * WF,
            height: MF.height * WF
          },
          children: [(0, wF.jsx)("iframe", {
            ref: tF,
            className: "HudPreviewFrame",
            title: QF("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: MF.width,
              height: MF.height,
              transform: `scale(${WF})`
            }
          }), zF && (0, nF.createPortal)((0, wF.jsx)(XL, {
            presence: CF,
            portraitPhone: (0, kL.u)(MF.width, MF.height),
            hidden: ML,
            actionButtons: rF,
            joystickFixed: AF,
            keysAbove: SF,
            auraBar: aF,
            moved: fL,
            newHud: vF
          }), zF.body), (0, wF.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...bL.handlers,
            ...Ay.e,
            children: [(0, wF.jsx)("div", {
              ref: PF,
              className: "HudPreviewSafeZone",
              style: {
                top: sF.top * WF,
                right: sF.right * WF,
                bottom: sF.bottom * WF,
                left: sF.left * WF
              }
            }), oF.map(((FF, LF) => {
              let {
                id: yF,
                box: EF
              } = FF;
              return (0, wF.jsx)("div", {
                className: "HudPreviewHandle",
                style: WL((0, YF.r)(EF, Ly / WF))
              }, `${yF}:${LF}`)
            })), RF.hudLocked.filter((FF => !(0, UL.m)(FF, vF))).map((FF => {
              const LF = BF[FF];
              return LF && (0, wF.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: LF.right * WF,
                  top: LF.top * WF
                },
                children: (0, wF.jsx)(DF.b, {
                  name: "lock"
                })
              }, FF)
            })), (0, wF.jsx)("div", {
              ref: kF,
              className: "HudPreviewCentreLine",
              style: {
                left: MF.width / 2 * WF
              }
            }), ZF && wL && (0, wF.jsx)("div", {
              ref: XF,
              className: uF()("HudPreviewRing", {
                Fixed: !NF(ZF),
                Overlap: gL.length > 0
              }),
              style: WL(wL),
              children: qL && (0, wF.jsx)("span", {
                className: uF()("HudPreviewRingLabel", qL),
                children: aL
              })
            })]
          })]
        })
      })
    }
    var ty = yF(5728);
    const Xy = "hudFullScreen";

    function ky(FF) {
      let {
        onClose: LF,
        onUndo: yF,
        undoSteps: UF,
        closePopup: ZF,
        children: pF,
        ...HF
      } = FF;
      const {
        t: rF
      } = (0, EF.H)(), AF = (0, VF.useRef)(null);
      (0, lF.p)("popup", AF, LF),
      function(FF) {
        const LF = (0, VF.useRef)(FF);
        LF.current = FF, (0, VF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Xy]: !0
          }, "");
          let FF = !1;
          const yF = () => {
            FF = !0, LF.current()
          };
          return window.addEventListener("popstate", yF), () => {
            var LF;
            window.removeEventListener("popstate", yF), !FF && null !== (LF = window.history.state) && void 0 !== LF && LF[Xy] && window.history.back()
          }
        }), [])
      }(LF), (0, VF.useEffect)((() => {
        function FF(FF) {
          if ("Escape" === FF.key) {
            if (FF.stopPropagation(), FF.repeat) return;
            (null !== ZF && void 0 !== ZF ? ZF : LF)()
          }
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [LF, ZF]);
      const [CF, JF] = (0, VF.useState)(!1), {
        onReady: GF
      } = HF, eF = (0, VF.useCallback)((FF => {
        JF(FF), null === GF || void 0 === GF || GF(FF)
      }), [GF]), bF = (0, VF.useRef)(null), vF = (0, VF.useRef)(null);
      (0, ty.d)(bF, !CF), (0, ty.d)(vF, !CF);
      const QF = (0, VF.useRef)(null),
        MF = (0, jF.b)(QF).height;
      return (0, nF.createPortal)((0, wF.jsxs)("div", {
        ref: AF,
        className: uF()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === HF.orientation
        }),
        children: [(0, wF.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, wF.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, wF.jsx)("div", {
              ref: bF,
              children: (0, wF.jsx)(NF.R, {
                className: "HudEditorUndo",
                disabled: 0 === UF,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: yF,
                children: rF("hudLayout:undo")
              })
            }), (0, wF.jsx)(NF.d, {
              className: "HudEditorDone",
              onClick: LF,
              padDefaultFocus: !0,
              children: rF("hudLayout:done")
            })]
          }), (0, wF.jsx)("div", {
            ref: vF,
            className: "HudEditorScroll",
            children: pF
          })]
        }), (0, wF.jsx)("div", {
          ref: QF,
          className: "HudEditorStage",
          children: MF > 0 && (0, wF.jsx)(fy, {
            ...HF,
            maxHeight: MF,
            onReady: eF
          })
        })]
      }), document.body)
    }
    var Py = yF(13056);
    const ny = [{
        colour: yF(4303).d,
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
      Iy = 250;

    function Dy(FF) {
      let {
        colour: LF,
        previewApi: yF,
        flushRef: UF
      } = FF;
      const {
        t: ZF
      } = (0, EF.H)(), [pF, uF] = (0, VF.useState)(null), HF = (0, VF.useRef)(null), NF = (0, VF.useRef)(), rF = (0, VF.useRef)(!1), AF = (0, VF.useCallback)((() => {
        clearTimeout(NF.current), null !== HF.current && ((0, fF.rb)(HF.current), HF.current = null)
      }), []);
      (0, VF.useEffect)((() => AF), [AF]);
      const CF = (0, VF.useCallback)((() => {
        AF(), uF(null)
      }), [AF]);
      return (0, VF.useImperativeHandle)(UF, (() => CF), [CF]), (0, wF.jsx)(Py.e, {
        label: ZF("hudLayout:keyColour"),
        value: null !== pF && void 0 !== pF ? pF : LF,
        swatches: ny.map((FF => ({
          colour: FF.colour,
          label: ZF(`hudLayout:keyColour_${FF.name}`)
        }))),
        customLabel: ZF("hudLayout:keyColourCustom"),
        onChange: FF => {
          var LF;
          HF.current = FF, uF(FF), null === (LF = yF.current) || void 0 === LF || LF.setKeyStyle({
            hudKeyColour: FF
          }), clearTimeout(NF.current), NF.current = setTimeout(CF, Iy), rF.current || (rF.current = !0, (0, qF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Wy = ".HudEditorScroll",
      Ky = 150,
      cy = 1500;
    const my = FF => `${Math.round(100*FF)}%`;

    function hy(FF) {
      let {
        info: LF,
        tuple: yF,
        props: VF
      } = FF;
      const {
        t: UF
      } = (0, EF.H)();
      return (0, wF.jsx)(JF.i, {
        name: UF("hudLayout:size"),
        min: fF.k,
        max: fF.j,
        step: fF.n,
        initValue: yF[2],
        disabled: VF.locked.has(LF.id),
        selectableMax: VF.scaleCaps[LF.id],
        cappedNote: UF("hudLayout:sizeCapped"),
        format: my,
        onChange: FF => {
          VF.onScalePreview(LF.id, FF)
        },
        onChangeComplete: FF => {
          VF.onScale(LF.id, FF)
        }
      })
    }

    function zy(FF) {
      const {
        t: LF
      } = (0, EF.H)(), {
        present: yF,
        elements: UF,
        selected: ZF,
        onSelect: pF,
        onHidden: HF,
        onReset: NF,
        note: rF,
        actionButtons: AF,
        keyNames: CF,
        locked: JF,
        lockable: GF,
        onLocked: eF
      } = FF, {
        rowIconsOpen: bF,
        onRowIconsOpen: vF,
        newHud: QF = !1
      } = FF, MF = (0, VF.useRef)(null), aF = null !== ZF && (bF || !(0, fF.$)(ZF, QF));
      return (0, VF.useEffect)((() => {
        var FF;
        const LF = ZF ? null === (FF = MF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-hud-row="${ZF}"]`) : null;
        if (!LF) return;
        const yF = LF.closest(Wy),
          EF = performance.now();
        let VF = null;
        const UF = () => {
            clearInterval(uF), null === yF || void 0 === yF || yF.removeEventListener("scroll", pF)
          },
          pF = () => {
            py() || UF()
          },
          uF = setInterval((() => {
            const FF = performance.now();
            FF - EF > cy ? UF() : py() ? VF = null : null === VF ? VF = FF : FF - VF >= Ky && (UF(), function(FF) {
              const LF = FF.closest(Wy);
              if (!LF) return;
              const {
                top: yF,
                bottom: EF
              } = LF.getBoundingClientRect(), VF = yF + 8, UF = EF - 8, ZF = FF.getBoundingClientRect();
              ZF.top < VF ? LF.scrollBy({
                top: ZF.top - VF,
                behavior: "smooth"
              }) : ZF.bottom > UF && LF.scrollBy({
                top: Math.min(ZF.bottom - UF, ZF.top - VF),
                behavior: "smooth"
              })
            }(LF))
          }), 50);
        return null === yF || void 0 === yF || yF.addEventListener("scroll", pF, {
          passive: !0
        }), UF
      }), [ZF, aF]), (0, wF.jsx)("div", {
        ref: MF,
        className: "SettingBoxGroup HudElementList",
        children: (0, cF.q)(QF).filter((FF => yF.has(FF.id) && (bF || !(0, fF.$)(FF.id, QF)))).map((yF => {
          const EF = (0, fF.O)(UF, yF.id),
            VF = (0, fF.z)(UF, yF.id),
            MF = yF.id === ZF,
            aF = rF(yF.id, MF);
          return (0, wF.jsxs)("div", {
            "data-hud-row": yF.id,
            className: uF()("SettingBox HudElementRow", {
              Open: MF,
              Hidden: VF,
              Child: void 0 !== yF.parent,
              Grandchild: (0, cF.n)(yF.id, QF).length > 1
            }),
            children: [(0, wF.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, wF.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": MF,
                onClick: () => {
                  pF(yF.id)
                },
                children: (0, wF.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, cF.w)(yF.id, AF, LF, CF), 1 !== EF[2] && !MF && (0, wF.jsxs)(wF.Fragment, {
                    children: [" ", (0, wF.jsx)("span", {
                      className: "HudElementRowSize",
                      children: my(EF[2])
                    })]
                  }), " ", (0, wF.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, wF.jsx)(BF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: yF.id,
                actionButtons: AF,
                keyNames: CF,
                locked: JF.has(yF.id),
                lockable: GF(yF.id),
                onLocked: eF
              }), (0, fF.bb)(yF.id) && (0, wF.jsx)(oF, {
                className: "HudElementRowIcon",
                open: bF,
                name: (0, cF.w)(yF.id, AF, LF, CF),
                onToggle: vF
              }), !(0, fF.bb)(yF.id) && (0, wF.jsx)(hF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: yF.id,
                elements: UF,
                actionButtons: AF,
                keyNames: CF,
                onHidden: HF
              }), (0, wF.jsx)(zF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: JF.has(yF.id),
                sizeOnly: (0, UL.m)(yF.id, QF),
                id: yF.id,
                elements: UF,
                actionButtons: AF,
                keyNames: CF,
                onReset: NF
              })]
            }), MF && (0, wF.jsx)(hy, {
              info: yF,
              tuple: EF,
              props: FF
            }), aF && (0, wF.jsx)("div", {
              className: "HudElementNote",
              children: aF
            })]
          }, yF.id)
        }))
      })
    }
    var By = yF(6860);
    const oy = 2,
      sy = FF => {
        const LF = ZL.o * ("sides" === FF ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(LF / oy) * oy)
      };

    function Sy(FF, LF, yF) {
      const [EF, VF, UF, ZF] = FF;
      return "sides" === LF ? [EF, yF, UF, yF] : [yF, VF, yF, ZF]
    }
    const ly = [null, null, null, null],
      Oy = FF => `${FF}px`;

    function jy(FF) {
      let {
        safe: LF,
        onPreview: yF,
        onCommit: UF
      } = FF;
      const {
        t: ZF
      } = (0, EF.H)(), pF = (0, ZL.v)(null !== LF && void 0 !== LF ? LF : ly, window.innerWidth, window.innerHeight, lL(document).map(Math.round)), uF = (0, VF.useRef)(null !== LF && void 0 !== LF ? LF : ly);
      uF.current = null !== LF && void 0 !== LF ? LF : ly;
      const HF = FF => {
        const LF = Math.min(sy(FF), "sides" === FF ? Math.max(pF[1], pF[3]) : Math.max(pF[0], pF[2]));
        return (0, wF.jsx)(JF.i, {
          name: ZF("sides" === FF ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: sy(FF),
          step: oy,
          initValue: LF,
          format: Oy,
          onChange: LF => {
            yF(Sy(uF.current, FF, LF))
          },
          onChangeComplete: EF => {
            if (EF === LF) return void yF(uF.current);
            const VF = Sy(uF.current, FF, EF);
            uF.current = VF, UF(VF), (0, qF.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: FF
            })
          }
        })
      };
      return (0, wF.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, wF.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, wF.jsx)("div", {
            children: ZF("hudLayout:safeZone")
          }), (0, wF.jsx)(NF.R, {
            active: null === LF,
            pressed: null === LF,
            onClick: () => {
              UF(null)
            },
            children: ZF("hudLayout:safeZoneAuto")
          })]
        }), HF("sides"), HF("ends")]
      })
    }
    const Yy = 50;
    const xy = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ty(FF) {
      let {
        onClose: LF
      } = FF;
      const {
        t: yF
      } = (0, EF.H)(), UF = (0, fF.Ab)(), {
        clientEscMenuOptions: ZF
      } = (0, rF.k)(["clientEscMenuOptions"]), pF = (0, tF.d)(), uF = ZF.experimentalNewHud, HF = UF.hudLayouts[pF], [AF, CF] = (0, VF.useState)(null), {
        rowIconsOpen: GF,
        onRowIconsOpen: eF,
        select: bF
      } = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [EF, UF] = (0, VF.useState)((() => (0, fF.jb)(yF).some((LF => void 0 !== FF.hudElements[LF] || FF.hudLocked.includes(LF))))), ZF = (0, VF.useCallback)((FF => {
          LF(FF), (0, fF.$)(FF, yF) && UF(!0)
        }), [LF, yF]);
        return {
          rowIconsOpen: EF,
          onRowIconsOpen: UF,
          select: ZF
        }
      }(HF, CF, uF), [vF, QF] = (0, VF.useState)([]), [MF, aF] = (0, VF.useState)(null), [RF, gF] = function() {
        const [FF, LF] = (0, VF.useState)({}), yF = (0, VF.useCallback)((FF => {
          LF((LF => [...new Set([...Object.keys(LF), ...Object.keys(FF)])].every((yF => LF[yF] === FF[yF])) ? LF : FF))
        }), []);
        return [FF, yF]
      }(), XF = (0, VF.useCallback)(((FF, LF, yF) => {
        QF(LF), gF(yF);
        const EF = Object.keys(FF);
        aF((FF => (null === FF || void 0 === FF ? void 0 : FF.size) === EF.length && EF.every((LF => FF.has(LF))) ? FF : new Set(EF)))
      }), [gF]), {
        gameState: kF
      } = (0, rF.k)(["gameState"]), [PF] = (0, VF.useState)((() => "inGame" === kF ? (0, NL.w)(document) : NL.d)), nF = (0, VF.useRef)(null), IF = (0, By.n)(ZF.joystickMode), WF = ZF.touchActionButtons, KF = (0, VF.useMemo)((() => (0, NL.v)(PF, WF)), [PF, WF]), mF = (0, VF.useMemo)((() => new Set((0, NL.r)(PF, WF).map((FF => NL.e[FF])))), [PF, WF]);
      (0, VF.useEffect)((() => {
        (0, qF.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const hF = function(FF, LF) {
          const yF = (0, VF.useRef)([]),
            EF = (0, VF.useRef)(FF),
            [UF, ZF] = (0, VF.useState)(0),
            pF = (0, VF.useCallback)((FF => {
              FF !== EF.current && (yF.current.push(EF.current), yF.current.length > Yy && yF.current.shift(), EF.current = FF, ZF(yF.current.length))
            }), []);
          (0, VF.useEffect)((() => {
            pF((0, fF.s)())
          }), [FF, pF]), (0, VF.useEffect)((() => {
            yF.current = [], ZF(0)
          }), [LF]);
          const uF = (0, VF.useCallback)((FF => {
            pF((0, fF.s)()), FF() && (EF.current = (0, fF.s)())
          }), [pF]);
          return {
            steps: UF,
            onUndo: (0, VF.useCallback)((() => {
              pF((0, fF.s)());
              const FF = yF.current.pop();
              ZF(yF.current.length), FF && uF((() => (0, fF.wb)(FF)))
            }), [pF, uF]),
            amend: uF
          }
        }(UF, pF),
        zF = (0, VF.useRef)(null),
        [BF, oF] = (0, VF.useState)(!1),
        sF = (0, VF.useCallback)((() => {
          oF(!1)
        }), []),
        lF = (0, VF.useMemo)((() => new Set(HF.hudLocked.filter((FF => !(0, UL.m)(FF, uF))))), [HF.hudLocked, uF]),
        OF = FF => {
          var LF, yF;
          const EF = (0, fF.s)(),
            VF = FF(EF);
          return (0, fF.wb)(null !== (LF = null === (yF = nF.current) || void 0 === yF ? void 0 : yF.keepLocks(EF, VF)) && void 0 !== LF ? LF : VF)
        },
        jF = (FF, LF) => OF((yF => (0, fF.Db)(yF, pF, FF, LF))),
        YF = FF => ("joystick" !== FF || IF) && !(0, UL.v)(FF, HF.hudElements[FF], uF),
        xF = FF => ("joystick" !== FF || IF) && !lF.has(FF) && !(0, UL.m)(FF, uF),
        TF = new Set((0, cF.q)(uF).map((FF => FF.id)).filter((FF => {
          const LF = fF.D[FF].hiddenByDefault && !(0, NL.p)(PF, FF);
          return null === MF || MF.has(FF) || (0, fF.z)(HF.hudElements, FF) && !LF
        }))),
        iF = {
          present: TF,
          actionButtons: WF,
          keyNames: KF,
          scaleCaps: RF,
          elements: HF.hudElements,
          selected: AF,
          onSelect: bF,
          rowIconsOpen: GF,
          onRowIconsOpen: eF,
          newHud: uF,
          onScalePreview: (FF, LF) => {
            var yF;
            null === (yF = nF.current) || void 0 === yF || yF.setScale(FF, LF)
          },
          onScale: (FF, LF) => {
            jF(FF, {
              scale: LF
            }), (0, qF.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${FF}`
            })
          },
          onHidden: (FF, LF) => {
            jF(FF, {
              hidden: LF
            }), (0, qF.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${LF?"hide":"show"}:${FF}`
            })
          },
          onReset: FF => {
            jF(FF, (0, UL.m)(FF, uF) ? {
              scale: 1
            } : fF.e)
          },
          locked: lF,
          lockable: YF,
          onLocked: (FF, LF) => {
            OF((yF => (0, fF.Gb)(yF, pF, FF, LF)))
          },
          note: (FF, LF) => {
            const EF = LF && vF.length > 0 ? (0, wF.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, wF.jsx)(DF.b, {
                name: "triangle-exclamation"
              }), yF("hudLayout:overlapsNote", {
                names: (0, cF.t)(vF, WF, yF, KF)
              })]
            }) : null;
            if (LF && function(FF, LF) {
                return "joystick" === FF && !LF
              }(FF, IF)) return (0, wF.jsxs)(wF.Fragment, {
              children: [EF, (0, wF.jsx)("span", {
                children: yF("hudLayout:floatingJoystickNote")
              }), (0, wF.jsx)(SF, {})]
            });
            if (EF) return EF;
            const VF = LF && lF.has(FF) ? yF("hudLayout:lockedNote") : null,
              UF = LF && mF.has(FF) ? yF("hudLayout:contextSlotNote") : null;
            if (VF || UF) return (0, wF.jsxs)(wF.Fragment, {
              children: [VF && (0, wF.jsx)("span", {
                children: VF
              }), UF && (0, wF.jsx)("span", {
                children: UF
              })]
            });
            if (LF && (0, UL.v)(FF, HF.hudElements[FF], uF) && xF(FF)) return yF("hudLayout:rowIconNote");
            const ZF = (0, UL.m)(FF, uF) ? "hudLayout:menuKeyNote" : xy[FF];
            return LF && ZF ? yF(ZF) : (0, cF.z)(FF) && (0, fF.z)(HF.hudElements, FF) ? yF("hudLayout:inventoryHiddenNote", {
              name: (0, cF.w)(FF, WF, yF, KF)
            }) : null
          }
        };
      return (0, wF.jsxs)(ky, {
        layout: UF,
        orientation: pF,
        selected: AF,
        onSelect: bF,
        onMove: function(FF, LF, yF) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? hF.amend((() => jF(FF, {
            dx: LF,
            dy: yF
          }))) : (jF(FF, {
            dx: LF,
            dy: yF
          }), (0, qF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${FF}`
          }))
        },
        canMove: xF,
        actionButtons: WF,
        joystickFixed: IF,
        presence: PF,
        keyNames: KF,
        apiRef: nF,
        onMeasured: XF,
        lockable: YF,
        newHud: uF,
        onClose: LF,
        onUndo: () => {
          var FF;
          null === (FF = zF.current) || void 0 === FF || FF.call(zF), hF.onUndo()
        },
        undoSteps: hF.steps,
        closePopup: BF ? sF : null,
        children: [(0, wF.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, wF.jsx)("div", {
            className: "HudLayoutHint",
            children: yF("hudLayout:editorHint")
          }), (0, wF.jsx)("div", {
            className: "HudLayoutOrientation",
            children: yF("landscape" === pF ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, wF.jsx)(zy, {
            ...iF
          }), (0, wF.jsx)("div", {
            className: "HudLayoutHeading",
            children: yF("hudLayout:lookHeading")
          }), (0, wF.jsx)(Dy, {
            colour: UF.hudKeyColour,
            flushRef: zF,
            previewApi: nF
          }), (0, wF.jsx)(JF.i, {
            name: yF("hudLayout:opacity"),
            min: fF.f,
            max: 1,
            step: .05,
            initValue: UF.hudKeyOpacity,
            format: FF => `${Math.round(100*FF)}%`,
            circleInfoText: yF("hudLayout:opacityInfo"),
            onChange: FF => {
              var LF;
              null === (LF = nF.current) || void 0 === LF || LF.setKeyStyle({
                hudKeyOpacity: FF
              })
            },
            onChangeComplete: FF => {
              (0, fF.ub)(FF), (0, qF.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, wF.jsx)(JF.f, {
            label: yF("hudLayout:shape"),
            options: fF.T.map((FF => ({
              value: FF,
              label: yF(`hudLayout:shape_${FF}`)
            }))),
            value: UF.hudShape,
            onChange: FF => {
              OF((LF => ({
                ...LF,
                hudShape: FF
              }))), (0, qF.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: FF
              })
            }
          }), (0, wF.jsx)("div", {
            className: "HudLayoutHeading",
            children: yF("hudLayout:layoutHeading")
          }), (0, wF.jsx)(jy, {
            safe: HF.hudSafe,
            onCommit: FF => {
              OF((LF => (0, fF.Ib)(LF, pF, FF)))
            },
            onPreview: FF => {
              var LF;
              null === (LF = nF.current) || void 0 === LF || LF.setSafe(FF)
            }
          }), (0, wF.jsx)(JF.e, {
            label: yF("hudLayout:snapCentre"),
            checked: UF.hudSnapCentre,
            onClick: FF => {
              (0, fF.vb)(FF)
            },
            circleInfoText: yF("hudLayout:snapCentreInfo")
          }), (0, wF.jsx)(NF.I, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              oF(!0)
            },
            children: yF("hudLayout:resetAll")
          })]
        }), BF && (0, wF.jsx)(iy, {
          close: sF
        })]
      })
    }

    function iy(FF) {
      let {
        close: LF
      } = FF;
      return (0, nF.createPortal)((0, wF.jsx)(WF.e, {
        close: LF,
        disableExitButton: !0,
        body: (0, wF.jsx)(WF.l, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              LF(), (0, fF.hb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: LF
          }
        })
      }), document.body)
    }

    function dy() {
      const {
        t: FF
      } = (0, EF.H)(), [LF, yF] = (0, VF.useState)(!1), UF = (0, VF.useCallback)((() => {
        yF(!1)
      }), []);
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(IF.b, {
          icon: "arrows-up-down-left-right",
          title: FF("hudLayout:title"),
          sub: FF("hudLayout:entrySub"),
          onClick: () => {
            yF(!0)
          }
        }), LF && (0, wF.jsx)(Ty, {
          onClose: UF
        })]
      })
    }

    function FE() {
      return (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsx)(dy, {}), (0, wF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, wF.jsx)(XF, {}), (0, wF.jsx)(RF, {}), (0, wF.jsx)(QF.c, {}), (0, wF.jsx)(PF, {})]
        })]
      })
    }
    var LE = yF(12832),
      yE = yF(12823),
      EE = yF(2289);

    function VE() {
      const {
        t: FF
      } = (0, EF.H)(), LF = (0, LE.n)(), yF = yE.g.filter((FF => void 0 !== LF[FF])).length;
      return (0, wF.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, wF.jsxs)(uE, {
          title: FF("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [yE.g.map(((FF, yF) => (0, wF.jsx)(UE, {
            phraseKey: FF,
            number: yF + 1,
            custom: LF[FF]
          }, FF))), yF > 1 && (0, wF.jsx)(NF.I, {
            className: "QuickChatPhrasesResetAll",
            onClick: LE.f,
            children: FF("quickChat:resetAll")
          })]
        })
      })
    }

    function UE(FF) {
      let {
        phraseKey: LF,
        number: yF,
        custom: UF
      } = FF;
      const {
        t: ZF
      } = (0, EF.H)(), pF = ZF(LF), uF = null !== UF && void 0 !== UF ? UF : pF, rF = (0, VF.useRef)(null);
      return (0, VF.useEffect)((() => {
        const FF = rF.current;
        return () => {
          var yF;
          FF && (null !== (yF = (0, LE.b)()[LF]) && void 0 !== yF ? yF : pF) === uF && (0, LE.k)(LF, FF.value, pF)
        }
      }), [LF, pF, uF]), (0, wF.jsxs)(HF.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, wF.jsx)(EE.e, {
          domRef: rF,
          className: "QuickChatPhraseInput",
          defaultValue: uF,
          maxLength: uL.Fc,
          ariaLabel: ZF("quickChat:phraseNumber", {
            number: yF
          }),
          onEnter: () => {
            var FF;
            null === (FF = rF.current) || void 0 === FF || FF.blur()
          },
          onBlur: () => {
            var FF;
            const yF = rF.current;
            yF && ((0, LE.k)(LF, yF.value, pF), yF.value = null !== (FF = (0, LE.b)()[LF]) && void 0 !== FF ? FF : pF)
          }
        }, uF), (0, wF.jsx)(NF.R, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === UF,
          ariaLabel: ZF("quickChat:resetPhrase", {
            number: yF
          }),
          onClick: () => {
            (0, LE.g)(LF)
          },
          children: (0, wF.jsx)(DF.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var ZE = yF(6759);

    function pE() {
      const {
        t: FF
      } = (0, EF.H)(), {
        isTouchScreen: LF,
        clientEscMenuOptions: yF,
        gameState: ZF
      } = (0, rF.k)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), pF = (0, GF.j)("ezBridging"), uF = (0, GF.j)("ezTowering"), HF = "inGame" !== ZF || !0 === pF, eF = "inGame" !== ZF || !0 === uF, [, bF] = (0, VF.useReducer)((FF => FF + 1), 0), QF = (0, vF.c)(), [MF, aF] = (0, VF.useState)(ZE.h);
      return (0, wF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [QF && (0, wF.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, wF.jsx)("div", {
            children: FF("controller:settingsControlsNote")
          }), (0, wF.jsx)(NF.R, {
            onClick: () => {
              rF.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: FF("controller:settingsOpenController")
          })]
        }), (0, AF.isTouchscreen)() && !(0, AF.isMobile)() && (0, wF.jsx)(JF.e, {
          label: FF("settingsMenu:useTouchControls"),
          checked: MF,
          onClick: FF => {
            (0, ZE.e)(FF), aF(FF)
          }
        }), LF && (0, wF.jsx)(FE, {}), "mouseOnly" !== (0, CF.c)() && (0, wF.jsx)(JF.i, {
          name: FF("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: yF.touchscreenSensitivity,
          onChange: FF => {
            rF.b.setClientEscMenuOptions({
              touchscreenSensitivity: FF
            })
          }
        }), !(0, AF.isMobile)() && (0, wF.jsx)(JF.i, {
          name: FF("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: yF.mouseSensitivity,
          onChange: FF => {
            rF.b.setClientEscMenuOptions({
              mouseSensitivity: FF
            })
          }
        }), (0, wF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [HF && (0, wF.jsx)(JF.e, {
            label: FF("settingsMenu:ezBridging"),
            checked: yF.ezBridging,
            onClick: FF => {
              rF.b.setClientEscMenuOptions({
                ezBridging: FF
              })
            },
            circleInfoText: FF("settingsMenu:ezBridgingInfo")
          }), eF && (0, wF.jsx)(JF.e, {
            label: FF("settingsMenu:ezTowering"),
            checked: yF.ezTowering,
            onClick: FF => {
              rF.b.setClientEscMenuOptions({
                ezTowering: FF
              })
            },
            circleInfoText: FF("settingsMenu:ezToweringInfo")
          }), (0, wF.jsx)(JF.e, {
            label: FF("settingsMenu:disableBunnyHopping"),
            checked: yF.disableBunnyHopping,
            onClick: FF => {
              rF.b.setClientEscMenuOptions({
                disableBunnyHopping: FF
              })
            }
          }), (0, wF.jsx)(JF.e, {
            label: FF("settingsMenu:crouchToggle"),
            checked: yF.crouchIsToggle,
            onClick: FF => {
              rF.b.setClientEscMenuOptions({
                crouchIsToggle: FF
              })
            },
            circleInfoText: FF("settingsMenu:crouchToggleInfo")
          }), (0, wF.jsx)(JF.e, {
            label: FF("settingsMenu:hideUiToggle"),
            checked: yF.hideUiIsToggle,
            onClick: FF => {
              rF.b.setClientEscMenuOptions({
                hideUiIsToggle: FF
              })
            },
            circleInfoText: FF("settingsMenu:hideUiToggleInfo")
          })]
        }), (LF || QF) && (0, wF.jsx)(VE, {}), !(0, AF.isMobile)() && (0, wF.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, wF.jsx)("div", {
            className: "SliderText",
            children: FF("settingsMenu:keyBindings")
          }), UF.e.map((LF => (0, wF.jsx)(uE, {
            title: FF(LF.name.translationKey, LF.name.params),
            defaultOpen: UF.h.has(LF.id),
            children: LF.actions.map((FF => (0, wF.jsx)(HE, {
              noaAction: FF,
              forceUpdate: bF,
              clashesWith: LF.clashesWith,
              showPadGlyph: QF
            }, FF)))
          }, LF.name.translationKey))), (0, wF.jsx)(NF.I, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, UF.E)(), bF()
            },
            children: FF("controls:resetBindings")
          })]
        })]
      })
    }

    function uE(FF) {
      let {
        title: LF,
        defaultOpen: yF,
        children: EF
      } = FF;
      const [UF, ZF] = (0, VF.useState)(yF);
      return (0, wF.jsxs)("div", {
        className: uF()("ControlsSection", {
          Collapsed: !UF
        }),
        children: [(0, wF.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            ZF(!UF)
          },
          children: [(0, wF.jsx)("div", {
            className: "ControlsSectionTitle",
            children: LF
          }), (0, wF.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), UF && (0, wF.jsx)("div", {
          className: "ControlsSectionRows",
          children: EF
        })]
      })
    }

    function HE(FF) {
      let {
        noaAction: LF,
        forceUpdate: yF,
        clashesWith: pF,
        showPadGlyph: rF
      } = FF;
      const {
        t: AF
      } = (0, EF.H)(), CF = (0, bF.e)(LF), [JF, GF] = (0, VF.useState)(!1), [vF, QF] = (0, VF.useState)("controls:clickToEnterNewBinding"), [MF, aF] = (0, VF.useState)(null), [RF, qF] = (0, VF.useState)(null), gF = (0, VF.useRef)(null);
      (0, VF.useEffect)((() => {
        JF && gF.current && gF.current.focus()
      }), [JF]);
      const fF = UF.x[LF].filter((FF => ZF.g[FF]));
      let tF = null;
      const XF = [],
        kF = pF.flatMap((FF => {
          var LF, yF;
          return null !== (LF = null === (yF = UF.e.find((LF => LF.id === FF))) || void 0 === yF ? void 0 : yF.actions) && void 0 !== LF ? LF : []
        }));
      for (const EF of kF) {
        if (EF === LF) continue;
        const FF = UF.x[EF];
        for (const LF of FF) fF.includes(LF) && XF.push(AF(UF.z[EF].translationKey, UF.z[EF].params))
      }
      XF.length > 0 && (tF = AF("controls:sharedBindingsWarning") + " ", tF += XF.join(", "));
      const PF = () => {
          GF(!1), aF(null), QF("controls:clickToEnterNewBinding"), qF(null)
        },
        nF = () => "BindingInput_" + LF;
      return (0, wF.jsxs)(HF.d, {
        level: 3,
        surface: "panel",
        className: uF()("ControlRow", {
          WarningBorder: null !== tF
        }),
        children: [(0, wF.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, wF.jsxs)("div", {
            className: "ControlName",
            children: [AF(UF.z[LF].translationKey, UF.z[LF].params), rF && CF && (0, wF.jsx)(eF.b, {
              glyph: CF,
              className: "ControlPadGlyph"
            })]
          }), (0, wF.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, wF.jsxs)("div", {
              className: "ControlBindingsList",
              children: [fF.map((FF => (0, wF.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, wF.jsx)("div", {
                  children: (0, UF.n)(FF)
                }), (0, wF.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const EF = (0, UF.A)(LF, FF);
                    EF.isError() ? qF(EF.asError().message) : qF(null), yF()
                  },
                  children: "\xd7"
                })]
              }, FF))), !JF && (0, wF.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  GF(!0), qF(null)
                },
                children: (0, wF.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), JF && (0, wF.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, wF.jsxs)("div", {
                className: "InputContainer",
                children: [(0, wF.jsx)("div", {
                  className: "InputOverlay",
                  children: MF ? (0, UF.n)(MF) : (0, wF.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: AF(vF)
                  })
                }), (0, wF.jsx)("input", {
                  ref: gF,
                  id: nF(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: FF => {
                    if ("Escape" === FF.code) return PF(), FF.preventDefault(), void FF.stopPropagation();
                    const LF = FF.code;
                    ZF.b.includes(LF) ? (qF(null), aF(LF)) : (qF("controls:keyIsReserved"), aF(null)), FF.preventDefault(), FF.stopPropagation()
                  },
                  onMouseDown: FF => {
                    const LF = "Mouse" + (FF.button + 1);
                    document.activeElement && document.activeElement.id === nF() ? ZF.b.includes(LF) ? (qF(null), aF(LF)) : (qF("controls:keyIsReserved"), aF(null)) : QF("controls:enterNewBinding"), FF.stopPropagation()
                  },
                  onBlur: () => {
                    QF("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, wF.jsx)(NF.d, {
                onPointerDown: FF => {
                  FF.preventDefault()
                },
                onClick: () => {
                  (0, UF.c)(LF, MF), yF(), PF()
                },
                className: "ControlBindingAddButton",
                disabled: null === MF,
                children: AF("general:add")
              }), (0, wF.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  PF()
                },
                children: "\xd7"
              })]
            }), RF && (0, wF.jsx)("div", {
              className: "ControlBindingError",
              children: AF(RF)
            })]
          })]
        }), tF && (0, wF.jsx)("div", {
          className: "ControlRowWarning",
          children: tF
        })]
      })
    }
  },
  12989: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(70),
      VF = yF(1824),
      UF = yF(1343);
    const ZF = (0, EF.forwardRef)((function(FF, LF) {
      let {
        icon: yF,
        title: EF,
        sub: ZF,
        expanded: pF,
        onClick: uF
      } = FF;
      return (0, UF.jsxs)("button", {
        ref: LF,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": pF,
        onClick: uF,
        children: [(0, UF.jsx)(VF.b, {
          name: yF,
          className: "FeaturedSettingsEntryIcon"
        }), (0, UF.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, UF.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: EF
          }), (0, UF.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: ZF
          })]
        }), (0, UF.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13056: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1343);

    function ZF(FF) {
      let {
        label: LF,
        value: yF,
        swatches: EF,
        customLabel: ZF,
        onChange: pF
      } = FF;
      const uF = !EF.some((FF => FF.colour === yF));
      return (0, UF.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, UF.jsx)("div", {
          className: "SliderText",
          children: LF
        }), (0, UF.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": LF,
          children: [EF.map((FF => (0, UF.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": FF.colour === yF,
            "aria-label": FF.label,
            "data-pad-focusable": !0,
            className: VF()("SettingsSwatch", {
              Selected: FF.colour === yF
            }),
            style: {
              background: FF.colour
            },
            onClick: () => {
              pF(FF.colour)
            }
          }, FF.colour))), (0, UF.jsx)("label", {
            className: VF()("SettingsSwatch SettingsSwatchCustom", {
              Selected: uF
            }),
            style: uF ? {
              background: yF
            } : void 0,
            title: ZF,
            "data-pad-focusable": !0,
            children: (0, UF.jsx)("input", {
              type: "color",
              "aria-label": ZF,
              value: yF,
              onChange: FF => {
                pF(FF.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10365: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF,
      f: () => RF,
      i: () => vF,
      l: () => aF
    });
    var EF = yF(70),
      VF = yF(10373),
      UF = yF(6751),
      ZF = yF(1803),
      pF = yF(5022),
      uF = yF(1302),
      HF = yF.n(uF),
      NF = yF(15),
      rF = yF(2172),
      AF = yF(1789),
      CF = yF(2378),
      JF = yF(10357),
      GF = yF(10395),
      eF = yF(1343);

    function bF(FF) {
      let {
        label: LF,
        onClick: yF,
        checked: EF,
        circleInfoText: VF,
        className: pF,
        disabled: uF,
        note: NF
      } = FF;
      return (0, eF.jsxs)("div", {
        "aria-disabled": uF || void 0,
        "data-pad-focusable": !0,
        className: HF()("SettingBox CheckboxContainer", {
          [pF]: pF,
          SettingBoxDisabled: uF
        }),
        onClick: () => {
          uF || yF(!EF)
        },
        children: [(0, eF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, eF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, eF.jsx)(UF.e, {
              className: "SettingsCheckbox",
              checked: EF,
              disabled: uF,
              onChange: () => {}
            })
          }), (0, eF.jsxs)("div", {
            className: "CheckboxText",
            children: [LF, VF && (0, eF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, eF.jsx)(ZF.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: VF
              })
            })]
          })]
        }), NF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: NF
        })]
      })
    }

    function vF(FF) {
      let {
        name: LF,
        onChange: yF,
        min: VF,
        max: UF,
        step: pF,
        initValue: uF,
        circleInfoText: NF,
        format: rF,
        formatLabel: AF = rF,
        className: CF,
        padStep: JF,
        disabled: GF = !1,
        selectableMax: bF,
        cappedNote: vF,
        cappedNoteOnPush: QF = !1,
        note: MF,
        onChangeComplete: aF,
        labelAction: RF
      } = FF;
      const [qF, gF] = (0, EF.useState)(uF), fF = (0, EF.useRef)(uF), [tF, XF] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        uF !== fF.current && XF(!1), fF.current = uF, gF(uF)
      }), [uF]), (0, EF.useEffect)((() => {
        XF(!1)
      }), [bF]);
      const kF = void 0 !== bF && bF < UF,
        PF = kF ? {
          "--slider-selectable": (bF - VF) / (UF - VF)
        } : void 0,
        nF = kF && vF && (!QF || tF) ? vF : MF,
        IF = (0, eF.jsxs)("div", {
          className: "SliderText",
          children: [`${LF}: ${AF?AF(qF):qF}`, NF && (0, eF.jsx)(ZF.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: NF
          })]
        });
      return (0, eF.jsxs)("div", {
        className: HF()("SettingBox SettingsSliderDiv", {
          [CF]: CF,
          SettingBoxDisabled: GF,
          SliderCapped: kF
        }),
        style: PF,
        children: [void 0 === RF && IF, void 0 !== RF && (0, eF.jsxs)("div", {
          className: "SliderHeader",
          children: [IF, RF]
        }), (0, eF.jsx)("div", {
          className: "SliderDiv",
          children: (0, eF.jsx)(wF, {
            value: qF,
            min: VF,
            max: UF,
            step: pF,
            onChange: FF => {
              if (kF && FF > bF && XF(!0), kF && FF >= bF && qF === bF) return;
              const LF = kF ? Math.min(FF, bF) : FF;
              kF && LF < bF && XF(!1), fF.current = LF, gF(LF), yF(LF)
            },
            onChangeComplete: aF && (() => {
              aF(fF.current)
            }),
            format: rF,
            padStep: JF,
            disabled: GF
          })
        }), nF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: nF
        })]
      })
    }
    const QF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function MF(FF) {
      var LF;
      return (null !== (LF = String(FF).split(".")[1]) && void 0 !== LF ? LF : "").length
    }

    function wF(FF) {
      let {
        value: LF,
        min: yF,
        max: UF,
        step: ZF,
        onChange: pF,
        orientation: uF,
        reverse: HF,
        setIsChanging: NF,
        tooltip: rF,
        labels: AF,
        handleLabel: CF,
        format: bF,
        onChangeStart: vF,
        onChangeComplete: wF,
        padStep: aF,
        disabled: RF = !1
      } = FF;
      const qF = (0, EF.useRef)(null),
        gF = (0, EF.useRef)(null);
      (0, EF.useLayoutEffect)((() => {
        var FF, LF, yF;
        const EF = null !== (FF = null === (LF = qF.current) || void 0 === LF ? void 0 : LF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === EF || void 0 === EF || EF.setAttribute("data-pad-slider", ""), null === EF || void 0 === EF || EF.setAttribute("data-pad-focusable", ""), null === EF || void 0 === EF || null === (yF = EF.querySelector(".rangeslider__handle")) || void 0 === yF || yF.setAttribute("data-pad-slider-handle", ""), gF.current = EF
      }), []), (0, EF.useLayoutEffect)((() => {
        var FF, LF;
        RF ? null === (FF = gF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (LF = gF.current) || void 0 === LF || LF.removeAttribute("aria-disabled")
      }), [RF]);
      const fF = Math.max(MF(ZF), MF(yF)),
        tF = FF => {
          if (FF >= UF) return UF;
          if (FF <= yF) return yF;
          const LF = Number((Math.round((FF - yF) / ZF) * ZF + yF).toFixed(fF));
          return Math.min(UF, Math.max(yF, LF))
        },
        XF = (0, EF.useRef)(wF);
      XF.current = wF, (0, EF.useEffect)((() => {
        const FF = qF.current;
        if (!FF) return;
        const LF = FF => {
          var LF;
          QF.has(FF.key) && (null === (LF = XF.current) || void 0 === LF || LF.call(XF))
        };
        return FF.addEventListener("keyup", LF), () => {
          FF.removeEventListener("keyup", LF)
        }
      }), []);
      const kF = (0, EF.useRef)(null),
        PF = (0, EF.useRef)((() => {}));
      PF.current = () => {
        null === NF || void 0 === NF || NF(!1), null === wF || void 0 === wF || wF()
      }, (0, EF.useLayoutEffect)((() => {
        const FF = kF.current,
          LF = qF.current;
        let yF = !1;
        const EF = () => {
            FF.state.active && FF.handleEnd()
          },
          VF = FF => {
            yF = Array.from(FF.touches).some((FF => FF.target instanceof Node && LF.contains(FF.target))), "touchcancel" !== FF.type || yF || EF()
          },
          UF = () => {
            yF || document.hasFocus() || EF()
          },
          ZF = FF => {
            yF || FF.buttons !== 1 << [0, 2, 1][FF.button] || EF()
          };
        return LF.addEventListener("touchstart", VF, !0), LF.addEventListener("touchend", VF, !0), LF.addEventListener("touchcancel", VF, !0), window.addEventListener("blur", UF), document.addEventListener("mousedown", ZF, !0), () => {
          LF.removeEventListener("touchstart", VF, !0), LF.removeEventListener("touchend", VF, !0), LF.removeEventListener("touchcancel", VF, !0), window.removeEventListener("blur", UF), document.removeEventListener("mousedown", ZF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && PF.current()
        }
      }), []);
      const nF = (0, EF.useRef)(!1);
      return (0, JF.e)(gF, {
        adjust: FF => {
          if (RF) return;
          const EF = null !== aF && void 0 !== aF ? aF : Math.max(ZF, Math.round((UF - yF) / 20 / ZF) * ZF),
            VF = tF(LF + FF * EF * (HF ? -1 : 1));
          VF !== LF && (null === vF || void 0 === vF || vF(), pF(VF), null === wF || void 0 === wF || wF())
        },
        setFraction: FF => {
          if (RF) return;
          const EF = tF(yF + (HF ? 1 - FF : FF) * (UF - yF));
          EF !== LF && (nF.current || (nF.current = !0, null === vF || void 0 === vF || vF()), pF(EF))
        },
        endDrag: () => {
          nF.current && (nF.current = !1, null === wF || void 0 === wF || wF())
        }
      }), (0, eF.jsx)("div", {
        ref: qF,
        style: {
          display: "contents"
        },
        ...GF.e,
        children: (0, eF.jsx)(VF.e, {
          ref: kF,
          value: LF,
          min: yF,
          max: UF,
          step: ZF,
          onChange: (FF, LF) => {
            if ("keydown" !== LF.type) {
              if ("mousemove" === LF.type && 0 === LF.buttons) return void kF.current.handleEnd();
              if (kF.current.state.limit <= 0) return
            }
            pF(tF(FF))
          },
          orientation: uF,
          reverse: HF,
          tooltip: rF,
          labels: AF,
          handleLabel: CF,
          format: bF,
          onChangeStart: () => {
            null === vF || void 0 === vF || vF(), null === NF || void 0 === NF || NF(!0)
          },
          onChangeComplete: () => {
            PF.current()
          }
        })
      })
    }
    async function aF() {
      const FF = AF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== NF.b.get("gameState") || (0, rF.p)() ? "confirm" : "cancel"
      });
      !0 === await FF.getResult() && (0, CF.reloadBloxd)()
    }

    function RF(FF) {
      let {
        label: LF,
        options: yF,
        value: EF,
        onChange: VF,
        circleInfoText: UF,
        note: uF
      } = FF;
      return (0, eF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, eF.jsxs)("div", {
          className: "SliderText",
          children: [LF, UF && (0, eF.jsx)(ZF.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: UF
          })]
        }), (0, eF.jsx)(pF.b, {
          ariaLabel: LF,
          options: yF,
          value: EF,
          onChange: VF
        }), uF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: uF
        })]
      })
    }
  },
  13025: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => AF,
      C: () => GF,
      G: () => RF,
      J: () => qF,
      K: () => gF,
      L: () => eF,
      O: () => kF,
      S: () => JF,
      d: () => aF,
      g: () => wF,
      h: () => CF,
      j: () => QF,
      k: () => MF,
      o: () => NF,
      s: () => uF,
      u: () => HF,
      w: () => rF
    });
    var EF = yF(70),
      VF = yF(4973),
      UF = yF(4380),
      ZF = yF(22),
      pF = yF(6592);
    const uF = 8,
      HF = "InGameHeaderContainer",
      NF = "TopLeftStack",
      rF = `.${HF}, .${NF}`,
      AF = "TopRightElements",
      CF = "--InGameHeaderRowsHeight";

    function JF(FF, LF, yF) {
      const EF = new ResizeObserver((() => {
        const EF = `${FF.offsetHeight}px`;
        LF.style.getPropertyValue(yF) !== EF && LF.style.setProperty(yF, EF)
      }));
      return EF.observe(FF), () => {
        EF.disconnect(), LF.style.removeProperty(yF)
      }
    }
    const GF = "TopRightAlerts";

    function eF(FF) {
      const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const LF = document.querySelector(rF),
          yF = document.querySelector(`.${AF}`),
          EF = () => {
            const EF = FF.getBoundingClientRect(),
              VF = LF ? LF.getBoundingClientRect().right : 0,
              ZF = yF ? yF.getBoundingClientRect().left : window.innerWidth,
              pF = EF.left < VF + uF,
              HF = EF.right > ZF - uF;
            UF(pF || HF)
          };
        EF();
        const VF = new ResizeObserver(EF);
        return VF.observe(FF), LF && VF.observe(LF), yF && VF.observe(yF), () => {
          VF.disconnect()
        }
      }), [FF, LF]), yF
    }
    const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
      vF = [bF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = `.InGameUi .${AF}`,
      MF = `${QF} .${pF.b}`,
      wF = "cornerPushed",
      aF = 1e3;

    function RF(FF, LF, yF) {
      for (const EF of yF) LF.includes(EF) || FF.observe(EF);
      for (const EF of LF) yF.includes(EF) || FF.unobserve(EF);
      return yF
    }

    function qF(FF, LF) {
      return fF(FF).some((FF => tF(FF, LF)))
    }

    function gF(FF, LF) {
      return fF(FF).some((FF => {
        var yF;
        return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
      }))
    }

    function fF(FF) {
      return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
    }

    function tF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = new DOMMatrixReadOnly(getComputedStyle(FF).transform).m41;
      return yF.width > 0 && LF.left < yF.right - EF + uF && LF.right > yF.left - EF - uF
    }
    const XF = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pF, HF] = (0, EF.useState)(XF), NF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const EF = new ResizeObserver((() => {
          JF()
        }));
        EF.observe(FF), LF && LF !== FF && EF.observe(LF);
        let pF = [],
          rF = null;

        function AF(FF, LF, yF) {
          HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
            top: FF,
            bottom: LF,
            belowToasts: yF
          }))
        }

        function CF(FF) {
          var yF, EF;
          const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
          return Math.ceil(FF + uF / 2) - Math.round(VF)
        }

        function JF() {
          var LF;
          const UF = FF.getBoundingClientRect(),
            ZF = Math.ceil(UF.bottom),
            HF = function() {
              var FF, LF;
              const yF = vF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              rF = VF ? document.querySelector(MF) : null;
              const UF = null === (FF = rF) || void 0 === FF ? void 0 : FF.closest(QF),
                ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
              return pF = RF(EF, pF, rF && UF && ZF ? [...yF, rF, UF, ZF] : yF), yF
            }(),
            NF = function(FF) {
              if (!rF) return null;
              const LF = rF.getBoundingClientRect();
              return LF.height <= 0 ? null : qF(rF, FF) ? CF(LF.bottom) : null
            }(UF),
            JF = HF.filter((FF => {
              const LF = FF.getBoundingClientRect();
              return LF.width > 0 && LF.height > 0 && UF.left < LF.right + uF && UF.right > LF.left - uF
            }));
          if (0 === JF.length && !yF) return void AF(null, ZF, NF);
          const eF = HF.find((FF => FF.matches(bF)));
          AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
        }
        NF.current = JF;
        const eF = setInterval(JF, aF);
        JF(), window.addEventListener("resize", JF);
        const wF = (0, ZF.l)(UF.f, JF);
        return () => {
          NF.current = null, EF.disconnect(), clearInterval(eF), window.removeEventListener("resize", JF), wF()
        }
      }), [FF, LF, yF, VF]), (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.call(NF)
      }), [pF.top, pF.belowToasts]), pF
    }
  },
  12712: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => bF,
      g: () => eF,
      k: () => NF,
      m: () => vF,
      q: () => QF,
      r: () => AF
    });
    var EF = yF(2269),
      VF = yF(2384);
    const UF = FF => FF >= 56320 && FF <= 57343,
      ZF = FF => FF >= 55296 && FF <= 56319,
      pF = (FF, LF) => LF >= 2 && UF(FF.charCodeAt(LF - 1)) && ZF(FF.charCodeAt(LF - 2)) ? LF - 2 : Math.max(0, LF - 1),
      uF = (FF, LF) => {
        let yF;
        var EF, VF;
        return yF = FF.start !== FF.end ? LF < 0 ? FF.start : FF.end : LF < 0 ? pF(FF.value, FF.start) : (EF = FF.value, (VF = FF.start) + 1 < EF.length && ZF(EF.charCodeAt(VF)) && UF(EF.charCodeAt(VF + 1)) ? VF + 2 : Math.min(EF.length, VF + 1)), {
          value: FF.value,
          start: yF,
          end: yF
        }
      },
      HF = ["text", "search", "url", "email", "tel", "password", "number"],
      NF = FF => !(!(0, VF.g)(FF) || FF.isContentEditable || FF.hasAttribute("data-pad-no-osk")) && (FF instanceof HTMLTextAreaElement || FF instanceof HTMLInputElement && HF.includes(FF.type)),
      rF = FF => null !== FF.selectionStart,
      AF = FF => {
        var LF, yF;
        const {
          value: EF
        } = FF;
        return {
          value: EF,
          start: null !== (LF = FF.selectionStart) && void 0 !== LF ? LF : EF.length,
          end: null !== (yF = FF.selectionEnd) && void 0 !== yF ? yF : EF.length
        }
      },
      CF = (FF, LF, yF) => {
        if (FF.readOnly) return;
        const VF = FF instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(VF, "value").set.call(FF, LF.value), rF(FF) && FF.setSelectionRange(LF.start, LF.end), (0, EF.h)(FF, new InputEvent("input", {
          bubbles: !0,
          inputType: yF
        }))
      };
    let JF = !1;
    const GF = (FF, LF) => !!document.execCommand(FF, !1, LF) || (JF || (JF = !0, console.warn(`execCommand("${FF}") failed; the on-screen keyboard is setting the value directly`)), !1),
      eF = (FF, LF) => {
        GF("insertText", LF) || CF(FF, function(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const EF = FF.value.slice(0, FF.start),
            VF = FF.value.slice(FF.end);
          let UF = yF < 0 ? LF.length : Math.max(0, yF - EF.length - VF.length);
          UF > 0 && UF < LF.length && ZF(LF.charCodeAt(UF - 1)) && UF--;
          const pF = LF.slice(0, UF),
            uF = EF.length + pF.length;
          return {
            value: EF + pF + VF,
            start: uF,
            end: uF
          }
        }(AF(FF), LF, FF.maxLength), "insertText")
      },
      bF = FF => {
        GF("delete") || CF(FF, (FF => {
          const LF = FF.start === FF.end ? pF(FF.value, FF.start) : FF.start;
          return {
            value: FF.value.slice(0, LF) + FF.value.slice(FF.end),
            start: LF,
            end: LF
          }
        })(AF(FF)), "deleteContentBackward")
      },
      vF = (FF, LF) => {
        if (!rF(FF)) return;
        const yF = uF(AF(FF), LF);
        FF.setSelectionRange(yF.start, yF.end)
      },
      QF = FF => {
        rF(FF) && 0 === FF.selectionStart && 0 === FF.selectionEnd && FF.setSelectionRange(FF.value.length, FF.value.length)
      }
  },
  12931: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      e: () => UF,
      g: () => ZF,
      h: () => VF,
      j: () => pF
    });
    var EF = yF(2674);
    const VF = "controllerPadShopOpen",
      UF = FF => EF.q.includes(FF),
      ZF = FF => Object.values(FF).some((FF => !1 !== FF.canBuy && !FF.isRewardedAd)),
      pF = (FF, LF, yF) => {
        var EF, VF, ZF, pF;
        const uF = FF.filter((FF => !UF(FF))),
          HF = null !== LF && FF.includes(LF) ? LF : null;
        return null !== HF && !UF(HF) && yF(HF) ? HF : null !== (EF = null !== (VF = null !== (ZF = null !== (pF = uF.find(yF)) && void 0 !== pF ? pF : uF[0]) && void 0 !== ZF ? ZF : HF) && void 0 !== VF ? VF : FF[0]) && void 0 !== EF ? EF : null
      },
      uF = FF => FF.userInput || FF.isRewardedAd || "boolean" === typeof FF.isSelected ? null : JSON.stringify([FF.image, FF.cost, FF.currency, FF.amount, FF.customTitle, FF.buyButtonText, FF.description, FF.canBuy])
  },
  12958: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      c: () => NF
    });
    var EF = yF(70),
      VF = yF(1920),
      UF = yF(2633),
      ZF = yF(1867),
      pF = yF(1893),
      uF = yF(1343);
    const HF = () => {
        const FF = (0, ZF.p)();
        if ((0, EF.useEffect)((() => {
            (0, ZF.j)()
          }), []), !FF) return null;
        const {
          ControllerCategory: LF
        } = FF;
        return (0, uF.jsx)(pF.c, {
          children: (0, uF.jsx)(LF, {})
        })
      },
      NF = () => {
        var FF;
        const LF = (0, ZF.p)(),
          [, yF] = (0, EF.useReducer)((FF => FF + 1), 0);
        return (0, VF.f)(UF.b, yF), null !== (FF = null === LF || void 0 === LF ? void 0 : LF.hasActivePad()) && void 0 !== FF && FF
      }
  },
  12701: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => aF,
      E: () => RF,
      G: () => eF,
      H: () => uF,
      J: () => NF,
      b: () => bF,
      f: () => gF,
      h: () => wF,
      k: () => MF,
      o: () => JF,
      s: () => GF,
      u: () => AF,
      v: () => CF,
      w: () => qF,
      y: () => HF,
      z: () => fF
    });
    var EF = yF(22),
      VF = yF(2269),
      UF = yF(12707),
      ZF = yF(12712),
      pF = yF(3175);
    const uF = FF => (0, ZF.k)(FF),
      HF = FF => {
        const LF = FF.getBoundingClientRect();
        return {
          x: LF.left + LF.width / 2,
          y: LF.top + LF.height / 2
        }
      },
      NF = (FF, LF, yF) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: FF.x,
        clientY: FF.y,
        screenX: FF.x,
        screenY: FF.y,
        button: LF,
        buttons: yF,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      rF = (FF, LF) => {
        (0, VF.h)(FF, LF)
      },
      AF = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const EF = 0 === yF ? 1 : 2;
        rF(FF, new PointerEvent("pointerdown", NF(LF, yF, EF))), rF(FF, new MouseEvent("mousedown", NF(LF, yF, EF)))
      },
      CF = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        rF(FF, new PointerEvent("pointerup", NF(LF, yF, 0))), rF(FF, new MouseEvent("mouseup", NF(LF, yF, 0)))
      },
      JF = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        AF(FF, LF, yF), CF(FF, LF, yF), rF(FF, 0 === yF ? new MouseEvent("click", NF(LF, 0, 0)) : new MouseEvent("contextmenu", NF(LF, 2, 0)))
      },
      GF = function(FF, LF, yF) {
        let {
          leaveBelow: EF = null,
          enterBelow: VF = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (FF !== LF) {
          if (null !== FF && void 0 !== FF && FF.isConnected) {
            const VF = {
              ...NF(yF, 0, 0),
              relatedTarget: LF
            };
            rF(FF, new PointerEvent("pointerout", VF)), rF(FF, new MouseEvent("mouseout", VF));
            const UF = FF => !!LF && FF.contains(LF) || !!EF && FF.contains(EF);
            for (let LF = FF; LF && !UF(LF); LF = LF.parentElement) rF(LF, new PointerEvent("pointerleave", {
              ...VF,
              bubbles: !1
            })), rF(LF, new MouseEvent("mouseleave", {
              ...VF,
              bubbles: !1
            }))
          }
          if (LF) {
            const EF = {
              ...NF(yF, 0, 0),
              relatedTarget: FF
            };
            rF(LF, new PointerEvent("pointerover", EF)), rF(LF, new MouseEvent("mouseover", EF));
            const UF = [],
              ZF = LF => !(null === FF || void 0 === FF || !FF.isConnected) && LF.contains(FF) || !!VF && LF.contains(VF);
            for (let FF = LF; FF && !ZF(FF); FF = FF.parentElement) UF.push(FF);
            for (const FF of UF.reverse()) rF(FF, new PointerEvent("pointerenter", {
              ...EF,
              bubbles: !1
            })), rF(FF, new MouseEvent("mouseenter", {
              ...EF,
              bubbles: !1
            }));
            rF(LF, new PointerEvent("pointermove", NF(yF, 0, 0))), rF(LF, new MouseEvent("mousemove", NF(yF, 0, 0)))
          }
        } else LF && (rF(LF, new PointerEvent("pointermove", NF(yF, 0, 0))), rF(LF, new MouseEvent("mousemove", NF(yF, 0, 0))))
      },
      eF = FF => {
        EF.j.Hr(UF.f, FF)
      },
      bF = FF => {
        if (uF(FF)) return void eF(FF);
        const LF = FF.hasAttribute("data-pad-focusable") ? FF.querySelector("a[href]") : null,
          yF = null !== LF && void 0 !== LF ? LF : FF;
        JF(yF, HF(yF))
      },
      vF = ".Dropdown-root.is-open",
      QF = FF => {
        const LF = FF.querySelector(".Dropdown-control");
        return bF(LF), LF
      },
      MF = FF => {
        var LF;
        const yF = null !== (LF = FF.closest(vF)) && void 0 !== LF ? LF : FF.querySelector(vF);
        return yF ? QF(yF) : null
      },
      wF = FF => {
        for (const LF of document.querySelectorAll(vF)) LF.contains(FF) || QF(LF)
      },
      aF = FF => null !== FF.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      RF = FF => {
        const LF = FF ? document.elementFromPoint(FF.x, FF.y) : null;
        return !(null === LF || void 0 === LF || !LF.closest("[data-pad-repeat]"))
      },
      qF = FF => {
        var LF;
        return null !== (LF = [...FF.querySelectorAll("[data-pad-back]")].find(pF.m)) && void 0 !== LF ? LF : null
      },
      gF = FF => {
        const LF = qF(FF);
        return !!LF && (bF(LF), !0)
      },
      fF = FF => {
        var LF, yF, EF, VF;
        return null !== (LF = null !== (yF = null !== (EF = FF.getAttribute("data-pad-key")) && void 0 !== EF ? EF : FF.getAttribute("href")) && void 0 !== yF ? yF : null === (VF = FF.querySelector("a[href]")) || void 0 === VF ? void 0 : VF.getAttribute("href")) && void 0 !== LF ? LF : null
      }
  },
  10357: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => ZF
    });
    var EF = yF(70);
    const VF = new WeakMap,
      UF = FF => {
        var LF;
        const yF = FF.closest("[data-pad-slider]");
        return yF && null !== (LF = VF.get(yF)) && void 0 !== LF ? LF : null
      },
      ZF = (FF, LF) => {
        const yF = (0, EF.useRef)(LF);
        yF.current = LF, (0, EF.useEffect)((() => {
          if (FF.current) return ((FF, LF) => (VF.set(FF, LF), () => {
            VF.get(FF) === LF && VF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              yF.current.adjust(FF)
            },
            setFraction: FF => {
              yF.current.setFraction(FF)
            },
            endDrag: () => {
              yF.current.endDrag()
            }
          })
        }), [FF])
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
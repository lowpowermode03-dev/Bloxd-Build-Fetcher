export const id = 212;
export const ids = [212];
export const modules = {
  13909: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK
    });
    var pK = iK(26),
      aK = iK(1496),
      AK = iK(11264),
      XK = iK(1368);

    function VK(KK) {
      let {
        note: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), {
        clientEscMenuOptions: VK
      } = (0, pK.t)(["clientEscMenuOptions"]);
      return (0, XK.jsx)(AK.b, {
        label: iK("touchSettings:actionButtons"),
        checked: VK.touchActionButtons,
        onClick: KK => {
          pK.e.setClientEscMenuOptions({
            touchActionButtons: KK
          })
        },
        circleInfoText: iK("touchSettings:actionButtonsInfo"),
        note: wK
      })
    }
  },
  13899: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vp,
      g: () => Up
    });
    var pK = iK(1496),
      aK = iK(59),
      AK = iK(2722),
      XK = iK(2727),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(1574),
      WK = iK(1974),
      UK = iK(26),
      vK = iK(96),
      sK = iK(732),
      jK = iK(11264),
      tK = iK(4996),
      RK = iK(2733),
      cK = iK(2735),
      PK = iK(13907),
      uK = iK(13909),
      YK = iK(438),
      qK = iK(1368);
    const gK = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function IK() {
      const {
        t: KK
      } = (0, pK.C)(), {
        joystickMode: wK,
        touchSpeedCurve: iK,
        autorun: aK,
        jumpLock: AK,
        touchEdgeGuard: XK
      } = (0, UK.t)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(jK.c, {
          label: KK("settingsMenu:joystick"),
          options: YK.ic.map((wK => ({
            value: wK,
            label: KK(gK[wK])
          }))),
          value: wK,
          onChange: KK => {
            UK.e.setClientEscMenuOptions({
              joystickMode: KK
            })
          },
          circleInfoText: KK("settingsMenu:joystickInfo")
        }), (0, qK.jsx)(jK.b, {
          label: KK("settingsMenu:preciseWalking"),
          checked: iK,
          onClick: KK => {
            UK.e.setClientEscMenuOptions({
              touchSpeedCurve: KK
            })
          },
          circleInfoText: KK("settingsMenu:preciseWalkingInfo")
        }), (0, qK.jsx)(jK.b, {
          label: KK("settingsMenu:autoRun"),
          checked: aK,
          onClick: KK => {
            UK.e.setClientEscMenuOptions({
              autorun: KK
            })
          },
          circleInfoText: KK("settingsMenu:autoRunInfo")
        }), (0, qK.jsx)(jK.b, {
          label: KK("settingsMenu:jumpLock"),
          checked: AK,
          onClick: KK => {
            UK.e.setClientEscMenuOptions({
              jumpLock: KK
            })
          },
          circleInfoText: KK("settingsMenu:jumpLockInfo")
        }), (0, qK.jsx)(jK.b, {
          label: KK("touchSettings:stopAtEdges"),
          checked: XK,
          onClick: KK => {
            UK.e.setClientEscMenuOptions({
              touchEdgeGuard: KK
            })
          },
          circleInfoText: KK("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var LK = iK(2004),
      HK = iK(13912),
      hK = iK(5068),
      NK = iK(5151);

    function bK() {
      const {
        t: KK
      } = (0, pK.C)(), {
        gameState: wK
      } = (0, UK.t)(["gameState"]), iK = (0, HK.m)((0, tK.h)("runningSpeed"), (0, tK.h)("walkingSpeed")), aK = !(0, hK.z)((0, NK.c)().hudElements, "sprint");
      return "inGame" !== wK || iK ? (0, qK.jsx)(jK.b, {
        label: KK("touchSettings:sprintKey"),
        checked: aK,
        onClick: KK => {
          (0, hK.ab)("sprint", !KK), (0, LK.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: KK ? "show" : "hide"
          })
        },
        circleInfoText: KK("touchSettings:sprintKeyInfo")
      }) : null
    }
    var CK = iK(13919);

    function DK() {
      const {
        t: KK
      } = (0, pK.C)(), {
        clientEscMenuOptions: wK
      } = (0, UK.t)(["clientEscMenuOptions"]);
      return (0, CK.e)() ? (0, qK.jsx)(jK.b, {
        label: KK("settingsMenu:vibration"),
        checked: wK.vibration,
        onClick: KK => {
          UK.e.setClientEscMenuOptions({
            vibration: KK
          })
        },
        circleInfoText: KK("settingsMenu:vibrationInfo")
      }) : null
    }
    var JK = iK(78),
      MK = iK(13921),
      OK = iK(1884),
      dK = iK(1856),
      fK = iK(1921),
      eK = iK(8460);

    function oK(KK) {
      let {
        className: wK,
        keepPlace: iK
      } = KK;
      return iK ? (0, qK.jsx)("div", {
        className: rK()(wK, "Placeholder")
      }) : null
    }

    function FK(KK) {
      let {
        id: wK,
        elements: iK,
        actionButtons: aK,
        keyNames: AK,
        className: XK,
        keepPlace: VK,
        onHidden: rK
      } = KK;
      const {
        t: QK
      } = (0, pK.C)();
      if (!eK.j[wK].hide) return (0, qK.jsx)(oK, {
        className: XK,
        keepPlace: VK
      });
      const UK = (0, hK.z)(iK, wK);
      return (0, qK.jsx)(WK._, {
        className: XK,
        ariaLabel: QK(UK ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, eK.v)(wK, aK, QK, AK)
        }),
        pressed: !UK,
        onClick: () => {
          rK(wK, !UK)
        },
        children: (0, qK.jsx)(OK.b, {
          name: UK ? "eye-slash" : "eye"
        })
      })
    }

    function ZK(KK) {
      var wK, iK;
      let {
        id: aK,
        elements: AK,
        actionButtons: XK,
        keyNames: VK,
        className: rK,
        keepPlace: QK,
        onlyWhenMoved: UK,
        locked: vK,
        sizeOnly: sK = !1,
        onReset: jK
      } = KK;
      const {
        t: tK
      } = (0, pK.C)(), RK = sK ? 1 === (null !== (wK = null === (iK = AK[aK]) || void 0 === iK ? void 0 : iK[2]) && void 0 !== wK ? wK : 1) : (0, hK.K)(AK[aK]);
      return UK && RK ? (0, qK.jsx)(oK, {
        className: rK,
        keepPlace: QK
      }) : (0, qK.jsx)(WK._, {
        className: rK,
        disabled: RK || vK,
        ariaLabel: tK("hudLayout:resetElement", {
          name: (0, eK.v)(aK, XK, tK, VK)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: aK
        },
        onClick: KK => {
          UK && zK(KK.currentTarget), jK(aK)
        },
        children: (0, qK.jsx)(OK.b, {
          name: "rotate-left"
        })
      })
    }

    function xK(KK) {
      let {
        id: wK,
        actionButtons: iK,
        keyNames: aK,
        className: AK,
        keepPlace: XK,
        locked: VK,
        lockable: rK,
        onLocked: QK
      } = KK;
      const {
        t: UK
      } = (0, pK.C)();
      return rK || VK ? (0, qK.jsx)(WK._, {
        className: AK,
        ariaLabel: UK(VK ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, eK.v)(wK, iK, UK, aK)
        }),
        pressed: VK,
        active: VK,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${VK?"unlock":"lock"}:${wK}`
        },
        onClick: () => {
          QK(wK, !VK)
        },
        children: (0, qK.jsx)(OK.b, {
          name: VK ? "lock" : "lock-open"
        })
      }) : (0, qK.jsx)(oK, {
        className: AK,
        keepPlace: XK
      })
    }

    function yK(KK) {
      let {
        className: wK,
        open: iK,
        name: aK,
        onToggle: AK
      } = KK;
      const {
        t: XK
      } = (0, pK.C)();
      return (0, qK.jsx)(WK._, {
        className: wK,
        ariaLabel: XK(iK ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: aK
        }),
        pressed: iK,
        analyticsClick: {
          id: "hud_layout.children",
          value: iK ? "close" : "open"
        },
        onClick: () => {
          AK(!iK)
        },
        children: (0, qK.jsx)(OK.b, {
          name: iK ? "angle-up" : "angle-down"
        })
      })
    }

    function zK(KK) {
      const wK = KK.closest("[data-hud-row]"),
        iK = null === wK || void 0 === wK ? void 0 : wK.querySelector(".HudElementRowName");
      wK && iK && function(KK, wK) {
        var iK;
        KK.contains(document.activeElement) && wK.focus({
          preventScroll: !0
        }), null === (iK = (0, fK.f)()) || void 0 === iK || iK.handOverPadFocus(KK, wK)
      }(wK, iK)
    }

    function SK() {
      const {
        t: KK
      } = (0, pK.C)();
      return (0, qK.jsx)(WK._, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: KK => {
          zK(KK.currentTarget), UK.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: KK("hudLayout:fixJoystick")
      })
    }
    var mK = iK(1591),
      TK = iK(5781),
      GK = iK(6358),
      EK = iK(8429),
      kK = iK(8453);
    const lK = 1.65,
      nK = .68,
      BK = 1,
      Kw = 14,
      ww = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      iw = 5,
      pw = ["Above", "Below", "Left", "Right"],
      aw = (KK, wK) => KK.left <= wK.left && KK.top <= wK.top && KK.right >= wK.right && KK.bottom >= wK.bottom;
    var Aw = iK(5142),
      Xw = iK(5157),
      Vw = iK(6776),
      rw = iK(146),
      Qw = iK(1988),
      Ww = iK(8444),
      Uw = iK(5054);
    const vw = KK => ({
      [eK.g]: KK
    });

    function sw(KK) {
      let {
        id: wK,
        slot: iK,
        icon: pK,
        label: AK,
        hidden: XK,
        className: VK,
        face: QK
      } = KK;
      const WK = (0, aK.useRef)(null);
      return (0, aK.useLayoutEffect)((() => {
        QK && WK.current && (0, Ww.n)(WK.current, QK)
      }), [QK]), (0, qK.jsxs)("div", {
        className: rK()("TouchKeyHit", `TouchSlot${iK}`, VK, {
          HudPreviewGhost: XK.has(wK)
        }),
        ...vw(wK),
        children: [QK && (0, qK.jsx)("div", {
          ref: WK,
          className: rK()("TouchKey", {
            Labelled: QK.classList.contains("Labelled")
          })
        }), !QK && (0, qK.jsxs)("div", {
          className: rK()("TouchKey", {
            Labelled: void 0 !== AK
          }),
          children: [pK && (0, qK.jsx)(OK.b, {
            name: pK
          }), void 0 !== AK && (0, qK.jsx)("span", {
            className: "TouchKeyLabel",
            children: AK
          })]
        })]
      })
    }

    function jw(KK) {
      let {
        item: wK,
        selected: iK
      } = KK;
      const pK = (0, aK.useRef)(null);
      return (0, aK.useLayoutEffect)((() => {
        pK.current && (0, Ww.n)(pK.current, wK)
      }), [wK]), (0, qK.jsx)("div", {
        ref: pK,
        className: rK()("InvenItem", {
          Selected: iK
        })
      })
    }
    const tw = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function Rw(KK) {
      let {
        id: wK,
        hidden: iK,
        parked: pK,
        unslotted: aK
      } = KK;
      return (0, qK.jsx)("div", {
        className: rK()("TopRightIcon", Xw.s[wK], {
          HudPreviewGhost: iK.has(wK),
          [Aw.b]: void 0 !== pK,
          [Aw.d]: aK
        }),
        style: void 0 === pK ? void 0 : {
          "--parked": pK
        },
        children: (0, qK.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...vw(wK),
          children: (0, qK.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, qK.jsx)(OK.b, {
              name: tw[wK]
            })
          })
        })
      })
    }

    function Pw(KK) {
      let {
        portraitPhone: wK,
        hidden: iK,
        moved: pK
      } = KK;
      const aK = [...hK.H].reverse(),
        AK = aK.filter((KK => iK.has(KK) && !pK.has(KK))),
        XK = (0, Uw.c)();
      return (0, qK.jsx)("div", {
        className: rK()("TopRightIcons TouchInGame", {
          Column: wK
        }),
        children: aK.map((KK => {
          const wK = AK.indexOf(KK);
          return [(0, qK.jsx)(Rw, {
            id: KK,
            hidden: iK,
            parked: wK < 0 ? void 0 : wK,
            unslotted: iK.has(KK) && pK.has(KK)
          }, KK), "settings" === KK && XK && (0, qK.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, qK.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, qK.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, qK.jsx)(OK.b, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function uw(KK) {
      let {
        social: wK,
        hidden: iK,
        moved: pK
      } = KK;
      const aK = hK.U.filter((KK => wK || "social" !== KK)),
        AK = aK.filter((KK => iK.has(KK) && !pK.has(KK)));
      return (0, qK.jsx)("div", {
        className: "LeftMenuButtons",
        ...vw("menuRow"),
        children: aK.map((KK => {
          const wK = AK.indexOf(KK);
          return (0, qK.jsxs)("div", {
            className: rK()("SecondaryButton LeftMenuButton", Xw.s[KK], {
              HudPreviewGhost: iK.has(KK),
              [Aw.b]: wK >= 0
            }),
            style: wK < 0 ? void 0 : {
              "--parked": wK
            },
            ...vw(KK),
            children: ["settings" === KK && (0, qK.jsx)(Qw.e, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== KK && (0, qK.jsx)(OK.b, {
              name: tw[KK]
            })]
          }, KK)
        }))
      })
    }

    function Yw() {
      return (0, qK.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, qK.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, qK.jsx)("div", {
            className: "SocialBar",
            children: (0, qK.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, qK.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, qK.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, qK.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, qK.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, qK.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, qK.jsx)(OK.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, qK.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, qK.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, qK.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, qK.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, qK.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, qK.jsx)(OK.b, {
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
    const qw = [{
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

    function gw(KK) {
      let {
        ghost: wK
      } = KK;
      const {
        t: iK
      } = (0, pK.C)();
      return (0, qK.jsx)("div", {
        className: rK()("EffectInfosWrapper", {
          HudPreviewGhost: wK
        }),
        ...vw("effects"),
        children: qw.map((KK => {
          let {
            icon: wK,
            labelKey: pK,
            level: aK,
            leftMs: AK
          } = KK;
          return (0, qK.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, qK.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, qK.jsx)(OK.b, {
                name: wK
              })
            }), (0, qK.jsxs)("div", {
              className: rK()("EffectInfoRightSide", {
                Untimed: null === AK
              }),
              children: [(0, qK.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, qK.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: iK(pK)
                }), aK > 1 && (0, qK.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, rw.A)(aK)
                })]
              }), null !== AK && (0, qK.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, rw.V)(AK)
              })]
            })]
          }, pK)
        }))
      })
    }
    var Iw = iK(7595),
      Lw = iK(7335);
    const Hw = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      hw = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Nw = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      bw = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Cw(KK) {
      let {
        presence: wK,
        portraitPhone: iK,
        hidden: aK,
        actionButtons: AK,
        joystickFixed: XK,
        keysAbove: VK,
        auraBar: WK,
        moved: UK,
        newHud: sK = !1
      } = KK;
      const {
        t: jK
      } = (0, pK.C)(), {
        faces: tK,
        items: RK
      } = wK, cK = KK => ({
        HudPreviewGhost: (0, eK.I)(KK, sK).some((KK => aK.has(KK)))
      }), PK = (0, qK.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, qK.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, qK.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, qK.jsx)("div", {
          className: "InGameHeaderGameName",
          children: jK("hudLayout:previewGameName")
        })]
      });
      return (0, qK.jsxs)("div", {
        className: rK()("InGameUi HudPreviewInGameUi", {
          [Iw.b]: sK
        }),
        children: [sK && (0, qK.jsxs)("div", {
          className: Lw.s,
          children: [PK, (0, qK.jsx)(uw, {
            social: vK.featureFlags.useSocialFeatures,
            hidden: aK,
            moved: UK
          })]
        }), !sK && (0, qK.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: PK
        }), (0, qK.jsx)("div", {
          className: "TopLeftElements",
          children: (0, qK.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, qK.jsxs)("div", {
              className: rK()("Chat", {
                MinTouchText: sK
              }),
              children: [(0, qK.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [jK("hudLayout:previewChatLine"), jK("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), jK("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((KK => (0, qK.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, qK.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, qK.jsx)("div", {
                      className: "IndividualText",
                      children: KK
                    })
                  })
                }, KK)))
              }), !sK && (0, qK.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, qK.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: rK()("ChatIconWrapper SmallTextLight", cK("chat")),
                  ...vw("chat"),
                  children: (0, qK.jsx)(OK.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, qK.jsx)("div", {
                  className: "QuickChat",
                  children: (0, qK.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: rK()("QuickChatIconWrapper SmallTextLight", cK("quickChat")),
                    ...vw("quickChat"),
                    children: (0, qK.jsx)(OK.b, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !sK && (0, qK.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, qK.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, qK.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, qK.jsx)("div", {
                className: "TopRightIconsContainer",
                ...vw("menu"),
                children: (0, qK.jsx)(Pw, {
                  portraitPhone: iK,
                  hidden: aK,
                  moved: UK
                })
              })
            }), vK.featureFlags.useSocialFeatures && (0, qK.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, qK.jsx)(Yw, {})
            })]
          })
        }), (0, qK.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, qK.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, qK.jsxs)("div", {
            className: "TouchInteractKey",
            ...vw("interact"),
            children: [(0, qK.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, qK.jsx)(OK.b, {
                name: "hand-back-point-up"
              })
            }), (0, qK.jsx)("div", {
              children: jK("hudLayout:previewInteract")
            })]
          })
        }), (0, qK.jsx)("div", {
          className: "BottomCentre",
          children: (0, qK.jsxs)("div", {
            className: "BottomElements",
            children: [(0, qK.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, qK.jsx)(gw, {
                ghost: aK.has("effects")
              })
            }), (0, qK.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, qK.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...vw("hotbar"),
                children: (0, qK.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, qK.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, qK.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, qK.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, qK.jsx)(OK.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), WK && (0, qK.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, qK.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, qK.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Vw.f)("glint"),
                    alt: ""
                  }), (0, qK.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, qK.jsx)(QK.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, qK.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, qK.jsx)("div", {
                className: "HotBarRow",
                children: (0, qK.jsx)("div", {
                  className: rK()("HotBarContainer Touch", {
                    KeysAbove: VK
                  }),
                  children: (0, qK.jsxs)("div", {
                    className: "HotBar",
                    ...vw("hotbar"),
                    children: [(0, qK.jsxs)("div", {
                      className: rK()("TouchInventoryKeys", {
                        NoAuraBar: !WK
                      }),
                      children: [(0, qK.jsx)("div", {
                        className: rK()("TouchInventoryKey ShopKey", cK("shop"), {
                          Hidden: !wK.shop
                        }),
                        ...vw("shop"),
                        children: (0, qK.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, qK.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, qK.jsx)(OK.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, qK.jsx)("div", {
                        className: rK()("TouchInventoryKey BagKey", cK("bag"), {
                          Hidden: !wK.bag
                        }),
                        ...vw("bag"),
                        children: (0, qK.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, qK.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, qK.jsx)(OK.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, qK.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== RK && RK.map(((KK, wK) => (0, qK.jsx)(jw, {
                        item: KK,
                        selected: KK.classList.contains("Selected")
                      }, wK))), null === RK && Nw.map((KK => {
                        const wK = bw[KK];
                        return (0, qK.jsx)("div", {
                          className: rK()("InvenItem", {
                            Selected: 0 === KK
                          }),
                          children: wK && (0, qK.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, qK.jsx)(OK.b, {
                              name: wK
                            })
                          })
                        }, KK)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, qK.jsx)("div", {
              className: "BottomRightElements",
              children: (0, qK.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== tK && Ww.h.map((KK => {
                  const wK = tK[KK];
                  return !wK && "U" === KK && AK && tK.A ? (0, qK.jsx)(sw, {
                    id: "use",
                    slot: KK,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: aK
                  }, KK) : wK && (0, qK.jsx)(sw, {
                    id: Ww.g[KK],
                    slot: KK,
                    face: wK,
                    className: Hw[KK],
                    hidden: aK
                  }, KK)
                })), (0, Ww.q)(wK, AK).map((KK => (0, qK.jsx)(sw, {
                  id: Ww.g[KK],
                  slot: KK,
                  icon: hw[KK].icon,
                  label: jK(hw[KK].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: aK
                }, KK))), null === tK && (0, qK.jsxs)(qK.Fragment, {
                  children: [(0, qK.jsx)(sw, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: aK
                  }), (0, qK.jsx)(sw, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: aK
                  }), AK && (0, qK.jsxs)(qK.Fragment, {
                    children: [(0, qK.jsx)(sw, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: aK
                    }), (0, qK.jsx)(sw, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: aK
                    })]
                  }), (0, Ww.j)(AK).map((KK => (0, qK.jsx)(sw, {
                    id: Ww.g[KK],
                    slot: KK,
                    icon: hw[KK].icon,
                    label: jK(hw[KK].labelKey),
                    hidden: aK
                  }, KK))), (0, qK.jsx)(sw, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: aK
                  }), (0, qK.jsx)(sw, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: aK
                  }), (0, qK.jsx)(sw, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: aK
                  })]
                })]
              })
            })]
          })
        }), (0, qK.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, qK.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, qK.jsxs)("div", {
              className: rK()("Joystick Resting HudPreviewJoystick", {
                Floating: !XK
              }),
              ...vw("joystick"),
              children: [(0, qK.jsx)("div", {
                className: "JoystickBase"
              }), (0, qK.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), wK.sprint && (0, qK.jsx)("div", {
            className: rK()("TouchSprintHit", cK("sprint"), {
              AtHome: !XK
            }),
            ...vw("sprint"),
            children: (0, qK.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, qK.jsx)(OK.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Dw = iK(1388),
      Jw = iK(7589),
      Mw = iK(7601);
    const Ow = "HudPreviewDoc",
      dw = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      fw = new Set([Ow, ...Object.values(dw), ...Object.values(Mw.c)]),
      ew = new Set(hK.B.map(Xw.H)),
      ow = new Set(Xw.k),
      Fw = 'style, link[rel="stylesheet"]';

    function Zw(KK, wK, iK, pK) {
      const aK = new Map,
        AK = new Set,
        XK = new URL(KK.baseURI).origin,
        VK = wK => {
          var iK;
          if ("LINK" !== wK.nodeName) return !0;
          const pK = null === (iK = wK.getAttribute("href")) || void 0 === iK ? void 0 : iK.trim();
          if (!pK) return !1;
          try {
            return new URL(pK, KK.baseURI).origin === XK
          } catch {
            return !1
          }
        };
      let rK = null;
      const QK = () => {
          rK !== (0 === AK.size) && (rK = 0 === AK.size, null === pK || void 0 === pK || pK(rK))
        },
        WK = KK => {
          const wK = KK.cloneNode(!0);
          if ("LINK" === wK.tagName) {
            AK.add(wK);
            const KK = () => {
              AK.delete(wK), QK()
            };
            wK.addEventListener("load", KK), wK.addEventListener("error", KK), iK && wK.addEventListener("load", iK)
          }
          return wK
        },
        UK = () => {
          const pK = function(KK) {
              const wK = [...KK.body.children].filter((KK => KK.matches(Fw)));
              return [...KK.head.querySelectorAll(Fw), ...wK]
            }(KK).filter(VK),
            XK = new Set(pK);
          for (const [KK, wK] of aK) XK.has(KK) || (wK.remove(), aK.delete(KK), AK.delete(wK));
          let rK = null;
          for (let KK = pK.length - 1; KK >= 0; KK--) {
            const AK = pK[KK];
            let XK = aK.get(AK);
            XK ? "STYLE" === AK.tagName && XK.textContent !== AK.textContent && (XK.textContent = AK.textContent, null === iK || void 0 === iK || iK()) : (XK = WK(AK), aK.set(AK, XK), wK.head.insertBefore(XK, rK)), rK = XK
          }
          QK()
        };
      UK();
      const vK = new MutationObserver(UK);
      return vK.observe(KK.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), vK.observe(KK.body, {
        childList: !0
      }), () => {
        vK.disconnect()
      }
    }

    function xw(KK, wK, iK) {
      const pK = [...KK.documentElement.classList].filter((KK => !fw.has(KK) && !ow.has(KK))),
        aK = [...wK.documentElement.classList].filter((KK => ow.has(KK))),
        AK = [Ow, dw.hotbar, dw.hasShop, dw.hasBag, ...Object.values(Mw.c)];
      "above" === iK ? AK.push(dw.keysAbove) : "bagOnly" === iK && AK.push(dw.bagOnly), wK.documentElement.className = [...pK, ...AK, ...aK].join(" ")
    }
    const yw = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      zw = Object.values(Mw.e);

    function Sw(KK, wK, iK, pK, aK) {
      let AK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const XK = (0, hK.D)(iK, pK, "joystick"),
        VK = (0, Xw.I)((0, Xw.W)(iK, pK, aK), pK),
        rK = VK.classes.filter((KK => !ew.has(KK))),
        QK = wK.documentElement,
        WK = iK.hudLayouts[pK].hudSafe,
        UK = (0, Xw.M)(WK, window.innerWidth, window.innerHeight, mw(), WK ? (0, Xw._)(wK) : 0);
      (0, Xw.ab)({
        ...VK,
        classes: rK
      }, {
        vars: QK,
        safe: QK,
        classes: QK
      }), QK.style.setProperty("--preview-joystick-shift-left", `${UK[3]}px`), QK.style.setProperty("--preview-joystick-shift-bottom", `${UK[2]}px`), QK.style.setProperty("--preview-joystick-scale", String(XK[2])), (0, Jw.f)(QK, wK, iK, pK, AK);
      for (const vK of yw) QK.style.setProperty(vK, KK.documentElement.style.getPropertyValue(vK) || "0px");
      for (const vK of zw) QK.style.setProperty(vK, KK.documentElement.style.getPropertyValue(vK))
    }

    function mw() {
      return (0, Xw.S)(UK.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Tw(KK) {
      return (0, Xw.A)(mw(), (0, Xw._)(KK))
    }

    function Gw(KK, wK, iK) {
      const pK = KK.documentElement.style,
        aK = (0, Xw.Q)(wK),
        AK = pK.getPropertyValue(aK);
      try {
        return iK((KK => {
          pK.setProperty(aK, String(KK))
        }))
      } finally {
        "" === AK ? pK.removeProperty(aK) : pK.setProperty(aK, AK)
      }
    }

    function Ew(KK, wK) {
      const [iK, pK] = Gw(KK, "hotbar", (wK => {
        const iK = iK => {
          var pK, aK;
          return wK(iK), null !== (pK = null === (aK = KK.querySelector(".HotBarGameItemsContainer")) || void 0 === aK ? void 0 : aK.getBoundingClientRect().width) && void 0 !== pK ? pK : 0
        };
        return [iK(1), iK(hK.j)]
      }));
      return iK <= 0 ? hK.j : Math.min(hK.j, Math.max(1, Math.floor(pK / iK / wK + 1e-6) * wK))
    }
    const kw = 3,
      lw = .5,
      nw = KK => KK.right - KK.left;
    const Bw = (KK, wK) => Math.abs((0, EK.b)(KK).x - (0, EK.b)(wK).x) + Math.abs((0, EK.b)(KK).y - (0, EK.b)(wK).y) + Math.abs(nw(KK) - nw(wK));

    function Ki(KK, wK, iK, pK, aK) {
      let {
        canKeep: AK = () => !0,
        passes: XK = kw,
        before: VK
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const rK = wK.hudLayouts[iK].hudLocked.filter(AK);
      if (0 === rK.length) return wK;
      const QK = [...eK.c].filter((pK => !rK.includes(pK) && (0, hK.D)(KK, iK, pK).join() === (0, hK.D)(wK, iK, pK).join())),
        WK = KK => {
          const wK = (0, EK.I)(QK.flatMap((wK => KK[wK] ? [KK[wK]] : [])));
          return {
            ...KK,
            cluster: null !== wK && void 0 !== wK ? wK : void 0
          }
        };
      let UK = null;
      const vK = KK => {
          UK = KK;
          const wK = aK(KK);
          return wK && {
            ...wK,
            boxes: WK(wK.boxes)
          }
        },
        sK = VK ? {
          ...VK,
          boxes: WK(VK.boxes)
        } : vK(KK),
        jK = sK && vK(wK);
      if (!sK || !jK) return wK;
      const tK = sK.boxes;
      let RK = jK.boxes;
      const cK = sK.keysAbove !== jK.keysAbove,
        PK = cK || Boolean(sK.shopAlone) !== Boolean(jK.shopAlone),
        uK = new Set(rK.filter((KK => !(0, eK.z)(KK) || !("bag" === KK ? cK : PK))));
      let YK = wK;
      for (let IK = 0; IK < XK && uK.size > 0; IK++) {
        var qK, gK;
        const KK = new Map;
        for (const wK of uK) {
          const aK = tK[wK],
            AK = RK[wK],
            XK = aK && AK ? wi((0, hK.D)(YK, iK, wK), aK, AK, pK) : null;
          XK ? KK.set(wK, XK) : uK.delete(wK)
        }
        if (0 === KK.size) break;
        let aK = YK;
        for (const [wK, pK] of KK) aK = (0, hK.sb)(aK, iK, wK, pK);
        const AK = null === (qK = vK(aK)) || void 0 === qK ? void 0 : qK.boxes;
        if (!AK) return wK;
        let XK = YK;
        for (const [wK, pK] of KK) {
          const KK = AK[wK];
          KK && Bw(tK[wK], KK) < Bw(tK[wK], RK[wK]) - lw ? XK = (0, hK.sb)(XK, iK, wK, pK) : uK.delete(wK)
        }
        if (XK === YK) break;
        const VK = [...KK.keys()].every((KK => uK.has(KK)));
        YK = VK ? aK : XK;
        const rK = VK ? AK : null === (gK = vK(YK)) || void 0 === gK ? void 0 : gK.boxes;
        if (!rK) return wK;
        RK = rK
      }
      return UK !== YK && aK(YK), YK
    }

    function wi(KK, wK, iK, pK) {
      let [aK, AK, XK] = KK;
      const VK = {};
      nw(iK) > 0 && Math.abs(nw(wK) - nw(iK)) > lw && (VK.scale = Math.max(hK.k, Math.min(hK.j, XK * nw(wK) / nw(iK))));
      const rK = (0, EK.b)(wK).x - (0, EK.b)(iK).x,
        QK = (0, EK.b)(wK).y - (0, EK.b)(iK).y;
      return (Math.abs(rK) > lw || Math.abs(QK) > lw) && (VK.dx = aK + rK / pK.width, VK.dy = AK + QK / pK.height), void 0 === VK.scale && void 0 === VK.dx ? null : VK
    }
    const ii = 40,
      ai = 5,
      Ai = 6,
      Xi = ii / 2,
      Vi = 8;
    let ri = 0;

    function Qi() {
      return ri > 0
    }
    const Wi = KK => 0 === KK.dx && 0 === KK.dy,
      Ui = .001,
      vi = KK => Math.abs(KK.dx) >= 5e-4 || Math.abs(KK.dy) >= 5e-4 ? KK : {
        dx: KK.dx,
        dy: KK.dy < 0 ? -.001 : Ui
      };

    function si(KK) {
      let {
        preview: wK,
        stageRef: iK,
        ringRef: pK,
        centreLineRef: AK,
        snapCentre: XK,
        ready: VK,
        measure: rK,
        k: QK,
        viewport: WK,
        boxes: UK,
        pieces: vK,
        selected: sK,
        insets: jK,
        layout: tK,
        canMove: RK,
        onSelect: cK,
        onMove: PK,
        newHud: uK = !1
      } = KK;
      const YK = (0, aK.useRef)(null),
        qK = (0, aK.useCallback)((() => null !== YK.current), []),
        gK = (KK, wK) => {
          if (!wK) return null;
          const iK = (0, EK.b)(KK.origin),
            pK = (0, EK.b)(wK),
            aK = (KK.to.dx - KK.from.dx) * WK.width,
            AK = (KK.to.dy - KK.from.dy) * WK.height,
            XK = wK.right - wK.left,
            VK = wK.bottom - wK.top;
          return {
            skew: {
              x: pK.x - iK.x - aK,
              y: pK.y - iK.y - AK
            },
            box: {
              left: iK.x - XK / 2,
              top: iK.y - VK / 2,
              right: iK.x + XK / 2,
              bottom: iK.y + VK / 2
            }
          }
        },
        IK = (KK, iK) => {
          var aK;
          const XK = YK.current;
          if (!XK || XK.pointerId !== KK.pointerId) return;
          YK.current = null, null === (aK = AK.current) || void 0 === aK || aK.classList.remove("Shown", "Snapped");
          const VK = pK.current;
          if (VK && null !== XK.ringStyle && VK.setAttribute("style", XK.ringStyle), iK && XK.moved) {
            const KK = Wi(XK.to) ? null : rK(XK.id),
              wK = KK ? (0, EK.H)(KK, (0, EK.E)(WK.width, WK.height, jK)) : {
                x: 0,
                y: 0
              },
              iK = {
                dx: XK.to.dx + wK.x / WK.width,
                dy: XK.to.dy + wK.y / WK.height
              },
              pK = Wi(XK.to) ? iK : vi(iK);
            PK(XK.id, pK.dx, pK.dy)
          } else wK(XK.id, null), iK && XK.tapPick && cK(XK.tapPick)
        };
      return {
        busy: qK,
        handlers: {
          onPointerDown: KK => {
            var wK;
            if (!VK || YK.current || !KK.target.closest(".HudPreviewHandle")) return;
            const pK = iK.current.getBoundingClientRect(),
              aK = {
                x: (KK.clientX - pK.left) / QK,
                y: (KK.clientY - pK.top) / QK
              },
              AK = (0, EK.B)(aK, vK, ii / QK),
              XK = null !== sK ? eK.n.get(sK) : void 0,
              rK = void 0 !== XK && null !== (0, EK.B)(aK, vK.filter((KK => {
                let {
                  id: wK
                } = KK;
                return XK.has(wK)
              })), ii / QK),
              WK = null !== sK && (0, hK.S)(sK) ? UK[sK] : void 0,
              jK = void 0 !== WK && (0, EK.f)(WK, aK) && (AK === sK || null !== AK && (0, Aw.q)(AK, tK.hudElements[AK], uK)),
              PK = rK || jK ? sK : null,
              qK = null !== PK,
              gK = null !== PK && void 0 !== PK ? PK : AK;
            if (!gK) return;
            if (function(KK) {
                ri++;
                const wK = iK => {
                  iK.pointerId === KK && (ri = Math.max(0, ri - 1), window.removeEventListener("pointerup", wK, !0), window.removeEventListener("pointercancel", wK, !0))
                };
                window.addEventListener("pointerup", wK, !0), window.addEventListener("pointercancel", wK, !0)
              }(KK.pointerId), !RK(gK)) return void cK(qK && AK ? AK : gK);
            cK(gK);
            const [IK, LK] = null !== (wK = tK.hudElements[gK]) && void 0 !== wK ? wK : [0, 0], HK = {
              dx: IK,
              dy: LK
            }, NK = {
              skew: {
                x: 0,
                y: 0
              },
              box: UK[gK]
            };
            YK.current = {
              id: gK,
              pointerId: KK.pointerId,
              startX: KK.clientX,
              startY: KK.clientY,
              origin: UK[gK],
              from: HK,
              to: HK,
              moved: !1,
              home: Wi(HK) ? {
                centre: (0, EK.b)(UK[gK]),
                anchor: NK
              } : null,
              away: Wi(HK) ? null : NK,
              anchor: NK,
              ringStyle: null,
              tapPick: qK ? AK : null
            }, KK.currentTarget.setPointerCapture(KK.pointerId)
          },
          onPointerMove: KK => {
            const iK = YK.current;
            if (!iK || iK.pointerId !== KK.pointerId) return;
            const aK = KK.clientX - iK.startX,
              VK = KK.clientY - iK.startY;
            if (!iK.moved && Math.hypot(aK, VK) < ai) return;
            const UK = !iK.moved;
            var vK, sK;
            (iK.moved = !0, UK) && (iK.ringStyle = null !== (vK = null === (sK = pK.current) || void 0 === sK ? void 0 : sK.getAttribute("style")) && void 0 !== vK ? vK : null);
            const tK = (0, EK.E)(WK.width, WK.height, jK);
            if (!iK.home) {
              var RK;
              iK.to = {
                dx: 0,
                dy: 0
              }, wK(iK.id, iK.to);
              const KK = rK(iK.id),
                pK = null !== (RK = gK(iK, KK)) && void 0 !== RK ? RK : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: iK.origin
                },
                aK = (0, EK.b)(iK.origin);
              iK.home = {
                centre: KK ? (0, EK.b)(KK) : {
                  x: aK.x - iK.from.dx * WK.width,
                  y: aK.y - iK.from.dy * WK.height
                },
                anchor: pK
              }
            }
            const cK = iK.home;
            let PK = !1;
            const qK = KK => {
                PK = !1;
                let pK = (0, EK.p)(KK.box, aK / QK, VK / QK, tK);
                const AK = WK.width / 2;
                if (XK && Math.abs((0, EK.b)(iK.origin).x + pK.x - AK) <= Vi / QK) {
                  const wK = AK - (0, EK.b)(iK.origin).x,
                    aK = (0, EK.p)(KK.box, wK, pK.y, tK);
                  PK = Math.abs(aK.x - wK) < .01, PK && (pK = aK)
                }
                const rK = (0, EK.w)(iK.from, pK.x - KK.skew.x, pK.y - KK.skew.y, WK.width, WK.height);
                iK.to = vi(rK), iK.anchor = KK, wK(iK.id, iK.to)
              },
              IK = (0, EK.p)(cK.anchor.box, aK / QK, VK / QK, tK),
              LK = AK.current,
              HK = (0, EK.b)(iK.origin),
              NK = ((0, hK.P)(iK.id, uK) ? Xi : Ai) / QK;
            if (Math.abs(HK.x + IK.x - cK.centre.x) <= NK && Math.abs(HK.y + IK.y - cK.centre.y) <= NK) iK.to = {
              dx: 0,
              dy: 0
            }, iK.anchor = cK.anchor, PK = XK && Math.abs(cK.centre.x - WK.width / 2) < 1, wK(iK.id, iK.to);
            else if (iK.away) qK(iK.away);
            else {
              var bK;
              qK(cK.anchor), iK.away = null !== (bK = gK(iK, rK(iK.id))) && void 0 !== bK ? bK : cK.anchor, qK(iK.away)
            }
            null === LK || void 0 === LK || LK.classList.add("Shown"), null === LK || void 0 === LK || LK.classList.toggle("Snapped", PK), (KK => {
              const wK = pK.current;
              if (wK) {
                const {
                  skew: iK,
                  box: pK
                } = KK.anchor;
                wK.style.left = pK.left * QK + "px", wK.style.top = pK.top * QK + "px", wK.style.width = (pK.right - pK.left) * QK + "px", wK.style.height = (pK.bottom - pK.top) * QK + "px", wK.style.translate = `${((KK.to.dx-KK.from.dx)*WK.width+iK.x)*QK}px ${((KK.to.dy-KK.from.dy)*WK.height+iK.y)*QK}px`
              }
            })(iK)
          },
          onPointerUp: KK => {
            IK(KK, !0)
          },
          onPointerCancel: KK => {
            IK(KK, !1)
          }
        }
      }
    }
    var ji = iK(11284),
      ti = iK(8474),
      Ri = iK(8427),
      ci = iK(8476),
      Pi = iK(8478);
    const ui = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Yi(KK) {
      return KK.map((KK => {
        let {
          id: wK,
          box: iK
        } = KK;
        return `${wK}:${iK.left},${iK.top},${iK.right},${iK.bottom}`
      })).join(";")
    }

    function qi(KK) {
      const wK = [],
        iK = wK => (0, hK.P)(wK) && !KK.documentElement.classList.contains((0, Xw.K)(wK));
      for (const VK of KK.querySelectorAll(`[${eK.g}]`)) {
        if (VK.matches(".TouchInventoryKey.Hidden")) continue;
        const KK = iK(VK.getAttribute(eK.g)) ? VK.querySelector(".ScaleOnHover") : null,
          pK = (null !== KK && void 0 !== KK ? KK : VK).getBoundingClientRect();
        (pK.width > 0 || pK.height > 0) && wK.push({
          id: VK.getAttribute(eK.g),
          box: (0, EK.i)(pK)
        })
      }
      const pK = KK => (0, EK.I)(wK.filter((wK => {
          let {
            id: iK
          } = wK;
          return KK(iK)
        })).map((KK => {
          let {
            box: wK
          } = KK;
          return wK
        }))),
        aK = {};
      for (const VK of new Set(wK.map((KK => KK.id)))) aK[VK] = pK((KK => KK === VK));
      for (const [VK, rK] of eK.n) {
        const KK = pK((KK => rK.has(KK)));
        KK && (aK[VK] = KK)
      }
      const AK = KK.querySelector(".TouchInventoryKeys"),
        XK = AK ? (0, EK.i)(AK.getBoundingClientRect()) : null;
      return {
        boxes: aK,
        pieces: wK,
        pairHome: XK
      }
    }

    function gi(KK, wK, iK) {
      const pK = wK.right - wK.left,
        aK = wK.bottom - wK.top;
      return Gw(KK, "cluster", (wK => {
        const AK = iK => {
            wK(iK);
            const pK = [...KK.querySelectorAll(`[${eK.g}]:not(.HudPreviewGhost)`)].filter((KK => eK.c.has(KK.getAttribute(eK.g)))).map((KK => (0, EK.i)(KK.getBoundingClientRect()))),
              aK = (0, EK.I)(pK);
            return aK ? {
              w: aK.right - aK.left,
              h: aK.bottom - aK.top
            } : null
          },
          XK = KK => !KK || KK.w <= pK && KK.h <= aK,
          VK = AK(1),
          rK = AK(hK.j);
        if (!VK || XK(rK)) return hK.j;
        const QK = (KK, wK, iK) => wK > KK ? 1 + (iK - KK) * (hK.j - 1) / (wK - KK) : hK.j;
        let WK = Math.floor(Math.min(hK.j, QK(VK.w, rK.w, pK), QK(VK.h, rK.h, aK)) / iK + 1e-6) * iK;
        for (; WK > 1 && !XK(AK(WK));) WK = Math.round(100 * (WK - iK)) / 100;
        return Math.max(1, WK)
      }))
    }

    function Ii(KK) {
      xw(document, KK, "ends");
      const wK = (0, Pi.j)(KK);
      return xw(document, KK, wK), (0, Ri.i)(KK, {
        inGame: !1
      }), wK
    }

    function Li(KK) {
      return "above" === Ii(KK)
    }

    function Hi(KK) {
      const wK = KK.querySelector(".TouchInventoryKey.ShopKey");
      return null !== wK && "1" === getComputedStyle(wK).getPropertyValue("--touch-shop-above").trim()
    }

    function Ni(KK, wK) {
      let {
        layout: iK,
        orientation: pK,
        viewport: AK,
        replicaKey: XK,
        joystickFixed: VK,
        newHud: rK = !1,
        busy: QK
      } = wK;
      const [WK, UK] = (0, aK.useState)(null), [vK, sK] = (0, aK.useState)({
        boxes: {},
        pieces: []
      }), [jK, tK] = (0, aK.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [RK, cK] = (0, aK.useState)("ends"), [PK, uK] = (0, aK.useState)(!1), [YK, qK] = (0, aK.useState)(!1), gK = (0, aK.useCallback)((KK => {
        uK(KK), KK && qK(!0)
      }), []), IK = iK.hudLayouts[pK].hudSafe;
      (0, aK.useLayoutEffect)((() => function(KK, wK) {
        const iK = KK.contentDocument;
        try {
          iK.open(), iK.write(ui), iK.close()
        } catch {
          const iK = () => {
            const pK = KK.contentDocument;
            "about:srcdoc" === (null === pK || void 0 === pK ? void 0 : pK.URL) && "complete" === pK.readyState && (KK.removeEventListener("load", iK), wK(pK))
          };
          return KK.addEventListener("load", iK), KK.srcdoc = ui, () => {
            KK.removeEventListener("load", iK)
          }
        }
        return wK(iK), () => {}
      }(KK.current, UK)), [KK]);
      const LK = (0, aK.useCallback)((() => {
          WK && ((0, Aw.t)(WK), function(KK) {
            const wK = KK.querySelector(`.${Lw.s}`),
              iK = wK ? `${wK.offsetHeight}px` : "",
              pK = KK.documentElement.style;
            pK.getPropertyValue(Lw.i) !== iK && pK.setProperty(Lw.i, iK)
          }(WK), sK(qi(WK)), tK(function(KK, wK) {
            const iK = Tw(KK),
              [pK, aK, AK, XK] = wK ? (0, Xw.E)(wK, window.innerWidth, window.innerHeight, iK) : iK;
            return {
              top: pK,
              right: aK,
              bottom: AK,
              left: XK
            }
          }(WK, IK)))
        }), [WK, IK]),
        HK = (0, aK.useCallback)((() => {
          WK && cK(Ii(WK))
        }), [WK]),
        hK = (0, aK.useRef)((() => {}));
      return hK.current = () => {
        HK(), QK() || LK()
      }, (0, aK.useLayoutEffect)((() => {
        if (WK) return Zw(document, WK, (() => {
          hK.current()
        }), gK)
      }), [WK, gK]), (0, aK.useLayoutEffect)(HK, [HK, AK]), (0, aK.useLayoutEffect)((() => {
        WK && (xw(document, WK, RK), Sw(document, WK, iK, pK, VK, rK), HK(), LK())
      }), [WK, iK, pK, RK, XK, VK, rK, AK, LK, HK]), (0, aK.useEffect)((() => {
        var KK;
        if (!WK) return;
        const wK = new ResizeObserver((() => {
          QK() || LK()
        }));
        for (const iK of WK.querySelectorAll(`[${eK.g}]`)) wK.observe(iK);
        return null === (KK = WK.fonts) || void 0 === KK || KK.ready.then(LK), () => {
          wK.disconnect()
        }
      }), [WK, LK, QK, XK]), {
        doc: WK,
        boxes: vK.boxes,
        pieces: vK.pieces,
        insets: jK,
        keysAbove: "above" === RK,
        ready: PK,
        settled: YK
      }
    }
    const bi = 250;

    function Ci(KK) {
      var wK;
      const {
        layout: iK,
        orientation: AK,
        selected: XK,
        onSelect: VK,
        onMove: QK,
        canMove: WK,
        actionButtons: UK,
        joystickFixed: vK,
        presence: sK,
        keyNames: jK,
        maxHeight: RK,
        apiRef: cK,
        newHud: PK
      } = KK, {
        t: uK
      } = (0, pK.C)(), YK = function() {
        const [KK, wK] = (0, TK.b)();
        return (0, aK.useMemo)((() => ({
          width: KK,
          height: wK
        })), [KK, wK])
      }(), gK = (null !== (wK = (0, tK.d)("maxAuraLevel")) && void 0 !== wK ? wK : 0) > 0, IK = iK.hudLayouts[AK], LK = (0, aK.useRef)(null), HK = (0, aK.useRef)(null), NK = (0, aK.useRef)(null), bK = (0, aK.useRef)(null), CK = (0, aK.useRef)(null), DK = (0, aK.useRef)(null), MK = (0, GK.d)(LK).width, dK = MK > 0 ? (0, EK.C)(MK, YK.width, YK.height, RK) : 0, fK = (0, aK.useRef)((() => !1)), oK = (0, aK.useCallback)((() => fK.current()), []), FK = `${UK}:${vK}:${gK}:${PK}`, {
        doc: ZK,
        boxes: xK,
        pieces: yK,
        insets: zK,
        keysAbove: SK,
        ready: mK,
        settled: Vw
      } = Ni(NK, {
        layout: iK,
        orientation: AK,
        viewport: YK,
        replicaKey: FK,
        joystickFixed: vK,
        newHud: PK,
        busy: oK
      }), rw = (0, aK.useCallback)((function(KK) {
        ZK && function(KK, wK, iK, pK, aK) {
          Sw(document, KK, wK, iK, pK, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === aK ? Li(KK) : ("bag" !== aK && "inventory" !== aK && "hotbar" !== aK || (0, ti.c)(KK), (0, ci.k)(KK))
        }(ZK, KK, AK, vK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, PK)
      }), [ZK, AK, vK, PK]), Qw = (0, aK.useCallback)((KK => {
        if (!ZK || !Vw) return null;
        rw(KK);
        const wK = Li(ZK),
          iK = function(KK, wK) {
            let {
              boxes: iK,
              pieces: pK,
              pairHome: aK
            } = KK;
            const AK = pK.find((KK => eK.l.has(KK.id)));
            if (!AK || !aK) return iK;
            const XK = (0, EK.b)(aK),
              VK = wK(AK.id),
              rK = nw(AK.box) / VK / 2,
              QK = (AK.box.bottom - AK.box.top) / VK / 2;
            return {
              ...iK,
              inventory: {
                left: XK.x - rK,
                top: XK.y - QK,
                right: XK.x + rK,
                bottom: XK.y + QK
              }
            }
          }(qi(ZK), (wK => (0, hK.D)(KK, AK, wK)[2]));
        return {
          boxes: iK,
          keysAbove: wK,
          shopAlone: Hi(ZK)
        }
      }), [ZK, Vw, rw, AK]), Ww = (0, aK.useRef)(null), Uw = (0, aK.useRef)(null), vw = (0, aK.useRef)(iK);
      vw.current = iK;
      const sw = (0, aK.useCallback)((() => {
        null !== Ww.current && (cancelAnimationFrame(Ww.current), Ww.current = null)
      }), []);
      (0, aK.useEffect)((() => sw), [iK, sw]);
      const jw = (0, aK.useRef)(-1 / 0),
        {
          lockable: tw
        } = KK,
        Rw = (0, aK.useCallback)((function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (rw(KK, wK), jw.current = performance.now(), !Vw || 0 === iK.hudLayouts[AK].hudLocked.length) return;
          const pK = iK;
          sw(), Ww.current = requestAnimationFrame((() => {
            var iK;
            if (Ww.current = null, vw.current !== pK) return;
            const aK = (null === (iK = Uw.current) || void 0 === iK ? void 0 : iK.from) === pK ? Uw.current.measured : Qw(pK);
            aK && (Uw.current = {
              from: pK,
              measured: aK
            }), rw(aK ? Ki(pK, KK, AK, YK, Qw, {
              canKeep: tw,
              passes: 1,
              before: aK
            }) : KK, wK)
          }))
        }), [rw, Vw, iK, AK, YK, Qw, tw, sw]),
        Pw = si({
          preview: (KK, wK) => {
            wK ? Rw((0, hK.sb)(iK, AK, KK, wK), KK) : (sw(), rw(iK, KK))
          },
          stageRef: HK,
          ringRef: bK,
          centreLineRef: CK,
          snapCentre: iK.hudSnapCentre,
          ready: Vw,
          measure: KK => {
            const wK = ZK && mK ? qi(ZK).boxes[KK] : void 0;
            return wK && (0, EK.j)(wK, YK.width, YK.height) ? wK : null
          },
          k: dK,
          viewport: YK,
          boxes: xK,
          pieces: yK,
          selected: XK,
          insets: zK,
          layout: IK,
          canMove: WK,
          onSelect: VK,
          onMove: (KK, wK, iK) => {
            sw(), QK(KK, wK, iK)
          },
          newHud: PK
        });
      (0, aK.useLayoutEffect)((() => {
        fK.current = Pw.busy
      }), [Pw.busy]);
      const uw = (0, aK.useRef)([]),
        Yw = (0, aK.useRef)(IK.hudElements);
      (0, aK.useEffect)((() => {
        for (const aK of Object.keys(IK.hudElements)) {
          var KK, wK, iK, pK;
          (null !== (KK = null === (wK = IK.hudElements[aK]) || void 0 === wK ? void 0 : wK[2]) && void 0 !== KK ? KK : 1) > (null !== (iK = null === (pK = Yw.current[aK]) || void 0 === pK ? void 0 : pK[2]) && void 0 !== iK ? iK : 1) && WK(aK) && !(0, Aw.q)(aK, IK.hudElements[aK], PK) && uw.current.push(...(0, eK.F)(aK, SK, WK))
        }
        Yw.current = IK.hudElements
      }), [IK.hudElements, WK, SK, PK]), (0, aK.useEffect)((() => {
        if (!mK) return;
        const KK = (0, EK.E)(YK.width, YK.height, zK);
        for (const iK of (0, eK.D)(uw.current.splice(0), xK, KK, WK)) {
          const pK = xK[iK];
          if (!pK || Pw.busy() || !(0, EK.j)(pK, YK.width, YK.height)) continue;
          const aK = (0, EK.H)(pK, KK);
          if (0 !== aK.x || 0 !== aK.y) {
            var wK;
            const [KK, pK] = null !== (wK = IK.hudElements[iK]) && void 0 !== wK ? wK : [0, 0];
            QK(iK, KK + aK.x / YK.width, pK + aK.y / YK.height, !0)
          }
        }
      }), [xK, mK]), (0, aK.useImperativeHandle)(cK, (() => ({
        setScale: (KK, wK) => {
          Rw((0, hK.sb)(iK, AK, KK, {
            scale: wK
          }))
        },
        setKeyStyle: KK => {
          rw({
            ...iK,
            ...KK
          })
        },
        keepLocks: (KK, wK) => (sw(), Ki(KK, wK, AK, YK, Qw, {
          canKeep: tw
        })),
        setSafe: KK => {
          const wK = (0, Xw.E)(KK, YK.width, YK.height, Tw(null !== ZK && void 0 !== ZK ? ZK : document));
          Rw((0, hK.zb)(iK, AK, KK)), DK.current && (DK.current.style.inset = wK.map((KK => KK * dK + "px")).join(" "))
        }
      })), [rw, Rw, Qw, sw, tw, ZK, iK, AK, YK, dK]);
      const qw = (0, hK.x)(IK.hudElements),
        gw = XK ? xK[XK] : void 0,
        Iw = XK ? (0, eK.v)(XK, UK, uK, jK) : "",
        Lw = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Hw = XK && gw ? function(KK, wK, iK, pK, aK, AK, XK) {
          var VK;
          let rK = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const QK = (wK.left + wK.right) / 2,
            WK = (wK.top + wK.bottom) / 2,
            UK = ([...iK].reduce(((KK, wK) => KK + (ww.test(wK) ? BK : nK)), 0) * XK + Kw) / aK,
            vK = lK * XK / aK,
            sK = iw / aK,
            jK = {
              Above: {
                left: QK - UK / 2,
                top: wK.top - sK - vK,
                right: QK + UK / 2,
                bottom: wK.top - sK
              },
              Below: {
                left: QK - UK / 2,
                top: wK.bottom + sK,
                right: QK + UK / 2,
                bottom: wK.bottom + sK + vK
              },
              Left: {
                left: wK.left - sK - UK,
                top: WK - vK / 2,
                right: wK.left - sK,
                bottom: WK + vK / 2
              },
              Right: {
                left: wK.right + sK,
                top: WK - vK / 2,
                right: wK.right + sK + UK,
                bottom: WK + vK / 2
              }
            },
            tK = (0, eK.o)(KK, rK),
            RK = pK.filter((iK => {
              let {
                id: pK,
                box: aK
              } = iK;
              return pK !== KK && !(tK.includes(pK) && aw(aK, wK))
            }));
          return null !== (VK = pw.find((KK => {
            const wK = jK[KK];
            return wK.left >= 0 && wK.top >= 0 && wK.right <= AK.width && wK.bottom <= AK.height && !RK.some((KK => {
              let {
                box: iK
              } = KK;
              return (0, EK.l)(wK, iK, 0)
            }))
          }))) && void 0 !== VK ? VK : null
        }(XK, gw, Iw, yK, dK, YK, Lw, PK) : null,
        hw = XK ? (0, kK.d)(XK, yK, IK, PK) : [],
        Nw = new Set((0, Aw.o)(IK.hudElements, PK)),
        bw = hw.join(),
        Jw = (0, aK.useRef)(KK.onReady);
      Jw.current = KK.onReady, (0, aK.useEffect)((() => {
        var KK;
        null === (KK = Jw.current) || void 0 === KK || KK.call(Jw, Vw)
      }), [Vw]);
      const Mw = (0, aK.useRef)(KK.onMeasured);
      (0, aK.useLayoutEffect)((() => {
        Mw.current = KK.onMeasured
      }));
      const Ow = (0, aK.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        dw = [Yi(yK), YK.width, YK.height, zK.top, zK.right, zK.bottom, zK.left, mK, FK].join("|");
      (0, aK.useEffect)((() => {
        const KK = bw ? bw.split(",") : [],
          wK = () => {
            var wK;
            null === (wK = Mw.current) || void 0 === wK || wK.call(Mw, xK, KK, Ow.current.caps)
          };
        let iK;
        const pK = () => {
          const KK = vw.current;
          if (!ZK || KK === Ow.current.layout && dw === Ow.current.input) return !1;
          const aK = jw.current + bi - performance.now();
          return KK === Ow.current.layout && (aK > 0 || oK()) ? (iK = setTimeout((() => {
            pK() && wK()
          }), Math.max(aK, bi / 4)), !1) : (Ow.current = {
            layout: KK,
            input: dw,
            caps: {
              hotbar: Ew(ZK, hK.n),
              cluster: gi(ZK, (0, EK.E)(YK.width, YK.height, zK), hK.n)
            }
          }, !0)
        };
        return pK(), wK(), () => {
          clearTimeout(iK)
        }
      }), [xK, bw, ZK, YK, zK, dw, oK]);
      const fw = KK => ({
        left: KK.left * dK,
        top: KK.top * dK,
        width: (KK.right - KK.left) * dK,
        height: (KK.bottom - KK.top) * dK
      });
      return (0, qK.jsx)("div", {
        ref: LK,
        className: "HudPreviewBox",
        style: {
          height: YK.height * dK
        },
        children: (0, qK.jsxs)("div", {
          ref: HK,
          className: "HudPreviewStage",
          style: {
            width: YK.width * dK,
            height: YK.height * dK
          },
          children: [(0, qK.jsx)("iframe", {
            ref: NK,
            className: "HudPreviewFrame",
            title: uK("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: YK.width,
              height: YK.height,
              transform: `scale(${dK})`
            }
          }), ZK && (0, JK.createPortal)((0, qK.jsx)(Cw, {
            presence: sK,
            portraitPhone: (0, Dw.s)(YK.width, YK.height),
            hidden: qw,
            actionButtons: UK,
            joystickFixed: vK,
            keysAbove: SK,
            auraBar: gK,
            moved: Nw,
            newHud: PK
          }), ZK.body), (0, qK.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Pw.handlers,
            ...ji.c,
            children: [(0, qK.jsx)("div", {
              ref: DK,
              className: "HudPreviewSafeZone",
              style: {
                top: zK.top * dK,
                right: zK.right * dK,
                bottom: zK.bottom * dK,
                left: zK.left * dK
              }
            }), yK.map(((KK, wK) => {
              let {
                id: iK,
                box: pK
              } = KK;
              return (0, qK.jsx)("div", {
                className: "HudPreviewHandle",
                style: fw((0, EK.s)(pK, ii / dK))
              }, `${iK}:${wK}`)
            })), IK.hudLocked.filter((KK => !(0, Aw.j)(KK, PK))).map((KK => {
              const wK = xK[KK];
              return wK && (0, qK.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: wK.right * dK,
                  top: wK.top * dK
                },
                children: (0, qK.jsx)(OK.b, {
                  name: "lock"
                })
              }, KK)
            })), (0, qK.jsx)("div", {
              ref: CK,
              className: "HudPreviewCentreLine",
              style: {
                left: YK.width / 2 * dK
              }
            }), XK && gw && (0, qK.jsx)("div", {
              ref: bK,
              className: rK()("HudPreviewRing", {
                Fixed: !WK(XK),
                Overlap: hw.length > 0
              }),
              style: fw(gw),
              children: Hw && (0, qK.jsx)("span", {
                className: rK()("HudPreviewRingLabel", Hw),
                children: Iw
              })
            })]
          })]
        })
      })
    }
    var Di = iK(6367),
      Ji = iK(1969);
    const Mi = "hudFullScreen";

    function Oi(KK) {
      let {
        onClose: wK,
        onUndo: iK,
        undoSteps: AK,
        closePopup: XK,
        children: VK,
        ...QK
      } = KK;
      const {
        t: UK
      } = (0, pK.C)(), vK = (0, aK.useRef)(null);
      (0, mK.m)("popup", vK, wK),
      function(KK) {
        const wK = (0, aK.useRef)(KK);
        wK.current = KK, (0, aK.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Mi]: !0
          }, "");
          let KK = !1;
          const iK = () => {
            KK = !0, wK.current()
          };
          return window.addEventListener("popstate", iK), () => {
            var wK;
            window.removeEventListener("popstate", iK), !KK && null !== (wK = window.history.state) && void 0 !== wK && wK[Mi] && window.history.back()
          }
        }), [])
      }(wK), (0, aK.useEffect)((() => {
        function KK(KK) {
          if ("Escape" === KK.key) {
            if (KK.stopPropagation(), KK.repeat) return;
            (null !== XK && void 0 !== XK ? XK : wK)()
          }
        }
        return window.addEventListener("keydown", KK, !0), () => {
          window.removeEventListener("keydown", KK, !0)
        }
      }), [wK, XK]);
      const [sK, jK] = (0, aK.useState)(!1), {
        onReady: tK
      } = QK, RK = (0, aK.useCallback)((KK => {
        jK(KK), null === tK || void 0 === tK || tK(KK)
      }), [tK]), cK = (0, aK.useRef)(null), PK = (0, aK.useRef)(null);
      (0, Di.c)(cK, !sK), (0, Di.c)(PK, !sK);
      const uK = (0, aK.useRef)(null),
        YK = (0, GK.d)(uK).height;
      return (0, JK.createPortal)((0, qK.jsxs)("div", {
        ref: vK,
        className: rK()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === QK.orientation
        }),
        children: [(0, qK.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, qK.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, qK.jsx)("div", {
              ref: cK,
              children: (0, qK.jsx)(WK._, {
                className: "HudEditorUndo",
                disabled: 0 === AK,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: iK,
                children: UK("hudLayout:undo")
              })
            }), (0, qK.jsx)(WK.f, {
              className: "HudEditorDone",
              onClick: wK,
              padDefaultFocus: !0,
              children: UK("hudLayout:done")
            })]
          }), (0, qK.jsx)("div", {
            ref: PK,
            className: "HudEditorScroll",
            children: VK
          })]
        }), (0, qK.jsx)("div", {
          ref: uK,
          className: "HudEditorStage",
          children: YK > 0 && (0, qK.jsx)(Ci, {
            ...QK,
            maxHeight: YK,
            onReady: RK
          })
        })]
      }), (0, Ji.f)())
    }
    var di = iK(13924);
    const fi = [{
        colour: iK(5075).d,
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
      ei = 250;

    function oi(KK) {
      let {
        colour: wK,
        previewApi: iK,
        flushRef: AK
      } = KK;
      const {
        t: XK
      } = (0, pK.C)(), [VK, rK] = (0, aK.useState)(null), QK = (0, aK.useRef)(null), WK = (0, aK.useRef)(), UK = (0, aK.useRef)(!1), vK = (0, aK.useCallback)((() => {
        clearTimeout(WK.current), null !== QK.current && ((0, hK.db)(QK.current), QK.current = null)
      }), []);
      (0, aK.useEffect)((() => vK), [vK]);
      const sK = (0, aK.useCallback)((() => {
        vK(), rK(null)
      }), [vK]);
      return (0, aK.useImperativeHandle)(AK, (() => sK), [sK]), (0, qK.jsx)(di.b, {
        label: XK("hudLayout:keyColour"),
        value: null !== VK && void 0 !== VK ? VK : wK,
        swatches: fi.map((KK => ({
          colour: KK.colour,
          label: XK(`hudLayout:keyColour_${KK.name}`)
        }))),
        customLabel: XK("hudLayout:keyColourCustom"),
        onChange: KK => {
          var wK;
          QK.current = KK, rK(KK), null === (wK = iK.current) || void 0 === wK || wK.setKeyStyle({
            hudKeyColour: KK
          }), clearTimeout(WK.current), WK.current = setTimeout(sK, ei), UK.current || (UK.current = !0, (0, LK.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Fi = ".HudEditorScroll",
      Zi = 150,
      xi = 1500;
    const yi = KK => `${Math.round(100*KK)}%`;

    function zi(KK) {
      let {
        info: wK,
        tuple: iK,
        props: aK
      } = KK;
      const {
        t: AK
      } = (0, pK.C)();
      return (0, qK.jsx)(jK.d, {
        name: AK("hudLayout:size"),
        min: hK.k,
        max: hK.j,
        step: hK.n,
        initValue: iK[2],
        disabled: aK.locked.has(wK.id),
        selectableMax: aK.scaleCaps[wK.id],
        cappedNote: AK("hudLayout:sizeCapped"),
        format: yi,
        onChange: KK => {
          aK.onScalePreview(wK.id, KK)
        },
        onChangeComplete: KK => {
          aK.onScale(wK.id, KK)
        }
      })
    }

    function Si(KK) {
      const {
        t: wK
      } = (0, pK.C)(), {
        present: iK,
        elements: AK,
        selected: XK,
        onSelect: VK,
        onHidden: QK,
        onReset: WK,
        note: UK,
        actionButtons: vK,
        keyNames: sK,
        locked: jK,
        lockable: tK,
        onLocked: RK
      } = KK, {
        rowIconsOpen: cK,
        onRowIconsOpen: PK,
        newHud: uK = !1
      } = KK, YK = (0, aK.useRef)(null), gK = null !== XK && (cK || !(0, hK.P)(XK, uK));
      return (0, aK.useEffect)((() => {
        var KK;
        const wK = XK ? null === (KK = YK.current) || void 0 === KK ? void 0 : KK.querySelector(`[data-hud-row="${XK}"]`) : null;
        if (!wK) return;
        const iK = wK.closest(Fi),
          pK = performance.now();
        let aK = null;
        const AK = () => {
            clearInterval(rK), null === iK || void 0 === iK || iK.removeEventListener("scroll", VK)
          },
          VK = () => {
            Qi() || AK()
          },
          rK = setInterval((() => {
            const KK = performance.now();
            KK - pK > xi ? AK() : Qi() ? aK = null : null === aK ? aK = KK : KK - aK >= Zi && (AK(), function(KK) {
              const wK = KK.closest(Fi);
              if (!wK) return;
              const {
                top: iK,
                bottom: pK
              } = wK.getBoundingClientRect(), aK = iK + 8, AK = pK - 8, XK = KK.getBoundingClientRect();
              XK.top < aK ? wK.scrollBy({
                top: XK.top - aK,
                behavior: "smooth"
              }) : XK.bottom > AK && wK.scrollBy({
                top: Math.min(XK.bottom - AK, XK.top - aK),
                behavior: "smooth"
              })
            }(wK))
          }), 50);
        return null === iK || void 0 === iK || iK.addEventListener("scroll", VK, {
          passive: !0
        }), AK
      }), [XK, gK]), (0, qK.jsx)("div", {
        ref: YK,
        className: "SettingBoxGroup HudElementList",
        children: (0, eK.p)(uK).filter((KK => iK.has(KK.id) && (cK || !(0, hK.P)(KK.id, uK)))).map((iK => {
          const pK = (0, hK.E)(AK, iK.id),
            aK = (0, hK.z)(AK, iK.id),
            YK = iK.id === XK,
            gK = UK(iK.id, YK);
          return (0, qK.jsxs)("div", {
            "data-hud-row": iK.id,
            className: rK()("SettingBox HudElementRow", {
              Open: YK,
              Hidden: aK,
              Child: void 0 !== iK.parent,
              Grandchild: (0, eK.o)(iK.id, uK).length > 1
            }),
            children: [(0, qK.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, qK.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": YK,
                onClick: () => {
                  VK(iK.id)
                },
                children: (0, qK.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, eK.v)(iK.id, vK, wK, sK), 1 !== pK[2] && !YK && (0, qK.jsxs)(qK.Fragment, {
                    children: [" ", (0, qK.jsx)("span", {
                      className: "HudElementRowSize",
                      children: yi(pK[2])
                    })]
                  }), " ", (0, qK.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, qK.jsx)(xK, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: iK.id,
                actionButtons: vK,
                keyNames: sK,
                locked: jK.has(iK.id),
                lockable: tK(iK.id),
                onLocked: RK
              }), (0, hK.S)(iK.id) && (0, qK.jsx)(yK, {
                className: "HudElementRowIcon",
                open: cK,
                name: (0, eK.v)(iK.id, vK, wK, sK),
                onToggle: PK
              }), !(0, hK.S)(iK.id) && (0, qK.jsx)(FK, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: iK.id,
                elements: AK,
                actionButtons: vK,
                keyNames: sK,
                onHidden: QK
              }), (0, qK.jsx)(ZK, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: jK.has(iK.id),
                sizeOnly: (0, Aw.j)(iK.id, uK),
                id: iK.id,
                elements: AK,
                actionButtons: vK,
                keyNames: sK,
                onReset: WK
              })]
            }), YK && (0, qK.jsx)(zi, {
              info: iK,
              tuple: pK,
              props: KK
            }), gK && (0, qK.jsx)("div", {
              className: "HudElementNote",
              children: gK
            })]
          }, iK.id)
        }))
      })
    }
    var mi = iK(7581);
    const Ti = 2,
      Gi = KK => {
        const wK = Xw.w * ("sides" === KK ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(wK / Ti) * Ti)
      };

    function Ei(KK, wK, iK) {
      const [pK, aK, AK, XK] = KK;
      return "sides" === wK ? [pK, iK, AK, iK] : [iK, aK, iK, XK]
    }
    const ki = [null, null, null, null],
      li = KK => `${KK}px`;

    function ni(KK) {
      let {
        safe: wK,
        onPreview: iK,
        onCommit: AK
      } = KK;
      const {
        t: XK
      } = (0, pK.C)(), VK = (0, Xw.E)(null !== wK && void 0 !== wK ? wK : ki, window.innerWidth, window.innerHeight, Tw(document).map(Math.round)), rK = (0, aK.useRef)(null !== wK && void 0 !== wK ? wK : ki);
      rK.current = null !== wK && void 0 !== wK ? wK : ki;
      const QK = KK => {
        const wK = Math.min(Gi(KK), "sides" === KK ? Math.max(VK[1], VK[3]) : Math.max(VK[0], VK[2]));
        return (0, qK.jsx)(jK.d, {
          name: XK("sides" === KK ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Gi(KK),
          step: Ti,
          initValue: wK,
          format: li,
          onChange: wK => {
            iK(Ei(rK.current, KK, wK))
          },
          onChangeComplete: pK => {
            if (pK === wK) return void iK(rK.current);
            const aK = Ei(rK.current, KK, pK);
            rK.current = aK, AK(aK), (0, LK.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: KK
            })
          }
        })
      };
      return (0, qK.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, qK.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, qK.jsx)("div", {
            children: XK("hudLayout:safeZone")
          }), (0, qK.jsx)(WK._, {
            active: null === wK,
            pressed: null === wK,
            onClick: () => {
              AK(null)
            },
            children: XK("hudLayout:safeZoneAuto")
          })]
        }), QK("sides"), QK("ends")]
      })
    }
    const Bi = 50;
    const Kp = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function wp(KK) {
      let {
        onClose: wK
      } = KK;
      const {
        t: iK
      } = (0, pK.C)(), AK = (0, hK.pb)(), {
        clientEscMenuOptions: XK
      } = (0, UK.t)(["clientEscMenuOptions"]), VK = (0, NK.g)(), rK = XK.experimentalNewHud, QK = AK.hudLayouts[VK], [vK, sK] = (0, aK.useState)(null), {
        rowIconsOpen: tK,
        onRowIconsOpen: RK,
        select: cK
      } = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [pK, AK] = (0, aK.useState)((() => (0, hK.Z)(iK).some((wK => void 0 !== KK.hudElements[wK] || KK.hudLocked.includes(wK))))), XK = (0, aK.useCallback)((KK => {
          wK(KK), (0, hK.P)(KK, iK) && AK(!0)
        }), [wK, iK]);
        return {
          rowIconsOpen: pK,
          onRowIconsOpen: AK,
          select: XK
        }
      }(QK, sK, rK), [PK, uK] = (0, aK.useState)([]), [YK, gK] = (0, aK.useState)(null), [IK, HK] = function() {
        const [KK, wK] = (0, aK.useState)({}), iK = (0, aK.useCallback)((KK => {
          wK((wK => [...new Set([...Object.keys(wK), ...Object.keys(KK)])].every((iK => wK[iK] === KK[iK])) ? wK : KK))
        }), []);
        return [KK, iK]
      }(), bK = (0, aK.useCallback)(((KK, wK, iK) => {
        uK(wK), HK(iK);
        const pK = Object.keys(KK);
        gK((KK => (null === KK || void 0 === KK ? void 0 : KK.size) === pK.length && pK.every((wK => KK.has(wK))) ? KK : new Set(pK)))
      }), [HK]), {
        gameState: CK
      } = (0, UK.t)(["gameState"]), [DK] = (0, aK.useState)((() => "inGame" === CK ? (0, Ww.w)(document) : Ww.e)), JK = (0, aK.useRef)(null), MK = (0, mi.u)(XK.joystickMode), dK = XK.touchActionButtons, fK = (0, aK.useMemo)((() => (0, Ww.s)(DK, dK)), [DK, dK]), oK = (0, aK.useMemo)((() => new Set((0, Ww.q)(DK, dK).map((KK => Ww.g[KK])))), [DK, dK]);
      (0, aK.useEffect)((() => {
        (0, LK.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const FK = function(KK, wK) {
          const iK = (0, aK.useRef)([]),
            pK = (0, aK.useRef)(KK),
            [AK, XK] = (0, aK.useState)(0),
            VK = (0, aK.useCallback)((KK => {
              KK !== pK.current && (iK.current.push(pK.current), iK.current.length > Bi && iK.current.shift(), pK.current = KK, XK(iK.current.length))
            }), []);
          (0, aK.useEffect)((() => {
            VK((0, hK.t)())
          }), [KK, VK]), (0, aK.useEffect)((() => {
            iK.current = [], XK(0)
          }), [wK]);
          const rK = (0, aK.useCallback)((KK => {
            VK((0, hK.t)()), KK() && (pK.current = (0, hK.t)())
          }), [VK]);
          return {
            steps: AK,
            onUndo: (0, aK.useCallback)((() => {
              VK((0, hK.t)());
              const KK = iK.current.pop();
              XK(iK.current.length), KK && rK((() => (0, hK.mb)(KK)))
            }), [VK, rK]),
            amend: rK
          }
        }(AK, VK),
        ZK = (0, aK.useRef)(null),
        [xK, yK] = (0, aK.useState)(!1),
        zK = (0, aK.useCallback)((() => {
          yK(!1)
        }), []),
        mK = (0, aK.useMemo)((() => new Set(QK.hudLocked.filter((KK => !(0, Aw.j)(KK, rK))))), [QK.hudLocked, rK]),
        TK = KK => {
          var wK, iK;
          const pK = (0, hK.t)(),
            aK = KK(pK);
          return (0, hK.mb)(null !== (wK = null === (iK = JK.current) || void 0 === iK ? void 0 : iK.keepLocks(pK, aK)) && void 0 !== wK ? wK : aK)
        },
        GK = (KK, wK) => TK((iK => (0, hK.sb)(iK, VK, KK, wK))),
        EK = KK => ("joystick" !== KK || MK) && !(0, Aw.q)(KK, QK.hudElements[KK], rK),
        kK = KK => ("joystick" !== KK || MK) && !mK.has(KK) && !(0, Aw.j)(KK, rK),
        lK = new Set((0, eK.p)(rK).map((KK => KK.id)).filter((KK => {
          const wK = hK.A[KK].hiddenByDefault && !(0, Ww.o)(DK, KK);
          return null === YK || YK.has(KK) || (0, hK.z)(QK.hudElements, KK) && !wK
        }))),
        nK = {
          present: lK,
          actionButtons: dK,
          keyNames: fK,
          scaleCaps: IK,
          elements: QK.hudElements,
          selected: vK,
          onSelect: cK,
          rowIconsOpen: tK,
          onRowIconsOpen: RK,
          newHud: rK,
          onScalePreview: (KK, wK) => {
            var iK;
            null === (iK = JK.current) || void 0 === iK || iK.setScale(KK, wK)
          },
          onScale: (KK, wK) => {
            GK(KK, {
              scale: wK
            }), (0, LK.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${KK}`
            })
          },
          onHidden: (KK, wK) => {
            GK(KK, {
              hidden: wK
            }), (0, LK.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${wK?"hide":"show"}:${KK}`
            })
          },
          onReset: KK => {
            GK(KK, (0, Aw.j)(KK, rK) ? {
              scale: 1
            } : hK.b)
          },
          locked: mK,
          lockable: EK,
          onLocked: (KK, wK) => {
            TK((iK => (0, hK.vb)(iK, VK, KK, wK)))
          },
          note: (KK, wK) => {
            const pK = wK && PK.length > 0 ? (0, qK.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, qK.jsx)(OK.b, {
                name: "triangle-exclamation"
              }), iK("hudLayout:overlapsNote", {
                names: (0, eK.t)(PK, dK, iK, fK)
              })]
            }) : null;
            if (wK && function(KK, wK) {
                return "joystick" === KK && !wK
              }(KK, MK)) return (0, qK.jsxs)(qK.Fragment, {
              children: [pK, (0, qK.jsx)("span", {
                children: iK("hudLayout:floatingJoystickNote")
              }), (0, qK.jsx)(SK, {})]
            });
            if (pK) return pK;
            const aK = wK && mK.has(KK) ? iK("hudLayout:lockedNote") : null,
              AK = wK && oK.has(KK) ? iK("hudLayout:contextSlotNote") : null;
            if (aK || AK) return (0, qK.jsxs)(qK.Fragment, {
              children: [aK && (0, qK.jsx)("span", {
                children: aK
              }), AK && (0, qK.jsx)("span", {
                children: AK
              })]
            });
            if (wK && (0, Aw.q)(KK, QK.hudElements[KK], rK) && kK(KK)) return iK("hudLayout:rowIconNote");
            const XK = (0, Aw.j)(KK, rK) ? "hudLayout:menuKeyNote" : Kp[KK];
            return wK && XK ? iK(XK) : (0, eK.z)(KK) && (0, hK.z)(QK.hudElements, KK) ? iK("hudLayout:inventoryHiddenNote", {
              name: (0, eK.v)(KK, dK, iK, fK)
            }) : null
          }
        };
      return (0, qK.jsxs)(Oi, {
        layout: AK,
        orientation: VK,
        selected: vK,
        onSelect: cK,
        onMove: function(KK, wK, iK) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? FK.amend((() => GK(KK, {
            dx: wK,
            dy: iK
          }))) : (GK(KK, {
            dx: wK,
            dy: iK
          }), (0, LK.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${KK}`
          }))
        },
        canMove: kK,
        actionButtons: dK,
        joystickFixed: MK,
        presence: DK,
        keyNames: fK,
        apiRef: JK,
        onMeasured: bK,
        lockable: EK,
        newHud: rK,
        onClose: wK,
        onUndo: () => {
          var KK;
          null === (KK = ZK.current) || void 0 === KK || KK.call(ZK), FK.onUndo()
        },
        undoSteps: FK.steps,
        closePopup: xK ? zK : null,
        children: [(0, qK.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, qK.jsx)("div", {
            className: "HudLayoutHint",
            children: iK("hudLayout:editorHint")
          }), (0, qK.jsx)("div", {
            className: "HudLayoutOrientation",
            children: iK("landscape" === VK ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, qK.jsx)(Si, {
            ...nK
          }), (0, qK.jsx)("div", {
            className: "HudLayoutHeading",
            children: iK("hudLayout:lookHeading")
          }), (0, qK.jsx)(oi, {
            colour: AK.hudKeyColour,
            flushRef: ZK,
            previewApi: JK
          }), (0, qK.jsx)(jK.d, {
            name: iK("hudLayout:opacity"),
            min: hK.f,
            max: 1,
            step: .05,
            initValue: AK.hudKeyOpacity,
            format: KK => `${Math.round(100*KK)}%`,
            circleInfoText: iK("hudLayout:opacityInfo"),
            onChange: KK => {
              var wK;
              null === (wK = JK.current) || void 0 === wK || wK.setKeyStyle({
                hudKeyOpacity: KK
              })
            },
            onChangeComplete: KK => {
              (0, hK.hb)(KK), (0, LK.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, qK.jsx)(jK.c, {
            label: iK("hudLayout:shape"),
            options: hK.J.map((KK => ({
              value: KK,
              label: iK(`hudLayout:shape_${KK}`)
            }))),
            value: AK.hudShape,
            onChange: KK => {
              TK((wK => ({
                ...wK,
                hudShape: KK
              }))), (0, LK.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: KK
              })
            }
          }), (0, qK.jsx)("div", {
            className: "HudLayoutHeading",
            children: iK("hudLayout:layoutHeading")
          }), (0, qK.jsx)(ni, {
            safe: QK.hudSafe,
            onCommit: KK => {
              TK((wK => (0, hK.zb)(wK, VK, KK)))
            },
            onPreview: KK => {
              var wK;
              null === (wK = JK.current) || void 0 === wK || wK.setSafe(KK)
            }
          }), (0, qK.jsx)(jK.b, {
            label: iK("hudLayout:snapCentre"),
            checked: AK.hudSnapCentre,
            onClick: KK => {
              (0, hK.kb)(KK)
            },
            circleInfoText: iK("hudLayout:snapCentreInfo")
          }), (0, qK.jsx)(WK.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              yK(!0)
            },
            children: iK("hudLayout:resetAll")
          })]
        }), xK && (0, qK.jsx)(ip, {
          close: zK
        })]
      })
    }

    function ip(KK) {
      let {
        close: wK
      } = KK;
      return (0, JK.createPortal)((0, qK.jsx)(dK.c, {
        close: wK,
        disableExitButton: !0,
        body: (0, qK.jsx)(dK.j, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              wK(), (0, hK.Y)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: wK
          }
        })
      }), (0, Ji.f)())
    }

    function pp() {
      const {
        t: KK
      } = (0, pK.C)(), [wK, iK] = (0, aK.useState)(!1), AK = (0, aK.useCallback)((() => {
        iK(!1)
      }), []);
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(MK.b, {
          icon: "arrows-up-down-left-right",
          title: KK("hudLayout:title"),
          sub: KK("hudLayout:entrySub"),
          onClick: () => {
            iK(!0)
          }
        }), wK && (0, qK.jsx)(wp, {
          onClose: AK
        })]
      })
    }

    function ap() {
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(pp, {}), (0, qK.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, qK.jsx)(bK, {}), (0, qK.jsx)(IK, {}), (0, qK.jsx)(uK.e, {}), (0, qK.jsx)(DK, {})]
        })]
      })
    }
    var Ap = iK(13793),
      Xp = iK(13785),
      Vp = iK(2337);

    function rp() {
      const {
        t: KK
      } = (0, pK.C)(), wK = (0, Ap.p)(), iK = Xp.i.filter((KK => void 0 !== wK[KK])).length;
      return (0, qK.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, qK.jsxs)(vp, {
          title: KK("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Xp.i.map(((KK, iK) => (0, qK.jsx)(Qp, {
            phraseKey: KK,
            number: iK + 1,
            custom: wK[KK]
          }, KK))), iK > 1 && (0, qK.jsx)(WK.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: Ap.f,
            children: KK("quickChat:resetAll")
          })]
        })
      })
    }

    function Qp(KK) {
      let {
        phraseKey: wK,
        number: iK,
        custom: AK
      } = KK;
      const {
        t: XK
      } = (0, pK.C)(), VK = XK(wK), rK = null !== AK && void 0 !== AK ? AK : VK, UK = (0, aK.useRef)(null);
      return (0, aK.useEffect)((() => {
        const KK = UK.current;
        return () => {
          var iK;
          KK && (null !== (iK = (0, Ap.c)()[wK]) && void 0 !== iK ? iK : VK) === rK && (0, Ap.n)(wK, KK.value, VK)
        }
      }), [wK, VK, rK]), (0, qK.jsxs)(QK.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, qK.jsx)(Vp.d, {
          domRef: UK,
          className: "QuickChatPhraseInput",
          defaultValue: rK,
          maxLength: rw.tc,
          ariaLabel: XK("quickChat:phraseNumber", {
            number: iK
          }),
          onEnter: () => {
            var KK;
            null === (KK = UK.current) || void 0 === KK || KK.blur()
          },
          onBlur: () => {
            var KK;
            const iK = UK.current;
            iK && ((0, Ap.n)(wK, iK.value, VK), iK.value = null !== (KK = (0, Ap.c)()[wK]) && void 0 !== KK ? KK : VK)
          }
        }, rK), (0, qK.jsx)(WK._, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === AK,
          ariaLabel: XK("quickChat:resetPhrase", {
            number: iK
          }),
          onClick: () => {
            (0, Ap.j)(wK)
          },
          children: (0, qK.jsx)(OK.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Wp = iK(7489);

    function Up() {
      const {
        t: KK
      } = (0, pK.C)(), {
        isTouchScreen: wK,
        clientEscMenuOptions: iK,
        gameState: XK
      } = (0, UK.t)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), VK = (0, tK.h)("ezBridging"), rK = (0, tK.h)("ezTowering"), QK = "inGame" !== XK || !0 === VK, RK = "inGame" !== XK || !0 === rK, [, cK] = (0, aK.useReducer)((KK => KK + 1), 0), uK = (0, PK.e)(), [YK, gK] = (0, aK.useState)(Wp.h);
      return (0, qK.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [uK && (0, qK.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, qK.jsx)("div", {
            children: KK("controller:settingsControlsNote")
          }), (0, qK.jsx)(WK._, {
            onClick: () => {
              UK.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: KK("controller:settingsOpenController")
          })]
        }), (0, vK.isTouchscreen)() && !(0, vK.isMobile)() && (0, qK.jsx)(jK.b, {
          label: KK("settingsMenu:useTouchControls"),
          checked: YK,
          onClick: KK => {
            (0, Wp.e)(KK), gK(KK)
          }
        }), wK && (0, qK.jsx)(ap, {}), "mouseOnly" !== (0, sK.b)() && (0, qK.jsx)(jK.d, {
          name: KK("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: iK.touchscreenSensitivity,
          onChange: KK => {
            UK.e.setClientEscMenuOptions({
              touchscreenSensitivity: KK
            })
          }
        }), !(0, vK.isMobile)() && (0, qK.jsx)(jK.d, {
          name: KK("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: iK.mouseSensitivity,
          onChange: KK => {
            UK.e.setClientEscMenuOptions({
              mouseSensitivity: KK
            })
          }
        }), (0, qK.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [QK && (0, qK.jsx)(jK.b, {
            label: KK("settingsMenu:ezBridging"),
            checked: iK.ezBridging,
            onClick: KK => {
              UK.e.setClientEscMenuOptions({
                ezBridging: KK
              })
            },
            circleInfoText: KK("settingsMenu:ezBridgingInfo")
          }), RK && (0, qK.jsx)(jK.b, {
            label: KK("settingsMenu:ezTowering"),
            checked: iK.ezTowering,
            onClick: KK => {
              UK.e.setClientEscMenuOptions({
                ezTowering: KK
              })
            },
            circleInfoText: KK("settingsMenu:ezToweringInfo")
          }), (0, qK.jsx)(jK.b, {
            label: KK("settingsMenu:disableBunnyHopping"),
            checked: iK.disableBunnyHopping,
            onClick: KK => {
              UK.e.setClientEscMenuOptions({
                disableBunnyHopping: KK
              })
            }
          }), (0, qK.jsx)(jK.b, {
            label: KK("settingsMenu:crouchToggle"),
            checked: iK.crouchIsToggle,
            onClick: KK => {
              UK.e.setClientEscMenuOptions({
                crouchIsToggle: KK
              })
            },
            circleInfoText: KK("settingsMenu:crouchToggleInfo")
          }), (0, qK.jsx)(jK.b, {
            label: KK("settingsMenu:hideUiToggle"),
            checked: iK.hideUiIsToggle,
            onClick: KK => {
              UK.e.setClientEscMenuOptions({
                hideUiIsToggle: KK
              })
            },
            circleInfoText: KK("settingsMenu:hideUiToggleInfo")
          })]
        }), (wK || uK) && (0, qK.jsx)(rp, {}), !(0, vK.isMobile)() && (0, qK.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, qK.jsx)("div", {
            className: "SliderText",
            children: KK("settingsMenu:keyBindings")
          }), AK.g.map((wK => (0, qK.jsx)(vp, {
            title: KK(wK.name.translationKey, wK.name.params),
            defaultOpen: AK.i.has(wK.id),
            children: wK.actions.map((KK => (0, qK.jsx)(sp, {
              noaAction: KK,
              forceUpdate: cK,
              clashesWith: wK.clashesWith,
              showPadGlyph: uK
            }, KK)))
          }, wK.name.translationKey))), (0, qK.jsx)(WK.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, AK.H)(), cK()
            },
            children: KK("controls:resetBindings")
          })]
        })]
      })
    }

    function vp(KK) {
      let {
        title: wK,
        defaultOpen: iK,
        children: pK
      } = KK;
      const [AK, XK] = (0, aK.useState)(iK);
      return (0, qK.jsxs)("div", {
        className: rK()("ControlsSection", {
          Collapsed: !AK
        }),
        children: [(0, qK.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            XK(!AK)
          },
          children: [(0, qK.jsx)("div", {
            className: "ControlsSectionTitle",
            children: wK
          }), (0, qK.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), AK && (0, qK.jsx)("div", {
          className: "ControlsSectionRows",
          children: pK
        })]
      })
    }

    function sp(KK) {
      let {
        noaAction: wK,
        forceUpdate: iK,
        clashesWith: VK,
        showPadGlyph: UK
      } = KK;
      const {
        t: vK
      } = (0, pK.C)(), sK = (0, cK.e)(wK), [jK, tK] = (0, aK.useState)(!1), [PK, uK] = (0, aK.useState)("controls:clickToEnterNewBinding"), [YK, gK] = (0, aK.useState)(null), [IK, LK] = (0, aK.useState)(null), HK = (0, aK.useRef)(null);
      (0, aK.useEffect)((() => {
        jK && HK.current && HK.current.focus()
      }), [jK]);
      const hK = AK.A[wK].filter((KK => XK.k[KK]));
      let NK = null;
      const bK = [],
        CK = VK.flatMap((KK => {
          var wK, iK;
          return null !== (wK = null === (iK = AK.g.find((wK => wK.id === KK))) || void 0 === iK ? void 0 : iK.actions) && void 0 !== wK ? wK : []
        }));
      for (const pK of CK) {
        if (pK === wK) continue;
        const KK = AK.A[pK];
        for (const wK of KK) hK.includes(wK) && bK.push(vK(AK.B[pK].translationKey, AK.B[pK].params))
      }
      bK.length > 0 && (NK = vK("controls:sharedBindingsWarning") + " ", NK += bK.join(", "));
      const DK = () => {
          tK(!1), gK(null), uK("controls:clickToEnterNewBinding"), LK(null)
        },
        JK = () => "BindingInput_" + wK;
      return (0, qK.jsxs)(QK.d, {
        level: 3,
        surface: "panel",
        className: rK()("ControlRow", {
          WarningBorder: null !== NK
        }),
        children: [(0, qK.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, qK.jsxs)("div", {
            className: "ControlName",
            children: [vK(AK.B[wK].translationKey, AK.B[wK].params), UK && sK && (0, qK.jsx)(RK.c, {
              glyph: sK,
              className: "ControlPadGlyph"
            })]
          }), (0, qK.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, qK.jsxs)("div", {
              className: "ControlBindingsList",
              children: [hK.map((KK => (0, qK.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, qK.jsx)("div", {
                  children: (0, AK.n)(KK)
                }), (0, qK.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const pK = (0, AK.D)(wK, KK);
                    pK.isError() ? LK(pK.asError().message) : LK(null), iK()
                  },
                  children: "\xd7"
                })]
              }, KK))), !jK && (0, qK.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  tK(!0), LK(null)
                },
                children: (0, qK.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), jK && (0, qK.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, qK.jsxs)("div", {
                className: "InputContainer",
                children: [(0, qK.jsx)("div", {
                  className: "InputOverlay",
                  children: YK ? (0, AK.n)(YK) : (0, qK.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: vK(PK)
                  })
                }), (0, qK.jsx)("input", {
                  ref: HK,
                  id: JK(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: KK => {
                    if ("Escape" === KK.code) return DK(), KK.preventDefault(), void KK.stopPropagation();
                    const wK = KK.code;
                    XK.e.includes(wK) ? (LK(null), gK(wK)) : (LK("controls:keyIsReserved"), gK(null)), KK.preventDefault(), KK.stopPropagation()
                  },
                  onMouseDown: KK => {
                    const wK = "Mouse" + (KK.button + 1);
                    document.activeElement && document.activeElement.id === JK() ? XK.e.includes(wK) ? (LK(null), gK(wK)) : (LK("controls:keyIsReserved"), gK(null)) : uK("controls:enterNewBinding"), KK.stopPropagation()
                  },
                  onBlur: () => {
                    uK("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, qK.jsx)(WK.f, {
                onPointerDown: KK => {
                  KK.preventDefault()
                },
                onClick: () => {
                  (0, AK.e)(wK, YK), iK(), DK()
                },
                className: "ControlBindingAddButton",
                disabled: null === YK,
                children: vK("general:add")
              }), (0, qK.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  DK()
                },
                children: "\xd7"
              })]
            }), IK && (0, qK.jsx)("div", {
              className: "ControlBindingError",
              children: vK(IK)
            })]
          })]
        }), NK && (0, qK.jsx)("div", {
          className: "ControlRowWarning",
          children: NK
        })]
      })
    }
  },
  13921: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(59),
      aK = iK(1884),
      AK = iK(1368);
    const XK = (0, pK.forwardRef)((function(KK, wK) {
      let {
        icon: iK,
        title: pK,
        sub: XK,
        expanded: VK,
        onClick: rK
      } = KK;
      return (0, AK.jsxs)("button", {
        ref: wK,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": VK,
        onClick: rK,
        children: [(0, AK.jsx)(aK.b, {
          name: iK,
          className: "FeaturedSettingsEntryIcon"
        }), (0, AK.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, AK.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: pK
          }), (0, AK.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: XK
          })]
        }), (0, AK.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13924: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1368);

    function XK(KK) {
      let {
        label: wK,
        value: iK,
        swatches: pK,
        customLabel: XK,
        onChange: VK
      } = KK;
      const rK = !pK.some((KK => KK.colour === iK));
      return (0, AK.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, AK.jsx)("div", {
          className: "SliderText",
          children: wK
        }), (0, AK.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": wK,
          children: [pK.map((KK => (0, AK.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": KK.colour === iK,
            "aria-label": KK.label,
            "data-pad-focusable": !0,
            className: aK()("SettingsSwatch", {
              Selected: KK.colour === iK
            }),
            style: {
              background: KK.colour
            },
            onClick: () => {
              VK(KK.colour)
            }
          }, KK.colour))), (0, AK.jsx)("label", {
            className: aK()("SettingsSwatch SettingsSwatchCustom", {
              Selected: rK
            }),
            style: rK ? {
              background: iK
            } : void 0,
            title: XK,
            "data-pad-focusable": !0,
            children: (0, AK.jsx)("input", {
              type: "color",
              "aria-label": XK,
              value: iK,
              onChange: KK => {
                VK(KK.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11264: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => cK,
      c: () => IK,
      d: () => PK,
      e: () => gK
    });
    var pK = iK(59),
      aK = iK(11268),
      AK = iK(7487),
      XK = iK(1862),
      VK = iK(5819),
      rK = iK(1340),
      QK = iK.n(rK),
      WK = iK(26),
      UK = iK(2190),
      vK = iK(1854),
      sK = iK(2477),
      jK = iK(11262),
      tK = iK(11284),
      RK = iK(1368);

    function cK(KK) {
      let {
        label: wK,
        onClick: iK,
        checked: pK,
        circleInfoText: aK,
        className: VK,
        disabled: rK,
        note: WK
      } = KK;
      return (0, RK.jsxs)("div", {
        "aria-disabled": rK || void 0,
        "data-pad-focusable": !0,
        className: QK()("SettingBox CheckboxContainer", {
          [VK]: VK,
          SettingBoxDisabled: rK
        }),
        onClick: () => {
          rK || iK(!pK)
        },
        children: [(0, RK.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, RK.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, RK.jsx)(AK.d, {
              className: "SettingsCheckbox",
              checked: pK,
              disabled: rK,
              onChange: () => {}
            })
          }), (0, RK.jsxs)("div", {
            className: "CheckboxText",
            children: [wK, aK && (0, RK.jsx)("span", {
              onClick: KK => KK.stopPropagation(),
              children: (0, RK.jsx)(XK.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aK
              })
            })]
          })]
        }), WK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: WK
        })]
      })
    }

    function PK(KK) {
      let {
        name: wK,
        onChange: iK,
        min: aK,
        max: AK,
        step: VK,
        initValue: rK,
        circleInfoText: WK,
        format: UK,
        formatLabel: vK = UK,
        className: sK,
        padStep: jK,
        disabled: tK = !1,
        selectableMax: cK,
        cappedNote: PK,
        cappedNoteOnPush: uK = !1,
        note: YK,
        onChangeComplete: gK,
        labelAction: IK
      } = KK;
      const [LK, HK] = (0, pK.useState)(rK), hK = (0, pK.useRef)(rK), [NK, bK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        rK !== hK.current && bK(!1), hK.current = rK, HK(rK)
      }), [rK]), (0, pK.useEffect)((() => {
        bK(!1)
      }), [cK]);
      const CK = void 0 !== cK && cK < AK,
        DK = CK ? {
          "--slider-selectable": (cK - aK) / (AK - aK)
        } : void 0,
        JK = CK && PK && (!uK || NK) ? PK : YK,
        MK = (0, RK.jsxs)("div", {
          className: "SliderText",
          children: [`${wK}: ${vK?vK(LK):LK}`, WK && (0, RK.jsx)(XK.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: WK
          })]
        });
      return (0, RK.jsxs)("div", {
        className: QK()("SettingBox SettingsSliderDiv", {
          [sK]: sK,
          SettingBoxDisabled: tK,
          SliderCapped: CK
        }),
        style: DK,
        children: [void 0 === IK && MK, void 0 !== IK && (0, RK.jsxs)("div", {
          className: "SliderHeader",
          children: [MK, IK]
        }), (0, RK.jsx)("div", {
          className: "SliderDiv",
          children: (0, RK.jsx)(qK, {
            value: LK,
            min: aK,
            max: AK,
            step: VK,
            onChange: KK => {
              if (CK && KK > cK && bK(!0), CK && KK >= cK && LK === cK) return;
              const wK = CK ? Math.min(KK, cK) : KK;
              CK && wK < cK && bK(!1), hK.current = wK, HK(wK), iK(wK)
            },
            onChangeComplete: gK && (() => {
              gK(hK.current)
            }),
            format: UK,
            padStep: jK,
            disabled: tK
          })
        }), JK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: JK
        })]
      })
    }
    const uK = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function YK(KK) {
      var wK;
      return (null !== (wK = String(KK).split(".")[1]) && void 0 !== wK ? wK : "").length
    }

    function qK(KK) {
      let {
        value: wK,
        min: iK,
        max: AK,
        step: XK,
        onChange: VK,
        orientation: rK,
        reverse: QK,
        setIsChanging: WK,
        tooltip: UK,
        labels: vK,
        handleLabel: sK,
        format: cK,
        onChangeStart: PK,
        onChangeComplete: qK,
        padStep: gK,
        disabled: IK = !1
      } = KK;
      const LK = (0, pK.useRef)(null),
        HK = (0, pK.useRef)(null);
      (0, pK.useLayoutEffect)((() => {
        var KK, wK, iK;
        const pK = null !== (KK = null === (wK = LK.current) || void 0 === wK ? void 0 : wK.querySelector(".rangeslider")) && void 0 !== KK ? KK : null;
        null === pK || void 0 === pK || pK.setAttribute("data-pad-slider", ""), null === pK || void 0 === pK || pK.setAttribute("data-pad-focusable", ""), null === pK || void 0 === pK || null === (iK = pK.querySelector(".rangeslider__handle")) || void 0 === iK || iK.setAttribute("data-pad-slider-handle", ""), HK.current = pK
      }), []), (0, pK.useLayoutEffect)((() => {
        var KK, wK;
        IK ? null === (KK = HK.current) || void 0 === KK || KK.setAttribute("aria-disabled", "true") : null === (wK = HK.current) || void 0 === wK || wK.removeAttribute("aria-disabled")
      }), [IK]);
      const hK = Math.max(YK(XK), YK(iK)),
        NK = KK => {
          if (KK >= AK) return AK;
          if (KK <= iK) return iK;
          const wK = Number((Math.round((KK - iK) / XK) * XK + iK).toFixed(hK));
          return Math.min(AK, Math.max(iK, wK))
        },
        bK = (0, pK.useRef)(qK);
      bK.current = qK, (0, pK.useEffect)((() => {
        const KK = LK.current;
        if (!KK) return;
        const wK = KK => {
          var wK;
          uK.has(KK.key) && (null === (wK = bK.current) || void 0 === wK || wK.call(bK))
        };
        return KK.addEventListener("keyup", wK), () => {
          KK.removeEventListener("keyup", wK)
        }
      }), []);
      const CK = (0, pK.useRef)(null),
        DK = (0, pK.useRef)((() => {}));
      DK.current = () => {
        null === WK || void 0 === WK || WK(!1), null === qK || void 0 === qK || qK()
      }, (0, pK.useLayoutEffect)((() => {
        const KK = CK.current,
          wK = LK.current;
        let iK = !1;
        const pK = () => {
            KK.state.active && KK.handleEnd()
          },
          aK = KK => {
            iK = Array.from(KK.touches).some((KK => KK.target instanceof Node && wK.contains(KK.target))), "touchcancel" !== KK.type || iK || pK()
          },
          AK = () => {
            iK || document.hasFocus() || pK()
          },
          XK = KK => {
            iK || KK.buttons !== 1 << [0, 2, 1][KK.button] || pK()
          };
        return wK.addEventListener("touchstart", aK, !0), wK.addEventListener("touchend", aK, !0), wK.addEventListener("touchcancel", aK, !0), window.addEventListener("blur", AK), document.addEventListener("mousedown", XK, !0), () => {
          wK.removeEventListener("touchstart", aK, !0), wK.removeEventListener("touchend", aK, !0), wK.removeEventListener("touchcancel", aK, !0), window.removeEventListener("blur", AK), document.removeEventListener("mousedown", XK, !0), document.removeEventListener("mousemove", KK.handleDrag), document.removeEventListener("mouseup", KK.handleEnd), KK.state.active && DK.current()
        }
      }), []);
      const JK = (0, pK.useRef)(!1);
      return (0, jK.g)(HK, {
        adjust: KK => {
          if (IK) return;
          const pK = null !== gK && void 0 !== gK ? gK : Math.max(XK, Math.round((AK - iK) / 20 / XK) * XK),
            aK = NK(wK + KK * pK * (QK ? -1 : 1));
          aK !== wK && (null === PK || void 0 === PK || PK(), VK(aK), null === qK || void 0 === qK || qK())
        },
        setFraction: KK => {
          if (IK) return;
          const pK = NK(iK + (QK ? 1 - KK : KK) * (AK - iK));
          pK !== wK && (JK.current || (JK.current = !0, null === PK || void 0 === PK || PK()), VK(pK))
        },
        endDrag: () => {
          JK.current && (JK.current = !1, null === qK || void 0 === qK || qK())
        }
      }), (0, RK.jsx)("div", {
        ref: LK,
        style: {
          display: "contents"
        },
        ...tK.c,
        children: (0, RK.jsx)(aK.c, {
          ref: CK,
          value: wK,
          min: iK,
          max: AK,
          step: XK,
          onChange: (KK, wK) => {
            if ("keydown" !== wK.type) {
              if ("mousemove" === wK.type && 0 === wK.buttons) return void CK.current.handleEnd();
              if (CK.current.state.limit <= 0) return
            }
            VK(NK(KK))
          },
          orientation: rK,
          reverse: QK,
          tooltip: UK,
          labels: vK,
          handleLabel: sK,
          format: cK,
          onChangeStart: () => {
            null === PK || void 0 === PK || PK(), null === WK || void 0 === WK || WK(!0)
          },
          onChangeComplete: () => {
            DK.current()
          }
        })
      })
    }
    async function gK() {
      const KK = vK.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== WK.e.get("gameState") || (0, UK.s)() ? "confirm" : "cancel"
      });
      !0 === await KK.getResult() && (0, sK.reloadBloxd)()
    }

    function IK(KK) {
      let {
        label: wK,
        options: iK,
        value: pK,
        onChange: aK,
        circleInfoText: AK,
        note: rK
      } = KK;
      return (0, RK.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, RK.jsxs)("div", {
          className: "SliderText",
          children: [wK, AK && (0, RK.jsx)(XK.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AK
          })]
        }), (0, RK.jsx)(VK.e, {
          ariaLabel: wK,
          options: iK,
          value: pK,
          onChange: aK
        }), rK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: rK
        })]
      })
    }
  },
  13679: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK,
      f: () => RK,
      i: () => WK,
      l: () => PK,
      n: () => uK,
      p: () => vK
    });
    var pK = iK(2309),
      aK = iK(7609);
    const AK = KK => KK >= 56320 && KK <= 57343,
      XK = KK => KK >= 55296 && KK <= 56319,
      VK = (KK, wK) => wK >= 2 && AK(KK.charCodeAt(wK - 1)) && XK(KK.charCodeAt(wK - 2)) ? wK - 2 : Math.max(0, wK - 1),
      rK = (KK, wK) => {
        let iK;
        var pK, aK;
        return iK = KK.start !== KK.end ? wK < 0 ? KK.start : KK.end : wK < 0 ? VK(KK.value, KK.start) : (pK = KK.value, (aK = KK.start) + 1 < pK.length && XK(pK.charCodeAt(aK)) && AK(pK.charCodeAt(aK + 1)) ? aK + 2 : Math.min(pK.length, aK + 1)), {
          value: KK.value,
          start: iK,
          end: iK
        }
      },
      QK = ["text", "search", "url", "email", "tel", "password", "number"],
      WK = KK => !(!(0, aK.c)(KK) || KK.isContentEditable || KK.hasAttribute("data-pad-no-osk")) && (KK instanceof HTMLTextAreaElement || KK instanceof HTMLInputElement && QK.includes(KK.type)),
      UK = KK => null !== KK.selectionStart,
      vK = KK => {
        var wK, iK;
        const {
          value: pK
        } = KK;
        return {
          value: pK,
          start: null !== (wK = KK.selectionStart) && void 0 !== wK ? wK : pK.length,
          end: null !== (iK = KK.selectionEnd) && void 0 !== iK ? iK : pK.length
        }
      },
      sK = (KK, wK, iK) => {
        if (KK.readOnly) return;
        const aK = KK instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(aK, "value").set.call(KK, wK.value), UK(KK) && KK.setSelectionRange(wK.start, wK.end), (0, pK.h)(KK, new InputEvent("input", {
          bubbles: !0,
          inputType: iK
        }))
      };
    let jK = !1;
    const tK = (KK, wK) => !!document.execCommand(KK, !1, wK) || (jK || (jK = !0, console.warn(`execCommand("${KK}") failed; the on-screen keyboard is setting the value directly`)), !1),
      RK = (KK, wK) => {
        tK("insertText", wK) || sK(KK, function(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const pK = KK.value.slice(0, KK.start),
            aK = KK.value.slice(KK.end);
          let AK = iK < 0 ? wK.length : Math.max(0, iK - pK.length - aK.length);
          AK > 0 && AK < wK.length && XK(wK.charCodeAt(AK - 1)) && AK--;
          const VK = wK.slice(0, AK),
            rK = pK.length + VK.length;
          return {
            value: pK + VK + aK,
            start: rK,
            end: rK
          }
        }(vK(KK), wK, KK.maxLength), "insertText")
      },
      cK = KK => {
        tK("delete") || sK(KK, (KK => {
          const wK = KK.start === KK.end ? VK(KK.value, KK.start) : KK.start;
          return {
            value: KK.value.slice(0, wK) + KK.value.slice(KK.end),
            start: wK,
            end: wK
          }
        })(vK(KK)), "deleteContentBackward")
      },
      PK = (KK, wK) => {
        if (!UK(KK)) return;
        const iK = rK(vK(KK), wK);
        KK.setSelectionRange(iK.start, iK.end)
      },
      uK = KK => {
        UK(KK) && 0 === KK.selectionStart && 0 === KK.selectionEnd && KK.setSelectionRange(KK.value.length, KK.value.length)
      }
  },
  13890: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      i: () => AK,
      j: () => XK,
      n: () => aK,
      r: () => VK
    });
    var pK = iK(2773);
    const aK = "controllerPadShopOpen",
      AK = KK => pK.v.includes(KK),
      XK = KK => Object.values(KK).some((KK => !1 !== KK.canBuy && !KK.isRewardedAd)),
      VK = (KK, wK, iK) => {
        var pK, aK, XK, VK;
        const rK = KK.filter((KK => !AK(KK))),
          QK = null !== wK && KK.includes(wK) ? wK : null;
        return null !== QK && !AK(QK) && iK(QK) ? QK : null !== (pK = null !== (aK = null !== (XK = null !== (VK = rK.find(iK)) && void 0 !== VK ? VK : rK[0]) && void 0 !== XK ? XK : QK) && void 0 !== aK ? aK : KK[0]) && void 0 !== pK ? pK : null
      },
      rK = KK => KK.userInput || KK.isRewardedAd || "boolean" === typeof KK.isSelected ? null : JSON.stringify([KK.image, KK.cost, KK.currency, KK.amount, KK.customTitle, KK.buyButtonText, KK.description, KK.canBuy])
  },
  13907: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      e: () => WK
    });
    var pK = iK(59),
      aK = iK(1966),
      AK = iK(2737),
      XK = iK(1921),
      VK = iK(1937),
      rK = iK(1368);
    const QK = () => {
        const KK = (0, XK.t)();
        if ((0, pK.useEffect)((() => {
            (0, XK.k)()
          }), []), !KK) return null;
        const {
          ControllerCategory: wK
        } = KK;
        return (0, rK.jsx)(VK.c, {
          children: (0, rK.jsx)(wK, {})
        })
      },
      WK = () => {
        var KK;
        const wK = (0, XK.t)(),
          [, iK] = (0, pK.useReducer)((KK => KK + 1), 0);
        return (0, aK.f)(AK.c, iK), null !== (KK = null === wK || void 0 === wK ? void 0 : wK.hasActivePad()) && void 0 !== KK && KK
      }
  },
  13670: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => WK,
      E: () => NK,
      H: () => IK,
      I: () => LK,
      M: () => cK,
      P: () => QK,
      Q: () => UK,
      b: () => PK,
      e: () => hK,
      i: () => gK,
      m: () => qK,
      p: () => tK,
      r: () => RK,
      s: () => sK,
      v: () => jK,
      x: () => HK
    });
    var pK = iK(29),
      aK = iK(2309),
      AK = iK(13673),
      XK = iK(13679),
      VK = iK(3336),
      rK = iK(2328);
    const QK = KK => (0, XK.i)(KK),
      WK = KK => {
        const wK = KK.getBoundingClientRect();
        return {
          x: wK.left + wK.width / 2,
          y: wK.top + wK.height / 2
        }
      },
      UK = (KK, wK, iK) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: KK.x,
        clientY: KK.y,
        screenX: KK.x,
        screenY: KK.y,
        button: wK,
        buttons: iK,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      vK = (KK, wK) => {
        (0, aK.h)(KK, wK)
      },
      sK = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pK = 0 === iK ? 1 : 2;
        vK(KK, new PointerEvent("pointerdown", UK(wK, iK, pK))), vK(KK, new MouseEvent("mousedown", UK(wK, iK, pK)))
      },
      jK = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        vK(KK, new PointerEvent("pointerup", UK(wK, iK, 0))), vK(KK, new MouseEvent("mouseup", UK(wK, iK, 0)))
      },
      tK = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        sK(KK, wK, iK), jK(KK, wK, iK), vK(KK, 0 === iK ? new MouseEvent("click", UK(wK, 0, 0)) : new MouseEvent("contextmenu", UK(wK, 2, 0)))
      },
      RK = function(KK, wK, iK) {
        let {
          leaveBelow: pK = null,
          enterBelow: aK = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (KK !== wK) {
          if (null !== KK && void 0 !== KK && KK.isConnected) {
            const aK = {
              ...UK(iK, 0, 0),
              relatedTarget: wK
            };
            vK(KK, new PointerEvent("pointerout", aK)), vK(KK, new MouseEvent("mouseout", aK));
            const AK = KK => !!wK && KK.contains(wK) || !!pK && KK.contains(pK);
            for (let wK = KK; wK && !AK(wK); wK = wK.parentElement) vK(wK, new PointerEvent("pointerleave", {
              ...aK,
              bubbles: !1
            })), vK(wK, new MouseEvent("mouseleave", {
              ...aK,
              bubbles: !1
            }))
          }
          if (wK) {
            const pK = {
              ...UK(iK, 0, 0),
              relatedTarget: KK
            };
            vK(wK, new PointerEvent("pointerover", pK)), vK(wK, new MouseEvent("mouseover", pK));
            const AK = [],
              XK = wK => !(null === KK || void 0 === KK || !KK.isConnected) && wK.contains(KK) || !!aK && wK.contains(aK);
            for (let KK = wK; KK && !XK(KK); KK = KK.parentElement) AK.push(KK);
            for (const KK of AK.reverse()) vK(KK, new PointerEvent("pointerenter", {
              ...pK,
              bubbles: !1
            })), vK(KK, new MouseEvent("mouseenter", {
              ...pK,
              bubbles: !1
            }));
            vK(wK, new PointerEvent("pointermove", UK(iK, 0, 0))), vK(wK, new MouseEvent("mousemove", UK(iK, 0, 0)))
          }
        } else wK && (vK(wK, new PointerEvent("pointermove", UK(iK, 0, 0))), vK(wK, new MouseEvent("mousemove", UK(iK, 0, 0))))
      },
      cK = KK => {
        pK.m.OU(AK.e, KK)
      },
      PK = KK => {
        if (QK(KK)) return void cK(KK);
        const wK = KK.hasAttribute("data-pad-focusable") ? KK.querySelector("a[href]") : null,
          iK = null !== wK && void 0 !== wK ? wK : KK;
        tK(iK, WK(iK))
      },
      uK = ".Dropdown-root.is-open",
      YK = KK => {
        const wK = KK.querySelector(".Dropdown-control");
        return (0, rK.g)((() => {
          PK(wK)
        })), wK
      },
      qK = KK => {
        var wK;
        const iK = null !== (wK = KK.closest(uK)) && void 0 !== wK ? wK : KK.querySelector(uK);
        return iK ? YK(iK) : null
      },
      gK = KK => {
        for (const wK of document.querySelectorAll(uK)) wK.contains(KK) || YK(wK)
      },
      IK = KK => null !== KK.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      LK = KK => {
        const wK = KK ? document.elementFromPoint(KK.x, KK.y) : null;
        return !(null === wK || void 0 === wK || !wK.closest("[data-pad-repeat]"))
      },
      HK = KK => {
        var wK;
        return null !== (wK = [...KK.querySelectorAll("[data-pad-back]")].find(VK.m)) && void 0 !== wK ? wK : null
      },
      hK = KK => {
        const wK = HK(KK);
        return !!wK && (PK(wK), !0)
      },
      NK = KK => {
        var wK, iK, pK, aK;
        return null !== (wK = null !== (iK = null !== (pK = KK.getAttribute("data-pad-key")) && void 0 !== pK ? pK : KK.getAttribute("href")) && void 0 !== iK ? iK : null === (aK = KK.querySelector("a[href]")) || void 0 === aK ? void 0 : aK.getAttribute("href")) && void 0 !== wK ? wK : null
      }
  },
  11262: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => XK
    });
    var pK = iK(59);
    const aK = new WeakMap,
      AK = KK => {
        var wK;
        const iK = KK.closest("[data-pad-slider]");
        return iK && null !== (wK = aK.get(iK)) && void 0 !== wK ? wK : null
      },
      XK = (KK, wK) => {
        const iK = (0, pK.useRef)(wK);
        iK.current = wK, (0, pK.useEffect)((() => {
          if (KK.current) return ((KK, wK) => (aK.set(KK, wK), () => {
            aK.get(KK) === wK && aK.delete(KK)
          }))(KK.current, {
            adjust: KK => {
              iK.current.adjust(KK)
            },
            setFraction: KK => {
              iK.current.setFraction(KK)
            },
            endDrag: () => {
              iK.current.endDrag()
            }
          })
        }), [KK])
      }
  },
  13849: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      f: () => aK
    });
    let pK = null;

    function aK() {
      pK = performance.now()
    }

    function AK() {
      return pK
    }
  },
  13912: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => XK,
      i: () => VK,
      m: () => rK
    });
    var pK = iK(29);
    const aK = "touchSprintChanged";
    let AK = !0;

    function XK() {
      return AK
    }

    function VK(KK) {
      KK !== AK && (AK = KK, pK.m.OU(aK, KK))
    }

    function rK(KK, wK) {
      return null !== KK && null !== wK && KK > wK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
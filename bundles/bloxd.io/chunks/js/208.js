export const id = 208;
export const ids = [208];
export const modules = {
  13017: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    var kV = FV(21),
      iV = FV(1565),
      lV = FV(10440),
      fV = FV(1444);

    function KV(VV) {
      let {
        note: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)(), {
        clientEscMenuOptions: KV
      } = (0, kV.l)(["clientEscMenuOptions"]);
      return (0, fV.jsx)(lV.d, {
        label: FV("touchSettings:actionButtons"),
        checked: KV.touchActionButtons,
        onClick: VV => {
          kV.e.setClientEscMenuOptions({
            touchActionButtons: VV
          })
        },
        circleInfoText: FV("touchSettings:actionButtonsInfo"),
        note: GV
      })
    }
  },
  13005: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yk,
      h: () => Kk
    });
    var kV = FV(1565),
      iV = FV(76),
      lV = FV(2619),
      fV = FV(2626),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(1649),
      dV = FV(1979),
      XV = FV(21),
      MV = FV(116),
      LV = FV(813),
      jV = FV(10440),
      RV = FV(4304),
      eV = FV(2633),
      gV = FV(2636),
      YV = FV(13009),
      wV = FV(13017),
      oV = FV(481),
      OV = FV(1444);
    const tV = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function qV() {
      const {
        t: VV
      } = (0, kV.D)(), {
        joystickMode: GV,
        touchSpeedCurve: FV,
        autorun: iV,
        jumpLock: lV,
        touchEdgeGuard: fV
      } = (0, XV.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(jV.e, {
          label: VV("settingsMenu:joystick"),
          options: oV.cc.map((GV => ({
            value: GV,
            label: VV(tV[GV])
          }))),
          value: GV,
          onChange: VV => {
            XV.e.setClientEscMenuOptions({
              joystickMode: VV
            })
          },
          circleInfoText: VV("settingsMenu:joystickInfo")
        }), (0, OV.jsx)(jV.d, {
          label: VV("settingsMenu:preciseWalking"),
          checked: FV,
          onClick: VV => {
            XV.e.setClientEscMenuOptions({
              touchSpeedCurve: VV
            })
          },
          circleInfoText: VV("settingsMenu:preciseWalkingInfo")
        }), (0, OV.jsx)(jV.d, {
          label: VV("settingsMenu:autoRun"),
          checked: iV,
          onClick: VV => {
            XV.e.setClientEscMenuOptions({
              autorun: VV
            })
          },
          circleInfoText: VV("settingsMenu:autoRunInfo")
        }), (0, OV.jsx)(jV.d, {
          label: VV("settingsMenu:jumpLock"),
          checked: lV,
          onClick: VV => {
            XV.e.setClientEscMenuOptions({
              jumpLock: VV
            })
          },
          circleInfoText: VV("settingsMenu:jumpLockInfo")
        }), (0, OV.jsx)(jV.d, {
          label: VV("touchSettings:stopAtEdges"),
          checked: fV,
          onClick: VV => {
            XV.e.setClientEscMenuOptions({
              touchEdgeGuard: VV
            })
          },
          circleInfoText: VV("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var AV = FV(1996),
      TV = FV(13022),
      cV = FV(4365),
      pV = FV(4450);

    function aV() {
      const {
        t: VV
      } = (0, kV.D)(), {
        gameState: GV
      } = (0, XV.l)(["gameState"]), FV = (0, TV.n)((0, RV.l)("runningSpeed"), (0, RV.l)("walkingSpeed")), iV = !(0, cV.r)((0, pV.c)().hudElements, "sprint");
      return "inGame" !== GV || FV ? (0, OV.jsx)(jV.d, {
        label: VV("touchSettings:sprintKey"),
        checked: iV,
        onClick: VV => {
          (0, cV.U)("sprint", !VV), (0, AV.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: VV ? "show" : "hide"
          })
        },
        circleInfoText: VV("touchSettings:sprintKeyInfo")
      }) : null
    }
    var BV = FV(13027);

    function mV() {
      const {
        t: VV
      } = (0, kV.D)(), {
        clientEscMenuOptions: GV
      } = (0, XV.l)(["clientEscMenuOptions"]);
      return (0, BV.b)() ? (0, OV.jsx)(jV.d, {
        label: VV("settingsMenu:vibration"),
        checked: GV.vibration,
        onClick: VV => {
          XV.e.setClientEscMenuOptions({
            vibration: VV
          })
        },
        circleInfoText: VV("settingsMenu:vibrationInfo")
      }) : null
    }
    var DV = FV(89),
      CV = FV(13032),
      UV = FV(1897),
      JV = FV(1870),
      EV = FV(1920),
      uV = FV(13040);

    function rV(VV) {
      let {
        className: GV,
        keepPlace: FV
      } = VV;
      return FV ? (0, OV.jsx)("div", {
        className: yV()(GV, "Placeholder")
      }) : null
    }

    function ZV(VV) {
      let {
        id: GV,
        elements: FV,
        actionButtons: iV,
        keyNames: lV,
        className: fV,
        keepPlace: KV,
        onHidden: yV
      } = VV;
      const {
        t: IV
      } = (0, kV.D)();
      if (!uV.h[GV].hide) return (0, OV.jsx)(rV, {
        className: fV,
        keepPlace: KV
      });
      const XV = (0, cV.r)(FV, GV);
      return (0, OV.jsx)(dV.W, {
        className: fV,
        ariaLabel: IV(XV ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, uV.v)(GV, iV, IV, lV)
        }),
        pressed: !XV,
        onClick: () => {
          yV(GV, !XV)
        },
        children: (0, OV.jsx)(UV.e, {
          name: XV ? "eye-slash" : "eye"
        })
      })
    }

    function WV(VV) {
      var GV, FV;
      let {
        id: iV,
        elements: lV,
        actionButtons: fV,
        keyNames: KV,
        className: yV,
        keepPlace: IV,
        onlyWhenMoved: XV,
        locked: MV,
        sizeOnly: LV = !1,
        onReset: jV
      } = VV;
      const {
        t: RV
      } = (0, kV.D)(), eV = LV ? 1 === (null !== (GV = null === (FV = lV[iV]) || void 0 === FV ? void 0 : FV[2]) && void 0 !== GV ? GV : 1) : (0, cV.H)(lV[iV]);
      return XV && eV ? (0, OV.jsx)(rV, {
        className: yV,
        keepPlace: IV
      }) : (0, OV.jsx)(dV.W, {
        className: yV,
        disabled: eV || MV,
        ariaLabel: RV("hudLayout:resetElement", {
          name: (0, uV.v)(iV, fV, RV, KV)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: iV
        },
        onClick: VV => {
          XV && PV(VV.currentTarget), jV(iV)
        },
        children: (0, OV.jsx)(UV.e, {
          name: "rotate-left"
        })
      })
    }

    function vV(VV) {
      let {
        id: GV,
        actionButtons: FV,
        keyNames: iV,
        className: lV,
        keepPlace: fV,
        locked: KV,
        lockable: yV,
        onLocked: IV
      } = VV;
      const {
        t: XV
      } = (0, kV.D)();
      return yV || KV ? (0, OV.jsx)(dV.W, {
        className: lV,
        ariaLabel: XV(KV ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, uV.v)(GV, FV, XV, iV)
        }),
        pressed: KV,
        active: KV,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${KV?"unlock":"lock"}:${GV}`
        },
        onClick: () => {
          IV(GV, !KV)
        },
        children: (0, OV.jsx)(UV.e, {
          name: KV ? "lock" : "lock-open"
        })
      }) : (0, OV.jsx)(rV, {
        className: lV,
        keepPlace: fV
      })
    }

    function SV(VV) {
      let {
        className: GV,
        open: FV,
        name: iV,
        onToggle: lV
      } = VV;
      const {
        t: fV
      } = (0, kV.D)();
      return (0, OV.jsx)(dV.W, {
        className: GV,
        ariaLabel: fV(FV ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: iV
        }),
        pressed: FV,
        analyticsClick: {
          id: "hud_layout.children",
          value: FV ? "close" : "open"
        },
        onClick: () => {
          lV(!FV)
        },
        children: (0, OV.jsx)(UV.e, {
          name: FV ? "angle-up" : "angle-down"
        })
      })
    }

    function PV(VV) {
      const GV = VV.closest("[data-hud-row]"),
        FV = null === GV || void 0 === GV ? void 0 : GV.querySelector(".HudElementRowName");
      GV && FV && function(VV, GV) {
        var FV;
        VV.contains(document.activeElement) && GV.focus({
          preventScroll: !0
        }), null === (FV = (0, EV.f)()) || void 0 === FV || FV.handOverPadFocus(VV, GV)
      }(GV, FV)
    }

    function HV() {
      const {
        t: VV
      } = (0, kV.D)();
      return (0, OV.jsx)(dV.W, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: VV => {
          PV(VV.currentTarget), XV.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: VV("hudLayout:fixJoystick")
      })
    }
    var nV = FV(1664),
      xV = FV(5036),
      sV = FV(5753),
      NV = FV(13043),
      zV = FV(13052);
    const bV = 1.65,
      hV = .68,
      QV = 1,
      VG = 14,
      GG = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      FG = 5,
      kG = ["Above", "Below", "Left", "Right"],
      iG = (VV, GV) => VV.left <= GV.left && VV.top <= GV.top && VV.right >= GV.right && VV.bottom >= GV.bottom;
    var lG = FV(4448),
      fG = FV(4455),
      KG = FV(6143),
      yG = FV(169),
      IG = FV(1988),
      dG = FV(13056),
      XG = FV(4358);
    const MG = VV => ({
      [uV.f]: VV
    });

    function LG(VV) {
      let {
        id: GV,
        slot: FV,
        icon: kV,
        label: lV,
        hidden: fV,
        className: KV,
        face: IV
      } = VV;
      const dV = (0, iV.useRef)(null);
      return (0, iV.useLayoutEffect)((() => {
        IV && dV.current && (0, dG.r)(dV.current, IV)
      }), [IV]), (0, OV.jsxs)("div", {
        className: yV()("TouchKeyHit", `TouchSlot${FV}`, KV, {
          HudPreviewGhost: fV.has(GV)
        }),
        ...MG(GV),
        children: [IV && (0, OV.jsx)("div", {
          ref: dV,
          className: yV()("TouchKey", {
            Labelled: IV.classList.contains("Labelled")
          })
        }), !IV && (0, OV.jsxs)("div", {
          className: yV()("TouchKey", {
            Labelled: void 0 !== lV
          }),
          children: [kV && (0, OV.jsx)(UV.e, {
            name: kV
          }), void 0 !== lV && (0, OV.jsx)("span", {
            className: "TouchKeyLabel",
            children: lV
          })]
        })]
      })
    }

    function jG(VV) {
      let {
        item: GV,
        selected: FV
      } = VV;
      const kV = (0, iV.useRef)(null);
      return (0, iV.useLayoutEffect)((() => {
        kV.current && (0, dG.r)(kV.current, GV)
      }), [GV]), (0, OV.jsx)("div", {
        ref: kV,
        className: yV()("InvenItem", {
          Selected: FV
        })
      })
    }
    const RG = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function eG(VV) {
      let {
        id: GV,
        hidden: FV,
        parked: kV,
        unslotted: iV
      } = VV;
      return (0, OV.jsx)("div", {
        className: yV()("TopRightIcon", fG.r[GV], {
          HudPreviewGhost: FV.has(GV),
          [lG.b]: void 0 !== kV,
          [lG.c]: iV
        }),
        style: void 0 === kV ? void 0 : {
          "--parked": kV
        },
        children: (0, OV.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...MG(GV),
          children: (0, OV.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, OV.jsx)(UV.e, {
              name: RG[GV]
            })
          })
        })
      })
    }

    function gG(VV) {
      let {
        portraitPhone: GV,
        hidden: FV,
        moved: kV
      } = VV;
      const iV = [...cV.B].reverse(),
        lV = iV.filter((VV => FV.has(VV) && !kV.has(VV))),
        fV = (0, XG.d)();
      return (0, OV.jsx)("div", {
        className: yV()("TopRightIcons TouchInGame", {
          Column: GV
        }),
        children: iV.map((VV => {
          const GV = lV.indexOf(VV);
          return [(0, OV.jsx)(eG, {
            id: VV,
            hidden: FV,
            parked: GV < 0 ? void 0 : GV,
            unslotted: FV.has(VV) && kV.has(VV)
          }, VV), "settings" === VV && fV && (0, OV.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, OV.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, OV.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, OV.jsx)(UV.e, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function YG(VV) {
      let {
        social: GV,
        hidden: FV,
        moved: kV
      } = VV;
      const iV = cV.R.filter((VV => GV || "social" !== VV)),
        lV = iV.filter((VV => FV.has(VV) && !kV.has(VV)));
      return (0, OV.jsx)("div", {
        className: "LeftMenuButtons",
        ...MG("menuRow"),
        children: iV.map((VV => {
          const GV = lV.indexOf(VV);
          return (0, OV.jsxs)("div", {
            className: yV()("SecondaryButton LeftMenuButton", fG.r[VV], {
              HudPreviewGhost: FV.has(VV),
              [lG.b]: GV >= 0
            }),
            style: GV < 0 ? void 0 : {
              "--parked": GV
            },
            ...MG(VV),
            children: ["settings" === VV && (0, OV.jsx)(IG.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== VV && (0, OV.jsx)(UV.e, {
              name: RG[VV]
            })]
          }, VV)
        }))
      })
    }

    function wG() {
      return (0, OV.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, OV.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, OV.jsx)("div", {
            className: "SocialBar",
            children: (0, OV.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, OV.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, OV.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, OV.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, OV.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, OV.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, OV.jsx)(UV.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, OV.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, OV.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, OV.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, OV.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, OV.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, OV.jsx)(UV.e, {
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
    const oG = [{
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

    function OG(VV) {
      let {
        ghost: GV
      } = VV;
      const {
        t: FV
      } = (0, kV.D)();
      return (0, OV.jsx)("div", {
        className: yV()("EffectInfosWrapper", {
          HudPreviewGhost: GV
        }),
        ...MG("effects"),
        children: oG.map((VV => {
          let {
            icon: GV,
            labelKey: kV,
            level: iV,
            leftMs: lV
          } = VV;
          return (0, OV.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, OV.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, OV.jsx)(UV.e, {
                name: GV
              })
            }), (0, OV.jsxs)("div", {
              className: yV()("EffectInfoRightSide", {
                Untimed: null === lV
              }),
              children: [(0, OV.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, OV.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: FV(kV)
                }), iV > 1 && (0, OV.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, yG.A)(iV)
                })]
              }), null !== lV && (0, OV.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, yG.U)(lV)
              })]
            })]
          }, kV)
        }))
      })
    }
    var tG = FV(6920),
      qG = FV(6669);
    const AG = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      TG = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      cG = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      pG = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function aG(VV) {
      let {
        presence: GV,
        portraitPhone: FV,
        hidden: iV,
        actionButtons: lV,
        joystickFixed: fV,
        keysAbove: KV,
        auraBar: dV,
        moved: XV,
        newHud: LV = !1
      } = VV;
      const {
        t: jV
      } = (0, kV.D)(), {
        faces: RV,
        items: eV
      } = GV, gV = VV => ({
        HudPreviewGhost: (0, uV.K)(VV, LV).some((VV => iV.has(VV)))
      }), YV = (0, OV.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, OV.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, OV.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, OV.jsx)("div", {
          className: "InGameHeaderGameName",
          children: jV("hudLayout:previewGameName")
        })]
      });
      return (0, OV.jsxs)("div", {
        className: yV()("InGameUi HudPreviewInGameUi", {
          [tG.d]: LV
        }),
        children: [LV && (0, OV.jsxs)("div", {
          className: qG.m,
          children: [YV, (0, OV.jsx)(YG, {
            social: MV.featureFlags.useSocialFeatures,
            hidden: iV,
            moved: XV
          })]
        }), !LV && (0, OV.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: YV
        }), (0, OV.jsx)("div", {
          className: "TopLeftElements",
          children: (0, OV.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, OV.jsxs)("div", {
              className: yV()("Chat", {
                MinTouchText: LV
              }),
              children: [(0, OV.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [jV("hudLayout:previewChatLine"), jV("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), jV("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((VV => (0, OV.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, OV.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, OV.jsx)("div", {
                      className: "IndividualText",
                      children: VV
                    })
                  })
                }, VV)))
              }), !LV && (0, OV.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, OV.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: yV()("ChatIconWrapper SmallTextLight", gV("chat")),
                  ...MG("chat"),
                  children: (0, OV.jsx)(UV.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, OV.jsx)("div", {
                  className: "QuickChat",
                  children: (0, OV.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: yV()("QuickChatIconWrapper SmallTextLight", gV("quickChat")),
                    ...MG("quickChat"),
                    children: (0, OV.jsx)(UV.e, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !LV && (0, OV.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, OV.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, OV.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, OV.jsx)("div", {
                className: "TopRightIconsContainer",
                ...MG("menu"),
                children: (0, OV.jsx)(gG, {
                  portraitPhone: FV,
                  hidden: iV,
                  moved: XV
                })
              })
            }), MV.featureFlags.useSocialFeatures && (0, OV.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, OV.jsx)(wG, {})
            })]
          })
        }), (0, OV.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, OV.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, OV.jsxs)("div", {
            className: "TouchInteractKey",
            ...MG("interact"),
            children: [(0, OV.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, OV.jsx)(UV.e, {
                name: "hand-back-point-up"
              })
            }), (0, OV.jsx)("div", {
              children: jV("hudLayout:previewInteract")
            })]
          })
        }), (0, OV.jsx)("div", {
          className: "BottomCentre",
          children: (0, OV.jsxs)("div", {
            className: "BottomElements",
            children: [(0, OV.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, OV.jsx)(OG, {
                ghost: iV.has("effects")
              })
            }), (0, OV.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, OV.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...MG("hotbar"),
                children: (0, OV.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, OV.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, OV.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, OV.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, OV.jsx)(UV.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), dV && (0, OV.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, OV.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, OV.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, KG.i)("glint"),
                    alt: ""
                  }), (0, OV.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, OV.jsx)(IV.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, OV.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, OV.jsx)("div", {
                className: "HotBarRow",
                children: (0, OV.jsx)("div", {
                  className: yV()("HotBarContainer Touch", {
                    KeysAbove: KV
                  }),
                  children: (0, OV.jsxs)("div", {
                    className: "HotBar",
                    ...MG("hotbar"),
                    children: [(0, OV.jsxs)("div", {
                      className: yV()("TouchInventoryKeys", {
                        NoAuraBar: !dV
                      }),
                      children: [(0, OV.jsx)("div", {
                        className: yV()("TouchInventoryKey ShopKey", gV("shop"), {
                          Hidden: !GV.shop
                        }),
                        ...MG("shop"),
                        children: (0, OV.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, OV.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, OV.jsx)(UV.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, OV.jsx)("div", {
                        className: yV()("TouchInventoryKey BagKey", gV("bag"), {
                          Hidden: !GV.bag
                        }),
                        ...MG("bag"),
                        children: (0, OV.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, OV.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, OV.jsx)(UV.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, OV.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== eV && eV.map(((VV, GV) => (0, OV.jsx)(jG, {
                        item: VV,
                        selected: VV.classList.contains("Selected")
                      }, GV))), null === eV && cG.map((VV => {
                        const GV = pG[VV];
                        return (0, OV.jsx)("div", {
                          className: yV()("InvenItem", {
                            Selected: 0 === VV
                          }),
                          children: GV && (0, OV.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, OV.jsx)(UV.e, {
                              name: GV
                            })
                          })
                        }, VV)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, OV.jsx)("div", {
              className: "BottomRightElements",
              children: (0, OV.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== RV && dG.m.map((VV => {
                  const GV = RV[VV];
                  return !GV && "U" === VV && lV && RV.A ? (0, OV.jsx)(LG, {
                    id: "use",
                    slot: VV,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: iV
                  }, VV) : GV && (0, OV.jsx)(LG, {
                    id: dG.i[VV],
                    slot: VV,
                    face: GV,
                    className: AG[VV],
                    hidden: iV
                  }, VV)
                })), (0, dG.x)(GV, lV).map((VV => (0, OV.jsx)(LG, {
                  id: dG.i[VV],
                  slot: VV,
                  icon: TG[VV].icon,
                  label: jV(TG[VV].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: iV
                }, VV))), null === RV && (0, OV.jsxs)(OV.Fragment, {
                  children: [(0, OV.jsx)(LG, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: iV
                  }), (0, OV.jsx)(LG, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: iV
                  }), lV && (0, OV.jsxs)(OV.Fragment, {
                    children: [(0, OV.jsx)(LG, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: iV
                    }), (0, OV.jsx)(LG, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: iV
                    })]
                  }), (0, dG.q)(lV).map((VV => (0, OV.jsx)(LG, {
                    id: dG.i[VV],
                    slot: VV,
                    icon: TG[VV].icon,
                    label: jV(TG[VV].labelKey),
                    hidden: iV
                  }, VV))), (0, OV.jsx)(LG, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: iV
                  }), (0, OV.jsx)(LG, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: iV
                  }), (0, OV.jsx)(LG, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: iV
                  })]
                })]
              })
            })]
          })
        }), (0, OV.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, OV.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, OV.jsxs)("div", {
              className: yV()("Joystick Resting HudPreviewJoystick", {
                Floating: !fV
              }),
              ...MG("joystick"),
              children: [(0, OV.jsx)("div", {
                className: "JoystickBase"
              }), (0, OV.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), GV.sprint && (0, OV.jsx)("div", {
            className: yV()("TouchSprintHit", gV("sprint"), {
              AtHome: !fV
            }),
            ...MG("sprint"),
            children: (0, OV.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, OV.jsx)(UV.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var BG = FV(1463),
      mG = FV(6914),
      DG = FV(6929);
    const CG = "HudPreviewDoc",
      UG = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      JG = new Set([CG, ...Object.values(UG), ...Object.values(DG.d)]),
      EG = new Set(cV.x.map(fG.F)),
      uG = new Set(fG.l),
      rG = 'style, link[rel="stylesheet"]';

    function ZG(VV, GV, FV, kV) {
      const iV = new Map,
        lV = new Set,
        fV = new URL(VV.baseURI).origin,
        KV = GV => {
          var FV;
          if ("LINK" !== GV.nodeName) return !0;
          const kV = null === (FV = GV.getAttribute("href")) || void 0 === FV ? void 0 : FV.trim();
          if (!kV) return !1;
          try {
            return new URL(kV, VV.baseURI).origin === fV
          } catch {
            return !1
          }
        };
      let yV = null;
      const IV = () => {
          yV !== (0 === lV.size) && (yV = 0 === lV.size, null === kV || void 0 === kV || kV(yV))
        },
        dV = VV => {
          const GV = VV.cloneNode(!0);
          if ("LINK" === GV.tagName) {
            lV.add(GV);
            const VV = () => {
              lV.delete(GV), IV()
            };
            GV.addEventListener("load", VV), GV.addEventListener("error", VV), FV && GV.addEventListener("load", FV)
          }
          return GV
        },
        XV = () => {
          const kV = function(VV) {
              const GV = [...VV.body.children].filter((VV => VV.matches(rG)));
              return [...VV.head.querySelectorAll(rG), ...GV]
            }(VV).filter(KV),
            fV = new Set(kV);
          for (const [VV, GV] of iV) fV.has(VV) || (GV.remove(), iV.delete(VV), lV.delete(GV));
          let yV = null;
          for (let VV = kV.length - 1; VV >= 0; VV--) {
            const lV = kV[VV];
            let fV = iV.get(lV);
            fV ? "STYLE" === lV.tagName && fV.textContent !== lV.textContent && (fV.textContent = lV.textContent, null === FV || void 0 === FV || FV()) : (fV = dV(lV), iV.set(lV, fV), GV.head.insertBefore(fV, yV)), yV = fV
          }
          IV()
        };
      XV();
      const MV = new MutationObserver(XV);
      return MV.observe(VV.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), MV.observe(VV.body, {
        childList: !0
      }), () => {
        MV.disconnect()
      }
    }

    function WG(VV, GV, FV) {
      const kV = [...VV.documentElement.classList].filter((VV => !JG.has(VV) && !uG.has(VV))),
        iV = [...GV.documentElement.classList].filter((VV => uG.has(VV))),
        lV = [CG, UG.hotbar, UG.hasShop, UG.hasBag, ...Object.values(DG.d)];
      "above" === FV ? lV.push(UG.keysAbove) : "bagOnly" === FV && lV.push(UG.bagOnly), GV.documentElement.className = [...kV, ...lV, ...iV].join(" ")
    }
    const vG = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      SG = Object.values(DG.f);

    function PG(VV, GV, FV, kV, iV) {
      let lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const fV = (0, cV.y)(FV, kV, "joystick"),
        KV = (0, fG.J)((0, fG.Q)(FV, kV, iV), kV),
        yV = KV.classes.filter((VV => !EG.has(VV))),
        IV = GV.documentElement,
        dV = FV.hudLayouts[kV].hudSafe,
        XV = (0, fG.M)(dV, window.innerWidth, window.innerHeight, HG(), dV ? (0, fG.R)(GV) : 0);
      (0, fG.T)({
        ...KV,
        classes: yV
      }, {
        vars: IV,
        safe: IV,
        classes: IV
      }), IV.style.setProperty("--preview-joystick-shift-left", `${XV[3]}px`), IV.style.setProperty("--preview-joystick-shift-bottom", `${XV[2]}px`), IV.style.setProperty("--preview-joystick-scale", String(fV[2])), (0, mG.f)(IV, GV, FV, kV, lV);
      for (const MV of vG) IV.style.setProperty(MV, VV.documentElement.style.getPropertyValue(MV) || "0px");
      for (const MV of SG) IV.style.setProperty(MV, VV.documentElement.style.getPropertyValue(MV))
    }

    function HG() {
      return (0, fG.P)(XV.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function nG(VV) {
      return (0, fG.A)(HG(), (0, fG.R)(VV))
    }

    function xG(VV, GV, FV) {
      const kV = VV.documentElement.style,
        iV = (0, fG.O)(GV),
        lV = kV.getPropertyValue(iV);
      try {
        return FV((VV => {
          kV.setProperty(iV, String(VV))
        }))
      } finally {
        "" === lV ? kV.removeProperty(iV) : kV.setProperty(iV, lV)
      }
    }

    function sG(VV, GV) {
      const [FV, kV] = xG(VV, "hotbar", (GV => {
        const FV = FV => {
          var kV, iV;
          return GV(FV), null !== (kV = null === (iV = VV.querySelector(".HotBarGameItemsContainer")) || void 0 === iV ? void 0 : iV.getBoundingClientRect().width) && void 0 !== kV ? kV : 0
        };
        return [FV(1), FV(cV.d)]
      }));
      return FV <= 0 ? cV.d : Math.min(cV.d, Math.max(1, Math.floor(kV / FV / GV + 1e-6) * GV))
    }
    const NG = 3,
      zG = .5,
      bG = VV => VV.right - VV.left;
    const hG = (VV, GV) => Math.abs((0, NV.b)(VV).x - (0, NV.b)(GV).x) + Math.abs((0, NV.b)(VV).y - (0, NV.b)(GV).y) + Math.abs(bG(VV) - bG(GV));

    function QG(VV, GV, FV, kV, iV) {
      let {
        canKeep: lV = () => !0,
        passes: fV = NG,
        before: KV
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const yV = GV.hudLayouts[FV].hudLocked.filter(lV);
      if (0 === yV.length) return GV;
      const IV = [...uV.e].filter((kV => !yV.includes(kV) && (0, cV.y)(VV, FV, kV).join() === (0, cV.y)(GV, FV, kV).join())),
        dV = VV => {
          const GV = (0, NV.N)(IV.flatMap((GV => VV[GV] ? [VV[GV]] : [])));
          return {
            ...VV,
            cluster: null !== GV && void 0 !== GV ? GV : void 0
          }
        };
      let XV = null;
      const MV = VV => {
          XV = VV;
          const GV = iV(VV);
          return GV && {
            ...GV,
            boxes: dV(GV.boxes)
          }
        },
        LV = KV ? {
          ...KV,
          boxes: dV(KV.boxes)
        } : MV(VV),
        jV = LV && MV(GV);
      if (!LV || !jV) return GV;
      const RV = LV.boxes;
      let eV = jV.boxes;
      const gV = LV.keysAbove !== jV.keysAbove,
        YV = gV || Boolean(LV.shopAlone) !== Boolean(jV.shopAlone),
        wV = new Set(yV.filter((VV => !(0, uV.z)(VV) || !("bag" === VV ? gV : YV))));
      let oV = GV;
      for (let qV = 0; qV < fV && wV.size > 0; qV++) {
        var OV, tV;
        const VV = new Map;
        for (const GV of wV) {
          const iV = RV[GV],
            lV = eV[GV],
            fV = iV && lV ? VF((0, cV.y)(oV, FV, GV), iV, lV, kV) : null;
          fV ? VV.set(GV, fV) : wV.delete(GV)
        }
        if (0 === VV.size) break;
        let iV = oV;
        for (const [GV, kV] of VV) iV = (0, cV.ib)(iV, FV, GV, kV);
        const lV = null === (OV = MV(iV)) || void 0 === OV ? void 0 : OV.boxes;
        if (!lV) return GV;
        let fV = oV;
        for (const [GV, kV] of VV) {
          const VV = lV[GV];
          VV && hG(RV[GV], VV) < hG(RV[GV], eV[GV]) - zG ? fV = (0, cV.ib)(fV, FV, GV, kV) : wV.delete(GV)
        }
        if (fV === oV) break;
        const KV = [...VV.keys()].every((VV => wV.has(VV)));
        oV = KV ? iV : fV;
        const yV = KV ? lV : null === (tV = MV(oV)) || void 0 === tV ? void 0 : tV.boxes;
        if (!yV) return GV;
        eV = yV
      }
      return XV !== oV && iV(oV), oV
    }

    function VF(VV, GV, FV, kV) {
      let [iV, lV, fV] = VV;
      const KV = {};
      bG(FV) > 0 && Math.abs(bG(GV) - bG(FV)) > zG && (KV.scale = Math.max(cV.g, Math.min(cV.d, fV * bG(GV) / bG(FV))));
      const yV = (0, NV.b)(GV).x - (0, NV.b)(FV).x,
        IV = (0, NV.b)(GV).y - (0, NV.b)(FV).y;
      return (Math.abs(yV) > zG || Math.abs(IV) > zG) && (KV.dx = iV + yV / kV.width, KV.dy = lV + IV / kV.height), void 0 === KV.scale && void 0 === KV.dx ? null : KV
    }
    const GF = 40,
      FF = 5,
      kF = 6,
      iF = GF / 2,
      lF = 8;
    let fF = 0;

    function KF() {
      return fF > 0
    }
    const yF = VV => 0 === VV.dx && 0 === VV.dy,
      IF = .001,
      dF = VV => Math.abs(VV.dx) >= 5e-4 || Math.abs(VV.dy) >= 5e-4 ? VV : {
        dx: VV.dx,
        dy: VV.dy < 0 ? -.001 : IF
      };

    function XF(VV) {
      let {
        preview: GV,
        stageRef: FV,
        ringRef: kV,
        centreLineRef: lV,
        snapCentre: fV,
        ready: KV,
        measure: yV,
        k: IV,
        viewport: dV,
        boxes: XV,
        pieces: MV,
        selected: LV,
        insets: jV,
        layout: RV,
        canMove: eV,
        onSelect: gV,
        onMove: YV,
        newHud: wV = !1
      } = VV;
      const oV = (0, iV.useRef)(null),
        OV = (0, iV.useCallback)((() => null !== oV.current), []),
        tV = (VV, GV) => {
          if (!GV) return null;
          const FV = (0, NV.b)(VV.origin),
            kV = (0, NV.b)(GV),
            iV = (VV.to.dx - VV.from.dx) * dV.width,
            lV = (VV.to.dy - VV.from.dy) * dV.height,
            fV = GV.right - GV.left,
            KV = GV.bottom - GV.top;
          return {
            skew: {
              x: kV.x - FV.x - iV,
              y: kV.y - FV.y - lV
            },
            box: {
              left: FV.x - fV / 2,
              top: FV.y - KV / 2,
              right: FV.x + fV / 2,
              bottom: FV.y + KV / 2
            }
          }
        },
        qV = (VV, FV) => {
          var iV;
          const fV = oV.current;
          if (!fV || fV.pointerId !== VV.pointerId) return;
          oV.current = null, null === (iV = lV.current) || void 0 === iV || iV.classList.remove("Shown", "Snapped");
          const KV = kV.current;
          if (KV && null !== fV.ringStyle && KV.setAttribute("style", fV.ringStyle), FV && fV.moved) {
            const VV = yF(fV.to) ? null : yV(fV.id),
              GV = VV ? (0, NV.L)(VV, (0, NV.J)(dV.width, dV.height, jV)) : {
                x: 0,
                y: 0
              },
              FV = {
                dx: fV.to.dx + GV.x / dV.width,
                dy: fV.to.dy + GV.y / dV.height
              },
              kV = yF(fV.to) ? FV : dF(FV);
            YV(fV.id, kV.dx, kV.dy)
          } else GV(fV.id, null), FV && fV.tapPick && gV(fV.tapPick)
        };
      return {
        busy: OV,
        handlers: {
          onPointerDown: VV => {
            var GV;
            if (!KV || oV.current || !VV.target.closest(".HudPreviewHandle")) return;
            const kV = FV.current.getBoundingClientRect(),
              iV = {
                x: (VV.clientX - kV.left) / IV,
                y: (VV.clientY - kV.top) / IV
              },
              lV = (0, NV.C)(iV, MV, GF / IV),
              fV = null !== LV ? uV.m.get(LV) : void 0,
              yV = void 0 !== fV && null !== (0, NV.C)(iV, MV.filter((VV => {
                let {
                  id: GV
                } = VV;
                return fV.has(GV)
              })), GF / IV),
              dV = null !== LV && (0, cV.N)(LV) ? XV[LV] : void 0,
              jV = void 0 !== dV && (0, NV.c)(dV, iV) && (lV === LV || null !== lV && (0, lG.t)(lV, RV.hudElements[lV], wV)),
              YV = yV || jV ? LV : null,
              OV = null !== YV,
              tV = null !== YV && void 0 !== YV ? YV : lV;
            if (!tV) return;
            if (function(VV) {
                fF++;
                const GV = FV => {
                  FV.pointerId === VV && (fF = Math.max(0, fF - 1), window.removeEventListener("pointerup", GV, !0), window.removeEventListener("pointercancel", GV, !0))
                };
                window.addEventListener("pointerup", GV, !0), window.addEventListener("pointercancel", GV, !0)
              }(VV.pointerId), !eV(tV)) return void gV(OV && lV ? lV : tV);
            gV(tV);
            const [qV, AV] = null !== (GV = RV.hudElements[tV]) && void 0 !== GV ? GV : [0, 0], TV = {
              dx: qV,
              dy: AV
            }, pV = {
              skew: {
                x: 0,
                y: 0
              },
              box: XV[tV]
            };
            oV.current = {
              id: tV,
              pointerId: VV.pointerId,
              startX: VV.clientX,
              startY: VV.clientY,
              origin: XV[tV],
              from: TV,
              to: TV,
              moved: !1,
              home: yF(TV) ? {
                centre: (0, NV.b)(XV[tV]),
                anchor: pV
              } : null,
              away: yF(TV) ? null : pV,
              anchor: pV,
              ringStyle: null,
              tapPick: OV ? lV : null
            }, VV.currentTarget.setPointerCapture(VV.pointerId)
          },
          onPointerMove: VV => {
            const FV = oV.current;
            if (!FV || FV.pointerId !== VV.pointerId) return;
            const iV = VV.clientX - FV.startX,
              KV = VV.clientY - FV.startY;
            if (!FV.moved && Math.hypot(iV, KV) < FF) return;
            const XV = !FV.moved;
            var MV, LV;
            (FV.moved = !0, XV) && (FV.ringStyle = null !== (MV = null === (LV = kV.current) || void 0 === LV ? void 0 : LV.getAttribute("style")) && void 0 !== MV ? MV : null);
            const RV = (0, NV.J)(dV.width, dV.height, jV);
            if (!FV.home) {
              var eV;
              FV.to = {
                dx: 0,
                dy: 0
              }, GV(FV.id, FV.to);
              const VV = yV(FV.id),
                kV = null !== (eV = tV(FV, VV)) && void 0 !== eV ? eV : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: FV.origin
                },
                iV = (0, NV.b)(FV.origin);
              FV.home = {
                centre: VV ? (0, NV.b)(VV) : {
                  x: iV.x - FV.from.dx * dV.width,
                  y: iV.y - FV.from.dy * dV.height
                },
                anchor: kV
              }
            }
            const gV = FV.home;
            let YV = !1;
            const OV = VV => {
                YV = !1;
                let kV = (0, NV.n)(VV.box, iV / IV, KV / IV, RV);
                const lV = dV.width / 2;
                if (fV && Math.abs((0, NV.b)(FV.origin).x + kV.x - lV) <= lF / IV) {
                  const GV = lV - (0, NV.b)(FV.origin).x,
                    iV = (0, NV.n)(VV.box, GV, kV.y, RV);
                  YV = Math.abs(iV.x - GV) < .01, YV && (kV = iV)
                }
                const yV = (0, NV.y)(FV.from, kV.x - VV.skew.x, kV.y - VV.skew.y, dV.width, dV.height);
                FV.to = dF(yV), FV.anchor = VV, GV(FV.id, FV.to)
              },
              qV = (0, NV.n)(gV.anchor.box, iV / IV, KV / IV, RV),
              AV = lV.current,
              TV = (0, NV.b)(FV.origin),
              pV = ((0, cV.M)(FV.id, wV) ? iF : kF) / IV;
            if (Math.abs(TV.x + qV.x - gV.centre.x) <= pV && Math.abs(TV.y + qV.y - gV.centre.y) <= pV) FV.to = {
              dx: 0,
              dy: 0
            }, FV.anchor = gV.anchor, YV = fV && Math.abs(gV.centre.x - dV.width / 2) < 1, GV(FV.id, FV.to);
            else if (FV.away) OV(FV.away);
            else {
              var aV;
              OV(gV.anchor), FV.away = null !== (aV = tV(FV, yV(FV.id))) && void 0 !== aV ? aV : gV.anchor, OV(FV.away)
            }
            null === AV || void 0 === AV || AV.classList.add("Shown"), null === AV || void 0 === AV || AV.classList.toggle("Snapped", YV), (VV => {
              const GV = kV.current;
              if (GV) {
                const {
                  skew: FV,
                  box: kV
                } = VV.anchor;
                GV.style.left = kV.left * IV + "px", GV.style.top = kV.top * IV + "px", GV.style.width = (kV.right - kV.left) * IV + "px", GV.style.height = (kV.bottom - kV.top) * IV + "px", GV.style.translate = `${((VV.to.dx-VV.from.dx)*dV.width+FV.x)*IV}px ${((VV.to.dy-VV.from.dy)*dV.height+FV.y)*IV}px`
              }
            })(FV)
          },
          onPointerUp: VV => {
            qV(VV, !0)
          },
          onPointerCancel: VV => {
            qV(VV, !1)
          }
        }
      }
    }
    var MF = FV(10465),
      LF = FV(13062),
      jF = FV(13092),
      RF = FV(13094),
      eF = FV(13100);
    const gF = "<!DOCTYPE html><html><head></head><body></body></html>";

    function YF(VV) {
      return VV.map((VV => {
        let {
          id: GV,
          box: FV
        } = VV;
        return `${GV}:${FV.left},${FV.top},${FV.right},${FV.bottom}`
      })).join(";")
    }

    function wF(VV) {
      const GV = [],
        FV = GV => (0, cV.M)(GV) && !VV.documentElement.classList.contains((0, fG.L)(GV));
      for (const KV of VV.querySelectorAll(`[${uV.f}]`)) {
        if (KV.matches(".TouchInventoryKey.Hidden")) continue;
        const VV = FV(KV.getAttribute(uV.f)) ? KV.querySelector(".ScaleOnHover") : null,
          kV = (null !== VV && void 0 !== VV ? VV : KV).getBoundingClientRect();
        (kV.width > 0 || kV.height > 0) && GV.push({
          id: KV.getAttribute(uV.f),
          box: (0, NV.d)(kV)
        })
      }
      const kV = VV => (0, NV.N)(GV.filter((GV => {
          let {
            id: FV
          } = GV;
          return VV(FV)
        })).map((VV => {
          let {
            box: GV
          } = VV;
          return GV
        }))),
        iV = {};
      for (const KV of new Set(GV.map((VV => VV.id)))) iV[KV] = kV((VV => VV === KV));
      for (const [KV, yV] of uV.m) {
        const VV = kV((VV => yV.has(VV)));
        VV && (iV[KV] = VV)
      }
      const lV = VV.querySelector(".TouchInventoryKeys"),
        fV = lV ? (0, NV.d)(lV.getBoundingClientRect()) : null;
      return {
        boxes: iV,
        pieces: GV,
        pairHome: fV
      }
    }

    function oF(VV, GV, FV) {
      const kV = GV.right - GV.left,
        iV = GV.bottom - GV.top;
      return xG(VV, "cluster", (GV => {
        const lV = FV => {
            GV(FV);
            const kV = [...VV.querySelectorAll(`[${uV.f}]:not(.HudPreviewGhost)`)].filter((VV => uV.e.has(VV.getAttribute(uV.f)))).map((VV => (0, NV.d)(VV.getBoundingClientRect()))),
              iV = (0, NV.N)(kV);
            return iV ? {
              w: iV.right - iV.left,
              h: iV.bottom - iV.top
            } : null
          },
          fV = VV => !VV || VV.w <= kV && VV.h <= iV,
          KV = lV(1),
          yV = lV(cV.d);
        if (!KV || fV(yV)) return cV.d;
        const IV = (VV, GV, FV) => GV > VV ? 1 + (FV - VV) * (cV.d - 1) / (GV - VV) : cV.d;
        let dV = Math.floor(Math.min(cV.d, IV(KV.w, yV.w, kV), IV(KV.h, yV.h, iV)) / FV + 1e-6) * FV;
        for (; dV > 1 && !fV(lV(dV));) dV = Math.round(100 * (dV - FV)) / 100;
        return Math.max(1, dV)
      }))
    }

    function OF(VV) {
      WG(document, VV, "ends");
      const GV = (0, eF.c)(VV);
      return WG(document, VV, GV), (0, jF.c)(VV, {
        inGame: !1
      }), GV
    }

    function tF(VV) {
      return "above" === OF(VV)
    }

    function qF(VV) {
      const GV = VV.querySelector(".TouchInventoryKey.ShopKey");
      return null !== GV && "1" === getComputedStyle(GV).getPropertyValue("--touch-shop-above").trim()
    }

    function AF(VV, GV) {
      let {
        layout: FV,
        orientation: kV,
        viewport: lV,
        replicaKey: fV,
        joystickFixed: KV,
        newHud: yV = !1,
        busy: IV
      } = GV;
      const [dV, XV] = (0, iV.useState)(null), [MV, LV] = (0, iV.useState)({
        boxes: {},
        pieces: []
      }), [jV, RV] = (0, iV.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [eV, gV] = (0, iV.useState)("ends"), [YV, wV] = (0, iV.useState)(!1), [oV, OV] = (0, iV.useState)(!1), tV = (0, iV.useCallback)((VV => {
        wV(VV), VV && OV(!0)
      }), []), qV = FV.hudLayouts[kV].hudSafe;
      (0, iV.useLayoutEffect)((() => function(VV, GV) {
        const FV = VV.contentDocument;
        try {
          FV.open(), FV.write(gF), FV.close()
        } catch {
          const FV = () => {
            const kV = VV.contentDocument;
            "about:srcdoc" === (null === kV || void 0 === kV ? void 0 : kV.URL) && "complete" === kV.readyState && (VV.removeEventListener("load", FV), GV(kV))
          };
          return VV.addEventListener("load", FV), VV.srcdoc = gF, () => {
            VV.removeEventListener("load", FV)
          }
        }
        return GV(FV), () => {}
      }(VV.current, XV)), [VV]);
      const AV = (0, iV.useCallback)((() => {
          dV && ((0, lG.v)(dV), function(VV) {
            const GV = VV.querySelector(`.${qG.m}`),
              FV = GV ? `${GV.offsetHeight}px` : "",
              kV = VV.documentElement.style;
            kV.getPropertyValue(qG.f) !== FV && kV.setProperty(qG.f, FV)
          }(dV), LV(wF(dV)), RV(function(VV, GV) {
            const FV = nG(VV),
              [kV, iV, lV, fV] = GV ? (0, fG.C)(GV, window.innerWidth, window.innerHeight, FV) : FV;
            return {
              top: kV,
              right: iV,
              bottom: lV,
              left: fV
            }
          }(dV, qV)))
        }), [dV, qV]),
        TV = (0, iV.useCallback)((() => {
          dV && gV(OF(dV))
        }), [dV]),
        cV = (0, iV.useRef)((() => {}));
      return cV.current = () => {
        TV(), IV() || AV()
      }, (0, iV.useLayoutEffect)((() => {
        if (dV) return ZG(document, dV, (() => {
          cV.current()
        }), tV)
      }), [dV, tV]), (0, iV.useLayoutEffect)(TV, [TV, lV]), (0, iV.useLayoutEffect)((() => {
        dV && (WG(document, dV, eV), PG(document, dV, FV, kV, KV, yV), TV(), AV())
      }), [dV, FV, kV, eV, fV, KV, yV, lV, AV, TV]), (0, iV.useEffect)((() => {
        var VV;
        if (!dV) return;
        const GV = new ResizeObserver((() => {
          IV() || AV()
        }));
        for (const FV of dV.querySelectorAll(`[${uV.f}]`)) GV.observe(FV);
        return null === (VV = dV.fonts) || void 0 === VV || VV.ready.then(AV), () => {
          GV.disconnect()
        }
      }), [dV, AV, IV, fV]), {
        doc: dV,
        boxes: MV.boxes,
        pieces: MV.pieces,
        insets: jV,
        keysAbove: "above" === eV,
        ready: YV,
        settled: oV
      }
    }
    const TF = 250;

    function cF(VV) {
      var GV;
      const {
        layout: FV,
        orientation: lV,
        selected: fV,
        onSelect: KV,
        onMove: IV,
        canMove: dV,
        actionButtons: XV,
        joystickFixed: MV,
        presence: LV,
        keyNames: jV,
        maxHeight: eV,
        apiRef: gV,
        newHud: YV
      } = VV, {
        t: wV
      } = (0, kV.D)(), oV = function() {
        const [VV, GV] = (0, xV.d)();
        return (0, iV.useMemo)((() => ({
          width: VV,
          height: GV
        })), [VV, GV])
      }(), tV = (null !== (GV = (0, RV.e)("maxAuraLevel")) && void 0 !== GV ? GV : 0) > 0, qV = FV.hudLayouts[lV], AV = (0, iV.useRef)(null), TV = (0, iV.useRef)(null), pV = (0, iV.useRef)(null), aV = (0, iV.useRef)(null), BV = (0, iV.useRef)(null), mV = (0, iV.useRef)(null), CV = (0, sV.d)(AV).width, JV = CV > 0 ? (0, NV.G)(CV, oV.width, oV.height, eV) : 0, EV = (0, iV.useRef)((() => !1)), rV = (0, iV.useCallback)((() => EV.current()), []), ZV = `${XV}:${MV}:${tV}:${YV}`, {
        doc: WV,
        boxes: vV,
        pieces: SV,
        insets: PV,
        keysAbove: HV,
        ready: nV,
        settled: KG
      } = AF(pV, {
        layout: FV,
        orientation: lV,
        viewport: oV,
        replicaKey: ZV,
        joystickFixed: MV,
        newHud: YV,
        busy: rV
      }), yG = (0, iV.useCallback)((function(VV) {
        WV && function(VV, GV, FV, kV, iV) {
          PG(document, VV, GV, FV, kV, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === iV ? tF(VV) : ("bag" !== iV && "inventory" !== iV && "hotbar" !== iV || (0, LF.c)(VV), (0, RF.j)(VV))
        }(WV, VV, lV, MV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, YV)
      }), [WV, lV, MV, YV]), IG = (0, iV.useCallback)((VV => {
        if (!WV || !KG) return null;
        yG(VV);
        const GV = tF(WV),
          FV = function(VV, GV) {
            let {
              boxes: FV,
              pieces: kV,
              pairHome: iV
            } = VV;
            const lV = kV.find((VV => uV.l.has(VV.id)));
            if (!lV || !iV) return FV;
            const fV = (0, NV.b)(iV),
              KV = GV(lV.id),
              yV = bG(lV.box) / KV / 2,
              IV = (lV.box.bottom - lV.box.top) / KV / 2;
            return {
              ...FV,
              inventory: {
                left: fV.x - yV,
                top: fV.y - IV,
                right: fV.x + yV,
                bottom: fV.y + IV
              }
            }
          }(wF(WV), (GV => (0, cV.y)(VV, lV, GV)[2]));
        return {
          boxes: FV,
          keysAbove: GV,
          shopAlone: qF(WV)
        }
      }), [WV, KG, yG, lV]), dG = (0, iV.useRef)(null), XG = (0, iV.useRef)(null), MG = (0, iV.useRef)(FV);
      MG.current = FV;
      const LG = (0, iV.useCallback)((() => {
        null !== dG.current && (cancelAnimationFrame(dG.current), dG.current = null)
      }), []);
      (0, iV.useEffect)((() => LG), [FV, LG]);
      const jG = (0, iV.useRef)(-1 / 0),
        {
          lockable: RG
        } = VV,
        eG = (0, iV.useCallback)((function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (yG(VV, GV), jG.current = performance.now(), !KG || 0 === FV.hudLayouts[lV].hudLocked.length) return;
          const kV = FV;
          LG(), dG.current = requestAnimationFrame((() => {
            var FV;
            if (dG.current = null, MG.current !== kV) return;
            const iV = (null === (FV = XG.current) || void 0 === FV ? void 0 : FV.from) === kV ? XG.current.measured : IG(kV);
            iV && (XG.current = {
              from: kV,
              measured: iV
            }), yG(iV ? QG(kV, VV, lV, oV, IG, {
              canKeep: RG,
              passes: 1,
              before: iV
            }) : VV, GV)
          }))
        }), [yG, KG, FV, lV, oV, IG, RG, LG]),
        gG = XF({
          preview: (VV, GV) => {
            GV ? eG((0, cV.ib)(FV, lV, VV, GV), VV) : (LG(), yG(FV, VV))
          },
          stageRef: TV,
          ringRef: aV,
          centreLineRef: BV,
          snapCentre: FV.hudSnapCentre,
          ready: KG,
          measure: VV => {
            const GV = WV && nV ? wF(WV).boxes[VV] : void 0;
            return GV && (0, NV.f)(GV, oV.width, oV.height) ? GV : null
          },
          k: JV,
          viewport: oV,
          boxes: vV,
          pieces: SV,
          selected: fV,
          insets: PV,
          layout: qV,
          canMove: dV,
          onSelect: KV,
          onMove: (VV, GV, FV) => {
            LG(), IV(VV, GV, FV)
          },
          newHud: YV
        });
      (0, iV.useLayoutEffect)((() => {
        EV.current = gG.busy
      }), [gG.busy]);
      const YG = (0, iV.useRef)([]),
        wG = (0, iV.useRef)(qV.hudElements);
      (0, iV.useEffect)((() => {
        for (const iV of Object.keys(qV.hudElements)) {
          var VV, GV, FV, kV;
          (null !== (VV = null === (GV = qV.hudElements[iV]) || void 0 === GV ? void 0 : GV[2]) && void 0 !== VV ? VV : 1) > (null !== (FV = null === (kV = wG.current[iV]) || void 0 === kV ? void 0 : kV[2]) && void 0 !== FV ? FV : 1) && dV(iV) && !(0, lG.t)(iV, qV.hudElements[iV], YV) && YG.current.push(...(0, uV.G)(iV, HV, dV))
        }
        wG.current = qV.hudElements
      }), [qV.hudElements, dV, HV, YV]), (0, iV.useEffect)((() => {
        if (!nV) return;
        const VV = (0, NV.J)(oV.width, oV.height, PV);
        for (const FV of (0, uV.C)(YG.current.splice(0), vV, VV, dV)) {
          const kV = vV[FV];
          if (!kV || gG.busy() || !(0, NV.f)(kV, oV.width, oV.height)) continue;
          const iV = (0, NV.L)(kV, VV);
          if (0 !== iV.x || 0 !== iV.y) {
            var GV;
            const [VV, kV] = null !== (GV = qV.hudElements[FV]) && void 0 !== GV ? GV : [0, 0];
            IV(FV, VV + iV.x / oV.width, kV + iV.y / oV.height, !0)
          }
        }
      }), [vV, nV]), (0, iV.useImperativeHandle)(gV, (() => ({
        setScale: (VV, GV) => {
          eG((0, cV.ib)(FV, lV, VV, {
            scale: GV
          }))
        },
        setKeyStyle: VV => {
          yG({
            ...FV,
            ...VV
          })
        },
        keepLocks: (VV, GV) => (LG(), QG(VV, GV, lV, oV, IG, {
          canKeep: RG
        })),
        setSafe: VV => {
          const GV = (0, fG.C)(VV, oV.width, oV.height, nG(null !== WV && void 0 !== WV ? WV : document));
          eG((0, cV.lb)(FV, lV, VV)), mV.current && (mV.current.style.inset = GV.map((VV => VV * JV + "px")).join(" "))
        }
      })), [yG, eG, IG, LG, RG, WV, FV, lV, oV, JV]);
      const oG = (0, cV.q)(qV.hudElements),
        OG = fV ? vV[fV] : void 0,
        tG = fV ? (0, uV.v)(fV, XV, wV, jV) : "",
        qG = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        AG = fV && OG ? function(VV, GV, FV, kV, iV, lV, fV) {
          var KV;
          let yV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const IV = (GV.left + GV.right) / 2,
            dV = (GV.top + GV.bottom) / 2,
            XV = ([...FV].reduce(((VV, GV) => VV + (GG.test(GV) ? QV : hV)), 0) * fV + VG) / iV,
            MV = bV * fV / iV,
            LV = FG / iV,
            jV = {
              Above: {
                left: IV - XV / 2,
                top: GV.top - LV - MV,
                right: IV + XV / 2,
                bottom: GV.top - LV
              },
              Below: {
                left: IV - XV / 2,
                top: GV.bottom + LV,
                right: IV + XV / 2,
                bottom: GV.bottom + LV + MV
              },
              Left: {
                left: GV.left - LV - XV,
                top: dV - MV / 2,
                right: GV.left - LV,
                bottom: dV + MV / 2
              },
              Right: {
                left: GV.right + LV,
                top: dV - MV / 2,
                right: GV.right + LV + XV,
                bottom: dV + MV / 2
              }
            },
            RV = (0, uV.p)(VV, yV),
            eV = kV.filter((FV => {
              let {
                id: kV,
                box: iV
              } = FV;
              return kV !== VV && !(RV.includes(kV) && iG(iV, GV))
            }));
          return null !== (KV = kG.find((VV => {
            const GV = jV[VV];
            return GV.left >= 0 && GV.top >= 0 && GV.right <= lV.width && GV.bottom <= lV.height && !eV.some((VV => {
              let {
                box: FV
              } = VV;
              return (0, NV.j)(GV, FV, 0)
            }))
          }))) && void 0 !== KV ? KV : null
        }(fV, OG, tG, SV, JV, oV, qG, YV) : null,
        TG = fV ? (0, zV.d)(fV, SV, qV, YV) : [],
        cG = new Set((0, lG.r)(qV.hudElements, YV)),
        pG = TG.join(),
        mG = (0, iV.useRef)(VV.onReady);
      mG.current = VV.onReady, (0, iV.useEffect)((() => {
        var VV;
        null === (VV = mG.current) || void 0 === VV || VV.call(mG, KG)
      }), [KG]);
      const DG = (0, iV.useRef)(VV.onMeasured);
      (0, iV.useLayoutEffect)((() => {
        DG.current = VV.onMeasured
      }));
      const CG = (0, iV.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        UG = [YF(SV), oV.width, oV.height, PV.top, PV.right, PV.bottom, PV.left, nV, ZV].join("|");
      (0, iV.useEffect)((() => {
        const VV = pG ? pG.split(",") : [],
          GV = () => {
            var GV;
            null === (GV = DG.current) || void 0 === GV || GV.call(DG, vV, VV, CG.current.caps)
          };
        let FV;
        const kV = () => {
          const VV = MG.current;
          if (!WV || VV === CG.current.layout && UG === CG.current.input) return !1;
          const iV = jG.current + TF - performance.now();
          return VV === CG.current.layout && (iV > 0 || rV()) ? (FV = setTimeout((() => {
            kV() && GV()
          }), Math.max(iV, TF / 4)), !1) : (CG.current = {
            layout: VV,
            input: UG,
            caps: {
              hotbar: sG(WV, cV.h),
              cluster: oF(WV, (0, NV.J)(oV.width, oV.height, PV), cV.h)
            }
          }, !0)
        };
        return kV(), GV(), () => {
          clearTimeout(FV)
        }
      }), [vV, pG, WV, oV, PV, UG, rV]);
      const JG = VV => ({
        left: VV.left * JV,
        top: VV.top * JV,
        width: (VV.right - VV.left) * JV,
        height: (VV.bottom - VV.top) * JV
      });
      return (0, OV.jsx)("div", {
        ref: AV,
        className: "HudPreviewBox",
        style: {
          height: oV.height * JV
        },
        children: (0, OV.jsxs)("div", {
          ref: TV,
          className: "HudPreviewStage",
          style: {
            width: oV.width * JV,
            height: oV.height * JV
          },
          children: [(0, OV.jsx)("iframe", {
            ref: pV,
            className: "HudPreviewFrame",
            title: wV("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: oV.width,
              height: oV.height,
              transform: `scale(${JV})`
            }
          }), WV && (0, DV.createPortal)((0, OV.jsx)(aG, {
            presence: LV,
            portraitPhone: (0, BG.v)(oV.width, oV.height),
            hidden: oG,
            actionButtons: XV,
            joystickFixed: MV,
            keysAbove: HV,
            auraBar: tV,
            moved: cG,
            newHud: YV
          }), WV.body), (0, OV.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...gG.handlers,
            ...MF.d,
            children: [(0, OV.jsx)("div", {
              ref: mV,
              className: "HudPreviewSafeZone",
              style: {
                top: PV.top * JV,
                right: PV.right * JV,
                bottom: PV.bottom * JV,
                left: PV.left * JV
              }
            }), SV.map(((VV, GV) => {
              let {
                id: FV,
                box: kV
              } = VV;
              return (0, OV.jsx)("div", {
                className: "HudPreviewHandle",
                style: JG((0, NV.q)(kV, GF / JV))
              }, `${FV}:${GV}`)
            })), qV.hudLocked.filter((VV => !(0, lG.m)(VV, YV))).map((VV => {
              const GV = vV[VV];
              return GV && (0, OV.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: GV.right * JV,
                  top: GV.top * JV
                },
                children: (0, OV.jsx)(UV.e, {
                  name: "lock"
                })
              }, VV)
            })), (0, OV.jsx)("div", {
              ref: BV,
              className: "HudPreviewCentreLine",
              style: {
                left: oV.width / 2 * JV
              }
            }), fV && OG && (0, OV.jsx)("div", {
              ref: aV,
              className: yV()("HudPreviewRing", {
                Fixed: !dV(fV),
                Overlap: TG.length > 0
              }),
              style: JG(OG),
              children: AG && (0, OV.jsx)("span", {
                className: yV()("HudPreviewRingLabel", AG),
                children: tG
              })
            })]
          })]
        })
      })
    }
    var pF = FV(5755);
    const aF = "hudFullScreen";

    function BF(VV) {
      let {
        onClose: GV,
        onUndo: FV,
        undoSteps: lV,
        closePopup: fV,
        children: KV,
        ...IV
      } = VV;
      const {
        t: XV
      } = (0, kV.D)(), MV = (0, iV.useRef)(null);
      (0, nV.v)("popup", MV, GV),
      function(VV) {
        const GV = (0, iV.useRef)(VV);
        GV.current = VV, (0, iV.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [aF]: !0
          }, "");
          let VV = !1;
          const FV = () => {
            VV = !0, GV.current()
          };
          return window.addEventListener("popstate", FV), () => {
            var GV;
            window.removeEventListener("popstate", FV), !VV && null !== (GV = window.history.state) && void 0 !== GV && GV[aF] && window.history.back()
          }
        }), [])
      }(GV), (0, iV.useEffect)((() => {
        function VV(VV) {
          if ("Escape" === VV.key) {
            if (VV.stopPropagation(), VV.repeat) return;
            (null !== fV && void 0 !== fV ? fV : GV)()
          }
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), [GV, fV]);
      const [LV, jV] = (0, iV.useState)(!1), {
        onReady: RV
      } = IV, eV = (0, iV.useCallback)((VV => {
        jV(VV), null === RV || void 0 === RV || RV(VV)
      }), [RV]), gV = (0, iV.useRef)(null), YV = (0, iV.useRef)(null);
      (0, pF.e)(gV, !LV), (0, pF.e)(YV, !LV);
      const wV = (0, iV.useRef)(null),
        oV = (0, sV.d)(wV).height;
      return (0, DV.createPortal)((0, OV.jsxs)("div", {
        ref: MV,
        className: yV()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === IV.orientation
        }),
        children: [(0, OV.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, OV.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, OV.jsx)("div", {
              ref: gV,
              children: (0, OV.jsx)(dV.W, {
                className: "HudEditorUndo",
                disabled: 0 === lV,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: FV,
                children: XV("hudLayout:undo")
              })
            }), (0, OV.jsx)(dV.d, {
              className: "HudEditorDone",
              onClick: GV,
              padDefaultFocus: !0,
              children: XV("hudLayout:done")
            })]
          }), (0, OV.jsx)("div", {
            ref: YV,
            className: "HudEditorScroll",
            children: KV
          })]
        }), (0, OV.jsx)("div", {
          ref: wV,
          className: "HudEditorStage",
          children: oV > 0 && (0, OV.jsx)(cF, {
            ...IV,
            maxHeight: oV,
            onReady: eV
          })
        })]
      }), document.body)
    }
    var mF = FV(13107);
    const DF = [{
        colour: FV(4372).b,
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
      CF = 250;

    function UF(VV) {
      let {
        colour: GV,
        previewApi: FV,
        flushRef: lV
      } = VV;
      const {
        t: fV
      } = (0, kV.D)(), [KV, yV] = (0, iV.useState)(null), IV = (0, iV.useRef)(null), dV = (0, iV.useRef)(), XV = (0, iV.useRef)(!1), MV = (0, iV.useCallback)((() => {
        clearTimeout(dV.current), null !== IV.current && ((0, cV.W)(IV.current), IV.current = null)
      }), []);
      (0, iV.useEffect)((() => MV), [MV]);
      const LV = (0, iV.useCallback)((() => {
        MV(), yV(null)
      }), [MV]);
      return (0, iV.useImperativeHandle)(lV, (() => LV), [LV]), (0, OV.jsx)(mF.d, {
        label: fV("hudLayout:keyColour"),
        value: null !== KV && void 0 !== KV ? KV : GV,
        swatches: DF.map((VV => ({
          colour: VV.colour,
          label: fV(`hudLayout:keyColour_${VV.name}`)
        }))),
        customLabel: fV("hudLayout:keyColourCustom"),
        onChange: VV => {
          var GV;
          IV.current = VV, yV(VV), null === (GV = FV.current) || void 0 === GV || GV.setKeyStyle({
            hudKeyColour: VV
          }), clearTimeout(dV.current), dV.current = setTimeout(LV, CF), XV.current || (XV.current = !0, (0, AV.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const JF = ".HudEditorScroll",
      EF = 150,
      uF = 1500;
    const rF = VV => `${Math.round(100*VV)}%`;

    function ZF(VV) {
      let {
        info: GV,
        tuple: FV,
        props: iV
      } = VV;
      const {
        t: lV
      } = (0, kV.D)();
      return (0, OV.jsx)(jV.g, {
        name: lV("hudLayout:size"),
        min: cV.g,
        max: cV.d,
        step: cV.h,
        initValue: FV[2],
        disabled: iV.locked.has(GV.id),
        selectableMax: iV.scaleCaps[GV.id],
        cappedNote: lV("hudLayout:sizeCapped"),
        format: rF,
        onChange: VV => {
          iV.onScalePreview(GV.id, VV)
        },
        onChangeComplete: VV => {
          iV.onScale(GV.id, VV)
        }
      })
    }

    function WF(VV) {
      const {
        t: GV
      } = (0, kV.D)(), {
        present: FV,
        elements: lV,
        selected: fV,
        onSelect: KV,
        onHidden: IV,
        onReset: dV,
        note: XV,
        actionButtons: MV,
        keyNames: LV,
        locked: jV,
        lockable: RV,
        onLocked: eV
      } = VV, {
        rowIconsOpen: gV,
        onRowIconsOpen: YV,
        newHud: wV = !1
      } = VV, oV = (0, iV.useRef)(null), tV = null !== fV && (gV || !(0, cV.M)(fV, wV));
      return (0, iV.useEffect)((() => {
        var VV;
        const GV = fV ? null === (VV = oV.current) || void 0 === VV ? void 0 : VV.querySelector(`[data-hud-row="${fV}"]`) : null;
        if (!GV) return;
        const FV = GV.closest(JF),
          kV = performance.now();
        let iV = null;
        const lV = () => {
            clearInterval(yV), null === FV || void 0 === FV || FV.removeEventListener("scroll", KV)
          },
          KV = () => {
            KF() || lV()
          },
          yV = setInterval((() => {
            const VV = performance.now();
            VV - kV > uF ? lV() : KF() ? iV = null : null === iV ? iV = VV : VV - iV >= EF && (lV(), function(VV) {
              const GV = VV.closest(JF);
              if (!GV) return;
              const {
                top: FV,
                bottom: kV
              } = GV.getBoundingClientRect(), iV = FV + 8, lV = kV - 8, fV = VV.getBoundingClientRect();
              fV.top < iV ? GV.scrollBy({
                top: fV.top - iV,
                behavior: "smooth"
              }) : fV.bottom > lV && GV.scrollBy({
                top: Math.min(fV.bottom - lV, fV.top - iV),
                behavior: "smooth"
              })
            }(GV))
          }), 50);
        return null === FV || void 0 === FV || FV.addEventListener("scroll", KV, {
          passive: !0
        }), lV
      }), [fV, tV]), (0, OV.jsx)("div", {
        ref: oV,
        className: "SettingBoxGroup HudElementList",
        children: (0, uV.s)(wV).filter((VV => FV.has(VV.id) && (gV || !(0, cV.M)(VV.id, wV)))).map((FV => {
          const kV = (0, cV.A)(lV, FV.id),
            iV = (0, cV.r)(lV, FV.id),
            oV = FV.id === fV,
            tV = XV(FV.id, oV);
          return (0, OV.jsxs)("div", {
            "data-hud-row": FV.id,
            className: yV()("SettingBox HudElementRow", {
              Open: oV,
              Hidden: iV,
              Child: void 0 !== FV.parent,
              Grandchild: (0, uV.p)(FV.id, wV).length > 1
            }),
            children: [(0, OV.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, OV.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": oV,
                onClick: () => {
                  KV(FV.id)
                },
                children: (0, OV.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, uV.v)(FV.id, MV, GV, LV), 1 !== kV[2] && !oV && (0, OV.jsxs)(OV.Fragment, {
                    children: [" ", (0, OV.jsx)("span", {
                      className: "HudElementRowSize",
                      children: rF(kV[2])
                    })]
                  }), " ", (0, OV.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, OV.jsx)(vV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FV.id,
                actionButtons: MV,
                keyNames: LV,
                locked: jV.has(FV.id),
                lockable: RV(FV.id),
                onLocked: eV
              }), (0, cV.N)(FV.id) && (0, OV.jsx)(SV, {
                className: "HudElementRowIcon",
                open: gV,
                name: (0, uV.v)(FV.id, MV, GV, LV),
                onToggle: YV
              }), !(0, cV.N)(FV.id) && (0, OV.jsx)(ZV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FV.id,
                elements: lV,
                actionButtons: MV,
                keyNames: LV,
                onHidden: IV
              }), (0, OV.jsx)(WV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: jV.has(FV.id),
                sizeOnly: (0, lG.m)(FV.id, wV),
                id: FV.id,
                elements: lV,
                actionButtons: MV,
                keyNames: LV,
                onReset: dV
              })]
            }), oV && (0, OV.jsx)(ZF, {
              info: FV,
              tuple: kV,
              props: VV
            }), tV && (0, OV.jsx)("div", {
              className: "HudElementNote",
              children: tV
            })]
          }, FV.id)
        }))
      })
    }
    var vF = FV(6912);
    const SF = 2,
      PF = VV => {
        const GV = fG.t * ("sides" === VV ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(GV / SF) * SF)
      };

    function HF(VV, GV, FV) {
      const [kV, iV, lV, fV] = VV;
      return "sides" === GV ? [kV, FV, lV, FV] : [FV, iV, FV, fV]
    }
    const nF = [null, null, null, null],
      xF = VV => `${VV}px`;

    function sF(VV) {
      let {
        safe: GV,
        onPreview: FV,
        onCommit: lV
      } = VV;
      const {
        t: fV
      } = (0, kV.D)(), KV = (0, fG.C)(null !== GV && void 0 !== GV ? GV : nF, window.innerWidth, window.innerHeight, nG(document).map(Math.round)), yV = (0, iV.useRef)(null !== GV && void 0 !== GV ? GV : nF);
      yV.current = null !== GV && void 0 !== GV ? GV : nF;
      const IV = VV => {
        const GV = Math.min(PF(VV), "sides" === VV ? Math.max(KV[1], KV[3]) : Math.max(KV[0], KV[2]));
        return (0, OV.jsx)(jV.g, {
          name: fV("sides" === VV ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: PF(VV),
          step: SF,
          initValue: GV,
          format: xF,
          onChange: GV => {
            FV(HF(yV.current, VV, GV))
          },
          onChangeComplete: kV => {
            if (kV === GV) return void FV(yV.current);
            const iV = HF(yV.current, VV, kV);
            yV.current = iV, lV(iV), (0, AV.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: VV
            })
          }
        })
      };
      return (0, OV.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, OV.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, OV.jsx)("div", {
            children: fV("hudLayout:safeZone")
          }), (0, OV.jsx)(dV.W, {
            active: null === GV,
            pressed: null === GV,
            onClick: () => {
              lV(null)
            },
            children: fV("hudLayout:safeZoneAuto")
          })]
        }), IV("sides"), IV("ends")]
      })
    }
    const NF = 50;
    const zF = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function bF(VV) {
      let {
        onClose: GV
      } = VV;
      const {
        t: FV
      } = (0, kV.D)(), lV = (0, cV.gb)(), {
        clientEscMenuOptions: fV
      } = (0, XV.l)(["clientEscMenuOptions"]), KV = (0, pV.f)(), yV = fV.experimentalNewHud, IV = lV.hudLayouts[KV], [MV, LV] = (0, iV.useState)(null), {
        rowIconsOpen: RV,
        onRowIconsOpen: eV,
        select: gV
      } = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [kV, lV] = (0, iV.useState)((() => (0, cV.T)(FV).some((GV => void 0 !== VV.hudElements[GV] || VV.hudLocked.includes(GV))))), fV = (0, iV.useCallback)((VV => {
          GV(VV), (0, cV.M)(VV, FV) && lV(!0)
        }), [GV, FV]);
        return {
          rowIconsOpen: kV,
          onRowIconsOpen: lV,
          select: fV
        }
      }(IV, LV, yV), [YV, wV] = (0, iV.useState)([]), [oV, tV] = (0, iV.useState)(null), [qV, TV] = function() {
        const [VV, GV] = (0, iV.useState)({}), FV = (0, iV.useCallback)((VV => {
          GV((GV => [...new Set([...Object.keys(GV), ...Object.keys(VV)])].every((FV => GV[FV] === VV[FV])) ? GV : VV))
        }), []);
        return [VV, FV]
      }(), aV = (0, iV.useCallback)(((VV, GV, FV) => {
        wV(GV), TV(FV);
        const kV = Object.keys(VV);
        tV((VV => (null === VV || void 0 === VV ? void 0 : VV.size) === kV.length && kV.every((GV => VV.has(GV))) ? VV : new Set(kV)))
      }), [TV]), {
        gameState: BV
      } = (0, XV.l)(["gameState"]), [mV] = (0, iV.useState)((() => "inGame" === BV ? (0, dG.C)(document) : dG.e)), DV = (0, iV.useRef)(null), CV = (0, vF.m)(fV.joystickMode), JV = fV.touchActionButtons, EV = (0, iV.useMemo)((() => (0, dG.z)(mV, JV)), [mV, JV]), rV = (0, iV.useMemo)((() => new Set((0, dG.x)(mV, JV).map((VV => dG.i[VV])))), [mV, JV]);
      (0, iV.useEffect)((() => {
        (0, AV.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const ZV = function(VV, GV) {
          const FV = (0, iV.useRef)([]),
            kV = (0, iV.useRef)(VV),
            [lV, fV] = (0, iV.useState)(0),
            KV = (0, iV.useCallback)((VV => {
              VV !== kV.current && (FV.current.push(kV.current), FV.current.length > NF && FV.current.shift(), kV.current = VV, fV(FV.current.length))
            }), []);
          (0, iV.useEffect)((() => {
            KV((0, cV.m)())
          }), [VV, KV]), (0, iV.useEffect)((() => {
            FV.current = [], fV(0)
          }), [GV]);
          const yV = (0, iV.useCallback)((VV => {
            KV((0, cV.m)()), VV() && (kV.current = (0, cV.m)())
          }), [KV]);
          return {
            steps: lV,
            onUndo: (0, iV.useCallback)((() => {
              KV((0, cV.m)());
              const VV = FV.current.pop();
              fV(FV.current.length), VV && yV((() => (0, cV.bb)(VV)))
            }), [KV, yV]),
            amend: yV
          }
        }(lV, KV),
        WV = (0, iV.useRef)(null),
        [vV, SV] = (0, iV.useState)(!1),
        PV = (0, iV.useCallback)((() => {
          SV(!1)
        }), []),
        nV = (0, iV.useMemo)((() => new Set(IV.hudLocked.filter((VV => !(0, lG.m)(VV, yV))))), [IV.hudLocked, yV]),
        xV = VV => {
          var GV, FV;
          const kV = (0, cV.m)(),
            iV = VV(kV);
          return (0, cV.bb)(null !== (GV = null === (FV = DV.current) || void 0 === FV ? void 0 : FV.keepLocks(kV, iV)) && void 0 !== GV ? GV : iV)
        },
        sV = (VV, GV) => xV((FV => (0, cV.ib)(FV, KV, VV, GV))),
        NV = VV => ("joystick" !== VV || CV) && !(0, lG.t)(VV, IV.hudElements[VV], yV),
        zV = VV => ("joystick" !== VV || CV) && !nV.has(VV) && !(0, lG.m)(VV, yV),
        bV = new Set((0, uV.s)(yV).map((VV => VV.id)).filter((VV => {
          const GV = cV.v[VV].hiddenByDefault && !(0, dG.t)(mV, VV);
          return null === oV || oV.has(VV) || (0, cV.r)(IV.hudElements, VV) && !GV
        }))),
        hV = {
          present: bV,
          actionButtons: JV,
          keyNames: EV,
          scaleCaps: qV,
          elements: IV.hudElements,
          selected: MV,
          onSelect: gV,
          rowIconsOpen: RV,
          onRowIconsOpen: eV,
          newHud: yV,
          onScalePreview: (VV, GV) => {
            var FV;
            null === (FV = DV.current) || void 0 === FV || FV.setScale(VV, GV)
          },
          onScale: (VV, GV) => {
            sV(VV, {
              scale: GV
            }), (0, AV.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${VV}`
            })
          },
          onHidden: (VV, GV) => {
            sV(VV, {
              hidden: GV
            }), (0, AV.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${GV?"hide":"show"}:${VV}`
            })
          },
          onReset: VV => {
            sV(VV, (0, lG.m)(VV, yV) ? {
              scale: 1
            } : cV.b)
          },
          locked: nV,
          lockable: NV,
          onLocked: (VV, GV) => {
            xV((FV => (0, cV.jb)(FV, KV, VV, GV)))
          },
          note: (VV, GV) => {
            const kV = GV && YV.length > 0 ? (0, OV.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, OV.jsx)(UV.e, {
                name: "triangle-exclamation"
              }), FV("hudLayout:overlapsNote", {
                names: (0, uV.u)(YV, JV, FV, EV)
              })]
            }) : null;
            if (GV && function(VV, GV) {
                return "joystick" === VV && !GV
              }(VV, CV)) return (0, OV.jsxs)(OV.Fragment, {
              children: [kV, (0, OV.jsx)("span", {
                children: FV("hudLayout:floatingJoystickNote")
              }), (0, OV.jsx)(HV, {})]
            });
            if (kV) return kV;
            const iV = GV && nV.has(VV) ? FV("hudLayout:lockedNote") : null,
              lV = GV && rV.has(VV) ? FV("hudLayout:contextSlotNote") : null;
            if (iV || lV) return (0, OV.jsxs)(OV.Fragment, {
              children: [iV && (0, OV.jsx)("span", {
                children: iV
              }), lV && (0, OV.jsx)("span", {
                children: lV
              })]
            });
            if (GV && (0, lG.t)(VV, IV.hudElements[VV], yV) && zV(VV)) return FV("hudLayout:rowIconNote");
            const fV = (0, lG.m)(VV, yV) ? "hudLayout:menuKeyNote" : zF[VV];
            return GV && fV ? FV(fV) : (0, uV.z)(VV) && (0, cV.r)(IV.hudElements, VV) ? FV("hudLayout:inventoryHiddenNote", {
              name: (0, uV.v)(VV, JV, FV, EV)
            }) : null
          }
        };
      return (0, OV.jsxs)(BF, {
        layout: lV,
        orientation: KV,
        selected: MV,
        onSelect: gV,
        onMove: function(VV, GV, FV) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? ZV.amend((() => sV(VV, {
            dx: GV,
            dy: FV
          }))) : (sV(VV, {
            dx: GV,
            dy: FV
          }), (0, AV.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${VV}`
          }))
        },
        canMove: zV,
        actionButtons: JV,
        joystickFixed: CV,
        presence: mV,
        keyNames: EV,
        apiRef: DV,
        onMeasured: aV,
        lockable: NV,
        newHud: yV,
        onClose: GV,
        onUndo: () => {
          var VV;
          null === (VV = WV.current) || void 0 === VV || VV.call(WV), ZV.onUndo()
        },
        undoSteps: ZV.steps,
        closePopup: vV ? PV : null,
        children: [(0, OV.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, OV.jsx)("div", {
            className: "HudLayoutHint",
            children: FV("hudLayout:editorHint")
          }), (0, OV.jsx)("div", {
            className: "HudLayoutOrientation",
            children: FV("landscape" === KV ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, OV.jsx)(WF, {
            ...hV
          }), (0, OV.jsx)("div", {
            className: "HudLayoutHeading",
            children: FV("hudLayout:lookHeading")
          }), (0, OV.jsx)(UF, {
            colour: lV.hudKeyColour,
            flushRef: WV,
            previewApi: DV
          }), (0, OV.jsx)(jV.g, {
            name: FV("hudLayout:opacity"),
            min: cV.c,
            max: 1,
            step: .05,
            initValue: lV.hudKeyOpacity,
            format: VV => `${Math.round(100*VV)}%`,
            circleInfoText: FV("hudLayout:opacityInfo"),
            onChange: VV => {
              var GV;
              null === (GV = DV.current) || void 0 === GV || GV.setKeyStyle({
                hudKeyOpacity: VV
              })
            },
            onChangeComplete: VV => {
              (0, cV.X)(VV), (0, AV.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, OV.jsx)(jV.e, {
            label: FV("hudLayout:shape"),
            options: cV.D.map((VV => ({
              value: VV,
              label: FV(`hudLayout:shape_${VV}`)
            }))),
            value: lV.hudShape,
            onChange: VV => {
              xV((GV => ({
                ...GV,
                hudShape: VV
              }))), (0, AV.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: VV
              })
            }
          }), (0, OV.jsx)("div", {
            className: "HudLayoutHeading",
            children: FV("hudLayout:layoutHeading")
          }), (0, OV.jsx)(sF, {
            safe: IV.hudSafe,
            onCommit: VV => {
              xV((GV => (0, cV.lb)(GV, KV, VV)))
            },
            onPreview: VV => {
              var GV;
              null === (GV = DV.current) || void 0 === GV || GV.setSafe(VV)
            }
          }), (0, OV.jsx)(jV.d, {
            label: FV("hudLayout:snapCentre"),
            checked: lV.hudSnapCentre,
            onClick: VV => {
              (0, cV.$)(VV)
            },
            circleInfoText: FV("hudLayout:snapCentreInfo")
          }), (0, OV.jsx)(dV.N, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              SV(!0)
            },
            children: FV("hudLayout:resetAll")
          })]
        }), vV && (0, OV.jsx)(hF, {
          close: PV
        })]
      })
    }

    function hF(VV) {
      let {
        close: GV
      } = VV;
      return (0, DV.createPortal)((0, OV.jsx)(JV.b, {
        close: GV,
        disableExitButton: !0,
        body: (0, OV.jsx)(JV.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              GV(), (0, cV.S)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: GV
          }
        })
      }), document.body)
    }

    function QF() {
      const {
        t: VV
      } = (0, kV.D)(), [GV, FV] = (0, iV.useState)(!1), lV = (0, iV.useCallback)((() => {
        FV(!1)
      }), []);
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(CV.e, {
          icon: "arrows-up-down-left-right",
          title: VV("hudLayout:title"),
          sub: VV("hudLayout:entrySub"),
          onClick: () => {
            FV(!0)
          }
        }), GV && (0, OV.jsx)(bF, {
          onClose: lV
        })]
      })
    }

    function Vk() {
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(QF, {}), (0, OV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, OV.jsx)(aV, {}), (0, OV.jsx)(qV, {}), (0, OV.jsx)(wV.e, {}), (0, OV.jsx)(mV, {})]
        })]
      })
    }
    var Gk = FV(12890),
      Fk = FV(12884),
      kk = FV(2351);

    function ik() {
      const {
        t: VV
      } = (0, kV.D)(), GV = (0, Gk.o)(), FV = Fk.f.filter((VV => void 0 !== GV[VV])).length;
      return (0, OV.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, OV.jsxs)(yk, {
          title: VV("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Fk.f.map(((VV, FV) => (0, OV.jsx)(lk, {
            phraseKey: VV,
            number: FV + 1,
            custom: GV[VV]
          }, VV))), FV > 1 && (0, OV.jsx)(dV.N, {
            className: "QuickChatPhrasesResetAll",
            onClick: Gk.f,
            children: VV("quickChat:resetAll")
          })]
        })
      })
    }

    function lk(VV) {
      let {
        phraseKey: GV,
        number: FV,
        custom: lV
      } = VV;
      const {
        t: fV
      } = (0, kV.D)(), KV = fV(GV), yV = null !== lV && void 0 !== lV ? lV : KV, XV = (0, iV.useRef)(null);
      return (0, iV.useEffect)((() => {
        const VV = XV.current;
        return () => {
          var FV;
          VV && (null !== (FV = (0, Gk.b)()[GV]) && void 0 !== FV ? FV : KV) === yV && (0, Gk.l)(GV, VV.value, KV)
        }
      }), [GV, KV, yV]), (0, OV.jsxs)(IV.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, OV.jsx)(kk.c, {
          domRef: XV,
          className: "QuickChatPhraseInput",
          defaultValue: yV,
          maxLength: yG.yc,
          ariaLabel: fV("quickChat:phraseNumber", {
            number: FV
          }),
          onEnter: () => {
            var VV;
            null === (VV = XV.current) || void 0 === VV || VV.blur()
          },
          onBlur: () => {
            var VV;
            const FV = XV.current;
            FV && ((0, Gk.l)(GV, FV.value, KV), FV.value = null !== (VV = (0, Gk.b)()[GV]) && void 0 !== VV ? VV : KV)
          }
        }, yV), (0, OV.jsx)(dV.W, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === lV,
          ariaLabel: fV("quickChat:resetPhrase", {
            number: FV
          }),
          onClick: () => {
            (0, Gk.j)(GV)
          },
          children: (0, OV.jsx)(UV.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var fk = FV(6819);

    function Kk() {
      const {
        t: VV
      } = (0, kV.D)(), {
        isTouchScreen: GV,
        clientEscMenuOptions: FV,
        gameState: fV
      } = (0, XV.l)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), KV = (0, RV.l)("ezBridging"), yV = (0, RV.l)("ezTowering"), IV = "inGame" !== fV || !0 === KV, eV = "inGame" !== fV || !0 === yV, [, gV] = (0, iV.useReducer)((VV => VV + 1), 0), wV = (0, YV.h)(), [oV, tV] = (0, iV.useState)(fk.c);
      return (0, OV.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [wV && (0, OV.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, OV.jsx)("div", {
            children: VV("controller:settingsControlsNote")
          }), (0, OV.jsx)(dV.W, {
            onClick: () => {
              XV.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: VV("controller:settingsOpenController")
          })]
        }), (0, MV.isTouchscreen)() && !(0, MV.isMobile)() && (0, OV.jsx)(jV.d, {
          label: VV("settingsMenu:useTouchControls"),
          checked: oV,
          onClick: VV => {
            (0, fk.b)(VV), tV(VV)
          }
        }), GV && (0, OV.jsx)(Vk, {}), "mouseOnly" !== (0, LV.b)() && (0, OV.jsx)(jV.g, {
          name: VV("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: FV.touchscreenSensitivity,
          onChange: VV => {
            XV.e.setClientEscMenuOptions({
              touchscreenSensitivity: VV
            })
          }
        }), !(0, MV.isMobile)() && (0, OV.jsx)(jV.g, {
          name: VV("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: FV.mouseSensitivity,
          onChange: VV => {
            XV.e.setClientEscMenuOptions({
              mouseSensitivity: VV
            })
          }
        }), (0, OV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [IV && (0, OV.jsx)(jV.d, {
            label: VV("settingsMenu:ezBridging"),
            checked: FV.ezBridging,
            onClick: VV => {
              XV.e.setClientEscMenuOptions({
                ezBridging: VV
              })
            },
            circleInfoText: VV("settingsMenu:ezBridgingInfo")
          }), eV && (0, OV.jsx)(jV.d, {
            label: VV("settingsMenu:ezTowering"),
            checked: FV.ezTowering,
            onClick: VV => {
              XV.e.setClientEscMenuOptions({
                ezTowering: VV
              })
            },
            circleInfoText: VV("settingsMenu:ezToweringInfo")
          }), (0, OV.jsx)(jV.d, {
            label: VV("settingsMenu:disableBunnyHopping"),
            checked: FV.disableBunnyHopping,
            onClick: VV => {
              XV.e.setClientEscMenuOptions({
                disableBunnyHopping: VV
              })
            }
          }), (0, OV.jsx)(jV.d, {
            label: VV("settingsMenu:crouchToggle"),
            checked: FV.crouchIsToggle,
            onClick: VV => {
              XV.e.setClientEscMenuOptions({
                crouchIsToggle: VV
              })
            },
            circleInfoText: VV("settingsMenu:crouchToggleInfo")
          }), (0, OV.jsx)(jV.d, {
            label: VV("settingsMenu:hideUiToggle"),
            checked: FV.hideUiIsToggle,
            onClick: VV => {
              XV.e.setClientEscMenuOptions({
                hideUiIsToggle: VV
              })
            },
            circleInfoText: VV("settingsMenu:hideUiToggleInfo")
          })]
        }), (GV || wV) && (0, OV.jsx)(ik, {}), !(0, MV.isMobile)() && (0, OV.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, OV.jsx)("div", {
            className: "SliderText",
            children: VV("settingsMenu:keyBindings")
          }), lV.f.map((GV => (0, OV.jsx)(yk, {
            title: VV(GV.name.translationKey, GV.name.params),
            defaultOpen: lV.g.has(GV.id),
            children: GV.actions.map((VV => (0, OV.jsx)(Ik, {
              noaAction: VV,
              forceUpdate: gV,
              clashesWith: GV.clashesWith,
              showPadGlyph: wV
            }, VV)))
          }, GV.name.translationKey))), (0, OV.jsx)(dV.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, lV.G)(), gV()
            },
            children: VV("controls:resetBindings")
          })]
        })]
      })
    }

    function yk(VV) {
      let {
        title: GV,
        defaultOpen: FV,
        children: kV
      } = VV;
      const [lV, fV] = (0, iV.useState)(FV);
      return (0, OV.jsxs)("div", {
        className: yV()("ControlsSection", {
          Collapsed: !lV
        }),
        children: [(0, OV.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            fV(!lV)
          },
          children: [(0, OV.jsx)("div", {
            className: "ControlsSectionTitle",
            children: GV
          }), (0, OV.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), lV && (0, OV.jsx)("div", {
          className: "ControlsSectionRows",
          children: kV
        })]
      })
    }

    function Ik(VV) {
      let {
        noaAction: GV,
        forceUpdate: FV,
        clashesWith: KV,
        showPadGlyph: XV
      } = VV;
      const {
        t: MV
      } = (0, kV.D)(), LV = (0, gV.b)(GV), [jV, RV] = (0, iV.useState)(!1), [YV, wV] = (0, iV.useState)("controls:clickToEnterNewBinding"), [oV, tV] = (0, iV.useState)(null), [qV, AV] = (0, iV.useState)(null), TV = (0, iV.useRef)(null);
      (0, iV.useEffect)((() => {
        jV && TV.current && TV.current.focus()
      }), [jV]);
      const cV = lV.y[GV].filter((VV => fV.h[VV]));
      let pV = null;
      const aV = [],
        BV = KV.flatMap((VV => {
          var GV, FV;
          return null !== (GV = null === (FV = lV.f.find((GV => GV.id === VV))) || void 0 === FV ? void 0 : FV.actions) && void 0 !== GV ? GV : []
        }));
      for (const kV of BV) {
        if (kV === GV) continue;
        const VV = lV.y[kV];
        for (const GV of VV) cV.includes(GV) && aV.push(MV(lV.z[kV].translationKey, lV.z[kV].params))
      }
      aV.length > 0 && (pV = MV("controls:sharedBindingsWarning") + " ", pV += aV.join(", "));
      const mV = () => {
          RV(!1), tV(null), wV("controls:clickToEnterNewBinding"), AV(null)
        },
        DV = () => "BindingInput_" + GV;
      return (0, OV.jsxs)(IV.e, {
        level: 3,
        surface: "panel",
        className: yV()("ControlRow", {
          WarningBorder: null !== pV
        }),
        children: [(0, OV.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, OV.jsxs)("div", {
            className: "ControlName",
            children: [MV(lV.z[GV].translationKey, lV.z[GV].params), XV && LV && (0, OV.jsx)(eV.c, {
              glyph: LV,
              className: "ControlPadGlyph"
            })]
          }), (0, OV.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, OV.jsxs)("div", {
              className: "ControlBindingsList",
              children: [cV.map((VV => (0, OV.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, OV.jsx)("div", {
                  children: (0, lV.n)(VV)
                }), (0, OV.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kV = (0, lV.B)(GV, VV);
                    kV.isError() ? AV(kV.asError().message) : AV(null), FV()
                  },
                  children: "\xd7"
                })]
              }, VV))), !jV && (0, OV.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  RV(!0), AV(null)
                },
                children: (0, OV.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), jV && (0, OV.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, OV.jsxs)("div", {
                className: "InputContainer",
                children: [(0, OV.jsx)("div", {
                  className: "InputOverlay",
                  children: oV ? (0, lV.n)(oV) : (0, OV.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: MV(YV)
                  })
                }), (0, OV.jsx)("input", {
                  ref: TV,
                  id: DV(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: VV => {
                    if ("Escape" === VV.code) return mV(), VV.preventDefault(), void VV.stopPropagation();
                    const GV = VV.code;
                    fV.d.includes(GV) ? (AV(null), tV(GV)) : (AV("controls:keyIsReserved"), tV(null)), VV.preventDefault(), VV.stopPropagation()
                  },
                  onMouseDown: VV => {
                    const GV = "Mouse" + (VV.button + 1);
                    document.activeElement && document.activeElement.id === DV() ? fV.d.includes(GV) ? (AV(null), tV(GV)) : (AV("controls:keyIsReserved"), tV(null)) : wV("controls:enterNewBinding"), VV.stopPropagation()
                  },
                  onBlur: () => {
                    wV("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, OV.jsx)(dV.d, {
                onPointerDown: VV => {
                  VV.preventDefault()
                },
                onClick: () => {
                  (0, lV.c)(GV, oV), FV(), mV()
                },
                className: "ControlBindingAddButton",
                disabled: null === oV,
                children: MV("general:add")
              }), (0, OV.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  mV()
                },
                children: "\xd7"
              })]
            }), qV && (0, OV.jsx)("div", {
              className: "ControlBindingError",
              children: MV(qV)
            })]
          })]
        }), pV && (0, OV.jsx)("div", {
          className: "ControlRowWarning",
          children: pV
        })]
      })
    }
  },
  13032: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(76),
      iV = FV(1897),
      lV = FV(1444);
    const fV = (0, kV.forwardRef)((function(VV, GV) {
      let {
        icon: FV,
        title: kV,
        sub: fV,
        expanded: KV,
        onClick: yV
      } = VV;
      return (0, lV.jsxs)("button", {
        ref: GV,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": KV,
        onClick: yV,
        children: [(0, lV.jsx)(iV.e, {
          name: FV,
          className: "FeaturedSettingsEntryIcon"
        }), (0, lV.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, lV.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: kV
          }), (0, lV.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: fV
          })]
        }), (0, lV.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13107: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1444);

    function fV(VV) {
      let {
        label: GV,
        value: FV,
        swatches: kV,
        customLabel: fV,
        onChange: KV
      } = VV;
      const yV = !kV.some((VV => VV.colour === FV));
      return (0, lV.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, lV.jsx)("div", {
          className: "SliderText",
          children: GV
        }), (0, lV.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": GV,
          children: [kV.map((VV => (0, lV.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": VV.colour === FV,
            "aria-label": VV.label,
            "data-pad-focusable": !0,
            className: iV()("SettingsSwatch", {
              Selected: VV.colour === FV
            }),
            style: {
              background: VV.colour
            },
            onClick: () => {
              KV(VV.colour)
            }
          }, VV.colour))), (0, lV.jsx)("label", {
            className: iV()("SettingsSwatch SettingsSwatchCustom", {
              Selected: yV
            }),
            style: yV ? {
              background: FV
            } : void 0,
            title: fV,
            "data-pad-focusable": !0,
            children: (0, lV.jsx)("input", {
              type: "color",
              "aria-label": fV,
              value: FV,
              onChange: VV => {
                KV(VV.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10440: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV,
      e: () => qV,
      g: () => YV,
      h: () => tV
    });
    var kV = FV(76),
      iV = FV(10446),
      lV = FV(6816),
      fV = FV(1878),
      KV = FV(5086),
      yV = FV(1414),
      IV = FV.n(yV),
      dV = FV(21),
      XV = FV(2208),
      MV = FV(1863),
      LV = FV(2423),
      jV = FV(10435),
      RV = FV(10465),
      eV = FV(1444);

    function gV(VV) {
      let {
        label: GV,
        onClick: FV,
        checked: kV,
        circleInfoText: iV,
        className: KV,
        disabled: yV,
        note: dV
      } = VV;
      return (0, eV.jsxs)("div", {
        "aria-disabled": yV || void 0,
        "data-pad-focusable": !0,
        className: IV()("SettingBox CheckboxContainer", {
          [KV]: KV,
          SettingBoxDisabled: yV
        }),
        onClick: () => {
          yV || FV(!kV)
        },
        children: [(0, eV.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, eV.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, eV.jsx)(lV.e, {
              className: "SettingsCheckbox",
              checked: kV,
              disabled: yV,
              onChange: () => {}
            })
          }), (0, eV.jsxs)("div", {
            className: "CheckboxText",
            children: [GV, iV && (0, eV.jsx)("span", {
              onClick: VV => VV.stopPropagation(),
              children: (0, eV.jsx)(fV.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: iV
              })
            })]
          })]
        }), dV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: dV
        })]
      })
    }

    function YV(VV) {
      let {
        name: GV,
        onChange: FV,
        min: iV,
        max: lV,
        step: KV,
        initValue: yV,
        circleInfoText: dV,
        format: XV,
        formatLabel: MV = XV,
        className: LV,
        padStep: jV,
        disabled: RV = !1,
        selectableMax: gV,
        cappedNote: YV,
        cappedNoteOnPush: wV = !1,
        note: oV,
        onChangeComplete: tV,
        labelAction: qV
      } = VV;
      const [AV, TV] = (0, kV.useState)(yV), cV = (0, kV.useRef)(yV), [pV, aV] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        yV !== cV.current && aV(!1), cV.current = yV, TV(yV)
      }), [yV]), (0, kV.useEffect)((() => {
        aV(!1)
      }), [gV]);
      const BV = void 0 !== gV && gV < lV,
        mV = BV ? {
          "--slider-selectable": (gV - iV) / (lV - iV)
        } : void 0,
        DV = BV && YV && (!wV || pV) ? YV : oV,
        CV = (0, eV.jsxs)("div", {
          className: "SliderText",
          children: [`${GV}: ${MV?MV(AV):AV}`, dV && (0, eV.jsx)(fV.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: dV
          })]
        });
      return (0, eV.jsxs)("div", {
        className: IV()("SettingBox SettingsSliderDiv", {
          [LV]: LV,
          SettingBoxDisabled: RV,
          SliderCapped: BV
        }),
        style: mV,
        children: [void 0 === qV && CV, void 0 !== qV && (0, eV.jsxs)("div", {
          className: "SliderHeader",
          children: [CV, qV]
        }), (0, eV.jsx)("div", {
          className: "SliderDiv",
          children: (0, eV.jsx)(OV, {
            value: AV,
            min: iV,
            max: lV,
            step: KV,
            onChange: VV => {
              if (BV && VV > gV && aV(!0), BV && VV >= gV && AV === gV) return;
              const GV = BV ? Math.min(VV, gV) : VV;
              BV && GV < gV && aV(!1), cV.current = GV, TV(GV), FV(GV)
            },
            onChangeComplete: tV && (() => {
              tV(cV.current)
            }),
            format: XV,
            padStep: jV,
            disabled: RV
          })
        }), DV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: DV
        })]
      })
    }
    const wV = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function oV(VV) {
      var GV;
      return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
    }

    function OV(VV) {
      let {
        value: GV,
        min: FV,
        max: lV,
        step: fV,
        onChange: KV,
        orientation: yV,
        reverse: IV,
        setIsChanging: dV,
        tooltip: XV,
        labels: MV,
        handleLabel: LV,
        format: gV,
        onChangeStart: YV,
        onChangeComplete: OV,
        padStep: tV,
        disabled: qV = !1
      } = VV;
      const AV = (0, kV.useRef)(null),
        TV = (0, kV.useRef)(null);
      (0, kV.useLayoutEffect)((() => {
        var VV, GV, FV;
        const kV = null !== (VV = null === (GV = AV.current) || void 0 === GV ? void 0 : GV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
        null === kV || void 0 === kV || kV.setAttribute("data-pad-slider", ""), null === kV || void 0 === kV || kV.setAttribute("data-pad-focusable", ""), null === kV || void 0 === kV || null === (FV = kV.querySelector(".rangeslider__handle")) || void 0 === FV || FV.setAttribute("data-pad-slider-handle", ""), TV.current = kV
      }), []), (0, kV.useLayoutEffect)((() => {
        var VV, GV;
        qV ? null === (VV = TV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (GV = TV.current) || void 0 === GV || GV.removeAttribute("aria-disabled")
      }), [qV]);
      const cV = Math.max(oV(fV), oV(FV)),
        pV = VV => {
          if (VV >= lV) return lV;
          if (VV <= FV) return FV;
          const GV = Number((Math.round((VV - FV) / fV) * fV + FV).toFixed(cV));
          return Math.min(lV, Math.max(FV, GV))
        },
        aV = (0, kV.useRef)(OV);
      aV.current = OV, (0, kV.useEffect)((() => {
        const VV = AV.current;
        if (!VV) return;
        const GV = VV => {
          var GV;
          wV.has(VV.key) && (null === (GV = aV.current) || void 0 === GV || GV.call(aV))
        };
        return VV.addEventListener("keyup", GV), () => {
          VV.removeEventListener("keyup", GV)
        }
      }), []);
      const BV = (0, kV.useRef)(null),
        mV = (0, kV.useRef)((() => {}));
      mV.current = () => {
        null === dV || void 0 === dV || dV(!1), null === OV || void 0 === OV || OV()
      }, (0, kV.useLayoutEffect)((() => {
        const VV = BV.current,
          GV = AV.current;
        let FV = !1;
        const kV = () => {
            VV.state.active && VV.handleEnd()
          },
          iV = VV => {
            FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
          },
          lV = () => {
            FV || document.hasFocus() || kV()
          },
          fV = VV => {
            FV || VV.buttons !== 1 << [0, 2, 1][VV.button] || kV()
          };
        return GV.addEventListener("touchstart", iV, !0), GV.addEventListener("touchend", iV, !0), GV.addEventListener("touchcancel", iV, !0), window.addEventListener("blur", lV), document.addEventListener("mousedown", fV, !0), () => {
          GV.removeEventListener("touchstart", iV, !0), GV.removeEventListener("touchend", iV, !0), GV.removeEventListener("touchcancel", iV, !0), window.removeEventListener("blur", lV), document.removeEventListener("mousedown", fV, !0), document.removeEventListener("mousemove", VV.handleDrag), document.removeEventListener("mouseup", VV.handleEnd), VV.state.active && mV.current()
        }
      }), []);
      const DV = (0, kV.useRef)(!1);
      return (0, jV.f)(TV, {
        adjust: VV => {
          if (qV) return;
          const kV = null !== tV && void 0 !== tV ? tV : Math.max(fV, Math.round((lV - FV) / 20 / fV) * fV),
            iV = pV(GV + VV * kV * (IV ? -1 : 1));
          iV !== GV && (null === YV || void 0 === YV || YV(), KV(iV), null === OV || void 0 === OV || OV())
        },
        setFraction: VV => {
          if (qV) return;
          const kV = pV(FV + (IV ? 1 - VV : VV) * (lV - FV));
          kV !== GV && (DV.current || (DV.current = !0, null === YV || void 0 === YV || YV()), KV(kV))
        },
        endDrag: () => {
          DV.current && (DV.current = !1, null === OV || void 0 === OV || OV())
        }
      }), (0, eV.jsx)("div", {
        ref: AV,
        style: {
          display: "contents"
        },
        ...RV.d,
        children: (0, eV.jsx)(iV.c, {
          ref: BV,
          value: GV,
          min: FV,
          max: lV,
          step: fV,
          onChange: (VV, GV) => {
            if ("keydown" !== GV.type) {
              if ("mousemove" === GV.type && 0 === GV.buttons) return void BV.current.handleEnd();
              if (BV.current.state.limit <= 0) return
            }
            KV(pV(VV))
          },
          orientation: yV,
          reverse: IV,
          tooltip: XV,
          labels: MV,
          handleLabel: LV,
          format: gV,
          onChangeStart: () => {
            null === YV || void 0 === YV || YV(), null === dV || void 0 === dV || dV(!0)
          },
          onChangeComplete: () => {
            mV.current()
          }
        })
      })
    }
    async function tV() {
      const VV = MV.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== dV.e.get("gameState") || (0, XV.n)() ? "confirm" : "cancel"
      });
      !0 === await VV.getResult() && (0, LV.reloadBloxd)()
    }

    function qV(VV) {
      let {
        label: GV,
        options: FV,
        value: kV,
        onChange: iV,
        circleInfoText: lV,
        note: yV
      } = VV;
      return (0, eV.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, eV.jsxs)("div", {
          className: "SliderText",
          children: [GV, lV && (0, eV.jsx)(fV.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: lV
          })]
        }), (0, eV.jsx)(KV.c, {
          ariaLabel: GV,
          options: FV,
          value: kV,
          onChange: iV
        }), yV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: yV
        })]
      })
    }
  },
  12776: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => gV,
      e: () => eV,
      h: () => dV,
      i: () => YV,
      j: () => wV,
      l: () => MV
    });
    var kV = FV(2325),
      iV = FV(2429);
    const lV = VV => VV >= 56320 && VV <= 57343,
      fV = VV => VV >= 55296 && VV <= 56319,
      KV = (VV, GV) => GV >= 2 && lV(VV.charCodeAt(GV - 1)) && fV(VV.charCodeAt(GV - 2)) ? GV - 2 : Math.max(0, GV - 1),
      yV = (VV, GV) => {
        let FV;
        var kV, iV;
        return FV = VV.start !== VV.end ? GV < 0 ? VV.start : VV.end : GV < 0 ? KV(VV.value, VV.start) : (kV = VV.value, (iV = VV.start) + 1 < kV.length && fV(kV.charCodeAt(iV)) && lV(kV.charCodeAt(iV + 1)) ? iV + 2 : Math.min(kV.length, iV + 1)), {
          value: VV.value,
          start: FV,
          end: FV
        }
      },
      IV = ["text", "search", "url", "email", "tel", "password", "number"],
      dV = VV => !(!(0, iV.e)(VV) || VV.isContentEditable || VV.hasAttribute("data-pad-no-osk")) && (VV instanceof HTMLTextAreaElement || VV instanceof HTMLInputElement && IV.includes(VV.type)),
      XV = VV => null !== VV.selectionStart,
      MV = VV => {
        var GV, FV;
        const {
          value: kV
        } = VV;
        return {
          value: kV,
          start: null !== (GV = VV.selectionStart) && void 0 !== GV ? GV : kV.length,
          end: null !== (FV = VV.selectionEnd) && void 0 !== FV ? FV : kV.length
        }
      },
      LV = (VV, GV, FV) => {
        if (VV.readOnly) return;
        const iV = VV instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(iV, "value").set.call(VV, GV.value), XV(VV) && VV.setSelectionRange(GV.start, GV.end), (0, kV.g)(VV, new InputEvent("input", {
          bubbles: !0,
          inputType: FV
        }))
      };
    let jV = !1;
    const RV = (VV, GV) => !!document.execCommand(VV, !1, GV) || (jV || (jV = !0, console.warn(`execCommand("${VV}") failed; the on-screen keyboard is setting the value directly`)), !1),
      eV = (VV, GV) => {
        RV("insertText", GV) || LV(VV, function(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const kV = VV.value.slice(0, VV.start),
            iV = VV.value.slice(VV.end);
          let lV = FV < 0 ? GV.length : Math.max(0, FV - kV.length - iV.length);
          lV > 0 && lV < GV.length && fV(GV.charCodeAt(lV - 1)) && lV--;
          const KV = GV.slice(0, lV),
            yV = kV.length + KV.length;
          return {
            value: kV + KV + iV,
            start: yV,
            end: yV
          }
        }(MV(VV), GV, VV.maxLength), "insertText")
      },
      gV = VV => {
        RV("delete") || LV(VV, (VV => {
          const GV = VV.start === VV.end ? KV(VV.value, VV.start) : VV.start;
          return {
            value: VV.value.slice(0, GV) + VV.value.slice(VV.end),
            start: GV,
            end: GV
          }
        })(MV(VV)), "deleteContentBackward")
      },
      YV = (VV, GV) => {
        if (!XV(VV)) return;
        const FV = yV(MV(VV), GV);
        VV.setSelectionRange(FV.start, FV.end)
      },
      wV = VV => {
        XV(VV) && 0 === VV.selectionStart && 0 === VV.selectionEnd && VV.setSelectionRange(VV.value.length, VV.value.length)
      }
  },
  12993: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => lV,
      i: () => fV,
      k: () => iV,
      n: () => KV
    });
    var kV = FV(2678);
    const iV = "controllerPadShopOpen",
      lV = VV => kV.s.includes(VV),
      fV = VV => Object.values(VV).some((VV => !1 !== VV.canBuy && !VV.isRewardedAd)),
      KV = (VV, GV, FV) => {
        var kV, iV, fV, KV;
        const yV = VV.filter((VV => !lV(VV))),
          IV = null !== GV && VV.includes(GV) ? GV : null;
        return null !== IV && !lV(IV) && FV(IV) ? IV : null !== (kV = null !== (iV = null !== (fV = null !== (KV = yV.find(FV)) && void 0 !== KV ? KV : yV[0]) && void 0 !== fV ? fV : IV) && void 0 !== iV ? iV : VV[0]) && void 0 !== kV ? kV : null
      },
      yV = VV => VV.userInput || VV.isRewardedAd || "boolean" === typeof VV.isSelected ? null : JSON.stringify([VV.image, VV.cost, VV.currency, VV.amount, VV.customTitle, VV.buyButtonText, VV.description, VV.canBuy])
  },
  13009: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV,
      h: () => dV
    });
    var kV = FV(76),
      iV = FV(1966),
      lV = FV(2642),
      fV = FV(1920),
      KV = FV(1943),
      yV = FV(1444);
    const IV = () => {
        const VV = (0, fV.q)();
        if ((0, kV.useEffect)((() => {
            (0, fV.m)()
          }), []), !VV) return null;
        const {
          ControllerCategory: GV
        } = VV;
        return (0, yV.jsx)(KV.e, {
          children: (0, yV.jsx)(GV, {})
        })
      },
      dV = () => {
        var VV;
        const GV = (0, fV.q)(),
          [, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
        return (0, iV.d)(lV.d, FV), null !== (VV = null === GV || void 0 === GV ? void 0 : GV.hasActivePad()) && void 0 !== VV && VV
      }
  },
  12767: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => cV,
      B: () => tV,
      E: () => qV,
      H: () => eV,
      K: () => yV,
      O: () => dV,
      c: () => gV,
      f: () => TV,
      h: () => OV,
      i: () => oV,
      m: () => jV,
      o: () => RV,
      r: () => MV,
      u: () => LV,
      v: () => AV,
      w: () => IV
    });
    var kV = FV(27),
      iV = FV(2325),
      lV = FV(12771),
      fV = FV(12776),
      KV = FV(3180);
    const yV = VV => (0, fV.h)(VV),
      IV = VV => {
        const GV = VV.getBoundingClientRect();
        return {
          x: GV.left + GV.width / 2,
          y: GV.top + GV.height / 2
        }
      },
      dV = (VV, GV, FV) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: VV.x,
        clientY: VV.y,
        screenX: VV.x,
        screenY: VV.y,
        button: GV,
        buttons: FV,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      XV = (VV, GV) => {
        (0, iV.g)(VV, GV)
      },
      MV = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kV = 0 === FV ? 1 : 2;
        XV(VV, new PointerEvent("pointerdown", dV(GV, FV, kV))), XV(VV, new MouseEvent("mousedown", dV(GV, FV, kV)))
      },
      LV = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        XV(VV, new PointerEvent("pointerup", dV(GV, FV, 0))), XV(VV, new MouseEvent("mouseup", dV(GV, FV, 0)))
      },
      jV = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        MV(VV, GV, FV), LV(VV, GV, FV), XV(VV, 0 === FV ? new MouseEvent("click", dV(GV, 0, 0)) : new MouseEvent("contextmenu", dV(GV, 2, 0)))
      },
      RV = function(VV, GV, FV) {
        let {
          leaveBelow: kV = null,
          enterBelow: iV = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (VV !== GV) {
          if (null !== VV && void 0 !== VV && VV.isConnected) {
            const iV = {
              ...dV(FV, 0, 0),
              relatedTarget: GV
            };
            XV(VV, new PointerEvent("pointerout", iV)), XV(VV, new MouseEvent("mouseout", iV));
            const lV = VV => !!GV && VV.contains(GV) || !!kV && VV.contains(kV);
            for (let GV = VV; GV && !lV(GV); GV = GV.parentElement) XV(GV, new PointerEvent("pointerleave", {
              ...iV,
              bubbles: !1
            })), XV(GV, new MouseEvent("mouseleave", {
              ...iV,
              bubbles: !1
            }))
          }
          if (GV) {
            const kV = {
              ...dV(FV, 0, 0),
              relatedTarget: VV
            };
            XV(GV, new PointerEvent("pointerover", kV)), XV(GV, new MouseEvent("mouseover", kV));
            const lV = [],
              fV = GV => !(null === VV || void 0 === VV || !VV.isConnected) && GV.contains(VV) || !!iV && GV.contains(iV);
            for (let VV = GV; VV && !fV(VV); VV = VV.parentElement) lV.push(VV);
            for (const VV of lV.reverse()) XV(VV, new PointerEvent("pointerenter", {
              ...kV,
              bubbles: !1
            })), XV(VV, new MouseEvent("mouseenter", {
              ...kV,
              bubbles: !1
            }));
            XV(GV, new PointerEvent("pointermove", dV(FV, 0, 0))), XV(GV, new MouseEvent("mousemove", dV(FV, 0, 0)))
          }
        } else GV && (XV(GV, new PointerEvent("pointermove", dV(FV, 0, 0))), XV(GV, new MouseEvent("mousemove", dV(FV, 0, 0))))
      },
      eV = VV => {
        kV.i.wX(lV.e, VV)
      },
      gV = VV => {
        if (yV(VV)) return void eV(VV);
        const GV = VV.hasAttribute("data-pad-focusable") ? VV.querySelector("a[href]") : null,
          FV = null !== GV && void 0 !== GV ? GV : VV;
        jV(FV, IV(FV))
      },
      YV = ".Dropdown-root.is-open",
      wV = VV => {
        const GV = VV.querySelector(".Dropdown-control");
        return gV(GV), GV
      },
      oV = VV => {
        var GV;
        const FV = null !== (GV = VV.closest(YV)) && void 0 !== GV ? GV : VV.querySelector(YV);
        return FV ? wV(FV) : null
      },
      OV = VV => {
        for (const GV of document.querySelectorAll(YV)) GV.contains(VV) || wV(GV)
      },
      tV = VV => null !== VV.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      qV = VV => {
        const GV = VV ? document.elementFromPoint(VV.x, VV.y) : null;
        return !(null === GV || void 0 === GV || !GV.closest("[data-pad-repeat]"))
      },
      AV = VV => {
        var GV;
        return null !== (GV = [...VV.querySelectorAll("[data-pad-back]")].find(KV.p)) && void 0 !== GV ? GV : null
      },
      TV = VV => {
        const GV = AV(VV);
        return !!GV && (gV(GV), !0)
      },
      cV = VV => {
        var GV, FV, kV, iV;
        return null !== (GV = null !== (FV = null !== (kV = VV.getAttribute("data-pad-key")) && void 0 !== kV ? kV : VV.getAttribute("href")) && void 0 !== FV ? FV : null === (iV = VV.querySelector("a[href]")) || void 0 === iV ? void 0 : iV.getAttribute("href")) && void 0 !== GV ? GV : null
      }
  },
  10435: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => fV
    });
    var kV = FV(76);
    const iV = new WeakMap,
      lV = VV => {
        var GV;
        const FV = VV.closest("[data-pad-slider]");
        return FV && null !== (GV = iV.get(FV)) && void 0 !== GV ? GV : null
      },
      fV = (VV, GV) => {
        const FV = (0, kV.useRef)(GV);
        FV.current = GV, (0, kV.useEffect)((() => {
          if (VV.current) return ((VV, GV) => (iV.set(VV, GV), () => {
            iV.get(VV) === GV && iV.delete(VV)
          }))(VV.current, {
            adjust: VV => {
              FV.current.adjust(VV)
            },
            setFraction: VV => {
              FV.current.setFraction(VV)
            },
            endDrag: () => {
              FV.current.endDrag()
            }
          })
        }), [VV])
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
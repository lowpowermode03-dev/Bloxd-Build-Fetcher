export const id = 210;
export const ids = [210];
export const modules = {
  13396: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(22),
      Ri = Ui(1470),
      Wi = Ui(10690),
      mi = Ui(1366);

    function li(ii) {
      let {
        note: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), {
        clientEscMenuOptions: li
      } = (0, ei.j)(["clientEscMenuOptions"]);
      return (0, mi.jsx)(Wi.d, {
        label: Ui("touchSettings:actionButtons"),
        checked: li.touchActionButtons,
        onClick: ii => {
          ei.c.setClientEscMenuOptions({
            touchActionButtons: ii
          })
        },
        circleInfoText: Ui("touchSettings:actionButtonsInfo"),
        note: ui
      })
    }
  },
  13386: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ve,
      d: () => Ie
    });
    var ei = Ui(1470),
      Ri = Ui(80),
      Wi = Ui(2591),
      mi = Ui(2593),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(1557),
      vi = Ui(1939),
      Si = Ui(22),
      Pi = Ui(121),
      Di = Ui(785),
      Zi = Ui(10690),
      Xi = Ui(4538),
      Qi = Ui(2595),
      zi = Ui(2603),
      Yi = Ui(13388),
      di = Ui(13396),
      si = Ui(476),
      Oi = Ui(1366);
    const ti = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Ti() {
      const {
        t: ii
      } = (0, ei.H)(), {
        joystickMode: ui,
        touchSpeedCurve: Ui,
        autorun: Ri,
        jumpLock: Wi,
        touchEdgeGuard: mi
      } = (0, Si.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Zi.f, {
          label: ii("settingsMenu:joystick"),
          options: si.ec.map((ui => ({
            value: ui,
            label: ii(ti[ui])
          }))),
          value: ui,
          onChange: ii => {
            Si.c.setClientEscMenuOptions({
              joystickMode: ii
            })
          },
          circleInfoText: ii("settingsMenu:joystickInfo")
        }), (0, Oi.jsx)(Zi.d, {
          label: ii("settingsMenu:preciseWalking"),
          checked: Ui,
          onClick: ii => {
            Si.c.setClientEscMenuOptions({
              touchSpeedCurve: ii
            })
          },
          circleInfoText: ii("settingsMenu:preciseWalkingInfo")
        }), (0, Oi.jsx)(Zi.d, {
          label: ii("settingsMenu:autoRun"),
          checked: Ri,
          onClick: ii => {
            Si.c.setClientEscMenuOptions({
              autorun: ii
            })
          },
          circleInfoText: ii("settingsMenu:autoRunInfo")
        }), (0, Oi.jsx)(Zi.d, {
          label: ii("settingsMenu:jumpLock"),
          checked: Wi,
          onClick: ii => {
            Si.c.setClientEscMenuOptions({
              jumpLock: ii
            })
          },
          circleInfoText: ii("settingsMenu:jumpLockInfo")
        }), (0, Oi.jsx)(Zi.d, {
          label: ii("touchSettings:stopAtEdges"),
          checked: mi,
          onClick: ii => {
            Si.c.setClientEscMenuOptions({
              touchEdgeGuard: ii
            })
          },
          circleInfoText: ii("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var qi = Ui(1970),
      gi = Ui(13400),
      ri = Ui(4604),
      ki = Ui(4677);

    function ji() {
      const {
        t: ii
      } = (0, ei.H)(), {
        gameState: ui
      } = (0, Si.j)(["gameState"]), Ui = (0, gi.m)((0, Xi.o)("runningSpeed"), (0, Xi.o)("walkingSpeed")), Ri = !(0, ri.E)((0, ki.h)().hudElements, "sprint");
      return "inGame" !== ui || Ui ? (0, Oi.jsx)(Zi.d, {
        label: ii("touchSettings:sprintKey"),
        checked: Ri,
        onClick: ii => {
          (0, ri.hb)("sprint", !ii), (0, qi.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ii ? "show" : "hide"
          })
        },
        circleInfoText: ii("touchSettings:sprintKeyInfo")
      }) : null
    }
    var ni = Ui(13405);

    function Vi() {
      const {
        t: ii
      } = (0, ei.H)(), {
        clientEscMenuOptions: ui
      } = (0, Si.j)(["clientEscMenuOptions"]);
      return (0, ni.d)() ? (0, Oi.jsx)(Zi.d, {
        label: ii("settingsMenu:vibration"),
        checked: ui.vibration,
        onClick: ii => {
          Si.c.setClientEscMenuOptions({
            vibration: ii
          })
        },
        circleInfoText: ii("settingsMenu:vibrationInfo")
      }) : null
    }
    var Hi = Ui(96),
      Ei = Ui(13410),
      fi = Ui(1845),
      Ni = Ui(1807),
      yi = Ui(1881),
      Ki = Ui(7947);

    function ci(ii) {
      let {
        className: ui,
        keepPlace: Ui
      } = ii;
      return Ui ? (0, Oi.jsx)("div", {
        className: Gi()(ui, "Placeholder")
      }) : null
    }

    function oi(ii) {
      let {
        id: ui,
        elements: Ui,
        actionButtons: Ri,
        keyNames: Wi,
        className: mi,
        keepPlace: li,
        onHidden: Gi
      } = ii;
      const {
        t: Ii
      } = (0, ei.H)();
      if (!Ki.f[ui].hide) return (0, Oi.jsx)(ci, {
        className: mi,
        keepPlace: li
      });
      const Si = (0, ri.E)(Ui, ui);
      return (0, Oi.jsx)(vi.U, {
        className: mi,
        ariaLabel: Ii(Si ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Ki.w)(ui, Ri, Ii, Wi)
        }),
        pressed: !Si,
        onClick: () => {
          Gi(ui, !Si)
        },
        children: (0, Oi.jsx)(fi.e, {
          name: Si ? "eye-slash" : "eye"
        })
      })
    }

    function Fi(ii) {
      var ui, Ui;
      let {
        id: Ri,
        elements: Wi,
        actionButtons: mi,
        keyNames: li,
        className: Gi,
        keepPlace: Ii,
        onlyWhenMoved: Si,
        locked: Pi,
        sizeOnly: Di = !1,
        onReset: Zi
      } = ii;
      const {
        t: Xi
      } = (0, ei.H)(), Qi = Di ? 1 === (null !== (ui = null === (Ui = Wi[Ri]) || void 0 === Ui ? void 0 : Ui[2]) && void 0 !== ui ? ui : 1) : (0, ri.T)(Wi[Ri]);
      return Si && Qi ? (0, Oi.jsx)(ci, {
        className: Gi,
        keepPlace: Ii
      }) : (0, Oi.jsx)(vi.U, {
        className: Gi,
        disabled: Qi || Pi,
        ariaLabel: Xi("hudLayout:resetElement", {
          name: (0, Ki.w)(Ri, mi, Xi, li)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Ri
        },
        onClick: ii => {
          Si && Ai(ii.currentTarget), Zi(Ri)
        },
        children: (0, Oi.jsx)(fi.e, {
          name: "rotate-left"
        })
      })
    }

    function xi(ii) {
      let {
        id: ui,
        actionButtons: Ui,
        keyNames: Ri,
        className: Wi,
        keepPlace: mi,
        locked: li,
        lockable: Gi,
        onLocked: Ii
      } = ii;
      const {
        t: Si
      } = (0, ei.H)();
      return Gi || li ? (0, Oi.jsx)(vi.U, {
        className: Wi,
        ariaLabel: Si(li ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Ki.w)(ui, Ui, Si, Ri)
        }),
        pressed: li,
        active: li,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${li?"unlock":"lock"}:${ui}`
        },
        onClick: () => {
          Ii(ui, !li)
        },
        children: (0, Oi.jsx)(fi.e, {
          name: li ? "lock" : "lock-open"
        })
      }) : (0, Oi.jsx)(ci, {
        className: Wi,
        keepPlace: mi
      })
    }

    function ai(ii) {
      let {
        className: ui,
        open: Ui,
        name: Ri,
        onToggle: Wi
      } = ii;
      const {
        t: mi
      } = (0, ei.H)();
      return (0, Oi.jsx)(vi.U, {
        className: ui,
        ariaLabel: mi(Ui ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Ri
        }),
        pressed: Ui,
        analyticsClick: {
          id: "hud_layout.children",
          value: Ui ? "close" : "open"
        },
        onClick: () => {
          Wi(!Ui)
        },
        children: (0, Oi.jsx)(fi.e, {
          name: Ui ? "angle-up" : "angle-down"
        })
      })
    }

    function Ai(ii) {
      const ui = ii.closest("[data-hud-row]"),
        Ui = null === ui || void 0 === ui ? void 0 : ui.querySelector(".HudElementRowName");
      ui && Ui && function(ii, ui) {
        var Ui;
        ii.contains(document.activeElement) && ui.focus({
          preventScroll: !0
        }), null === (Ui = (0, yi.c)()) || void 0 === Ui || Ui.handOverPadFocus(ii, ui)
      }(ui, Ui)
    }

    function Mi() {
      const {
        t: ii
      } = (0, ei.H)();
      return (0, Oi.jsx)(vi.U, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ii => {
          Ai(ii.currentTarget), Si.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ii("hudLayout:fixJoystick")
      })
    }
    var bi = Ui(1569),
      Ji = Ui(5275),
      wi = Ui(6035),
      Bi = Ui(7925),
      Li = Ui(7942);
    const Ci = 1.65,
      iu = .68,
      uu = 1,
      Uu = 14,
      eu = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Ru = 5,
      Wu = ["Above", "Below", "Left", "Right"],
      mu = (ii, ui) => ii.left <= ui.left && ii.top <= ui.top && ii.right >= ui.right && ii.bottom >= ui.bottom;
    var lu = Ui(4670),
      Gu = Ui(4681),
      Iu = Ui(6464),
      vu = Ui(171),
      Su = Ui(1956),
      Pu = Ui(7937),
      Du = Ui(4588);
    const Zu = ii => ({
      [Ki.d]: ii
    });

    function Xu(ii) {
      let {
        id: ui,
        slot: Ui,
        icon: ei,
        label: Wi,
        hidden: mi,
        className: li,
        face: Ii
      } = ii;
      const vi = (0, Ri.useRef)(null);
      return (0, Ri.useLayoutEffect)((() => {
        Ii && vi.current && (0, Pu.r)(vi.current, Ii)
      }), [Ii]), (0, Oi.jsxs)("div", {
        className: Gi()("TouchKeyHit", `TouchSlot${Ui}`, li, {
          HudPreviewGhost: mi.has(ui)
        }),
        ...Zu(ui),
        children: [Ii && (0, Oi.jsx)("div", {
          ref: vi,
          className: Gi()("TouchKey", {
            Labelled: Ii.classList.contains("Labelled")
          })
        }), !Ii && (0, Oi.jsxs)("div", {
          className: Gi()("TouchKey", {
            Labelled: void 0 !== Wi
          }),
          children: [ei && (0, Oi.jsx)(fi.e, {
            name: ei
          }), void 0 !== Wi && (0, Oi.jsx)("span", {
            className: "TouchKeyLabel",
            children: Wi
          })]
        })]
      })
    }

    function Qu(ii) {
      let {
        item: ui,
        selected: Ui
      } = ii;
      const ei = (0, Ri.useRef)(null);
      return (0, Ri.useLayoutEffect)((() => {
        ei.current && (0, Pu.r)(ei.current, ui)
      }), [ui]), (0, Oi.jsx)("div", {
        ref: ei,
        className: Gi()("InvenItem", {
          Selected: Ui
        })
      })
    }
    const zu = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function Yu(ii) {
      let {
        id: ui,
        hidden: Ui,
        parked: ei,
        unslotted: Ri
      } = ii;
      return (0, Oi.jsx)("div", {
        className: Gi()("TopRightIcon", Gu.n[ui], {
          HudPreviewGhost: Ui.has(ui),
          [lu.d]: void 0 !== ei,
          [lu.g]: Ri
        }),
        style: void 0 === ei ? void 0 : {
          "--parked": ei
        },
        children: (0, Oi.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Zu(ui),
          children: (0, Oi.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Oi.jsx)(fi.e, {
              name: zu[ui]
            })
          })
        })
      })
    }

    function du(ii) {
      let {
        portraitPhone: ui,
        hidden: Ui,
        moved: ei
      } = ii;
      const Ri = [...ri.P].reverse(),
        Wi = Ri.filter((ii => Ui.has(ii) && !ei.has(ii))),
        mi = (0, Du.d)();
      return (0, Oi.jsx)("div", {
        className: Gi()("TopRightIcons TouchInGame", {
          Column: ui
        }),
        children: Ri.map((ii => {
          const ui = Wi.indexOf(ii);
          return [(0, Oi.jsx)(Yu, {
            id: ii,
            hidden: Ui,
            parked: ui < 0 ? void 0 : ui,
            unslotted: Ui.has(ii) && ei.has(ii)
          }, ii), "settings" === ii && mi && (0, Oi.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Oi.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Oi.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Oi.jsx)(fi.e, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function su(ii) {
      let {
        social: ui,
        hidden: Ui,
        moved: ei
      } = ii;
      const Ri = ri.bb.filter((ii => ui || "social" !== ii)),
        Wi = Ri.filter((ii => Ui.has(ii) && !ei.has(ii)));
      return (0, Oi.jsx)("div", {
        className: "LeftMenuButtons",
        ...Zu("menuRow"),
        children: Ri.map((ii => {
          const ui = Wi.indexOf(ii);
          return (0, Oi.jsxs)("div", {
            className: Gi()("SecondaryButton LeftMenuButton", Gu.n[ii], {
              HudPreviewGhost: Ui.has(ii),
              [lu.d]: ui >= 0
            }),
            style: ui < 0 ? void 0 : {
              "--parked": ui
            },
            ...Zu(ii),
            children: ["settings" === ii && (0, Oi.jsx)(Su.e, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== ii && (0, Oi.jsx)(fi.e, {
              name: zu[ii]
            })]
          }, ii)
        }))
      })
    }

    function Ou() {
      return (0, Oi.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Oi.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Oi.jsx)("div", {
            className: "SocialBar",
            children: (0, Oi.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Oi.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Oi.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Oi.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Oi.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Oi.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Oi.jsx)(fi.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Oi.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Oi.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Oi.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Oi.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Oi.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Oi.jsx)(fi.e, {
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
    const tu = [{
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

    function Tu(ii) {
      let {
        ghost: ui
      } = ii;
      const {
        t: Ui
      } = (0, ei.H)();
      return (0, Oi.jsx)("div", {
        className: Gi()("EffectInfosWrapper", {
          HudPreviewGhost: ui
        }),
        ...Zu("effects"),
        children: tu.map((ii => {
          let {
            icon: ui,
            labelKey: ei,
            level: Ri,
            leftMs: Wi
          } = ii;
          return (0, Oi.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Oi.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Oi.jsx)(fi.e, {
                name: ui
              })
            }), (0, Oi.jsxs)("div", {
              className: Gi()("EffectInfoRightSide", {
                Untimed: null === Wi
              }),
              children: [(0, Oi.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Oi.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Ui(ei)
                }), Ri > 1 && (0, Oi.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, vu.F)(Ri)
                })]
              }), null !== Wi && (0, Oi.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, vu.X)(Wi)
              })]
            })]
          }, ei)
        }))
      })
    }
    var qu = Ui(7200),
      hu = Ui(6929);
    const gu = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      ru = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      ku = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ju = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function nu(ii) {
      let {
        presence: ui,
        portraitPhone: Ui,
        hidden: Ri,
        actionButtons: Wi,
        joystickFixed: mi,
        keysAbove: li,
        auraBar: vi,
        moved: Si,
        newHud: Di = !1
      } = ii;
      const {
        t: Zi
      } = (0, ei.H)(), {
        faces: Xi,
        items: Qi
      } = ui, zi = ii => ({
        HudPreviewGhost: (0, Ki.F)(ii, Di).some((ii => Ri.has(ii)))
      }), Yi = (0, Oi.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Oi.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Oi.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Oi.jsx)("div", {
          className: "InGameHeaderGameName",
          children: Zi("hudLayout:previewGameName")
        })]
      });
      return (0, Oi.jsxs)("div", {
        className: Gi()("InGameUi HudPreviewInGameUi", {
          [qu.c]: Di
        }),
        children: [Di && (0, Oi.jsxs)("div", {
          className: hu.i,
          children: [Yi, (0, Oi.jsx)(su, {
            social: Pi.featureFlags.useSocialFeatures,
            hidden: Ri,
            moved: Si
          })]
        }), !Di && (0, Oi.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: Yi
        }), (0, Oi.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Oi.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Oi.jsxs)("div", {
              className: Gi()("Chat", {
                MinTouchText: Di
              }),
              children: [(0, Oi.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Zi("hudLayout:previewChatLine"), Zi("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Zi("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ii => (0, Oi.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Oi.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Oi.jsx)("div", {
                      className: "IndividualText",
                      children: ii
                    })
                  })
                }, ii)))
              }), !Di && (0, Oi.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Oi.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Gi()("ChatIconWrapper SmallTextLight", zi("chat")),
                  ...Zu("chat"),
                  children: (0, Oi.jsx)(fi.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Oi.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Oi.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Gi()("QuickChatIconWrapper SmallTextLight", zi("quickChat")),
                    ...Zu("quickChat"),
                    children: (0, Oi.jsx)(fi.e, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !Di && (0, Oi.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Oi.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Oi.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Oi.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Zu("menu"),
                children: (0, Oi.jsx)(du, {
                  portraitPhone: Ui,
                  hidden: Ri,
                  moved: Si
                })
              })
            }), Pi.featureFlags.useSocialFeatures && (0, Oi.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Oi.jsx)(Ou, {})
            })]
          })
        }), (0, Oi.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Oi.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Oi.jsxs)("div", {
            className: "TouchInteractKey",
            ...Zu("interact"),
            children: [(0, Oi.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Oi.jsx)(fi.e, {
                name: "hand-back-point-up"
              })
            }), (0, Oi.jsx)("div", {
              children: Zi("hudLayout:previewInteract")
            })]
          })
        }), (0, Oi.jsx)("div", {
          className: "BottomCentre",
          children: (0, Oi.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Oi.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Oi.jsx)(Tu, {
                ghost: Ri.has("effects")
              })
            }), (0, Oi.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Oi.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Zu("hotbar"),
                children: (0, Oi.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Oi.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Oi.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Oi.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Oi.jsx)(fi.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), vi && (0, Oi.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Oi.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Oi.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Iu.d)("glint"),
                    alt: ""
                  }), (0, Oi.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Oi.jsx)(Ii.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Oi.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Oi.jsx)("div", {
                className: "HotBarRow",
                children: (0, Oi.jsx)("div", {
                  className: Gi()("HotBarContainer Touch", {
                    KeysAbove: li
                  }),
                  children: (0, Oi.jsxs)("div", {
                    className: "HotBar",
                    ...Zu("hotbar"),
                    children: [(0, Oi.jsxs)("div", {
                      className: Gi()("TouchInventoryKeys", {
                        NoAuraBar: !vi
                      }),
                      children: [(0, Oi.jsx)("div", {
                        className: Gi()("TouchInventoryKey ShopKey", zi("shop"), {
                          Hidden: !ui.shop
                        }),
                        ...Zu("shop"),
                        children: (0, Oi.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Oi.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Oi.jsx)(fi.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Oi.jsx)("div", {
                        className: Gi()("TouchInventoryKey BagKey", zi("bag"), {
                          Hidden: !ui.bag
                        }),
                        ...Zu("bag"),
                        children: (0, Oi.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Oi.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Oi.jsx)(fi.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Oi.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Qi && Qi.map(((ii, ui) => (0, Oi.jsx)(Qu, {
                        item: ii,
                        selected: ii.classList.contains("Selected")
                      }, ui))), null === Qi && ku.map((ii => {
                        const ui = ju[ii];
                        return (0, Oi.jsx)("div", {
                          className: Gi()("InvenItem", {
                            Selected: 0 === ii
                          }),
                          children: ui && (0, Oi.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Oi.jsx)(fi.e, {
                              name: ui
                            })
                          })
                        }, ii)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Oi.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Oi.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Xi && Pu.m.map((ii => {
                  const ui = Xi[ii];
                  return !ui && "U" === ii && Wi && Xi.A ? (0, Oi.jsx)(Xu, {
                    id: "use",
                    slot: ii,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Ri
                  }, ii) : ui && (0, Oi.jsx)(Xu, {
                    id: Pu.i[ii],
                    slot: ii,
                    face: ui,
                    className: gu[ii],
                    hidden: Ri
                  }, ii)
                })), (0, Pu.v)(ui, Wi).map((ii => (0, Oi.jsx)(Xu, {
                  id: Pu.i[ii],
                  slot: ii,
                  icon: ru[ii].icon,
                  label: Zi(ru[ii].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Ri
                }, ii))), null === Xi && (0, Oi.jsxs)(Oi.Fragment, {
                  children: [(0, Oi.jsx)(Xu, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Ri
                  }), (0, Oi.jsx)(Xu, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Ri
                  }), Wi && (0, Oi.jsxs)(Oi.Fragment, {
                    children: [(0, Oi.jsx)(Xu, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Ri
                    }), (0, Oi.jsx)(Xu, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Ri
                    })]
                  }), (0, Pu.q)(Wi).map((ii => (0, Oi.jsx)(Xu, {
                    id: Pu.i[ii],
                    slot: ii,
                    icon: ru[ii].icon,
                    label: Zi(ru[ii].labelKey),
                    hidden: Ri
                  }, ii))), (0, Oi.jsx)(Xu, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Ri
                  }), (0, Oi.jsx)(Xu, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Ri
                  }), (0, Oi.jsx)(Xu, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Ri
                  })]
                })]
              })
            })]
          })
        }), (0, Oi.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Oi.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Oi.jsxs)("div", {
              className: Gi()("Joystick Resting HudPreviewJoystick", {
                Floating: !mi
              }),
              ...Zu("joystick"),
              children: [(0, Oi.jsx)("div", {
                className: "JoystickBase"
              }), (0, Oi.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ui.sprint && (0, Oi.jsx)("div", {
            className: Gi()("TouchSprintHit", zi("sprint"), {
              AtHome: !mi
            }),
            ...Zu("sprint"),
            children: (0, Oi.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Oi.jsx)(fi.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Vu = Ui(1390),
      Hu = Ui(7196),
      Eu = Ui(7202);
    const fu = "HudPreviewDoc",
      Nu = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      yu = new Set([fu, ...Object.values(Nu), ...Object.values(Eu.b)]),
      Ku = new Set(ri.J.map(Gu.z)),
      cu = new Set(Gu.g),
      ou = 'style, link[rel="stylesheet"]';

    function Fu(ii, ui, Ui, ei) {
      const Ri = new Map,
        Wi = new Set,
        mi = new URL(ii.baseURI).origin,
        li = ui => {
          var Ui;
          if ("LINK" !== ui.nodeName) return !0;
          const ei = null === (Ui = ui.getAttribute("href")) || void 0 === Ui ? void 0 : Ui.trim();
          if (!ei) return !1;
          try {
            return new URL(ei, ii.baseURI).origin === mi
          } catch {
            return !1
          }
        };
      let Gi = null;
      const Ii = () => {
          Gi !== (0 === Wi.size) && (Gi = 0 === Wi.size, null === ei || void 0 === ei || ei(Gi))
        },
        vi = ii => {
          const ui = ii.cloneNode(!0);
          if ("LINK" === ui.tagName) {
            Wi.add(ui);
            const ii = () => {
              Wi.delete(ui), Ii()
            };
            ui.addEventListener("load", ii), ui.addEventListener("error", ii), Ui && ui.addEventListener("load", Ui)
          }
          return ui
        },
        Si = () => {
          const ei = function(ii) {
              const ui = [...ii.body.children].filter((ii => ii.matches(ou)));
              return [...ii.head.querySelectorAll(ou), ...ui]
            }(ii).filter(li),
            mi = new Set(ei);
          for (const [ii, ui] of Ri) mi.has(ii) || (ui.remove(), Ri.delete(ii), Wi.delete(ui));
          let Gi = null;
          for (let ii = ei.length - 1; ii >= 0; ii--) {
            const Wi = ei[ii];
            let mi = Ri.get(Wi);
            mi ? "STYLE" === Wi.tagName && mi.textContent !== Wi.textContent && (mi.textContent = Wi.textContent, null === Ui || void 0 === Ui || Ui()) : (mi = vi(Wi), Ri.set(Wi, mi), ui.head.insertBefore(mi, Gi)), Gi = mi
          }
          Ii()
        };
      Si();
      const Pi = new MutationObserver(Si);
      return Pi.observe(ii.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Pi.observe(ii.body, {
        childList: !0
      }), () => {
        Pi.disconnect()
      }
    }

    function xu(ii, ui, Ui) {
      const ei = [...ii.documentElement.classList].filter((ii => !yu.has(ii) && !cu.has(ii))),
        Ri = [...ui.documentElement.classList].filter((ii => cu.has(ii))),
        Wi = [fu, Nu.hotbar, Nu.hasShop, Nu.hasBag, ...Object.values(Eu.b)];
      "above" === Ui ? Wi.push(Nu.keysAbove) : "bagOnly" === Ui && Wi.push(Nu.bagOnly), ui.documentElement.className = [...ei, ...Wi, ...Ri].join(" ")
    }
    const au = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      Au = Object.values(Eu.e);

    function Mu(ii, ui, Ui, ei, Ri) {
      let Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const mi = (0, ri.K)(Ui, ei, "joystick"),
        li = (0, Gu.D)((0, Gu.S)(Ui, ei, Ri), ei),
        Gi = li.classes.filter((ii => !Ku.has(ii))),
        Ii = ui.documentElement,
        vi = Ui.hudLayouts[ei].hudSafe,
        Si = (0, Gu.G)(vi, window.innerWidth, window.innerHeight, bu(), vi ? (0, Gu.U)(ui) : 0);
      (0, Gu.V)({
        ...li,
        classes: Gi
      }, {
        vars: Ii,
        safe: Ii,
        classes: Ii
      }), Ii.style.setProperty("--preview-joystick-shift-left", `${Si[3]}px`), Ii.style.setProperty("--preview-joystick-shift-bottom", `${Si[2]}px`), Ii.style.setProperty("--preview-joystick-scale", String(mi[2])), (0, Hu.e)(Ii, ui, Ui, ei, Wi);
      for (const Pi of au) Ii.style.setProperty(Pi, ii.documentElement.style.getPropertyValue(Pi) || "0px");
      for (const Pi of Au) Ii.style.setProperty(Pi, ii.documentElement.style.getPropertyValue(Pi))
    }

    function bu() {
      return (0, Gu.P)(Si.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Ju(ii) {
      return (0, Gu.t)(bu(), (0, Gu.U)(ii))
    }

    function wu(ii, ui, Ui) {
      const ei = ii.documentElement.style,
        Ri = (0, Gu.M)(ui),
        Wi = ei.getPropertyValue(Ri);
      try {
        return Ui((ii => {
          ei.setProperty(Ri, String(ii))
        }))
      } finally {
        "" === Wi ? ei.removeProperty(Ri) : ei.setProperty(Ri, Wi)
      }
    }

    function Bu(ii, ui) {
      const [Ui, ei] = wu(ii, "hotbar", (ui => {
        const Ui = Ui => {
          var ei, Ri;
          return ui(Ui), null !== (ei = null === (Ri = ii.querySelector(".HotBarGameItemsContainer")) || void 0 === Ri ? void 0 : Ri.getBoundingClientRect().width) && void 0 !== ei ? ei : 0
        };
        return [Ui(1), Ui(ri.h)]
      }));
      return Ui <= 0 ? ri.h : Math.min(ri.h, Math.max(1, Math.floor(ei / Ui / ui + 1e-6) * ui))
    }
    const pu = 3,
      Lu = .5,
      Cu = ii => ii.right - ii.left;
    const iU = (ii, ui) => Math.abs((0, Bi.d)(ii).x - (0, Bi.d)(ui).x) + Math.abs((0, Bi.d)(ii).y - (0, Bi.d)(ui).y) + Math.abs(Cu(ii) - Cu(ui));

    function uU(ii, ui, Ui, ei, Ri) {
      let {
        canKeep: Wi = () => !0,
        passes: mi = pu,
        before: li
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Gi = ui.hudLayouts[Ui].hudLocked.filter(Wi);
      if (0 === Gi.length) return ui;
      const Ii = [...Ki.b].filter((ei => !Gi.includes(ei) && (0, ri.K)(ii, Ui, ei).join() === (0, ri.K)(ui, Ui, ei).join())),
        vi = ii => {
          const ui = (0, Bi.O)(Ii.flatMap((ui => ii[ui] ? [ii[ui]] : [])));
          return {
            ...ii,
            cluster: null !== ui && void 0 !== ui ? ui : void 0
          }
        };
      let Si = null;
      const Pi = ii => {
          Si = ii;
          const ui = Ri(ii);
          return ui && {
            ...ui,
            boxes: vi(ui.boxes)
          }
        },
        Di = li ? {
          ...li,
          boxes: vi(li.boxes)
        } : Pi(ii),
        Zi = Di && Pi(ui);
      if (!Di || !Zi) return ui;
      const Xi = Di.boxes;
      let Qi = Zi.boxes;
      const zi = Di.keysAbove !== Zi.keysAbove,
        Yi = zi || Boolean(Di.shopAlone) !== Boolean(Zi.shopAlone),
        di = new Set(Gi.filter((ii => !(0, Ki.z)(ii) || !("bag" === ii ? zi : Yi))));
      let si = ui;
      for (let Ti = 0; Ti < mi && di.size > 0; Ti++) {
        var Oi, ti;
        const ii = new Map;
        for (const ui of di) {
          const Ri = Xi[ui],
            Wi = Qi[ui],
            mi = Ri && Wi ? UU((0, ri.K)(si, Ui, ui), Ri, Wi, ei) : null;
          mi ? ii.set(ui, mi) : di.delete(ui)
        }
        if (0 === ii.size) break;
        let Ri = si;
        for (const [ui, ei] of ii) Ri = (0, ri.vb)(Ri, Ui, ui, ei);
        const Wi = null === (Oi = Pi(Ri)) || void 0 === Oi ? void 0 : Oi.boxes;
        if (!Wi) return ui;
        let mi = si;
        for (const [ui, ei] of ii) {
          const ii = Wi[ui];
          ii && iU(Xi[ui], ii) < iU(Xi[ui], Qi[ui]) - Lu ? mi = (0, ri.vb)(mi, Ui, ui, ei) : di.delete(ui)
        }
        if (mi === si) break;
        const li = [...ii.keys()].every((ii => di.has(ii)));
        si = li ? Ri : mi;
        const Gi = li ? Wi : null === (ti = Pi(si)) || void 0 === ti ? void 0 : ti.boxes;
        if (!Gi) return ui;
        Qi = Gi
      }
      return Si !== si && Ri(si), si
    }

    function UU(ii, ui, Ui, ei) {
      let [Ri, Wi, mi] = ii;
      const li = {};
      Cu(Ui) > 0 && Math.abs(Cu(ui) - Cu(Ui)) > Lu && (li.scale = Math.max(ri.l, Math.min(ri.h, mi * Cu(ui) / Cu(Ui))));
      const Gi = (0, Bi.d)(ui).x - (0, Bi.d)(Ui).x,
        Ii = (0, Bi.d)(ui).y - (0, Bi.d)(Ui).y;
      return (Math.abs(Gi) > Lu || Math.abs(Ii) > Lu) && (li.dx = Ri + Gi / ei.width, li.dy = Wi + Ii / ei.height), void 0 === li.scale && void 0 === li.dx ? null : li
    }
    const eU = 40,
      RU = 5,
      WU = 6,
      mU = eU / 2,
      lU = 8;
    let GU = 0;

    function IU() {
      return GU > 0
    }
    const vU = ii => 0 === ii.dx && 0 === ii.dy,
      SU = .001,
      PU = ii => Math.abs(ii.dx) >= 5e-4 || Math.abs(ii.dy) >= 5e-4 ? ii : {
        dx: ii.dx,
        dy: ii.dy < 0 ? -.001 : SU
      };

    function DU(ii) {
      let {
        preview: ui,
        stageRef: Ui,
        ringRef: ei,
        centreLineRef: Wi,
        snapCentre: mi,
        ready: li,
        measure: Gi,
        k: Ii,
        viewport: vi,
        boxes: Si,
        pieces: Pi,
        selected: Di,
        insets: Zi,
        layout: Xi,
        canMove: Qi,
        onSelect: zi,
        onMove: Yi,
        newHud: di = !1
      } = ii;
      const si = (0, Ri.useRef)(null),
        Oi = (0, Ri.useCallback)((() => null !== si.current), []),
        ti = (ii, ui) => {
          if (!ui) return null;
          const Ui = (0, Bi.d)(ii.origin),
            ei = (0, Bi.d)(ui),
            Ri = (ii.to.dx - ii.from.dx) * vi.width,
            Wi = (ii.to.dy - ii.from.dy) * vi.height,
            mi = ui.right - ui.left,
            li = ui.bottom - ui.top;
          return {
            skew: {
              x: ei.x - Ui.x - Ri,
              y: ei.y - Ui.y - Wi
            },
            box: {
              left: Ui.x - mi / 2,
              top: Ui.y - li / 2,
              right: Ui.x + mi / 2,
              bottom: Ui.y + li / 2
            }
          }
        },
        Ti = (ii, Ui) => {
          var Ri;
          const mi = si.current;
          if (!mi || mi.pointerId !== ii.pointerId) return;
          si.current = null, null === (Ri = Wi.current) || void 0 === Ri || Ri.classList.remove("Shown", "Snapped");
          const li = ei.current;
          if (li && null !== mi.ringStyle && li.setAttribute("style", mi.ringStyle), Ui && mi.moved) {
            const ii = vU(mi.to) ? null : Gi(mi.id),
              ui = ii ? (0, Bi.K)(ii, (0, Bi.I)(vi.width, vi.height, Zi)) : {
                x: 0,
                y: 0
              },
              Ui = {
                dx: mi.to.dx + ui.x / vi.width,
                dy: mi.to.dy + ui.y / vi.height
              },
              ei = vU(mi.to) ? Ui : PU(Ui);
            Yi(mi.id, ei.dx, ei.dy)
          } else ui(mi.id, null), Ui && mi.tapPick && zi(mi.tapPick)
        };
      return {
        busy: Oi,
        handlers: {
          onPointerDown: ii => {
            var ui;
            if (!li || si.current || !ii.target.closest(".HudPreviewHandle")) return;
            const ei = Ui.current.getBoundingClientRect(),
              Ri = {
                x: (ii.clientX - ei.left) / Ii,
                y: (ii.clientY - ei.top) / Ii
              },
              Wi = (0, Bi.E)(Ri, Pi, eU / Ii),
              mi = null !== Di ? Ki.l.get(Di) : void 0,
              Gi = void 0 !== mi && null !== (0, Bi.E)(Ri, Pi.filter((ii => {
                let {
                  id: ui
                } = ii;
                return mi.has(ui)
              })), eU / Ii),
              vi = null !== Di && (0, ri.$)(Di) ? Si[Di] : void 0,
              Zi = void 0 !== vi && (0, Bi.g)(vi, Ri) && (Wi === Di || null !== Wi && (0, lu.q)(Wi, Xi.hudElements[Wi], di)),
              Yi = Gi || Zi ? Di : null,
              Oi = null !== Yi,
              ti = null !== Yi && void 0 !== Yi ? Yi : Wi;
            if (!ti) return;
            if (function(ii) {
                GU++;
                const ui = Ui => {
                  Ui.pointerId === ii && (GU = Math.max(0, GU - 1), window.removeEventListener("pointerup", ui, !0), window.removeEventListener("pointercancel", ui, !0))
                };
                window.addEventListener("pointerup", ui, !0), window.addEventListener("pointercancel", ui, !0)
              }(ii.pointerId), !Qi(ti)) return void zi(Oi && Wi ? Wi : ti);
            zi(ti);
            const [Ti, qi] = null !== (ui = Xi.hudElements[ti]) && void 0 !== ui ? ui : [0, 0], gi = {
              dx: Ti,
              dy: qi
            }, ki = {
              skew: {
                x: 0,
                y: 0
              },
              box: Si[ti]
            };
            si.current = {
              id: ti,
              pointerId: ii.pointerId,
              startX: ii.clientX,
              startY: ii.clientY,
              origin: Si[ti],
              from: gi,
              to: gi,
              moved: !1,
              home: vU(gi) ? {
                centre: (0, Bi.d)(Si[ti]),
                anchor: ki
              } : null,
              away: vU(gi) ? null : ki,
              anchor: ki,
              ringStyle: null,
              tapPick: Oi ? Wi : null
            }, ii.currentTarget.setPointerCapture(ii.pointerId)
          },
          onPointerMove: ii => {
            const Ui = si.current;
            if (!Ui || Ui.pointerId !== ii.pointerId) return;
            const Ri = ii.clientX - Ui.startX,
              li = ii.clientY - Ui.startY;
            if (!Ui.moved && Math.hypot(Ri, li) < RU) return;
            const Si = !Ui.moved;
            var Pi, Di;
            (Ui.moved = !0, Si) && (Ui.ringStyle = null !== (Pi = null === (Di = ei.current) || void 0 === Di ? void 0 : Di.getAttribute("style")) && void 0 !== Pi ? Pi : null);
            const Xi = (0, Bi.I)(vi.width, vi.height, Zi);
            if (!Ui.home) {
              var Qi;
              Ui.to = {
                dx: 0,
                dy: 0
              }, ui(Ui.id, Ui.to);
              const ii = Gi(Ui.id),
                ei = null !== (Qi = ti(Ui, ii)) && void 0 !== Qi ? Qi : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Ui.origin
                },
                Ri = (0, Bi.d)(Ui.origin);
              Ui.home = {
                centre: ii ? (0, Bi.d)(ii) : {
                  x: Ri.x - Ui.from.dx * vi.width,
                  y: Ri.y - Ui.from.dy * vi.height
                },
                anchor: ei
              }
            }
            const zi = Ui.home;
            let Yi = !1;
            const Oi = ii => {
                Yi = !1;
                let ei = (0, Bi.q)(ii.box, Ri / Ii, li / Ii, Xi);
                const Wi = vi.width / 2;
                if (mi && Math.abs((0, Bi.d)(Ui.origin).x + ei.x - Wi) <= lU / Ii) {
                  const ui = Wi - (0, Bi.d)(Ui.origin).x,
                    Ri = (0, Bi.q)(ii.box, ui, ei.y, Xi);
                  Yi = Math.abs(Ri.x - ui) < .01, Yi && (ei = Ri)
                }
                const Gi = (0, Bi.y)(Ui.from, ei.x - ii.skew.x, ei.y - ii.skew.y, vi.width, vi.height);
                Ui.to = PU(Gi), Ui.anchor = ii, ui(Ui.id, Ui.to)
              },
              Ti = (0, Bi.q)(zi.anchor.box, Ri / Ii, li / Ii, Xi),
              qi = Wi.current,
              gi = (0, Bi.d)(Ui.origin),
              ki = ((0, ri.Z)(Ui.id, di) ? mU : WU) / Ii;
            if (Math.abs(gi.x + Ti.x - zi.centre.x) <= ki && Math.abs(gi.y + Ti.y - zi.centre.y) <= ki) Ui.to = {
              dx: 0,
              dy: 0
            }, Ui.anchor = zi.anchor, Yi = mi && Math.abs(zi.centre.x - vi.width / 2) < 1, ui(Ui.id, Ui.to);
            else if (Ui.away) Oi(Ui.away);
            else {
              var ji;
              Oi(zi.anchor), Ui.away = null !== (ji = ti(Ui, Gi(Ui.id))) && void 0 !== ji ? ji : zi.anchor, Oi(Ui.away)
            }
            null === qi || void 0 === qi || qi.classList.add("Shown"), null === qi || void 0 === qi || qi.classList.toggle("Snapped", Yi), (ii => {
              const ui = ei.current;
              if (ui) {
                const {
                  skew: Ui,
                  box: ei
                } = ii.anchor;
                ui.style.left = ei.left * Ii + "px", ui.style.top = ei.top * Ii + "px", ui.style.width = (ei.right - ei.left) * Ii + "px", ui.style.height = (ei.bottom - ei.top) * Ii + "px", ui.style.translate = `${((ii.to.dx-ii.from.dx)*vi.width+Ui.x)*Ii}px ${((ii.to.dy-ii.from.dy)*vi.height+Ui.y)*Ii}px`
              }
            })(Ui)
          },
          onPointerUp: ii => {
            Ti(ii, !0)
          },
          onPointerCancel: ii => {
            Ti(ii, !1)
          }
        }
      }
    }
    var ZU = Ui(10719),
      XU = Ui(7963),
      QU = Ui(7922),
      zU = Ui(7967),
      YU = Ui(7969);
    const dU = "<!DOCTYPE html><html><head></head><body></body></html>";

    function sU(ii) {
      return ii.map((ii => {
        let {
          id: ui,
          box: Ui
        } = ii;
        return `${ui}:${Ui.left},${Ui.top},${Ui.right},${Ui.bottom}`
      })).join(";")
    }

    function OU(ii) {
      const ui = [],
        Ui = ui => (0, ri.Z)(ui) && !ii.documentElement.classList.contains((0, Gu.F)(ui));
      for (const li of ii.querySelectorAll(`[${Ki.d}]`)) {
        if (li.matches(".TouchInventoryKey.Hidden")) continue;
        const ii = Ui(li.getAttribute(Ki.d)) ? li.querySelector(".ScaleOnHover") : null,
          ei = (null !== ii && void 0 !== ii ? ii : li).getBoundingClientRect();
        (ei.width > 0 || ei.height > 0) && ui.push({
          id: li.getAttribute(Ki.d),
          box: (0, Bi.j)(ei)
        })
      }
      const ei = ii => (0, Bi.O)(ui.filter((ui => {
          let {
            id: Ui
          } = ui;
          return ii(Ui)
        })).map((ii => {
          let {
            box: ui
          } = ii;
          return ui
        }))),
        Ri = {};
      for (const li of new Set(ui.map((ii => ii.id)))) Ri[li] = ei((ii => ii === li));
      for (const [li, Gi] of Ki.l) {
        const ii = ei((ii => Gi.has(ii)));
        ii && (Ri[li] = ii)
      }
      const Wi = ii.querySelector(".TouchInventoryKeys"),
        mi = Wi ? (0, Bi.j)(Wi.getBoundingClientRect()) : null;
      return {
        boxes: Ri,
        pieces: ui,
        pairHome: mi
      }
    }

    function tU(ii, ui, Ui) {
      const ei = ui.right - ui.left,
        Ri = ui.bottom - ui.top;
      return wu(ii, "cluster", (ui => {
        const Wi = Ui => {
            ui(Ui);
            const ei = [...ii.querySelectorAll(`[${Ki.d}]:not(.HudPreviewGhost)`)].filter((ii => Ki.b.has(ii.getAttribute(Ki.d)))).map((ii => (0, Bi.j)(ii.getBoundingClientRect()))),
              Ri = (0, Bi.O)(ei);
            return Ri ? {
              w: Ri.right - Ri.left,
              h: Ri.bottom - Ri.top
            } : null
          },
          mi = ii => !ii || ii.w <= ei && ii.h <= Ri,
          li = Wi(1),
          Gi = Wi(ri.h);
        if (!li || mi(Gi)) return ri.h;
        const Ii = (ii, ui, Ui) => ui > ii ? 1 + (Ui - ii) * (ri.h - 1) / (ui - ii) : ri.h;
        let vi = Math.floor(Math.min(ri.h, Ii(li.w, Gi.w, ei), Ii(li.h, Gi.h, Ri)) / Ui + 1e-6) * Ui;
        for (; vi > 1 && !mi(Wi(vi));) vi = Math.round(100 * (vi - Ui)) / 100;
        return Math.max(1, vi)
      }))
    }

    function TU(ii) {
      xu(document, ii, "ends");
      const ui = (0, YU.i)(ii);
      return xu(document, ii, ui), (0, QU.g)(ii, {
        inGame: !1
      }), ui
    }

    function qU(ii) {
      return "above" === TU(ii)
    }

    function hU(ii) {
      const ui = ii.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ui && "1" === getComputedStyle(ui).getPropertyValue("--touch-shop-above").trim()
    }

    function gU(ii, ui) {
      let {
        layout: Ui,
        orientation: ei,
        viewport: Wi,
        replicaKey: mi,
        joystickFixed: li,
        newHud: Gi = !1,
        busy: Ii
      } = ui;
      const [vi, Si] = (0, Ri.useState)(null), [Pi, Di] = (0, Ri.useState)({
        boxes: {},
        pieces: []
      }), [Zi, Xi] = (0, Ri.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Qi, zi] = (0, Ri.useState)("ends"), [Yi, di] = (0, Ri.useState)(!1), [si, Oi] = (0, Ri.useState)(!1), ti = (0, Ri.useCallback)((ii => {
        di(ii), ii && Oi(!0)
      }), []), Ti = Ui.hudLayouts[ei].hudSafe;
      (0, Ri.useLayoutEffect)((() => function(ii, ui) {
        const Ui = ii.contentDocument;
        try {
          Ui.open(), Ui.write(dU), Ui.close()
        } catch {
          const Ui = () => {
            const ei = ii.contentDocument;
            "about:srcdoc" === (null === ei || void 0 === ei ? void 0 : ei.URL) && "complete" === ei.readyState && (ii.removeEventListener("load", Ui), ui(ei))
          };
          return ii.addEventListener("load", Ui), ii.srcdoc = dU, () => {
            ii.removeEventListener("load", Ui)
          }
        }
        return ui(Ui), () => {}
      }(ii.current, Si)), [ii]);
      const qi = (0, Ri.useCallback)((() => {
          vi && ((0, lu.u)(vi), function(ii) {
            const ui = ii.querySelector(`.${hu.i}`),
              Ui = ui ? `${ui.offsetHeight}px` : "",
              ei = ii.documentElement.style;
            ei.getPropertyValue(hu.f) !== Ui && ei.setProperty(hu.f, Ui)
          }(vi), Di(OU(vi)), Xi(function(ii, ui) {
            const Ui = Ju(ii),
              [ei, Ri, Wi, mi] = ui ? (0, Gu.w)(ui, window.innerWidth, window.innerHeight, Ui) : Ui;
            return {
              top: ei,
              right: Ri,
              bottom: Wi,
              left: mi
            }
          }(vi, Ti)))
        }), [vi, Ti]),
        gi = (0, Ri.useCallback)((() => {
          vi && zi(TU(vi))
        }), [vi]),
        ri = (0, Ri.useRef)((() => {}));
      return ri.current = () => {
        gi(), Ii() || qi()
      }, (0, Ri.useLayoutEffect)((() => {
        if (vi) return Fu(document, vi, (() => {
          ri.current()
        }), ti)
      }), [vi, ti]), (0, Ri.useLayoutEffect)(gi, [gi, Wi]), (0, Ri.useLayoutEffect)((() => {
        vi && (xu(document, vi, Qi), Mu(document, vi, Ui, ei, li, Gi), gi(), qi())
      }), [vi, Ui, ei, Qi, mi, li, Gi, Wi, qi, gi]), (0, Ri.useEffect)((() => {
        var ii;
        if (!vi) return;
        const ui = new ResizeObserver((() => {
          Ii() || qi()
        }));
        for (const Ui of vi.querySelectorAll(`[${Ki.d}]`)) ui.observe(Ui);
        return null === (ii = vi.fonts) || void 0 === ii || ii.ready.then(qi), () => {
          ui.disconnect()
        }
      }), [vi, qi, Ii, mi]), {
        doc: vi,
        boxes: Pi.boxes,
        pieces: Pi.pieces,
        insets: Zi,
        keysAbove: "above" === Qi,
        ready: Yi,
        settled: si
      }
    }
    const rU = 250;

    function kU(ii) {
      var ui;
      const {
        layout: Ui,
        orientation: Wi,
        selected: mi,
        onSelect: li,
        onMove: Ii,
        canMove: vi,
        actionButtons: Si,
        joystickFixed: Pi,
        presence: Di,
        keyNames: Zi,
        maxHeight: Qi,
        apiRef: zi,
        newHud: Yi
      } = ii, {
        t: di
      } = (0, ei.H)(), si = function() {
        const [ii, ui] = (0, Ji.c)();
        return (0, Ri.useMemo)((() => ({
          width: ii,
          height: ui
        })), [ii, ui])
      }(), ti = (null !== (ui = (0, Xi.i)("maxAuraLevel")) && void 0 !== ui ? ui : 0) > 0, Ti = Ui.hudLayouts[Wi], qi = (0, Ri.useRef)(null), gi = (0, Ri.useRef)(null), ki = (0, Ri.useRef)(null), ji = (0, Ri.useRef)(null), ni = (0, Ri.useRef)(null), Vi = (0, Ri.useRef)(null), Ei = (0, wi.b)(qi).width, Ni = Ei > 0 ? (0, Bi.H)(Ei, si.width, si.height, Qi) : 0, yi = (0, Ri.useRef)((() => !1)), ci = (0, Ri.useCallback)((() => yi.current()), []), oi = `${Si}:${Pi}:${ti}:${Yi}`, {
        doc: Fi,
        boxes: xi,
        pieces: ai,
        insets: Ai,
        keysAbove: Mi,
        ready: bi,
        settled: Iu
      } = gU(ki, {
        layout: Ui,
        orientation: Wi,
        viewport: si,
        replicaKey: oi,
        joystickFixed: Pi,
        newHud: Yi,
        busy: ci
      }), vu = (0, Ri.useCallback)((function(ii) {
        Fi && function(ii, ui, Ui, ei, Ri) {
          Mu(document, ii, ui, Ui, ei, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === Ri ? qU(ii) : ("bag" !== Ri && "inventory" !== Ri && "hotbar" !== Ri || (0, XU.e)(ii), (0, zU.l)(ii))
        }(Fi, ii, Wi, Pi, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Yi)
      }), [Fi, Wi, Pi, Yi]), Su = (0, Ri.useCallback)((ii => {
        if (!Fi || !Iu) return null;
        vu(ii);
        const ui = qU(Fi),
          Ui = function(ii, ui) {
            let {
              boxes: Ui,
              pieces: ei,
              pairHome: Ri
            } = ii;
            const Wi = ei.find((ii => Ki.i.has(ii.id)));
            if (!Wi || !Ri) return Ui;
            const mi = (0, Bi.d)(Ri),
              li = ui(Wi.id),
              Gi = Cu(Wi.box) / li / 2,
              Ii = (Wi.box.bottom - Wi.box.top) / li / 2;
            return {
              ...Ui,
              inventory: {
                left: mi.x - Gi,
                top: mi.y - Ii,
                right: mi.x + Gi,
                bottom: mi.y + Ii
              }
            }
          }(OU(Fi), (ui => (0, ri.K)(ii, Wi, ui)[2]));
        return {
          boxes: Ui,
          keysAbove: ui,
          shopAlone: hU(Fi)
        }
      }), [Fi, Iu, vu, Wi]), Pu = (0, Ri.useRef)(null), Du = (0, Ri.useRef)(null), Zu = (0, Ri.useRef)(Ui);
      Zu.current = Ui;
      const Xu = (0, Ri.useCallback)((() => {
        null !== Pu.current && (cancelAnimationFrame(Pu.current), Pu.current = null)
      }), []);
      (0, Ri.useEffect)((() => Xu), [Ui, Xu]);
      const Qu = (0, Ri.useRef)(-1 / 0),
        {
          lockable: zu
        } = ii,
        Yu = (0, Ri.useCallback)((function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (vu(ii, ui), Qu.current = performance.now(), !Iu || 0 === Ui.hudLayouts[Wi].hudLocked.length) return;
          const ei = Ui;
          Xu(), Pu.current = requestAnimationFrame((() => {
            var Ui;
            if (Pu.current = null, Zu.current !== ei) return;
            const Ri = (null === (Ui = Du.current) || void 0 === Ui ? void 0 : Ui.from) === ei ? Du.current.measured : Su(ei);
            Ri && (Du.current = {
              from: ei,
              measured: Ri
            }), vu(Ri ? uU(ei, ii, Wi, si, Su, {
              canKeep: zu,
              passes: 1,
              before: Ri
            }) : ii, ui)
          }))
        }), [vu, Iu, Ui, Wi, si, Su, zu, Xu]),
        du = DU({
          preview: (ii, ui) => {
            ui ? Yu((0, ri.vb)(Ui, Wi, ii, ui), ii) : (Xu(), vu(Ui, ii))
          },
          stageRef: gi,
          ringRef: ji,
          centreLineRef: ni,
          snapCentre: Ui.hudSnapCentre,
          ready: Iu,
          measure: ii => {
            const ui = Fi && bi ? OU(Fi).boxes[ii] : void 0;
            return ui && (0, Bi.n)(ui, si.width, si.height) ? ui : null
          },
          k: Ni,
          viewport: si,
          boxes: xi,
          pieces: ai,
          selected: mi,
          insets: Ai,
          layout: Ti,
          canMove: vi,
          onSelect: li,
          onMove: (ii, ui, Ui) => {
            Xu(), Ii(ii, ui, Ui)
          },
          newHud: Yi
        });
      (0, Ri.useLayoutEffect)((() => {
        yi.current = du.busy
      }), [du.busy]);
      const su = (0, Ri.useRef)([]),
        Ou = (0, Ri.useRef)(Ti.hudElements);
      (0, Ri.useEffect)((() => {
        for (const Ri of Object.keys(Ti.hudElements)) {
          var ii, ui, Ui, ei;
          (null !== (ii = null === (ui = Ti.hudElements[Ri]) || void 0 === ui ? void 0 : ui[2]) && void 0 !== ii ? ii : 1) > (null !== (Ui = null === (ei = Ou.current[Ri]) || void 0 === ei ? void 0 : ei[2]) && void 0 !== Ui ? Ui : 1) && vi(Ri) && !(0, lu.q)(Ri, Ti.hudElements[Ri], Yi) && su.current.push(...(0, Ki.C)(Ri, Mi, vi))
        }
        Ou.current = Ti.hudElements
      }), [Ti.hudElements, vi, Mi, Yi]), (0, Ri.useEffect)((() => {
        if (!bi) return;
        const ii = (0, Bi.I)(si.width, si.height, Ai);
        for (const Ui of (0, Ki.B)(su.current.splice(0), xi, ii, vi)) {
          const ei = xi[Ui];
          if (!ei || du.busy() || !(0, Bi.n)(ei, si.width, si.height)) continue;
          const Ri = (0, Bi.K)(ei, ii);
          if (0 !== Ri.x || 0 !== Ri.y) {
            var ui;
            const [ii, ei] = null !== (ui = Ti.hudElements[Ui]) && void 0 !== ui ? ui : [0, 0];
            Ii(Ui, ii + Ri.x / si.width, ei + Ri.y / si.height, !0)
          }
        }
      }), [xi, bi]), (0, Ri.useImperativeHandle)(zi, (() => ({
        setScale: (ii, ui) => {
          Yu((0, ri.vb)(Ui, Wi, ii, {
            scale: ui
          }))
        },
        setKeyStyle: ii => {
          vu({
            ...Ui,
            ...ii
          })
        },
        keepLocks: (ii, ui) => (Xu(), uU(ii, ui, Wi, si, Su, {
          canKeep: zu
        })),
        setSafe: ii => {
          const ui = (0, Gu.w)(ii, si.width, si.height, Ju(null !== Fi && void 0 !== Fi ? Fi : document));
          Yu((0, ri.Db)(Ui, Wi, ii)), Vi.current && (Vi.current.style.inset = ui.map((ii => ii * Ni + "px")).join(" "))
        }
      })), [vu, Yu, Su, Xu, zu, Fi, Ui, Wi, si, Ni]);
      const tu = (0, ri.A)(Ti.hudElements),
        Tu = mi ? xi[mi] : void 0,
        qu = mi ? (0, Ki.w)(mi, Si, di, Zi) : "",
        hu = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        gu = mi && Tu ? function(ii, ui, Ui, ei, Ri, Wi, mi) {
          var li;
          let Gi = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Ii = (ui.left + ui.right) / 2,
            vi = (ui.top + ui.bottom) / 2,
            Si = ([...Ui].reduce(((ii, ui) => ii + (eu.test(ui) ? uu : iu)), 0) * mi + Uu) / Ri,
            Pi = Ci * mi / Ri,
            Di = Ru / Ri,
            Zi = {
              Above: {
                left: Ii - Si / 2,
                top: ui.top - Di - Pi,
                right: Ii + Si / 2,
                bottom: ui.top - Di
              },
              Below: {
                left: Ii - Si / 2,
                top: ui.bottom + Di,
                right: Ii + Si / 2,
                bottom: ui.bottom + Di + Pi
              },
              Left: {
                left: ui.left - Di - Si,
                top: vi - Pi / 2,
                right: ui.left - Di,
                bottom: vi + Pi / 2
              },
              Right: {
                left: ui.right + Di,
                top: vi - Pi / 2,
                right: ui.right + Di + Si,
                bottom: vi + Pi / 2
              }
            },
            Xi = (0, Ki.m)(ii, Gi),
            Qi = ei.filter((Ui => {
              let {
                id: ei,
                box: Ri
              } = Ui;
              return ei !== ii && !(Xi.includes(ei) && mu(Ri, ui))
            }));
          return null !== (li = Wu.find((ii => {
            const ui = Zi[ii];
            return ui.left >= 0 && ui.top >= 0 && ui.right <= Wi.width && ui.bottom <= Wi.height && !Qi.some((ii => {
              let {
                box: Ui
              } = ii;
              return (0, Bi.o)(ui, Ui, 0)
            }))
          }))) && void 0 !== li ? li : null
        }(mi, Tu, qu, ai, Ni, si, hu, Yi) : null,
        ru = mi ? (0, Li.h)(mi, ai, Ti, Yi) : [],
        ku = new Set((0, lu.p)(Ti.hudElements, Yi)),
        ju = ru.join(),
        Hu = (0, Ri.useRef)(ii.onReady);
      Hu.current = ii.onReady, (0, Ri.useEffect)((() => {
        var ii;
        null === (ii = Hu.current) || void 0 === ii || ii.call(Hu, Iu)
      }), [Iu]);
      const Eu = (0, Ri.useRef)(ii.onMeasured);
      (0, Ri.useLayoutEffect)((() => {
        Eu.current = ii.onMeasured
      }));
      const fu = (0, Ri.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Nu = [sU(ai), si.width, si.height, Ai.top, Ai.right, Ai.bottom, Ai.left, bi, oi].join("|");
      (0, Ri.useEffect)((() => {
        const ii = ju ? ju.split(",") : [],
          ui = () => {
            var ui;
            null === (ui = Eu.current) || void 0 === ui || ui.call(Eu, xi, ii, fu.current.caps)
          };
        let Ui;
        const ei = () => {
          const ii = Zu.current;
          if (!Fi || ii === fu.current.layout && Nu === fu.current.input) return !1;
          const Ri = Qu.current + rU - performance.now();
          return ii === fu.current.layout && (Ri > 0 || ci()) ? (Ui = setTimeout((() => {
            ei() && ui()
          }), Math.max(Ri, rU / 4)), !1) : (fu.current = {
            layout: ii,
            input: Nu,
            caps: {
              hotbar: Bu(Fi, ri.p),
              cluster: tU(Fi, (0, Bi.I)(si.width, si.height, Ai), ri.p)
            }
          }, !0)
        };
        return ei(), ui(), () => {
          clearTimeout(Ui)
        }
      }), [xi, ju, Fi, si, Ai, Nu, ci]);
      const yu = ii => ({
        left: ii.left * Ni,
        top: ii.top * Ni,
        width: (ii.right - ii.left) * Ni,
        height: (ii.bottom - ii.top) * Ni
      });
      return (0, Oi.jsx)("div", {
        ref: qi,
        className: "HudPreviewBox",
        style: {
          height: si.height * Ni
        },
        children: (0, Oi.jsxs)("div", {
          ref: gi,
          className: "HudPreviewStage",
          style: {
            width: si.width * Ni,
            height: si.height * Ni
          },
          children: [(0, Oi.jsx)("iframe", {
            ref: ki,
            className: "HudPreviewFrame",
            title: di("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: si.width,
              height: si.height,
              transform: `scale(${Ni})`
            }
          }), Fi && (0, Hi.createPortal)((0, Oi.jsx)(nu, {
            presence: Di,
            portraitPhone: (0, Vu.v)(si.width, si.height),
            hidden: tu,
            actionButtons: Si,
            joystickFixed: Pi,
            keysAbove: Mi,
            auraBar: ti,
            moved: ku,
            newHud: Yi
          }), Fi.body), (0, Oi.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...du.handlers,
            ...ZU.c,
            children: [(0, Oi.jsx)("div", {
              ref: Vi,
              className: "HudPreviewSafeZone",
              style: {
                top: Ai.top * Ni,
                right: Ai.right * Ni,
                bottom: Ai.bottom * Ni,
                left: Ai.left * Ni
              }
            }), ai.map(((ii, ui) => {
              let {
                id: Ui,
                box: ei
              } = ii;
              return (0, Oi.jsx)("div", {
                className: "HudPreviewHandle",
                style: yu((0, Bi.r)(ei, eU / Ni))
              }, `${Ui}:${ui}`)
            })), Ti.hudLocked.filter((ii => !(0, lu.n)(ii, Yi))).map((ii => {
              const ui = xi[ii];
              return ui && (0, Oi.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ui.right * Ni,
                  top: ui.top * Ni
                },
                children: (0, Oi.jsx)(fi.e, {
                  name: "lock"
                })
              }, ii)
            })), (0, Oi.jsx)("div", {
              ref: ni,
              className: "HudPreviewCentreLine",
              style: {
                left: si.width / 2 * Ni
              }
            }), mi && Tu && (0, Oi.jsx)("div", {
              ref: ji,
              className: Gi()("HudPreviewRing", {
                Fixed: !vi(mi),
                Overlap: ru.length > 0
              }),
              style: yu(Tu),
              children: gu && (0, Oi.jsx)("span", {
                className: Gi()("HudPreviewRingLabel", gu),
                children: qu
              })
            })]
          })]
        })
      })
    }
    var jU = Ui(6043);
    const nU = "hudFullScreen";

    function VU(ii) {
      let {
        onClose: ui,
        onUndo: Ui,
        undoSteps: Wi,
        closePopup: mi,
        children: li,
        ...Ii
      } = ii;
      const {
        t: Si
      } = (0, ei.H)(), Pi = (0, Ri.useRef)(null);
      (0, bi.q)("popup", Pi, ui),
      function(ii) {
        const ui = (0, Ri.useRef)(ii);
        ui.current = ii, (0, Ri.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [nU]: !0
          }, "");
          let ii = !1;
          const Ui = () => {
            ii = !0, ui.current()
          };
          return window.addEventListener("popstate", Ui), () => {
            var ui;
            window.removeEventListener("popstate", Ui), !ii && null !== (ui = window.history.state) && void 0 !== ui && ui[nU] && window.history.back()
          }
        }), [])
      }(ui), (0, Ri.useEffect)((() => {
        function ii(ii) {
          if ("Escape" === ii.key) {
            if (ii.stopPropagation(), ii.repeat) return;
            (null !== mi && void 0 !== mi ? mi : ui)()
          }
        }
        return window.addEventListener("keydown", ii, !0), () => {
          window.removeEventListener("keydown", ii, !0)
        }
      }), [ui, mi]);
      const [Di, Zi] = (0, Ri.useState)(!1), {
        onReady: Xi
      } = Ii, Qi = (0, Ri.useCallback)((ii => {
        Zi(ii), null === Xi || void 0 === Xi || Xi(ii)
      }), [Xi]), zi = (0, Ri.useRef)(null), Yi = (0, Ri.useRef)(null);
      (0, jU.d)(zi, !Di), (0, jU.d)(Yi, !Di);
      const di = (0, Ri.useRef)(null),
        si = (0, wi.b)(di).height;
      return (0, Hi.createPortal)((0, Oi.jsxs)("div", {
        ref: Pi,
        className: Gi()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Ii.orientation
        }),
        children: [(0, Oi.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Oi.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Oi.jsx)("div", {
              ref: zi,
              children: (0, Oi.jsx)(vi.U, {
                className: "HudEditorUndo",
                disabled: 0 === Wi,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Ui,
                children: Si("hudLayout:undo")
              })
            }), (0, Oi.jsx)(vi.e, {
              className: "HudEditorDone",
              onClick: ui,
              padDefaultFocus: !0,
              children: Si("hudLayout:done")
            })]
          }), (0, Oi.jsx)("div", {
            ref: Yi,
            className: "HudEditorScroll",
            children: li
          })]
        }), (0, Oi.jsx)("div", {
          ref: di,
          className: "HudEditorStage",
          children: si > 0 && (0, Oi.jsx)(kU, {
            ...Ii,
            maxHeight: si,
            onReady: Qi
          })
        })]
      }), document.body)
    }
    var HU = Ui(13412);
    const EU = [{
        colour: Ui(4607).c,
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
      fU = 250;

    function NU(ii) {
      let {
        colour: ui,
        previewApi: Ui,
        flushRef: Wi
      } = ii;
      const {
        t: mi
      } = (0, ei.H)(), [li, Gi] = (0, Ri.useState)(null), Ii = (0, Ri.useRef)(null), vi = (0, Ri.useRef)(), Si = (0, Ri.useRef)(!1), Pi = (0, Ri.useCallback)((() => {
        clearTimeout(vi.current), null !== Ii.current && ((0, ri.jb)(Ii.current), Ii.current = null)
      }), []);
      (0, Ri.useEffect)((() => Pi), [Pi]);
      const Di = (0, Ri.useCallback)((() => {
        Pi(), Gi(null)
      }), [Pi]);
      return (0, Ri.useImperativeHandle)(Wi, (() => Di), [Di]), (0, Oi.jsx)(HU.c, {
        label: mi("hudLayout:keyColour"),
        value: null !== li && void 0 !== li ? li : ui,
        swatches: EU.map((ii => ({
          colour: ii.colour,
          label: mi(`hudLayout:keyColour_${ii.name}`)
        }))),
        customLabel: mi("hudLayout:keyColourCustom"),
        onChange: ii => {
          var ui;
          Ii.current = ii, Gi(ii), null === (ui = Ui.current) || void 0 === ui || ui.setKeyStyle({
            hudKeyColour: ii
          }), clearTimeout(vi.current), vi.current = setTimeout(Di, fU), Si.current || (Si.current = !0, (0, qi.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const yU = ".HudEditorScroll",
      KU = 150,
      cU = 1500;
    const oU = ii => `${Math.round(100*ii)}%`;

    function FU(ii) {
      let {
        info: ui,
        tuple: Ui,
        props: Ri
      } = ii;
      const {
        t: Wi
      } = (0, ei.H)();
      return (0, Oi.jsx)(Zi.h, {
        name: Wi("hudLayout:size"),
        min: ri.l,
        max: ri.h,
        step: ri.p,
        initValue: Ui[2],
        disabled: Ri.locked.has(ui.id),
        selectableMax: Ri.scaleCaps[ui.id],
        cappedNote: Wi("hudLayout:sizeCapped"),
        format: oU,
        onChange: ii => {
          Ri.onScalePreview(ui.id, ii)
        },
        onChangeComplete: ii => {
          Ri.onScale(ui.id, ii)
        }
      })
    }

    function xU(ii) {
      const {
        t: ui
      } = (0, ei.H)(), {
        present: Ui,
        elements: Wi,
        selected: mi,
        onSelect: li,
        onHidden: Ii,
        onReset: vi,
        note: Si,
        actionButtons: Pi,
        keyNames: Di,
        locked: Zi,
        lockable: Xi,
        onLocked: Qi
      } = ii, {
        rowIconsOpen: zi,
        onRowIconsOpen: Yi,
        newHud: di = !1
      } = ii, si = (0, Ri.useRef)(null), ti = null !== mi && (zi || !(0, ri.Z)(mi, di));
      return (0, Ri.useEffect)((() => {
        var ii;
        const ui = mi ? null === (ii = si.current) || void 0 === ii ? void 0 : ii.querySelector(`[data-hud-row="${mi}"]`) : null;
        if (!ui) return;
        const Ui = ui.closest(yU),
          ei = performance.now();
        let Ri = null;
        const Wi = () => {
            clearInterval(Gi), null === Ui || void 0 === Ui || Ui.removeEventListener("scroll", li)
          },
          li = () => {
            IU() || Wi()
          },
          Gi = setInterval((() => {
            const ii = performance.now();
            ii - ei > cU ? Wi() : IU() ? Ri = null : null === Ri ? Ri = ii : ii - Ri >= KU && (Wi(), function(ii) {
              const ui = ii.closest(yU);
              if (!ui) return;
              const {
                top: Ui,
                bottom: ei
              } = ui.getBoundingClientRect(), Ri = Ui + 8, Wi = ei - 8, mi = ii.getBoundingClientRect();
              mi.top < Ri ? ui.scrollBy({
                top: mi.top - Ri,
                behavior: "smooth"
              }) : mi.bottom > Wi && ui.scrollBy({
                top: Math.min(mi.bottom - Wi, mi.top - Ri),
                behavior: "smooth"
              })
            }(ui))
          }), 50);
        return null === Ui || void 0 === Ui || Ui.addEventListener("scroll", li, {
          passive: !0
        }), Wi
      }), [mi, ti]), (0, Oi.jsx)("div", {
        ref: si,
        className: "SettingBoxGroup HudElementList",
        children: (0, Ki.q)(di).filter((ii => Ui.has(ii.id) && (zi || !(0, ri.Z)(ii.id, di)))).map((Ui => {
          const ei = (0, ri.L)(Wi, Ui.id),
            Ri = (0, ri.E)(Wi, Ui.id),
            si = Ui.id === mi,
            ti = Si(Ui.id, si);
          return (0, Oi.jsxs)("div", {
            "data-hud-row": Ui.id,
            className: Gi()("SettingBox HudElementRow", {
              Open: si,
              Hidden: Ri,
              Child: void 0 !== Ui.parent,
              Grandchild: (0, Ki.m)(Ui.id, di).length > 1
            }),
            children: [(0, Oi.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Oi.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": si,
                onClick: () => {
                  li(Ui.id)
                },
                children: (0, Oi.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Ki.w)(Ui.id, Pi, ui, Di), 1 !== ei[2] && !si && (0, Oi.jsxs)(Oi.Fragment, {
                    children: [" ", (0, Oi.jsx)("span", {
                      className: "HudElementRowSize",
                      children: oU(ei[2])
                    })]
                  }), " ", (0, Oi.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Oi.jsx)(xi, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ui.id,
                actionButtons: Pi,
                keyNames: Di,
                locked: Zi.has(Ui.id),
                lockable: Xi(Ui.id),
                onLocked: Qi
              }), (0, ri.$)(Ui.id) && (0, Oi.jsx)(ai, {
                className: "HudElementRowIcon",
                open: zi,
                name: (0, Ki.w)(Ui.id, Pi, ui, Di),
                onToggle: Yi
              }), !(0, ri.$)(Ui.id) && (0, Oi.jsx)(oi, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ui.id,
                elements: Wi,
                actionButtons: Pi,
                keyNames: Di,
                onHidden: Ii
              }), (0, Oi.jsx)(Fi, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Zi.has(Ui.id),
                sizeOnly: (0, lu.n)(Ui.id, di),
                id: Ui.id,
                elements: Wi,
                actionButtons: Pi,
                keyNames: Di,
                onReset: vi
              })]
            }), si && (0, Oi.jsx)(FU, {
              info: Ui,
              tuple: ei,
              props: ii
            }), ti && (0, Oi.jsx)("div", {
              className: "HudElementNote",
              children: ti
            })]
          }, Ui.id)
        }))
      })
    }
    var aU = Ui(7187);
    const AU = 2,
      MU = ii => {
        const ui = Gu.q * ("sides" === ii ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(ui / AU) * AU)
      };

    function bU(ii, ui, Ui) {
      const [ei, Ri, Wi, mi] = ii;
      return "sides" === ui ? [ei, Ui, Wi, Ui] : [Ui, Ri, Ui, mi]
    }
    const JU = [null, null, null, null],
      wU = ii => `${ii}px`;

    function BU(ii) {
      let {
        safe: ui,
        onPreview: Ui,
        onCommit: Wi
      } = ii;
      const {
        t: mi
      } = (0, ei.H)(), li = (0, Gu.w)(null !== ui && void 0 !== ui ? ui : JU, window.innerWidth, window.innerHeight, Ju(document).map(Math.round)), Gi = (0, Ri.useRef)(null !== ui && void 0 !== ui ? ui : JU);
      Gi.current = null !== ui && void 0 !== ui ? ui : JU;
      const Ii = ii => {
        const ui = Math.min(MU(ii), "sides" === ii ? Math.max(li[1], li[3]) : Math.max(li[0], li[2]));
        return (0, Oi.jsx)(Zi.h, {
          name: mi("sides" === ii ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: MU(ii),
          step: AU,
          initValue: ui,
          format: wU,
          onChange: ui => {
            Ui(bU(Gi.current, ii, ui))
          },
          onChangeComplete: ei => {
            if (ei === ui) return void Ui(Gi.current);
            const Ri = bU(Gi.current, ii, ei);
            Gi.current = Ri, Wi(Ri), (0, qi.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ii
            })
          }
        })
      };
      return (0, Oi.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Oi.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Oi.jsx)("div", {
            children: mi("hudLayout:safeZone")
          }), (0, Oi.jsx)(vi.U, {
            active: null === ui,
            pressed: null === ui,
            onClick: () => {
              Wi(null)
            },
            children: mi("hudLayout:safeZoneAuto")
          })]
        }), Ii("sides"), Ii("ends")]
      })
    }
    const pU = 50;
    const LU = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function CU(ii) {
      let {
        onClose: ui
      } = ii;
      const {
        t: Ui
      } = (0, ei.H)(), Wi = (0, ri.ub)(), {
        clientEscMenuOptions: mi
      } = (0, Si.j)(["clientEscMenuOptions"]), li = (0, ki.k)(), Gi = mi.experimentalNewHud, Ii = Wi.hudLayouts[li], [Pi, Di] = (0, Ri.useState)(null), {
        rowIconsOpen: Xi,
        onRowIconsOpen: Qi,
        select: zi
      } = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [ei, Wi] = (0, Ri.useState)((() => (0, ri.eb)(Ui).some((ui => void 0 !== ii.hudElements[ui] || ii.hudLocked.includes(ui))))), mi = (0, Ri.useCallback)((ii => {
          ui(ii), (0, ri.Z)(ii, Ui) && Wi(!0)
        }), [ui, Ui]);
        return {
          rowIconsOpen: ei,
          onRowIconsOpen: Wi,
          select: mi
        }
      }(Ii, Di, Gi), [Yi, di] = (0, Ri.useState)([]), [si, ti] = (0, Ri.useState)(null), [Ti, gi] = function() {
        const [ii, ui] = (0, Ri.useState)({}), Ui = (0, Ri.useCallback)((ii => {
          ui((ui => [...new Set([...Object.keys(ui), ...Object.keys(ii)])].every((Ui => ui[Ui] === ii[Ui])) ? ui : ii))
        }), []);
        return [ii, Ui]
      }(), ji = (0, Ri.useCallback)(((ii, ui, Ui) => {
        di(ui), gi(Ui);
        const ei = Object.keys(ii);
        ti((ii => (null === ii || void 0 === ii ? void 0 : ii.size) === ei.length && ei.every((ui => ii.has(ui))) ? ii : new Set(ei)))
      }), [gi]), {
        gameState: ni
      } = (0, Si.j)(["gameState"]), [Vi] = (0, Ri.useState)((() => "inGame" === ni ? (0, Pu.C)(document) : Pu.e)), Hi = (0, Ri.useRef)(null), Ei = (0, aU.r)(mi.joystickMode), Ni = mi.touchActionButtons, yi = (0, Ri.useMemo)((() => (0, Pu.y)(Vi, Ni)), [Vi, Ni]), ci = (0, Ri.useMemo)((() => new Set((0, Pu.v)(Vi, Ni).map((ii => Pu.i[ii])))), [Vi, Ni]);
      (0, Ri.useEffect)((() => {
        (0, qi.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const oi = function(ii, ui) {
          const Ui = (0, Ri.useRef)([]),
            ei = (0, Ri.useRef)(ii),
            [Wi, mi] = (0, Ri.useState)(0),
            li = (0, Ri.useCallback)((ii => {
              ii !== ei.current && (Ui.current.push(ei.current), Ui.current.length > pU && Ui.current.shift(), ei.current = ii, mi(Ui.current.length))
            }), []);
          (0, Ri.useEffect)((() => {
            li((0, ri.w)())
          }), [ii, li]), (0, Ri.useEffect)((() => {
            Ui.current = [], mi(0)
          }), [ui]);
          const Gi = (0, Ri.useCallback)((ii => {
            li((0, ri.w)()), ii() && (ei.current = (0, ri.w)())
          }), [li]);
          return {
            steps: Wi,
            onUndo: (0, Ri.useCallback)((() => {
              li((0, ri.w)());
              const ii = Ui.current.pop();
              mi(Ui.current.length), ii && Gi((() => (0, ri.rb)(ii)))
            }), [li, Gi]),
            amend: Gi
          }
        }(Wi, li),
        Fi = (0, Ri.useRef)(null),
        [xi, ai] = (0, Ri.useState)(!1),
        Ai = (0, Ri.useCallback)((() => {
          ai(!1)
        }), []),
        bi = (0, Ri.useMemo)((() => new Set(Ii.hudLocked.filter((ii => !(0, lu.n)(ii, Gi))))), [Ii.hudLocked, Gi]),
        Ji = ii => {
          var ui, Ui;
          const ei = (0, ri.w)(),
            Ri = ii(ei);
          return (0, ri.rb)(null !== (ui = null === (Ui = Hi.current) || void 0 === Ui ? void 0 : Ui.keepLocks(ei, Ri)) && void 0 !== ui ? ui : Ri)
        },
        wi = (ii, ui) => Ji((Ui => (0, ri.vb)(Ui, li, ii, ui))),
        Bi = ii => ("joystick" !== ii || Ei) && !(0, lu.q)(ii, Ii.hudElements[ii], Gi),
        Li = ii => ("joystick" !== ii || Ei) && !bi.has(ii) && !(0, lu.n)(ii, Gi),
        Ci = new Set((0, Ki.q)(Gi).map((ii => ii.id)).filter((ii => {
          const ui = ri.G[ii].hiddenByDefault && !(0, Pu.u)(Vi, ii);
          return null === si || si.has(ii) || (0, ri.E)(Ii.hudElements, ii) && !ui
        }))),
        iu = {
          present: Ci,
          actionButtons: Ni,
          keyNames: yi,
          scaleCaps: Ti,
          elements: Ii.hudElements,
          selected: Pi,
          onSelect: zi,
          rowIconsOpen: Xi,
          onRowIconsOpen: Qi,
          newHud: Gi,
          onScalePreview: (ii, ui) => {
            var Ui;
            null === (Ui = Hi.current) || void 0 === Ui || Ui.setScale(ii, ui)
          },
          onScale: (ii, ui) => {
            wi(ii, {
              scale: ui
            }), (0, qi.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${ii}`
            })
          },
          onHidden: (ii, ui) => {
            wi(ii, {
              hidden: ui
            }), (0, qi.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${ui?"hide":"show"}:${ii}`
            })
          },
          onReset: ii => {
            wi(ii, (0, lu.n)(ii, Gi) ? {
              scale: 1
            } : ri.c)
          },
          locked: bi,
          lockable: Bi,
          onLocked: (ii, ui) => {
            Ji((Ui => (0, ri.zb)(Ui, li, ii, ui)))
          },
          note: (ii, ui) => {
            const ei = ui && Yi.length > 0 ? (0, Oi.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Oi.jsx)(fi.e, {
                name: "triangle-exclamation"
              }), Ui("hudLayout:overlapsNote", {
                names: (0, Ki.s)(Yi, Ni, Ui, yi)
              })]
            }) : null;
            if (ui && function(ii, ui) {
                return "joystick" === ii && !ui
              }(ii, Ei)) return (0, Oi.jsxs)(Oi.Fragment, {
              children: [ei, (0, Oi.jsx)("span", {
                children: Ui("hudLayout:floatingJoystickNote")
              }), (0, Oi.jsx)(Mi, {})]
            });
            if (ei) return ei;
            const Ri = ui && bi.has(ii) ? Ui("hudLayout:lockedNote") : null,
              Wi = ui && ci.has(ii) ? Ui("hudLayout:contextSlotNote") : null;
            if (Ri || Wi) return (0, Oi.jsxs)(Oi.Fragment, {
              children: [Ri && (0, Oi.jsx)("span", {
                children: Ri
              }), Wi && (0, Oi.jsx)("span", {
                children: Wi
              })]
            });
            if (ui && (0, lu.q)(ii, Ii.hudElements[ii], Gi) && Li(ii)) return Ui("hudLayout:rowIconNote");
            const mi = (0, lu.n)(ii, Gi) ? "hudLayout:menuKeyNote" : LU[ii];
            return ui && mi ? Ui(mi) : (0, Ki.z)(ii) && (0, ri.E)(Ii.hudElements, ii) ? Ui("hudLayout:inventoryHiddenNote", {
              name: (0, Ki.w)(ii, Ni, Ui, yi)
            }) : null
          }
        };
      return (0, Oi.jsxs)(VU, {
        layout: Wi,
        orientation: li,
        selected: Pi,
        onSelect: zi,
        onMove: function(ii, ui, Ui) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? oi.amend((() => wi(ii, {
            dx: ui,
            dy: Ui
          }))) : (wi(ii, {
            dx: ui,
            dy: Ui
          }), (0, qi.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${ii}`
          }))
        },
        canMove: Li,
        actionButtons: Ni,
        joystickFixed: Ei,
        presence: Vi,
        keyNames: yi,
        apiRef: Hi,
        onMeasured: ji,
        lockable: Bi,
        newHud: Gi,
        onClose: ui,
        onUndo: () => {
          var ii;
          null === (ii = Fi.current) || void 0 === ii || ii.call(Fi), oi.onUndo()
        },
        undoSteps: oi.steps,
        closePopup: xi ? Ai : null,
        children: [(0, Oi.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Oi.jsx)("div", {
            className: "HudLayoutHint",
            children: Ui("hudLayout:editorHint")
          }), (0, Oi.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Ui("landscape" === li ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Oi.jsx)(xU, {
            ...iu
          }), (0, Oi.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ui("hudLayout:lookHeading")
          }), (0, Oi.jsx)(NU, {
            colour: Wi.hudKeyColour,
            flushRef: Fi,
            previewApi: Hi
          }), (0, Oi.jsx)(Zi.h, {
            name: Ui("hudLayout:opacity"),
            min: ri.f,
            max: 1,
            step: .05,
            initValue: Wi.hudKeyOpacity,
            format: ii => `${Math.round(100*ii)}%`,
            circleInfoText: Ui("hudLayout:opacityInfo"),
            onChange: ii => {
              var ui;
              null === (ui = Hi.current) || void 0 === ui || ui.setKeyStyle({
                hudKeyOpacity: ii
              })
            },
            onChangeComplete: ii => {
              (0, ri.kb)(ii), (0, qi.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Oi.jsx)(Zi.f, {
            label: Ui("hudLayout:shape"),
            options: ri.Q.map((ii => ({
              value: ii,
              label: Ui(`hudLayout:shape_${ii}`)
            }))),
            value: Wi.hudShape,
            onChange: ii => {
              Ji((ui => ({
                ...ui,
                hudShape: ii
              }))), (0, qi.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ii
              })
            }
          }), (0, Oi.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ui("hudLayout:layoutHeading")
          }), (0, Oi.jsx)(BU, {
            safe: Ii.hudSafe,
            onCommit: ii => {
              Ji((ui => (0, ri.Db)(ui, li, ii)))
            },
            onPreview: ii => {
              var ui;
              null === (ui = Hi.current) || void 0 === ui || ui.setSafe(ii)
            }
          }), (0, Oi.jsx)(Zi.d, {
            label: Ui("hudLayout:snapCentre"),
            checked: Wi.hudSnapCentre,
            onClick: ii => {
              (0, ri.ob)(ii)
            },
            circleInfoText: Ui("hudLayout:snapCentreInfo")
          }), (0, Oi.jsx)(vi.N, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              ai(!0)
            },
            children: Ui("hudLayout:resetAll")
          })]
        }), xi && (0, Oi.jsx)(ie, {
          close: Ai
        })]
      })
    }

    function ie(ii) {
      let {
        close: ui
      } = ii;
      return (0, Hi.createPortal)((0, Oi.jsx)(Ni.c, {
        close: ui,
        disableExitButton: !0,
        body: (0, Oi.jsx)(Ni.j, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              ui(), (0, ri.db)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: ui
          }
        })
      }), document.body)
    }

    function ue() {
      const {
        t: ii
      } = (0, ei.H)(), [ui, Ui] = (0, Ri.useState)(!1), Wi = (0, Ri.useCallback)((() => {
        Ui(!1)
      }), []);
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(Ei.d, {
          icon: "arrows-up-down-left-right",
          title: ii("hudLayout:title"),
          sub: ii("hudLayout:entrySub"),
          onClick: () => {
            Ui(!0)
          }
        }), ui && (0, Oi.jsx)(CU, {
          onClose: Wi
        })]
      })
    }

    function Ue() {
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(ue, {}), (0, Oi.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Oi.jsx)(ji, {}), (0, Oi.jsx)(Ti, {}), (0, Oi.jsx)(di.c, {}), (0, Oi.jsx)(Vi, {})]
        })]
      })
    }
    var ee = Ui(13265),
      Re = Ui(13258),
      We = Ui(2304);

    function me() {
      const {
        t: ii
      } = (0, ei.H)(), ui = (0, ee.m)(), Ui = Re.g.filter((ii => void 0 !== ui[ii])).length;
      return (0, Oi.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Oi.jsxs)(ve, {
          title: ii("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Re.g.map(((ii, Ui) => (0, Oi.jsx)(le, {
            phraseKey: ii,
            number: Ui + 1,
            custom: ui[ii]
          }, ii))), Ui > 1 && (0, Oi.jsx)(vi.N, {
            className: "QuickChatPhrasesResetAll",
            onClick: ee.e,
            children: ii("quickChat:resetAll")
          })]
        })
      })
    }

    function le(ii) {
      let {
        phraseKey: ui,
        number: Ui,
        custom: Wi
      } = ii;
      const {
        t: mi
      } = (0, ei.H)(), li = mi(ui), Gi = null !== Wi && void 0 !== Wi ? Wi : li, Si = (0, Ri.useRef)(null);
      return (0, Ri.useEffect)((() => {
        const ii = Si.current;
        return () => {
          var Ui;
          ii && (null !== (Ui = (0, ee.b)()[ui]) && void 0 !== Ui ? Ui : li) === Gi && (0, ee.l)(ui, ii.value, li)
        }
      }), [ui, li, Gi]), (0, Oi.jsxs)(Ii.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Oi.jsx)(We.c, {
          domRef: Si,
          className: "QuickChatPhraseInput",
          defaultValue: Gi,
          maxLength: vu.Pc,
          ariaLabel: mi("quickChat:phraseNumber", {
            number: Ui
          }),
          onEnter: () => {
            var ii;
            null === (ii = Si.current) || void 0 === ii || ii.blur()
          },
          onBlur: () => {
            var ii;
            const Ui = Si.current;
            Ui && ((0, ee.l)(ui, Ui.value, li), Ui.value = null !== (ii = (0, ee.b)()[ui]) && void 0 !== ii ? ii : li)
          }
        }, Gi), (0, Oi.jsx)(vi.U, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Wi,
          ariaLabel: mi("quickChat:resetPhrase", {
            number: Ui
          }),
          onClick: () => {
            (0, ee.i)(ui)
          },
          children: (0, Oi.jsx)(fi.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Ge = Ui(7110);

    function Ie() {
      const {
        t: ii
      } = (0, ei.H)(), {
        isTouchScreen: ui,
        clientEscMenuOptions: Ui,
        gameState: mi
      } = (0, Si.j)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), li = (0, Xi.o)("ezBridging"), Gi = (0, Xi.o)("ezTowering"), Ii = "inGame" !== mi || !0 === li, Qi = "inGame" !== mi || !0 === Gi, [, zi] = (0, Ri.useReducer)((ii => ii + 1), 0), di = (0, Yi.f)(), [si, ti] = (0, Ri.useState)(Ge.g);
      return (0, Oi.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [di && (0, Oi.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Oi.jsx)("div", {
            children: ii("controller:settingsControlsNote")
          }), (0, Oi.jsx)(vi.U, {
            onClick: () => {
              Si.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: ii("controller:settingsOpenController")
          })]
        }), (0, Pi.isTouchscreen)() && !(0, Pi.isMobile)() && (0, Oi.jsx)(Zi.d, {
          label: ii("settingsMenu:useTouchControls"),
          checked: si,
          onClick: ii => {
            (0, Ge.d)(ii), ti(ii)
          }
        }), ui && (0, Oi.jsx)(Ue, {}), "mouseOnly" !== (0, Di.d)() && (0, Oi.jsx)(Zi.h, {
          name: ii("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Ui.touchscreenSensitivity,
          onChange: ii => {
            Si.c.setClientEscMenuOptions({
              touchscreenSensitivity: ii
            })
          }
        }), !(0, Pi.isMobile)() && (0, Oi.jsx)(Zi.h, {
          name: ii("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Ui.mouseSensitivity,
          onChange: ii => {
            Si.c.setClientEscMenuOptions({
              mouseSensitivity: ii
            })
          }
        }), (0, Oi.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ii && (0, Oi.jsx)(Zi.d, {
            label: ii("settingsMenu:ezBridging"),
            checked: Ui.ezBridging,
            onClick: ii => {
              Si.c.setClientEscMenuOptions({
                ezBridging: ii
              })
            },
            circleInfoText: ii("settingsMenu:ezBridgingInfo")
          }), Qi && (0, Oi.jsx)(Zi.d, {
            label: ii("settingsMenu:ezTowering"),
            checked: Ui.ezTowering,
            onClick: ii => {
              Si.c.setClientEscMenuOptions({
                ezTowering: ii
              })
            },
            circleInfoText: ii("settingsMenu:ezToweringInfo")
          }), (0, Oi.jsx)(Zi.d, {
            label: ii("settingsMenu:disableBunnyHopping"),
            checked: Ui.disableBunnyHopping,
            onClick: ii => {
              Si.c.setClientEscMenuOptions({
                disableBunnyHopping: ii
              })
            }
          }), (0, Oi.jsx)(Zi.d, {
            label: ii("settingsMenu:crouchToggle"),
            checked: Ui.crouchIsToggle,
            onClick: ii => {
              Si.c.setClientEscMenuOptions({
                crouchIsToggle: ii
              })
            },
            circleInfoText: ii("settingsMenu:crouchToggleInfo")
          }), (0, Oi.jsx)(Zi.d, {
            label: ii("settingsMenu:hideUiToggle"),
            checked: Ui.hideUiIsToggle,
            onClick: ii => {
              Si.c.setClientEscMenuOptions({
                hideUiIsToggle: ii
              })
            },
            circleInfoText: ii("settingsMenu:hideUiToggleInfo")
          })]
        }), (ui || di) && (0, Oi.jsx)(me, {}), !(0, Pi.isMobile)() && (0, Oi.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Oi.jsx)("div", {
            className: "SliderText",
            children: ii("settingsMenu:keyBindings")
          }), Wi.f.map((ui => (0, Oi.jsx)(ve, {
            title: ii(ui.name.translationKey, ui.name.params),
            defaultOpen: Wi.g.has(ui.id),
            children: ui.actions.map((ii => (0, Oi.jsx)(Se, {
              noaAction: ii,
              forceUpdate: zi,
              clashesWith: ui.clashesWith,
              showPadGlyph: di
            }, ii)))
          }, ui.name.translationKey))), (0, Oi.jsx)(vi.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Wi.K)(), zi()
            },
            children: ii("controls:resetBindings")
          })]
        })]
      })
    }

    function ve(ii) {
      let {
        title: ui,
        defaultOpen: Ui,
        children: ei
      } = ii;
      const [Wi, mi] = (0, Ri.useState)(Ui);
      return (0, Oi.jsxs)("div", {
        className: Gi()("ControlsSection", {
          Collapsed: !Wi
        }),
        children: [(0, Oi.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            mi(!Wi)
          },
          children: [(0, Oi.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ui
          }), (0, Oi.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Wi && (0, Oi.jsx)("div", {
          className: "ControlsSectionRows",
          children: ei
        })]
      })
    }

    function Se(ii) {
      let {
        noaAction: ui,
        forceUpdate: Ui,
        clashesWith: li,
        showPadGlyph: Si
      } = ii;
      const {
        t: Pi
      } = (0, ei.H)(), Di = (0, zi.d)(ui), [Zi, Xi] = (0, Ri.useState)(!1), [Yi, di] = (0, Ri.useState)("controls:clickToEnterNewBinding"), [si, ti] = (0, Ri.useState)(null), [Ti, qi] = (0, Ri.useState)(null), gi = (0, Ri.useRef)(null);
      (0, Ri.useEffect)((() => {
        Zi && gi.current && gi.current.focus()
      }), [Zi]);
      const ri = Wi.x[ui].filter((ii => mi.k[ii]));
      let ki = null;
      const ji = [],
        ni = li.flatMap((ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = Wi.f.find((ui => ui.id === ii))) || void 0 === Ui ? void 0 : Ui.actions) && void 0 !== ui ? ui : []
        }));
      for (const ei of ni) {
        if (ei === ui) continue;
        const ii = Wi.x[ei];
        for (const ui of ii) ri.includes(ui) && ji.push(Pi(Wi.A[ei].translationKey, Wi.A[ei].params))
      }
      ji.length > 0 && (ki = Pi("controls:sharedBindingsWarning") + " ", ki += ji.join(", "));
      const Vi = () => {
          Xi(!1), ti(null), di("controls:clickToEnterNewBinding"), qi(null)
        },
        Hi = () => "BindingInput_" + ui;
      return (0, Oi.jsxs)(Ii.e, {
        level: 3,
        surface: "panel",
        className: Gi()("ControlRow", {
          WarningBorder: null !== ki
        }),
        children: [(0, Oi.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Oi.jsxs)("div", {
            className: "ControlName",
            children: [Pi(Wi.A[ui].translationKey, Wi.A[ui].params), Si && Di && (0, Oi.jsx)(Qi.c, {
              glyph: Di,
              className: "ControlPadGlyph"
            })]
          }), (0, Oi.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Oi.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ri.map((ii => (0, Oi.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Oi.jsx)("div", {
                  children: (0, Wi.m)(ii)
                }), (0, Oi.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const ei = (0, Wi.D)(ui, ii);
                    ei.isError() ? qi(ei.asError().message) : qi(null), Ui()
                  },
                  children: "\xd7"
                })]
              }, ii))), !Zi && (0, Oi.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Xi(!0), qi(null)
                },
                children: (0, Oi.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Zi && (0, Oi.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Oi.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Oi.jsx)("div", {
                  className: "InputOverlay",
                  children: si ? (0, Wi.m)(si) : (0, Oi.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Pi(Yi)
                  })
                }), (0, Oi.jsx)("input", {
                  ref: gi,
                  id: Hi(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ii => {
                    if ("Escape" === ii.code) return Vi(), ii.preventDefault(), void ii.stopPropagation();
                    const ui = ii.code;
                    mi.d.includes(ui) ? (qi(null), ti(ui)) : (qi("controls:keyIsReserved"), ti(null)), ii.preventDefault(), ii.stopPropagation()
                  },
                  onMouseDown: ii => {
                    const ui = "Mouse" + (ii.button + 1);
                    document.activeElement && document.activeElement.id === Hi() ? mi.d.includes(ui) ? (qi(null), ti(ui)) : (qi("controls:keyIsReserved"), ti(null)) : di("controls:enterNewBinding"), ii.stopPropagation()
                  },
                  onBlur: () => {
                    di("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Oi.jsx)(vi.e, {
                onPointerDown: ii => {
                  ii.preventDefault()
                },
                onClick: () => {
                  (0, Wi.d)(ui, si), Ui(), Vi()
                },
                className: "ControlBindingAddButton",
                disabled: null === si,
                children: Pi("general:add")
              }), (0, Oi.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Vi()
                },
                children: "\xd7"
              })]
            }), Ti && (0, Oi.jsx)("div", {
              className: "ControlBindingError",
              children: Pi(Ti)
            })]
          })]
        }), ki && (0, Oi.jsx)("div", {
          className: "ControlRowWarning",
          children: ki
        })]
      })
    }
  },
  13410: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(1845),
      Wi = Ui(1366);
    const mi = (0, ei.forwardRef)((function(ii, ui) {
      let {
        icon: Ui,
        title: ei,
        sub: mi,
        expanded: li,
        onClick: Gi
      } = ii;
      return (0, Wi.jsxs)("button", {
        ref: ui,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": li,
        onClick: Gi,
        children: [(0, Wi.jsx)(Ri.e, {
          name: Ui,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Wi.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Wi.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: ei
          }), (0, Wi.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: mi
          })]
        }), (0, Wi.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13412: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1366);

    function mi(ii) {
      let {
        label: ui,
        value: Ui,
        swatches: ei,
        customLabel: mi,
        onChange: li
      } = ii;
      const Gi = !ei.some((ii => ii.colour === Ui));
      return (0, Wi.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Wi.jsx)("div", {
          className: "SliderText",
          children: ui
        }), (0, Wi.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ui,
          children: [ei.map((ii => (0, Wi.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ii.colour === Ui,
            "aria-label": ii.label,
            "data-pad-focusable": !0,
            className: Ri()("SettingsSwatch", {
              Selected: ii.colour === Ui
            }),
            style: {
              background: ii.colour
            },
            onClick: () => {
              li(ii.colour)
            }
          }, ii.colour))), (0, Wi.jsx)("label", {
            className: Ri()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Gi
            }),
            style: Gi ? {
              background: Ui
            } : void 0,
            title: mi,
            "data-pad-focusable": !0,
            children: (0, Wi.jsx)("input", {
              type: "color",
              "aria-label": mi,
              value: Ui,
              onChange: ii => {
                li(ii.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10690: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi,
      f: () => Ti,
      h: () => Yi,
      j: () => ti
    });
    var ei = Ui(80),
      Ri = Ui(10698),
      Wi = Ui(7103),
      mi = Ui(1815),
      li = Ui(5328),
      Gi = Ui(1320),
      Ii = Ui.n(Gi),
      vi = Ui(22),
      Si = Ui(2190),
      Pi = Ui(1803),
      Di = Ui(2365),
      Zi = Ui(10685),
      Xi = Ui(10719),
      Qi = Ui(1366);

    function zi(ii) {
      let {
        label: ui,
        onClick: Ui,
        checked: ei,
        circleInfoText: Ri,
        className: li,
        disabled: Gi,
        note: vi
      } = ii;
      return (0, Qi.jsxs)("div", {
        "aria-disabled": Gi || void 0,
        "data-pad-focusable": !0,
        className: Ii()("SettingBox CheckboxContainer", {
          [li]: li,
          SettingBoxDisabled: Gi
        }),
        onClick: () => {
          Gi || Ui(!ei)
        },
        children: [(0, Qi.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Qi.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Qi.jsx)(Wi.d, {
              className: "SettingsCheckbox",
              checked: ei,
              disabled: Gi,
              onChange: () => {}
            })
          }), (0, Qi.jsxs)("div", {
            className: "CheckboxText",
            children: [ui, Ri && (0, Qi.jsx)("span", {
              onClick: ii => ii.stopPropagation(),
              children: (0, Qi.jsx)(mi.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Ri
              })
            })]
          })]
        }), vi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: vi
        })]
      })
    }

    function Yi(ii) {
      let {
        name: ui,
        onChange: Ui,
        min: Ri,
        max: Wi,
        step: li,
        initValue: Gi,
        circleInfoText: vi,
        format: Si,
        formatLabel: Pi = Si,
        className: Di,
        padStep: Zi,
        disabled: Xi = !1,
        selectableMax: zi,
        cappedNote: Yi,
        cappedNoteOnPush: di = !1,
        note: si,
        onChangeComplete: ti,
        labelAction: Ti
      } = ii;
      const [qi, gi] = (0, ei.useState)(Gi), ri = (0, ei.useRef)(Gi), [ki, ji] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        Gi !== ri.current && ji(!1), ri.current = Gi, gi(Gi)
      }), [Gi]), (0, ei.useEffect)((() => {
        ji(!1)
      }), [zi]);
      const ni = void 0 !== zi && zi < Wi,
        Vi = ni ? {
          "--slider-selectable": (zi - Ri) / (Wi - Ri)
        } : void 0,
        Hi = ni && Yi && (!di || ki) ? Yi : si,
        Ei = (0, Qi.jsxs)("div", {
          className: "SliderText",
          children: [`${ui}: ${Pi?Pi(qi):qi}`, vi && (0, Qi.jsx)(mi.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vi
          })]
        });
      return (0, Qi.jsxs)("div", {
        className: Ii()("SettingBox SettingsSliderDiv", {
          [Di]: Di,
          SettingBoxDisabled: Xi,
          SliderCapped: ni
        }),
        style: Vi,
        children: [void 0 === Ti && Ei, void 0 !== Ti && (0, Qi.jsxs)("div", {
          className: "SliderHeader",
          children: [Ei, Ti]
        }), (0, Qi.jsx)("div", {
          className: "SliderDiv",
          children: (0, Qi.jsx)(Oi, {
            value: qi,
            min: Ri,
            max: Wi,
            step: li,
            onChange: ii => {
              if (ni && ii > zi && ji(!0), ni && ii >= zi && qi === zi) return;
              const ui = ni ? Math.min(ii, zi) : ii;
              ni && ui < zi && ji(!1), ri.current = ui, gi(ui), Ui(ui)
            },
            onChangeComplete: ti && (() => {
              ti(ri.current)
            }),
            format: Si,
            padStep: Zi,
            disabled: Xi
          })
        }), Hi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: Hi
        })]
      })
    }
    const di = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function si(ii) {
      var ui;
      return (null !== (ui = String(ii).split(".")[1]) && void 0 !== ui ? ui : "").length
    }

    function Oi(ii) {
      let {
        value: ui,
        min: Ui,
        max: Wi,
        step: mi,
        onChange: li,
        orientation: Gi,
        reverse: Ii,
        setIsChanging: vi,
        tooltip: Si,
        labels: Pi,
        handleLabel: Di,
        format: zi,
        onChangeStart: Yi,
        onChangeComplete: Oi,
        padStep: ti,
        disabled: Ti = !1
      } = ii;
      const qi = (0, ei.useRef)(null),
        gi = (0, ei.useRef)(null);
      (0, ei.useLayoutEffect)((() => {
        var ii, ui, Ui;
        const ei = null !== (ii = null === (ui = qi.current) || void 0 === ui ? void 0 : ui.querySelector(".rangeslider")) && void 0 !== ii ? ii : null;
        null === ei || void 0 === ei || ei.setAttribute("data-pad-slider", ""), null === ei || void 0 === ei || ei.setAttribute("data-pad-focusable", ""), null === ei || void 0 === ei || null === (Ui = ei.querySelector(".rangeslider__handle")) || void 0 === Ui || Ui.setAttribute("data-pad-slider-handle", ""), gi.current = ei
      }), []), (0, ei.useLayoutEffect)((() => {
        var ii, ui;
        Ti ? null === (ii = gi.current) || void 0 === ii || ii.setAttribute("aria-disabled", "true") : null === (ui = gi.current) || void 0 === ui || ui.removeAttribute("aria-disabled")
      }), [Ti]);
      const ri = Math.max(si(mi), si(Ui)),
        ki = ii => {
          if (ii >= Wi) return Wi;
          if (ii <= Ui) return Ui;
          const ui = Number((Math.round((ii - Ui) / mi) * mi + Ui).toFixed(ri));
          return Math.min(Wi, Math.max(Ui, ui))
        },
        ji = (0, ei.useRef)(Oi);
      ji.current = Oi, (0, ei.useEffect)((() => {
        const ii = qi.current;
        if (!ii) return;
        const ui = ii => {
          var ui;
          di.has(ii.key) && (null === (ui = ji.current) || void 0 === ui || ui.call(ji))
        };
        return ii.addEventListener("keyup", ui), () => {
          ii.removeEventListener("keyup", ui)
        }
      }), []);
      const ni = (0, ei.useRef)(null),
        Vi = (0, ei.useRef)((() => {}));
      Vi.current = () => {
        null === vi || void 0 === vi || vi(!1), null === Oi || void 0 === Oi || Oi()
      }, (0, ei.useLayoutEffect)((() => {
        const ii = ni.current,
          ui = qi.current;
        let Ui = !1;
        const ei = () => {
            ii.state.active && ii.handleEnd()
          },
          Ri = ii => {
            Ui = Array.from(ii.touches).some((ii => ii.target instanceof Node && ui.contains(ii.target))), "touchcancel" !== ii.type || Ui || ei()
          },
          Wi = () => {
            Ui || document.hasFocus() || ei()
          },
          mi = ii => {
            Ui || ii.buttons !== 1 << [0, 2, 1][ii.button] || ei()
          };
        return ui.addEventListener("touchstart", Ri, !0), ui.addEventListener("touchend", Ri, !0), ui.addEventListener("touchcancel", Ri, !0), window.addEventListener("blur", Wi), document.addEventListener("mousedown", mi, !0), () => {
          ui.removeEventListener("touchstart", Ri, !0), ui.removeEventListener("touchend", Ri, !0), ui.removeEventListener("touchcancel", Ri, !0), window.removeEventListener("blur", Wi), document.removeEventListener("mousedown", mi, !0), document.removeEventListener("mousemove", ii.handleDrag), document.removeEventListener("mouseup", ii.handleEnd), ii.state.active && Vi.current()
        }
      }), []);
      const Hi = (0, ei.useRef)(!1);
      return (0, Zi.e)(gi, {
        adjust: ii => {
          if (Ti) return;
          const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
            Ri = ki(ui + ii * ei * (Ii ? -1 : 1));
          Ri !== ui && (null === Yi || void 0 === Yi || Yi(), li(Ri), null === Oi || void 0 === Oi || Oi())
        },
        setFraction: ii => {
          if (Ti) return;
          const ei = ki(Ui + (Ii ? 1 - ii : ii) * (Wi - Ui));
          ei !== ui && (Hi.current || (Hi.current = !0, null === Yi || void 0 === Yi || Yi()), li(ei))
        },
        endDrag: () => {
          Hi.current && (Hi.current = !1, null === Oi || void 0 === Oi || Oi())
        }
      }), (0, Qi.jsx)("div", {
        ref: qi,
        style: {
          display: "contents"
        },
        ...Xi.c,
        children: (0, Qi.jsx)(Ri.e, {
          ref: ni,
          value: ui,
          min: Ui,
          max: Wi,
          step: mi,
          onChange: (ii, ui) => {
            if ("keydown" !== ui.type) {
              if ("mousemove" === ui.type && 0 === ui.buttons) return void ni.current.handleEnd();
              if (ni.current.state.limit <= 0) return
            }
            li(ki(ii))
          },
          orientation: Gi,
          reverse: Ii,
          tooltip: Si,
          labels: Pi,
          handleLabel: Di,
          format: zi,
          onChangeStart: () => {
            null === Yi || void 0 === Yi || Yi(), null === vi || void 0 === vi || vi(!0)
          },
          onChangeComplete: () => {
            Vi.current()
          }
        })
      })
    }
    async function ti() {
      const ii = Pi.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
      });
      !0 === await ii.getResult() && (0, Di.reloadBloxd)()
    }

    function Ti(ii) {
      let {
        label: ui,
        options: Ui,
        value: ei,
        onChange: Ri,
        circleInfoText: Wi,
        note: Gi
      } = ii;
      return (0, Qi.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Qi.jsxs)("div", {
          className: "SliderText",
          children: [ui, Wi && (0, Qi.jsx)(mi.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Wi
          })]
        }), (0, Qi.jsx)(li.e, {
          ariaLabel: ui,
          options: Ui,
          value: ei,
          onChange: Ri
        }), Gi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: Gi
        })]
      })
    }
  },
  13137: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi,
      f: () => Qi,
      j: () => vi,
      m: () => Yi,
      p: () => di,
      r: () => Pi
    });
    var ei = Ui(2280),
      Ri = Ui(7205);
    const Wi = ii => ii >= 56320 && ii <= 57343,
      mi = ii => ii >= 55296 && ii <= 56319,
      li = (ii, ui) => ui >= 2 && Wi(ii.charCodeAt(ui - 1)) && mi(ii.charCodeAt(ui - 2)) ? ui - 2 : Math.max(0, ui - 1),
      Gi = (ii, ui) => {
        let Ui;
        var ei, Ri;
        return Ui = ii.start !== ii.end ? ui < 0 ? ii.start : ii.end : ui < 0 ? li(ii.value, ii.start) : (ei = ii.value, (Ri = ii.start) + 1 < ei.length && mi(ei.charCodeAt(Ri)) && Wi(ei.charCodeAt(Ri + 1)) ? Ri + 2 : Math.min(ei.length, Ri + 1)), {
          value: ii.value,
          start: Ui,
          end: Ui
        }
      },
      Ii = ["text", "search", "url", "email", "tel", "password", "number"],
      vi = ii => !(!(0, Ri.f)(ii) || ii.isContentEditable || ii.hasAttribute("data-pad-no-osk")) && (ii instanceof HTMLTextAreaElement || ii instanceof HTMLInputElement && Ii.includes(ii.type)),
      Si = ii => null !== ii.selectionStart,
      Pi = ii => {
        var ui, Ui;
        const {
          value: ei
        } = ii;
        return {
          value: ei,
          start: null !== (ui = ii.selectionStart) && void 0 !== ui ? ui : ei.length,
          end: null !== (Ui = ii.selectionEnd) && void 0 !== Ui ? Ui : ei.length
        }
      },
      Di = (ii, ui, Ui) => {
        if (ii.readOnly) return;
        const Ri = ii instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Ri, "value").set.call(ii, ui.value), Si(ii) && ii.setSelectionRange(ui.start, ui.end), (0, ei.e)(ii, new InputEvent("input", {
          bubbles: !0,
          inputType: Ui
        }))
      };
    let Zi = !1;
    const Xi = (ii, ui) => !!document.execCommand(ii, !1, ui) || (Zi || (Zi = !0, console.warn(`execCommand("${ii}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Qi = (ii, ui) => {
        Xi("insertText", ui) || Di(ii, function(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const ei = ii.value.slice(0, ii.start),
            Ri = ii.value.slice(ii.end);
          let Wi = Ui < 0 ? ui.length : Math.max(0, Ui - ei.length - Ri.length);
          Wi > 0 && Wi < ui.length && mi(ui.charCodeAt(Wi - 1)) && Wi--;
          const li = ui.slice(0, Wi),
            Gi = ei.length + li.length;
          return {
            value: ei + li + Ri,
            start: Gi,
            end: Gi
          }
        }(Pi(ii), ui, ii.maxLength), "insertText")
      },
      zi = ii => {
        Xi("delete") || Di(ii, (ii => {
          const ui = ii.start === ii.end ? li(ii.value, ii.start) : ii.start;
          return {
            value: ii.value.slice(0, ui) + ii.value.slice(ii.end),
            start: ui,
            end: ui
          }
        })(Pi(ii)), "deleteContentBackward")
      },
      Yi = (ii, ui) => {
        if (!Si(ii)) return;
        const Ui = Gi(Pi(ii), ui);
        ii.setSelectionRange(Ui.start, Ui.end)
      },
      di = ii => {
        Si(ii) && 0 === ii.selectionStart && 0 === ii.selectionEnd && ii.setSelectionRange(ii.value.length, ii.value.length)
      }
  },
  13367: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      g: () => Wi,
      j: () => mi,
      m: () => Ri,
      p: () => li
    });
    var ei = Ui(2636);
    const Ri = "controllerPadShopOpen",
      Wi = ii => ei.r.includes(ii),
      mi = ii => Object.values(ii).some((ii => !1 !== ii.canBuy && !ii.isRewardedAd)),
      li = (ii, ui, Ui) => {
        var ei, Ri, mi, li;
        const Gi = ii.filter((ii => !Wi(ii))),
          Ii = null !== ui && ii.includes(ui) ? ui : null;
        return null !== Ii && !Wi(Ii) && Ui(Ii) ? Ii : null !== (ei = null !== (Ri = null !== (mi = null !== (li = Gi.find(Ui)) && void 0 !== li ? li : Gi[0]) && void 0 !== mi ? mi : Ii) && void 0 !== Ri ? Ri : ii[0]) && void 0 !== ei ? ei : null
      },
      Gi = ii => ii.userInput || ii.isRewardedAd || "boolean" === typeof ii.isSelected ? null : JSON.stringify([ii.image, ii.cost, ii.currency, ii.amount, ii.customTitle, ii.buyButtonText, ii.description, ii.canBuy])
  },
  13388: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      f: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1928),
      Wi = Ui(2612),
      mi = Ui(1881),
      li = Ui(1899),
      Gi = Ui(1366);
    const Ii = () => {
        const ii = (0, mi.m)();
        if ((0, ei.useEffect)((() => {
            (0, mi.f)()
          }), []), !ii) return null;
        const {
          ControllerCategory: ui
        } = ii;
        return (0, Gi.jsx)(li.d, {
          children: (0, Gi.jsx)(ui, {})
        })
      },
      vi = () => {
        var ii;
        const ui = (0, mi.m)(),
          [, Ui] = (0, ei.useReducer)((ii => ii + 1), 0);
        return (0, Ri.h)(Wi.c, Ui), null !== (ii = null === ui || void 0 === ui ? void 0 : ui.hasActivePad()) && void 0 !== ii && ii
      }
  },
  13124: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Ii,
      E: () => ri,
      I: () => ti,
      J: () => Ti,
      K: () => Qi,
      L: () => Gi,
      P: () => vi,
      e: () => zi,
      g: () => gi,
      j: () => Oi,
      k: () => si,
      m: () => Zi,
      p: () => Xi,
      q: () => Pi,
      u: () => Di,
      y: () => qi
    });
    var ei = Ui(31),
      Ri = Ui(2280),
      Wi = Ui(13130),
      mi = Ui(13137),
      li = Ui(3182);
    const Gi = ii => (0, mi.j)(ii),
      Ii = ii => {
        const ui = ii.getBoundingClientRect();
        return {
          x: ui.left + ui.width / 2,
          y: ui.top + ui.height / 2
        }
      },
      vi = (ii, ui, Ui) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ii.x,
        clientY: ii.y,
        screenX: ii.x,
        screenY: ii.y,
        button: ui,
        buttons: Ui,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Si = (ii, ui) => {
        (0, Ri.e)(ii, ui)
      },
      Pi = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const ei = 0 === Ui ? 1 : 2;
        Si(ii, new PointerEvent("pointerdown", vi(ui, Ui, ei))), Si(ii, new MouseEvent("mousedown", vi(ui, Ui, ei)))
      },
      Di = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Si(ii, new PointerEvent("pointerup", vi(ui, Ui, 0))), Si(ii, new MouseEvent("mouseup", vi(ui, Ui, 0)))
      },
      Zi = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Pi(ii, ui, Ui), Di(ii, ui, Ui), Si(ii, 0 === Ui ? new MouseEvent("click", vi(ui, 0, 0)) : new MouseEvent("contextmenu", vi(ui, 2, 0)))
      },
      Xi = function(ii, ui, Ui) {
        let {
          leaveBelow: ei = null,
          enterBelow: Ri = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ii !== ui) {
          if (null !== ii && void 0 !== ii && ii.isConnected) {
            const Ri = {
              ...vi(Ui, 0, 0),
              relatedTarget: ui
            };
            Si(ii, new PointerEvent("pointerout", Ri)), Si(ii, new MouseEvent("mouseout", Ri));
            const Wi = ii => !!ui && ii.contains(ui) || !!ei && ii.contains(ei);
            for (let ui = ii; ui && !Wi(ui); ui = ui.parentElement) Si(ui, new PointerEvent("pointerleave", {
              ...Ri,
              bubbles: !1
            })), Si(ui, new MouseEvent("mouseleave", {
              ...Ri,
              bubbles: !1
            }))
          }
          if (ui) {
            const ei = {
              ...vi(Ui, 0, 0),
              relatedTarget: ii
            };
            Si(ui, new PointerEvent("pointerover", ei)), Si(ui, new MouseEvent("mouseover", ei));
            const Wi = [],
              mi = ui => !(null === ii || void 0 === ii || !ii.isConnected) && ui.contains(ii) || !!Ri && ui.contains(Ri);
            for (let ii = ui; ii && !mi(ii); ii = ii.parentElement) Wi.push(ii);
            for (const ii of Wi.reverse()) Si(ii, new PointerEvent("pointerenter", {
              ...ei,
              bubbles: !1
            })), Si(ii, new MouseEvent("mouseenter", {
              ...ei,
              bubbles: !1
            }));
            Si(ui, new PointerEvent("pointermove", vi(Ui, 0, 0))), Si(ui, new MouseEvent("mousemove", vi(Ui, 0, 0)))
          }
        } else ui && (Si(ui, new PointerEvent("pointermove", vi(Ui, 0, 0))), Si(ui, new MouseEvent("mousemove", vi(Ui, 0, 0))))
      },
      Qi = ii => {
        ei.h.dS(Wi.e, ii)
      },
      zi = ii => {
        if (Gi(ii)) return void Qi(ii);
        const ui = ii.hasAttribute("data-pad-focusable") ? ii.querySelector("a[href]") : null,
          Ui = null !== ui && void 0 !== ui ? ui : ii;
        Zi(Ui, Ii(Ui))
      },
      Yi = ".Dropdown-root.is-open",
      di = ii => {
        const ui = ii.querySelector(".Dropdown-control");
        return zi(ui), ui
      },
      si = ii => {
        var ui;
        const Ui = null !== (ui = ii.closest(Yi)) && void 0 !== ui ? ui : ii.querySelector(Yi);
        return Ui ? di(Ui) : null
      },
      Oi = ii => {
        for (const ui of document.querySelectorAll(Yi)) ui.contains(ii) || di(ui)
      },
      ti = ii => null !== ii.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Ti = ii => {
        const ui = ii ? document.elementFromPoint(ii.x, ii.y) : null;
        return !(null === ui || void 0 === ui || !ui.closest("[data-pad-repeat]"))
      },
      qi = ii => {
        var ui;
        return null !== (ui = [...ii.querySelectorAll("[data-pad-back]")].find(li.m)) && void 0 !== ui ? ui : null
      },
      gi = ii => {
        const ui = qi(ii);
        return !!ui && (zi(ui), !0)
      },
      ri = ii => {
        var ui, Ui, ei, Ri;
        return null !== (ui = null !== (Ui = null !== (ei = ii.getAttribute("data-pad-key")) && void 0 !== ei ? ei : ii.getAttribute("href")) && void 0 !== Ui ? Ui : null === (Ri = ii.querySelector("a[href]")) || void 0 === Ri ? void 0 : Ri.getAttribute("href")) && void 0 !== ui ? ui : null
      }
  },
  10685: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi
    });
    var ei = Ui(80);
    const Ri = new WeakMap,
      Wi = ii => {
        var ui;
        const Ui = ii.closest("[data-pad-slider]");
        return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
      },
      mi = (ii, ui) => {
        const Ui = (0, ei.useRef)(ui);
        Ui.current = ui, (0, ei.useEffect)((() => {
          if (ii.current) return ((ii, ui) => (Ri.set(ii, ui), () => {
            Ri.get(ii) === ui && Ri.delete(ii)
          }))(ii.current, {
            adjust: ii => {
              Ui.current.adjust(ii)
            },
            setFraction: ii => {
              Ui.current.setFraction(ii)
            },
            endDrag: () => {
              Ui.current.endDrag()
            }
          })
        }), [ii])
      }
  },
  13400: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => mi,
      j: () => li,
      m: () => Gi
    });
    var ei = Ui(31);
    const Ri = "touchSprintChanged";
    let Wi = !0;

    function mi() {
      return Wi
    }

    function li(ii) {
      ii !== Wi && (Wi = ii, ei.h.dS(Ri, ii))
    }

    function Gi(ii, ui) {
      return null !== ii && null !== ui && ii > ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
export const id = 213;
export const ids = [213];
export const modules = {
  13685: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(16),
      Xm = Qm(1469),
      Om = Qm(11133),
      nm = Qm(1375);

    function gm(mm) {
      let {
        note: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), {
        clientEscMenuOptions: gm
      } = (0, am.s)(["clientEscMenuOptions"]);
      return (0, nm.jsx)(Om.e, {
        label: Qm("touchSettings:actionButtons"),
        checked: gm.touchActionButtons,
        onClick: mm => {
          am.e.setClientEscMenuOptions({
            touchActionButtons: mm
          })
        },
        circleInfoText: Qm("touchSettings:actionButtonsInfo"),
        note: xm
      })
    }
  },
  13670: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => ca,
      e: () => va
    });
    var am = Qm(1469),
      Xm = Qm(54),
      Om = Qm(2662),
      nm = Qm(2670),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(1523),
      Km = Qm(1934),
      ym = Qm(16),
      em = Qm(89),
      Fm = Qm(765),
      bm = Qm(11133),
      Vm = Qm(5067),
      Dm = Qm(2674),
      um = Qm(2683),
      Pm = Qm(13678),
      tm = Qm(13685),
      Jm = Qm(454),
      Am = Qm(1375);
    const Zm = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function km() {
      const {
        t: mm
      } = (0, am.A)(), {
        joystickMode: xm,
        touchSpeedCurve: Qm,
        autorun: Xm,
        jumpLock: Om,
        touchEdgeGuard: nm
      } = (0, ym.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(bm.g, {
          label: mm("settingsMenu:joystick"),
          options: Jm.Yb.map((xm => ({
            value: xm,
            label: mm(Zm[xm])
          }))),
          value: xm,
          onChange: mm => {
            ym.e.setClientEscMenuOptions({
              joystickMode: mm
            })
          },
          circleInfoText: mm("settingsMenu:joystickInfo")
        }), (0, Am.jsx)(bm.e, {
          label: mm("settingsMenu:preciseWalking"),
          checked: Qm,
          onClick: mm => {
            ym.e.setClientEscMenuOptions({
              touchSpeedCurve: mm
            })
          },
          circleInfoText: mm("settingsMenu:preciseWalkingInfo")
        }), (0, Am.jsx)(bm.e, {
          label: mm("settingsMenu:autoRun"),
          checked: Xm,
          onClick: mm => {
            ym.e.setClientEscMenuOptions({
              autorun: mm
            })
          },
          circleInfoText: mm("settingsMenu:autoRunInfo")
        }), (0, Am.jsx)(bm.e, {
          label: mm("settingsMenu:jumpLock"),
          checked: Om,
          onClick: mm => {
            ym.e.setClientEscMenuOptions({
              jumpLock: mm
            })
          },
          circleInfoText: mm("settingsMenu:jumpLockInfo")
        }), (0, Am.jsx)(bm.e, {
          label: mm("touchSettings:stopAtEdges"),
          checked: nm,
          onClick: mm => {
            ym.e.setClientEscMenuOptions({
              touchEdgeGuard: mm
            })
          },
          circleInfoText: mm("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var om = Qm(1969),
      Sm = Qm(13691),
      Tm = Qm(5145),
      rm = Qm(5220);

    function dm() {
      const {
        t: mm
      } = (0, am.A)(), {
        gameState: xm
      } = (0, ym.s)(["gameState"]), Qm = (0, Sm.k)((0, Vm.j)("runningSpeed"), (0, Vm.j)("walkingSpeed")), Xm = !(0, Tm.E)((0, rm.c)().hudElements, "sprint");
      return "inGame" !== xm || Qm ? (0, Am.jsx)(bm.e, {
        label: mm("touchSettings:sprintKey"),
        checked: Xm,
        onClick: mm => {
          (0, Tm.kb)("sprint", !mm), (0, om.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: mm ? "show" : "hide"
          })
        },
        circleInfoText: mm("touchSettings:sprintKeyInfo")
      }) : null
    }
    var sm = Qm(13700);

    function Gm() {
      const {
        t: mm
      } = (0, am.A)(), {
        clientEscMenuOptions: xm
      } = (0, ym.s)(["clientEscMenuOptions"]);
      return (0, sm.b)() ? (0, Am.jsx)(bm.e, {
        label: mm("settingsMenu:vibration"),
        checked: xm.vibration,
        onClick: mm => {
          ym.e.setClientEscMenuOptions({
            vibration: mm
          })
        },
        circleInfoText: mm("settingsMenu:vibrationInfo")
      }) : null
    }
    var fm = Qm(63),
      hm = Qm(13702),
      Um = Qm(1835),
      Nm = Qm(1807),
      wm = Qm(1872),
      Im = Qm(8377);

    function Em(mm) {
      let {
        className: xm,
        keepPlace: Qm
      } = mm;
      return Qm ? (0, Am.jsx)("div", {
        className: Ym()(xm, "Placeholder")
      }) : null
    }

    function Bm(mm) {
      let {
        id: xm,
        elements: Qm,
        actionButtons: Xm,
        keyNames: Om,
        className: nm,
        keepPlace: gm,
        onHidden: Ym
      } = mm;
      const {
        t: cm
      } = (0, am.A)();
      if (!Im.e[xm].hide) return (0, Am.jsx)(Em, {
        className: nm,
        keepPlace: gm
      });
      const ym = (0, Tm.E)(Qm, xm);
      return (0, Am.jsx)(Km._, {
        className: nm,
        ariaLabel: cm(ym ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Im.t)(xm, Xm, cm, Om)
        }),
        pressed: !ym,
        onClick: () => {
          Ym(xm, !ym)
        },
        children: (0, Am.jsx)(Um.d, {
          name: ym ? "eye-slash" : "eye"
        })
      })
    }

    function pm(mm) {
      var xm, Qm;
      let {
        id: Xm,
        elements: Om,
        actionButtons: nm,
        keyNames: gm,
        className: Ym,
        keepPlace: cm,
        onlyWhenMoved: ym,
        locked: em,
        sizeOnly: Fm = !1,
        onReset: bm
      } = mm;
      const {
        t: Vm
      } = (0, am.A)(), Dm = Fm ? 1 === (null !== (xm = null === (Qm = Om[Xm]) || void 0 === Qm ? void 0 : Qm[2]) && void 0 !== xm ? xm : 1) : (0, Tm.Y)(Om[Xm]);
      return ym && Dm ? (0, Am.jsx)(Em, {
        className: Ym,
        keepPlace: cm
      }) : (0, Am.jsx)(Km._, {
        className: Ym,
        disabled: Dm || em,
        ariaLabel: Vm("hudLayout:resetElement", {
          name: (0, Im.t)(Xm, nm, Vm, gm)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Xm
        },
        onClick: mm => {
          ym && im(mm.currentTarget), bm(Xm)
        },
        children: (0, Am.jsx)(Um.d, {
          name: "rotate-left"
        })
      })
    }

    function lm(mm) {
      let {
        id: xm,
        actionButtons: Qm,
        keyNames: Xm,
        className: Om,
        keepPlace: nm,
        locked: gm,
        lockable: Ym,
        onLocked: cm
      } = mm;
      const {
        t: ym
      } = (0, am.A)();
      return Ym || gm ? (0, Am.jsx)(Km._, {
        className: Om,
        ariaLabel: ym(gm ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Im.t)(xm, Qm, ym, Xm)
        }),
        pressed: gm,
        active: gm,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${gm?"unlock":"lock"}:${xm}`
        },
        onClick: () => {
          cm(xm, !gm)
        },
        children: (0, Am.jsx)(Um.d, {
          name: gm ? "lock" : "lock-open"
        })
      }) : (0, Am.jsx)(Em, {
        className: Om,
        keepPlace: nm
      })
    }

    function Mm(mm) {
      let {
        className: xm,
        open: Qm,
        name: Xm,
        onToggle: Om
      } = mm;
      const {
        t: nm
      } = (0, am.A)();
      return (0, Am.jsx)(Km._, {
        className: xm,
        ariaLabel: nm(Qm ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Xm
        }),
        pressed: Qm,
        analyticsClick: {
          id: "hud_layout.children",
          value: Qm ? "close" : "open"
        },
        onClick: () => {
          Om(!Qm)
        },
        children: (0, Am.jsx)(Um.d, {
          name: Qm ? "angle-up" : "angle-down"
        })
      })
    }

    function im(mm) {
      const xm = mm.closest("[data-hud-row]"),
        Qm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".HudElementRowName");
      xm && Qm && function(mm, xm) {
        var Qm;
        mm.contains(document.activeElement) && xm.focus({
          preventScroll: !0
        }), null === (Qm = (0, wm.d)()) || void 0 === Qm || Qm.handOverPadFocus(mm, xm)
      }(xm, Qm)
    }

    function Wm() {
      const {
        t: mm
      } = (0, am.A)();
      return (0, Am.jsx)(Km._, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: mm => {
          im(mm.currentTarget), ym.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: mm("hudLayout:fixJoystick")
      })
    }
    var jm = Qm(1541),
      qm = Qm(5871),
      zm = Qm(6397),
      Lm = Qm(8356),
      Cm = Qm(8372);
    const Rm = 1.65,
      Hm = .68,
      mx = 1,
      xx = 14,
      Qx = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      ax = 5,
      Xx = ["Above", "Below", "Left", "Right"],
      Ox = (mm, xm) => mm.left <= xm.left && mm.top <= xm.top && mm.right >= xm.right && mm.bottom >= xm.bottom;
    var nx = Qm(5212),
      gx = Qm(5222),
      Yx = Qm(6803),
      vx = Qm(135),
      cx = Qm(1949),
      Kx = Qm(8368),
      yx = Qm(5138);
    const ex = mm => ({
      [Im.d]: mm
    });

    function Fx(mm) {
      let {
        id: xm,
        slot: Qm,
        icon: am,
        label: Om,
        hidden: nm,
        className: gm,
        face: cm
      } = mm;
      const Km = (0, Xm.useRef)(null);
      return (0, Xm.useLayoutEffect)((() => {
        cm && Km.current && (0, Kx.j)(Km.current, cm)
      }), [cm]), (0, Am.jsxs)("div", {
        className: Ym()("TouchKeyHit", `TouchSlot${Qm}`, gm, {
          HudPreviewGhost: nm.has(xm)
        }),
        ...ex(xm),
        children: [cm && (0, Am.jsx)("div", {
          ref: Km,
          className: Ym()("TouchKey", {
            Labelled: cm.classList.contains("Labelled")
          })
        }), !cm && (0, Am.jsxs)("div", {
          className: Ym()("TouchKey", {
            Labelled: void 0 !== Om
          }),
          children: [am && (0, Am.jsx)(Um.d, {
            name: am
          }), void 0 !== Om && (0, Am.jsx)("span", {
            className: "TouchKeyLabel",
            children: Om
          })]
        })]
      })
    }

    function bx(mm) {
      let {
        item: xm,
        selected: Qm
      } = mm;
      const am = (0, Xm.useRef)(null);
      return (0, Xm.useLayoutEffect)((() => {
        am.current && (0, Kx.j)(am.current, xm)
      }), [xm]), (0, Am.jsx)("div", {
        ref: am,
        className: Ym()("InvenItem", {
          Selected: Qm
        })
      })
    }
    const Vx = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function Dx(mm) {
      let {
        id: xm,
        hidden: Qm,
        parked: am,
        unslotted: Xm
      } = mm;
      return (0, Am.jsx)("div", {
        className: Ym()("TopRightIcon", gx.t[xm], {
          HudPreviewGhost: Qm.has(xm),
          [nx.e]: void 0 !== am,
          [nx.f]: Xm
        }),
        style: void 0 === am ? void 0 : {
          "--parked": am
        },
        children: (0, Am.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...ex(xm),
          children: (0, Am.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Am.jsx)(Um.d, {
              name: Vx[xm]
            })
          })
        })
      })
    }

    function ux(mm) {
      let {
        portraitPhone: xm,
        hidden: Qm,
        moved: am
      } = mm;
      const Xm = [...Tm.R].reverse(),
        Om = Xm.filter((mm => Qm.has(mm) && !am.has(mm))),
        nm = (0, yx.c)();
      return (0, Am.jsx)("div", {
        className: Ym()("TopRightIcons TouchInGame", {
          Column: xm
        }),
        children: Xm.map((mm => {
          const xm = Om.indexOf(mm);
          return [(0, Am.jsx)(Dx, {
            id: mm,
            hidden: Qm,
            parked: xm < 0 ? void 0 : xm,
            unslotted: Qm.has(mm) && am.has(mm)
          }, mm), "settings" === mm && nm && (0, Am.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Am.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Am.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Am.jsx)(Um.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function Px(mm) {
      let {
        social: xm,
        hidden: Qm,
        moved: am
      } = mm;
      const Xm = Tm.db.filter((mm => xm || "social" !== mm)),
        Om = Xm.filter((mm => Qm.has(mm) && !am.has(mm)));
      return (0, Am.jsx)("div", {
        className: "LeftMenuButtons",
        ...ex("menuRow"),
        children: Xm.map((mm => {
          const xm = Om.indexOf(mm);
          return (0, Am.jsxs)("div", {
            className: Ym()("SecondaryButton LeftMenuButton", gx.t[mm], {
              HudPreviewGhost: Qm.has(mm),
              [nx.e]: xm >= 0
            }),
            style: xm < 0 ? void 0 : {
              "--parked": xm
            },
            ...ex(mm),
            children: ["settings" === mm && (0, Am.jsx)(cx.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== mm && (0, Am.jsx)(Um.d, {
              name: Vx[mm]
            })]
          }, mm)
        }))
      })
    }

    function tx() {
      return (0, Am.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Am.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Am.jsx)("div", {
            className: "SocialBar",
            children: (0, Am.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Am.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Am.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Am.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Am.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Am.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Am.jsx)(Um.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Am.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Am.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Am.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Am.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Am.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Am.jsx)(Um.d, {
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
    const Jx = [{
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

    function Ax(mm) {
      let {
        ghost: xm
      } = mm;
      const {
        t: Qm
      } = (0, am.A)();
      return (0, Am.jsx)("div", {
        className: Ym()("EffectInfosWrapper", {
          HudPreviewGhost: xm
        }),
        ...ex("effects"),
        children: Jx.map((mm => {
          let {
            icon: xm,
            labelKey: am,
            level: Xm,
            leftMs: Om
          } = mm;
          return (0, Am.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Am.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Am.jsx)(Um.d, {
                name: xm
              })
            }), (0, Am.jsxs)("div", {
              className: Ym()("EffectInfoRightSide", {
                Untimed: null === Om
              }),
              children: [(0, Am.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Am.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Qm(am)
                }), Xm > 1 && (0, Am.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, vx.w)(Xm)
                })]
              }), null !== Om && (0, Am.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, vx.O)(Om)
              })]
            })]
          }, am)
        }))
      })
    }
    var Zx = Qm(7562),
      kx = Qm(7309);
    const ox = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Sx = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Tx = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      rx = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function dx(mm) {
      let {
        presence: xm,
        portraitPhone: Qm,
        hidden: Xm,
        actionButtons: Om,
        joystickFixed: nm,
        keysAbove: gm,
        auraBar: Km,
        moved: ym,
        newHud: Fm = !1
      } = mm;
      const {
        t: bm
      } = (0, am.A)(), {
        faces: Vm,
        items: Dm
      } = xm, um = mm => ({
        HudPreviewGhost: (0, Im.A)(mm, Fm).some((mm => Xm.has(mm)))
      }), Pm = (0, Am.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Am.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Am.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Am.jsx)("div", {
          className: "InGameHeaderGameName",
          children: bm("hudLayout:previewGameName")
        })]
      });
      return (0, Am.jsxs)("div", {
        className: Ym()("InGameUi HudPreviewInGameUi", {
          [Zx.b]: Fm
        }),
        children: [Fm && (0, Am.jsxs)("div", {
          className: kx.n,
          children: [Pm, (0, Am.jsx)(Px, {
            social: em.featureFlags.useSocialFeatures,
            hidden: Xm,
            moved: ym
          })]
        }), !Fm && (0, Am.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: Pm
        }), (0, Am.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Am.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Am.jsxs)("div", {
              className: Ym()("Chat", {
                MinTouchText: Fm
              }),
              children: [(0, Am.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [bm("hudLayout:previewChatLine"), bm("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), bm("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((mm => (0, Am.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Am.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Am.jsx)("div", {
                      className: "IndividualText",
                      children: mm
                    })
                  })
                }, mm)))
              }), !Fm && (0, Am.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Am.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Ym()("ChatIconWrapper SmallTextLight", um("chat")),
                  ...ex("chat"),
                  children: (0, Am.jsx)(Um.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Am.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Am.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Ym()("QuickChatIconWrapper SmallTextLight", um("quickChat")),
                    ...ex("quickChat"),
                    children: (0, Am.jsx)(Um.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !Fm && (0, Am.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Am.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Am.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Am.jsx)("div", {
                className: "TopRightIconsContainer",
                ...ex("menu"),
                children: (0, Am.jsx)(ux, {
                  portraitPhone: Qm,
                  hidden: Xm,
                  moved: ym
                })
              })
            }), em.featureFlags.useSocialFeatures && (0, Am.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Am.jsx)(tx, {})
            })]
          })
        }), (0, Am.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Am.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Am.jsxs)("div", {
            className: "TouchInteractKey",
            ...ex("interact"),
            children: [(0, Am.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Am.jsx)(Um.d, {
                name: "hand-back-point-up"
              })
            }), (0, Am.jsx)("div", {
              children: bm("hudLayout:previewInteract")
            })]
          })
        }), (0, Am.jsx)("div", {
          className: "BottomCentre",
          children: (0, Am.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Am.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Am.jsx)(Ax, {
                ghost: Xm.has("effects")
              })
            }), (0, Am.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Am.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...ex("hotbar"),
                children: (0, Am.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Am.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Am.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Am.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Am.jsx)(Um.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Km && (0, Am.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Am.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Am.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Yx.e)("glint"),
                    alt: ""
                  }), (0, Am.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Am.jsx)(cm.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Am.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Am.jsx)("div", {
                className: "HotBarRow",
                children: (0, Am.jsx)("div", {
                  className: Ym()("HotBarContainer Touch", {
                    KeysAbove: gm
                  }),
                  children: (0, Am.jsxs)("div", {
                    className: "HotBar",
                    ...ex("hotbar"),
                    children: [(0, Am.jsxs)("div", {
                      className: Ym()("TouchInventoryKeys", {
                        NoAuraBar: !Km
                      }),
                      children: [(0, Am.jsx)("div", {
                        className: Ym()("TouchInventoryKey ShopKey", um("shop"), {
                          Hidden: !xm.shop
                        }),
                        ...ex("shop"),
                        children: (0, Am.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Am.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Am.jsx)(Um.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Am.jsx)("div", {
                        className: Ym()("TouchInventoryKey BagKey", um("bag"), {
                          Hidden: !xm.bag
                        }),
                        ...ex("bag"),
                        children: (0, Am.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Am.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Am.jsx)(Um.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Am.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Dm && Dm.map(((mm, xm) => (0, Am.jsx)(bx, {
                        item: mm,
                        selected: mm.classList.contains("Selected")
                      }, xm))), null === Dm && Tx.map((mm => {
                        const xm = rx[mm];
                        return (0, Am.jsx)("div", {
                          className: Ym()("InvenItem", {
                            Selected: 0 === mm
                          }),
                          children: xm && (0, Am.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Am.jsx)(Um.d, {
                              name: xm
                            })
                          })
                        }, mm)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Am.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Am.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Vm && Kx.f.map((mm => {
                  const xm = Vm[mm];
                  return !xm && "U" === mm && Om && Vm.A ? (0, Am.jsx)(Fx, {
                    id: "use",
                    slot: mm,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Xm
                  }, mm) : xm && (0, Am.jsx)(Fx, {
                    id: Kx.d[mm],
                    slot: mm,
                    face: xm,
                    className: ox[mm],
                    hidden: Xm
                  }, mm)
                })), (0, Kx.o)(xm, Om).map((mm => (0, Am.jsx)(Fx, {
                  id: Kx.d[mm],
                  slot: mm,
                  icon: Sx[mm].icon,
                  label: bm(Sx[mm].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Xm
                }, mm))), null === Vm && (0, Am.jsxs)(Am.Fragment, {
                  children: [(0, Am.jsx)(Fx, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Xm
                  }), (0, Am.jsx)(Fx, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Xm
                  }), Om && (0, Am.jsxs)(Am.Fragment, {
                    children: [(0, Am.jsx)(Fx, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Xm
                    }), (0, Am.jsx)(Fx, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Xm
                    })]
                  }), (0, Kx.i)(Om).map((mm => (0, Am.jsx)(Fx, {
                    id: Kx.d[mm],
                    slot: mm,
                    icon: Sx[mm].icon,
                    label: bm(Sx[mm].labelKey),
                    hidden: Xm
                  }, mm))), (0, Am.jsx)(Fx, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Xm
                  }), (0, Am.jsx)(Fx, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Xm
                  }), (0, Am.jsx)(Fx, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Xm
                  })]
                })]
              })
            })]
          })
        }), (0, Am.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Am.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Am.jsxs)("div", {
              className: Ym()("Joystick Resting HudPreviewJoystick", {
                Floating: !nm
              }),
              ...ex("joystick"),
              children: [(0, Am.jsx)("div", {
                className: "JoystickBase"
              }), (0, Am.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), xm.sprint && (0, Am.jsx)("div", {
            className: Ym()("TouchSprintHit", um("sprint"), {
              AtHome: !nm
            }),
            ...ex("sprint"),
            children: (0, Am.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Am.jsx)(Um.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var sx = Qm(1391),
      Gx = Qm(7553),
      fx = Qm(7569);
    const hx = "HudPreviewDoc",
      Ux = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Nx = new Set([hx, ...Object.values(Ux), ...Object.values(fx.e)]),
      wx = new Set(Tm.J.map(gx.H)),
      Ix = new Set(gx.k),
      Ex = 'style, link[rel="stylesheet"]';

    function Bx(mm, xm, Qm, am) {
      const Xm = new Map,
        Om = new Set,
        nm = new URL(mm.baseURI).origin,
        gm = xm => {
          var Qm;
          if ("LINK" !== xm.nodeName) return !0;
          const am = null === (Qm = xm.getAttribute("href")) || void 0 === Qm ? void 0 : Qm.trim();
          if (!am) return !1;
          try {
            return new URL(am, mm.baseURI).origin === nm
          } catch {
            return !1
          }
        };
      let Ym = null;
      const cm = () => {
          Ym !== (0 === Om.size) && (Ym = 0 === Om.size, null === am || void 0 === am || am(Ym))
        },
        Km = mm => {
          const xm = mm.cloneNode(!0);
          if ("LINK" === xm.tagName) {
            Om.add(xm);
            const mm = () => {
              Om.delete(xm), cm()
            };
            xm.addEventListener("load", mm), xm.addEventListener("error", mm), Qm && xm.addEventListener("load", Qm)
          }
          return xm
        },
        ym = () => {
          const am = function(mm) {
              const xm = [...mm.body.children].filter((mm => mm.matches(Ex)));
              return [...mm.head.querySelectorAll(Ex), ...xm]
            }(mm).filter(gm),
            nm = new Set(am);
          for (const [mm, xm] of Xm) nm.has(mm) || (xm.remove(), Xm.delete(mm), Om.delete(xm));
          let Ym = null;
          for (let mm = am.length - 1; mm >= 0; mm--) {
            const Om = am[mm];
            let nm = Xm.get(Om);
            nm ? "STYLE" === Om.tagName && nm.textContent !== Om.textContent && (nm.textContent = Om.textContent, null === Qm || void 0 === Qm || Qm()) : (nm = Km(Om), Xm.set(Om, nm), xm.head.insertBefore(nm, Ym)), Ym = nm
          }
          cm()
        };
      ym();
      const em = new MutationObserver(ym);
      return em.observe(mm.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), em.observe(mm.body, {
        childList: !0
      }), () => {
        em.disconnect()
      }
    }

    function px(mm, xm, Qm) {
      const am = [...mm.documentElement.classList].filter((mm => !Nx.has(mm) && !Ix.has(mm))),
        Xm = [...xm.documentElement.classList].filter((mm => Ix.has(mm))),
        Om = [hx, Ux.hotbar, Ux.hasShop, Ux.hasBag, ...Object.values(fx.e)];
      "above" === Qm ? Om.push(Ux.keysAbove) : "bagOnly" === Qm && Om.push(Ux.bagOnly), xm.documentElement.className = [...am, ...Om, ...Xm].join(" ")
    }
    const lx = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      Mx = Object.values(fx.h);

    function ix(mm, xm, Qm, am, Xm) {
      let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const nm = (0, Tm.M)(Qm, am, "joystick"),
        gm = (0, gx.J)((0, gx.$)(Qm, am, Xm), am),
        Ym = gm.classes.filter((mm => !wx.has(mm))),
        cm = xm.documentElement,
        Km = Qm.hudLayouts[am].hudSafe,
        ym = (0, gx.Q)(Km, window.innerWidth, window.innerHeight, Wx(), Km ? (0, gx.bb)(xm) : 0);
      (0, gx.cb)({
        ...gm,
        classes: Ym
      }, {
        vars: cm,
        safe: cm,
        classes: cm
      }), cm.style.setProperty("--preview-joystick-shift-left", `${ym[3]}px`), cm.style.setProperty("--preview-joystick-shift-bottom", `${ym[2]}px`), cm.style.setProperty("--preview-joystick-scale", String(nm[2])), (0, Gx.e)(cm, xm, Qm, am, Om);
      for (const em of lx) cm.style.setProperty(em, mm.documentElement.style.getPropertyValue(em) || "0px");
      for (const em of Mx) cm.style.setProperty(em, mm.documentElement.style.getPropertyValue(em))
    }

    function Wx() {
      return (0, gx.X)(ym.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function jx(mm) {
      return (0, gx.A)(Wx(), (0, gx.bb)(mm))
    }

    function qx(mm, xm, Qm) {
      const am = mm.documentElement.style,
        Xm = (0, gx.U)(xm),
        Om = am.getPropertyValue(Xm);
      try {
        return Qm((mm => {
          am.setProperty(Xm, String(mm))
        }))
      } finally {
        "" === Om ? am.removeProperty(Xm) : am.setProperty(Xm, Om)
      }
    }

    function zx(mm, xm) {
      const [Qm, am] = qx(mm, "hotbar", (xm => {
        const Qm = Qm => {
          var am, Xm;
          return xm(Qm), null !== (am = null === (Xm = mm.querySelector(".HotBarGameItemsContainer")) || void 0 === Xm ? void 0 : Xm.getBoundingClientRect().width) && void 0 !== am ? am : 0
        };
        return [Qm(1), Qm(Tm.k)]
      }));
      return Qm <= 0 ? Tm.k : Math.min(Tm.k, Math.max(1, Math.floor(am / Qm / xm + 1e-6) * xm))
    }
    const Lx = 3,
      Cx = .5,
      Rx = mm => mm.right - mm.left;
    const Hx = (mm, xm) => Math.abs((0, Lm.b)(mm).x - (0, Lm.b)(xm).x) + Math.abs((0, Lm.b)(mm).y - (0, Lm.b)(xm).y) + Math.abs(Rx(mm) - Rx(xm));

    function mQ(mm, xm, Qm, am, Xm) {
      let {
        canKeep: Om = () => !0,
        passes: nm = Lx,
        before: gm
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Ym = xm.hudLayouts[Qm].hudLocked.filter(Om);
      if (0 === Ym.length) return xm;
      const cm = [...Im.c].filter((am => !Ym.includes(am) && (0, Tm.M)(mm, Qm, am).join() === (0, Tm.M)(xm, Qm, am).join())),
        Km = mm => {
          const xm = (0, Lm.I)(cm.flatMap((xm => mm[xm] ? [mm[xm]] : [])));
          return {
            ...mm,
            cluster: null !== xm && void 0 !== xm ? xm : void 0
          }
        };
      let ym = null;
      const em = mm => {
          ym = mm;
          const xm = Xm(mm);
          return xm && {
            ...xm,
            boxes: Km(xm.boxes)
          }
        },
        Fm = gm ? {
          ...gm,
          boxes: Km(gm.boxes)
        } : em(mm),
        bm = Fm && em(xm);
      if (!Fm || !bm) return xm;
      const Vm = Fm.boxes;
      let Dm = bm.boxes;
      const um = Fm.keysAbove !== bm.keysAbove,
        Pm = um || Boolean(Fm.shopAlone) !== Boolean(bm.shopAlone),
        tm = new Set(Ym.filter((mm => !(0, Im.v)(mm) || !("bag" === mm ? um : Pm))));
      let Jm = xm;
      for (let km = 0; km < nm && tm.size > 0; km++) {
        var Am, Zm;
        const mm = new Map;
        for (const xm of tm) {
          const Xm = Vm[xm],
            Om = Dm[xm],
            nm = Xm && Om ? xQ((0, Tm.M)(Jm, Qm, xm), Xm, Om, am) : null;
          nm ? mm.set(xm, nm) : tm.delete(xm)
        }
        if (0 === mm.size) break;
        let Xm = Jm;
        for (const [xm, am] of mm) Xm = (0, Tm.xb)(Xm, Qm, xm, am);
        const Om = null === (Am = em(Xm)) || void 0 === Am ? void 0 : Am.boxes;
        if (!Om) return xm;
        let nm = Jm;
        for (const [xm, am] of mm) {
          const mm = Om[xm];
          mm && Hx(Vm[xm], mm) < Hx(Vm[xm], Dm[xm]) - Cx ? nm = (0, Tm.xb)(nm, Qm, xm, am) : tm.delete(xm)
        }
        if (nm === Jm) break;
        const gm = [...mm.keys()].every((mm => tm.has(mm)));
        Jm = gm ? Xm : nm;
        const Ym = gm ? Om : null === (Zm = em(Jm)) || void 0 === Zm ? void 0 : Zm.boxes;
        if (!Ym) return xm;
        Dm = Ym
      }
      return ym !== Jm && Xm(Jm), Jm
    }

    function xQ(mm, xm, Qm, am) {
      let [Xm, Om, nm] = mm;
      const gm = {};
      Rx(Qm) > 0 && Math.abs(Rx(xm) - Rx(Qm)) > Cx && (gm.scale = Math.max(Tm.n, Math.min(Tm.k, nm * Rx(xm) / Rx(Qm))));
      const Ym = (0, Lm.b)(xm).x - (0, Lm.b)(Qm).x,
        cm = (0, Lm.b)(xm).y - (0, Lm.b)(Qm).y;
      return (Math.abs(Ym) > Cx || Math.abs(cm) > Cx) && (gm.dx = Xm + Ym / am.width, gm.dy = Om + cm / am.height), void 0 === gm.scale && void 0 === gm.dx ? null : gm
    }
    const QQ = 40,
      aQ = 5,
      XQ = 6,
      OQ = QQ / 2,
      nQ = 8;
    let gQ = 0;

    function YQ() {
      return gQ > 0
    }
    const vQ = mm => 0 === mm.dx && 0 === mm.dy,
      cQ = .001,
      KQ = mm => Math.abs(mm.dx) >= 5e-4 || Math.abs(mm.dy) >= 5e-4 ? mm : {
        dx: mm.dx,
        dy: mm.dy < 0 ? -.001 : cQ
      };

    function yQ(mm) {
      let {
        preview: xm,
        stageRef: Qm,
        ringRef: am,
        centreLineRef: Om,
        snapCentre: nm,
        ready: gm,
        measure: Ym,
        k: cm,
        viewport: Km,
        boxes: ym,
        pieces: em,
        selected: Fm,
        insets: bm,
        layout: Vm,
        canMove: Dm,
        onSelect: um,
        onMove: Pm,
        newHud: tm = !1
      } = mm;
      const Jm = (0, Xm.useRef)(null),
        Am = (0, Xm.useCallback)((() => null !== Jm.current), []),
        Zm = (mm, xm) => {
          if (!xm) return null;
          const Qm = (0, Lm.b)(mm.origin),
            am = (0, Lm.b)(xm),
            Xm = (mm.to.dx - mm.from.dx) * Km.width,
            Om = (mm.to.dy - mm.from.dy) * Km.height,
            nm = xm.right - xm.left,
            gm = xm.bottom - xm.top;
          return {
            skew: {
              x: am.x - Qm.x - Xm,
              y: am.y - Qm.y - Om
            },
            box: {
              left: Qm.x - nm / 2,
              top: Qm.y - gm / 2,
              right: Qm.x + nm / 2,
              bottom: Qm.y + gm / 2
            }
          }
        },
        km = (mm, Qm) => {
          var Xm;
          const nm = Jm.current;
          if (!nm || nm.pointerId !== mm.pointerId) return;
          Jm.current = null, null === (Xm = Om.current) || void 0 === Xm || Xm.classList.remove("Shown", "Snapped");
          const gm = am.current;
          if (gm && null !== nm.ringStyle && gm.setAttribute("style", nm.ringStyle), Qm && nm.moved) {
            const mm = vQ(nm.to) ? null : Ym(nm.id),
              xm = mm ? (0, Lm.F)(mm, (0, Lm.C)(Km.width, Km.height, bm)) : {
                x: 0,
                y: 0
              },
              Qm = {
                dx: nm.to.dx + xm.x / Km.width,
                dy: nm.to.dy + xm.y / Km.height
              },
              am = vQ(nm.to) ? Qm : KQ(Qm);
            Pm(nm.id, am.dx, am.dy)
          } else xm(nm.id, null), Qm && nm.tapPick && um(nm.tapPick)
        };
      return {
        busy: Am,
        handlers: {
          onPointerDown: mm => {
            var xm;
            if (!gm || Jm.current || !mm.target.closest(".HudPreviewHandle")) return;
            const am = Qm.current.getBoundingClientRect(),
              Xm = {
                x: (mm.clientX - am.left) / cm,
                y: (mm.clientY - am.top) / cm
              },
              Om = (0, Lm.z)(Xm, em, QQ / cm),
              nm = null !== Fm ? Im.i.get(Fm) : void 0,
              Ym = void 0 !== nm && null !== (0, Lm.z)(Xm, em.filter((mm => {
                let {
                  id: xm
                } = mm;
                return nm.has(xm)
              })), QQ / cm),
              Km = null !== Fm && (0, Tm.cb)(Fm) ? ym[Fm] : void 0,
              bm = void 0 !== Km && (0, Lm.c)(Km, Xm) && (Om === Fm || null !== Om && (0, nx.v)(Om, Vm.hudElements[Om], tm)),
              Pm = Ym || bm ? Fm : null,
              Am = null !== Pm,
              Zm = null !== Pm && void 0 !== Pm ? Pm : Om;
            if (!Zm) return;
            if (function(mm) {
                gQ++;
                const xm = Qm => {
                  Qm.pointerId === mm && (gQ = Math.max(0, gQ - 1), window.removeEventListener("pointerup", xm, !0), window.removeEventListener("pointercancel", xm, !0))
                };
                window.addEventListener("pointerup", xm, !0), window.addEventListener("pointercancel", xm, !0)
              }(mm.pointerId), !Dm(Zm)) return void um(Am && Om ? Om : Zm);
            um(Zm);
            const [km, om] = null !== (xm = Vm.hudElements[Zm]) && void 0 !== xm ? xm : [0, 0], Sm = {
              dx: km,
              dy: om
            }, rm = {
              skew: {
                x: 0,
                y: 0
              },
              box: ym[Zm]
            };
            Jm.current = {
              id: Zm,
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startY: mm.clientY,
              origin: ym[Zm],
              from: Sm,
              to: Sm,
              moved: !1,
              home: vQ(Sm) ? {
                centre: (0, Lm.b)(ym[Zm]),
                anchor: rm
              } : null,
              away: vQ(Sm) ? null : rm,
              anchor: rm,
              ringStyle: null,
              tapPick: Am ? Om : null
            }, mm.currentTarget.setPointerCapture(mm.pointerId)
          },
          onPointerMove: mm => {
            const Qm = Jm.current;
            if (!Qm || Qm.pointerId !== mm.pointerId) return;
            const Xm = mm.clientX - Qm.startX,
              gm = mm.clientY - Qm.startY;
            if (!Qm.moved && Math.hypot(Xm, gm) < aQ) return;
            const ym = !Qm.moved;
            var em, Fm;
            (Qm.moved = !0, ym) && (Qm.ringStyle = null !== (em = null === (Fm = am.current) || void 0 === Fm ? void 0 : Fm.getAttribute("style")) && void 0 !== em ? em : null);
            const Vm = (0, Lm.C)(Km.width, Km.height, bm);
            if (!Qm.home) {
              var Dm;
              Qm.to = {
                dx: 0,
                dy: 0
              }, xm(Qm.id, Qm.to);
              const mm = Ym(Qm.id),
                am = null !== (Dm = Zm(Qm, mm)) && void 0 !== Dm ? Dm : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Qm.origin
                },
                Xm = (0, Lm.b)(Qm.origin);
              Qm.home = {
                centre: mm ? (0, Lm.b)(mm) : {
                  x: Xm.x - Qm.from.dx * Km.width,
                  y: Xm.y - Qm.from.dy * Km.height
                },
                anchor: am
              }
            }
            const um = Qm.home;
            let Pm = !1;
            const Am = mm => {
                Pm = !1;
                let am = (0, Lm.n)(mm.box, Xm / cm, gm / cm, Vm);
                const Om = Km.width / 2;
                if (nm && Math.abs((0, Lm.b)(Qm.origin).x + am.x - Om) <= nQ / cm) {
                  const xm = Om - (0, Lm.b)(Qm.origin).x,
                    Xm = (0, Lm.n)(mm.box, xm, am.y, Vm);
                  Pm = Math.abs(Xm.x - xm) < .01, Pm && (am = Xm)
                }
                const Ym = (0, Lm.v)(Qm.from, am.x - mm.skew.x, am.y - mm.skew.y, Km.width, Km.height);
                Qm.to = KQ(Ym), Qm.anchor = mm, xm(Qm.id, Qm.to)
              },
              km = (0, Lm.n)(um.anchor.box, Xm / cm, gm / cm, Vm),
              om = Om.current,
              Sm = (0, Lm.b)(Qm.origin),
              rm = ((0, Tm.ab)(Qm.id, tm) ? OQ : XQ) / cm;
            if (Math.abs(Sm.x + km.x - um.centre.x) <= rm && Math.abs(Sm.y + km.y - um.centre.y) <= rm) Qm.to = {
              dx: 0,
              dy: 0
            }, Qm.anchor = um.anchor, Pm = nm && Math.abs(um.centre.x - Km.width / 2) < 1, xm(Qm.id, Qm.to);
            else if (Qm.away) Am(Qm.away);
            else {
              var dm;
              Am(um.anchor), Qm.away = null !== (dm = Zm(Qm, Ym(Qm.id))) && void 0 !== dm ? dm : um.anchor, Am(Qm.away)
            }
            null === om || void 0 === om || om.classList.add("Shown"), null === om || void 0 === om || om.classList.toggle("Snapped", Pm), (mm => {
              const xm = am.current;
              if (xm) {
                const {
                  skew: Qm,
                  box: am
                } = mm.anchor;
                xm.style.left = am.left * cm + "px", xm.style.top = am.top * cm + "px", xm.style.width = (am.right - am.left) * cm + "px", xm.style.height = (am.bottom - am.top) * cm + "px", xm.style.translate = `${((mm.to.dx-mm.from.dx)*Km.width+Qm.x)*cm}px ${((mm.to.dy-mm.from.dy)*Km.height+Qm.y)*cm}px`
              }
            })(Qm)
          },
          onPointerUp: mm => {
            km(mm, !0)
          },
          onPointerCancel: mm => {
            km(mm, !1)
          }
        }
      }
    }
    var eQ = Qm(11161),
      FQ = Qm(8389),
      bQ = Qm(8349),
      VQ = Qm(8392),
      DQ = Qm(8401);
    const uQ = "<!DOCTYPE html><html><head></head><body></body></html>";

    function PQ(mm) {
      return mm.map((mm => {
        let {
          id: xm,
          box: Qm
        } = mm;
        return `${xm}:${Qm.left},${Qm.top},${Qm.right},${Qm.bottom}`
      })).join(";")
    }

    function tQ(mm) {
      const xm = [],
        Qm = xm => (0, Tm.ab)(xm) && !mm.documentElement.classList.contains((0, gx.M)(xm));
      for (const gm of mm.querySelectorAll(`[${Im.d}]`)) {
        if (gm.matches(".TouchInventoryKey.Hidden")) continue;
        const mm = Qm(gm.getAttribute(Im.d)) ? gm.querySelector(".ScaleOnHover") : null,
          am = (null !== mm && void 0 !== mm ? mm : gm).getBoundingClientRect();
        (am.width > 0 || am.height > 0) && xm.push({
          id: gm.getAttribute(Im.d),
          box: (0, Lm.d)(am)
        })
      }
      const am = mm => (0, Lm.I)(xm.filter((xm => {
          let {
            id: Qm
          } = xm;
          return mm(Qm)
        })).map((mm => {
          let {
            box: xm
          } = mm;
          return xm
        }))),
        Xm = {};
      for (const gm of new Set(xm.map((mm => mm.id)))) Xm[gm] = am((mm => mm === gm));
      for (const [gm, Ym] of Im.i) {
        const mm = am((mm => Ym.has(mm)));
        mm && (Xm[gm] = mm)
      }
      const Om = mm.querySelector(".TouchInventoryKeys"),
        nm = Om ? (0, Lm.d)(Om.getBoundingClientRect()) : null;
      return {
        boxes: Xm,
        pieces: xm,
        pairHome: nm
      }
    }

    function JQ(mm, xm, Qm) {
      const am = xm.right - xm.left,
        Xm = xm.bottom - xm.top;
      return qx(mm, "cluster", (xm => {
        const Om = Qm => {
            xm(Qm);
            const am = [...mm.querySelectorAll(`[${Im.d}]:not(.HudPreviewGhost)`)].filter((mm => Im.c.has(mm.getAttribute(Im.d)))).map((mm => (0, Lm.d)(mm.getBoundingClientRect()))),
              Xm = (0, Lm.I)(am);
            return Xm ? {
              w: Xm.right - Xm.left,
              h: Xm.bottom - Xm.top
            } : null
          },
          nm = mm => !mm || mm.w <= am && mm.h <= Xm,
          gm = Om(1),
          Ym = Om(Tm.k);
        if (!gm || nm(Ym)) return Tm.k;
        const cm = (mm, xm, Qm) => xm > mm ? 1 + (Qm - mm) * (Tm.k - 1) / (xm - mm) : Tm.k;
        let Km = Math.floor(Math.min(Tm.k, cm(gm.w, Ym.w, am), cm(gm.h, Ym.h, Xm)) / Qm + 1e-6) * Qm;
        for (; Km > 1 && !nm(Om(Km));) Km = Math.round(100 * (Km - Qm)) / 100;
        return Math.max(1, Km)
      }))
    }

    function AQ(mm) {
      px(document, mm, "ends");
      const xm = (0, DQ.j)(mm);
      return px(document, mm, xm), (0, bQ.c)(mm, {
        inGame: !1
      }), xm
    }

    function ZQ(mm) {
      return "above" === AQ(mm)
    }

    function kQ(mm) {
      const xm = mm.querySelector(".TouchInventoryKey.ShopKey");
      return null !== xm && "1" === getComputedStyle(xm).getPropertyValue("--touch-shop-above").trim()
    }

    function oQ(mm, xm) {
      let {
        layout: Qm,
        orientation: am,
        viewport: Om,
        replicaKey: nm,
        joystickFixed: gm,
        newHud: Ym = !1,
        busy: cm
      } = xm;
      const [Km, ym] = (0, Xm.useState)(null), [em, Fm] = (0, Xm.useState)({
        boxes: {},
        pieces: []
      }), [bm, Vm] = (0, Xm.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Dm, um] = (0, Xm.useState)("ends"), [Pm, tm] = (0, Xm.useState)(!1), [Jm, Am] = (0, Xm.useState)(!1), Zm = (0, Xm.useCallback)((mm => {
        tm(mm), mm && Am(!0)
      }), []), km = Qm.hudLayouts[am].hudSafe;
      (0, Xm.useLayoutEffect)((() => function(mm, xm) {
        const Qm = mm.contentDocument;
        try {
          Qm.open(), Qm.write(uQ), Qm.close()
        } catch {
          const Qm = () => {
            const am = mm.contentDocument;
            "about:srcdoc" === (null === am || void 0 === am ? void 0 : am.URL) && "complete" === am.readyState && (mm.removeEventListener("load", Qm), xm(am))
          };
          return mm.addEventListener("load", Qm), mm.srcdoc = uQ, () => {
            mm.removeEventListener("load", Qm)
          }
        }
        return xm(Qm), () => {}
      }(mm.current, ym)), [mm]);
      const om = (0, Xm.useCallback)((() => {
          Km && ((0, nx.w)(Km), function(mm) {
            const xm = mm.querySelector(`.${kx.n}`),
              Qm = xm ? `${xm.offsetHeight}px` : "",
              am = mm.documentElement.style;
            am.getPropertyValue(kx.e) !== Qm && am.setProperty(kx.e, Qm)
          }(Km), Fm(tQ(Km)), Vm(function(mm, xm) {
            const Qm = jx(mm),
              [am, Xm, Om, nm] = xm ? (0, gx.D)(xm, window.innerWidth, window.innerHeight, Qm) : Qm;
            return {
              top: am,
              right: Xm,
              bottom: Om,
              left: nm
            }
          }(Km, km)))
        }), [Km, km]),
        Sm = (0, Xm.useCallback)((() => {
          Km && um(AQ(Km))
        }), [Km]),
        Tm = (0, Xm.useRef)((() => {}));
      return Tm.current = () => {
        Sm(), cm() || om()
      }, (0, Xm.useLayoutEffect)((() => {
        if (Km) return Bx(document, Km, (() => {
          Tm.current()
        }), Zm)
      }), [Km, Zm]), (0, Xm.useLayoutEffect)(Sm, [Sm, Om]), (0, Xm.useLayoutEffect)((() => {
        Km && (px(document, Km, Dm), ix(document, Km, Qm, am, gm, Ym), Sm(), om())
      }), [Km, Qm, am, Dm, nm, gm, Ym, Om, om, Sm]), (0, Xm.useEffect)((() => {
        var mm;
        if (!Km) return;
        const xm = new ResizeObserver((() => {
          cm() || om()
        }));
        for (const Qm of Km.querySelectorAll(`[${Im.d}]`)) xm.observe(Qm);
        return null === (mm = Km.fonts) || void 0 === mm || mm.ready.then(om), () => {
          xm.disconnect()
        }
      }), [Km, om, cm, nm]), {
        doc: Km,
        boxes: em.boxes,
        pieces: em.pieces,
        insets: bm,
        keysAbove: "above" === Dm,
        ready: Pm,
        settled: Jm
      }
    }
    const SQ = 250;

    function TQ(mm) {
      var xm;
      const {
        layout: Qm,
        orientation: Om,
        selected: nm,
        onSelect: gm,
        onMove: cm,
        canMove: Km,
        actionButtons: ym,
        joystickFixed: em,
        presence: Fm,
        keyNames: bm,
        maxHeight: Dm,
        apiRef: um,
        newHud: Pm
      } = mm, {
        t: tm
      } = (0, am.A)(), Jm = function() {
        const [mm, xm] = (0, qm.d)();
        return (0, Xm.useMemo)((() => ({
          width: mm,
          height: xm
        })), [mm, xm])
      }(), Zm = (null !== (xm = (0, Vm.g)("maxAuraLevel")) && void 0 !== xm ? xm : 0) > 0, km = Qm.hudLayouts[Om], om = (0, Xm.useRef)(null), Sm = (0, Xm.useRef)(null), rm = (0, Xm.useRef)(null), dm = (0, Xm.useRef)(null), sm = (0, Xm.useRef)(null), Gm = (0, Xm.useRef)(null), hm = (0, zm.d)(om).width, Nm = hm > 0 ? (0, Lm.B)(hm, Jm.width, Jm.height, Dm) : 0, wm = (0, Xm.useRef)((() => !1)), Em = (0, Xm.useCallback)((() => wm.current()), []), Bm = `${ym}:${em}:${Zm}:${Pm}`, {
        doc: pm,
        boxes: lm,
        pieces: Mm,
        insets: im,
        keysAbove: Wm,
        ready: jm,
        settled: Yx
      } = oQ(rm, {
        layout: Qm,
        orientation: Om,
        viewport: Jm,
        replicaKey: Bm,
        joystickFixed: em,
        newHud: Pm,
        busy: Em
      }), vx = (0, Xm.useCallback)((function(mm) {
        pm && function(mm, xm, Qm, am, Xm) {
          ix(document, mm, xm, Qm, am, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === Xm ? ZQ(mm) : ("bag" !== Xm && "inventory" !== Xm && "hotbar" !== Xm || (0, FQ.c)(mm), (0, VQ.l)(mm))
        }(pm, mm, Om, em, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Pm)
      }), [pm, Om, em, Pm]), cx = (0, Xm.useCallback)((mm => {
        if (!pm || !Yx) return null;
        vx(mm);
        const xm = ZQ(pm),
          Qm = function(mm, xm) {
            let {
              boxes: Qm,
              pieces: am,
              pairHome: Xm
            } = mm;
            const Om = am.find((mm => Im.f.has(mm.id)));
            if (!Om || !Xm) return Qm;
            const nm = (0, Lm.b)(Xm),
              gm = xm(Om.id),
              Ym = Rx(Om.box) / gm / 2,
              cm = (Om.box.bottom - Om.box.top) / gm / 2;
            return {
              ...Qm,
              inventory: {
                left: nm.x - Ym,
                top: nm.y - cm,
                right: nm.x + Ym,
                bottom: nm.y + cm
              }
            }
          }(tQ(pm), (xm => (0, Tm.M)(mm, Om, xm)[2]));
        return {
          boxes: Qm,
          keysAbove: xm,
          shopAlone: kQ(pm)
        }
      }), [pm, Yx, vx, Om]), Kx = (0, Xm.useRef)(null), yx = (0, Xm.useRef)(null), ex = (0, Xm.useRef)(Qm);
      ex.current = Qm;
      const Fx = (0, Xm.useCallback)((() => {
        null !== Kx.current && (cancelAnimationFrame(Kx.current), Kx.current = null)
      }), []);
      (0, Xm.useEffect)((() => Fx), [Qm, Fx]);
      const bx = (0, Xm.useRef)(-1 / 0),
        {
          lockable: Vx
        } = mm,
        Dx = (0, Xm.useCallback)((function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (vx(mm, xm), bx.current = performance.now(), !Yx || 0 === Qm.hudLayouts[Om].hudLocked.length) return;
          const am = Qm;
          Fx(), Kx.current = requestAnimationFrame((() => {
            var Qm;
            if (Kx.current = null, ex.current !== am) return;
            const Xm = (null === (Qm = yx.current) || void 0 === Qm ? void 0 : Qm.from) === am ? yx.current.measured : cx(am);
            Xm && (yx.current = {
              from: am,
              measured: Xm
            }), vx(Xm ? mQ(am, mm, Om, Jm, cx, {
              canKeep: Vx,
              passes: 1,
              before: Xm
            }) : mm, xm)
          }))
        }), [vx, Yx, Qm, Om, Jm, cx, Vx, Fx]),
        ux = yQ({
          preview: (mm, xm) => {
            xm ? Dx((0, Tm.xb)(Qm, Om, mm, xm), mm) : (Fx(), vx(Qm, mm))
          },
          stageRef: Sm,
          ringRef: dm,
          centreLineRef: sm,
          snapCentre: Qm.hudSnapCentre,
          ready: Yx,
          measure: mm => {
            const xm = pm && jm ? tQ(pm).boxes[mm] : void 0;
            return xm && (0, Lm.g)(xm, Jm.width, Jm.height) ? xm : null
          },
          k: Nm,
          viewport: Jm,
          boxes: lm,
          pieces: Mm,
          selected: nm,
          insets: im,
          layout: km,
          canMove: Km,
          onSelect: gm,
          onMove: (mm, xm, Qm) => {
            Fx(), cm(mm, xm, Qm)
          },
          newHud: Pm
        });
      (0, Xm.useLayoutEffect)((() => {
        wm.current = ux.busy
      }), [ux.busy]);
      const Px = (0, Xm.useRef)([]),
        tx = (0, Xm.useRef)(km.hudElements);
      (0, Xm.useEffect)((() => {
        for (const Xm of Object.keys(km.hudElements)) {
          var mm, xm, Qm, am;
          (null !== (mm = null === (xm = km.hudElements[Xm]) || void 0 === xm ? void 0 : xm[2]) && void 0 !== mm ? mm : 1) > (null !== (Qm = null === (am = tx.current[Xm]) || void 0 === am ? void 0 : am[2]) && void 0 !== Qm ? Qm : 1) && Km(Xm) && !(0, nx.v)(Xm, km.hudElements[Xm], Pm) && Px.current.push(...(0, Im.z)(Xm, Wm, Km))
        }
        tx.current = km.hudElements
      }), [km.hudElements, Km, Wm, Pm]), (0, Xm.useEffect)((() => {
        if (!jm) return;
        const mm = (0, Lm.C)(Jm.width, Jm.height, im);
        for (const Qm of (0, Im.w)(Px.current.splice(0), lm, mm, Km)) {
          const am = lm[Qm];
          if (!am || ux.busy() || !(0, Lm.g)(am, Jm.width, Jm.height)) continue;
          const Xm = (0, Lm.F)(am, mm);
          if (0 !== Xm.x || 0 !== Xm.y) {
            var xm;
            const [mm, am] = null !== (xm = km.hudElements[Qm]) && void 0 !== xm ? xm : [0, 0];
            cm(Qm, mm + Xm.x / Jm.width, am + Xm.y / Jm.height, !0)
          }
        }
      }), [lm, jm]), (0, Xm.useImperativeHandle)(um, (() => ({
        setScale: (mm, xm) => {
          Dx((0, Tm.xb)(Qm, Om, mm, {
            scale: xm
          }))
        },
        setKeyStyle: mm => {
          vx({
            ...Qm,
            ...mm
          })
        },
        keepLocks: (mm, xm) => (Fx(), mQ(mm, xm, Om, Jm, cx, {
          canKeep: Vx
        })),
        setSafe: mm => {
          const xm = (0, gx.D)(mm, Jm.width, Jm.height, jx(null !== pm && void 0 !== pm ? pm : document));
          Dx((0, Tm.Cb)(Qm, Om, mm)), Gm.current && (Gm.current.style.inset = xm.map((mm => mm * Nm + "px")).join(" "))
        }
      })), [vx, Dx, cx, Fx, Vx, pm, Qm, Om, Jm, Nm]);
      const Jx = (0, Tm.C)(km.hudElements),
        Ax = nm ? lm[nm] : void 0,
        Zx = nm ? (0, Im.t)(nm, ym, tm, bm) : "",
        kx = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        ox = nm && Ax ? function(mm, xm, Qm, am, Xm, Om, nm) {
          var gm;
          let Ym = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const cm = (xm.left + xm.right) / 2,
            Km = (xm.top + xm.bottom) / 2,
            ym = ([...Qm].reduce(((mm, xm) => mm + (Qx.test(xm) ? mx : Hm)), 0) * nm + xx) / Xm,
            em = Rm * nm / Xm,
            Fm = ax / Xm,
            bm = {
              Above: {
                left: cm - ym / 2,
                top: xm.top - Fm - em,
                right: cm + ym / 2,
                bottom: xm.top - Fm
              },
              Below: {
                left: cm - ym / 2,
                top: xm.bottom + Fm,
                right: cm + ym / 2,
                bottom: xm.bottom + Fm + em
              },
              Left: {
                left: xm.left - Fm - ym,
                top: Km - em / 2,
                right: xm.left - Fm,
                bottom: Km + em / 2
              },
              Right: {
                left: xm.right + Fm,
                top: Km - em / 2,
                right: xm.right + Fm + ym,
                bottom: Km + em / 2
              }
            },
            Vm = (0, Im.l)(mm, Ym),
            Dm = am.filter((Qm => {
              let {
                id: am,
                box: Xm
              } = Qm;
              return am !== mm && !(Vm.includes(am) && Ox(Xm, xm))
            }));
          return null !== (gm = Xx.find((mm => {
            const xm = bm[mm];
            return xm.left >= 0 && xm.top >= 0 && xm.right <= Om.width && xm.bottom <= Om.height && !Dm.some((mm => {
              let {
                box: Qm
              } = mm;
              return (0, Lm.k)(xm, Qm, 0)
            }))
          }))) && void 0 !== gm ? gm : null
        }(nm, Ax, Zx, Mm, Nm, Jm, kx, Pm) : null,
        Sx = nm ? (0, Cm.c)(nm, Mm, km, Pm) : [],
        Tx = new Set((0, nx.t)(km.hudElements, Pm)),
        rx = Sx.join(),
        Gx = (0, Xm.useRef)(mm.onReady);
      Gx.current = mm.onReady, (0, Xm.useEffect)((() => {
        var mm;
        null === (mm = Gx.current) || void 0 === mm || mm.call(Gx, Yx)
      }), [Yx]);
      const fx = (0, Xm.useRef)(mm.onMeasured);
      (0, Xm.useLayoutEffect)((() => {
        fx.current = mm.onMeasured
      }));
      const hx = (0, Xm.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Ux = [PQ(Mm), Jm.width, Jm.height, im.top, im.right, im.bottom, im.left, jm, Bm].join("|");
      (0, Xm.useEffect)((() => {
        const mm = rx ? rx.split(",") : [],
          xm = () => {
            var xm;
            null === (xm = fx.current) || void 0 === xm || xm.call(fx, lm, mm, hx.current.caps)
          };
        let Qm;
        const am = () => {
          const mm = ex.current;
          if (!pm || mm === hx.current.layout && Ux === hx.current.input) return !1;
          const Xm = bx.current + SQ - performance.now();
          return mm === hx.current.layout && (Xm > 0 || Em()) ? (Qm = setTimeout((() => {
            am() && xm()
          }), Math.max(Xm, SQ / 4)), !1) : (hx.current = {
            layout: mm,
            input: Ux,
            caps: {
              hotbar: zx(pm, Tm.r),
              cluster: JQ(pm, (0, Lm.C)(Jm.width, Jm.height, im), Tm.r)
            }
          }, !0)
        };
        return am(), xm(), () => {
          clearTimeout(Qm)
        }
      }), [lm, rx, pm, Jm, im, Ux, Em]);
      const Nx = mm => ({
        left: mm.left * Nm,
        top: mm.top * Nm,
        width: (mm.right - mm.left) * Nm,
        height: (mm.bottom - mm.top) * Nm
      });
      return (0, Am.jsx)("div", {
        ref: om,
        className: "HudPreviewBox",
        style: {
          height: Jm.height * Nm
        },
        children: (0, Am.jsxs)("div", {
          ref: Sm,
          className: "HudPreviewStage",
          style: {
            width: Jm.width * Nm,
            height: Jm.height * Nm
          },
          children: [(0, Am.jsx)("iframe", {
            ref: rm,
            className: "HudPreviewFrame",
            title: tm("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Jm.width,
              height: Jm.height,
              transform: `scale(${Nm})`
            }
          }), pm && (0, fm.createPortal)((0, Am.jsx)(dx, {
            presence: Fm,
            portraitPhone: (0, sx.v)(Jm.width, Jm.height),
            hidden: Jx,
            actionButtons: ym,
            joystickFixed: em,
            keysAbove: Wm,
            auraBar: Zm,
            moved: Tx,
            newHud: Pm
          }), pm.body), (0, Am.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...ux.handlers,
            ...eQ.c,
            children: [(0, Am.jsx)("div", {
              ref: Gm,
              className: "HudPreviewSafeZone",
              style: {
                top: im.top * Nm,
                right: im.right * Nm,
                bottom: im.bottom * Nm,
                left: im.left * Nm
              }
            }), Mm.map(((mm, xm) => {
              let {
                id: Qm,
                box: am
              } = mm;
              return (0, Am.jsx)("div", {
                className: "HudPreviewHandle",
                style: Nx((0, Lm.p)(am, QQ / Nm))
              }, `${Qm}:${xm}`)
            })), km.hudLocked.filter((mm => !(0, nx.n)(mm, Pm))).map((mm => {
              const xm = lm[mm];
              return xm && (0, Am.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: xm.right * Nm,
                  top: xm.top * Nm
                },
                children: (0, Am.jsx)(Um.d, {
                  name: "lock"
                })
              }, mm)
            })), (0, Am.jsx)("div", {
              ref: sm,
              className: "HudPreviewCentreLine",
              style: {
                left: Jm.width / 2 * Nm
              }
            }), nm && Ax && (0, Am.jsx)("div", {
              ref: dm,
              className: Ym()("HudPreviewRing", {
                Fixed: !Km(nm),
                Overlap: Sx.length > 0
              }),
              style: Nx(Ax),
              children: ox && (0, Am.jsx)("span", {
                className: Ym()("HudPreviewRingLabel", ox),
                children: Zx
              })
            })]
          })]
        })
      })
    }
    var rQ = Qm(6399),
      dQ = Qm(1929);
    const sQ = "hudFullScreen";

    function GQ(mm) {
      let {
        onClose: xm,
        onUndo: Qm,
        undoSteps: Om,
        closePopup: nm,
        children: gm,
        ...cm
      } = mm;
      const {
        t: ym
      } = (0, am.A)(), em = (0, Xm.useRef)(null);
      (0, jm.w)("popup", em, xm),
      function(mm) {
        const xm = (0, Xm.useRef)(mm);
        xm.current = mm, (0, Xm.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [sQ]: !0
          }, "");
          let mm = !1;
          const Qm = () => {
            mm = !0, xm.current()
          };
          return window.addEventListener("popstate", Qm), () => {
            var xm;
            window.removeEventListener("popstate", Qm), !mm && null !== (xm = window.history.state) && void 0 !== xm && xm[sQ] && window.history.back()
          }
        }), [])
      }(xm), (0, Xm.useEffect)((() => {
        function mm(mm) {
          if ("Escape" === mm.key) {
            if (mm.stopPropagation(), mm.repeat) return;
            (null !== nm && void 0 !== nm ? nm : xm)()
          }
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [xm, nm]);
      const [Fm, bm] = (0, Xm.useState)(!1), {
        onReady: Vm
      } = cm, Dm = (0, Xm.useCallback)((mm => {
        bm(mm), null === Vm || void 0 === Vm || Vm(mm)
      }), [Vm]), um = (0, Xm.useRef)(null), Pm = (0, Xm.useRef)(null);
      (0, rQ.c)(um, !Fm), (0, rQ.c)(Pm, !Fm);
      const tm = (0, Xm.useRef)(null),
        Jm = (0, zm.d)(tm).height;
      return (0, fm.createPortal)((0, Am.jsxs)("div", {
        ref: em,
        className: Ym()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === cm.orientation
        }),
        children: [(0, Am.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Am.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Am.jsx)("div", {
              ref: um,
              children: (0, Am.jsx)(Km._, {
                className: "HudEditorUndo",
                disabled: 0 === Om,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Qm,
                children: ym("hudLayout:undo")
              })
            }), (0, Am.jsx)(Km.f, {
              className: "HudEditorDone",
              onClick: xm,
              padDefaultFocus: !0,
              children: ym("hudLayout:done")
            })]
          }), (0, Am.jsx)("div", {
            ref: Pm,
            className: "HudEditorScroll",
            children: gm
          })]
        }), (0, Am.jsx)("div", {
          ref: tm,
          className: "HudEditorStage",
          children: Jm > 0 && (0, Am.jsx)(TQ, {
            ...cm,
            maxHeight: Jm,
            onReady: Dm
          })
        })]
      }), (0, dQ.g)())
    }
    var fQ = Qm(13706);
    const hQ = [{
        colour: Qm(5147).d,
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
      UQ = 250;

    function NQ(mm) {
      let {
        colour: xm,
        previewApi: Qm,
        flushRef: Om
      } = mm;
      const {
        t: nm
      } = (0, am.A)(), [gm, Ym] = (0, Xm.useState)(null), cm = (0, Xm.useRef)(null), Km = (0, Xm.useRef)(), ym = (0, Xm.useRef)(!1), em = (0, Xm.useCallback)((() => {
        clearTimeout(Km.current), null !== cm.current && ((0, Tm.nb)(cm.current), cm.current = null)
      }), []);
      (0, Xm.useEffect)((() => em), [em]);
      const Fm = (0, Xm.useCallback)((() => {
        em(), Ym(null)
      }), [em]);
      return (0, Xm.useImperativeHandle)(Om, (() => Fm), [Fm]), (0, Am.jsx)(fQ.b, {
        label: nm("hudLayout:keyColour"),
        value: null !== gm && void 0 !== gm ? gm : xm,
        swatches: hQ.map((mm => ({
          colour: mm.colour,
          label: nm(`hudLayout:keyColour_${mm.name}`)
        }))),
        customLabel: nm("hudLayout:keyColourCustom"),
        onChange: mm => {
          var xm;
          cm.current = mm, Ym(mm), null === (xm = Qm.current) || void 0 === xm || xm.setKeyStyle({
            hudKeyColour: mm
          }), clearTimeout(Km.current), Km.current = setTimeout(Fm, UQ), ym.current || (ym.current = !0, (0, om.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const wQ = ".HudEditorScroll",
      IQ = 150,
      EQ = 1500;
    const BQ = mm => `${Math.round(100*mm)}%`;

    function pQ(mm) {
      let {
        info: xm,
        tuple: Qm,
        props: Xm
      } = mm;
      const {
        t: Om
      } = (0, am.A)();
      return (0, Am.jsx)(bm.h, {
        name: Om("hudLayout:size"),
        min: Tm.n,
        max: Tm.k,
        step: Tm.r,
        initValue: Qm[2],
        disabled: Xm.locked.has(xm.id),
        selectableMax: Xm.scaleCaps[xm.id],
        cappedNote: Om("hudLayout:sizeCapped"),
        format: BQ,
        onChange: mm => {
          Xm.onScalePreview(xm.id, mm)
        },
        onChangeComplete: mm => {
          Xm.onScale(xm.id, mm)
        }
      })
    }

    function lQ(mm) {
      const {
        t: xm
      } = (0, am.A)(), {
        present: Qm,
        elements: Om,
        selected: nm,
        onSelect: gm,
        onHidden: cm,
        onReset: Km,
        note: ym,
        actionButtons: em,
        keyNames: Fm,
        locked: bm,
        lockable: Vm,
        onLocked: Dm
      } = mm, {
        rowIconsOpen: um,
        onRowIconsOpen: Pm,
        newHud: tm = !1
      } = mm, Jm = (0, Xm.useRef)(null), Zm = null !== nm && (um || !(0, Tm.ab)(nm, tm));
      return (0, Xm.useEffect)((() => {
        var mm;
        const xm = nm ? null === (mm = Jm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-hud-row="${nm}"]`) : null;
        if (!xm) return;
        const Qm = xm.closest(wQ),
          am = performance.now();
        let Xm = null;
        const Om = () => {
            clearInterval(Ym), null === Qm || void 0 === Qm || Qm.removeEventListener("scroll", gm)
          },
          gm = () => {
            YQ() || Om()
          },
          Ym = setInterval((() => {
            const mm = performance.now();
            mm - am > EQ ? Om() : YQ() ? Xm = null : null === Xm ? Xm = mm : mm - Xm >= IQ && (Om(), function(mm) {
              const xm = mm.closest(wQ);
              if (!xm) return;
              const {
                top: Qm,
                bottom: am
              } = xm.getBoundingClientRect(), Xm = Qm + 8, Om = am - 8, nm = mm.getBoundingClientRect();
              nm.top < Xm ? xm.scrollBy({
                top: nm.top - Xm,
                behavior: "smooth"
              }) : nm.bottom > Om && xm.scrollBy({
                top: Math.min(nm.bottom - Om, nm.top - Xm),
                behavior: "smooth"
              })
            }(xm))
          }), 50);
        return null === Qm || void 0 === Qm || Qm.addEventListener("scroll", gm, {
          passive: !0
        }), Om
      }), [nm, Zm]), (0, Am.jsx)("div", {
        ref: Jm,
        className: "SettingBoxGroup HudElementList",
        children: (0, Im.o)(tm).filter((mm => Qm.has(mm.id) && (um || !(0, Tm.ab)(mm.id, tm)))).map((Qm => {
          const am = (0, Tm.Q)(Om, Qm.id),
            Xm = (0, Tm.E)(Om, Qm.id),
            Jm = Qm.id === nm,
            Zm = ym(Qm.id, Jm);
          return (0, Am.jsxs)("div", {
            "data-hud-row": Qm.id,
            className: Ym()("SettingBox HudElementRow", {
              Open: Jm,
              Hidden: Xm,
              Child: void 0 !== Qm.parent,
              Grandchild: (0, Im.l)(Qm.id, tm).length > 1
            }),
            children: [(0, Am.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Am.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Jm,
                onClick: () => {
                  gm(Qm.id)
                },
                children: (0, Am.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Im.t)(Qm.id, em, xm, Fm), 1 !== am[2] && !Jm && (0, Am.jsxs)(Am.Fragment, {
                    children: [" ", (0, Am.jsx)("span", {
                      className: "HudElementRowSize",
                      children: BQ(am[2])
                    })]
                  }), " ", (0, Am.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Am.jsx)(lm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Qm.id,
                actionButtons: em,
                keyNames: Fm,
                locked: bm.has(Qm.id),
                lockable: Vm(Qm.id),
                onLocked: Dm
              }), (0, Tm.cb)(Qm.id) && (0, Am.jsx)(Mm, {
                className: "HudElementRowIcon",
                open: um,
                name: (0, Im.t)(Qm.id, em, xm, Fm),
                onToggle: Pm
              }), !(0, Tm.cb)(Qm.id) && (0, Am.jsx)(Bm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Qm.id,
                elements: Om,
                actionButtons: em,
                keyNames: Fm,
                onHidden: cm
              }), (0, Am.jsx)(pm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: bm.has(Qm.id),
                sizeOnly: (0, nx.n)(Qm.id, tm),
                id: Qm.id,
                elements: Om,
                actionButtons: em,
                keyNames: Fm,
                onReset: Km
              })]
            }), Jm && (0, Am.jsx)(pQ, {
              info: Qm,
              tuple: am,
              props: mm
            }), Zm && (0, Am.jsx)("div", {
              className: "HudElementNote",
              children: Zm
            })]
          }, Qm.id)
        }))
      })
    }
    var MQ = Qm(7547);
    const iQ = 2,
      WQ = mm => {
        const xm = gx.w * ("sides" === mm ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(xm / iQ) * iQ)
      };

    function jQ(mm, xm, Qm) {
      const [am, Xm, Om, nm] = mm;
      return "sides" === xm ? [am, Qm, Om, Qm] : [Qm, Xm, Qm, nm]
    }
    const qQ = [null, null, null, null],
      zQ = mm => `${mm}px`;

    function LQ(mm) {
      let {
        safe: xm,
        onPreview: Qm,
        onCommit: Om
      } = mm;
      const {
        t: nm
      } = (0, am.A)(), gm = (0, gx.D)(null !== xm && void 0 !== xm ? xm : qQ, window.innerWidth, window.innerHeight, jx(document).map(Math.round)), Ym = (0, Xm.useRef)(null !== xm && void 0 !== xm ? xm : qQ);
      Ym.current = null !== xm && void 0 !== xm ? xm : qQ;
      const cm = mm => {
        const xm = Math.min(WQ(mm), "sides" === mm ? Math.max(gm[1], gm[3]) : Math.max(gm[0], gm[2]));
        return (0, Am.jsx)(bm.h, {
          name: nm("sides" === mm ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: WQ(mm),
          step: iQ,
          initValue: xm,
          format: zQ,
          onChange: xm => {
            Qm(jQ(Ym.current, mm, xm))
          },
          onChangeComplete: am => {
            if (am === xm) return void Qm(Ym.current);
            const Xm = jQ(Ym.current, mm, am);
            Ym.current = Xm, Om(Xm), (0, om.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: mm
            })
          }
        })
      };
      return (0, Am.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Am.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Am.jsx)("div", {
            children: nm("hudLayout:safeZone")
          }), (0, Am.jsx)(Km._, {
            active: null === xm,
            pressed: null === xm,
            onClick: () => {
              Om(null)
            },
            children: nm("hudLayout:safeZoneAuto")
          })]
        }), cm("sides"), cm("ends")]
      })
    }
    const CQ = 50;
    const RQ = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function HQ(mm) {
      let {
        onClose: xm
      } = mm;
      const {
        t: Qm
      } = (0, am.A)(), Om = (0, Tm.wb)(), {
        clientEscMenuOptions: nm
      } = (0, ym.s)(["clientEscMenuOptions"]), gm = (0, rm.f)(), Ym = nm.experimentalNewHud, cm = Om.hudLayouts[gm], [em, Fm] = (0, Xm.useState)(null), {
        rowIconsOpen: Vm,
        onRowIconsOpen: Dm,
        select: um
      } = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [am, Om] = (0, Xm.useState)((() => (0, Tm.jb)(Qm).some((xm => void 0 !== mm.hudElements[xm] || mm.hudLocked.includes(xm))))), nm = (0, Xm.useCallback)((mm => {
          xm(mm), (0, Tm.ab)(mm, Qm) && Om(!0)
        }), [xm, Qm]);
        return {
          rowIconsOpen: am,
          onRowIconsOpen: Om,
          select: nm
        }
      }(cm, Fm, Ym), [Pm, tm] = (0, Xm.useState)([]), [Jm, Zm] = (0, Xm.useState)(null), [km, Sm] = function() {
        const [mm, xm] = (0, Xm.useState)({}), Qm = (0, Xm.useCallback)((mm => {
          xm((xm => [...new Set([...Object.keys(xm), ...Object.keys(mm)])].every((Qm => xm[Qm] === mm[Qm])) ? xm : mm))
        }), []);
        return [mm, Qm]
      }(), dm = (0, Xm.useCallback)(((mm, xm, Qm) => {
        tm(xm), Sm(Qm);
        const am = Object.keys(mm);
        Zm((mm => (null === mm || void 0 === mm ? void 0 : mm.size) === am.length && am.every((xm => mm.has(xm))) ? mm : new Set(am)))
      }), [Sm]), {
        gameState: sm
      } = (0, ym.s)(["gameState"]), [Gm] = (0, Xm.useState)((() => "inGame" === sm ? (0, Kx.v)(document) : Kx.c)), fm = (0, Xm.useRef)(null), hm = (0, MQ.u)(nm.joystickMode), Nm = nm.touchActionButtons, wm = (0, Xm.useMemo)((() => (0, Kx.s)(Gm, Nm)), [Gm, Nm]), Em = (0, Xm.useMemo)((() => new Set((0, Kx.o)(Gm, Nm).map((mm => Kx.d[mm])))), [Gm, Nm]);
      (0, Xm.useEffect)((() => {
        (0, om.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const Bm = function(mm, xm) {
          const Qm = (0, Xm.useRef)([]),
            am = (0, Xm.useRef)(mm),
            [Om, nm] = (0, Xm.useState)(0),
            gm = (0, Xm.useCallback)((mm => {
              mm !== am.current && (Qm.current.push(am.current), Qm.current.length > CQ && Qm.current.shift(), am.current = mm, nm(Qm.current.length))
            }), []);
          (0, Xm.useEffect)((() => {
            gm((0, Tm.z)())
          }), [mm, gm]), (0, Xm.useEffect)((() => {
            Qm.current = [], nm(0)
          }), [xm]);
          const Ym = (0, Xm.useCallback)((mm => {
            gm((0, Tm.z)()), mm() && (am.current = (0, Tm.z)())
          }), [gm]);
          return {
            steps: Om,
            onUndo: (0, Xm.useCallback)((() => {
              gm((0, Tm.z)());
              const mm = Qm.current.pop();
              nm(Qm.current.length), mm && Ym((() => (0, Tm.rb)(mm)))
            }), [gm, Ym]),
            amend: Ym
          }
        }(Om, gm),
        pm = (0, Xm.useRef)(null),
        [lm, Mm] = (0, Xm.useState)(!1),
        im = (0, Xm.useCallback)((() => {
          Mm(!1)
        }), []),
        jm = (0, Xm.useMemo)((() => new Set(cm.hudLocked.filter((mm => !(0, nx.n)(mm, Ym))))), [cm.hudLocked, Ym]),
        qm = mm => {
          var xm, Qm;
          const am = (0, Tm.z)(),
            Xm = mm(am);
          return (0, Tm.rb)(null !== (xm = null === (Qm = fm.current) || void 0 === Qm ? void 0 : Qm.keepLocks(am, Xm)) && void 0 !== xm ? xm : Xm)
        },
        zm = (mm, xm) => qm((Qm => (0, Tm.xb)(Qm, gm, mm, xm))),
        Lm = mm => ("joystick" !== mm || hm) && !(0, nx.v)(mm, cm.hudElements[mm], Ym),
        Cm = mm => ("joystick" !== mm || hm) && !jm.has(mm) && !(0, nx.n)(mm, Ym),
        Rm = new Set((0, Im.o)(Ym).map((mm => mm.id)).filter((mm => {
          const xm = Tm.H[mm].hiddenByDefault && !(0, Kx.n)(Gm, mm);
          return null === Jm || Jm.has(mm) || (0, Tm.E)(cm.hudElements, mm) && !xm
        }))),
        Hm = {
          present: Rm,
          actionButtons: Nm,
          keyNames: wm,
          scaleCaps: km,
          elements: cm.hudElements,
          selected: em,
          onSelect: um,
          rowIconsOpen: Vm,
          onRowIconsOpen: Dm,
          newHud: Ym,
          onScalePreview: (mm, xm) => {
            var Qm;
            null === (Qm = fm.current) || void 0 === Qm || Qm.setScale(mm, xm)
          },
          onScale: (mm, xm) => {
            zm(mm, {
              scale: xm
            }), (0, om.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${mm}`
            })
          },
          onHidden: (mm, xm) => {
            zm(mm, {
              hidden: xm
            }), (0, om.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${xm?"hide":"show"}:${mm}`
            })
          },
          onReset: mm => {
            zm(mm, (0, nx.n)(mm, Ym) ? {
              scale: 1
            } : Tm.e)
          },
          locked: jm,
          lockable: Lm,
          onLocked: (mm, xm) => {
            qm((Qm => (0, Tm.Ab)(Qm, gm, mm, xm)))
          },
          note: (mm, xm) => {
            const am = xm && Pm.length > 0 ? (0, Am.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Am.jsx)(Um.d, {
                name: "triangle-exclamation"
              }), Qm("hudLayout:overlapsNote", {
                names: (0, Im.s)(Pm, Nm, Qm, wm)
              })]
            }) : null;
            if (xm && function(mm, xm) {
                return "joystick" === mm && !xm
              }(mm, hm)) return (0, Am.jsxs)(Am.Fragment, {
              children: [am, (0, Am.jsx)("span", {
                children: Qm("hudLayout:floatingJoystickNote")
              }), (0, Am.jsx)(Wm, {})]
            });
            if (am) return am;
            const Xm = xm && jm.has(mm) ? Qm("hudLayout:lockedNote") : null,
              Om = xm && Em.has(mm) ? Qm("hudLayout:contextSlotNote") : null;
            if (Xm || Om) return (0, Am.jsxs)(Am.Fragment, {
              children: [Xm && (0, Am.jsx)("span", {
                children: Xm
              }), Om && (0, Am.jsx)("span", {
                children: Om
              })]
            });
            if (xm && (0, nx.v)(mm, cm.hudElements[mm], Ym) && Cm(mm)) return Qm("hudLayout:rowIconNote");
            const nm = (0, nx.n)(mm, Ym) ? "hudLayout:menuKeyNote" : RQ[mm];
            return xm && nm ? Qm(nm) : (0, Im.v)(mm) && (0, Tm.E)(cm.hudElements, mm) ? Qm("hudLayout:inventoryHiddenNote", {
              name: (0, Im.t)(mm, Nm, Qm, wm)
            }) : null
          }
        };
      return (0, Am.jsxs)(GQ, {
        layout: Om,
        orientation: gm,
        selected: em,
        onSelect: um,
        onMove: function(mm, xm, Qm) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? Bm.amend((() => zm(mm, {
            dx: xm,
            dy: Qm
          }))) : (zm(mm, {
            dx: xm,
            dy: Qm
          }), (0, om.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${mm}`
          }))
        },
        canMove: Cm,
        actionButtons: Nm,
        joystickFixed: hm,
        presence: Gm,
        keyNames: wm,
        apiRef: fm,
        onMeasured: dm,
        lockable: Lm,
        newHud: Ym,
        onClose: xm,
        onUndo: () => {
          var mm;
          null === (mm = pm.current) || void 0 === mm || mm.call(pm), Bm.onUndo()
        },
        undoSteps: Bm.steps,
        closePopup: lm ? im : null,
        children: [(0, Am.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Am.jsx)("div", {
            className: "HudLayoutHint",
            children: Qm("hudLayout:editorHint")
          }), (0, Am.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Qm("landscape" === gm ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Am.jsx)(lQ, {
            ...Hm
          }), (0, Am.jsx)("div", {
            className: "HudLayoutHeading",
            children: Qm("hudLayout:lookHeading")
          }), (0, Am.jsx)(NQ, {
            colour: Om.hudKeyColour,
            flushRef: pm,
            previewApi: fm
          }), (0, Am.jsx)(bm.h, {
            name: Qm("hudLayout:opacity"),
            min: Tm.i,
            max: 1,
            step: .05,
            initValue: Om.hudKeyOpacity,
            format: mm => `${Math.round(100*mm)}%`,
            circleInfoText: Qm("hudLayout:opacityInfo"),
            onChange: mm => {
              var xm;
              null === (xm = fm.current) || void 0 === xm || xm.setKeyStyle({
                hudKeyOpacity: mm
              })
            },
            onChangeComplete: mm => {
              (0, Tm.ob)(mm), (0, om.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Am.jsx)(bm.g, {
            label: Qm("hudLayout:shape"),
            options: Tm.V.map((mm => ({
              value: mm,
              label: Qm(`hudLayout:shape_${mm}`)
            }))),
            value: Om.hudShape,
            onChange: mm => {
              qm((xm => ({
                ...xm,
                hudShape: mm
              }))), (0, om.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: mm
              })
            }
          }), (0, Am.jsx)("div", {
            className: "HudLayoutHeading",
            children: Qm("hudLayout:layoutHeading")
          }), (0, Am.jsx)(LQ, {
            safe: cm.hudSafe,
            onCommit: mm => {
              qm((xm => (0, Tm.Cb)(xm, gm, mm)))
            },
            onPreview: mm => {
              var xm;
              null === (xm = fm.current) || void 0 === xm || xm.setSafe(mm)
            }
          }), (0, Am.jsx)(bm.e, {
            label: Qm("hudLayout:snapCentre"),
            checked: Om.hudSnapCentre,
            onClick: mm => {
              (0, Tm.qb)(mm)
            },
            circleInfoText: Qm("hudLayout:snapCentreInfo")
          }), (0, Am.jsx)(Km.T, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              Mm(!0)
            },
            children: Qm("hudLayout:resetAll")
          })]
        }), lm && (0, Am.jsx)(ma, {
          close: im
        })]
      })
    }

    function ma(mm) {
      let {
        close: xm
      } = mm;
      return (0, fm.createPortal)((0, Am.jsx)(Nm.b, {
        close: xm,
        disableExitButton: !0,
        body: (0, Am.jsx)(Nm.j, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              xm(), (0, Tm.gb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: xm
          }
        })
      }), (0, dQ.g)())
    }

    function xa() {
      const {
        t: mm
      } = (0, am.A)(), [xm, Qm] = (0, Xm.useState)(!1), Om = (0, Xm.useCallback)((() => {
        Qm(!1)
      }), []);
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(hm.b, {
          icon: "arrows-up-down-left-right",
          title: mm("hudLayout:title"),
          sub: mm("hudLayout:entrySub"),
          onClick: () => {
            Qm(!0)
          }
        }), xm && (0, Am.jsx)(HQ, {
          onClose: Om
        })]
      })
    }

    function Qa() {
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(xa, {}), (0, Am.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Am.jsx)(dm, {}), (0, Am.jsx)(km, {}), (0, Am.jsx)(tm.d, {}), (0, Am.jsx)(Gm, {})]
        })]
      })
    }
    var aa = Qm(13565),
      Xa = Qm(13558),
      Oa = Qm(2307);

    function na() {
      const {
        t: mm
      } = (0, am.A)(), xm = (0, aa.l)(), Qm = Xa.g.filter((mm => void 0 !== xm[mm])).length;
      return (0, Am.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Am.jsxs)(ca, {
          title: mm("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Xa.g.map(((mm, Qm) => (0, Am.jsx)(ga, {
            phraseKey: mm,
            number: Qm + 1,
            custom: xm[mm]
          }, mm))), Qm > 1 && (0, Am.jsx)(Km.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: aa.g,
            children: mm("quickChat:resetAll")
          })]
        })
      })
    }

    function ga(mm) {
      let {
        phraseKey: xm,
        number: Qm,
        custom: Om
      } = mm;
      const {
        t: nm
      } = (0, am.A)(), gm = nm(xm), Ym = null !== Om && void 0 !== Om ? Om : gm, ym = (0, Xm.useRef)(null);
      return (0, Xm.useEffect)((() => {
        const mm = ym.current;
        return () => {
          var Qm;
          mm && (null !== (Qm = (0, aa.c)()[xm]) && void 0 !== Qm ? Qm : gm) === Ym && (0, aa.k)(xm, mm.value, gm)
        }
      }), [xm, gm, Ym]), (0, Am.jsxs)(cm.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Am.jsx)(Oa.b, {
          domRef: ym,
          className: "QuickChatPhraseInput",
          defaultValue: Ym,
          maxLength: vx.vc,
          ariaLabel: nm("quickChat:phraseNumber", {
            number: Qm
          }),
          onEnter: () => {
            var mm;
            null === (mm = ym.current) || void 0 === mm || mm.blur()
          },
          onBlur: () => {
            var mm;
            const Qm = ym.current;
            Qm && ((0, aa.k)(xm, Qm.value, gm), Qm.value = null !== (mm = (0, aa.c)()[xm]) && void 0 !== mm ? mm : gm)
          }
        }, Ym), (0, Am.jsx)(Km._, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Om,
          ariaLabel: nm("quickChat:resetPhrase", {
            number: Qm
          }),
          onClick: () => {
            (0, aa.j)(xm)
          },
          children: (0, Am.jsx)(Um.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Ya = Qm(7477);

    function va() {
      const {
        t: mm
      } = (0, am.A)(), {
        isTouchScreen: xm,
        clientEscMenuOptions: Qm,
        gameState: nm
      } = (0, ym.s)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), gm = (0, Vm.j)("ezBridging"), Ym = (0, Vm.j)("ezTowering"), cm = "inGame" !== nm || !0 === gm, Dm = "inGame" !== nm || !0 === Ym, [, um] = (0, Xm.useReducer)((mm => mm + 1), 0), tm = (0, Pm.e)(), [Jm, Zm] = (0, Xm.useState)(Ya.f);
      return (0, Am.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [tm && (0, Am.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Am.jsx)("div", {
            children: mm("controller:settingsControlsNote")
          }), (0, Am.jsx)(Km._, {
            onClick: () => {
              ym.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: mm("controller:settingsOpenController")
          })]
        }), (0, em.isTouchscreen)() && !(0, em.isMobile)() && (0, Am.jsx)(bm.e, {
          label: mm("settingsMenu:useTouchControls"),
          checked: Jm,
          onClick: mm => {
            (0, Ya.b)(mm), Zm(mm)
          }
        }), xm && (0, Am.jsx)(Qa, {}), "mouseOnly" !== (0, Fm.c)() && (0, Am.jsx)(bm.h, {
          name: mm("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Qm.touchscreenSensitivity,
          onChange: mm => {
            ym.e.setClientEscMenuOptions({
              touchscreenSensitivity: mm
            })
          }
        }), !(0, em.isMobile)() && (0, Am.jsx)(bm.h, {
          name: mm("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Qm.mouseSensitivity,
          onChange: mm => {
            ym.e.setClientEscMenuOptions({
              mouseSensitivity: mm
            })
          }
        }), (0, Am.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cm && (0, Am.jsx)(bm.e, {
            label: mm("settingsMenu:ezBridging"),
            checked: Qm.ezBridging,
            onClick: mm => {
              ym.e.setClientEscMenuOptions({
                ezBridging: mm
              })
            },
            circleInfoText: mm("settingsMenu:ezBridgingInfo")
          }), Dm && (0, Am.jsx)(bm.e, {
            label: mm("settingsMenu:ezTowering"),
            checked: Qm.ezTowering,
            onClick: mm => {
              ym.e.setClientEscMenuOptions({
                ezTowering: mm
              })
            },
            circleInfoText: mm("settingsMenu:ezToweringInfo")
          }), (0, Am.jsx)(bm.e, {
            label: mm("settingsMenu:disableBunnyHopping"),
            checked: Qm.disableBunnyHopping,
            onClick: mm => {
              ym.e.setClientEscMenuOptions({
                disableBunnyHopping: mm
              })
            }
          }), (0, Am.jsx)(bm.e, {
            label: mm("settingsMenu:crouchToggle"),
            checked: Qm.crouchIsToggle,
            onClick: mm => {
              ym.e.setClientEscMenuOptions({
                crouchIsToggle: mm
              })
            },
            circleInfoText: mm("settingsMenu:crouchToggleInfo")
          }), (0, Am.jsx)(bm.e, {
            label: mm("settingsMenu:hideUiToggle"),
            checked: Qm.hideUiIsToggle,
            onClick: mm => {
              ym.e.setClientEscMenuOptions({
                hideUiIsToggle: mm
              })
            },
            circleInfoText: mm("settingsMenu:hideUiToggleInfo")
          })]
        }), (xm || tm) && (0, Am.jsx)(na, {}), !(0, em.isMobile)() && (0, Am.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Am.jsx)("div", {
            className: "SliderText",
            children: mm("settingsMenu:keyBindings")
          }), Om.f.map((xm => (0, Am.jsx)(ca, {
            title: mm(xm.name.translationKey, xm.name.params),
            defaultOpen: Om.i.has(xm.id),
            children: xm.actions.map((mm => (0, Am.jsx)(Ka, {
              noaAction: mm,
              forceUpdate: um,
              clashesWith: xm.clashesWith,
              showPadGlyph: tm
            }, mm)))
          }, xm.name.translationKey))), (0, Am.jsx)(Km.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Om.H)(), um()
            },
            children: mm("controls:resetBindings")
          })]
        })]
      })
    }

    function ca(mm) {
      let {
        title: xm,
        defaultOpen: Qm,
        children: am
      } = mm;
      const [Om, nm] = (0, Xm.useState)(Qm);
      return (0, Am.jsxs)("div", {
        className: Ym()("ControlsSection", {
          Collapsed: !Om
        }),
        children: [(0, Am.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            nm(!Om)
          },
          children: [(0, Am.jsx)("div", {
            className: "ControlsSectionTitle",
            children: xm
          }), (0, Am.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Om && (0, Am.jsx)("div", {
          className: "ControlsSectionRows",
          children: am
        })]
      })
    }

    function Ka(mm) {
      let {
        noaAction: xm,
        forceUpdate: Qm,
        clashesWith: gm,
        showPadGlyph: ym
      } = mm;
      const {
        t: em
      } = (0, am.A)(), Fm = (0, um.d)(xm), [bm, Vm] = (0, Xm.useState)(!1), [Pm, tm] = (0, Xm.useState)("controls:clickToEnterNewBinding"), [Jm, Zm] = (0, Xm.useState)(null), [km, om] = (0, Xm.useState)(null), Sm = (0, Xm.useRef)(null);
      (0, Xm.useEffect)((() => {
        bm && Sm.current && Sm.current.focus()
      }), [bm]);
      const Tm = Om.t[xm].filter((mm => nm.l[mm]));
      let rm = null;
      const dm = [],
        sm = gm.flatMap((mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = Om.f.find((xm => xm.id === mm))) || void 0 === Qm ? void 0 : Qm.actions) && void 0 !== xm ? xm : []
        }));
      for (const am of sm) {
        if (am === xm) continue;
        const mm = Om.t[am];
        for (const xm of mm) Tm.includes(xm) && dm.push(em(Om.x[am].translationKey, Om.x[am].params))
      }
      dm.length > 0 && (rm = em("controls:sharedBindingsWarning") + " ", rm += dm.join(", "));
      const Gm = () => {
          Vm(!1), Zm(null), tm("controls:clickToEnterNewBinding"), om(null)
        },
        fm = () => "BindingInput_" + xm;
      return (0, Am.jsxs)(cm.e, {
        level: 3,
        surface: "panel",
        className: Ym()("ControlRow", {
          WarningBorder: null !== rm
        }),
        children: [(0, Am.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Am.jsxs)("div", {
            className: "ControlName",
            children: [em(Om.x[xm].translationKey, Om.x[xm].params), ym && Fm && (0, Am.jsx)(Dm.b, {
              glyph: Fm,
              className: "ControlPadGlyph"
            })]
          }), (0, Am.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Am.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Tm.map((mm => (0, Am.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Am.jsx)("div", {
                  children: (0, Om.k)(mm)
                }), (0, Am.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const am = (0, Om.z)(xm, mm);
                    am.isError() ? om(am.asError().message) : om(null), Qm()
                  },
                  children: "\xd7"
                })]
              }, mm))), !bm && (0, Am.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  Vm(!0), om(null)
                },
                children: (0, Am.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), bm && (0, Am.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Am.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Am.jsx)("div", {
                  className: "InputOverlay",
                  children: Jm ? (0, Om.k)(Jm) : (0, Am.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: em(Pm)
                  })
                }), (0, Am.jsx)("input", {
                  ref: Sm,
                  id: fm(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: mm => {
                    if ("Escape" === mm.code) return Gm(), mm.preventDefault(), void mm.stopPropagation();
                    const xm = mm.code;
                    nm.d.includes(xm) ? (om(null), Zm(xm)) : (om("controls:keyIsReserved"), Zm(null)), mm.preventDefault(), mm.stopPropagation()
                  },
                  onMouseDown: mm => {
                    const xm = "Mouse" + (mm.button + 1);
                    document.activeElement && document.activeElement.id === fm() ? nm.d.includes(xm) ? (om(null), Zm(xm)) : (om("controls:keyIsReserved"), Zm(null)) : tm("controls:enterNewBinding"), mm.stopPropagation()
                  },
                  onBlur: () => {
                    tm("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Am.jsx)(Km.f, {
                onPointerDown: mm => {
                  mm.preventDefault()
                },
                onClick: () => {
                  (0, Om.d)(xm, Jm), Qm(), Gm()
                },
                className: "ControlBindingAddButton",
                disabled: null === Jm,
                children: em("general:add")
              }), (0, Am.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  Gm()
                },
                children: "\xd7"
              })]
            }), km && (0, Am.jsx)("div", {
              className: "ControlBindingError",
              children: em(km)
            })]
          })]
        }), rm && (0, Am.jsx)("div", {
          className: "ControlRowWarning",
          children: rm
        })]
      })
    }
  },
  13702: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(54),
      Xm = Qm(1835),
      Om = Qm(1375);
    const nm = (0, am.forwardRef)((function(mm, xm) {
      let {
        icon: Qm,
        title: am,
        sub: nm,
        expanded: gm,
        onClick: Ym
      } = mm;
      return (0, Om.jsxs)("button", {
        ref: xm,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": gm,
        onClick: Ym,
        children: [(0, Om.jsx)(Xm.d, {
          name: Qm,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Om.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Om.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: am
          }), (0, Om.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: nm
          })]
        }), (0, Om.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13706: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1375);

    function nm(mm) {
      let {
        label: xm,
        value: Qm,
        swatches: am,
        customLabel: nm,
        onChange: gm
      } = mm;
      const Ym = !am.some((mm => mm.colour === Qm));
      return (0, Om.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Om.jsx)("div", {
          className: "SliderText",
          children: xm
        }), (0, Om.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": xm,
          children: [am.map((mm => (0, Om.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": mm.colour === Qm,
            "aria-label": mm.label,
            "data-pad-focusable": !0,
            className: Xm()("SettingsSwatch", {
              Selected: mm.colour === Qm
            }),
            style: {
              background: mm.colour
            },
            onClick: () => {
              gm(mm.colour)
            }
          }, mm.colour))), (0, Om.jsx)("label", {
            className: Xm()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Ym
            }),
            style: Ym ? {
              background: Qm
            } : void 0,
            title: nm,
            "data-pad-focusable": !0,
            children: (0, Om.jsx)("input", {
              type: "color",
              "aria-label": nm,
              value: Qm,
              onChange: mm => {
                gm(mm.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11133: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => um,
      g: () => km,
      h: () => Pm,
      l: () => Zm
    });
    var am = Qm(54),
      Xm = Qm(11136),
      Om = Qm(7469),
      nm = Qm(1809),
      gm = Qm(5911),
      Ym = Qm(1349),
      cm = Qm.n(Ym),
      Km = Qm(16),
      ym = Qm(2162),
      em = Qm(1805),
      Fm = Qm(2403),
      bm = Qm(11124),
      Vm = Qm(11161),
      Dm = Qm(1375);

    function um(mm) {
      let {
        label: xm,
        onClick: Qm,
        checked: am,
        circleInfoText: Xm,
        className: gm,
        disabled: Ym,
        note: Km
      } = mm;
      return (0, Dm.jsxs)("div", {
        "aria-disabled": Ym || void 0,
        "data-pad-focusable": !0,
        className: cm()("SettingBox CheckboxContainer", {
          [gm]: gm,
          SettingBoxDisabled: Ym
        }),
        onClick: () => {
          Ym || Qm(!am)
        },
        children: [(0, Dm.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Dm.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Dm.jsx)(Om.c, {
              className: "SettingsCheckbox",
              checked: am,
              disabled: Ym,
              onChange: () => {}
            })
          }), (0, Dm.jsxs)("div", {
            className: "CheckboxText",
            children: [xm, Xm && (0, Dm.jsx)("span", {
              onClick: mm => mm.stopPropagation(),
              children: (0, Dm.jsx)(nm.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Xm
              })
            })]
          })]
        }), Km && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: Km
        })]
      })
    }

    function Pm(mm) {
      let {
        name: xm,
        onChange: Qm,
        min: Xm,
        max: Om,
        step: gm,
        initValue: Ym,
        circleInfoText: Km,
        format: ym,
        formatLabel: em = ym,
        className: Fm,
        padStep: bm,
        disabled: Vm = !1,
        selectableMax: um,
        cappedNote: Pm,
        cappedNoteOnPush: tm = !1,
        note: Jm,
        onChangeComplete: Zm,
        labelAction: km
      } = mm;
      const [om, Sm] = (0, am.useState)(Ym), Tm = (0, am.useRef)(Ym), [rm, dm] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        Ym !== Tm.current && dm(!1), Tm.current = Ym, Sm(Ym)
      }), [Ym]), (0, am.useEffect)((() => {
        dm(!1)
      }), [um]);
      const sm = void 0 !== um && um < Om,
        Gm = sm ? {
          "--slider-selectable": (um - Xm) / (Om - Xm)
        } : void 0,
        fm = sm && Pm && (!tm || rm) ? Pm : Jm,
        hm = (0, Dm.jsxs)("div", {
          className: "SliderText",
          children: [`${xm}: ${em?em(om):om}`, Km && (0, Dm.jsx)(nm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Km
          })]
        });
      return (0, Dm.jsxs)("div", {
        className: cm()("SettingBox SettingsSliderDiv", {
          [Fm]: Fm,
          SettingBoxDisabled: Vm,
          SliderCapped: sm
        }),
        style: Gm,
        children: [void 0 === km && hm, void 0 !== km && (0, Dm.jsxs)("div", {
          className: "SliderHeader",
          children: [hm, km]
        }), (0, Dm.jsx)("div", {
          className: "SliderDiv",
          children: (0, Dm.jsx)(Am, {
            value: om,
            min: Xm,
            max: Om,
            step: gm,
            onChange: mm => {
              if (sm && mm > um && dm(!0), sm && mm >= um && om === um) return;
              const xm = sm ? Math.min(mm, um) : mm;
              sm && xm < um && dm(!1), Tm.current = xm, Sm(xm), Qm(xm)
            },
            onChangeComplete: Zm && (() => {
              Zm(Tm.current)
            }),
            format: ym,
            padStep: bm,
            disabled: Vm
          })
        }), fm && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: fm
        })]
      })
    }
    const tm = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Jm(mm) {
      var xm;
      return (null !== (xm = String(mm).split(".")[1]) && void 0 !== xm ? xm : "").length
    }

    function Am(mm) {
      let {
        value: xm,
        min: Qm,
        max: Om,
        step: nm,
        onChange: gm,
        orientation: Ym,
        reverse: cm,
        setIsChanging: Km,
        tooltip: ym,
        labels: em,
        handleLabel: Fm,
        format: um,
        onChangeStart: Pm,
        onChangeComplete: Am,
        padStep: Zm,
        disabled: km = !1
      } = mm;
      const om = (0, am.useRef)(null),
        Sm = (0, am.useRef)(null);
      (0, am.useLayoutEffect)((() => {
        var mm, xm, Qm;
        const am = null !== (mm = null === (xm = om.current) || void 0 === xm ? void 0 : xm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
        null === am || void 0 === am || am.setAttribute("data-pad-slider", ""), null === am || void 0 === am || am.setAttribute("data-pad-focusable", ""), null === am || void 0 === am || null === (Qm = am.querySelector(".rangeslider__handle")) || void 0 === Qm || Qm.setAttribute("data-pad-slider-handle", ""), Sm.current = am
      }), []), (0, am.useLayoutEffect)((() => {
        var mm, xm;
        km ? null === (mm = Sm.current) || void 0 === mm || mm.setAttribute("aria-disabled", "true") : null === (xm = Sm.current) || void 0 === xm || xm.removeAttribute("aria-disabled")
      }), [km]);
      const Tm = Math.max(Jm(nm), Jm(Qm)),
        rm = mm => {
          if (mm >= Om) return Om;
          if (mm <= Qm) return Qm;
          const xm = Number((Math.round((mm - Qm) / nm) * nm + Qm).toFixed(Tm));
          return Math.min(Om, Math.max(Qm, xm))
        },
        dm = (0, am.useRef)(Am);
      dm.current = Am, (0, am.useEffect)((() => {
        const mm = om.current;
        if (!mm) return;
        const xm = mm => {
          var xm;
          tm.has(mm.key) && (null === (xm = dm.current) || void 0 === xm || xm.call(dm))
        };
        return mm.addEventListener("keyup", xm), () => {
          mm.removeEventListener("keyup", xm)
        }
      }), []);
      const sm = (0, am.useRef)(null),
        Gm = (0, am.useRef)((() => {}));
      Gm.current = () => {
        null === Km || void 0 === Km || Km(!1), null === Am || void 0 === Am || Am()
      }, (0, am.useLayoutEffect)((() => {
        const mm = sm.current,
          xm = om.current;
        let Qm = !1;
        const am = () => {
            mm.state.active && mm.handleEnd()
          },
          Xm = mm => {
            Qm = Array.from(mm.touches).some((mm => mm.target instanceof Node && xm.contains(mm.target))), "touchcancel" !== mm.type || Qm || am()
          },
          Om = () => {
            Qm || document.hasFocus() || am()
          },
          nm = mm => {
            Qm || mm.buttons !== 1 << [0, 2, 1][mm.button] || am()
          };
        return xm.addEventListener("touchstart", Xm, !0), xm.addEventListener("touchend", Xm, !0), xm.addEventListener("touchcancel", Xm, !0), window.addEventListener("blur", Om), document.addEventListener("mousedown", nm, !0), () => {
          xm.removeEventListener("touchstart", Xm, !0), xm.removeEventListener("touchend", Xm, !0), xm.removeEventListener("touchcancel", Xm, !0), window.removeEventListener("blur", Om), document.removeEventListener("mousedown", nm, !0), document.removeEventListener("mousemove", mm.handleDrag), document.removeEventListener("mouseup", mm.handleEnd), mm.state.active && Gm.current()
        }
      }), []);
      const fm = (0, am.useRef)(!1);
      return (0, bm.f)(Sm, {
        adjust: mm => {
          if (km) return;
          const am = null !== Zm && void 0 !== Zm ? Zm : Math.max(nm, Math.round((Om - Qm) / 20 / nm) * nm),
            Xm = rm(xm + mm * am * (cm ? -1 : 1));
          Xm !== xm && (null === Pm || void 0 === Pm || Pm(), gm(Xm), null === Am || void 0 === Am || Am())
        },
        setFraction: mm => {
          if (km) return;
          const am = rm(Qm + (cm ? 1 - mm : mm) * (Om - Qm));
          am !== xm && (fm.current || (fm.current = !0, null === Pm || void 0 === Pm || Pm()), gm(am))
        },
        endDrag: () => {
          fm.current && (fm.current = !1, null === Am || void 0 === Am || Am())
        }
      }), (0, Dm.jsx)("div", {
        ref: om,
        style: {
          display: "contents"
        },
        ...Vm.c,
        children: (0, Dm.jsx)(Xm.b, {
          ref: sm,
          value: xm,
          min: Qm,
          max: Om,
          step: nm,
          onChange: (mm, xm) => {
            if ("keydown" !== xm.type) {
              if ("mousemove" === xm.type && 0 === xm.buttons) return void sm.current.handleEnd();
              if (sm.current.state.limit <= 0) return
            }
            gm(rm(mm))
          },
          orientation: Ym,
          reverse: cm,
          tooltip: ym,
          labels: em,
          handleLabel: Fm,
          format: um,
          onChangeStart: () => {
            null === Pm || void 0 === Pm || Pm(), null === Km || void 0 === Km || Km(!0)
          },
          onChangeComplete: () => {
            Gm.current()
          }
        })
      })
    }
    async function Zm() {
      const mm = em.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Km.e.get("gameState") || (0, ym.s)() ? "confirm" : "cancel"
      });
      !0 === await mm.getResult() && (0, Fm.reloadBloxd)()
    }

    function km(mm) {
      let {
        label: xm,
        options: Qm,
        value: am,
        onChange: Xm,
        circleInfoText: Om,
        note: Ym
      } = mm;
      return (0, Dm.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Dm.jsxs)("div", {
          className: "SliderText",
          children: [xm, Om && (0, Dm.jsx)(nm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Om
          })]
        }), (0, Dm.jsx)(gm.d, {
          ariaLabel: xm,
          options: Qm,
          value: am,
          onChange: Xm
        }), Ym && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: Ym
        })]
      })
    }
  },
  13436: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um,
      e: () => Dm,
      i: () => Km,
      j: () => Pm,
      m: () => tm,
      o: () => em
    });
    var am = Qm(2282),
      Xm = Qm(1557);
    const Om = mm => mm >= 56320 && mm <= 57343,
      nm = mm => mm >= 55296 && mm <= 56319,
      gm = (mm, xm) => xm >= 2 && Om(mm.charCodeAt(xm - 1)) && nm(mm.charCodeAt(xm - 2)) ? xm - 2 : Math.max(0, xm - 1),
      Ym = (mm, xm) => {
        let Qm;
        var am, Xm;
        return Qm = mm.start !== mm.end ? xm < 0 ? mm.start : mm.end : xm < 0 ? gm(mm.value, mm.start) : (am = mm.value, (Xm = mm.start) + 1 < am.length && nm(am.charCodeAt(Xm)) && Om(am.charCodeAt(Xm + 1)) ? Xm + 2 : Math.min(am.length, Xm + 1)), {
          value: mm.value,
          start: Qm,
          end: Qm
        }
      },
      cm = ["text", "search", "url", "email", "tel", "password", "number"],
      Km = mm => !(!(0, Xm.f)(mm) || mm.isContentEditable || mm.hasAttribute("data-pad-no-osk")) && (mm instanceof HTMLTextAreaElement || mm instanceof HTMLInputElement && cm.includes(mm.type)),
      ym = mm => null !== mm.selectionStart,
      em = mm => {
        var xm, Qm;
        const {
          value: am
        } = mm;
        return {
          value: am,
          start: null !== (xm = mm.selectionStart) && void 0 !== xm ? xm : am.length,
          end: null !== (Qm = mm.selectionEnd) && void 0 !== Qm ? Qm : am.length
        }
      },
      Fm = (mm, xm, Qm) => {
        if (mm.readOnly) return;
        const Xm = mm instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Xm, "value").set.call(mm, xm.value), ym(mm) && mm.setSelectionRange(xm.start, xm.end), (0, am.g)(mm, new InputEvent("input", {
          bubbles: !0,
          inputType: Qm
        }))
      };
    let bm = !1;
    const Vm = (mm, xm) => !!document.execCommand(mm, !1, xm) || (bm || (bm = !0, console.warn(`execCommand("${mm}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Dm = (mm, xm) => {
        Vm("insertText", xm) || Fm(mm, function(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const am = mm.value.slice(0, mm.start),
            Xm = mm.value.slice(mm.end);
          let Om = Qm < 0 ? xm.length : Math.max(0, Qm - am.length - Xm.length);
          Om > 0 && Om < xm.length && nm(xm.charCodeAt(Om - 1)) && Om--;
          const gm = xm.slice(0, Om),
            Ym = am.length + gm.length;
          return {
            value: am + gm + Xm,
            start: Ym,
            end: Ym
          }
        }(em(mm), xm, mm.maxLength), "insertText")
      },
      um = mm => {
        Vm("delete") || Fm(mm, (mm => {
          const xm = mm.start === mm.end ? gm(mm.value, mm.start) : mm.start;
          return {
            value: mm.value.slice(0, xm) + mm.value.slice(mm.end),
            start: xm,
            end: xm
          }
        })(em(mm)), "deleteContentBackward")
      },
      Pm = (mm, xm) => {
        if (!ym(mm)) return;
        const Qm = Ym(em(mm), xm);
        mm.setSelectionRange(Qm.start, Qm.end)
      },
      tm = mm => {
        ym(mm) && 0 === mm.selectionStart && 0 === mm.selectionEnd && mm.setSelectionRange(mm.value.length, mm.value.length)
      }
  },
  13660: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      c: () => Om,
      d: () => nm,
      g: () => Xm,
      h: () => gm
    });
    var am = Qm(2733);
    const Xm = "controllerPadShopOpen",
      Om = mm => am.q.includes(mm),
      nm = mm => Object.values(mm).some((mm => !1 !== mm.canBuy && !mm.isRewardedAd)),
      gm = (mm, xm, Qm) => {
        var am, Xm, nm, gm;
        const Ym = mm.filter((mm => !Om(mm))),
          cm = null !== xm && mm.includes(xm) ? xm : null;
        return null !== cm && !Om(cm) && Qm(cm) ? cm : null !== (am = null !== (Xm = null !== (nm = null !== (gm = Ym.find(Qm)) && void 0 !== gm ? gm : Ym[0]) && void 0 !== nm ? nm : cm) && void 0 !== Xm ? Xm : mm[0]) && void 0 !== am ? am : null
      },
      Ym = mm => mm.userInput || mm.isRewardedAd || "boolean" === typeof mm.isSelected ? null : JSON.stringify([mm.image, mm.cost, mm.currency, mm.amount, mm.customTitle, mm.buyButtonText, mm.description, mm.canBuy])
  },
  13678: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      e: () => Km
    });
    var am = Qm(54),
      Xm = Qm(1920),
      Om = Qm(2686),
      nm = Qm(1872),
      gm = Qm(1896),
      Ym = Qm(1375);
    const cm = () => {
        const mm = (0, nm.o)();
        if ((0, am.useEffect)((() => {
            (0, nm.h)()
          }), []), !mm) return null;
        const {
          ControllerCategory: xm
        } = mm;
        return (0, Ym.jsx)(gm.e, {
          children: (0, Ym.jsx)(xm, {})
        })
      },
      Km = () => {
        var mm;
        const xm = (0, nm.o)(),
          [, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
        return (0, Xm.d)(Om.d, Qm), null !== (mm = null === xm || void 0 === xm ? void 0 : xm.hasActivePad()) && void 0 !== mm && mm
      }
  },
  13422: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => rm,
      F: () => km,
      H: () => om,
      L: () => um,
      N: () => cm,
      P: () => ym,
      d: () => Pm,
      f: () => Tm,
      i: () => Zm,
      k: () => Am,
      m: () => Vm,
      o: () => Dm,
      p: () => Fm,
      t: () => bm,
      x: () => Sm,
      z: () => Km
    });
    var am = Qm(23),
      Xm = Qm(2282),
      Om = Qm(13427),
      nm = Qm(13436),
      gm = Qm(3300),
      Ym = Qm(2299);
    const cm = mm => (0, nm.i)(mm),
      Km = mm => {
        const xm = mm.getBoundingClientRect();
        return {
          x: xm.left + xm.width / 2,
          y: xm.top + xm.height / 2
        }
      },
      ym = (mm, xm, Qm) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: mm.x,
        clientY: mm.y,
        screenX: mm.x,
        screenY: mm.y,
        button: xm,
        buttons: Qm,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      em = (mm, xm) => {
        (0, Xm.g)(mm, xm)
      },
      Fm = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const am = 0 === Qm ? 1 : 2;
        em(mm, new PointerEvent("pointerdown", ym(xm, Qm, am))), em(mm, new MouseEvent("mousedown", ym(xm, Qm, am)))
      },
      bm = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        em(mm, new PointerEvent("pointerup", ym(xm, Qm, 0))), em(mm, new MouseEvent("mouseup", ym(xm, Qm, 0)))
      },
      Vm = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Fm(mm, xm, Qm), bm(mm, xm, Qm), em(mm, 0 === Qm ? new MouseEvent("click", ym(xm, 0, 0)) : new MouseEvent("contextmenu", ym(xm, 2, 0)))
      },
      Dm = function(mm, xm, Qm) {
        let {
          leaveBelow: am = null,
          enterBelow: Xm = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (mm !== xm) {
          if (null !== mm && void 0 !== mm && mm.isConnected) {
            const Xm = {
              ...ym(Qm, 0, 0),
              relatedTarget: xm
            };
            em(mm, new PointerEvent("pointerout", Xm)), em(mm, new MouseEvent("mouseout", Xm));
            const Om = mm => !!xm && mm.contains(xm) || !!am && mm.contains(am);
            for (let xm = mm; xm && !Om(xm); xm = xm.parentElement) em(xm, new PointerEvent("pointerleave", {
              ...Xm,
              bubbles: !1
            })), em(xm, new MouseEvent("mouseleave", {
              ...Xm,
              bubbles: !1
            }))
          }
          if (xm) {
            const am = {
              ...ym(Qm, 0, 0),
              relatedTarget: mm
            };
            em(xm, new PointerEvent("pointerover", am)), em(xm, new MouseEvent("mouseover", am));
            const Om = [],
              nm = xm => !(null === mm || void 0 === mm || !mm.isConnected) && xm.contains(mm) || !!Xm && xm.contains(Xm);
            for (let mm = xm; mm && !nm(mm); mm = mm.parentElement) Om.push(mm);
            for (const mm of Om.reverse()) em(mm, new PointerEvent("pointerenter", {
              ...am,
              bubbles: !1
            })), em(mm, new MouseEvent("mouseenter", {
              ...am,
              bubbles: !1
            }));
            em(xm, new PointerEvent("pointermove", ym(Qm, 0, 0))), em(xm, new MouseEvent("mousemove", ym(Qm, 0, 0)))
          }
        } else xm && (em(xm, new PointerEvent("pointermove", ym(Qm, 0, 0))), em(xm, new MouseEvent("mousemove", ym(Qm, 0, 0))))
      },
      um = mm => {
        am.k.LK(Om.c, mm)
      },
      Pm = mm => {
        if (cm(mm)) return void um(mm);
        const xm = mm.hasAttribute("data-pad-focusable") ? mm.querySelector("a[href]") : null,
          Qm = null !== xm && void 0 !== xm ? xm : mm;
        Vm(Qm, Km(Qm))
      },
      tm = ".Dropdown-root.is-open",
      Jm = mm => {
        const xm = mm.querySelector(".Dropdown-control");
        return (0, Ym.g)((() => {
          Pm(xm)
        })), xm
      },
      Am = mm => {
        var xm;
        const Qm = null !== (xm = mm.closest(tm)) && void 0 !== xm ? xm : mm.querySelector(tm);
        return Qm ? Jm(Qm) : null
      },
      Zm = mm => {
        for (const xm of document.querySelectorAll(tm)) xm.contains(mm) || Jm(xm)
      },
      km = mm => null !== mm.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      om = mm => {
        const xm = mm ? document.elementFromPoint(mm.x, mm.y) : null;
        return !(null === xm || void 0 === xm || !xm.closest("[data-pad-repeat]"))
      },
      Sm = mm => {
        var xm;
        return null !== (xm = [...mm.querySelectorAll("[data-pad-back]")].find(gm.q)) && void 0 !== xm ? xm : null
      },
      Tm = mm => {
        const xm = Sm(mm);
        return !!xm && (Pm(xm), !0)
      },
      rm = mm => {
        var xm, Qm, am, Xm;
        return null !== (xm = null !== (Qm = null !== (am = mm.getAttribute("data-pad-key")) && void 0 !== am ? am : mm.getAttribute("href")) && void 0 !== Qm ? Qm : null === (Xm = mm.querySelector("a[href]")) || void 0 === Xm ? void 0 : Xm.getAttribute("href")) && void 0 !== xm ? xm : null
      }
  },
  11124: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => nm
    });
    var am = Qm(54);
    const Xm = new WeakMap,
      Om = mm => {
        var xm;
        const Qm = mm.closest("[data-pad-slider]");
        return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
      },
      nm = (mm, xm) => {
        const Qm = (0, am.useRef)(xm);
        Qm.current = xm, (0, am.useEffect)((() => {
          if (mm.current) return ((mm, xm) => (Xm.set(mm, xm), () => {
            Xm.get(mm) === xm && Xm.delete(mm)
          }))(mm.current, {
            adjust: mm => {
              Qm.current.adjust(mm)
            },
            setFraction: mm => {
              Qm.current.setFraction(mm)
            },
            endDrag: () => {
              Qm.current.endDrag()
            }
          })
        }), [mm])
      }
  },
  13619: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Xm
    });
    let am = null;

    function Xm() {
      am = performance.now()
    }

    function Om() {
      return am
    }
  },
  13691: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      g: () => nm,
      i: () => gm,
      k: () => Ym
    });
    var am = Qm(23);
    const Xm = "touchSprintChanged";
    let Om = !0;

    function nm() {
      return Om
    }

    function gm(mm) {
      mm !== Om && (Om = mm, am.k.LK(Xm, mm))
    }

    function Ym(mm, xm) {
      return null !== mm && null !== xm && mm > xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
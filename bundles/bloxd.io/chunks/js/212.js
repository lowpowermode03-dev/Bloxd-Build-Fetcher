export const id = 212;
export const ids = [212];
export const modules = {
  13675: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(14),
      Kw = xw(1567),
      ow = xw(11044),
      vw = xw(1446);

    function Ow(ww) {
      let {
        note: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), {
        clientEscMenuOptions: Ow
      } = (0, sw.o)(["clientEscMenuOptions"]);
      return (0, vw.jsx)(ow.d, {
        label: xw("touchSettings:actionButtons"),
        checked: Ow.touchActionButtons,
        onClick: ww => {
          sw.c.setClientEscMenuOptions({
            touchActionButtons: ww
          })
        },
        circleInfoText: xw("touchSettings:actionButtonsInfo"),
        note: dw
      })
    }
  },
  13660: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bs,
      g: () => Hs
    });
    var sw = xw(1567),
      Kw = xw(66),
      ow = xw(2805),
      vw = xw(2807),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(1649),
      Cw = xw(2053),
      Hw = xw(14),
      bw = xw(106),
      mw = xw(836),
      Dw = xw(11044),
      Yw = xw(4993),
      tw = xw(2813),
      Mw = xw(2821),
      nw = xw(13666),
      Vw = xw(13675),
      Iw = xw(486),
      Nw = xw(1446);
    const Pw = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function yw() {
      const {
        t: ww
      } = (0, sw.I)(), {
        joystickMode: dw,
        touchSpeedCurve: xw,
        autorun: Kw,
        jumpLock: ow,
        touchEdgeGuard: vw
      } = (0, Hw.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Nw.jsxs)(Nw.Fragment, {
        children: [(0, Nw.jsx)(Dw.g, {
          label: ww("settingsMenu:joystick"),
          options: Iw.ec.map((dw => ({
            value: dw,
            label: ww(Pw[dw])
          }))),
          value: dw,
          onChange: ww => {
            Hw.c.setClientEscMenuOptions({
              joystickMode: ww
            })
          },
          circleInfoText: ww("settingsMenu:joystickInfo")
        }), (0, Nw.jsx)(Dw.d, {
          label: ww("settingsMenu:preciseWalking"),
          checked: xw,
          onClick: ww => {
            Hw.c.setClientEscMenuOptions({
              touchSpeedCurve: ww
            })
          },
          circleInfoText: ww("settingsMenu:preciseWalkingInfo")
        }), (0, Nw.jsx)(Dw.d, {
          label: ww("settingsMenu:autoRun"),
          checked: Kw,
          onClick: ww => {
            Hw.c.setClientEscMenuOptions({
              autorun: ww
            })
          },
          circleInfoText: ww("settingsMenu:autoRunInfo")
        }), (0, Nw.jsx)(Dw.d, {
          label: ww("settingsMenu:jumpLock"),
          checked: ow,
          onClick: ww => {
            Hw.c.setClientEscMenuOptions({
              jumpLock: ww
            })
          },
          circleInfoText: ww("settingsMenu:jumpLockInfo")
        }), (0, Nw.jsx)(Dw.d, {
          label: ww("touchSettings:stopAtEdges"),
          checked: vw,
          onClick: ww => {
            Hw.c.setClientEscMenuOptions({
              touchEdgeGuard: ww
            })
          },
          circleInfoText: ww("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var Ew = xw(2073),
      fw = xw(13681),
      Jw = xw(5060),
      pw = xw(5123);

    function Tw() {
      const {
        t: ww
      } = (0, sw.I)(), {
        gameState: dw
      } = (0, Hw.o)(["gameState"]), xw = (0, fw.k)((0, Yw.l)("runningSpeed"), (0, Yw.l)("walkingSpeed")), Kw = !(0, Jw.A)((0, pw.h)().hudElements, "sprint");
      return "inGame" !== dw || xw ? (0, Nw.jsx)(Dw.d, {
        label: ww("touchSettings:sprintKey"),
        checked: Kw,
        onClick: ww => {
          (0, Jw.gb)("sprint", !ww), (0, Ew.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ww ? "show" : "hide"
          })
        },
        circleInfoText: ww("touchSettings:sprintKeyInfo")
      }) : null
    }
    var Uw = xw(13685);

    function iw() {
      const {
        t: ww
      } = (0, sw.I)(), {
        clientEscMenuOptions: dw
      } = (0, Hw.o)(["clientEscMenuOptions"]);
      return (0, Uw.e)() ? (0, Nw.jsx)(Dw.d, {
        label: ww("settingsMenu:vibration"),
        checked: dw.vibration,
        onClick: ww => {
          Hw.c.setClientEscMenuOptions({
            vibration: ww
          })
        },
        circleInfoText: ww("settingsMenu:vibrationInfo")
      }) : null
    }
    var aw = xw(77),
      Aw = xw(13689),
      jw = xw(1943),
      hw = xw(1904),
      qw = xw(1985),
      uw = xw(8338);

    function rw(ww) {
      let {
        className: dw,
        keepPlace: xw
      } = ww;
      return xw ? (0, Nw.jsx)("div", {
        className: Ww()(dw, "Placeholder")
      }) : null
    }

    function lw(ww) {
      let {
        id: dw,
        elements: xw,
        actionButtons: Kw,
        keyNames: ow,
        className: vw,
        keepPlace: Ow,
        onHidden: Ww
      } = ww;
      const {
        t: Sw
      } = (0, sw.I)();
      if (!uw.h[dw].hide) return (0, Nw.jsx)(rw, {
        className: vw,
        keepPlace: Ow
      });
      const Hw = (0, Jw.A)(xw, dw);
      return (0, Nw.jsx)(Cw.Y, {
        className: vw,
        ariaLabel: Sw(Hw ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, uw.v)(dw, Kw, Sw, ow)
        }),
        pressed: !Hw,
        onClick: () => {
          Ww(dw, !Hw)
        },
        children: (0, Nw.jsx)(jw.b, {
          name: Hw ? "eye-slash" : "eye"
        })
      })
    }

    function kw(ww) {
      var dw, xw;
      let {
        id: Kw,
        elements: ow,
        actionButtons: vw,
        keyNames: Ow,
        className: Ww,
        keepPlace: Sw,
        onlyWhenMoved: Hw,
        locked: bw,
        sizeOnly: mw = !1,
        onReset: Dw
      } = ww;
      const {
        t: Yw
      } = (0, sw.I)(), tw = mw ? 1 === (null !== (dw = null === (xw = ow[Kw]) || void 0 === xw ? void 0 : xw[2]) && void 0 !== dw ? dw : 1) : (0, Jw.Q)(ow[Kw]);
      return Hw && tw ? (0, Nw.jsx)(rw, {
        className: Ww,
        keepPlace: Sw
      }) : (0, Nw.jsx)(Cw.Y, {
        className: Ww,
        disabled: tw || bw,
        ariaLabel: Yw("hudLayout:resetElement", {
          name: (0, uw.v)(Kw, vw, Yw, Ow)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Kw
        },
        onClick: ww => {
          Hw && zw(ww.currentTarget), Dw(Kw)
        },
        children: (0, Nw.jsx)(jw.b, {
          name: "rotate-left"
        })
      })
    }

    function Qw(ww) {
      let {
        id: dw,
        actionButtons: xw,
        keyNames: Kw,
        className: ow,
        keepPlace: vw,
        locked: Ow,
        lockable: Ww,
        onLocked: Sw
      } = ww;
      const {
        t: Hw
      } = (0, sw.I)();
      return Ww || Ow ? (0, Nw.jsx)(Cw.Y, {
        className: ow,
        ariaLabel: Hw(Ow ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, uw.v)(dw, xw, Hw, Kw)
        }),
        pressed: Ow,
        active: Ow,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Ow?"unlock":"lock"}:${dw}`
        },
        onClick: () => {
          Sw(dw, !Ow)
        },
        children: (0, Nw.jsx)(jw.b, {
          name: Ow ? "lock" : "lock-open"
        })
      }) : (0, Nw.jsx)(rw, {
        className: ow,
        keepPlace: vw
      })
    }

    function Rw(ww) {
      let {
        className: dw,
        open: xw,
        name: Kw,
        onToggle: ow
      } = ww;
      const {
        t: vw
      } = (0, sw.I)();
      return (0, Nw.jsx)(Cw.Y, {
        className: dw,
        ariaLabel: vw(xw ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Kw
        }),
        pressed: xw,
        analyticsClick: {
          id: "hud_layout.children",
          value: xw ? "close" : "open"
        },
        onClick: () => {
          ow(!xw)
        },
        children: (0, Nw.jsx)(jw.b, {
          name: xw ? "angle-up" : "angle-down"
        })
      })
    }

    function zw(ww) {
      const dw = ww.closest("[data-hud-row]"),
        xw = null === dw || void 0 === dw ? void 0 : dw.querySelector(".HudElementRowName");
      dw && xw && function(ww, dw) {
        var xw;
        ww.contains(document.activeElement) && dw.focus({
          preventScroll: !0
        }), null === (xw = (0, qw.g)()) || void 0 === xw || xw.handOverPadFocus(ww, dw)
      }(dw, xw)
    }

    function ew() {
      const {
        t: ww
      } = (0, sw.I)();
      return (0, Nw.jsx)(Cw.Y, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ww => {
          zw(ww.currentTarget), Hw.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ww("hudLayout:fixJoystick")
      })
    }
    var Gw = xw(1664),
      Fw = xw(5716),
      Zw = xw(6307),
      Xw = xw(8321),
      Bw = xw(8331);
    const Lw = 1.65,
      gw = .68,
      wd = 1,
      dd = 14,
      xd = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      sd = 5,
      Kd = ["Above", "Below", "Left", "Right"],
      od = (ww, dw) => ww.left <= dw.left && ww.top <= dw.top && ww.right >= dw.right && ww.bottom >= dw.bottom;
    var vd = xw(5114),
      Od = xw(5132),
      Wd = xw(6703),
      Sd = xw(161),
      Cd = xw(2059),
      Hd = xw(8329),
      bd = xw(5054);
    const md = ww => ({
      [uw.g]: ww
    });

    function Dd(ww) {
      let {
        id: dw,
        slot: xw,
        icon: sw,
        label: ow,
        hidden: vw,
        className: Ow,
        face: Sw
      } = ww;
      const Cw = (0, Kw.useRef)(null);
      return (0, Kw.useLayoutEffect)((() => {
        Sw && Cw.current && (0, Hd.h)(Cw.current, Sw)
      }), [Sw]), (0, Nw.jsxs)("div", {
        className: Ww()("TouchKeyHit", `TouchSlot${xw}`, Ow, {
          HudPreviewGhost: vw.has(dw)
        }),
        ...md(dw),
        children: [Sw && (0, Nw.jsx)("div", {
          ref: Cw,
          className: Ww()("TouchKey", {
            Labelled: Sw.classList.contains("Labelled")
          })
        }), !Sw && (0, Nw.jsxs)("div", {
          className: Ww()("TouchKey", {
            Labelled: void 0 !== ow
          }),
          children: [sw && (0, Nw.jsx)(jw.b, {
            name: sw
          }), void 0 !== ow && (0, Nw.jsx)("span", {
            className: "TouchKeyLabel",
            children: ow
          })]
        })]
      })
    }

    function Yd(ww) {
      let {
        item: dw,
        selected: xw
      } = ww;
      const sw = (0, Kw.useRef)(null);
      return (0, Kw.useLayoutEffect)((() => {
        sw.current && (0, Hd.h)(sw.current, dw)
      }), [dw]), (0, Nw.jsx)("div", {
        ref: sw,
        className: Ww()("InvenItem", {
          Selected: xw
        })
      })
    }
    const td = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function cd(ww) {
      let {
        id: dw,
        hidden: xw,
        parked: sw,
        unslotted: Kw
      } = ww;
      return (0, Nw.jsx)("div", {
        className: Ww()("TopRightIcon", Od.r[dw], {
          HudPreviewGhost: xw.has(dw),
          [vd.e]: void 0 !== sw,
          [vd.f]: Kw
        }),
        style: void 0 === sw ? void 0 : {
          "--parked": sw
        },
        children: (0, Nw.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...md(dw),
          children: (0, Nw.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Nw.jsx)(jw.b, {
              name: td[dw]
            })
          })
        })
      })
    }

    function Md(ww) {
      let {
        portraitPhone: dw,
        hidden: xw,
        moved: sw
      } = ww;
      const Kw = [...Jw.K].reverse(),
        ow = Kw.filter((ww => xw.has(ww) && !sw.has(ww))),
        vw = (0, bd.c)();
      return (0, Nw.jsx)("div", {
        className: Ww()("TopRightIcons TouchInGame", {
          Column: dw
        }),
        children: Kw.map((ww => {
          const dw = ow.indexOf(ww);
          return [(0, Nw.jsx)(cd, {
            id: ww,
            hidden: xw,
            parked: dw < 0 ? void 0 : dw,
            unslotted: xw.has(ww) && sw.has(ww)
          }, ww), "settings" === ww && vw && (0, Nw.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Nw.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Nw.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Nw.jsx)(jw.b, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function nd(ww) {
      let {
        social: dw,
        hidden: xw,
        moved: sw
      } = ww;
      const Kw = Jw.$.filter((ww => dw || "social" !== ww)),
        ow = Kw.filter((ww => xw.has(ww) && !sw.has(ww)));
      return (0, Nw.jsx)("div", {
        className: "LeftMenuButtons",
        ...md("menuRow"),
        children: Kw.map((ww => {
          const dw = ow.indexOf(ww);
          return (0, Nw.jsxs)("div", {
            className: Ww()("SecondaryButton LeftMenuButton", Od.r[ww], {
              HudPreviewGhost: xw.has(ww),
              [vd.e]: dw >= 0
            }),
            style: dw < 0 ? void 0 : {
              "--parked": dw
            },
            ...md(ww),
            children: ["settings" === ww && (0, Nw.jsx)(Cd.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== ww && (0, Nw.jsx)(jw.b, {
              name: td[ww]
            })]
          }, ww)
        }))
      })
    }

    function Vd() {
      return (0, Nw.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Nw.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Nw.jsx)("div", {
            className: "SocialBar",
            children: (0, Nw.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Nw.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Nw.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Nw.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Nw.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Nw.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Nw.jsx)(jw.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Nw.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Nw.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Nw.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Nw.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Nw.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Nw.jsx)(jw.b, {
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
    const Id = [{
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

    function Nd(ww) {
      let {
        ghost: dw
      } = ww;
      const {
        t: xw
      } = (0, sw.I)();
      return (0, Nw.jsx)("div", {
        className: Ww()("EffectInfosWrapper", {
          HudPreviewGhost: dw
        }),
        ...md("effects"),
        children: Id.map((ww => {
          let {
            icon: dw,
            labelKey: sw,
            level: Kw,
            leftMs: ow
          } = ww;
          return (0, Nw.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Nw.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Nw.jsx)(jw.b, {
                name: dw
              })
            }), (0, Nw.jsxs)("div", {
              className: Ww()("EffectInfoRightSide", {
                Untimed: null === ow
              }),
              children: [(0, Nw.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Nw.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: xw(sw)
                }), Kw > 1 && (0, Nw.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Sd.D)(Kw)
                })]
              }), null !== ow && (0, Nw.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Sd.Y)(ow)
              })]
            })]
          }, sw)
        }))
      })
    }
    var Pd = xw(7529),
      yd = xw(7265);
    const Ed = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      fd = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Jd = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      pd = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Td(ww) {
      let {
        presence: dw,
        portraitPhone: xw,
        hidden: Kw,
        actionButtons: ow,
        joystickFixed: vw,
        keysAbove: Ow,
        auraBar: Cw,
        moved: Hw,
        newHud: mw = !1
      } = ww;
      const {
        t: Dw
      } = (0, sw.I)(), {
        faces: Yw,
        items: tw
      } = dw, Mw = ww => ({
        HudPreviewGhost: (0, uw.G)(ww, mw).some((ww => Kw.has(ww)))
      }), nw = (0, Nw.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Nw.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Nw.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Nw.jsx)("div", {
          className: "InGameHeaderGameName",
          children: Dw("hudLayout:previewGameName")
        })]
      });
      return (0, Nw.jsxs)("div", {
        className: Ww()("InGameUi HudPreviewInGameUi", {
          [Pd.b]: mw
        }),
        children: [mw && (0, Nw.jsxs)("div", {
          className: yd.t,
          children: [nw, (0, Nw.jsx)(nd, {
            social: bw.featureFlags.useSocialFeatures,
            hidden: Kw,
            moved: Hw
          })]
        }), !mw && (0, Nw.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: nw
        }), (0, Nw.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Nw.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Nw.jsxs)("div", {
              className: Ww()("Chat", {
                MinTouchText: mw
              }),
              children: [(0, Nw.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Dw("hudLayout:previewChatLine"), Dw("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Dw("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ww => (0, Nw.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Nw.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Nw.jsx)("div", {
                      className: "IndividualText",
                      children: ww
                    })
                  })
                }, ww)))
              }), !mw && (0, Nw.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Nw.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Ww()("ChatIconWrapper SmallTextLight", Mw("chat")),
                  ...md("chat"),
                  children: (0, Nw.jsx)(jw.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Nw.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Nw.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Ww()("QuickChatIconWrapper SmallTextLight", Mw("quickChat")),
                    ...md("quickChat"),
                    children: (0, Nw.jsx)(jw.b, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !mw && (0, Nw.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Nw.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Nw.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Nw.jsx)("div", {
                className: "TopRightIconsContainer",
                ...md("menu"),
                children: (0, Nw.jsx)(Md, {
                  portraitPhone: xw,
                  hidden: Kw,
                  moved: Hw
                })
              })
            }), bw.featureFlags.useSocialFeatures && (0, Nw.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Nw.jsx)(Vd, {})
            })]
          })
        }), (0, Nw.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Nw.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Nw.jsxs)("div", {
            className: "TouchInteractKey",
            ...md("interact"),
            children: [(0, Nw.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Nw.jsx)(jw.b, {
                name: "hand-back-point-up"
              })
            }), (0, Nw.jsx)("div", {
              children: Dw("hudLayout:previewInteract")
            })]
          })
        }), (0, Nw.jsx)("div", {
          className: "BottomCentre",
          children: (0, Nw.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Nw.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Nw.jsx)(Nd, {
                ghost: Kw.has("effects")
              })
            }), (0, Nw.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Nw.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...md("hotbar"),
                children: (0, Nw.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Nw.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Nw.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Nw.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Nw.jsx)(jw.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Cw && (0, Nw.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Nw.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Nw.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Wd.e)("glint"),
                    alt: ""
                  }), (0, Nw.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Nw.jsx)(Sw.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Nw.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Nw.jsx)("div", {
                className: "HotBarRow",
                children: (0, Nw.jsx)("div", {
                  className: Ww()("HotBarContainer Touch", {
                    KeysAbove: Ow
                  }),
                  children: (0, Nw.jsxs)("div", {
                    className: "HotBar",
                    ...md("hotbar"),
                    children: [(0, Nw.jsxs)("div", {
                      className: Ww()("TouchInventoryKeys", {
                        NoAuraBar: !Cw
                      }),
                      children: [(0, Nw.jsx)("div", {
                        className: Ww()("TouchInventoryKey ShopKey", Mw("shop"), {
                          Hidden: !dw.shop
                        }),
                        ...md("shop"),
                        children: (0, Nw.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Nw.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Nw.jsx)(jw.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Nw.jsx)("div", {
                        className: Ww()("TouchInventoryKey BagKey", Mw("bag"), {
                          Hidden: !dw.bag
                        }),
                        ...md("bag"),
                        children: (0, Nw.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Nw.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Nw.jsx)(jw.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Nw.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== tw && tw.map(((ww, dw) => (0, Nw.jsx)(Yd, {
                        item: ww,
                        selected: ww.classList.contains("Selected")
                      }, dw))), null === tw && Jd.map((ww => {
                        const dw = pd[ww];
                        return (0, Nw.jsx)("div", {
                          className: Ww()("InvenItem", {
                            Selected: 0 === ww
                          }),
                          children: dw && (0, Nw.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Nw.jsx)(jw.b, {
                              name: dw
                            })
                          })
                        }, ww)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Nw.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Nw.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Yw && Hd.f.map((ww => {
                  const dw = Yw[ww];
                  return !dw && "U" === ww && ow && Yw.A ? (0, Nw.jsx)(Dd, {
                    id: "use",
                    slot: ww,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Kw
                  }, ww) : dw && (0, Nw.jsx)(Dd, {
                    id: Hd.c[ww],
                    slot: ww,
                    face: dw,
                    className: Ed[ww],
                    hidden: Kw
                  }, ww)
                })), (0, Hd.p)(dw, ow).map((ww => (0, Nw.jsx)(Dd, {
                  id: Hd.c[ww],
                  slot: ww,
                  icon: fd[ww].icon,
                  label: Dw(fd[ww].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Kw
                }, ww))), null === Yw && (0, Nw.jsxs)(Nw.Fragment, {
                  children: [(0, Nw.jsx)(Dd, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Kw
                  }), (0, Nw.jsx)(Dd, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Kw
                  }), ow && (0, Nw.jsxs)(Nw.Fragment, {
                    children: [(0, Nw.jsx)(Dd, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Kw
                    }), (0, Nw.jsx)(Dd, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Kw
                    })]
                  }), (0, Hd.g)(ow).map((ww => (0, Nw.jsx)(Dd, {
                    id: Hd.c[ww],
                    slot: ww,
                    icon: fd[ww].icon,
                    label: Dw(fd[ww].labelKey),
                    hidden: Kw
                  }, ww))), (0, Nw.jsx)(Dd, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Kw
                  }), (0, Nw.jsx)(Dd, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Kw
                  }), (0, Nw.jsx)(Dd, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Kw
                  })]
                })]
              })
            })]
          })
        }), (0, Nw.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Nw.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Nw.jsxs)("div", {
              className: Ww()("Joystick Resting HudPreviewJoystick", {
                Floating: !vw
              }),
              ...md("joystick"),
              children: [(0, Nw.jsx)("div", {
                className: "JoystickBase"
              }), (0, Nw.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), dw.sprint && (0, Nw.jsx)("div", {
            className: Ww()("TouchSprintHit", Mw("sprint"), {
              AtHome: !vw
            }),
            ...md("sprint"),
            children: (0, Nw.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Nw.jsx)(jw.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Ud = xw(1470),
      Ad = xw(7524),
      jd = xw(7531);
    const hd = "HudPreviewDoc",
      qd = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      ud = new Set([hd, ...Object.values(qd), ...Object.values(jd.d)]),
      rd = new Set(Jw.D.map(Od.E)),
      ld = new Set(Od.h),
      kd = 'style, link[rel="stylesheet"]';

    function Qd(ww, dw, xw, sw) {
      const Kw = new Map,
        ow = new Set,
        vw = new URL(ww.baseURI).origin,
        Ow = dw => {
          var xw;
          if ("LINK" !== dw.nodeName) return !0;
          const sw = null === (xw = dw.getAttribute("href")) || void 0 === xw ? void 0 : xw.trim();
          if (!sw) return !1;
          try {
            return new URL(sw, ww.baseURI).origin === vw
          } catch {
            return !1
          }
        };
      let Ww = null;
      const Sw = () => {
          Ww !== (0 === ow.size) && (Ww = 0 === ow.size, null === sw || void 0 === sw || sw(Ww))
        },
        Cw = ww => {
          const dw = ww.cloneNode(!0);
          if ("LINK" === dw.tagName) {
            ow.add(dw);
            const ww = () => {
              ow.delete(dw), Sw()
            };
            dw.addEventListener("load", ww), dw.addEventListener("error", ww), xw && dw.addEventListener("load", xw)
          }
          return dw
        },
        Hw = () => {
          const sw = function(ww) {
              const dw = [...ww.body.children].filter((ww => ww.matches(kd)));
              return [...ww.head.querySelectorAll(kd), ...dw]
            }(ww).filter(Ow),
            vw = new Set(sw);
          for (const [ww, dw] of Kw) vw.has(ww) || (dw.remove(), Kw.delete(ww), ow.delete(dw));
          let Ww = null;
          for (let ww = sw.length - 1; ww >= 0; ww--) {
            const ow = sw[ww];
            let vw = Kw.get(ow);
            vw ? "STYLE" === ow.tagName && vw.textContent !== ow.textContent && (vw.textContent = ow.textContent, null === xw || void 0 === xw || xw()) : (vw = Cw(ow), Kw.set(ow, vw), dw.head.insertBefore(vw, Ww)), Ww = vw
          }
          Sw()
        };
      Hw();
      const bw = new MutationObserver(Hw);
      return bw.observe(ww.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), bw.observe(ww.body, {
        childList: !0
      }), () => {
        bw.disconnect()
      }
    }

    function Rd(ww, dw, xw) {
      const sw = [...ww.documentElement.classList].filter((ww => !ud.has(ww) && !ld.has(ww))),
        Kw = [...dw.documentElement.classList].filter((ww => ld.has(ww))),
        ow = [hd, qd.hotbar, qd.hasShop, qd.hasBag, ...Object.values(jd.d)];
      "above" === xw ? ow.push(qd.keysAbove) : "bagOnly" === xw && ow.push(qd.bagOnly), dw.documentElement.className = [...sw, ...ow, ...Kw].join(" ")
    }
    const zd = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      ed = Object.values(jd.g);

    function Gd(ww, dw, xw, sw, Kw) {
      let ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const vw = (0, Jw.F)(xw, sw, "joystick"),
        Ow = (0, Od.I)((0, Od.T)(xw, sw, Kw), sw),
        Ww = Ow.classes.filter((ww => !rd.has(ww))),
        Sw = dw.documentElement,
        Cw = xw.hudLayouts[sw].hudSafe,
        Hw = (0, Od.K)(Cw, window.innerWidth, window.innerHeight, Fd(), Cw ? (0, Od.W)(dw) : 0);
      (0, Od.X)({
        ...Ow,
        classes: Ww
      }, {
        vars: Sw,
        safe: Sw,
        classes: Sw
      }), Sw.style.setProperty("--preview-joystick-shift-left", `${Hw[3]}px`), Sw.style.setProperty("--preview-joystick-shift-bottom", `${Hw[2]}px`), Sw.style.setProperty("--preview-joystick-scale", String(vw[2])), (0, Ad.f)(Sw, dw, xw, sw, ow);
      for (const bw of zd) Sw.style.setProperty(bw, ww.documentElement.style.getPropertyValue(bw) || "0px");
      for (const bw of ed) Sw.style.setProperty(bw, ww.documentElement.style.getPropertyValue(bw))
    }

    function Fd() {
      return (0, Od.R)(Hw.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Zd(ww) {
      return (0, Od.z)(Fd(), (0, Od.W)(ww))
    }

    function Xd(ww, dw, xw) {
      const sw = ww.documentElement.style,
        Kw = (0, Od.P)(dw),
        ow = sw.getPropertyValue(Kw);
      try {
        return xw((ww => {
          sw.setProperty(Kw, String(ww))
        }))
      } finally {
        "" === ow ? sw.removeProperty(Kw) : sw.setProperty(Kw, ow)
      }
    }

    function Bd(ww, dw) {
      const [xw, sw] = Xd(ww, "hotbar", (dw => {
        const xw = xw => {
          var sw, Kw;
          return dw(xw), null !== (sw = null === (Kw = ww.querySelector(".HotBarGameItemsContainer")) || void 0 === Kw ? void 0 : Kw.getBoundingClientRect().width) && void 0 !== sw ? sw : 0
        };
        return [xw(1), xw(Jw.j)]
      }));
      return xw <= 0 ? Jw.j : Math.min(Jw.j, Math.max(1, Math.floor(sw / xw / dw + 1e-6) * dw))
    }
    const Ld = 3,
      gd = .5,
      wx = ww => ww.right - ww.left;
    const dx = (ww, dw) => Math.abs((0, Xw.b)(ww).x - (0, Xw.b)(dw).x) + Math.abs((0, Xw.b)(ww).y - (0, Xw.b)(dw).y) + Math.abs(wx(ww) - wx(dw));

    function xx(ww, dw, xw, sw, Kw) {
      let {
        canKeep: ow = () => !0,
        passes: vw = Ld,
        before: Ow
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Ww = dw.hudLayouts[xw].hudLocked.filter(ow);
      if (0 === Ww.length) return dw;
      const Sw = [...uw.d].filter((sw => !Ww.includes(sw) && (0, Jw.F)(ww, xw, sw).join() === (0, Jw.F)(dw, xw, sw).join())),
        Cw = ww => {
          const dw = (0, Xw.F)(Sw.flatMap((dw => ww[dw] ? [ww[dw]] : [])));
          return {
            ...ww,
            cluster: null !== dw && void 0 !== dw ? dw : void 0
          }
        };
      let Hw = null;
      const bw = ww => {
          Hw = ww;
          const dw = Kw(ww);
          return dw && {
            ...dw,
            boxes: Cw(dw.boxes)
          }
        },
        mw = Ow ? {
          ...Ow,
          boxes: Cw(Ow.boxes)
        } : bw(ww),
        Dw = mw && bw(dw);
      if (!mw || !Dw) return dw;
      const Yw = mw.boxes;
      let tw = Dw.boxes;
      const Mw = mw.keysAbove !== Dw.keysAbove,
        nw = Mw || Boolean(mw.shopAlone) !== Boolean(Dw.shopAlone),
        Vw = new Set(Ww.filter((ww => !(0, uw.w)(ww) || !("bag" === ww ? Mw : nw))));
      let Iw = dw;
      for (let yw = 0; yw < vw && Vw.size > 0; yw++) {
        var Nw, Pw;
        const ww = new Map;
        for (const dw of Vw) {
          const Kw = Yw[dw],
            ow = tw[dw],
            vw = Kw && ow ? sx((0, Jw.F)(Iw, xw, dw), Kw, ow, sw) : null;
          vw ? ww.set(dw, vw) : Vw.delete(dw)
        }
        if (0 === ww.size) break;
        let Kw = Iw;
        for (const [dw, sw] of ww) Kw = (0, Jw.yb)(Kw, xw, dw, sw);
        const ow = null === (Nw = bw(Kw)) || void 0 === Nw ? void 0 : Nw.boxes;
        if (!ow) return dw;
        let vw = Iw;
        for (const [dw, sw] of ww) {
          const ww = ow[dw];
          ww && dx(Yw[dw], ww) < dx(Yw[dw], tw[dw]) - gd ? vw = (0, Jw.yb)(vw, xw, dw, sw) : Vw.delete(dw)
        }
        if (vw === Iw) break;
        const Ow = [...ww.keys()].every((ww => Vw.has(ww)));
        Iw = Ow ? Kw : vw;
        const Ww = Ow ? ow : null === (Pw = bw(Iw)) || void 0 === Pw ? void 0 : Pw.boxes;
        if (!Ww) return dw;
        tw = Ww
      }
      return Hw !== Iw && Kw(Iw), Iw
    }

    function sx(ww, dw, xw, sw) {
      let [Kw, ow, vw] = ww;
      const Ow = {};
      wx(xw) > 0 && Math.abs(wx(dw) - wx(xw)) > gd && (Ow.scale = Math.max(Jw.l, Math.min(Jw.j, vw * wx(dw) / wx(xw))));
      const Ww = (0, Xw.b)(dw).x - (0, Xw.b)(xw).x,
        Sw = (0, Xw.b)(dw).y - (0, Xw.b)(xw).y;
      return (Math.abs(Ww) > gd || Math.abs(Sw) > gd) && (Ow.dx = Kw + Ww / sw.width, Ow.dy = ow + Sw / sw.height), void 0 === Ow.scale && void 0 === Ow.dx ? null : Ow
    }
    const Kx = 40,
      ox = 5,
      vx = 6,
      Ox = Kx / 2,
      Wx = 8;
    let Sx = 0;

    function Cx() {
      return Sx > 0
    }
    const Hx = ww => 0 === ww.dx && 0 === ww.dy,
      bx = .001,
      mx = ww => Math.abs(ww.dx) >= 5e-4 || Math.abs(ww.dy) >= 5e-4 ? ww : {
        dx: ww.dx,
        dy: ww.dy < 0 ? -.001 : bx
      };

    function Dx(ww) {
      let {
        preview: dw,
        stageRef: xw,
        ringRef: sw,
        centreLineRef: ow,
        snapCentre: vw,
        ready: Ow,
        measure: Ww,
        k: Sw,
        viewport: Cw,
        boxes: Hw,
        pieces: bw,
        selected: mw,
        insets: Dw,
        layout: Yw,
        canMove: tw,
        onSelect: Mw,
        onMove: nw,
        newHud: Vw = !1
      } = ww;
      const Iw = (0, Kw.useRef)(null),
        Nw = (0, Kw.useCallback)((() => null !== Iw.current), []),
        Pw = (ww, dw) => {
          if (!dw) return null;
          const xw = (0, Xw.b)(ww.origin),
            sw = (0, Xw.b)(dw),
            Kw = (ww.to.dx - ww.from.dx) * Cw.width,
            ow = (ww.to.dy - ww.from.dy) * Cw.height,
            vw = dw.right - dw.left,
            Ow = dw.bottom - dw.top;
          return {
            skew: {
              x: sw.x - xw.x - Kw,
              y: sw.y - xw.y - ow
            },
            box: {
              left: xw.x - vw / 2,
              top: xw.y - Ow / 2,
              right: xw.x + vw / 2,
              bottom: xw.y + Ow / 2
            }
          }
        },
        yw = (ww, xw) => {
          var Kw;
          const vw = Iw.current;
          if (!vw || vw.pointerId !== ww.pointerId) return;
          Iw.current = null, null === (Kw = ow.current) || void 0 === Kw || Kw.classList.remove("Shown", "Snapped");
          const Ow = sw.current;
          if (Ow && null !== vw.ringStyle && Ow.setAttribute("style", vw.ringStyle), xw && vw.moved) {
            const ww = Hx(vw.to) ? null : Ww(vw.id),
              dw = ww ? (0, Xw.C)(ww, (0, Xw.B)(Cw.width, Cw.height, Dw)) : {
                x: 0,
                y: 0
              },
              xw = {
                dx: vw.to.dx + dw.x / Cw.width,
                dy: vw.to.dy + dw.y / Cw.height
              },
              sw = Hx(vw.to) ? xw : mx(xw);
            nw(vw.id, sw.dx, sw.dy)
          } else dw(vw.id, null), xw && vw.tapPick && Mw(vw.tapPick)
        };
      return {
        busy: Nw,
        handlers: {
          onPointerDown: ww => {
            var dw;
            if (!Ow || Iw.current || !ww.target.closest(".HudPreviewHandle")) return;
            const sw = xw.current.getBoundingClientRect(),
              Kw = {
                x: (ww.clientX - sw.left) / Sw,
                y: (ww.clientY - sw.top) / Sw
              },
              ow = (0, Xw.x)(Kw, bw, Kx / Sw),
              vw = null !== mw ? uw.l.get(mw) : void 0,
              Ww = void 0 !== vw && null !== (0, Xw.x)(Kw, bw.filter((ww => {
                let {
                  id: dw
                } = ww;
                return vw.has(dw)
              })), Kx / Sw),
              Cw = null !== mw && (0, Jw.Z)(mw) ? Hw[mw] : void 0,
              Dw = void 0 !== Cw && (0, Xw.c)(Cw, Kw) && (ow === mw || null !== ow && (0, vd.z)(ow, Yw.hudElements[ow], Vw)),
              nw = Ww || Dw ? mw : null,
              Nw = null !== nw,
              Pw = null !== nw && void 0 !== nw ? nw : ow;
            if (!Pw) return;
            if (function(ww) {
                Sx++;
                const dw = xw => {
                  xw.pointerId === ww && (Sx = Math.max(0, Sx - 1), window.removeEventListener("pointerup", dw, !0), window.removeEventListener("pointercancel", dw, !0))
                };
                window.addEventListener("pointerup", dw, !0), window.addEventListener("pointercancel", dw, !0)
              }(ww.pointerId), !tw(Pw)) return void Mw(Nw && ow ? ow : Pw);
            Mw(Pw);
            const [yw, Ew] = null !== (dw = Yw.hudElements[Pw]) && void 0 !== dw ? dw : [0, 0], fw = {
              dx: yw,
              dy: Ew
            }, pw = {
              skew: {
                x: 0,
                y: 0
              },
              box: Hw[Pw]
            };
            Iw.current = {
              id: Pw,
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startY: ww.clientY,
              origin: Hw[Pw],
              from: fw,
              to: fw,
              moved: !1,
              home: Hx(fw) ? {
                centre: (0, Xw.b)(Hw[Pw]),
                anchor: pw
              } : null,
              away: Hx(fw) ? null : pw,
              anchor: pw,
              ringStyle: null,
              tapPick: Nw ? ow : null
            }, ww.currentTarget.setPointerCapture(ww.pointerId)
          },
          onPointerMove: ww => {
            const xw = Iw.current;
            if (!xw || xw.pointerId !== ww.pointerId) return;
            const Kw = ww.clientX - xw.startX,
              Ow = ww.clientY - xw.startY;
            if (!xw.moved && Math.hypot(Kw, Ow) < ox) return;
            const Hw = !xw.moved;
            var bw, mw;
            (xw.moved = !0, Hw) && (xw.ringStyle = null !== (bw = null === (mw = sw.current) || void 0 === mw ? void 0 : mw.getAttribute("style")) && void 0 !== bw ? bw : null);
            const Yw = (0, Xw.B)(Cw.width, Cw.height, Dw);
            if (!xw.home) {
              var tw;
              xw.to = {
                dx: 0,
                dy: 0
              }, dw(xw.id, xw.to);
              const ww = Ww(xw.id),
                sw = null !== (tw = Pw(xw, ww)) && void 0 !== tw ? tw : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: xw.origin
                },
                Kw = (0, Xw.b)(xw.origin);
              xw.home = {
                centre: ww ? (0, Xw.b)(ww) : {
                  x: Kw.x - xw.from.dx * Cw.width,
                  y: Kw.y - xw.from.dy * Cw.height
                },
                anchor: sw
              }
            }
            const Mw = xw.home;
            let nw = !1;
            const Nw = ww => {
                nw = !1;
                let sw = (0, Xw.i)(ww.box, Kw / Sw, Ow / Sw, Yw);
                const ow = Cw.width / 2;
                if (vw && Math.abs((0, Xw.b)(xw.origin).x + sw.x - ow) <= Wx / Sw) {
                  const dw = ow - (0, Xw.b)(xw.origin).x,
                    Kw = (0, Xw.i)(ww.box, dw, sw.y, Yw);
                  nw = Math.abs(Kw.x - dw) < .01, nw && (sw = Kw)
                }
                const Ww = (0, Xw.q)(xw.from, sw.x - ww.skew.x, sw.y - ww.skew.y, Cw.width, Cw.height);
                xw.to = mx(Ww), xw.anchor = ww, dw(xw.id, xw.to)
              },
              yw = (0, Xw.i)(Mw.anchor.box, Kw / Sw, Ow / Sw, Yw),
              Ew = ow.current,
              fw = (0, Xw.b)(xw.origin),
              pw = ((0, Jw.V)(xw.id, Vw) ? Ox : vx) / Sw;
            if (Math.abs(fw.x + yw.x - Mw.centre.x) <= pw && Math.abs(fw.y + yw.y - Mw.centre.y) <= pw) xw.to = {
              dx: 0,
              dy: 0
            }, xw.anchor = Mw.anchor, nw = vw && Math.abs(Mw.centre.x - Cw.width / 2) < 1, dw(xw.id, xw.to);
            else if (xw.away) Nw(xw.away);
            else {
              var Tw;
              Nw(Mw.anchor), xw.away = null !== (Tw = Pw(xw, Ww(xw.id))) && void 0 !== Tw ? Tw : Mw.anchor, Nw(xw.away)
            }
            null === Ew || void 0 === Ew || Ew.classList.add("Shown"), null === Ew || void 0 === Ew || Ew.classList.toggle("Snapped", nw), (ww => {
              const dw = sw.current;
              if (dw) {
                const {
                  skew: xw,
                  box: sw
                } = ww.anchor;
                dw.style.left = sw.left * Sw + "px", dw.style.top = sw.top * Sw + "px", dw.style.width = (sw.right - sw.left) * Sw + "px", dw.style.height = (sw.bottom - sw.top) * Sw + "px", dw.style.translate = `${((ww.to.dx-ww.from.dx)*Cw.width+xw.x)*Sw}px ${((ww.to.dy-ww.from.dy)*Cw.height+xw.y)*Sw}px`
              }
            })(xw)
          },
          onPointerUp: ww => {
            yw(ww, !0)
          },
          onPointerCancel: ww => {
            yw(ww, !1)
          }
        }
      }
    }
    var Yx = xw(11070),
      tx = xw(8360),
      cx = xw(8313),
      Mx = xw(8369),
      nx = xw(8376);
    const Vx = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Ix(ww) {
      return ww.map((ww => {
        let {
          id: dw,
          box: xw
        } = ww;
        return `${dw}:${xw.left},${xw.top},${xw.right},${xw.bottom}`
      })).join(";")
    }

    function Nx(ww) {
      const dw = [],
        xw = dw => (0, Jw.V)(dw) && !ww.documentElement.classList.contains((0, Od.J)(dw));
      for (const Ow of ww.querySelectorAll(`[${uw.g}]`)) {
        if (Ow.matches(".TouchInventoryKey.Hidden")) continue;
        const ww = xw(Ow.getAttribute(uw.g)) ? Ow.querySelector(".ScaleOnHover") : null,
          sw = (null !== ww && void 0 !== ww ? ww : Ow).getBoundingClientRect();
        (sw.width > 0 || sw.height > 0) && dw.push({
          id: Ow.getAttribute(uw.g),
          box: (0, Xw.d)(sw)
        })
      }
      const sw = ww => (0, Xw.F)(dw.filter((dw => {
          let {
            id: xw
          } = dw;
          return ww(xw)
        })).map((ww => {
          let {
            box: dw
          } = ww;
          return dw
        }))),
        Kw = {};
      for (const Ow of new Set(dw.map((ww => ww.id)))) Kw[Ow] = sw((ww => ww === Ow));
      for (const [Ow, Ww] of uw.l) {
        const ww = sw((ww => Ww.has(ww)));
        ww && (Kw[Ow] = ww)
      }
      const ow = ww.querySelector(".TouchInventoryKeys"),
        vw = ow ? (0, Xw.d)(ow.getBoundingClientRect()) : null;
      return {
        boxes: Kw,
        pieces: dw,
        pairHome: vw
      }
    }

    function Px(ww, dw, xw) {
      const sw = dw.right - dw.left,
        Kw = dw.bottom - dw.top;
      return Xd(ww, "cluster", (dw => {
        const ow = xw => {
            dw(xw);
            const sw = [...ww.querySelectorAll(`[${uw.g}]:not(.HudPreviewGhost)`)].filter((ww => uw.d.has(ww.getAttribute(uw.g)))).map((ww => (0, Xw.d)(ww.getBoundingClientRect()))),
              Kw = (0, Xw.F)(sw);
            return Kw ? {
              w: Kw.right - Kw.left,
              h: Kw.bottom - Kw.top
            } : null
          },
          vw = ww => !ww || ww.w <= sw && ww.h <= Kw,
          Ow = ow(1),
          Ww = ow(Jw.j);
        if (!Ow || vw(Ww)) return Jw.j;
        const Sw = (ww, dw, xw) => dw > ww ? 1 + (xw - ww) * (Jw.j - 1) / (dw - ww) : Jw.j;
        let Cw = Math.floor(Math.min(Jw.j, Sw(Ow.w, Ww.w, sw), Sw(Ow.h, Ww.h, Kw)) / xw + 1e-6) * xw;
        for (; Cw > 1 && !vw(ow(Cw));) Cw = Math.round(100 * (Cw - xw)) / 100;
        return Math.max(1, Cw)
      }))
    }

    function yx(ww) {
      Rd(document, ww, "ends");
      const dw = (0, nx.g)(ww);
      return Rd(document, ww, dw), (0, cx.f)(ww, {
        inGame: !1
      }), dw
    }

    function Ex(ww) {
      return "above" === yx(ww)
    }

    function fx(ww) {
      const dw = ww.querySelector(".TouchInventoryKey.ShopKey");
      return null !== dw && "1" === getComputedStyle(dw).getPropertyValue("--touch-shop-above").trim()
    }

    function Jx(ww, dw) {
      let {
        layout: xw,
        orientation: sw,
        viewport: ow,
        replicaKey: vw,
        joystickFixed: Ow,
        newHud: Ww = !1,
        busy: Sw
      } = dw;
      const [Cw, Hw] = (0, Kw.useState)(null), [bw, mw] = (0, Kw.useState)({
        boxes: {},
        pieces: []
      }), [Dw, Yw] = (0, Kw.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [tw, Mw] = (0, Kw.useState)("ends"), [nw, Vw] = (0, Kw.useState)(!1), [Iw, Nw] = (0, Kw.useState)(!1), Pw = (0, Kw.useCallback)((ww => {
        Vw(ww), ww && Nw(!0)
      }), []), yw = xw.hudLayouts[sw].hudSafe;
      (0, Kw.useLayoutEffect)((() => function(ww, dw) {
        const xw = ww.contentDocument;
        try {
          xw.open(), xw.write(Vx), xw.close()
        } catch {
          const xw = () => {
            const sw = ww.contentDocument;
            "about:srcdoc" === (null === sw || void 0 === sw ? void 0 : sw.URL) && "complete" === sw.readyState && (ww.removeEventListener("load", xw), dw(sw))
          };
          return ww.addEventListener("load", xw), ww.srcdoc = Vx, () => {
            ww.removeEventListener("load", xw)
          }
        }
        return dw(xw), () => {}
      }(ww.current, Hw)), [ww]);
      const Ew = (0, Kw.useCallback)((() => {
          Cw && ((0, vd.D)(Cw), function(ww) {
            const dw = ww.querySelector(`.${yd.t}`),
              xw = dw ? `${dw.offsetHeight}px` : "",
              sw = ww.documentElement.style;
            sw.getPropertyValue(yd.h) !== xw && sw.setProperty(yd.h, xw)
          }(Cw), mw(Nx(Cw)), Yw(function(ww, dw) {
            const xw = Zd(ww),
              [sw, Kw, ow, vw] = dw ? (0, Od.A)(dw, window.innerWidth, window.innerHeight, xw) : xw;
            return {
              top: sw,
              right: Kw,
              bottom: ow,
              left: vw
            }
          }(Cw, yw)))
        }), [Cw, yw]),
        fw = (0, Kw.useCallback)((() => {
          Cw && Mw(yx(Cw))
        }), [Cw]),
        Jw = (0, Kw.useRef)((() => {}));
      return Jw.current = () => {
        fw(), Sw() || Ew()
      }, (0, Kw.useLayoutEffect)((() => {
        if (Cw) return Qd(document, Cw, (() => {
          Jw.current()
        }), Pw)
      }), [Cw, Pw]), (0, Kw.useLayoutEffect)(fw, [fw, ow]), (0, Kw.useLayoutEffect)((() => {
        Cw && (Rd(document, Cw, tw), Gd(document, Cw, xw, sw, Ow, Ww), fw(), Ew())
      }), [Cw, xw, sw, tw, vw, Ow, Ww, ow, Ew, fw]), (0, Kw.useEffect)((() => {
        var ww;
        if (!Cw) return;
        const dw = new ResizeObserver((() => {
          Sw() || Ew()
        }));
        for (const xw of Cw.querySelectorAll(`[${uw.g}]`)) dw.observe(xw);
        return null === (ww = Cw.fonts) || void 0 === ww || ww.ready.then(Ew), () => {
          dw.disconnect()
        }
      }), [Cw, Ew, Sw, vw]), {
        doc: Cw,
        boxes: bw.boxes,
        pieces: bw.pieces,
        insets: Dw,
        keysAbove: "above" === tw,
        ready: nw,
        settled: Iw
      }
    }
    const px = 250;

    function Tx(ww) {
      var dw;
      const {
        layout: xw,
        orientation: ow,
        selected: vw,
        onSelect: Ow,
        onMove: Sw,
        canMove: Cw,
        actionButtons: Hw,
        joystickFixed: bw,
        presence: mw,
        keyNames: Dw,
        maxHeight: tw,
        apiRef: Mw,
        newHud: nw
      } = ww, {
        t: Vw
      } = (0, sw.I)(), Iw = function() {
        const [ww, dw] = (0, Fw.d)();
        return (0, Kw.useMemo)((() => ({
          width: ww,
          height: dw
        })), [ww, dw])
      }(), Pw = (null !== (dw = (0, Yw.f)("maxAuraLevel")) && void 0 !== dw ? dw : 0) > 0, yw = xw.hudLayouts[ow], Ew = (0, Kw.useRef)(null), fw = (0, Kw.useRef)(null), pw = (0, Kw.useRef)(null), Tw = (0, Kw.useRef)(null), Uw = (0, Kw.useRef)(null), iw = (0, Kw.useRef)(null), Aw = (0, Zw.c)(Ew).width, hw = Aw > 0 ? (0, Xw.y)(Aw, Iw.width, Iw.height, tw) : 0, qw = (0, Kw.useRef)((() => !1)), rw = (0, Kw.useCallback)((() => qw.current()), []), lw = `${Hw}:${bw}:${Pw}:${nw}`, {
        doc: kw,
        boxes: Qw,
        pieces: Rw,
        insets: zw,
        keysAbove: ew,
        ready: Gw,
        settled: Wd
      } = Jx(pw, {
        layout: xw,
        orientation: ow,
        viewport: Iw,
        replicaKey: lw,
        joystickFixed: bw,
        newHud: nw,
        busy: rw
      }), Sd = (0, Kw.useCallback)((function(ww) {
        kw && function(ww, dw, xw, sw, Kw) {
          Gd(document, ww, dw, xw, sw, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === Kw ? Ex(ww) : ("bag" !== Kw && "inventory" !== Kw && "hotbar" !== Kw || (0, tx.c)(ww), (0, Mx.j)(ww))
        }(kw, ww, ow, bw, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, nw)
      }), [kw, ow, bw, nw]), Cd = (0, Kw.useCallback)((ww => {
        if (!kw || !Wd) return null;
        Sd(ww);
        const dw = Ex(kw),
          xw = function(ww, dw) {
            let {
              boxes: xw,
              pieces: sw,
              pairHome: Kw
            } = ww;
            const ow = sw.find((ww => uw.j.has(ww.id)));
            if (!ow || !Kw) return xw;
            const vw = (0, Xw.b)(Kw),
              Ow = dw(ow.id),
              Ww = wx(ow.box) / Ow / 2,
              Sw = (ow.box.bottom - ow.box.top) / Ow / 2;
            return {
              ...xw,
              inventory: {
                left: vw.x - Ww,
                top: vw.y - Sw,
                right: vw.x + Ww,
                bottom: vw.y + Sw
              }
            }
          }(Nx(kw), (dw => (0, Jw.F)(ww, ow, dw)[2]));
        return {
          boxes: xw,
          keysAbove: dw,
          shopAlone: fx(kw)
        }
      }), [kw, Wd, Sd, ow]), Hd = (0, Kw.useRef)(null), bd = (0, Kw.useRef)(null), md = (0, Kw.useRef)(xw);
      md.current = xw;
      const Dd = (0, Kw.useCallback)((() => {
        null !== Hd.current && (cancelAnimationFrame(Hd.current), Hd.current = null)
      }), []);
      (0, Kw.useEffect)((() => Dd), [xw, Dd]);
      const Yd = (0, Kw.useRef)(-1 / 0),
        {
          lockable: td
        } = ww,
        cd = (0, Kw.useCallback)((function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Sd(ww, dw), Yd.current = performance.now(), !Wd || 0 === xw.hudLayouts[ow].hudLocked.length) return;
          const sw = xw;
          Dd(), Hd.current = requestAnimationFrame((() => {
            var xw;
            if (Hd.current = null, md.current !== sw) return;
            const Kw = (null === (xw = bd.current) || void 0 === xw ? void 0 : xw.from) === sw ? bd.current.measured : Cd(sw);
            Kw && (bd.current = {
              from: sw,
              measured: Kw
            }), Sd(Kw ? xx(sw, ww, ow, Iw, Cd, {
              canKeep: td,
              passes: 1,
              before: Kw
            }) : ww, dw)
          }))
        }), [Sd, Wd, xw, ow, Iw, Cd, td, Dd]),
        Md = Dx({
          preview: (ww, dw) => {
            dw ? cd((0, Jw.yb)(xw, ow, ww, dw), ww) : (Dd(), Sd(xw, ww))
          },
          stageRef: fw,
          ringRef: Tw,
          centreLineRef: Uw,
          snapCentre: xw.hudSnapCentre,
          ready: Wd,
          measure: ww => {
            const dw = kw && Gw ? Nx(kw).boxes[ww] : void 0;
            return dw && (0, Xw.e)(dw, Iw.width, Iw.height) ? dw : null
          },
          k: hw,
          viewport: Iw,
          boxes: Qw,
          pieces: Rw,
          selected: vw,
          insets: zw,
          layout: yw,
          canMove: Cw,
          onSelect: Ow,
          onMove: (ww, dw, xw) => {
            Dd(), Sw(ww, dw, xw)
          },
          newHud: nw
        });
      (0, Kw.useLayoutEffect)((() => {
        qw.current = Md.busy
      }), [Md.busy]);
      const nd = (0, Kw.useRef)([]),
        Vd = (0, Kw.useRef)(yw.hudElements);
      (0, Kw.useEffect)((() => {
        for (const Kw of Object.keys(yw.hudElements)) {
          var ww, dw, xw, sw;
          (null !== (ww = null === (dw = yw.hudElements[Kw]) || void 0 === dw ? void 0 : dw[2]) && void 0 !== ww ? ww : 1) > (null !== (xw = null === (sw = Vd.current[Kw]) || void 0 === sw ? void 0 : sw[2]) && void 0 !== xw ? xw : 1) && Cw(Kw) && !(0, vd.z)(Kw, yw.hudElements[Kw], nw) && nd.current.push(...(0, uw.C)(Kw, ew, Cw))
        }
        Vd.current = yw.hudElements
      }), [yw.hudElements, Cw, ew, nw]), (0, Kw.useEffect)((() => {
        if (!Gw) return;
        const ww = (0, Xw.B)(Iw.width, Iw.height, zw);
        for (const xw of (0, uw.A)(nd.current.splice(0), Qw, ww, Cw)) {
          const sw = Qw[xw];
          if (!sw || Md.busy() || !(0, Xw.e)(sw, Iw.width, Iw.height)) continue;
          const Kw = (0, Xw.C)(sw, ww);
          if (0 !== Kw.x || 0 !== Kw.y) {
            var dw;
            const [ww, sw] = null !== (dw = yw.hudElements[xw]) && void 0 !== dw ? dw : [0, 0];
            Sw(xw, ww + Kw.x / Iw.width, sw + Kw.y / Iw.height, !0)
          }
        }
      }), [Qw, Gw]), (0, Kw.useImperativeHandle)(Mw, (() => ({
        setScale: (ww, dw) => {
          cd((0, Jw.yb)(xw, ow, ww, {
            scale: dw
          }))
        },
        setKeyStyle: ww => {
          Sd({
            ...xw,
            ...ww
          })
        },
        keepLocks: (ww, dw) => (Dd(), xx(ww, dw, ow, Iw, Cd, {
          canKeep: td
        })),
        setSafe: ww => {
          const dw = (0, Od.A)(ww, Iw.width, Iw.height, Zd(null !== kw && void 0 !== kw ? kw : document));
          cd((0, Jw.Bb)(xw, ow, ww)), iw.current && (iw.current.style.inset = dw.map((ww => ww * hw + "px")).join(" "))
        }
      })), [Sd, cd, Cd, Dd, td, kw, xw, ow, Iw, hw]);
      const Id = (0, Jw.z)(yw.hudElements),
        Nd = vw ? Qw[vw] : void 0,
        Pd = vw ? (0, uw.v)(vw, Hw, Vw, Dw) : "",
        yd = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Ed = vw && Nd ? function(ww, dw, xw, sw, Kw, ow, vw) {
          var Ow;
          let Ww = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Sw = (dw.left + dw.right) / 2,
            Cw = (dw.top + dw.bottom) / 2,
            Hw = ([...xw].reduce(((ww, dw) => ww + (xd.test(dw) ? wd : gw)), 0) * vw + dd) / Kw,
            bw = Lw * vw / Kw,
            mw = sd / Kw,
            Dw = {
              Above: {
                left: Sw - Hw / 2,
                top: dw.top - mw - bw,
                right: Sw + Hw / 2,
                bottom: dw.top - mw
              },
              Below: {
                left: Sw - Hw / 2,
                top: dw.bottom + mw,
                right: Sw + Hw / 2,
                bottom: dw.bottom + mw + bw
              },
              Left: {
                left: dw.left - mw - Hw,
                top: Cw - bw / 2,
                right: dw.left - mw,
                bottom: Cw + bw / 2
              },
              Right: {
                left: dw.right + mw,
                top: Cw - bw / 2,
                right: dw.right + mw + Hw,
                bottom: Cw + bw / 2
              }
            },
            Yw = (0, uw.m)(ww, Ww),
            tw = sw.filter((xw => {
              let {
                id: sw,
                box: Kw
              } = xw;
              return sw !== ww && !(Yw.includes(sw) && od(Kw, dw))
            }));
          return null !== (Ow = Kd.find((ww => {
            const dw = Dw[ww];
            return dw.left >= 0 && dw.top >= 0 && dw.right <= ow.width && dw.bottom <= ow.height && !tw.some((ww => {
              let {
                box: xw
              } = ww;
              return (0, Xw.h)(dw, xw, 0)
            }))
          }))) && void 0 !== Ow ? Ow : null
        }(vw, Nd, Pd, Rw, hw, Iw, yd, nw) : null,
        fd = vw ? (0, Bw.c)(vw, Rw, yw, nw) : [],
        Jd = new Set((0, vd.w)(yw.hudElements, nw)),
        pd = fd.join(),
        Ad = (0, Kw.useRef)(ww.onReady);
      Ad.current = ww.onReady, (0, Kw.useEffect)((() => {
        var ww;
        null === (ww = Ad.current) || void 0 === ww || ww.call(Ad, Wd)
      }), [Wd]);
      const jd = (0, Kw.useRef)(ww.onMeasured);
      (0, Kw.useLayoutEffect)((() => {
        jd.current = ww.onMeasured
      }));
      const hd = (0, Kw.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        qd = [Ix(Rw), Iw.width, Iw.height, zw.top, zw.right, zw.bottom, zw.left, Gw, lw].join("|");
      (0, Kw.useEffect)((() => {
        const ww = pd ? pd.split(",") : [],
          dw = () => {
            var dw;
            null === (dw = jd.current) || void 0 === dw || dw.call(jd, Qw, ww, hd.current.caps)
          };
        let xw;
        const sw = () => {
          const ww = md.current;
          if (!kw || ww === hd.current.layout && qd === hd.current.input) return !1;
          const Kw = Yd.current + px - performance.now();
          return ww === hd.current.layout && (Kw > 0 || rw()) ? (xw = setTimeout((() => {
            sw() && dw()
          }), Math.max(Kw, px / 4)), !1) : (hd.current = {
            layout: ww,
            input: qd,
            caps: {
              hotbar: Bd(kw, Jw.n),
              cluster: Px(kw, (0, Xw.B)(Iw.width, Iw.height, zw), Jw.n)
            }
          }, !0)
        };
        return sw(), dw(), () => {
          clearTimeout(xw)
        }
      }), [Qw, pd, kw, Iw, zw, qd, rw]);
      const ud = ww => ({
        left: ww.left * hw,
        top: ww.top * hw,
        width: (ww.right - ww.left) * hw,
        height: (ww.bottom - ww.top) * hw
      });
      return (0, Nw.jsx)("div", {
        ref: Ew,
        className: "HudPreviewBox",
        style: {
          height: Iw.height * hw
        },
        children: (0, Nw.jsxs)("div", {
          ref: fw,
          className: "HudPreviewStage",
          style: {
            width: Iw.width * hw,
            height: Iw.height * hw
          },
          children: [(0, Nw.jsx)("iframe", {
            ref: pw,
            className: "HudPreviewFrame",
            title: Vw("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Iw.width,
              height: Iw.height,
              transform: `scale(${hw})`
            }
          }), kw && (0, aw.createPortal)((0, Nw.jsx)(Td, {
            presence: mw,
            portraitPhone: (0, Ud.l)(Iw.width, Iw.height),
            hidden: Id,
            actionButtons: Hw,
            joystickFixed: bw,
            keysAbove: ew,
            auraBar: Pw,
            moved: Jd,
            newHud: nw
          }), kw.body), (0, Nw.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Md.handlers,
            ...Yx.c,
            children: [(0, Nw.jsx)("div", {
              ref: iw,
              className: "HudPreviewSafeZone",
              style: {
                top: zw.top * hw,
                right: zw.right * hw,
                bottom: zw.bottom * hw,
                left: zw.left * hw
              }
            }), Rw.map(((ww, dw) => {
              let {
                id: xw,
                box: sw
              } = ww;
              return (0, Nw.jsx)("div", {
                className: "HudPreviewHandle",
                style: ud((0, Xw.j)(sw, Kx / hw))
              }, `${xw}:${dw}`)
            })), yw.hudLocked.filter((ww => !(0, vd.o)(ww, nw))).map((ww => {
              const dw = Qw[ww];
              return dw && (0, Nw.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: dw.right * hw,
                  top: dw.top * hw
                },
                children: (0, Nw.jsx)(jw.b, {
                  name: "lock"
                })
              }, ww)
            })), (0, Nw.jsx)("div", {
              ref: Uw,
              className: "HudPreviewCentreLine",
              style: {
                left: Iw.width / 2 * hw
              }
            }), vw && Nd && (0, Nw.jsx)("div", {
              ref: Tw,
              className: Ww()("HudPreviewRing", {
                Fixed: !Cw(vw),
                Overlap: fd.length > 0
              }),
              style: ud(Nd),
              children: Ed && (0, Nw.jsx)("span", {
                className: Ww()("HudPreviewRingLabel", Ed),
                children: Pd
              })
            })]
          })]
        })
      })
    }
    var Ux = xw(6313),
      ix = xw(2044);
    const ax = "hudFullScreen";

    function Ax(ww) {
      let {
        onClose: dw,
        onUndo: xw,
        undoSteps: ow,
        closePopup: vw,
        children: Ow,
        ...Sw
      } = ww;
      const {
        t: Hw
      } = (0, sw.I)(), bw = (0, Kw.useRef)(null);
      (0, Gw.s)("popup", bw, dw),
      function(ww) {
        const dw = (0, Kw.useRef)(ww);
        dw.current = ww, (0, Kw.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [ax]: !0
          }, "");
          let ww = !1;
          const xw = () => {
            ww = !0, dw.current()
          };
          return window.addEventListener("popstate", xw), () => {
            var dw;
            window.removeEventListener("popstate", xw), !ww && null !== (dw = window.history.state) && void 0 !== dw && dw[ax] && window.history.back()
          }
        }), [])
      }(dw), (0, Kw.useEffect)((() => {
        function ww(ww) {
          if ("Escape" === ww.key) {
            if (ww.stopPropagation(), ww.repeat) return;
            (null !== vw && void 0 !== vw ? vw : dw)()
          }
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), [dw, vw]);
      const [mw, Dw] = (0, Kw.useState)(!1), {
        onReady: Yw
      } = Sw, tw = (0, Kw.useCallback)((ww => {
        Dw(ww), null === Yw || void 0 === Yw || Yw(ww)
      }), [Yw]), Mw = (0, Kw.useRef)(null), nw = (0, Kw.useRef)(null);
      (0, Ux.d)(Mw, !mw), (0, Ux.d)(nw, !mw);
      const Vw = (0, Kw.useRef)(null),
        Iw = (0, Zw.c)(Vw).height;
      return (0, aw.createPortal)((0, Nw.jsxs)("div", {
        ref: bw,
        className: Ww()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Sw.orientation
        }),
        children: [(0, Nw.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Nw.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Nw.jsx)("div", {
              ref: Mw,
              children: (0, Nw.jsx)(Cw.Y, {
                className: "HudEditorUndo",
                disabled: 0 === ow,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: xw,
                children: Hw("hudLayout:undo")
              })
            }), (0, Nw.jsx)(Cw.f, {
              className: "HudEditorDone",
              onClick: dw,
              padDefaultFocus: !0,
              children: Hw("hudLayout:done")
            })]
          }), (0, Nw.jsx)("div", {
            ref: nw,
            className: "HudEditorScroll",
            children: Ow
          })]
        }), (0, Nw.jsx)("div", {
          ref: Vw,
          className: "HudEditorStage",
          children: Iw > 0 && (0, Nw.jsx)(Tx, {
            ...Sw,
            maxHeight: Iw,
            onReady: tw
          })
        })]
      }), (0, ix.d)())
    }
    var jx = xw(13695);
    const hx = [{
        colour: xw(5064).c,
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
      qx = 250;

    function ux(ww) {
      let {
        colour: dw,
        previewApi: xw,
        flushRef: ow
      } = ww;
      const {
        t: vw
      } = (0, sw.I)(), [Ow, Ww] = (0, Kw.useState)(null), Sw = (0, Kw.useRef)(null), Cw = (0, Kw.useRef)(), Hw = (0, Kw.useRef)(!1), bw = (0, Kw.useCallback)((() => {
        clearTimeout(Cw.current), null !== Sw.current && ((0, Jw.ib)(Sw.current), Sw.current = null)
      }), []);
      (0, Kw.useEffect)((() => bw), [bw]);
      const mw = (0, Kw.useCallback)((() => {
        bw(), Ww(null)
      }), [bw]);
      return (0, Kw.useImperativeHandle)(ow, (() => mw), [mw]), (0, Nw.jsx)(jx.e, {
        label: vw("hudLayout:keyColour"),
        value: null !== Ow && void 0 !== Ow ? Ow : dw,
        swatches: hx.map((ww => ({
          colour: ww.colour,
          label: vw(`hudLayout:keyColour_${ww.name}`)
        }))),
        customLabel: vw("hudLayout:keyColourCustom"),
        onChange: ww => {
          var dw;
          Sw.current = ww, Ww(ww), null === (dw = xw.current) || void 0 === dw || dw.setKeyStyle({
            hudKeyColour: ww
          }), clearTimeout(Cw.current), Cw.current = setTimeout(mw, qx), Hw.current || (Hw.current = !0, (0, Ew.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const rx = ".HudEditorScroll",
      lx = 150,
      kx = 1500;
    const Qx = ww => `${Math.round(100*ww)}%`;

    function Rx(ww) {
      let {
        info: dw,
        tuple: xw,
        props: Kw
      } = ww;
      const {
        t: ow
      } = (0, sw.I)();
      return (0, Nw.jsx)(Dw.j, {
        name: ow("hudLayout:size"),
        min: Jw.l,
        max: Jw.j,
        step: Jw.n,
        initValue: xw[2],
        disabled: Kw.locked.has(dw.id),
        selectableMax: Kw.scaleCaps[dw.id],
        cappedNote: ow("hudLayout:sizeCapped"),
        format: Qx,
        onChange: ww => {
          Kw.onScalePreview(dw.id, ww)
        },
        onChangeComplete: ww => {
          Kw.onScale(dw.id, ww)
        }
      })
    }

    function zx(ww) {
      const {
        t: dw
      } = (0, sw.I)(), {
        present: xw,
        elements: ow,
        selected: vw,
        onSelect: Ow,
        onHidden: Sw,
        onReset: Cw,
        note: Hw,
        actionButtons: bw,
        keyNames: mw,
        locked: Dw,
        lockable: Yw,
        onLocked: tw
      } = ww, {
        rowIconsOpen: Mw,
        onRowIconsOpen: nw,
        newHud: Vw = !1
      } = ww, Iw = (0, Kw.useRef)(null), Pw = null !== vw && (Mw || !(0, Jw.V)(vw, Vw));
      return (0, Kw.useEffect)((() => {
        var ww;
        const dw = vw ? null === (ww = Iw.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-hud-row="${vw}"]`) : null;
        if (!dw) return;
        const xw = dw.closest(rx),
          sw = performance.now();
        let Kw = null;
        const ow = () => {
            clearInterval(Ww), null === xw || void 0 === xw || xw.removeEventListener("scroll", Ow)
          },
          Ow = () => {
            Cx() || ow()
          },
          Ww = setInterval((() => {
            const ww = performance.now();
            ww - sw > kx ? ow() : Cx() ? Kw = null : null === Kw ? Kw = ww : ww - Kw >= lx && (ow(), function(ww) {
              const dw = ww.closest(rx);
              if (!dw) return;
              const {
                top: xw,
                bottom: sw
              } = dw.getBoundingClientRect(), Kw = xw + 8, ow = sw - 8, vw = ww.getBoundingClientRect();
              vw.top < Kw ? dw.scrollBy({
                top: vw.top - Kw,
                behavior: "smooth"
              }) : vw.bottom > ow && dw.scrollBy({
                top: Math.min(vw.bottom - ow, vw.top - Kw),
                behavior: "smooth"
              })
            }(dw))
          }), 50);
        return null === xw || void 0 === xw || xw.addEventListener("scroll", Ow, {
          passive: !0
        }), ow
      }), [vw, Pw]), (0, Nw.jsx)("div", {
        ref: Iw,
        className: "SettingBoxGroup HudElementList",
        children: (0, uw.n)(Vw).filter((ww => xw.has(ww.id) && (Mw || !(0, Jw.V)(ww.id, Vw)))).map((xw => {
          const sw = (0, Jw.H)(ow, xw.id),
            Kw = (0, Jw.A)(ow, xw.id),
            Iw = xw.id === vw,
            Pw = Hw(xw.id, Iw);
          return (0, Nw.jsxs)("div", {
            "data-hud-row": xw.id,
            className: Ww()("SettingBox HudElementRow", {
              Open: Iw,
              Hidden: Kw,
              Child: void 0 !== xw.parent,
              Grandchild: (0, uw.m)(xw.id, Vw).length > 1
            }),
            children: [(0, Nw.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Nw.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Iw,
                onClick: () => {
                  Ow(xw.id)
                },
                children: (0, Nw.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, uw.v)(xw.id, bw, dw, mw), 1 !== sw[2] && !Iw && (0, Nw.jsxs)(Nw.Fragment, {
                    children: [" ", (0, Nw.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Qx(sw[2])
                    })]
                  }), " ", (0, Nw.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Nw.jsx)(Qw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: xw.id,
                actionButtons: bw,
                keyNames: mw,
                locked: Dw.has(xw.id),
                lockable: Yw(xw.id),
                onLocked: tw
              }), (0, Jw.Z)(xw.id) && (0, Nw.jsx)(Rw, {
                className: "HudElementRowIcon",
                open: Mw,
                name: (0, uw.v)(xw.id, bw, dw, mw),
                onToggle: nw
              }), !(0, Jw.Z)(xw.id) && (0, Nw.jsx)(lw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: xw.id,
                elements: ow,
                actionButtons: bw,
                keyNames: mw,
                onHidden: Sw
              }), (0, Nw.jsx)(kw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Dw.has(xw.id),
                sizeOnly: (0, vd.o)(xw.id, Vw),
                id: xw.id,
                elements: ow,
                actionButtons: bw,
                keyNames: mw,
                onReset: Cw
              })]
            }), Iw && (0, Nw.jsx)(Rx, {
              info: xw,
              tuple: sw,
              props: ww
            }), Pw && (0, Nw.jsx)("div", {
              className: "HudElementNote",
              children: Pw
            })]
          }, xw.id)
        }))
      })
    }
    var ex = xw(7522);
    const Gx = 2,
      Fx = ww => {
        const dw = Od.v * ("sides" === ww ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(dw / Gx) * Gx)
      };

    function Zx(ww, dw, xw) {
      const [sw, Kw, ow, vw] = ww;
      return "sides" === dw ? [sw, xw, ow, xw] : [xw, Kw, xw, vw]
    }
    const Xx = [null, null, null, null],
      Bx = ww => `${ww}px`;

    function Lx(ww) {
      let {
        safe: dw,
        onPreview: xw,
        onCommit: ow
      } = ww;
      const {
        t: vw
      } = (0, sw.I)(), Ow = (0, Od.A)(null !== dw && void 0 !== dw ? dw : Xx, window.innerWidth, window.innerHeight, Zd(document).map(Math.round)), Ww = (0, Kw.useRef)(null !== dw && void 0 !== dw ? dw : Xx);
      Ww.current = null !== dw && void 0 !== dw ? dw : Xx;
      const Sw = ww => {
        const dw = Math.min(Fx(ww), "sides" === ww ? Math.max(Ow[1], Ow[3]) : Math.max(Ow[0], Ow[2]));
        return (0, Nw.jsx)(Dw.j, {
          name: vw("sides" === ww ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Fx(ww),
          step: Gx,
          initValue: dw,
          format: Bx,
          onChange: dw => {
            xw(Zx(Ww.current, ww, dw))
          },
          onChangeComplete: sw => {
            if (sw === dw) return void xw(Ww.current);
            const Kw = Zx(Ww.current, ww, sw);
            Ww.current = Kw, ow(Kw), (0, Ew.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ww
            })
          }
        })
      };
      return (0, Nw.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Nw.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Nw.jsx)("div", {
            children: vw("hudLayout:safeZone")
          }), (0, Nw.jsx)(Cw.Y, {
            active: null === dw,
            pressed: null === dw,
            onClick: () => {
              ow(null)
            },
            children: vw("hudLayout:safeZoneAuto")
          })]
        }), Sw("sides"), Sw("ends")]
      })
    }
    const gx = 50;
    const ws = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function ds(ww) {
      let {
        onClose: dw
      } = ww;
      const {
        t: xw
      } = (0, sw.I)(), ow = (0, Jw.wb)(), {
        clientEscMenuOptions: vw
      } = (0, Hw.o)(["clientEscMenuOptions"]), Ow = (0, pw.j)(), Ww = vw.experimentalNewHud, Sw = ow.hudLayouts[Ow], [bw, mw] = (0, Kw.useState)(null), {
        rowIconsOpen: Yw,
        onRowIconsOpen: tw,
        select: Mw
      } = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [sw, ow] = (0, Kw.useState)((() => (0, Jw.eb)(xw).some((dw => void 0 !== ww.hudElements[dw] || ww.hudLocked.includes(dw))))), vw = (0, Kw.useCallback)((ww => {
          dw(ww), (0, Jw.V)(ww, xw) && ow(!0)
        }), [dw, xw]);
        return {
          rowIconsOpen: sw,
          onRowIconsOpen: ow,
          select: vw
        }
      }(Sw, mw, Ww), [nw, Vw] = (0, Kw.useState)([]), [Iw, Pw] = (0, Kw.useState)(null), [yw, fw] = function() {
        const [ww, dw] = (0, Kw.useState)({}), xw = (0, Kw.useCallback)((ww => {
          dw((dw => [...new Set([...Object.keys(dw), ...Object.keys(ww)])].every((xw => dw[xw] === ww[xw])) ? dw : ww))
        }), []);
        return [ww, xw]
      }(), Tw = (0, Kw.useCallback)(((ww, dw, xw) => {
        Vw(dw), fw(xw);
        const sw = Object.keys(ww);
        Pw((ww => (null === ww || void 0 === ww ? void 0 : ww.size) === sw.length && sw.every((dw => ww.has(dw))) ? ww : new Set(sw)))
      }), [fw]), {
        gameState: Uw
      } = (0, Hw.o)(["gameState"]), [iw] = (0, Kw.useState)((() => "inGame" === Uw ? (0, Hd.w)(document) : Hd.b)), aw = (0, Kw.useRef)(null), Aw = (0, ex.q)(vw.joystickMode), hw = vw.touchActionButtons, qw = (0, Kw.useMemo)((() => (0, Hd.t)(iw, hw)), [iw, hw]), rw = (0, Kw.useMemo)((() => new Set((0, Hd.p)(iw, hw).map((ww => Hd.c[ww])))), [iw, hw]);
      (0, Kw.useEffect)((() => {
        (0, Ew.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const lw = function(ww, dw) {
          const xw = (0, Kw.useRef)([]),
            sw = (0, Kw.useRef)(ww),
            [ow, vw] = (0, Kw.useState)(0),
            Ow = (0, Kw.useCallback)((ww => {
              ww !== sw.current && (xw.current.push(sw.current), xw.current.length > gx && xw.current.shift(), sw.current = ww, vw(xw.current.length))
            }), []);
          (0, Kw.useEffect)((() => {
            Ow((0, Jw.v)())
          }), [ww, Ow]), (0, Kw.useEffect)((() => {
            xw.current = [], vw(0)
          }), [dw]);
          const Ww = (0, Kw.useCallback)((ww => {
            Ow((0, Jw.v)()), ww() && (sw.current = (0, Jw.v)())
          }), [Ow]);
          return {
            steps: ow,
            onUndo: (0, Kw.useCallback)((() => {
              Ow((0, Jw.v)());
              const ww = xw.current.pop();
              vw(xw.current.length), ww && Ww((() => (0, Jw.pb)(ww)))
            }), [Ow, Ww]),
            amend: Ww
          }
        }(ow, Ow),
        kw = (0, Kw.useRef)(null),
        [Qw, Rw] = (0, Kw.useState)(!1),
        zw = (0, Kw.useCallback)((() => {
          Rw(!1)
        }), []),
        Gw = (0, Kw.useMemo)((() => new Set(Sw.hudLocked.filter((ww => !(0, vd.o)(ww, Ww))))), [Sw.hudLocked, Ww]),
        Fw = ww => {
          var dw, xw;
          const sw = (0, Jw.v)(),
            Kw = ww(sw);
          return (0, Jw.pb)(null !== (dw = null === (xw = aw.current) || void 0 === xw ? void 0 : xw.keepLocks(sw, Kw)) && void 0 !== dw ? dw : Kw)
        },
        Zw = (ww, dw) => Fw((xw => (0, Jw.yb)(xw, Ow, ww, dw))),
        Xw = ww => ("joystick" !== ww || Aw) && !(0, vd.z)(ww, Sw.hudElements[ww], Ww),
        Bw = ww => ("joystick" !== ww || Aw) && !Gw.has(ww) && !(0, vd.o)(ww, Ww),
        Lw = new Set((0, uw.n)(Ww).map((ww => ww.id)).filter((ww => {
          const dw = Jw.B[ww].hiddenByDefault && !(0, Hd.l)(iw, ww);
          return null === Iw || Iw.has(ww) || (0, Jw.A)(Sw.hudElements, ww) && !dw
        }))),
        gw = {
          present: Lw,
          actionButtons: hw,
          keyNames: qw,
          scaleCaps: yw,
          elements: Sw.hudElements,
          selected: bw,
          onSelect: Mw,
          rowIconsOpen: Yw,
          onRowIconsOpen: tw,
          newHud: Ww,
          onScalePreview: (ww, dw) => {
            var xw;
            null === (xw = aw.current) || void 0 === xw || xw.setScale(ww, dw)
          },
          onScale: (ww, dw) => {
            Zw(ww, {
              scale: dw
            }), (0, Ew.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${ww}`
            })
          },
          onHidden: (ww, dw) => {
            Zw(ww, {
              hidden: dw
            }), (0, Ew.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${dw?"hide":"show"}:${ww}`
            })
          },
          onReset: ww => {
            Zw(ww, (0, vd.o)(ww, Ww) ? {
              scale: 1
            } : Jw.c)
          },
          locked: Gw,
          lockable: Xw,
          onLocked: (ww, dw) => {
            Fw((xw => (0, Jw.Ab)(xw, Ow, ww, dw)))
          },
          note: (ww, dw) => {
            const sw = dw && nw.length > 0 ? (0, Nw.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Nw.jsx)(jw.b, {
                name: "triangle-exclamation"
              }), xw("hudLayout:overlapsNote", {
                names: (0, uw.r)(nw, hw, xw, qw)
              })]
            }) : null;
            if (dw && function(ww, dw) {
                return "joystick" === ww && !dw
              }(ww, Aw)) return (0, Nw.jsxs)(Nw.Fragment, {
              children: [sw, (0, Nw.jsx)("span", {
                children: xw("hudLayout:floatingJoystickNote")
              }), (0, Nw.jsx)(ew, {})]
            });
            if (sw) return sw;
            const Kw = dw && Gw.has(ww) ? xw("hudLayout:lockedNote") : null,
              ow = dw && rw.has(ww) ? xw("hudLayout:contextSlotNote") : null;
            if (Kw || ow) return (0, Nw.jsxs)(Nw.Fragment, {
              children: [Kw && (0, Nw.jsx)("span", {
                children: Kw
              }), ow && (0, Nw.jsx)("span", {
                children: ow
              })]
            });
            if (dw && (0, vd.z)(ww, Sw.hudElements[ww], Ww) && Bw(ww)) return xw("hudLayout:rowIconNote");
            const vw = (0, vd.o)(ww, Ww) ? "hudLayout:menuKeyNote" : ws[ww];
            return dw && vw ? xw(vw) : (0, uw.w)(ww) && (0, Jw.A)(Sw.hudElements, ww) ? xw("hudLayout:inventoryHiddenNote", {
              name: (0, uw.v)(ww, hw, xw, qw)
            }) : null
          }
        };
      return (0, Nw.jsxs)(Ax, {
        layout: ow,
        orientation: Ow,
        selected: bw,
        onSelect: Mw,
        onMove: function(ww, dw, xw) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? lw.amend((() => Zw(ww, {
            dx: dw,
            dy: xw
          }))) : (Zw(ww, {
            dx: dw,
            dy: xw
          }), (0, Ew.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${ww}`
          }))
        },
        canMove: Bw,
        actionButtons: hw,
        joystickFixed: Aw,
        presence: iw,
        keyNames: qw,
        apiRef: aw,
        onMeasured: Tw,
        lockable: Xw,
        newHud: Ww,
        onClose: dw,
        onUndo: () => {
          var ww;
          null === (ww = kw.current) || void 0 === ww || ww.call(kw), lw.onUndo()
        },
        undoSteps: lw.steps,
        closePopup: Qw ? zw : null,
        children: [(0, Nw.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Nw.jsx)("div", {
            className: "HudLayoutHint",
            children: xw("hudLayout:editorHint")
          }), (0, Nw.jsx)("div", {
            className: "HudLayoutOrientation",
            children: xw("landscape" === Ow ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Nw.jsx)(zx, {
            ...gw
          }), (0, Nw.jsx)("div", {
            className: "HudLayoutHeading",
            children: xw("hudLayout:lookHeading")
          }), (0, Nw.jsx)(ux, {
            colour: ow.hudKeyColour,
            flushRef: kw,
            previewApi: aw
          }), (0, Nw.jsx)(Dw.j, {
            name: xw("hudLayout:opacity"),
            min: Jw.f,
            max: 1,
            step: .05,
            initValue: ow.hudKeyOpacity,
            format: ww => `${Math.round(100*ww)}%`,
            circleInfoText: xw("hudLayout:opacityInfo"),
            onChange: ww => {
              var dw;
              null === (dw = aw.current) || void 0 === dw || dw.setKeyStyle({
                hudKeyOpacity: ww
              })
            },
            onChangeComplete: ww => {
              (0, Jw.jb)(ww), (0, Ew.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Nw.jsx)(Dw.g, {
            label: xw("hudLayout:shape"),
            options: Jw.O.map((ww => ({
              value: ww,
              label: xw(`hudLayout:shape_${ww}`)
            }))),
            value: ow.hudShape,
            onChange: ww => {
              Fw((dw => ({
                ...dw,
                hudShape: ww
              }))), (0, Ew.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ww
              })
            }
          }), (0, Nw.jsx)("div", {
            className: "HudLayoutHeading",
            children: xw("hudLayout:layoutHeading")
          }), (0, Nw.jsx)(Lx, {
            safe: Sw.hudSafe,
            onCommit: ww => {
              Fw((dw => (0, Jw.Bb)(dw, Ow, ww)))
            },
            onPreview: ww => {
              var dw;
              null === (dw = aw.current) || void 0 === dw || dw.setSafe(ww)
            }
          }), (0, Nw.jsx)(Dw.d, {
            label: xw("hudLayout:snapCentre"),
            checked: ow.hudSnapCentre,
            onClick: ww => {
              (0, Jw.nb)(ww)
            },
            circleInfoText: xw("hudLayout:snapCentreInfo")
          }), (0, Nw.jsx)(Cw.P, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              Rw(!0)
            },
            children: xw("hudLayout:resetAll")
          })]
        }), Qw && (0, Nw.jsx)(xs, {
          close: zw
        })]
      })
    }

    function xs(ww) {
      let {
        close: dw
      } = ww;
      return (0, aw.createPortal)((0, Nw.jsx)(hw.c, {
        close: dw,
        disableExitButton: !0,
        body: (0, Nw.jsx)(hw.j, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              dw(), (0, Jw.db)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: dw
          }
        })
      }), (0, ix.d)())
    }

    function ss() {
      const {
        t: ww
      } = (0, sw.I)(), [dw, xw] = (0, Kw.useState)(!1), ow = (0, Kw.useCallback)((() => {
        xw(!1)
      }), []);
      return (0, Nw.jsxs)(Nw.Fragment, {
        children: [(0, Nw.jsx)(Aw.d, {
          icon: "arrows-up-down-left-right",
          title: ww("hudLayout:title"),
          sub: ww("hudLayout:entrySub"),
          onClick: () => {
            xw(!0)
          }
        }), dw && (0, Nw.jsx)(ds, {
          onClose: ow
        })]
      })
    }

    function Ks() {
      return (0, Nw.jsxs)(Nw.Fragment, {
        children: [(0, Nw.jsx)(ss, {}), (0, Nw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Nw.jsx)(Tw, {}), (0, Nw.jsx)(yw, {}), (0, Nw.jsx)(Vw.c, {}), (0, Nw.jsx)(iw, {})]
        })]
      })
    }
    var os = xw(13539),
      vs = xw(13536),
      Os = xw(2456);

    function Ws() {
      const {
        t: ww
      } = (0, sw.I)(), dw = (0, os.g)(), xw = vs.g.filter((ww => void 0 !== dw[ww])).length;
      return (0, Nw.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Nw.jsxs)(bs, {
          title: ww("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [vs.g.map(((ww, xw) => (0, Nw.jsx)(Ss, {
            phraseKey: ww,
            number: xw + 1,
            custom: dw[ww]
          }, ww))), xw > 1 && (0, Nw.jsx)(Cw.P, {
            className: "QuickChatPhrasesResetAll",
            onClick: os.d,
            children: ww("quickChat:resetAll")
          })]
        })
      })
    }

    function Ss(ww) {
      let {
        phraseKey: dw,
        number: xw,
        custom: ow
      } = ww;
      const {
        t: vw
      } = (0, sw.I)(), Ow = vw(dw), Ww = null !== ow && void 0 !== ow ? ow : Ow, Hw = (0, Kw.useRef)(null);
      return (0, Kw.useEffect)((() => {
        const ww = Hw.current;
        return () => {
          var xw;
          ww && (null !== (xw = (0, os.b)()[dw]) && void 0 !== xw ? xw : Ow) === Ww && (0, os.f)(dw, ww.value, Ow)
        }
      }), [dw, Ow, Ww]), (0, Nw.jsxs)(Sw.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Nw.jsx)(Os.b, {
          domRef: Hw,
          className: "QuickChatPhraseInput",
          defaultValue: Ww,
          maxLength: Sd.zc,
          ariaLabel: vw("quickChat:phraseNumber", {
            number: xw
          }),
          onEnter: () => {
            var ww;
            null === (ww = Hw.current) || void 0 === ww || ww.blur()
          },
          onBlur: () => {
            var ww;
            const xw = Hw.current;
            xw && ((0, os.f)(dw, xw.value, Ow), xw.value = null !== (ww = (0, os.b)()[dw]) && void 0 !== ww ? ww : Ow)
          }
        }, Ww), (0, Nw.jsx)(Cw.Y, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === ow,
          ariaLabel: vw("quickChat:resetPhrase", {
            number: xw
          }),
          onClick: () => {
            (0, os.e)(dw)
          },
          children: (0, Nw.jsx)(jw.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Cs = xw(7425);

    function Hs() {
      const {
        t: ww
      } = (0, sw.I)(), {
        isTouchScreen: dw,
        clientEscMenuOptions: xw,
        gameState: vw
      } = (0, Hw.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ow = (0, Yw.l)("ezBridging"), Ww = (0, Yw.l)("ezTowering"), Sw = "inGame" !== vw || !0 === Ow, tw = "inGame" !== vw || !0 === Ww, [, Mw] = (0, Kw.useReducer)((ww => ww + 1), 0), Vw = (0, nw.d)(), [Iw, Pw] = (0, Kw.useState)(Cs.f);
      return (0, Nw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Vw && (0, Nw.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Nw.jsx)("div", {
            children: ww("controller:settingsControlsNote")
          }), (0, Nw.jsx)(Cw.Y, {
            onClick: () => {
              Hw.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: ww("controller:settingsOpenController")
          })]
        }), (0, bw.isTouchscreen)() && !(0, bw.isMobile)() && (0, Nw.jsx)(Dw.d, {
          label: ww("settingsMenu:useTouchControls"),
          checked: Iw,
          onClick: ww => {
            (0, Cs.d)(ww), Pw(ww)
          }
        }), dw && (0, Nw.jsx)(Ks, {}), "mouseOnly" !== (0, mw.d)() && (0, Nw.jsx)(Dw.j, {
          name: ww("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: xw.touchscreenSensitivity,
          onChange: ww => {
            Hw.c.setClientEscMenuOptions({
              touchscreenSensitivity: ww
            })
          }
        }), !(0, bw.isMobile)() && (0, Nw.jsx)(Dw.j, {
          name: ww("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: xw.mouseSensitivity,
          onChange: ww => {
            Hw.c.setClientEscMenuOptions({
              mouseSensitivity: ww
            })
          }
        }), (0, Nw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sw && (0, Nw.jsx)(Dw.d, {
            label: ww("settingsMenu:ezBridging"),
            checked: xw.ezBridging,
            onClick: ww => {
              Hw.c.setClientEscMenuOptions({
                ezBridging: ww
              })
            },
            circleInfoText: ww("settingsMenu:ezBridgingInfo")
          }), tw && (0, Nw.jsx)(Dw.d, {
            label: ww("settingsMenu:ezTowering"),
            checked: xw.ezTowering,
            onClick: ww => {
              Hw.c.setClientEscMenuOptions({
                ezTowering: ww
              })
            },
            circleInfoText: ww("settingsMenu:ezToweringInfo")
          }), (0, Nw.jsx)(Dw.d, {
            label: ww("settingsMenu:disableBunnyHopping"),
            checked: xw.disableBunnyHopping,
            onClick: ww => {
              Hw.c.setClientEscMenuOptions({
                disableBunnyHopping: ww
              })
            }
          }), (0, Nw.jsx)(Dw.d, {
            label: ww("settingsMenu:crouchToggle"),
            checked: xw.crouchIsToggle,
            onClick: ww => {
              Hw.c.setClientEscMenuOptions({
                crouchIsToggle: ww
              })
            },
            circleInfoText: ww("settingsMenu:crouchToggleInfo")
          }), (0, Nw.jsx)(Dw.d, {
            label: ww("settingsMenu:hideUiToggle"),
            checked: xw.hideUiIsToggle,
            onClick: ww => {
              Hw.c.setClientEscMenuOptions({
                hideUiIsToggle: ww
              })
            },
            circleInfoText: ww("settingsMenu:hideUiToggleInfo")
          })]
        }), (dw || Vw) && (0, Nw.jsx)(Ws, {}), !(0, bw.isMobile)() && (0, Nw.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Nw.jsx)("div", {
            className: "SliderText",
            children: ww("settingsMenu:keyBindings")
          }), ow.f.map((dw => (0, Nw.jsx)(bs, {
            title: ww(dw.name.translationKey, dw.name.params),
            defaultOpen: ow.h.has(dw.id),
            children: dw.actions.map((ww => (0, Nw.jsx)(ms, {
              noaAction: ww,
              forceUpdate: Mw,
              clashesWith: dw.clashesWith,
              showPadGlyph: Vw
            }, ww)))
          }, dw.name.translationKey))), (0, Nw.jsx)(Cw.P, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, ow.H)(), Mw()
            },
            children: ww("controls:resetBindings")
          })]
        })]
      })
    }

    function bs(ww) {
      let {
        title: dw,
        defaultOpen: xw,
        children: sw
      } = ww;
      const [ow, vw] = (0, Kw.useState)(xw);
      return (0, Nw.jsxs)("div", {
        className: Ww()("ControlsSection", {
          Collapsed: !ow
        }),
        children: [(0, Nw.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            vw(!ow)
          },
          children: [(0, Nw.jsx)("div", {
            className: "ControlsSectionTitle",
            children: dw
          }), (0, Nw.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), ow && (0, Nw.jsx)("div", {
          className: "ControlsSectionRows",
          children: sw
        })]
      })
    }

    function ms(ww) {
      let {
        noaAction: dw,
        forceUpdate: xw,
        clashesWith: Ow,
        showPadGlyph: Hw
      } = ww;
      const {
        t: bw
      } = (0, sw.I)(), mw = (0, Mw.e)(dw), [Dw, Yw] = (0, Kw.useState)(!1), [nw, Vw] = (0, Kw.useState)("controls:clickToEnterNewBinding"), [Iw, Pw] = (0, Kw.useState)(null), [yw, Ew] = (0, Kw.useState)(null), fw = (0, Kw.useRef)(null);
      (0, Kw.useEffect)((() => {
        Dw && fw.current && fw.current.focus()
      }), [Dw]);
      const Jw = ow.v[dw].filter((ww => vw.k[ww]));
      let pw = null;
      const Tw = [],
        Uw = Ow.flatMap((ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ow.f.find((dw => dw.id === ww))) || void 0 === xw ? void 0 : xw.actions) && void 0 !== dw ? dw : []
        }));
      for (const sw of Uw) {
        if (sw === dw) continue;
        const ww = ow.v[sw];
        for (const dw of ww) Jw.includes(dw) && Tw.push(bw(ow.x[sw].translationKey, ow.x[sw].params))
      }
      Tw.length > 0 && (pw = bw("controls:sharedBindingsWarning") + " ", pw += Tw.join(", "));
      const iw = () => {
          Yw(!1), Pw(null), Vw("controls:clickToEnterNewBinding"), Ew(null)
        },
        aw = () => "BindingInput_" + dw;
      return (0, Nw.jsxs)(Sw.e, {
        level: 3,
        surface: "panel",
        className: Ww()("ControlRow", {
          WarningBorder: null !== pw
        }),
        children: [(0, Nw.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Nw.jsxs)("div", {
            className: "ControlName",
            children: [bw(ow.x[dw].translationKey, ow.x[dw].params), Hw && mw && (0, Nw.jsx)(tw.d, {
              glyph: mw,
              className: "ControlPadGlyph"
            })]
          }), (0, Nw.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Nw.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Jw.map((ww => (0, Nw.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Nw.jsx)("div", {
                  children: (0, ow.l)(ww)
                }), (0, Nw.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const sw = (0, ow.B)(dw, ww);
                    sw.isError() ? Ew(sw.asError().message) : Ew(null), xw()
                  },
                  children: "\xd7"
                })]
              }, ww))), !Dw && (0, Nw.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  Yw(!0), Ew(null)
                },
                children: (0, Nw.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Dw && (0, Nw.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Nw.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Nw.jsx)("div", {
                  className: "InputOverlay",
                  children: Iw ? (0, ow.l)(Iw) : (0, Nw.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: bw(nw)
                  })
                }), (0, Nw.jsx)("input", {
                  ref: fw,
                  id: aw(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ww => {
                    if ("Escape" === ww.code) return iw(), ww.preventDefault(), void ww.stopPropagation();
                    const dw = ww.code;
                    vw.e.includes(dw) ? (Ew(null), Pw(dw)) : (Ew("controls:keyIsReserved"), Pw(null)), ww.preventDefault(), ww.stopPropagation()
                  },
                  onMouseDown: ww => {
                    const dw = "Mouse" + (ww.button + 1);
                    document.activeElement && document.activeElement.id === aw() ? vw.e.includes(dw) ? (Ew(null), Pw(dw)) : (Ew("controls:keyIsReserved"), Pw(null)) : Vw("controls:enterNewBinding"), ww.stopPropagation()
                  },
                  onBlur: () => {
                    Vw("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Nw.jsx)(Cw.f, {
                onPointerDown: ww => {
                  ww.preventDefault()
                },
                onClick: () => {
                  (0, ow.e)(dw, Iw), xw(), iw()
                },
                className: "ControlBindingAddButton",
                disabled: null === Iw,
                children: bw("general:add")
              }), (0, Nw.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  iw()
                },
                children: "\xd7"
              })]
            }), yw && (0, Nw.jsx)("div", {
              className: "ControlBindingError",
              children: bw(yw)
            })]
          })]
        }), pw && (0, Nw.jsx)("div", {
          className: "ControlRowWarning",
          children: pw
        })]
      })
    }
  },
  13689: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(66),
      Kw = xw(1943),
      ow = xw(1446);
    const vw = (0, sw.forwardRef)((function(ww, dw) {
      let {
        icon: xw,
        title: sw,
        sub: vw,
        expanded: Ow,
        onClick: Ww
      } = ww;
      return (0, ow.jsxs)("button", {
        ref: dw,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Ow,
        onClick: Ww,
        children: [(0, ow.jsx)(Kw.b, {
          name: xw,
          className: "FeaturedSettingsEntryIcon"
        }), (0, ow.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, ow.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: sw
          }), (0, ow.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: vw
          })]
        }), (0, ow.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13695: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1446);

    function vw(ww) {
      let {
        label: dw,
        value: xw,
        swatches: sw,
        customLabel: vw,
        onChange: Ow
      } = ww;
      const Ww = !sw.some((ww => ww.colour === xw));
      return (0, ow.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, ow.jsx)("div", {
          className: "SliderText",
          children: dw
        }), (0, ow.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": dw,
          children: [sw.map((ww => (0, ow.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ww.colour === xw,
            "aria-label": ww.label,
            "data-pad-focusable": !0,
            className: Kw()("SettingsSwatch", {
              Selected: ww.colour === xw
            }),
            style: {
              background: ww.colour
            },
            onClick: () => {
              Ow(ww.colour)
            }
          }, ww.colour))), (0, ow.jsx)("label", {
            className: Kw()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Ww
            }),
            style: Ww ? {
              background: xw
            } : void 0,
            title: vw,
            "data-pad-focusable": !0,
            children: (0, ow.jsx)("input", {
              type: "color",
              "aria-label": vw,
              value: xw,
              onChange: ww => {
                Ow(ww.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11044: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Mw,
      g: () => yw,
      j: () => nw,
      n: () => Pw
    });
    var sw = xw(66),
      Kw = xw(11049),
      ow = xw(7419),
      vw = xw(1912),
      Ow = xw(5756),
      Ww = xw(1412),
      Sw = xw.n(Ww),
      Cw = xw(14),
      Hw = xw(2303),
      bw = xw(1897),
      mw = xw(2579),
      Dw = xw(11041),
      Yw = xw(11070),
      tw = xw(1446);

    function Mw(ww) {
      let {
        label: dw,
        onClick: xw,
        checked: sw,
        circleInfoText: Kw,
        className: Ow,
        disabled: Ww,
        note: Cw
      } = ww;
      return (0, tw.jsxs)("div", {
        "aria-disabled": Ww || void 0,
        "data-pad-focusable": !0,
        className: Sw()("SettingBox CheckboxContainer", {
          [Ow]: Ow,
          SettingBoxDisabled: Ww
        }),
        onClick: () => {
          Ww || xw(!sw)
        },
        children: [(0, tw.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, tw.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, tw.jsx)(ow.e, {
              className: "SettingsCheckbox",
              checked: sw,
              disabled: Ww,
              onChange: () => {}
            })
          }), (0, tw.jsxs)("div", {
            className: "CheckboxText",
            children: [dw, Kw && (0, tw.jsx)("span", {
              onClick: ww => ww.stopPropagation(),
              children: (0, tw.jsx)(vw.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Kw
              })
            })]
          })]
        }), Cw && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: Cw
        })]
      })
    }

    function nw(ww) {
      let {
        name: dw,
        onChange: xw,
        min: Kw,
        max: ow,
        step: Ow,
        initValue: Ww,
        circleInfoText: Cw,
        format: Hw,
        formatLabel: bw = Hw,
        className: mw,
        padStep: Dw,
        disabled: Yw = !1,
        selectableMax: Mw,
        cappedNote: nw,
        cappedNoteOnPush: Vw = !1,
        note: Iw,
        onChangeComplete: Pw,
        labelAction: yw
      } = ww;
      const [Ew, fw] = (0, sw.useState)(Ww), Jw = (0, sw.useRef)(Ww), [pw, Tw] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        Ww !== Jw.current && Tw(!1), Jw.current = Ww, fw(Ww)
      }), [Ww]), (0, sw.useEffect)((() => {
        Tw(!1)
      }), [Mw]);
      const Uw = void 0 !== Mw && Mw < ow,
        iw = Uw ? {
          "--slider-selectable": (Mw - Kw) / (ow - Kw)
        } : void 0,
        aw = Uw && nw && (!Vw || pw) ? nw : Iw,
        Aw = (0, tw.jsxs)("div", {
          className: "SliderText",
          children: [`${dw}: ${bw?bw(Ew):Ew}`, Cw && (0, tw.jsx)(vw.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Cw
          })]
        });
      return (0, tw.jsxs)("div", {
        className: Sw()("SettingBox SettingsSliderDiv", {
          [mw]: mw,
          SettingBoxDisabled: Yw,
          SliderCapped: Uw
        }),
        style: iw,
        children: [void 0 === yw && Aw, void 0 !== yw && (0, tw.jsxs)("div", {
          className: "SliderHeader",
          children: [Aw, yw]
        }), (0, tw.jsx)("div", {
          className: "SliderDiv",
          children: (0, tw.jsx)(Nw, {
            value: Ew,
            min: Kw,
            max: ow,
            step: Ow,
            onChange: ww => {
              if (Uw && ww > Mw && Tw(!0), Uw && ww >= Mw && Ew === Mw) return;
              const dw = Uw ? Math.min(ww, Mw) : ww;
              Uw && dw < Mw && Tw(!1), Jw.current = dw, fw(dw), xw(dw)
            },
            onChangeComplete: Pw && (() => {
              Pw(Jw.current)
            }),
            format: Hw,
            padStep: Dw,
            disabled: Yw
          })
        }), aw && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: aw
        })]
      })
    }
    const Vw = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Iw(ww) {
      var dw;
      return (null !== (dw = String(ww).split(".")[1]) && void 0 !== dw ? dw : "").length
    }

    function Nw(ww) {
      let {
        value: dw,
        min: xw,
        max: ow,
        step: vw,
        onChange: Ow,
        orientation: Ww,
        reverse: Sw,
        setIsChanging: Cw,
        tooltip: Hw,
        labels: bw,
        handleLabel: mw,
        format: Mw,
        onChangeStart: nw,
        onChangeComplete: Nw,
        padStep: Pw,
        disabled: yw = !1
      } = ww;
      const Ew = (0, sw.useRef)(null),
        fw = (0, sw.useRef)(null);
      (0, sw.useLayoutEffect)((() => {
        var ww, dw, xw;
        const sw = null !== (ww = null === (dw = Ew.current) || void 0 === dw ? void 0 : dw.querySelector(".rangeslider")) && void 0 !== ww ? ww : null;
        null === sw || void 0 === sw || sw.setAttribute("data-pad-slider", ""), null === sw || void 0 === sw || sw.setAttribute("data-pad-focusable", ""), null === sw || void 0 === sw || null === (xw = sw.querySelector(".rangeslider__handle")) || void 0 === xw || xw.setAttribute("data-pad-slider-handle", ""), fw.current = sw
      }), []), (0, sw.useLayoutEffect)((() => {
        var ww, dw;
        yw ? null === (ww = fw.current) || void 0 === ww || ww.setAttribute("aria-disabled", "true") : null === (dw = fw.current) || void 0 === dw || dw.removeAttribute("aria-disabled")
      }), [yw]);
      const Jw = Math.max(Iw(vw), Iw(xw)),
        pw = ww => {
          if (ww >= ow) return ow;
          if (ww <= xw) return xw;
          const dw = Number((Math.round((ww - xw) / vw) * vw + xw).toFixed(Jw));
          return Math.min(ow, Math.max(xw, dw))
        },
        Tw = (0, sw.useRef)(Nw);
      Tw.current = Nw, (0, sw.useEffect)((() => {
        const ww = Ew.current;
        if (!ww) return;
        const dw = ww => {
          var dw;
          Vw.has(ww.key) && (null === (dw = Tw.current) || void 0 === dw || dw.call(Tw))
        };
        return ww.addEventListener("keyup", dw), () => {
          ww.removeEventListener("keyup", dw)
        }
      }), []);
      const Uw = (0, sw.useRef)(null),
        iw = (0, sw.useRef)((() => {}));
      iw.current = () => {
        null === Cw || void 0 === Cw || Cw(!1), null === Nw || void 0 === Nw || Nw()
      }, (0, sw.useLayoutEffect)((() => {
        const ww = Uw.current,
          dw = Ew.current;
        let xw = !1;
        const sw = () => {
            ww.state.active && ww.handleEnd()
          },
          Kw = ww => {
            xw = Array.from(ww.touches).some((ww => ww.target instanceof Node && dw.contains(ww.target))), "touchcancel" !== ww.type || xw || sw()
          },
          ow = () => {
            xw || document.hasFocus() || sw()
          },
          vw = ww => {
            xw || ww.buttons !== 1 << [0, 2, 1][ww.button] || sw()
          };
        return dw.addEventListener("touchstart", Kw, !0), dw.addEventListener("touchend", Kw, !0), dw.addEventListener("touchcancel", Kw, !0), window.addEventListener("blur", ow), document.addEventListener("mousedown", vw, !0), () => {
          dw.removeEventListener("touchstart", Kw, !0), dw.removeEventListener("touchend", Kw, !0), dw.removeEventListener("touchcancel", Kw, !0), window.removeEventListener("blur", ow), document.removeEventListener("mousedown", vw, !0), document.removeEventListener("mousemove", ww.handleDrag), document.removeEventListener("mouseup", ww.handleEnd), ww.state.active && iw.current()
        }
      }), []);
      const aw = (0, sw.useRef)(!1);
      return (0, Dw.e)(fw, {
        adjust: ww => {
          if (yw) return;
          const sw = null !== Pw && void 0 !== Pw ? Pw : Math.max(vw, Math.round((ow - xw) / 20 / vw) * vw),
            Kw = pw(dw + ww * sw * (Sw ? -1 : 1));
          Kw !== dw && (null === nw || void 0 === nw || nw(), Ow(Kw), null === Nw || void 0 === Nw || Nw())
        },
        setFraction: ww => {
          if (yw) return;
          const sw = pw(xw + (Sw ? 1 - ww : ww) * (ow - xw));
          sw !== dw && (aw.current || (aw.current = !0, null === nw || void 0 === nw || nw()), Ow(sw))
        },
        endDrag: () => {
          aw.current && (aw.current = !1, null === Nw || void 0 === Nw || Nw())
        }
      }), (0, tw.jsx)("div", {
        ref: Ew,
        style: {
          display: "contents"
        },
        ...Yw.c,
        children: (0, tw.jsx)(Kw.e, {
          ref: Uw,
          value: dw,
          min: xw,
          max: ow,
          step: vw,
          onChange: (ww, dw) => {
            if ("keydown" !== dw.type) {
              if ("mousemove" === dw.type && 0 === dw.buttons) return void Uw.current.handleEnd();
              if (Uw.current.state.limit <= 0) return
            }
            Ow(pw(ww))
          },
          orientation: Ww,
          reverse: Sw,
          tooltip: Hw,
          labels: bw,
          handleLabel: mw,
          format: Mw,
          onChangeStart: () => {
            null === nw || void 0 === nw || nw(), null === Cw || void 0 === Cw || Cw(!0)
          },
          onChangeComplete: () => {
            iw.current()
          }
        })
      })
    }
    async function Pw() {
      const ww = bw.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Cw.c.get("gameState") || (0, Hw.q)() ? "confirm" : "cancel"
      });
      !0 === await ww.getResult() && (0, mw.reloadBloxd)()
    }

    function yw(ww) {
      let {
        label: dw,
        options: xw,
        value: sw,
        onChange: Kw,
        circleInfoText: ow,
        note: Ww
      } = ww;
      return (0, tw.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, tw.jsxs)("div", {
          className: "SliderText",
          children: [dw, ow && (0, tw.jsx)(vw.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ow
          })]
        }), (0, tw.jsx)(Ow.b, {
          ariaLabel: dw,
          options: xw,
          value: sw,
          onChange: Kw
        }), Ww && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: Ww
        })]
      })
    }
  },
  13431: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw,
      e: () => tw,
      h: () => Cw,
      l: () => nw,
      n: () => Vw,
      p: () => bw
    });
    var sw = xw(2428),
      Kw = xw(7539);
    const ow = ww => ww >= 56320 && ww <= 57343,
      vw = ww => ww >= 55296 && ww <= 56319,
      Ow = (ww, dw) => dw >= 2 && ow(ww.charCodeAt(dw - 1)) && vw(ww.charCodeAt(dw - 2)) ? dw - 2 : Math.max(0, dw - 1),
      Ww = (ww, dw) => {
        let xw;
        var sw, Kw;
        return xw = ww.start !== ww.end ? dw < 0 ? ww.start : ww.end : dw < 0 ? Ow(ww.value, ww.start) : (sw = ww.value, (Kw = ww.start) + 1 < sw.length && vw(sw.charCodeAt(Kw)) && ow(sw.charCodeAt(Kw + 1)) ? Kw + 2 : Math.min(sw.length, Kw + 1)), {
          value: ww.value,
          start: xw,
          end: xw
        }
      },
      Sw = ["text", "search", "url", "email", "tel", "password", "number"],
      Cw = ww => !(!(0, Kw.d)(ww) || ww.isContentEditable || ww.hasAttribute("data-pad-no-osk")) && (ww instanceof HTMLTextAreaElement || ww instanceof HTMLInputElement && Sw.includes(ww.type)),
      Hw = ww => null !== ww.selectionStart,
      bw = ww => {
        var dw, xw;
        const {
          value: sw
        } = ww;
        return {
          value: sw,
          start: null !== (dw = ww.selectionStart) && void 0 !== dw ? dw : sw.length,
          end: null !== (xw = ww.selectionEnd) && void 0 !== xw ? xw : sw.length
        }
      },
      mw = (ww, dw, xw) => {
        if (ww.readOnly) return;
        const Kw = ww instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Kw, "value").set.call(ww, dw.value), Hw(ww) && ww.setSelectionRange(dw.start, dw.end), (0, sw.e)(ww, new InputEvent("input", {
          bubbles: !0,
          inputType: xw
        }))
      };
    let Dw = !1;
    const Yw = (ww, dw) => !!document.execCommand(ww, !1, dw) || (Dw || (Dw = !0, console.warn(`execCommand("${ww}") failed; the on-screen keyboard is setting the value directly`)), !1),
      tw = (ww, dw) => {
        Yw("insertText", dw) || mw(ww, function(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const sw = ww.value.slice(0, ww.start),
            Kw = ww.value.slice(ww.end);
          let ow = xw < 0 ? dw.length : Math.max(0, xw - sw.length - Kw.length);
          ow > 0 && ow < dw.length && vw(dw.charCodeAt(ow - 1)) && ow--;
          const Ow = dw.slice(0, ow),
            Ww = sw.length + Ow.length;
          return {
            value: sw + Ow + Kw,
            start: Ww,
            end: Ww
          }
        }(bw(ww), dw, ww.maxLength), "insertText")
      },
      Mw = ww => {
        Yw("delete") || mw(ww, (ww => {
          const dw = ww.start === ww.end ? Ow(ww.value, ww.start) : ww.start;
          return {
            value: ww.value.slice(0, dw) + ww.value.slice(ww.end),
            start: dw,
            end: dw
          }
        })(bw(ww)), "deleteContentBackward")
      },
      nw = (ww, dw) => {
        if (!Hw(ww)) return;
        const xw = Ww(bw(ww), dw);
        ww.setSelectionRange(xw.start, xw.end)
      },
      Vw = ww => {
        Hw(ww) && 0 === ww.selectionStart && 0 === ww.selectionEnd && ww.setSelectionRange(ww.value.length, ww.value.length)
      }
  },
  13647: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => ow,
      j: () => vw,
      n: () => Kw,
      o: () => Ow
    });
    var sw = xw(2858);
    const Kw = "controllerPadShopOpen",
      ow = ww => sw.p.includes(ww),
      vw = ww => Object.values(ww).some((ww => !1 !== ww.canBuy && !ww.isRewardedAd)),
      Ow = (ww, dw, xw) => {
        var sw, Kw, vw, Ow;
        const Ww = ww.filter((ww => !ow(ww))),
          Sw = null !== dw && ww.includes(dw) ? dw : null;
        return null !== Sw && !ow(Sw) && xw(Sw) ? Sw : null !== (sw = null !== (Kw = null !== (vw = null !== (Ow = Ww.find(xw)) && void 0 !== Ow ? Ow : Ww[0]) && void 0 !== vw ? vw : Sw) && void 0 !== Kw ? Kw : ww[0]) && void 0 !== sw ? sw : null
      },
      Ww = ww => ww.userInput || ww.isRewardedAd || "boolean" === typeof ww.isSelected ? null : JSON.stringify([ww.image, ww.cost, ww.currency, ww.amount, ww.customTitle, ww.buyButtonText, ww.description, ww.canBuy])
  },
  13666: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      d: () => Cw
    });
    var sw = xw(66),
      Kw = xw(2038),
      ow = xw(2823),
      vw = xw(1985),
      Ow = xw(2013),
      Ww = xw(1446);
    const Sw = () => {
        const ww = (0, vw.x)();
        if ((0, sw.useEffect)((() => {
            (0, vw.o)()
          }), []), !ww) return null;
        const {
          ControllerCategory: dw
        } = ww;
        return (0, Ww.jsx)(Ow.d, {
          children: (0, Ww.jsx)(dw, {})
        })
      },
      Cw = () => {
        var ww;
        const dw = (0, vw.x)(),
          [, xw] = (0, sw.useReducer)((ww => ww + 1), 0);
        return (0, Kw.h)(ow.b, xw), null !== (ww = null === dw || void 0 === dw ? void 0 : dw.hasActivePad()) && void 0 !== ww && ww
      }
  },
  13417: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Cw,
      G: () => pw,
      I: () => yw,
      L: () => Ew,
      M: () => Mw,
      Q: () => Sw,
      R: () => Hw,
      d: () => nw,
      f: () => Jw,
      i: () => Pw,
      j: () => Nw,
      m: () => Yw,
      q: () => tw,
      t: () => mw,
      v: () => Dw,
      z: () => fw
    });
    var sw = xw(17),
      Kw = xw(2428),
      ow = xw(13425),
      vw = xw(13431),
      Ow = xw(3358),
      Ww = xw(2447);
    const Sw = ww => (0, vw.h)(ww),
      Cw = ww => {
        const dw = ww.getBoundingClientRect();
        return {
          x: dw.left + dw.width / 2,
          y: dw.top + dw.height / 2
        }
      },
      Hw = (ww, dw, xw) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ww.x,
        clientY: ww.y,
        screenX: ww.x,
        screenY: ww.y,
        button: dw,
        buttons: xw,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      bw = (ww, dw) => {
        (0, Kw.e)(ww, dw)
      },
      mw = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const sw = 0 === xw ? 1 : 2;
        bw(ww, new PointerEvent("pointerdown", Hw(dw, xw, sw))), bw(ww, new MouseEvent("mousedown", Hw(dw, xw, sw)))
      },
      Dw = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        bw(ww, new PointerEvent("pointerup", Hw(dw, xw, 0))), bw(ww, new MouseEvent("mouseup", Hw(dw, xw, 0)))
      },
      Yw = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        mw(ww, dw, xw), Dw(ww, dw, xw), bw(ww, 0 === xw ? new MouseEvent("click", Hw(dw, 0, 0)) : new MouseEvent("contextmenu", Hw(dw, 2, 0)))
      },
      tw = function(ww, dw, xw) {
        let {
          leaveBelow: sw = null,
          enterBelow: Kw = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ww !== dw) {
          if (null !== ww && void 0 !== ww && ww.isConnected) {
            const Kw = {
              ...Hw(xw, 0, 0),
              relatedTarget: dw
            };
            bw(ww, new PointerEvent("pointerout", Kw)), bw(ww, new MouseEvent("mouseout", Kw));
            const ow = ww => !!dw && ww.contains(dw) || !!sw && ww.contains(sw);
            for (let dw = ww; dw && !ow(dw); dw = dw.parentElement) bw(dw, new PointerEvent("pointerleave", {
              ...Kw,
              bubbles: !1
            })), bw(dw, new MouseEvent("mouseleave", {
              ...Kw,
              bubbles: !1
            }))
          }
          if (dw) {
            const sw = {
              ...Hw(xw, 0, 0),
              relatedTarget: ww
            };
            bw(dw, new PointerEvent("pointerover", sw)), bw(dw, new MouseEvent("mouseover", sw));
            const ow = [],
              vw = dw => !(null === ww || void 0 === ww || !ww.isConnected) && dw.contains(ww) || !!Kw && dw.contains(Kw);
            for (let ww = dw; ww && !vw(ww); ww = ww.parentElement) ow.push(ww);
            for (const ww of ow.reverse()) bw(ww, new PointerEvent("pointerenter", {
              ...sw,
              bubbles: !1
            })), bw(ww, new MouseEvent("mouseenter", {
              ...sw,
              bubbles: !1
            }));
            bw(dw, new PointerEvent("pointermove", Hw(xw, 0, 0))), bw(dw, new MouseEvent("mousemove", Hw(xw, 0, 0)))
          }
        } else dw && (bw(dw, new PointerEvent("pointermove", Hw(xw, 0, 0))), bw(dw, new MouseEvent("mousemove", Hw(xw, 0, 0))))
      },
      Mw = ww => {
        sw.m.Mb(ow.g, ww)
      },
      nw = ww => {
        if (Sw(ww)) return void Mw(ww);
        const dw = ww.hasAttribute("data-pad-focusable") ? ww.querySelector("a[href]") : null,
          xw = null !== dw && void 0 !== dw ? dw : ww;
        Yw(xw, Cw(xw))
      },
      Vw = ".Dropdown-root.is-open",
      Iw = ww => {
        const dw = ww.querySelector(".Dropdown-control");
        return (0, Ww.i)((() => {
          nw(dw)
        })), dw
      },
      Nw = ww => {
        var dw;
        const xw = null !== (dw = ww.closest(Vw)) && void 0 !== dw ? dw : ww.querySelector(Vw);
        return xw ? Iw(xw) : null
      },
      Pw = ww => {
        for (const dw of document.querySelectorAll(Vw)) dw.contains(ww) || Iw(dw)
      },
      yw = ww => null !== ww.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Ew = ww => {
        const dw = ww ? document.elementFromPoint(ww.x, ww.y) : null;
        return !(null === dw || void 0 === dw || !dw.closest("[data-pad-repeat]"))
      },
      fw = ww => {
        var dw;
        return null !== (dw = [...ww.querySelectorAll("[data-pad-back]")].find(Ow.l)) && void 0 !== dw ? dw : null
      },
      Jw = ww => {
        const dw = fw(ww);
        return !!dw && (nw(dw), !0)
      },
      pw = ww => {
        var dw, xw, sw, Kw;
        return null !== (dw = null !== (xw = null !== (sw = ww.getAttribute("data-pad-key")) && void 0 !== sw ? sw : ww.getAttribute("href")) && void 0 !== xw ? xw : null === (Kw = ww.querySelector("a[href]")) || void 0 === Kw ? void 0 : Kw.getAttribute("href")) && void 0 !== dw ? dw : null
      }
  },
  11041: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => vw
    });
    var sw = xw(66);
    const Kw = new WeakMap,
      ow = ww => {
        var dw;
        const xw = ww.closest("[data-pad-slider]");
        return xw && null !== (dw = Kw.get(xw)) && void 0 !== dw ? dw : null
      },
      vw = (ww, dw) => {
        const xw = (0, sw.useRef)(dw);
        xw.current = dw, (0, sw.useEffect)((() => {
          if (ww.current) return ((ww, dw) => (Kw.set(ww, dw), () => {
            Kw.get(ww) === dw && Kw.delete(ww)
          }))(ww.current, {
            adjust: ww => {
              xw.current.adjust(ww)
            },
            setFraction: ww => {
              xw.current.setFraction(ww)
            },
            endDrag: () => {
              xw.current.endDrag()
            }
          })
        }), [ww])
      }
  },
  13607: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Kw
    });
    let sw = null;

    function Kw() {
      sw = performance.now()
    }

    function ow() {
      return sw
    }
  },
  13681: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => vw,
      h: () => Ow,
      k: () => Ww
    });
    var sw = xw(17);
    const Kw = "touchSprintChanged";
    let ow = !0;

    function vw() {
      return ow
    }

    function Ow(ww) {
      ww !== ow && (ow = ww, sw.m.Mb(Kw, ww))
    }

    function Ww(ww, dw) {
      return null !== ww && null !== dw && ww > dw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
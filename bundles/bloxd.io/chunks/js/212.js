export const id = 212;
export const ids = [212];
export const modules = {
  13656: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(19),
      Vh = Bh(1467),
      kh = Bh(10949),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        note: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), {
        clientEscMenuOptions: vh
      } = (0, xh.m)(["clientEscMenuOptions"]);
      return (0, Oh.jsx)(kh.b, {
        label: Bh("touchSettings:actionButtons"),
        checked: vh.touchActionButtons,
        onClick: hh => {
          xh.d.setClientEscMenuOptions({
            touchActionButtons: hh
          })
        },
        circleInfoText: Bh("touchSettings:actionButtonsInfo"),
        note: bh
      })
    }
  },
  13644: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rx,
      e: () => Zx
    });
    var xh = Bh(1467),
      Vh = Bh(52),
      kh = Bh(2610),
      Oh = Bh(2613),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(1546),
      nh = Bh(1924),
      oh = Bh(19),
      Wh = Bh(87),
      Th = Bh(757),
      Hh = Bh(10949),
      th = Bh(4869),
      fh = Bh(2619),
      Xh = Bh(2625),
      Kh = Bh(13648),
      mh = Bh(13656),
      wh = Bh(429),
      lh = Bh(1364);
    const Ch = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function ih() {
      const {
        t: hh
      } = (0, xh.D)(), {
        joystickMode: bh,
        touchSpeedCurve: Bh,
        autorun: Vh,
        jumpLock: kh,
        touchEdgeGuard: Oh
      } = (0, oh.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, lh.jsxs)(lh.Fragment, {
        children: [(0, lh.jsx)(Hh.f, {
          label: hh("settingsMenu:joystick"),
          options: wh.dc.map((bh => ({
            value: bh,
            label: hh(Ch[bh])
          }))),
          value: bh,
          onChange: hh => {
            oh.d.setClientEscMenuOptions({
              joystickMode: hh
            })
          },
          circleInfoText: hh("settingsMenu:joystickInfo")
        }), (0, lh.jsx)(Hh.b, {
          label: hh("settingsMenu:preciseWalking"),
          checked: Bh,
          onClick: hh => {
            oh.d.setClientEscMenuOptions({
              touchSpeedCurve: hh
            })
          },
          circleInfoText: hh("settingsMenu:preciseWalkingInfo")
        }), (0, lh.jsx)(Hh.b, {
          label: hh("settingsMenu:autoRun"),
          checked: Vh,
          onClick: hh => {
            oh.d.setClientEscMenuOptions({
              autorun: hh
            })
          },
          circleInfoText: hh("settingsMenu:autoRunInfo")
        }), (0, lh.jsx)(Hh.b, {
          label: hh("settingsMenu:jumpLock"),
          checked: kh,
          onClick: hh => {
            oh.d.setClientEscMenuOptions({
              jumpLock: hh
            })
          },
          circleInfoText: hh("settingsMenu:jumpLockInfo")
        }), (0, lh.jsx)(Hh.b, {
          label: hh("touchSettings:stopAtEdges"),
          checked: Oh,
          onClick: hh => {
            oh.d.setClientEscMenuOptions({
              touchEdgeGuard: hh
            })
          },
          circleInfoText: hh("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var Yh = Bh(1950),
      Qh = Bh(13664),
      Lh = Bh(4924),
      ph = Bh(4997);

    function dh() {
      const {
        t: hh
      } = (0, xh.D)(), {
        gameState: bh
      } = (0, oh.m)(["gameState"]), Bh = (0, Qh.k)((0, th.h)("runningSpeed"), (0, th.h)("walkingSpeed")), Vh = !(0, Lh.w)((0, ph.f)().hudElements, "sprint");
      return "inGame" !== bh || Bh ? (0, lh.jsx)(Hh.b, {
        label: hh("touchSettings:sprintKey"),
        checked: Vh,
        onClick: hh => {
          (0, Lh.Z)("sprint", !hh), (0, Yh.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: hh ? "show" : "hide"
          })
        },
        circleInfoText: hh("touchSettings:sprintKeyInfo")
      }) : null
    }
    var Ih = Bh(13667);

    function Jh() {
      const {
        t: hh
      } = (0, xh.D)(), {
        clientEscMenuOptions: bh
      } = (0, oh.m)(["clientEscMenuOptions"]);
      return (0, Ih.b)() ? (0, lh.jsx)(Hh.b, {
        label: hh("settingsMenu:vibration"),
        checked: bh.vibration,
        onClick: hh => {
          oh.d.setClientEscMenuOptions({
            vibration: hh
          })
        },
        circleInfoText: hh("settingsMenu:vibrationInfo")
      }) : null
    }
    var Sh = Bh(66),
      ah = Bh(13669),
      Nh = Bh(1835),
      gh = Bh(1806),
      Fh = Bh(1867),
      sh = Bh(8226);

    function qh(hh) {
      let {
        className: bh,
        keepPlace: Bh
      } = hh;
      return Bh ? (0, lh.jsx)("div", {
        className: Zh()(bh, "Placeholder")
      }) : null
    }

    function zh(hh) {
      let {
        id: bh,
        elements: Bh,
        actionButtons: Vh,
        keyNames: kh,
        className: Oh,
        keepPlace: vh,
        onHidden: Zh
      } = hh;
      const {
        t: Rh
      } = (0, xh.D)();
      if (!sh.h[bh].hide) return (0, lh.jsx)(qh, {
        className: Oh,
        keepPlace: vh
      });
      const oh = (0, Lh.w)(Bh, bh);
      return (0, lh.jsx)(nh._, {
        className: Oh,
        ariaLabel: Rh(oh ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, sh.w)(bh, Vh, Rh, kh)
        }),
        pressed: !oh,
        onClick: () => {
          Zh(bh, !oh)
        },
        children: (0, lh.jsx)(Nh.b, {
          name: oh ? "eye-slash" : "eye"
        })
      })
    }

    function ch(hh) {
      var bh, Bh;
      let {
        id: Vh,
        elements: kh,
        actionButtons: Oh,
        keyNames: vh,
        className: Zh,
        keepPlace: Rh,
        onlyWhenMoved: oh,
        locked: Wh,
        sizeOnly: Th = !1,
        onReset: Hh
      } = hh;
      const {
        t: th
      } = (0, xh.D)(), fh = Th ? 1 === (null !== (bh = null === (Bh = kh[Vh]) || void 0 === Bh ? void 0 : Bh[2]) && void 0 !== bh ? bh : 1) : (0, Lh.I)(kh[Vh]);
      return oh && fh ? (0, lh.jsx)(qh, {
        className: Zh,
        keepPlace: Rh
      }) : (0, lh.jsx)(nh._, {
        className: Zh,
        disabled: fh || Wh,
        ariaLabel: th("hudLayout:resetElement", {
          name: (0, sh.w)(Vh, Oh, th, vh)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Vh
        },
        onClick: hh => {
          oh && eh(hh.currentTarget), Hh(Vh)
        },
        children: (0, lh.jsx)(Nh.b, {
          name: "rotate-left"
        })
      })
    }

    function Dh(hh) {
      let {
        id: bh,
        actionButtons: Bh,
        keyNames: Vh,
        className: kh,
        keepPlace: Oh,
        locked: vh,
        lockable: Zh,
        onLocked: Rh
      } = hh;
      const {
        t: oh
      } = (0, xh.D)();
      return Zh || vh ? (0, lh.jsx)(nh._, {
        className: kh,
        ariaLabel: oh(vh ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, sh.w)(bh, Bh, oh, Vh)
        }),
        pressed: vh,
        active: vh,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${vh?"unlock":"lock"}:${bh}`
        },
        onClick: () => {
          Rh(bh, !vh)
        },
        children: (0, lh.jsx)(Nh.b, {
          name: vh ? "lock" : "lock-open"
        })
      }) : (0, lh.jsx)(qh, {
        className: kh,
        keepPlace: Oh
      })
    }

    function jh(hh) {
      let {
        className: bh,
        open: Bh,
        name: Vh,
        onToggle: kh
      } = hh;
      const {
        t: Oh
      } = (0, xh.D)();
      return (0, lh.jsx)(nh._, {
        className: bh,
        ariaLabel: Oh(Bh ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Vh
        }),
        pressed: Bh,
        analyticsClick: {
          id: "hud_layout.children",
          value: Bh ? "close" : "open"
        },
        onClick: () => {
          kh(!Bh)
        },
        children: (0, lh.jsx)(Nh.b, {
          name: Bh ? "angle-up" : "angle-down"
        })
      })
    }

    function eh(hh) {
      const bh = hh.closest("[data-hud-row]"),
        Bh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".HudElementRowName");
      bh && Bh && function(hh, bh) {
        var Bh;
        hh.contains(document.activeElement) && bh.focus({
          preventScroll: !0
        }), null === (Bh = (0, Fh.g)()) || void 0 === Bh || Bh.handOverPadFocus(hh, bh)
      }(bh, Bh)
    }

    function Gh() {
      const {
        t: hh
      } = (0, xh.D)();
      return (0, lh.jsx)(nh._, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: hh => {
          eh(hh.currentTarget), oh.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: hh("hudLayout:fixJoystick")
      })
    }
    var yh = Bh(1559),
      Ph = Bh(5606),
      rh = Bh(6195),
      Uh = Bh(8204),
      Ah = Bh(8222);
    const Mh = 1.65,
      Eh = .68,
      uh = 1,
      hb = 14,
      bb = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Bb = 5,
      xb = ["Above", "Below", "Left", "Right"],
      Vb = (hh, bh) => hh.left <= bh.left && hh.top <= bh.top && hh.right >= bh.right && hh.bottom >= bh.bottom;
    var kb = Bh(4992),
      Ob = Bh(5002),
      vb = Bh(6654),
      Zb = Bh(133),
      Rb = Bh(1937),
      nb = Bh(8214),
      ob = Bh(4914);
    const Wb = hh => ({
      [sh.g]: hh
    });

    function Tb(hh) {
      let {
        id: bh,
        slot: Bh,
        icon: xh,
        label: kh,
        hidden: Oh,
        className: vh,
        face: Rh
      } = hh;
      const nh = (0, Vh.useRef)(null);
      return (0, Vh.useLayoutEffect)((() => {
        Rh && nh.current && (0, nb.o)(nh.current, Rh)
      }), [Rh]), (0, lh.jsxs)("div", {
        className: Zh()("TouchKeyHit", `TouchSlot${Bh}`, vh, {
          HudPreviewGhost: Oh.has(bh)
        }),
        ...Wb(bh),
        children: [Rh && (0, lh.jsx)("div", {
          ref: nh,
          className: Zh()("TouchKey", {
            Labelled: Rh.classList.contains("Labelled")
          })
        }), !Rh && (0, lh.jsxs)("div", {
          className: Zh()("TouchKey", {
            Labelled: void 0 !== kh
          }),
          children: [xh && (0, lh.jsx)(Nh.b, {
            name: xh
          }), void 0 !== kh && (0, lh.jsx)("span", {
            className: "TouchKeyLabel",
            children: kh
          })]
        })]
      })
    }

    function Hb(hh) {
      let {
        item: bh,
        selected: Bh
      } = hh;
      const xh = (0, Vh.useRef)(null);
      return (0, Vh.useLayoutEffect)((() => {
        xh.current && (0, nb.o)(xh.current, bh)
      }), [bh]), (0, lh.jsx)("div", {
        ref: xh,
        className: Zh()("InvenItem", {
          Selected: Bh
        })
      })
    }
    const tb = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function fb(hh) {
      let {
        id: bh,
        hidden: Bh,
        parked: xh,
        unslotted: Vh
      } = hh;
      return (0, lh.jsx)("div", {
        className: Zh()("TopRightIcon", Ob.r[bh], {
          HudPreviewGhost: Bh.has(bh),
          [kb.e]: void 0 !== xh,
          [kb.h]: Vh
        }),
        style: void 0 === xh ? void 0 : {
          "--parked": xh
        },
        children: (0, lh.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Wb(bh),
          children: (0, lh.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, lh.jsx)(Nh.b, {
              name: tb[bh]
            })
          })
        })
      })
    }

    function Xb(hh) {
      let {
        portraitPhone: bh,
        hidden: Bh,
        moved: xh
      } = hh;
      const Vh = [...Lh.G].reverse(),
        kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh))),
        Oh = (0, ob.b)();
      return (0, lh.jsx)("div", {
        className: Zh()("TopRightIcons TouchInGame", {
          Column: bh
        }),
        children: Vh.map((hh => {
          const bh = kh.indexOf(hh);
          return [(0, lh.jsx)(fb, {
            id: hh,
            hidden: Bh,
            parked: bh < 0 ? void 0 : bh,
            unslotted: Bh.has(hh) && xh.has(hh)
          }, hh), "settings" === hh && Oh && (0, lh.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, lh.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, lh.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, lh.jsx)(Nh.b, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function Kb(hh) {
      let {
        social: bh,
        hidden: Bh,
        moved: xh
      } = hh;
      const Vh = Lh.R.filter((hh => bh || "social" !== hh)),
        kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh)));
      return (0, lh.jsx)("div", {
        className: "LeftMenuButtons",
        ...Wb("menuRow"),
        children: Vh.map((hh => {
          const bh = kh.indexOf(hh);
          return (0, lh.jsxs)("div", {
            className: Zh()("SecondaryButton LeftMenuButton", Ob.r[hh], {
              HudPreviewGhost: Bh.has(hh),
              [kb.e]: bh >= 0
            }),
            style: bh < 0 ? void 0 : {
              "--parked": bh
            },
            ...Wb(hh),
            children: ["settings" === hh && (0, lh.jsx)(Rb.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== hh && (0, lh.jsx)(Nh.b, {
              name: tb[hh]
            })]
          }, hh)
        }))
      })
    }

    function mb() {
      return (0, lh.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, lh.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, lh.jsx)("div", {
            className: "SocialBar",
            children: (0, lh.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, lh.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, lh.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, lh.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, lh.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lh.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lh.jsx)(Nh.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, lh.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, lh.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, lh.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, lh.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lh.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lh.jsx)(Nh.b, {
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
    const wb = [{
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

    function lb(hh) {
      let {
        ghost: bh
      } = hh;
      const {
        t: Bh
      } = (0, xh.D)();
      return (0, lh.jsx)("div", {
        className: Zh()("EffectInfosWrapper", {
          HudPreviewGhost: bh
        }),
        ...Wb("effects"),
        children: wb.map((hh => {
          let {
            icon: bh,
            labelKey: xh,
            level: Vh,
            leftMs: kh
          } = hh;
          return (0, lh.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, lh.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, lh.jsx)(Nh.b, {
                name: bh
              })
            }), (0, lh.jsxs)("div", {
              className: Zh()("EffectInfoRightSide", {
                Untimed: null === kh
              }),
              children: [(0, lh.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, lh.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Bh(xh)
                }), Vh > 1 && (0, lh.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Zb.A)(Vh)
                })]
              }), null !== kh && (0, lh.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Zb.V)(kh)
              })]
            })]
          }, xh)
        }))
      })
    }
    var Cb = Bh(7401),
      ib = Bh(7145);
    const Yb = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Qb = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Lb = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      pb = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function db(hh) {
      let {
        presence: bh,
        portraitPhone: Bh,
        hidden: Vh,
        actionButtons: kh,
        joystickFixed: Oh,
        keysAbove: vh,
        auraBar: nh,
        moved: oh,
        newHud: Th = !1
      } = hh;
      const {
        t: Hh
      } = (0, xh.D)(), {
        faces: th,
        items: fh
      } = bh, Xh = hh => ({
        HudPreviewGhost: (0, sh.I)(hh, Th).some((hh => Vh.has(hh)))
      }), Kh = (0, lh.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, lh.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, lh.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, lh.jsx)("div", {
          className: "InGameHeaderGameName",
          children: Hh("hudLayout:previewGameName")
        })]
      });
      return (0, lh.jsxs)("div", {
        className: Zh()("InGameUi HudPreviewInGameUi", {
          [Cb.c]: Th
        }),
        children: [Th && (0, lh.jsxs)("div", {
          className: ib.s,
          children: [Kh, (0, lh.jsx)(Kb, {
            social: Wh.featureFlags.useSocialFeatures,
            hidden: Vh,
            moved: oh
          })]
        }), !Th && (0, lh.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: Kh
        }), (0, lh.jsx)("div", {
          className: "TopLeftElements",
          children: (0, lh.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, lh.jsxs)("div", {
              className: Zh()("Chat", {
                MinTouchText: Th
              }),
              children: [(0, lh.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Hh("hudLayout:previewChatLine"), Hh("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Hh("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((hh => (0, lh.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, lh.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, lh.jsx)("div", {
                      className: "IndividualText",
                      children: hh
                    })
                  })
                }, hh)))
              }), !Th && (0, lh.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, lh.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Zh()("ChatIconWrapper SmallTextLight", Xh("chat")),
                  ...Wb("chat"),
                  children: (0, lh.jsx)(Nh.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, lh.jsx)("div", {
                  className: "QuickChat",
                  children: (0, lh.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Zh()("QuickChatIconWrapper SmallTextLight", Xh("quickChat")),
                    ...Wb("quickChat"),
                    children: (0, lh.jsx)(Nh.b, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !Th && (0, lh.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, lh.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, lh.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, lh.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Wb("menu"),
                children: (0, lh.jsx)(Xb, {
                  portraitPhone: Bh,
                  hidden: Vh,
                  moved: oh
                })
              })
            }), Wh.featureFlags.useSocialFeatures && (0, lh.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, lh.jsx)(mb, {})
            })]
          })
        }), (0, lh.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, lh.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, lh.jsxs)("div", {
            className: "TouchInteractKey",
            ...Wb("interact"),
            children: [(0, lh.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, lh.jsx)(Nh.b, {
                name: "hand-back-point-up"
              })
            }), (0, lh.jsx)("div", {
              children: Hh("hudLayout:previewInteract")
            })]
          })
        }), (0, lh.jsx)("div", {
          className: "BottomCentre",
          children: (0, lh.jsxs)("div", {
            className: "BottomElements",
            children: [(0, lh.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, lh.jsx)(lb, {
                ghost: Vh.has("effects")
              })
            }), (0, lh.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, lh.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Wb("hotbar"),
                children: (0, lh.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, lh.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, lh.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, lh.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, lh.jsx)(Nh.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), nh && (0, lh.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, lh.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, lh.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vb.e)("glint"),
                    alt: ""
                  }), (0, lh.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, lh.jsx)(Rh.c, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, lh.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, lh.jsx)("div", {
                className: "HotBarRow",
                children: (0, lh.jsx)("div", {
                  className: Zh()("HotBarContainer Touch", {
                    KeysAbove: vh
                  }),
                  children: (0, lh.jsxs)("div", {
                    className: "HotBar",
                    ...Wb("hotbar"),
                    children: [(0, lh.jsxs)("div", {
                      className: Zh()("TouchInventoryKeys", {
                        NoAuraBar: !nh
                      }),
                      children: [(0, lh.jsx)("div", {
                        className: Zh()("TouchInventoryKey ShopKey", Xh("shop"), {
                          Hidden: !bh.shop
                        }),
                        ...Wb("shop"),
                        children: (0, lh.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lh.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lh.jsx)(Nh.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, lh.jsx)("div", {
                        className: Zh()("TouchInventoryKey BagKey", Xh("bag"), {
                          Hidden: !bh.bag
                        }),
                        ...Wb("bag"),
                        children: (0, lh.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lh.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lh.jsx)(Nh.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, lh.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== fh && fh.map(((hh, bh) => (0, lh.jsx)(Hb, {
                        item: hh,
                        selected: hh.classList.contains("Selected")
                      }, bh))), null === fh && Lb.map((hh => {
                        const bh = pb[hh];
                        return (0, lh.jsx)("div", {
                          className: Zh()("InvenItem", {
                            Selected: 0 === hh
                          }),
                          children: bh && (0, lh.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, lh.jsx)(Nh.b, {
                              name: bh
                            })
                          })
                        }, hh)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, lh.jsx)("div", {
              className: "BottomRightElements",
              children: (0, lh.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== th && nb.i.map((hh => {
                  const bh = th[hh];
                  return !bh && "U" === hh && kh && th.A ? (0, lh.jsx)(Tb, {
                    id: "use",
                    slot: hh,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Vh
                  }, hh) : bh && (0, lh.jsx)(Tb, {
                    id: nb.g[hh],
                    slot: hh,
                    face: bh,
                    className: Yb[hh],
                    hidden: Vh
                  }, hh)
                })), (0, nb.t)(bh, kh).map((hh => (0, lh.jsx)(Tb, {
                  id: nb.g[hh],
                  slot: hh,
                  icon: Qb[hh].icon,
                  label: Hh(Qb[hh].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Vh
                }, hh))), null === th && (0, lh.jsxs)(lh.Fragment, {
                  children: [(0, lh.jsx)(Tb, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Vh
                  }), (0, lh.jsx)(Tb, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Vh
                  }), kh && (0, lh.jsxs)(lh.Fragment, {
                    children: [(0, lh.jsx)(Tb, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Vh
                    }), (0, lh.jsx)(Tb, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Vh
                    })]
                  }), (0, nb.k)(kh).map((hh => (0, lh.jsx)(Tb, {
                    id: nb.g[hh],
                    slot: hh,
                    icon: Qb[hh].icon,
                    label: Hh(Qb[hh].labelKey),
                    hidden: Vh
                  }, hh))), (0, lh.jsx)(Tb, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Vh
                  }), (0, lh.jsx)(Tb, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Vh
                  }), (0, lh.jsx)(Tb, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Vh
                  })]
                })]
              })
            })]
          })
        }), (0, lh.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, lh.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, lh.jsxs)("div", {
              className: Zh()("Joystick Resting HudPreviewJoystick", {
                Floating: !Oh
              }),
              ...Wb("joystick"),
              children: [(0, lh.jsx)("div", {
                className: "JoystickBase"
              }), (0, lh.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), bh.sprint && (0, lh.jsx)("div", {
            className: Zh()("TouchSprintHit", Xh("sprint"), {
              AtHome: !Oh
            }),
            ...Wb("sprint"),
            children: (0, lh.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, lh.jsx)(Nh.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Ib = Bh(1384),
      Jb = Bh(7399),
      Sb = Bh(7406);
    const ab = "HudPreviewDoc",
      Nb = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      gb = new Set([ab, ...Object.values(Nb), ...Object.values(Sb.d)]),
      Fb = new Set(Lh.y.map(Ob.H)),
      sb = new Set(Ob.k),
      qb = 'style, link[rel="stylesheet"]';

    function zb(hh, bh, Bh, xh) {
      const Vh = new Map,
        kh = new Set,
        Oh = new URL(hh.baseURI).origin,
        vh = bh => {
          var Bh;
          if ("LINK" !== bh.nodeName) return !0;
          const xh = null === (Bh = bh.getAttribute("href")) || void 0 === Bh ? void 0 : Bh.trim();
          if (!xh) return !1;
          try {
            return new URL(xh, hh.baseURI).origin === Oh
          } catch {
            return !1
          }
        };
      let Zh = null;
      const Rh = () => {
          Zh !== (0 === kh.size) && (Zh = 0 === kh.size, null === xh || void 0 === xh || xh(Zh))
        },
        nh = hh => {
          const bh = hh.cloneNode(!0);
          if ("LINK" === bh.tagName) {
            kh.add(bh);
            const hh = () => {
              kh.delete(bh), Rh()
            };
            bh.addEventListener("load", hh), bh.addEventListener("error", hh), Bh && bh.addEventListener("load", Bh)
          }
          return bh
        },
        oh = () => {
          const xh = function(hh) {
              const bh = [...hh.body.children].filter((hh => hh.matches(qb)));
              return [...hh.head.querySelectorAll(qb), ...bh]
            }(hh).filter(vh),
            Oh = new Set(xh);
          for (const [hh, bh] of Vh) Oh.has(hh) || (bh.remove(), Vh.delete(hh), kh.delete(bh));
          let Zh = null;
          for (let hh = xh.length - 1; hh >= 0; hh--) {
            const kh = xh[hh];
            let Oh = Vh.get(kh);
            Oh ? "STYLE" === kh.tagName && Oh.textContent !== kh.textContent && (Oh.textContent = kh.textContent, null === Bh || void 0 === Bh || Bh()) : (Oh = nh(kh), Vh.set(kh, Oh), bh.head.insertBefore(Oh, Zh)), Zh = Oh
          }
          Rh()
        };
      oh();
      const Wh = new MutationObserver(oh);
      return Wh.observe(hh.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Wh.observe(hh.body, {
        childList: !0
      }), () => {
        Wh.disconnect()
      }
    }

    function cb(hh, bh, Bh) {
      const xh = [...hh.documentElement.classList].filter((hh => !gb.has(hh) && !sb.has(hh))),
        Vh = [...bh.documentElement.classList].filter((hh => sb.has(hh))),
        kh = [ab, Nb.hotbar, Nb.hasShop, Nb.hasBag, ...Object.values(Sb.d)];
      "above" === Bh ? kh.push(Nb.keysAbove) : "bagOnly" === Bh && kh.push(Nb.bagOnly), bh.documentElement.className = [...xh, ...kh, ...Vh].join(" ")
    }
    const Db = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      jb = Object.values(Sb.g);

    function eb(hh, bh, Bh, xh, Vh) {
      let kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Oh = (0, Lh.C)(Bh, xh, "joystick"),
        vh = (0, Ob.L)((0, Ob._)(Bh, xh, Vh), xh),
        Zh = vh.classes.filter((hh => !Fb.has(hh))),
        Rh = bh.documentElement,
        nh = Bh.hudLayouts[xh].hudSafe,
        oh = (0, Ob.O)(nh, window.innerWidth, window.innerHeight, Gb(), nh ? (0, Ob.$)(bh) : 0);
      (0, Ob.db)({
        ...vh,
        classes: Zh
      }, {
        vars: Rh,
        safe: Rh,
        classes: Rh
      }), Rh.style.setProperty("--preview-joystick-shift-left", `${oh[3]}px`), Rh.style.setProperty("--preview-joystick-shift-bottom", `${oh[2]}px`), Rh.style.setProperty("--preview-joystick-scale", String(Oh[2])), (0, Jb.h)(Rh, bh, Bh, xh, kh);
      for (const Wh of Db) Rh.style.setProperty(Wh, hh.documentElement.style.getPropertyValue(Wh) || "0px");
      for (const Wh of jb) Rh.style.setProperty(Wh, hh.documentElement.style.getPropertyValue(Wh))
    }

    function Gb() {
      return (0, Ob.X)(oh.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function yb(hh) {
      return (0, Ob.z)(Gb(), (0, Ob.$)(hh))
    }

    function Pb(hh, bh, Bh) {
      const xh = hh.documentElement.style,
        Vh = (0, Ob.V)(bh),
        kh = xh.getPropertyValue(Vh);
      try {
        return Bh((hh => {
          xh.setProperty(Vh, String(hh))
        }))
      } finally {
        "" === kh ? xh.removeProperty(Vh) : xh.setProperty(Vh, kh)
      }
    }

    function rb(hh, bh) {
      const [Bh, xh] = Pb(hh, "hotbar", (bh => {
        const Bh = Bh => {
          var xh, Vh;
          return bh(Bh), null !== (xh = null === (Vh = hh.querySelector(".HotBarGameItemsContainer")) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().width) && void 0 !== xh ? xh : 0
        };
        return [Bh(1), Bh(Lh.h)]
      }));
      return Bh <= 0 ? Lh.h : Math.min(Lh.h, Math.max(1, Math.floor(xh / Bh / bh + 1e-6) * bh))
    }
    const Ub = 3,
      Ab = .5,
      Mb = hh => hh.right - hh.left;
    const Eb = (hh, bh) => Math.abs((0, Uh.b)(hh).x - (0, Uh.b)(bh).x) + Math.abs((0, Uh.b)(hh).y - (0, Uh.b)(bh).y) + Math.abs(Mb(hh) - Mb(bh));

    function ub(hh, bh, Bh, xh, Vh) {
      let {
        canKeep: kh = () => !0,
        passes: Oh = Ub,
        before: vh
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Zh = bh.hudLayouts[Bh].hudLocked.filter(kh);
      if (0 === Zh.length) return bh;
      const Rh = [...sh.e].filter((xh => !Zh.includes(xh) && (0, Lh.C)(hh, Bh, xh).join() === (0, Lh.C)(bh, Bh, xh).join())),
        nh = hh => {
          const bh = (0, Uh.I)(Rh.flatMap((bh => hh[bh] ? [hh[bh]] : [])));
          return {
            ...hh,
            cluster: null !== bh && void 0 !== bh ? bh : void 0
          }
        };
      let oh = null;
      const Wh = hh => {
          oh = hh;
          const bh = Vh(hh);
          return bh && {
            ...bh,
            boxes: nh(bh.boxes)
          }
        },
        Th = vh ? {
          ...vh,
          boxes: nh(vh.boxes)
        } : Wh(hh),
        Hh = Th && Wh(bh);
      if (!Th || !Hh) return bh;
      const th = Th.boxes;
      let fh = Hh.boxes;
      const Xh = Th.keysAbove !== Hh.keysAbove,
        Kh = Xh || Boolean(Th.shopAlone) !== Boolean(Hh.shopAlone),
        mh = new Set(Zh.filter((hh => !(0, sh.y)(hh) || !("bag" === hh ? Xh : Kh))));
      let wh = bh;
      for (let ih = 0; ih < Oh && mh.size > 0; ih++) {
        var lh, Ch;
        const hh = new Map;
        for (const bh of mh) {
          const Vh = th[bh],
            kh = fh[bh],
            Oh = Vh && kh ? hB((0, Lh.C)(wh, Bh, bh), Vh, kh, xh) : null;
          Oh ? hh.set(bh, Oh) : mh.delete(bh)
        }
        if (0 === hh.size) break;
        let Vh = wh;
        for (const [bh, xh] of hh) Vh = (0, Lh.hb)(Vh, Bh, bh, xh);
        const kh = null === (lh = Wh(Vh)) || void 0 === lh ? void 0 : lh.boxes;
        if (!kh) return bh;
        let Oh = wh;
        for (const [bh, xh] of hh) {
          const hh = kh[bh];
          hh && Eb(th[bh], hh) < Eb(th[bh], fh[bh]) - Ab ? Oh = (0, Lh.hb)(Oh, Bh, bh, xh) : mh.delete(bh)
        }
        if (Oh === wh) break;
        const vh = [...hh.keys()].every((hh => mh.has(hh)));
        wh = vh ? Vh : Oh;
        const Zh = vh ? kh : null === (Ch = Wh(wh)) || void 0 === Ch ? void 0 : Ch.boxes;
        if (!Zh) return bh;
        fh = Zh
      }
      return oh !== wh && Vh(wh), wh
    }

    function hB(hh, bh, Bh, xh) {
      let [Vh, kh, Oh] = hh;
      const vh = {};
      Mb(Bh) > 0 && Math.abs(Mb(bh) - Mb(Bh)) > Ab && (vh.scale = Math.max(Lh.j, Math.min(Lh.h, Oh * Mb(bh) / Mb(Bh))));
      const Zh = (0, Uh.b)(bh).x - (0, Uh.b)(Bh).x,
        Rh = (0, Uh.b)(bh).y - (0, Uh.b)(Bh).y;
      return (Math.abs(Zh) > Ab || Math.abs(Rh) > Ab) && (vh.dx = Vh + Zh / xh.width, vh.dy = kh + Rh / xh.height), void 0 === vh.scale && void 0 === vh.dx ? null : vh
    }
    const bB = 40,
      BB = 5,
      xB = 6,
      VB = bB / 2,
      kB = 8;
    let OB = 0;

    function vB() {
      return OB > 0
    }
    const ZB = hh => 0 === hh.dx && 0 === hh.dy,
      RB = .001,
      nB = hh => Math.abs(hh.dx) >= 5e-4 || Math.abs(hh.dy) >= 5e-4 ? hh : {
        dx: hh.dx,
        dy: hh.dy < 0 ? -.001 : RB
      };

    function oB(hh) {
      let {
        preview: bh,
        stageRef: Bh,
        ringRef: xh,
        centreLineRef: kh,
        snapCentre: Oh,
        ready: vh,
        measure: Zh,
        k: Rh,
        viewport: nh,
        boxes: oh,
        pieces: Wh,
        selected: Th,
        insets: Hh,
        layout: th,
        canMove: fh,
        onSelect: Xh,
        onMove: Kh,
        newHud: mh = !1
      } = hh;
      const wh = (0, Vh.useRef)(null),
        lh = (0, Vh.useCallback)((() => null !== wh.current), []),
        Ch = (hh, bh) => {
          if (!bh) return null;
          const Bh = (0, Uh.b)(hh.origin),
            xh = (0, Uh.b)(bh),
            Vh = (hh.to.dx - hh.from.dx) * nh.width,
            kh = (hh.to.dy - hh.from.dy) * nh.height,
            Oh = bh.right - bh.left,
            vh = bh.bottom - bh.top;
          return {
            skew: {
              x: xh.x - Bh.x - Vh,
              y: xh.y - Bh.y - kh
            },
            box: {
              left: Bh.x - Oh / 2,
              top: Bh.y - vh / 2,
              right: Bh.x + Oh / 2,
              bottom: Bh.y + vh / 2
            }
          }
        },
        ih = (hh, Bh) => {
          var Vh;
          const Oh = wh.current;
          if (!Oh || Oh.pointerId !== hh.pointerId) return;
          wh.current = null, null === (Vh = kh.current) || void 0 === Vh || Vh.classList.remove("Shown", "Snapped");
          const vh = xh.current;
          if (vh && null !== Oh.ringStyle && vh.setAttribute("style", Oh.ringStyle), Bh && Oh.moved) {
            const hh = ZB(Oh.to) ? null : Zh(Oh.id),
              bh = hh ? (0, Uh.G)(hh, (0, Uh.D)(nh.width, nh.height, Hh)) : {
                x: 0,
                y: 0
              },
              Bh = {
                dx: Oh.to.dx + bh.x / nh.width,
                dy: Oh.to.dy + bh.y / nh.height
              },
              xh = ZB(Oh.to) ? Bh : nB(Bh);
            Kh(Oh.id, xh.dx, xh.dy)
          } else bh(Oh.id, null), Bh && Oh.tapPick && Xh(Oh.tapPick)
        };
      return {
        busy: lh,
        handlers: {
          onPointerDown: hh => {
            var bh;
            if (!vh || wh.current || !hh.target.closest(".HudPreviewHandle")) return;
            const xh = Bh.current.getBoundingClientRect(),
              Vh = {
                x: (hh.clientX - xh.left) / Rh,
                y: (hh.clientY - xh.top) / Rh
              },
              kh = (0, Uh.x)(Vh, Wh, bB / Rh),
              Oh = null !== Th ? sh.m.get(Th) : void 0,
              Zh = void 0 !== Oh && null !== (0, Uh.x)(Vh, Wh.filter((hh => {
                let {
                  id: bh
                } = hh;
                return Oh.has(bh)
              })), bB / Rh),
              nh = null !== Th && (0, Lh.O)(Th) ? oh[Th] : void 0,
              Hh = void 0 !== nh && (0, Uh.e)(nh, Vh) && (kh === Th || null !== kh && (0, kb.z)(kh, th.hudElements[kh], mh)),
              Kh = Zh || Hh ? Th : null,
              lh = null !== Kh,
              Ch = null !== Kh && void 0 !== Kh ? Kh : kh;
            if (!Ch) return;
            if (function(hh) {
                OB++;
                const bh = Bh => {
                  Bh.pointerId === hh && (OB = Math.max(0, OB - 1), window.removeEventListener("pointerup", bh, !0), window.removeEventListener("pointercancel", bh, !0))
                };
                window.addEventListener("pointerup", bh, !0), window.addEventListener("pointercancel", bh, !0)
              }(hh.pointerId), !fh(Ch)) return void Xh(lh && kh ? kh : Ch);
            Xh(Ch);
            const [ih, Yh] = null !== (bh = th.hudElements[Ch]) && void 0 !== bh ? bh : [0, 0], Qh = {
              dx: ih,
              dy: Yh
            }, ph = {
              skew: {
                x: 0,
                y: 0
              },
              box: oh[Ch]
            };
            wh.current = {
              id: Ch,
              pointerId: hh.pointerId,
              startX: hh.clientX,
              startY: hh.clientY,
              origin: oh[Ch],
              from: Qh,
              to: Qh,
              moved: !1,
              home: ZB(Qh) ? {
                centre: (0, Uh.b)(oh[Ch]),
                anchor: ph
              } : null,
              away: ZB(Qh) ? null : ph,
              anchor: ph,
              ringStyle: null,
              tapPick: lh ? kh : null
            }, hh.currentTarget.setPointerCapture(hh.pointerId)
          },
          onPointerMove: hh => {
            const Bh = wh.current;
            if (!Bh || Bh.pointerId !== hh.pointerId) return;
            const Vh = hh.clientX - Bh.startX,
              vh = hh.clientY - Bh.startY;
            if (!Bh.moved && Math.hypot(Vh, vh) < BB) return;
            const oh = !Bh.moved;
            var Wh, Th;
            (Bh.moved = !0, oh) && (Bh.ringStyle = null !== (Wh = null === (Th = xh.current) || void 0 === Th ? void 0 : Th.getAttribute("style")) && void 0 !== Wh ? Wh : null);
            const th = (0, Uh.D)(nh.width, nh.height, Hh);
            if (!Bh.home) {
              var fh;
              Bh.to = {
                dx: 0,
                dy: 0
              }, bh(Bh.id, Bh.to);
              const hh = Zh(Bh.id),
                xh = null !== (fh = Ch(Bh, hh)) && void 0 !== fh ? fh : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Bh.origin
                },
                Vh = (0, Uh.b)(Bh.origin);
              Bh.home = {
                centre: hh ? (0, Uh.b)(hh) : {
                  x: Vh.x - Bh.from.dx * nh.width,
                  y: Vh.y - Bh.from.dy * nh.height
                },
                anchor: xh
              }
            }
            const Xh = Bh.home;
            let Kh = !1;
            const lh = hh => {
                Kh = !1;
                let xh = (0, Uh.j)(hh.box, Vh / Rh, vh / Rh, th);
                const kh = nh.width / 2;
                if (Oh && Math.abs((0, Uh.b)(Bh.origin).x + xh.x - kh) <= kB / Rh) {
                  const bh = kh - (0, Uh.b)(Bh.origin).x,
                    Vh = (0, Uh.j)(hh.box, bh, xh.y, th);
                  Kh = Math.abs(Vh.x - bh) < .01, Kh && (xh = Vh)
                }
                const Zh = (0, Uh.r)(Bh.from, xh.x - hh.skew.x, xh.y - hh.skew.y, nh.width, nh.height);
                Bh.to = nB(Zh), Bh.anchor = hh, bh(Bh.id, Bh.to)
              },
              ih = (0, Uh.j)(Xh.anchor.box, Vh / Rh, vh / Rh, th),
              Yh = kh.current,
              Qh = (0, Uh.b)(Bh.origin),
              ph = ((0, Lh.N)(Bh.id, mh) ? VB : xB) / Rh;
            if (Math.abs(Qh.x + ih.x - Xh.centre.x) <= ph && Math.abs(Qh.y + ih.y - Xh.centre.y) <= ph) Bh.to = {
              dx: 0,
              dy: 0
            }, Bh.anchor = Xh.anchor, Kh = Oh && Math.abs(Xh.centre.x - nh.width / 2) < 1, bh(Bh.id, Bh.to);
            else if (Bh.away) lh(Bh.away);
            else {
              var dh;
              lh(Xh.anchor), Bh.away = null !== (dh = Ch(Bh, Zh(Bh.id))) && void 0 !== dh ? dh : Xh.anchor, lh(Bh.away)
            }
            null === Yh || void 0 === Yh || Yh.classList.add("Shown"), null === Yh || void 0 === Yh || Yh.classList.toggle("Snapped", Kh), (hh => {
              const bh = xh.current;
              if (bh) {
                const {
                  skew: Bh,
                  box: xh
                } = hh.anchor;
                bh.style.left = xh.left * Rh + "px", bh.style.top = xh.top * Rh + "px", bh.style.width = (xh.right - xh.left) * Rh + "px", bh.style.height = (xh.bottom - xh.top) * Rh + "px", bh.style.translate = `${((hh.to.dx-hh.from.dx)*nh.width+Bh.x)*Rh}px ${((hh.to.dy-hh.from.dy)*nh.height+Bh.y)*Rh}px`
              }
            })(Bh)
          },
          onPointerUp: hh => {
            ih(hh, !0)
          },
          onPointerCancel: hh => {
            ih(hh, !1)
          }
        }
      }
    }
    var WB = Bh(10981),
      TB = Bh(8244),
      HB = Bh(8199),
      tB = Bh(8246),
      fB = Bh(8254);
    const XB = "<!DOCTYPE html><html><head></head><body></body></html>";

    function KB(hh) {
      return hh.map((hh => {
        let {
          id: bh,
          box: Bh
        } = hh;
        return `${bh}:${Bh.left},${Bh.top},${Bh.right},${Bh.bottom}`
      })).join(";")
    }

    function mB(hh) {
      const bh = [],
        Bh = bh => (0, Lh.N)(bh) && !hh.documentElement.classList.contains((0, Ob.N)(bh));
      for (const vh of hh.querySelectorAll(`[${sh.g}]`)) {
        if (vh.matches(".TouchInventoryKey.Hidden")) continue;
        const hh = Bh(vh.getAttribute(sh.g)) ? vh.querySelector(".ScaleOnHover") : null,
          xh = (null !== hh && void 0 !== hh ? hh : vh).getBoundingClientRect();
        (xh.width > 0 || xh.height > 0) && bh.push({
          id: vh.getAttribute(sh.g),
          box: (0, Uh.f)(xh)
        })
      }
      const xh = hh => (0, Uh.I)(bh.filter((bh => {
          let {
            id: Bh
          } = bh;
          return hh(Bh)
        })).map((hh => {
          let {
            box: bh
          } = hh;
          return bh
        }))),
        Vh = {};
      for (const vh of new Set(bh.map((hh => hh.id)))) Vh[vh] = xh((hh => hh === vh));
      for (const [vh, Zh] of sh.m) {
        const hh = xh((hh => Zh.has(hh)));
        hh && (Vh[vh] = hh)
      }
      const kh = hh.querySelector(".TouchInventoryKeys"),
        Oh = kh ? (0, Uh.f)(kh.getBoundingClientRect()) : null;
      return {
        boxes: Vh,
        pieces: bh,
        pairHome: Oh
      }
    }

    function wB(hh, bh, Bh) {
      const xh = bh.right - bh.left,
        Vh = bh.bottom - bh.top;
      return Pb(hh, "cluster", (bh => {
        const kh = Bh => {
            bh(Bh);
            const xh = [...hh.querySelectorAll(`[${sh.g}]:not(.HudPreviewGhost)`)].filter((hh => sh.e.has(hh.getAttribute(sh.g)))).map((hh => (0, Uh.f)(hh.getBoundingClientRect()))),
              Vh = (0, Uh.I)(xh);
            return Vh ? {
              w: Vh.right - Vh.left,
              h: Vh.bottom - Vh.top
            } : null
          },
          Oh = hh => !hh || hh.w <= xh && hh.h <= Vh,
          vh = kh(1),
          Zh = kh(Lh.h);
        if (!vh || Oh(Zh)) return Lh.h;
        const Rh = (hh, bh, Bh) => bh > hh ? 1 + (Bh - hh) * (Lh.h - 1) / (bh - hh) : Lh.h;
        let nh = Math.floor(Math.min(Lh.h, Rh(vh.w, Zh.w, xh), Rh(vh.h, Zh.h, Vh)) / Bh + 1e-6) * Bh;
        for (; nh > 1 && !Oh(kh(nh));) nh = Math.round(100 * (nh - Bh)) / 100;
        return Math.max(1, nh)
      }))
    }

    function lB(hh) {
      cb(document, hh, "ends");
      const bh = (0, fB.i)(hh);
      return cb(document, hh, bh), (0, HB.c)(hh, {
        inGame: !1
      }), bh
    }

    function CB(hh) {
      return "above" === lB(hh)
    }

    function iB(hh) {
      const bh = hh.querySelector(".TouchInventoryKey.ShopKey");
      return null !== bh && "1" === getComputedStyle(bh).getPropertyValue("--touch-shop-above").trim()
    }

    function YB(hh, bh) {
      let {
        layout: Bh,
        orientation: xh,
        viewport: kh,
        replicaKey: Oh,
        joystickFixed: vh,
        newHud: Zh = !1,
        busy: Rh
      } = bh;
      const [nh, oh] = (0, Vh.useState)(null), [Wh, Th] = (0, Vh.useState)({
        boxes: {},
        pieces: []
      }), [Hh, th] = (0, Vh.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [fh, Xh] = (0, Vh.useState)("ends"), [Kh, mh] = (0, Vh.useState)(!1), [wh, lh] = (0, Vh.useState)(!1), Ch = (0, Vh.useCallback)((hh => {
        mh(hh), hh && lh(!0)
      }), []), ih = Bh.hudLayouts[xh].hudSafe;
      (0, Vh.useLayoutEffect)((() => function(hh, bh) {
        const Bh = hh.contentDocument;
        try {
          Bh.open(), Bh.write(XB), Bh.close()
        } catch {
          const Bh = () => {
            const xh = hh.contentDocument;
            "about:srcdoc" === (null === xh || void 0 === xh ? void 0 : xh.URL) && "complete" === xh.readyState && (hh.removeEventListener("load", Bh), bh(xh))
          };
          return hh.addEventListener("load", Bh), hh.srcdoc = XB, () => {
            hh.removeEventListener("load", Bh)
          }
        }
        return bh(Bh), () => {}
      }(hh.current, oh)), [hh]);
      const Yh = (0, Vh.useCallback)((() => {
          nh && ((0, kb.C)(nh), function(hh) {
            const bh = hh.querySelector(`.${ib.s}`),
              Bh = bh ? `${bh.offsetHeight}px` : "",
              xh = hh.documentElement.style;
            xh.getPropertyValue(ib.h) !== Bh && xh.setProperty(ib.h, Bh)
          }(nh), Th(mB(nh)), th(function(hh, bh) {
            const Bh = yb(hh),
              [xh, Vh, kh, Oh] = bh ? (0, Ob.D)(bh, window.innerWidth, window.innerHeight, Bh) : Bh;
            return {
              top: xh,
              right: Vh,
              bottom: kh,
              left: Oh
            }
          }(nh, ih)))
        }), [nh, ih]),
        Qh = (0, Vh.useCallback)((() => {
          nh && Xh(lB(nh))
        }), [nh]),
        Lh = (0, Vh.useRef)((() => {}));
      return Lh.current = () => {
        Qh(), Rh() || Yh()
      }, (0, Vh.useLayoutEffect)((() => {
        if (nh) return zb(document, nh, (() => {
          Lh.current()
        }), Ch)
      }), [nh, Ch]), (0, Vh.useLayoutEffect)(Qh, [Qh, kh]), (0, Vh.useLayoutEffect)((() => {
        nh && (cb(document, nh, fh), eb(document, nh, Bh, xh, vh, Zh), Qh(), Yh())
      }), [nh, Bh, xh, fh, Oh, vh, Zh, kh, Yh, Qh]), (0, Vh.useEffect)((() => {
        var hh;
        if (!nh) return;
        const bh = new ResizeObserver((() => {
          Rh() || Yh()
        }));
        for (const Bh of nh.querySelectorAll(`[${sh.g}]`)) bh.observe(Bh);
        return null === (hh = nh.fonts) || void 0 === hh || hh.ready.then(Yh), () => {
          bh.disconnect()
        }
      }), [nh, Yh, Rh, Oh]), {
        doc: nh,
        boxes: Wh.boxes,
        pieces: Wh.pieces,
        insets: Hh,
        keysAbove: "above" === fh,
        ready: Kh,
        settled: wh
      }
    }
    const QB = 250;

    function LB(hh) {
      var bh;
      const {
        layout: Bh,
        orientation: kh,
        selected: Oh,
        onSelect: vh,
        onMove: Rh,
        canMove: nh,
        actionButtons: oh,
        joystickFixed: Wh,
        presence: Th,
        keyNames: Hh,
        maxHeight: fh,
        apiRef: Xh,
        newHud: Kh
      } = hh, {
        t: mh
      } = (0, xh.D)(), wh = function() {
        const [hh, bh] = (0, Ph.b)();
        return (0, Vh.useMemo)((() => ({
          width: hh,
          height: bh
        })), [hh, bh])
      }(), Ch = (null !== (bh = (0, th.e)("maxAuraLevel")) && void 0 !== bh ? bh : 0) > 0, ih = Bh.hudLayouts[kh], Yh = (0, Vh.useRef)(null), Qh = (0, Vh.useRef)(null), ph = (0, Vh.useRef)(null), dh = (0, Vh.useRef)(null), Ih = (0, Vh.useRef)(null), Jh = (0, Vh.useRef)(null), ah = (0, rh.d)(Yh).width, gh = ah > 0 ? (0, Uh.z)(ah, wh.width, wh.height, fh) : 0, Fh = (0, Vh.useRef)((() => !1)), qh = (0, Vh.useCallback)((() => Fh.current()), []), zh = `${oh}:${Wh}:${Ch}:${Kh}`, {
        doc: ch,
        boxes: Dh,
        pieces: jh,
        insets: eh,
        keysAbove: Gh,
        ready: yh,
        settled: vb
      } = YB(ph, {
        layout: Bh,
        orientation: kh,
        viewport: wh,
        replicaKey: zh,
        joystickFixed: Wh,
        newHud: Kh,
        busy: qh
      }), Zb = (0, Vh.useCallback)((function(hh) {
        ch && function(hh, bh, Bh, xh, Vh) {
          eb(document, hh, bh, Bh, xh, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === Vh ? CB(hh) : ("bag" !== Vh && "inventory" !== Vh && "hotbar" !== Vh || (0, TB.e)(hh), (0, tB.q)(hh))
        }(ch, hh, kh, Wh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Kh)
      }), [ch, kh, Wh, Kh]), Rb = (0, Vh.useCallback)((hh => {
        if (!ch || !vb) return null;
        Zb(hh);
        const bh = CB(ch),
          Bh = function(hh, bh) {
            let {
              boxes: Bh,
              pieces: xh,
              pairHome: Vh
            } = hh;
            const kh = xh.find((hh => sh.k.has(hh.id)));
            if (!kh || !Vh) return Bh;
            const Oh = (0, Uh.b)(Vh),
              vh = bh(kh.id),
              Zh = Mb(kh.box) / vh / 2,
              Rh = (kh.box.bottom - kh.box.top) / vh / 2;
            return {
              ...Bh,
              inventory: {
                left: Oh.x - Zh,
                top: Oh.y - Rh,
                right: Oh.x + Zh,
                bottom: Oh.y + Rh
              }
            }
          }(mB(ch), (bh => (0, Lh.C)(hh, kh, bh)[2]));
        return {
          boxes: Bh,
          keysAbove: bh,
          shopAlone: iB(ch)
        }
      }), [ch, vb, Zb, kh]), nb = (0, Vh.useRef)(null), ob = (0, Vh.useRef)(null), Wb = (0, Vh.useRef)(Bh);
      Wb.current = Bh;
      const Tb = (0, Vh.useCallback)((() => {
        null !== nb.current && (cancelAnimationFrame(nb.current), nb.current = null)
      }), []);
      (0, Vh.useEffect)((() => Tb), [Bh, Tb]);
      const Hb = (0, Vh.useRef)(-1 / 0),
        {
          lockable: tb
        } = hh,
        fb = (0, Vh.useCallback)((function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Zb(hh, bh), Hb.current = performance.now(), !vb || 0 === Bh.hudLayouts[kh].hudLocked.length) return;
          const xh = Bh;
          Tb(), nb.current = requestAnimationFrame((() => {
            var Bh;
            if (nb.current = null, Wb.current !== xh) return;
            const Vh = (null === (Bh = ob.current) || void 0 === Bh ? void 0 : Bh.from) === xh ? ob.current.measured : Rb(xh);
            Vh && (ob.current = {
              from: xh,
              measured: Vh
            }), Zb(Vh ? ub(xh, hh, kh, wh, Rb, {
              canKeep: tb,
              passes: 1,
              before: Vh
            }) : hh, bh)
          }))
        }), [Zb, vb, Bh, kh, wh, Rb, tb, Tb]),
        Xb = oB({
          preview: (hh, bh) => {
            bh ? fb((0, Lh.hb)(Bh, kh, hh, bh), hh) : (Tb(), Zb(Bh, hh))
          },
          stageRef: Qh,
          ringRef: dh,
          centreLineRef: Ih,
          snapCentre: Bh.hudSnapCentre,
          ready: vb,
          measure: hh => {
            const bh = ch && yh ? mB(ch).boxes[hh] : void 0;
            return bh && (0, Uh.g)(bh, wh.width, wh.height) ? bh : null
          },
          k: gh,
          viewport: wh,
          boxes: Dh,
          pieces: jh,
          selected: Oh,
          insets: eh,
          layout: ih,
          canMove: nh,
          onSelect: vh,
          onMove: (hh, bh, Bh) => {
            Tb(), Rh(hh, bh, Bh)
          },
          newHud: Kh
        });
      (0, Vh.useLayoutEffect)((() => {
        Fh.current = Xb.busy
      }), [Xb.busy]);
      const Kb = (0, Vh.useRef)([]),
        mb = (0, Vh.useRef)(ih.hudElements);
      (0, Vh.useEffect)((() => {
        for (const Vh of Object.keys(ih.hudElements)) {
          var hh, bh, Bh, xh;
          (null !== (hh = null === (bh = ih.hudElements[Vh]) || void 0 === bh ? void 0 : bh[2]) && void 0 !== hh ? hh : 1) > (null !== (Bh = null === (xh = mb.current[Vh]) || void 0 === xh ? void 0 : xh[2]) && void 0 !== Bh ? Bh : 1) && nh(Vh) && !(0, kb.z)(Vh, ih.hudElements[Vh], Kh) && Kb.current.push(...(0, sh.E)(Vh, Gh, nh))
        }
        mb.current = ih.hudElements
      }), [ih.hudElements, nh, Gh, Kh]), (0, Vh.useEffect)((() => {
        if (!yh) return;
        const hh = (0, Uh.D)(wh.width, wh.height, eh);
        for (const Bh of (0, sh.B)(Kb.current.splice(0), Dh, hh, nh)) {
          const xh = Dh[Bh];
          if (!xh || Xb.busy() || !(0, Uh.g)(xh, wh.width, wh.height)) continue;
          const Vh = (0, Uh.G)(xh, hh);
          if (0 !== Vh.x || 0 !== Vh.y) {
            var bh;
            const [hh, xh] = null !== (bh = ih.hudElements[Bh]) && void 0 !== bh ? bh : [0, 0];
            Rh(Bh, hh + Vh.x / wh.width, xh + Vh.y / wh.height, !0)
          }
        }
      }), [Dh, yh]), (0, Vh.useImperativeHandle)(Xh, (() => ({
        setScale: (hh, bh) => {
          fb((0, Lh.hb)(Bh, kh, hh, {
            scale: bh
          }))
        },
        setKeyStyle: hh => {
          Zb({
            ...Bh,
            ...hh
          })
        },
        keepLocks: (hh, bh) => (Tb(), ub(hh, bh, kh, wh, Rb, {
          canKeep: tb
        })),
        setSafe: hh => {
          const bh = (0, Ob.D)(hh, wh.width, wh.height, yb(null !== ch && void 0 !== ch ? ch : document));
          fb((0, Lh.mb)(Bh, kh, hh)), Jh.current && (Jh.current.style.inset = bh.map((hh => hh * gh + "px")).join(" "))
        }
      })), [Zb, fb, Rb, Tb, tb, ch, Bh, kh, wh, gh]);
      const wb = (0, Lh.s)(ih.hudElements),
        lb = Oh ? Dh[Oh] : void 0,
        Cb = Oh ? (0, sh.w)(Oh, oh, mh, Hh) : "",
        ib = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Yb = Oh && lb ? function(hh, bh, Bh, xh, Vh, kh, Oh) {
          var vh;
          let Zh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Rh = (bh.left + bh.right) / 2,
            nh = (bh.top + bh.bottom) / 2,
            oh = ([...Bh].reduce(((hh, bh) => hh + (bb.test(bh) ? uh : Eh)), 0) * Oh + hb) / Vh,
            Wh = Mh * Oh / Vh,
            Th = Bb / Vh,
            Hh = {
              Above: {
                left: Rh - oh / 2,
                top: bh.top - Th - Wh,
                right: Rh + oh / 2,
                bottom: bh.top - Th
              },
              Below: {
                left: Rh - oh / 2,
                top: bh.bottom + Th,
                right: Rh + oh / 2,
                bottom: bh.bottom + Th + Wh
              },
              Left: {
                left: bh.left - Th - oh,
                top: nh - Wh / 2,
                right: bh.left - Th,
                bottom: nh + Wh / 2
              },
              Right: {
                left: bh.right + Th,
                top: nh - Wh / 2,
                right: bh.right + Th + oh,
                bottom: nh + Wh / 2
              }
            },
            th = (0, sh.n)(hh, Zh),
            fh = xh.filter((Bh => {
              let {
                id: xh,
                box: Vh
              } = Bh;
              return xh !== hh && !(th.includes(xh) && Vb(Vh, bh))
            }));
          return null !== (vh = xb.find((hh => {
            const bh = Hh[hh];
            return bh.left >= 0 && bh.top >= 0 && bh.right <= kh.width && bh.bottom <= kh.height && !fh.some((hh => {
              let {
                box: Bh
              } = hh;
              return (0, Uh.i)(bh, Bh, 0)
            }))
          }))) && void 0 !== vh ? vh : null
        }(Oh, lb, Cb, jh, gh, wh, ib, Kh) : null,
        Qb = Oh ? (0, Ah.g)(Oh, jh, ih, Kh) : [],
        Lb = new Set((0, kb.x)(ih.hudElements, Kh)),
        pb = Qb.join(),
        Jb = (0, Vh.useRef)(hh.onReady);
      Jb.current = hh.onReady, (0, Vh.useEffect)((() => {
        var hh;
        null === (hh = Jb.current) || void 0 === hh || hh.call(Jb, vb)
      }), [vb]);
      const Sb = (0, Vh.useRef)(hh.onMeasured);
      (0, Vh.useLayoutEffect)((() => {
        Sb.current = hh.onMeasured
      }));
      const ab = (0, Vh.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Nb = [KB(jh), wh.width, wh.height, eh.top, eh.right, eh.bottom, eh.left, yh, zh].join("|");
      (0, Vh.useEffect)((() => {
        const hh = pb ? pb.split(",") : [],
          bh = () => {
            var bh;
            null === (bh = Sb.current) || void 0 === bh || bh.call(Sb, Dh, hh, ab.current.caps)
          };
        let Bh;
        const xh = () => {
          const hh = Wb.current;
          if (!ch || hh === ab.current.layout && Nb === ab.current.input) return !1;
          const Vh = Hb.current + QB - performance.now();
          return hh === ab.current.layout && (Vh > 0 || qh()) ? (Bh = setTimeout((() => {
            xh() && bh()
          }), Math.max(Vh, QB / 4)), !1) : (ab.current = {
            layout: hh,
            input: Nb,
            caps: {
              hotbar: rb(ch, Lh.k),
              cluster: wB(ch, (0, Uh.D)(wh.width, wh.height, eh), Lh.k)
            }
          }, !0)
        };
        return xh(), bh(), () => {
          clearTimeout(Bh)
        }
      }), [Dh, pb, ch, wh, eh, Nb, qh]);
      const gb = hh => ({
        left: hh.left * gh,
        top: hh.top * gh,
        width: (hh.right - hh.left) * gh,
        height: (hh.bottom - hh.top) * gh
      });
      return (0, lh.jsx)("div", {
        ref: Yh,
        className: "HudPreviewBox",
        style: {
          height: wh.height * gh
        },
        children: (0, lh.jsxs)("div", {
          ref: Qh,
          className: "HudPreviewStage",
          style: {
            width: wh.width * gh,
            height: wh.height * gh
          },
          children: [(0, lh.jsx)("iframe", {
            ref: ph,
            className: "HudPreviewFrame",
            title: mh("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: wh.width,
              height: wh.height,
              transform: `scale(${gh})`
            }
          }), ch && (0, Sh.createPortal)((0, lh.jsx)(db, {
            presence: Th,
            portraitPhone: (0, Ib.s)(wh.width, wh.height),
            hidden: wb,
            actionButtons: oh,
            joystickFixed: Wh,
            keysAbove: Gh,
            auraBar: Ch,
            moved: Lb,
            newHud: Kh
          }), ch.body), (0, lh.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Xb.handlers,
            ...WB.c,
            children: [(0, lh.jsx)("div", {
              ref: Jh,
              className: "HudPreviewSafeZone",
              style: {
                top: eh.top * gh,
                right: eh.right * gh,
                bottom: eh.bottom * gh,
                left: eh.left * gh
              }
            }), jh.map(((hh, bh) => {
              let {
                id: Bh,
                box: xh
              } = hh;
              return (0, lh.jsx)("div", {
                className: "HudPreviewHandle",
                style: gb((0, Uh.m)(xh, bB / gh))
              }, `${Bh}:${bh}`)
            })), ih.hudLocked.filter((hh => !(0, kb.r)(hh, Kh))).map((hh => {
              const bh = Dh[hh];
              return bh && (0, lh.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: bh.right * gh,
                  top: bh.top * gh
                },
                children: (0, lh.jsx)(Nh.b, {
                  name: "lock"
                })
              }, hh)
            })), (0, lh.jsx)("div", {
              ref: Ih,
              className: "HudPreviewCentreLine",
              style: {
                left: wh.width / 2 * gh
              }
            }), Oh && lb && (0, lh.jsx)("div", {
              ref: dh,
              className: Zh()("HudPreviewRing", {
                Fixed: !nh(Oh),
                Overlap: Qb.length > 0
              }),
              style: gb(lb),
              children: Yb && (0, lh.jsx)("span", {
                className: Zh()("HudPreviewRingLabel", Yb),
                children: Cb
              })
            })]
          })]
        })
      })
    }
    var pB = Bh(6202),
      dB = Bh(1916);
    const IB = "hudFullScreen";

    function JB(hh) {
      let {
        onClose: bh,
        onUndo: Bh,
        undoSteps: kh,
        closePopup: Oh,
        children: vh,
        ...Rh
      } = hh;
      const {
        t: oh
      } = (0, xh.D)(), Wh = (0, Vh.useRef)(null);
      (0, yh.t)("popup", Wh, bh),
      function(hh) {
        const bh = (0, Vh.useRef)(hh);
        bh.current = hh, (0, Vh.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [IB]: !0
          }, "");
          let hh = !1;
          const Bh = () => {
            hh = !0, bh.current()
          };
          return window.addEventListener("popstate", Bh), () => {
            var bh;
            window.removeEventListener("popstate", Bh), !hh && null !== (bh = window.history.state) && void 0 !== bh && bh[IB] && window.history.back()
          }
        }), [])
      }(bh), (0, Vh.useEffect)((() => {
        function hh(hh) {
          if ("Escape" === hh.key) {
            if (hh.stopPropagation(), hh.repeat) return;
            (null !== Oh && void 0 !== Oh ? Oh : bh)()
          }
        }
        return window.addEventListener("keydown", hh, !0), () => {
          window.removeEventListener("keydown", hh, !0)
        }
      }), [bh, Oh]);
      const [Th, Hh] = (0, Vh.useState)(!1), {
        onReady: th
      } = Rh, fh = (0, Vh.useCallback)((hh => {
        Hh(hh), null === th || void 0 === th || th(hh)
      }), [th]), Xh = (0, Vh.useRef)(null), Kh = (0, Vh.useRef)(null);
      (0, pB.b)(Xh, !Th), (0, pB.b)(Kh, !Th);
      const mh = (0, Vh.useRef)(null),
        wh = (0, rh.d)(mh).height;
      return (0, Sh.createPortal)((0, lh.jsxs)("div", {
        ref: Wh,
        className: Zh()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Rh.orientation
        }),
        children: [(0, lh.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, lh.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, lh.jsx)("div", {
              ref: Xh,
              children: (0, lh.jsx)(nh._, {
                className: "HudEditorUndo",
                disabled: 0 === kh,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Bh,
                children: oh("hudLayout:undo")
              })
            }), (0, lh.jsx)(nh.c, {
              className: "HudEditorDone",
              onClick: bh,
              padDefaultFocus: !0,
              children: oh("hudLayout:done")
            })]
          }), (0, lh.jsx)("div", {
            ref: Kh,
            className: "HudEditorScroll",
            children: vh
          })]
        }), (0, lh.jsx)("div", {
          ref: mh,
          className: "HudEditorStage",
          children: wh > 0 && (0, lh.jsx)(LB, {
            ...Rh,
            maxHeight: wh,
            onReady: fh
          })
        })]
      }), (0, dB.e)())
    }
    var SB = Bh(13675);
    const aB = [{
        colour: Bh(4927).d,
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
      NB = 250;

    function gB(hh) {
      let {
        colour: bh,
        previewApi: Bh,
        flushRef: kh
      } = hh;
      const {
        t: Oh
      } = (0, xh.D)(), [vh, Zh] = (0, Vh.useState)(null), Rh = (0, Vh.useRef)(null), nh = (0, Vh.useRef)(), oh = (0, Vh.useRef)(!1), Wh = (0, Vh.useCallback)((() => {
        clearTimeout(nh.current), null !== Rh.current && ((0, Lh._)(Rh.current), Rh.current = null)
      }), []);
      (0, Vh.useEffect)((() => Wh), [Wh]);
      const Th = (0, Vh.useCallback)((() => {
        Wh(), Zh(null)
      }), [Wh]);
      return (0, Vh.useImperativeHandle)(kh, (() => Th), [Th]), (0, lh.jsx)(SB.e, {
        label: Oh("hudLayout:keyColour"),
        value: null !== vh && void 0 !== vh ? vh : bh,
        swatches: aB.map((hh => ({
          colour: hh.colour,
          label: Oh(`hudLayout:keyColour_${hh.name}`)
        }))),
        customLabel: Oh("hudLayout:keyColourCustom"),
        onChange: hh => {
          var bh;
          Rh.current = hh, Zh(hh), null === (bh = Bh.current) || void 0 === bh || bh.setKeyStyle({
            hudKeyColour: hh
          }), clearTimeout(nh.current), nh.current = setTimeout(Th, NB), oh.current || (oh.current = !0, (0, Yh.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const FB = ".HudEditorScroll",
      sB = 150,
      qB = 1500;
    const zB = hh => `${Math.round(100*hh)}%`;

    function cB(hh) {
      let {
        info: bh,
        tuple: Bh,
        props: Vh
      } = hh;
      const {
        t: kh
      } = (0, xh.D)();
      return (0, lh.jsx)(Hh.i, {
        name: kh("hudLayout:size"),
        min: Lh.j,
        max: Lh.h,
        step: Lh.k,
        initValue: Bh[2],
        disabled: Vh.locked.has(bh.id),
        selectableMax: Vh.scaleCaps[bh.id],
        cappedNote: kh("hudLayout:sizeCapped"),
        format: zB,
        onChange: hh => {
          Vh.onScalePreview(bh.id, hh)
        },
        onChangeComplete: hh => {
          Vh.onScale(bh.id, hh)
        }
      })
    }

    function DB(hh) {
      const {
        t: bh
      } = (0, xh.D)(), {
        present: Bh,
        elements: kh,
        selected: Oh,
        onSelect: vh,
        onHidden: Rh,
        onReset: nh,
        note: oh,
        actionButtons: Wh,
        keyNames: Th,
        locked: Hh,
        lockable: th,
        onLocked: fh
      } = hh, {
        rowIconsOpen: Xh,
        onRowIconsOpen: Kh,
        newHud: mh = !1
      } = hh, wh = (0, Vh.useRef)(null), Ch = null !== Oh && (Xh || !(0, Lh.N)(Oh, mh));
      return (0, Vh.useEffect)((() => {
        var hh;
        const bh = Oh ? null === (hh = wh.current) || void 0 === hh ? void 0 : hh.querySelector(`[data-hud-row="${Oh}"]`) : null;
        if (!bh) return;
        const Bh = bh.closest(FB),
          xh = performance.now();
        let Vh = null;
        const kh = () => {
            clearInterval(Zh), null === Bh || void 0 === Bh || Bh.removeEventListener("scroll", vh)
          },
          vh = () => {
            vB() || kh()
          },
          Zh = setInterval((() => {
            const hh = performance.now();
            hh - xh > qB ? kh() : vB() ? Vh = null : null === Vh ? Vh = hh : hh - Vh >= sB && (kh(), function(hh) {
              const bh = hh.closest(FB);
              if (!bh) return;
              const {
                top: Bh,
                bottom: xh
              } = bh.getBoundingClientRect(), Vh = Bh + 8, kh = xh - 8, Oh = hh.getBoundingClientRect();
              Oh.top < Vh ? bh.scrollBy({
                top: Oh.top - Vh,
                behavior: "smooth"
              }) : Oh.bottom > kh && bh.scrollBy({
                top: Math.min(Oh.bottom - kh, Oh.top - Vh),
                behavior: "smooth"
              })
            }(bh))
          }), 50);
        return null === Bh || void 0 === Bh || Bh.addEventListener("scroll", vh, {
          passive: !0
        }), kh
      }), [Oh, Ch]), (0, lh.jsx)("div", {
        ref: wh,
        className: "SettingBoxGroup HudElementList",
        children: (0, sh.o)(mh).filter((hh => Bh.has(hh.id) && (Xh || !(0, Lh.N)(hh.id, mh)))).map((Bh => {
          const xh = (0, Lh.D)(kh, Bh.id),
            Vh = (0, Lh.w)(kh, Bh.id),
            wh = Bh.id === Oh,
            Ch = oh(Bh.id, wh);
          return (0, lh.jsxs)("div", {
            "data-hud-row": Bh.id,
            className: Zh()("SettingBox HudElementRow", {
              Open: wh,
              Hidden: Vh,
              Child: void 0 !== Bh.parent,
              Grandchild: (0, sh.n)(Bh.id, mh).length > 1
            }),
            children: [(0, lh.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, lh.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": wh,
                onClick: () => {
                  vh(Bh.id)
                },
                children: (0, lh.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, sh.w)(Bh.id, Wh, bh, Th), 1 !== xh[2] && !wh && (0, lh.jsxs)(lh.Fragment, {
                    children: [" ", (0, lh.jsx)("span", {
                      className: "HudElementRowSize",
                      children: zB(xh[2])
                    })]
                  }), " ", (0, lh.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, lh.jsx)(Dh, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Bh.id,
                actionButtons: Wh,
                keyNames: Th,
                locked: Hh.has(Bh.id),
                lockable: th(Bh.id),
                onLocked: fh
              }), (0, Lh.O)(Bh.id) && (0, lh.jsx)(jh, {
                className: "HudElementRowIcon",
                open: Xh,
                name: (0, sh.w)(Bh.id, Wh, bh, Th),
                onToggle: Kh
              }), !(0, Lh.O)(Bh.id) && (0, lh.jsx)(zh, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Bh.id,
                elements: kh,
                actionButtons: Wh,
                keyNames: Th,
                onHidden: Rh
              }), (0, lh.jsx)(ch, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Hh.has(Bh.id),
                sizeOnly: (0, kb.r)(Bh.id, mh),
                id: Bh.id,
                elements: kh,
                actionButtons: Wh,
                keyNames: Th,
                onReset: nh
              })]
            }), wh && (0, lh.jsx)(cB, {
              info: Bh,
              tuple: xh,
              props: hh
            }), Ch && (0, lh.jsx)("div", {
              className: "HudElementNote",
              children: Ch
            })]
          }, Bh.id)
        }))
      })
    }
    var jB = Bh(7390);
    const eB = 2,
      GB = hh => {
        const bh = Ob.s * ("sides" === hh ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(bh / eB) * eB)
      };

    function yB(hh, bh, Bh) {
      const [xh, Vh, kh, Oh] = hh;
      return "sides" === bh ? [xh, Bh, kh, Bh] : [Bh, Vh, Bh, Oh]
    }
    const PB = [null, null, null, null],
      rB = hh => `${hh}px`;

    function UB(hh) {
      let {
        safe: bh,
        onPreview: Bh,
        onCommit: kh
      } = hh;
      const {
        t: Oh
      } = (0, xh.D)(), vh = (0, Ob.D)(null !== bh && void 0 !== bh ? bh : PB, window.innerWidth, window.innerHeight, yb(document).map(Math.round)), Zh = (0, Vh.useRef)(null !== bh && void 0 !== bh ? bh : PB);
      Zh.current = null !== bh && void 0 !== bh ? bh : PB;
      const Rh = hh => {
        const bh = Math.min(GB(hh), "sides" === hh ? Math.max(vh[1], vh[3]) : Math.max(vh[0], vh[2]));
        return (0, lh.jsx)(Hh.i, {
          name: Oh("sides" === hh ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: GB(hh),
          step: eB,
          initValue: bh,
          format: rB,
          onChange: bh => {
            Bh(yB(Zh.current, hh, bh))
          },
          onChangeComplete: xh => {
            if (xh === bh) return void Bh(Zh.current);
            const Vh = yB(Zh.current, hh, xh);
            Zh.current = Vh, kh(Vh), (0, Yh.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: hh
            })
          }
        })
      };
      return (0, lh.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, lh.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, lh.jsx)("div", {
            children: Oh("hudLayout:safeZone")
          }), (0, lh.jsx)(nh._, {
            active: null === bh,
            pressed: null === bh,
            onClick: () => {
              kh(null)
            },
            children: Oh("hudLayout:safeZoneAuto")
          })]
        }), Rh("sides"), Rh("ends")]
      })
    }
    const AB = 50;
    const MB = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function EB(hh) {
      let {
        onClose: bh
      } = hh;
      const {
        t: Bh
      } = (0, xh.D)(), kh = (0, Lh.gb)(), {
        clientEscMenuOptions: Oh
      } = (0, oh.m)(["clientEscMenuOptions"]), vh = (0, ph.h)(), Zh = Oh.experimentalNewHud, Rh = kh.hudLayouts[vh], [Wh, Th] = (0, Vh.useState)(null), {
        rowIconsOpen: th,
        onRowIconsOpen: fh,
        select: Xh
      } = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [xh, kh] = (0, Vh.useState)((() => (0, Lh.X)(Bh).some((bh => void 0 !== hh.hudElements[bh] || hh.hudLocked.includes(bh))))), Oh = (0, Vh.useCallback)((hh => {
          bh(hh), (0, Lh.N)(hh, Bh) && kh(!0)
        }), [bh, Bh]);
        return {
          rowIconsOpen: xh,
          onRowIconsOpen: kh,
          select: Oh
        }
      }(Rh, Th, Zh), [Kh, mh] = (0, Vh.useState)([]), [wh, Ch] = (0, Vh.useState)(null), [ih, Qh] = function() {
        const [hh, bh] = (0, Vh.useState)({}), Bh = (0, Vh.useCallback)((hh => {
          bh((bh => [...new Set([...Object.keys(bh), ...Object.keys(hh)])].every((Bh => bh[Bh] === hh[Bh])) ? bh : hh))
        }), []);
        return [hh, Bh]
      }(), dh = (0, Vh.useCallback)(((hh, bh, Bh) => {
        mh(bh), Qh(Bh);
        const xh = Object.keys(hh);
        Ch((hh => (null === hh || void 0 === hh ? void 0 : hh.size) === xh.length && xh.every((bh => hh.has(bh))) ? hh : new Set(xh)))
      }), [Qh]), {
        gameState: Ih
      } = (0, oh.m)(["gameState"]), [Jh] = (0, Vh.useState)((() => "inGame" === Ih ? (0, nb.z)(document) : nb.e)), Sh = (0, Vh.useRef)(null), ah = (0, jB.t)(Oh.joystickMode), gh = Oh.touchActionButtons, Fh = (0, Vh.useMemo)((() => (0, nb.v)(Jh, gh)), [Jh, gh]), qh = (0, Vh.useMemo)((() => new Set((0, nb.t)(Jh, gh).map((hh => nb.g[hh])))), [Jh, gh]);
      (0, Vh.useEffect)((() => {
        (0, Yh.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const zh = function(hh, bh) {
          const Bh = (0, Vh.useRef)([]),
            xh = (0, Vh.useRef)(hh),
            [kh, Oh] = (0, Vh.useState)(0),
            vh = (0, Vh.useCallback)((hh => {
              hh !== xh.current && (Bh.current.push(xh.current), Bh.current.length > AB && Bh.current.shift(), xh.current = hh, Oh(Bh.current.length))
            }), []);
          (0, Vh.useEffect)((() => {
            vh((0, Lh.p)())
          }), [hh, vh]), (0, Vh.useEffect)((() => {
            Bh.current = [], Oh(0)
          }), [bh]);
          const Zh = (0, Vh.useCallback)((hh => {
            vh((0, Lh.p)()), hh() && (xh.current = (0, Lh.p)())
          }), [vh]);
          return {
            steps: kh,
            onUndo: (0, Vh.useCallback)((() => {
              vh((0, Lh.p)());
              const hh = Bh.current.pop();
              Oh(Bh.current.length), hh && Zh((() => (0, Lh.eb)(hh)))
            }), [vh, Zh]),
            amend: Zh
          }
        }(kh, vh),
        ch = (0, Vh.useRef)(null),
        [Dh, jh] = (0, Vh.useState)(!1),
        eh = (0, Vh.useCallback)((() => {
          jh(!1)
        }), []),
        yh = (0, Vh.useMemo)((() => new Set(Rh.hudLocked.filter((hh => !(0, kb.r)(hh, Zh))))), [Rh.hudLocked, Zh]),
        Ph = hh => {
          var bh, Bh;
          const xh = (0, Lh.p)(),
            Vh = hh(xh);
          return (0, Lh.eb)(null !== (bh = null === (Bh = Sh.current) || void 0 === Bh ? void 0 : Bh.keepLocks(xh, Vh)) && void 0 !== bh ? bh : Vh)
        },
        rh = (hh, bh) => Ph((Bh => (0, Lh.hb)(Bh, vh, hh, bh))),
        Uh = hh => ("joystick" !== hh || ah) && !(0, kb.z)(hh, Rh.hudElements[hh], Zh),
        Ah = hh => ("joystick" !== hh || ah) && !yh.has(hh) && !(0, kb.r)(hh, Zh),
        Mh = new Set((0, sh.o)(Zh).map((hh => hh.id)).filter((hh => {
          const bh = Lh.x[hh].hiddenByDefault && !(0, nb.r)(Jh, hh);
          return null === wh || wh.has(hh) || (0, Lh.w)(Rh.hudElements, hh) && !bh
        }))),
        Eh = {
          present: Mh,
          actionButtons: gh,
          keyNames: Fh,
          scaleCaps: ih,
          elements: Rh.hudElements,
          selected: Wh,
          onSelect: Xh,
          rowIconsOpen: th,
          onRowIconsOpen: fh,
          newHud: Zh,
          onScalePreview: (hh, bh) => {
            var Bh;
            null === (Bh = Sh.current) || void 0 === Bh || Bh.setScale(hh, bh)
          },
          onScale: (hh, bh) => {
            rh(hh, {
              scale: bh
            }), (0, Yh.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${hh}`
            })
          },
          onHidden: (hh, bh) => {
            rh(hh, {
              hidden: bh
            }), (0, Yh.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${bh?"hide":"show"}:${hh}`
            })
          },
          onReset: hh => {
            rh(hh, (0, kb.r)(hh, Zh) ? {
              scale: 1
            } : Lh.d)
          },
          locked: yh,
          lockable: Uh,
          onLocked: (hh, bh) => {
            Ph((Bh => (0, Lh.kb)(Bh, vh, hh, bh)))
          },
          note: (hh, bh) => {
            const xh = bh && Kh.length > 0 ? (0, lh.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, lh.jsx)(Nh.b, {
                name: "triangle-exclamation"
              }), Bh("hudLayout:overlapsNote", {
                names: (0, sh.s)(Kh, gh, Bh, Fh)
              })]
            }) : null;
            if (bh && function(hh, bh) {
                return "joystick" === hh && !bh
              }(hh, ah)) return (0, lh.jsxs)(lh.Fragment, {
              children: [xh, (0, lh.jsx)("span", {
                children: Bh("hudLayout:floatingJoystickNote")
              }), (0, lh.jsx)(Gh, {})]
            });
            if (xh) return xh;
            const Vh = bh && yh.has(hh) ? Bh("hudLayout:lockedNote") : null,
              kh = bh && qh.has(hh) ? Bh("hudLayout:contextSlotNote") : null;
            if (Vh || kh) return (0, lh.jsxs)(lh.Fragment, {
              children: [Vh && (0, lh.jsx)("span", {
                children: Vh
              }), kh && (0, lh.jsx)("span", {
                children: kh
              })]
            });
            if (bh && (0, kb.z)(hh, Rh.hudElements[hh], Zh) && Ah(hh)) return Bh("hudLayout:rowIconNote");
            const Oh = (0, kb.r)(hh, Zh) ? "hudLayout:menuKeyNote" : MB[hh];
            return bh && Oh ? Bh(Oh) : (0, sh.y)(hh) && (0, Lh.w)(Rh.hudElements, hh) ? Bh("hudLayout:inventoryHiddenNote", {
              name: (0, sh.w)(hh, gh, Bh, Fh)
            }) : null
          }
        };
      return (0, lh.jsxs)(JB, {
        layout: kh,
        orientation: vh,
        selected: Wh,
        onSelect: Xh,
        onMove: function(hh, bh, Bh) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? zh.amend((() => rh(hh, {
            dx: bh,
            dy: Bh
          }))) : (rh(hh, {
            dx: bh,
            dy: Bh
          }), (0, Yh.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${hh}`
          }))
        },
        canMove: Ah,
        actionButtons: gh,
        joystickFixed: ah,
        presence: Jh,
        keyNames: Fh,
        apiRef: Sh,
        onMeasured: dh,
        lockable: Uh,
        newHud: Zh,
        onClose: bh,
        onUndo: () => {
          var hh;
          null === (hh = ch.current) || void 0 === hh || hh.call(ch), zh.onUndo()
        },
        undoSteps: zh.steps,
        closePopup: Dh ? eh : null,
        children: [(0, lh.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, lh.jsx)("div", {
            className: "HudLayoutHint",
            children: Bh("hudLayout:editorHint")
          }), (0, lh.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Bh("landscape" === vh ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, lh.jsx)(DB, {
            ...Eh
          }), (0, lh.jsx)("div", {
            className: "HudLayoutHeading",
            children: Bh("hudLayout:lookHeading")
          }), (0, lh.jsx)(gB, {
            colour: kh.hudKeyColour,
            flushRef: ch,
            previewApi: Sh
          }), (0, lh.jsx)(Hh.i, {
            name: Bh("hudLayout:opacity"),
            min: Lh.f,
            max: 1,
            step: .05,
            initValue: kh.hudKeyOpacity,
            format: hh => `${Math.round(100*hh)}%`,
            circleInfoText: Bh("hudLayout:opacityInfo"),
            onChange: hh => {
              var bh;
              null === (bh = Sh.current) || void 0 === bh || bh.setKeyStyle({
                hudKeyOpacity: hh
              })
            },
            onChangeComplete: hh => {
              (0, Lh.ab)(hh), (0, Yh.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, lh.jsx)(Hh.f, {
            label: Bh("hudLayout:shape"),
            options: Lh.H.map((hh => ({
              value: hh,
              label: Bh(`hudLayout:shape_${hh}`)
            }))),
            value: kh.hudShape,
            onChange: hh => {
              Ph((bh => ({
                ...bh,
                hudShape: hh
              }))), (0, Yh.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: hh
              })
            }
          }), (0, lh.jsx)("div", {
            className: "HudLayoutHeading",
            children: Bh("hudLayout:layoutHeading")
          }), (0, lh.jsx)(UB, {
            safe: Rh.hudSafe,
            onCommit: hh => {
              Ph((bh => (0, Lh.mb)(bh, vh, hh)))
            },
            onPreview: hh => {
              var bh;
              null === (bh = Sh.current) || void 0 === bh || bh.setSafe(hh)
            }
          }), (0, lh.jsx)(Hh.b, {
            label: Bh("hudLayout:snapCentre"),
            checked: kh.hudSnapCentre,
            onClick: hh => {
              (0, Lh.bb)(hh)
            },
            circleInfoText: Bh("hudLayout:snapCentreInfo")
          }), (0, lh.jsx)(nh.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              jh(!0)
            },
            children: Bh("hudLayout:resetAll")
          })]
        }), Dh && (0, lh.jsx)(uB, {
          close: eh
        })]
      })
    }

    function uB(hh) {
      let {
        close: bh
      } = hh;
      return (0, Sh.createPortal)((0, lh.jsx)(gh.d, {
        close: bh,
        disableExitButton: !0,
        body: (0, lh.jsx)(gh.l, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              bh(), (0, Lh.T)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: bh
          }
        })
      }), (0, dB.e)())
    }

    function hx() {
      const {
        t: hh
      } = (0, xh.D)(), [bh, Bh] = (0, Vh.useState)(!1), kh = (0, Vh.useCallback)((() => {
        Bh(!1)
      }), []);
      return (0, lh.jsxs)(lh.Fragment, {
        children: [(0, lh.jsx)(ah.b, {
          icon: "arrows-up-down-left-right",
          title: hh("hudLayout:title"),
          sub: hh("hudLayout:entrySub"),
          onClick: () => {
            Bh(!0)
          }
        }), bh && (0, lh.jsx)(EB, {
          onClose: kh
        })]
      })
    }

    function bx() {
      return (0, lh.jsxs)(lh.Fragment, {
        children: [(0, lh.jsx)(hx, {}), (0, lh.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, lh.jsx)(dh, {}), (0, lh.jsx)(ih, {}), (0, lh.jsx)(mh.e, {}), (0, lh.jsx)(Jh, {})]
        })]
      })
    }
    var Bx = Bh(13517),
      xx = Bh(13511),
      Vx = Bh(2240);

    function kx() {
      const {
        t: hh
      } = (0, xh.D)(), bh = (0, Bx.p)(), Bh = xx.i.filter((hh => void 0 !== bh[hh])).length;
      return (0, lh.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, lh.jsxs)(Rx, {
          title: hh("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [xx.i.map(((hh, Bh) => (0, lh.jsx)(Ox, {
            phraseKey: hh,
            number: Bh + 1,
            custom: bh[hh]
          }, hh))), Bh > 1 && (0, lh.jsx)(nh.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: Bx.h,
            children: hh("quickChat:resetAll")
          })]
        })
      })
    }

    function Ox(hh) {
      let {
        phraseKey: bh,
        number: Bh,
        custom: kh
      } = hh;
      const {
        t: Oh
      } = (0, xh.D)(), vh = Oh(bh), Zh = null !== kh && void 0 !== kh ? kh : vh, oh = (0, Vh.useRef)(null);
      return (0, Vh.useEffect)((() => {
        const hh = oh.current;
        return () => {
          var Bh;
          hh && (null !== (Bh = (0, Bx.d)()[bh]) && void 0 !== Bh ? Bh : vh) === Zh && (0, Bx.n)(bh, hh.value, vh)
        }
      }), [bh, vh, Zh]), (0, lh.jsxs)(Rh.c, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, lh.jsx)(Vx.b, {
          domRef: oh,
          className: "QuickChatPhraseInput",
          defaultValue: Zh,
          maxLength: Zb.pc,
          ariaLabel: Oh("quickChat:phraseNumber", {
            number: Bh
          }),
          onEnter: () => {
            var hh;
            null === (hh = oh.current) || void 0 === hh || hh.blur()
          },
          onBlur: () => {
            var hh;
            const Bh = oh.current;
            Bh && ((0, Bx.n)(bh, Bh.value, vh), Bh.value = null !== (hh = (0, Bx.d)()[bh]) && void 0 !== hh ? hh : vh)
          }
        }, Zh), (0, lh.jsx)(nh._, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === kh,
          ariaLabel: Oh("quickChat:resetPhrase", {
            number: Bh
          }),
          onClick: () => {
            (0, Bx.j)(bh)
          },
          children: (0, lh.jsx)(Nh.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var vx = Bh(7293);

    function Zx() {
      const {
        t: hh
      } = (0, xh.D)(), {
        isTouchScreen: bh,
        clientEscMenuOptions: Bh,
        gameState: Oh
      } = (0, oh.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), vh = (0, th.h)("ezBridging"), Zh = (0, th.h)("ezTowering"), Rh = "inGame" !== Oh || !0 === vh, fh = "inGame" !== Oh || !0 === Zh, [, Xh] = (0, Vh.useReducer)((hh => hh + 1), 0), mh = (0, Kh.g)(), [wh, Ch] = (0, Vh.useState)(vx.c);
      return (0, lh.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [mh && (0, lh.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, lh.jsx)("div", {
            children: hh("controller:settingsControlsNote")
          }), (0, lh.jsx)(nh._, {
            onClick: () => {
              oh.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: hh("controller:settingsOpenController")
          })]
        }), (0, Wh.isTouchscreen)() && !(0, Wh.isMobile)() && (0, lh.jsx)(Hh.b, {
          label: hh("settingsMenu:useTouchControls"),
          checked: wh,
          onClick: hh => {
            (0, vx.b)(hh), Ch(hh)
          }
        }), bh && (0, lh.jsx)(bx, {}), "mouseOnly" !== (0, Th.b)() && (0, lh.jsx)(Hh.i, {
          name: hh("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Bh.touchscreenSensitivity,
          onChange: hh => {
            oh.d.setClientEscMenuOptions({
              touchscreenSensitivity: hh
            })
          }
        }), !(0, Wh.isMobile)() && (0, lh.jsx)(Hh.i, {
          name: hh("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Bh.mouseSensitivity,
          onChange: hh => {
            oh.d.setClientEscMenuOptions({
              mouseSensitivity: hh
            })
          }
        }), (0, lh.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Rh && (0, lh.jsx)(Hh.b, {
            label: hh("settingsMenu:ezBridging"),
            checked: Bh.ezBridging,
            onClick: hh => {
              oh.d.setClientEscMenuOptions({
                ezBridging: hh
              })
            },
            circleInfoText: hh("settingsMenu:ezBridgingInfo")
          }), fh && (0, lh.jsx)(Hh.b, {
            label: hh("settingsMenu:ezTowering"),
            checked: Bh.ezTowering,
            onClick: hh => {
              oh.d.setClientEscMenuOptions({
                ezTowering: hh
              })
            },
            circleInfoText: hh("settingsMenu:ezToweringInfo")
          }), (0, lh.jsx)(Hh.b, {
            label: hh("settingsMenu:disableBunnyHopping"),
            checked: Bh.disableBunnyHopping,
            onClick: hh => {
              oh.d.setClientEscMenuOptions({
                disableBunnyHopping: hh
              })
            }
          }), (0, lh.jsx)(Hh.b, {
            label: hh("settingsMenu:crouchToggle"),
            checked: Bh.crouchIsToggle,
            onClick: hh => {
              oh.d.setClientEscMenuOptions({
                crouchIsToggle: hh
              })
            },
            circleInfoText: hh("settingsMenu:crouchToggleInfo")
          }), (0, lh.jsx)(Hh.b, {
            label: hh("settingsMenu:hideUiToggle"),
            checked: Bh.hideUiIsToggle,
            onClick: hh => {
              oh.d.setClientEscMenuOptions({
                hideUiIsToggle: hh
              })
            },
            circleInfoText: hh("settingsMenu:hideUiToggleInfo")
          })]
        }), (bh || mh) && (0, lh.jsx)(kx, {}), !(0, Wh.isMobile)() && (0, lh.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, lh.jsx)("div", {
            className: "SliderText",
            children: hh("settingsMenu:keyBindings")
          }), kh.g.map((bh => (0, lh.jsx)(Rx, {
            title: hh(bh.name.translationKey, bh.name.params),
            defaultOpen: kh.k.has(bh.id),
            children: bh.actions.map((hh => (0, lh.jsx)(nx, {
              noaAction: hh,
              forceUpdate: Xh,
              clashesWith: bh.clashesWith,
              showPadGlyph: mh
            }, hh)))
          }, bh.name.translationKey))), (0, lh.jsx)(nh.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, kh.I)(), Xh()
            },
            children: hh("controls:resetBindings")
          })]
        })]
      })
    }

    function Rx(hh) {
      let {
        title: bh,
        defaultOpen: Bh,
        children: xh
      } = hh;
      const [kh, Oh] = (0, Vh.useState)(Bh);
      return (0, lh.jsxs)("div", {
        className: Zh()("ControlsSection", {
          Collapsed: !kh
        }),
        children: [(0, lh.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Oh(!kh)
          },
          children: [(0, lh.jsx)("div", {
            className: "ControlsSectionTitle",
            children: bh
          }), (0, lh.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), kh && (0, lh.jsx)("div", {
          className: "ControlsSectionRows",
          children: xh
        })]
      })
    }

    function nx(hh) {
      let {
        noaAction: bh,
        forceUpdate: Bh,
        clashesWith: vh,
        showPadGlyph: oh
      } = hh;
      const {
        t: Wh
      } = (0, xh.D)(), Th = (0, Xh.e)(bh), [Hh, th] = (0, Vh.useState)(!1), [Kh, mh] = (0, Vh.useState)("controls:clickToEnterNewBinding"), [wh, Ch] = (0, Vh.useState)(null), [ih, Yh] = (0, Vh.useState)(null), Qh = (0, Vh.useRef)(null);
      (0, Vh.useEffect)((() => {
        Hh && Qh.current && Qh.current.focus()
      }), [Hh]);
      const Lh = kh.A[bh].filter((hh => Oh.h[hh]));
      let ph = null;
      const dh = [],
        Ih = vh.flatMap((hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = kh.g.find((bh => bh.id === hh))) || void 0 === Bh ? void 0 : Bh.actions) && void 0 !== bh ? bh : []
        }));
      for (const xh of Ih) {
        if (xh === bh) continue;
        const hh = kh.A[xh];
        for (const bh of hh) Lh.includes(bh) && dh.push(Wh(kh.C[xh].translationKey, kh.C[xh].params))
      }
      dh.length > 0 && (ph = Wh("controls:sharedBindingsWarning") + " ", ph += dh.join(", "));
      const Jh = () => {
          th(!1), Ch(null), mh("controls:clickToEnterNewBinding"), Yh(null)
        },
        Sh = () => "BindingInput_" + bh;
      return (0, lh.jsxs)(Rh.c, {
        level: 3,
        surface: "panel",
        className: Zh()("ControlRow", {
          WarningBorder: null !== ph
        }),
        children: [(0, lh.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, lh.jsxs)("div", {
            className: "ControlName",
            children: [Wh(kh.C[bh].translationKey, kh.C[bh].params), oh && Th && (0, lh.jsx)(fh.b, {
              glyph: Th,
              className: "ControlPadGlyph"
            })]
          }), (0, lh.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, lh.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Lh.map((hh => (0, lh.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, lh.jsx)("div", {
                  children: (0, kh.n)(hh)
                }), (0, lh.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const xh = (0, kh.G)(bh, hh);
                    xh.isError() ? Yh(xh.asError().message) : Yh(null), Bh()
                  },
                  children: "\xd7"
                })]
              }, hh))), !Hh && (0, lh.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  th(!0), Yh(null)
                },
                children: (0, lh.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Hh && (0, lh.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, lh.jsxs)("div", {
                className: "InputContainer",
                children: [(0, lh.jsx)("div", {
                  className: "InputOverlay",
                  children: wh ? (0, kh.n)(wh) : (0, lh.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Wh(Kh)
                  })
                }), (0, lh.jsx)("input", {
                  ref: Qh,
                  id: Sh(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: hh => {
                    if ("Escape" === hh.code) return Jh(), hh.preventDefault(), void hh.stopPropagation();
                    const bh = hh.code;
                    Oh.c.includes(bh) ? (Yh(null), Ch(bh)) : (Yh("controls:keyIsReserved"), Ch(null)), hh.preventDefault(), hh.stopPropagation()
                  },
                  onMouseDown: hh => {
                    const bh = "Mouse" + (hh.button + 1);
                    document.activeElement && document.activeElement.id === Sh() ? Oh.c.includes(bh) ? (Yh(null), Ch(bh)) : (Yh("controls:keyIsReserved"), Ch(null)) : mh("controls:enterNewBinding"), hh.stopPropagation()
                  },
                  onBlur: () => {
                    mh("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, lh.jsx)(nh.c, {
                onPointerDown: hh => {
                  hh.preventDefault()
                },
                onClick: () => {
                  (0, kh.c)(bh, wh), Bh(), Jh()
                },
                className: "ControlBindingAddButton",
                disabled: null === wh,
                children: Wh("general:add")
              }), (0, lh.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  Jh()
                },
                children: "\xd7"
              })]
            }), ih && (0, lh.jsx)("div", {
              className: "ControlBindingError",
              children: Wh(ih)
            })]
          })]
        }), ph && (0, lh.jsx)("div", {
          className: "ControlRowWarning",
          children: ph
        })]
      })
    }
  },
  13669: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(1835),
      kh = Bh(1364);
    const Oh = (0, xh.forwardRef)((function(hh, bh) {
      let {
        icon: Bh,
        title: xh,
        sub: Oh,
        expanded: vh,
        onClick: Zh
      } = hh;
      return (0, kh.jsxs)("button", {
        ref: bh,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": vh,
        onClick: Zh,
        children: [(0, kh.jsx)(Vh.b, {
          name: Bh,
          className: "FeaturedSettingsEntryIcon"
        }), (0, kh.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, kh.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: xh
          }), (0, kh.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Oh
          })]
        }), (0, kh.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13675: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1364);

    function Oh(hh) {
      let {
        label: bh,
        value: Bh,
        swatches: xh,
        customLabel: Oh,
        onChange: vh
      } = hh;
      const Zh = !xh.some((hh => hh.colour === Bh));
      return (0, kh.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, kh.jsx)("div", {
          className: "SliderText",
          children: bh
        }), (0, kh.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": bh,
          children: [xh.map((hh => (0, kh.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": hh.colour === Bh,
            "aria-label": hh.label,
            "data-pad-focusable": !0,
            className: Vh()("SettingsSwatch", {
              Selected: hh.colour === Bh
            }),
            style: {
              background: hh.colour
            },
            onClick: () => {
              vh(hh.colour)
            }
          }, hh.colour))), (0, kh.jsx)("label", {
            className: Vh()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Zh
            }),
            style: Zh ? {
              background: Bh
            } : void 0,
            title: Oh,
            "data-pad-focusable": !0,
            children: (0, kh.jsx)("input", {
              type: "color",
              "aria-label": Oh,
              value: Bh,
              onChange: hh => {
                vh(hh.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10949: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh,
      f: () => ih,
      i: () => Kh,
      m: () => Ch
    });
    var xh = Bh(52),
      Vh = Bh(10954),
      kh = Bh(7290),
      Oh = Bh(1815),
      vh = Bh(5662),
      Zh = Bh(1326),
      Rh = Bh.n(Zh),
      nh = Bh(19),
      oh = Bh(2129),
      Wh = Bh(1804),
      Th = Bh(2374),
      Hh = Bh(10945),
      th = Bh(10981),
      fh = Bh(1364);

    function Xh(hh) {
      let {
        label: bh,
        onClick: Bh,
        checked: xh,
        circleInfoText: Vh,
        className: vh,
        disabled: Zh,
        note: nh
      } = hh;
      return (0, fh.jsxs)("div", {
        "aria-disabled": Zh || void 0,
        "data-pad-focusable": !0,
        className: Rh()("SettingBox CheckboxContainer", {
          [vh]: vh,
          SettingBoxDisabled: Zh
        }),
        onClick: () => {
          Zh || Bh(!xh)
        },
        children: [(0, fh.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, fh.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, fh.jsx)(kh.c, {
              className: "SettingsCheckbox",
              checked: xh,
              disabled: Zh,
              onChange: () => {}
            })
          }), (0, fh.jsxs)("div", {
            className: "CheckboxText",
            children: [bh, Vh && (0, fh.jsx)("span", {
              onClick: hh => hh.stopPropagation(),
              children: (0, fh.jsx)(Oh.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Vh
              })
            })]
          })]
        }), nh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: nh
        })]
      })
    }

    function Kh(hh) {
      let {
        name: bh,
        onChange: Bh,
        min: Vh,
        max: kh,
        step: vh,
        initValue: Zh,
        circleInfoText: nh,
        format: oh,
        formatLabel: Wh = oh,
        className: Th,
        padStep: Hh,
        disabled: th = !1,
        selectableMax: Xh,
        cappedNote: Kh,
        cappedNoteOnPush: mh = !1,
        note: wh,
        onChangeComplete: Ch,
        labelAction: ih
      } = hh;
      const [Yh, Qh] = (0, xh.useState)(Zh), Lh = (0, xh.useRef)(Zh), [ph, dh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        Zh !== Lh.current && dh(!1), Lh.current = Zh, Qh(Zh)
      }), [Zh]), (0, xh.useEffect)((() => {
        dh(!1)
      }), [Xh]);
      const Ih = void 0 !== Xh && Xh < kh,
        Jh = Ih ? {
          "--slider-selectable": (Xh - Vh) / (kh - Vh)
        } : void 0,
        Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
        ah = (0, fh.jsxs)("div", {
          className: "SliderText",
          children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nh
          })]
        });
      return (0, fh.jsxs)("div", {
        className: Rh()("SettingBox SettingsSliderDiv", {
          [Th]: Th,
          SettingBoxDisabled: th,
          SliderCapped: Ih
        }),
        style: Jh,
        children: [void 0 === ih && ah, void 0 !== ih && (0, fh.jsxs)("div", {
          className: "SliderHeader",
          children: [ah, ih]
        }), (0, fh.jsx)("div", {
          className: "SliderDiv",
          children: (0, fh.jsx)(lh, {
            value: Yh,
            min: Vh,
            max: kh,
            step: vh,
            onChange: hh => {
              if (Ih && hh > Xh && dh(!0), Ih && hh >= Xh && Yh === Xh) return;
              const bh = Ih ? Math.min(hh, Xh) : hh;
              Ih && bh < Xh && dh(!1), Lh.current = bh, Qh(bh), Bh(bh)
            },
            onChangeComplete: Ch && (() => {
              Ch(Lh.current)
            }),
            format: oh,
            padStep: Hh,
            disabled: th
          })
        }), Sh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: Sh
        })]
      })
    }
    const mh = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wh(hh) {
      var bh;
      return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
    }

    function lh(hh) {
      let {
        value: bh,
        min: Bh,
        max: kh,
        step: Oh,
        onChange: vh,
        orientation: Zh,
        reverse: Rh,
        setIsChanging: nh,
        tooltip: oh,
        labels: Wh,
        handleLabel: Th,
        format: Xh,
        onChangeStart: Kh,
        onChangeComplete: lh,
        padStep: Ch,
        disabled: ih = !1
      } = hh;
      const Yh = (0, xh.useRef)(null),
        Qh = (0, xh.useRef)(null);
      (0, xh.useLayoutEffect)((() => {
        var hh, bh, Bh;
        const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
        null === xh || void 0 === xh || xh.setAttribute("data-pad-slider", ""), null === xh || void 0 === xh || xh.setAttribute("data-pad-focusable", ""), null === xh || void 0 === xh || null === (Bh = xh.querySelector(".rangeslider__handle")) || void 0 === Bh || Bh.setAttribute("data-pad-slider-handle", ""), Qh.current = xh
      }), []), (0, xh.useLayoutEffect)((() => {
        var hh, bh;
        ih ? null === (hh = Qh.current) || void 0 === hh || hh.setAttribute("aria-disabled", "true") : null === (bh = Qh.current) || void 0 === bh || bh.removeAttribute("aria-disabled")
      }), [ih]);
      const Lh = Math.max(wh(Oh), wh(Bh)),
        ph = hh => {
          if (hh >= kh) return kh;
          if (hh <= Bh) return Bh;
          const bh = Number((Math.round((hh - Bh) / Oh) * Oh + Bh).toFixed(Lh));
          return Math.min(kh, Math.max(Bh, bh))
        },
        dh = (0, xh.useRef)(lh);
      dh.current = lh, (0, xh.useEffect)((() => {
        const hh = Yh.current;
        if (!hh) return;
        const bh = hh => {
          var bh;
          mh.has(hh.key) && (null === (bh = dh.current) || void 0 === bh || bh.call(dh))
        };
        return hh.addEventListener("keyup", bh), () => {
          hh.removeEventListener("keyup", bh)
        }
      }), []);
      const Ih = (0, xh.useRef)(null),
        Jh = (0, xh.useRef)((() => {}));
      Jh.current = () => {
        null === nh || void 0 === nh || nh(!1), null === lh || void 0 === lh || lh()
      }, (0, xh.useLayoutEffect)((() => {
        const hh = Ih.current,
          bh = Yh.current;
        let Bh = !1;
        const xh = () => {
            hh.state.active && hh.handleEnd()
          },
          Vh = hh => {
            Bh = Array.from(hh.touches).some((hh => hh.target instanceof Node && bh.contains(hh.target))), "touchcancel" !== hh.type || Bh || xh()
          },
          kh = () => {
            Bh || document.hasFocus() || xh()
          },
          Oh = hh => {
            Bh || hh.buttons !== 1 << [0, 2, 1][hh.button] || xh()
          };
        return bh.addEventListener("touchstart", Vh, !0), bh.addEventListener("touchend", Vh, !0), bh.addEventListener("touchcancel", Vh, !0), window.addEventListener("blur", kh), document.addEventListener("mousedown", Oh, !0), () => {
          bh.removeEventListener("touchstart", Vh, !0), bh.removeEventListener("touchend", Vh, !0), bh.removeEventListener("touchcancel", Vh, !0), window.removeEventListener("blur", kh), document.removeEventListener("mousedown", Oh, !0), document.removeEventListener("mousemove", hh.handleDrag), document.removeEventListener("mouseup", hh.handleEnd), hh.state.active && Jh.current()
        }
      }), []);
      const Sh = (0, xh.useRef)(!1);
      return (0, Hh.c)(Qh, {
        adjust: hh => {
          if (ih) return;
          const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
            Vh = ph(bh + hh * xh * (Rh ? -1 : 1));
          Vh !== bh && (null === Kh || void 0 === Kh || Kh(), vh(Vh), null === lh || void 0 === lh || lh())
        },
        setFraction: hh => {
          if (ih) return;
          const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
          xh !== bh && (Sh.current || (Sh.current = !0, null === Kh || void 0 === Kh || Kh()), vh(xh))
        },
        endDrag: () => {
          Sh.current && (Sh.current = !1, null === lh || void 0 === lh || lh())
        }
      }), (0, fh.jsx)("div", {
        ref: Yh,
        style: {
          display: "contents"
        },
        ...th.c,
        children: (0, fh.jsx)(Vh.e, {
          ref: Ih,
          value: bh,
          min: Bh,
          max: kh,
          step: Oh,
          onChange: (hh, bh) => {
            if ("keydown" !== bh.type) {
              if ("mousemove" === bh.type && 0 === bh.buttons) return void Ih.current.handleEnd();
              if (Ih.current.state.limit <= 0) return
            }
            vh(ph(hh))
          },
          orientation: Zh,
          reverse: Rh,
          tooltip: oh,
          labels: Wh,
          handleLabel: Th,
          format: Xh,
          onChangeStart: () => {
            null === Kh || void 0 === Kh || Kh(), null === nh || void 0 === nh || nh(!0)
          },
          onChangeComplete: () => {
            Jh.current()
          }
        })
      })
    }
    async function Ch() {
      const hh = Wh.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== nh.d.get("gameState") || (0, oh.t)() ? "confirm" : "cancel"
      });
      !0 === await hh.getResult() && (0, Th.reloadBloxd)()
    }

    function ih(hh) {
      let {
        label: bh,
        options: Bh,
        value: xh,
        onChange: Vh,
        circleInfoText: kh,
        note: Zh
      } = hh;
      return (0, fh.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, fh.jsxs)("div", {
          className: "SliderText",
          children: [bh, kh && (0, fh.jsx)(Oh.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kh
          })]
        }), (0, fh.jsx)(vh.d, {
          ariaLabel: bh,
          options: Bh,
          value: xh,
          onChange: Vh
        }), Zh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: Zh
        })]
      })
    }
  },
  13409: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh,
      g: () => fh,
      h: () => nh,
      j: () => Kh,
      m: () => mh,
      q: () => Wh
    });
    var xh = Bh(2226),
      Vh = Bh(7411);
    const kh = hh => hh >= 56320 && hh <= 57343,
      Oh = hh => hh >= 55296 && hh <= 56319,
      vh = (hh, bh) => bh >= 2 && kh(hh.charCodeAt(bh - 1)) && Oh(hh.charCodeAt(bh - 2)) ? bh - 2 : Math.max(0, bh - 1),
      Zh = (hh, bh) => {
        let Bh;
        var xh, Vh;
        return Bh = hh.start !== hh.end ? bh < 0 ? hh.start : hh.end : bh < 0 ? vh(hh.value, hh.start) : (xh = hh.value, (Vh = hh.start) + 1 < xh.length && Oh(xh.charCodeAt(Vh)) && kh(xh.charCodeAt(Vh + 1)) ? Vh + 2 : Math.min(xh.length, Vh + 1)), {
          value: hh.value,
          start: Bh,
          end: Bh
        }
      },
      Rh = ["text", "search", "url", "email", "tel", "password", "number"],
      nh = hh => !(!(0, Vh.i)(hh) || hh.isContentEditable || hh.hasAttribute("data-pad-no-osk")) && (hh instanceof HTMLTextAreaElement || hh instanceof HTMLInputElement && Rh.includes(hh.type)),
      oh = hh => null !== hh.selectionStart,
      Wh = hh => {
        var bh, Bh;
        const {
          value: xh
        } = hh;
        return {
          value: xh,
          start: null !== (bh = hh.selectionStart) && void 0 !== bh ? bh : xh.length,
          end: null !== (Bh = hh.selectionEnd) && void 0 !== Bh ? Bh : xh.length
        }
      },
      Th = (hh, bh, Bh) => {
        if (hh.readOnly) return;
        const Vh = hh instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Vh, "value").set.call(hh, bh.value), oh(hh) && hh.setSelectionRange(bh.start, bh.end), (0, xh.f)(hh, new InputEvent("input", {
          bubbles: !0,
          inputType: Bh
        }))
      };
    let Hh = !1;
    const th = (hh, bh) => !!document.execCommand(hh, !1, bh) || (Hh || (Hh = !0, console.warn(`execCommand("${hh}") failed; the on-screen keyboard is setting the value directly`)), !1),
      fh = (hh, bh) => {
        th("insertText", bh) || Th(hh, function(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const xh = hh.value.slice(0, hh.start),
            Vh = hh.value.slice(hh.end);
          let kh = Bh < 0 ? bh.length : Math.max(0, Bh - xh.length - Vh.length);
          kh > 0 && kh < bh.length && Oh(bh.charCodeAt(kh - 1)) && kh--;
          const vh = bh.slice(0, kh),
            Zh = xh.length + vh.length;
          return {
            value: xh + vh + Vh,
            start: Zh,
            end: Zh
          }
        }(Wh(hh), bh, hh.maxLength), "insertText")
      },
      Xh = hh => {
        th("delete") || Th(hh, (hh => {
          const bh = hh.start === hh.end ? vh(hh.value, hh.start) : hh.start;
          return {
            value: hh.value.slice(0, bh) + hh.value.slice(hh.end),
            start: bh,
            end: bh
          }
        })(Wh(hh)), "deleteContentBackward")
      },
      Kh = (hh, bh) => {
        if (!oh(hh)) return;
        const Bh = Zh(Wh(hh), bh);
        hh.setSelectionRange(Bh.start, Bh.end)
      },
      mh = hh => {
        oh(hh) && 0 === hh.selectionStart && 0 === hh.selectionEnd && hh.setSelectionRange(hh.value.length, hh.value.length)
      }
  },
  13621: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      h: () => kh,
      i: () => Oh,
      l: () => Vh,
      p: () => vh
    });
    var xh = Bh(2687);
    const Vh = "controllerPadShopOpen",
      kh = hh => xh.t.includes(hh),
      Oh = hh => Object.values(hh).some((hh => !1 !== hh.canBuy && !hh.isRewardedAd)),
      vh = (hh, bh, Bh) => {
        var xh, Vh, Oh, vh;
        const Zh = hh.filter((hh => !kh(hh))),
          Rh = null !== bh && hh.includes(bh) ? bh : null;
        return null !== Rh && !kh(Rh) && Bh(Rh) ? Rh : null !== (xh = null !== (Vh = null !== (Oh = null !== (vh = Zh.find(Bh)) && void 0 !== vh ? vh : Zh[0]) && void 0 !== Oh ? Oh : Rh) && void 0 !== Vh ? Vh : hh[0]) && void 0 !== xh ? xh : null
      },
      Zh = hh => hh.userInput || hh.isRewardedAd || "boolean" === typeof hh.isSelected ? null : JSON.stringify([hh.image, hh.cost, hh.currency, hh.amount, hh.customTitle, hh.buyButtonText, hh.description, hh.canBuy])
  },
  13648: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      g: () => nh
    });
    var xh = Bh(52),
      Vh = Bh(1910),
      kh = Bh(2634),
      Oh = Bh(1867),
      vh = Bh(1894),
      Zh = Bh(1364);
    const Rh = () => {
        const hh = (0, Oh.u)();
        if ((0, xh.useEffect)((() => {
            (0, Oh.m)()
          }), []), !hh) return null;
        const {
          ControllerCategory: bh
        } = hh;
        return (0, Zh.jsx)(vh.e, {
          children: (0, Zh.jsx)(bh, {})
        })
      },
      nh = () => {
        var hh;
        const bh = (0, Oh.u)(),
          [, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
        return (0, Vh.h)(kh.c, Bh), null !== (hh = null === bh || void 0 === bh ? void 0 : bh.hasActivePad()) && void 0 !== hh && hh
      }
  },
  13400: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      C: () => nh,
      D: () => ph,
      G: () => ih,
      J: () => Yh,
      K: () => Xh,
      O: () => Rh,
      P: () => oh,
      e: () => Kh,
      f: () => Lh,
      i: () => Ch,
      m: () => lh,
      n: () => th,
      o: () => fh,
      s: () => Th,
      w: () => Hh
    });
    var xh = Bh(23),
      Vh = Bh(2226),
      kh = Bh(13402),
      Oh = Bh(13409),
      vh = Bh(3212),
      Zh = Bh(2236);
    const Rh = hh => (0, Oh.h)(hh),
      nh = hh => {
        const bh = hh.getBoundingClientRect();
        return {
          x: bh.left + bh.width / 2,
          y: bh.top + bh.height / 2
        }
      },
      oh = (hh, bh, Bh) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: hh.x,
        clientY: hh.y,
        screenX: hh.x,
        screenY: hh.y,
        button: bh,
        buttons: Bh,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Wh = (hh, bh) => {
        (0, Vh.f)(hh, bh)
      },
      Th = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const xh = 0 === Bh ? 1 : 2;
        Wh(hh, new PointerEvent("pointerdown", oh(bh, Bh, xh))), Wh(hh, new MouseEvent("mousedown", oh(bh, Bh, xh)))
      },
      Hh = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Wh(hh, new PointerEvent("pointerup", oh(bh, Bh, 0))), Wh(hh, new MouseEvent("mouseup", oh(bh, Bh, 0)))
      },
      th = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Th(hh, bh, Bh), Hh(hh, bh, Bh), Wh(hh, 0 === Bh ? new MouseEvent("click", oh(bh, 0, 0)) : new MouseEvent("contextmenu", oh(bh, 2, 0)))
      },
      fh = function(hh, bh, Bh) {
        let {
          leaveBelow: xh = null,
          enterBelow: Vh = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (hh !== bh) {
          if (null !== hh && void 0 !== hh && hh.isConnected) {
            const Vh = {
              ...oh(Bh, 0, 0),
              relatedTarget: bh
            };
            Wh(hh, new PointerEvent("pointerout", Vh)), Wh(hh, new MouseEvent("mouseout", Vh));
            const kh = hh => !!bh && hh.contains(bh) || !!xh && hh.contains(xh);
            for (let bh = hh; bh && !kh(bh); bh = bh.parentElement) Wh(bh, new PointerEvent("pointerleave", {
              ...Vh,
              bubbles: !1
            })), Wh(bh, new MouseEvent("mouseleave", {
              ...Vh,
              bubbles: !1
            }))
          }
          if (bh) {
            const xh = {
              ...oh(Bh, 0, 0),
              relatedTarget: hh
            };
            Wh(bh, new PointerEvent("pointerover", xh)), Wh(bh, new MouseEvent("mouseover", xh));
            const kh = [],
              Oh = bh => !(null === hh || void 0 === hh || !hh.isConnected) && bh.contains(hh) || !!Vh && bh.contains(Vh);
            for (let hh = bh; hh && !Oh(hh); hh = hh.parentElement) kh.push(hh);
            for (const hh of kh.reverse()) Wh(hh, new PointerEvent("pointerenter", {
              ...xh,
              bubbles: !1
            })), Wh(hh, new MouseEvent("mouseenter", {
              ...xh,
              bubbles: !1
            }));
            Wh(bh, new PointerEvent("pointermove", oh(Bh, 0, 0))), Wh(bh, new MouseEvent("mousemove", oh(Bh, 0, 0)))
          }
        } else bh && (Wh(bh, new PointerEvent("pointermove", oh(Bh, 0, 0))), Wh(bh, new MouseEvent("mousemove", oh(Bh, 0, 0))))
      },
      Xh = hh => {
        xh.i.OW(kh.e, hh)
      },
      Kh = hh => {
        if (Rh(hh)) return void Xh(hh);
        const bh = hh.hasAttribute("data-pad-focusable") ? hh.querySelector("a[href]") : null,
          Bh = null !== bh && void 0 !== bh ? bh : hh;
        th(Bh, nh(Bh))
      },
      mh = ".Dropdown-root.is-open",
      wh = hh => {
        const bh = hh.querySelector(".Dropdown-control");
        return (0, Zh.f)((() => {
          Kh(bh)
        })), bh
      },
      lh = hh => {
        var bh;
        const Bh = null !== (bh = hh.closest(mh)) && void 0 !== bh ? bh : hh.querySelector(mh);
        return Bh ? wh(Bh) : null
      },
      Ch = hh => {
        for (const bh of document.querySelectorAll(mh)) bh.contains(hh) || wh(bh)
      },
      ih = hh => null !== hh.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Yh = hh => {
        const bh = hh ? document.elementFromPoint(hh.x, hh.y) : null;
        return !(null === bh || void 0 === bh || !bh.closest("[data-pad-repeat]"))
      },
      Qh = hh => {
        var bh;
        return null !== (bh = [...hh.querySelectorAll("[data-pad-back]")].find(vh.p)) && void 0 !== bh ? bh : null
      },
      Lh = hh => {
        const bh = Qh(hh);
        return !!bh && (Kh(bh), !0)
      },
      ph = hh => {
        var bh, Bh, xh, Vh;
        return null !== (bh = null !== (Bh = null !== (xh = hh.getAttribute("data-pad-key")) && void 0 !== xh ? xh : hh.getAttribute("href")) && void 0 !== Bh ? Bh : null === (Vh = hh.querySelector("a[href]")) || void 0 === Vh ? void 0 : Vh.getAttribute("href")) && void 0 !== bh ? bh : null
      }
  },
  10945: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      c: () => Oh
    });
    var xh = Bh(52);
    const Vh = new WeakMap,
      kh = hh => {
        var bh;
        const Bh = hh.closest("[data-pad-slider]");
        return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
      },
      Oh = (hh, bh) => {
        const Bh = (0, xh.useRef)(bh);
        Bh.current = bh, (0, xh.useEffect)((() => {
          if (hh.current) return ((hh, bh) => (Vh.set(hh, bh), () => {
            Vh.get(hh) === bh && Vh.delete(hh)
          }))(hh.current, {
            adjust: hh => {
              Bh.current.adjust(hh)
            },
            setFraction: hh => {
              Bh.current.setFraction(hh)
            },
            endDrag: () => {
              Bh.current.endDrag()
            }
          })
        }), [hh])
      }
  },
  13586: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      g: () => Vh
    });
    let xh = null;

    function Vh() {
      xh = performance.now()
    }

    function kh() {
      return xh
    }
  },
  13664: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      f: () => Oh,
      j: () => vh,
      k: () => Zh
    });
    var xh = Bh(23);
    const Vh = "touchSprintChanged";
    let kh = !0;

    function Oh() {
      return kh
    }

    function vh(hh) {
      hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
    }

    function Zh(hh, bh) {
      return null !== hh && null !== bh && hh > bh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
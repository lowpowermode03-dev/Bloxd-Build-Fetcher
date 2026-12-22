export const id = 207;
export const ids = [207];
export const modules = {
  12990: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk
    });
    var Qk = Gk(19),
      hk = Gk(1424),
      ck = Gk(10414),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        note: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)(), {
        clientEscMenuOptions: Hk
      } = (0, Qk.o)(["clientEscMenuOptions"]);
      return (0, xk.jsx)(ck.b, {
        label: Gk("touchSettings:actionButtons"),
        checked: Hk.touchActionButtons,
        onClick: kk => {
          Qk.b.setClientEscMenuOptions({
            touchActionButtons: kk
          })
        },
        circleInfoText: Gk("touchSettings:actionButtonsInfo"),
        note: mk
      })
    }
  },
  12980: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ZQ,
      g: () => dQ
    });
    var Qk = Gk(1424),
      hk = Gk(68),
      ck = Gk(2560),
      xk = Gk(2563),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(1500),
      Zk = Gk(1913),
      jk = Gk(19),
      Mk = Gk(110),
      nk = Gk(780),
      ek = Gk(10414),
      Xk = Gk(4249),
      Uk = Gk(2568),
      gk = Gk(2571),
      lk = Gk(12985),
      pk = Gk(12990),
      qk = Gk(439),
      Ck = Gk(1322);
    const Rk = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Pk() {
      const {
        t: kk
      } = (0, Qk.F)(), {
        joystickMode: mk,
        touchSpeedCurve: Gk,
        autorun: hk,
        jumpLock: ck,
        touchEdgeGuard: xk
      } = (0, jk.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(ek.c, {
          label: kk("settingsMenu:joystick"),
          options: qk.Ub.map((mk => ({
            value: mk,
            label: kk(Rk[mk])
          }))),
          value: mk,
          onChange: kk => {
            jk.b.setClientEscMenuOptions({
              joystickMode: kk
            })
          },
          circleInfoText: kk("settingsMenu:joystickInfo")
        }), (0, Ck.jsx)(ek.b, {
          label: kk("settingsMenu:preciseWalking"),
          checked: Gk,
          onClick: kk => {
            jk.b.setClientEscMenuOptions({
              touchSpeedCurve: kk
            })
          },
          circleInfoText: kk("settingsMenu:preciseWalkingInfo")
        }), (0, Ck.jsx)(ek.b, {
          label: kk("settingsMenu:autoRun"),
          checked: hk,
          onClick: kk => {
            jk.b.setClientEscMenuOptions({
              autorun: kk
            })
          },
          circleInfoText: kk("settingsMenu:autoRunInfo")
        }), (0, Ck.jsx)(ek.b, {
          label: kk("settingsMenu:jumpLock"),
          checked: ck,
          onClick: kk => {
            jk.b.setClientEscMenuOptions({
              jumpLock: kk
            })
          },
          circleInfoText: kk("settingsMenu:jumpLockInfo")
        }), (0, Ck.jsx)(ek.b, {
          label: kk("touchSettings:stopAtEdges"),
          checked: xk,
          onClick: kk => {
            jk.b.setClientEscMenuOptions({
              touchEdgeGuard: kk
            })
          },
          circleInfoText: kk("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var Lk = Gk(1935),
      ik = Gk(12995),
      Ik = Gk(4322),
      Tk = Gk(4402);

    function vk() {
      const {
        t: kk
      } = (0, Qk.F)(), {
        gameState: mk
      } = (0, jk.o)(["gameState"]), Gk = (0, ik.m)((0, Xk.n)("runningSpeed"), (0, Xk.n)("walkingSpeed")), hk = !(0, Ik.v)((0, Tk.h)().hudElements, "sprint");
      return "inGame" !== mk || Gk ? (0, Ck.jsx)(ek.b, {
        label: kk("touchSettings:sprintKey"),
        checked: hk,
        onClick: kk => {
          (0, Ik.Z)("sprint", !kk), (0, Lk.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: kk ? "show" : "hide"
          })
        },
        circleInfoText: kk("touchSettings:sprintKeyInfo")
      }) : null
    }
    var Sk = Gk(12999);

    function uk() {
      const {
        t: kk
      } = (0, Qk.F)(), {
        clientEscMenuOptions: mk
      } = (0, jk.o)(["clientEscMenuOptions"]);
      return (0, Sk.b)() ? (0, Ck.jsx)(ek.b, {
        label: kk("settingsMenu:vibration"),
        checked: mk.vibration,
        onClick: kk => {
          jk.b.setClientEscMenuOptions({
            vibration: kk
          })
        },
        circleInfoText: kk("settingsMenu:vibrationInfo")
      }) : null
    }
    var Dk = Gk(87),
      ak = Gk(13003),
      wk = Gk(1807),
      Ek = Gk(1762),
      Yk = Gk(1849),
      Ok = Gk(13010);

    function Kk(kk) {
      let {
        className: mk,
        keepPlace: Gk
      } = kk;
      return Gk ? (0, Ck.jsx)("div", {
        className: Jk()(mk, "Placeholder")
      }) : null
    }

    function bk(kk) {
      let {
        id: mk,
        elements: Gk,
        actionButtons: hk,
        keyNames: ck,
        className: xk,
        keepPlace: Hk,
        onHidden: Jk
      } = kk;
      const {
        t: dk
      } = (0, Qk.F)();
      if (!Ok.k[mk].hide) return (0, Ck.jsx)(Kk, {
        className: xk,
        keepPlace: Hk
      });
      const jk = (0, Ik.v)(Gk, mk);
      return (0, Ck.jsx)(Zk.ab, {
        className: xk,
        ariaLabel: dk(jk ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Ok.A)(mk, hk, dk, ck)
        }),
        pressed: !jk,
        onClick: () => {
          Jk(mk, !jk)
        },
        children: (0, Ck.jsx)(wk.c, {
          name: jk ? "eye-slash" : "eye"
        })
      })
    }

    function tk(kk) {
      var mk, Gk;
      let {
        id: hk,
        elements: ck,
        actionButtons: xk,
        keyNames: Hk,
        className: Jk,
        keepPlace: dk,
        onlyWhenMoved: jk,
        locked: Mk,
        sizeOnly: nk = !1,
        onReset: ek
      } = kk;
      const {
        t: Xk
      } = (0, Qk.F)(), Uk = nk ? 1 === (null !== (mk = null === (Gk = ck[hk]) || void 0 === Gk ? void 0 : Gk[2]) && void 0 !== mk ? mk : 1) : (0, Ik.K)(ck[hk]);
      return jk && Uk ? (0, Ck.jsx)(Kk, {
        className: Jk,
        keepPlace: dk
      }) : (0, Ck.jsx)(Zk.ab, {
        className: Jk,
        disabled: Uk || Mk,
        ariaLabel: Xk("hudLayout:resetElement", {
          name: (0, Ok.A)(hk, xk, Xk, Hk)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: hk
        },
        onClick: kk => {
          jk && Wk(kk.currentTarget), ek(hk)
        },
        children: (0, Ck.jsx)(wk.c, {
          name: "rotate-left"
        })
      })
    }

    function Bk(kk) {
      let {
        id: mk,
        actionButtons: Gk,
        keyNames: hk,
        className: ck,
        keepPlace: xk,
        locked: Hk,
        lockable: Jk,
        onLocked: dk
      } = kk;
      const {
        t: jk
      } = (0, Qk.F)();
      return Jk || Hk ? (0, Ck.jsx)(Zk.ab, {
        className: ck,
        ariaLabel: jk(Hk ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Ok.A)(mk, Gk, jk, hk)
        }),
        pressed: Hk,
        active: Hk,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Hk?"unlock":"lock"}:${mk}`
        },
        onClick: () => {
          dk(mk, !Hk)
        },
        children: (0, Ck.jsx)(wk.c, {
          name: Hk ? "lock" : "lock-open"
        })
      }) : (0, Ck.jsx)(Kk, {
        className: ck,
        keepPlace: xk
      })
    }

    function Nk(kk) {
      let {
        className: mk,
        open: Gk,
        name: hk,
        onToggle: ck
      } = kk;
      const {
        t: xk
      } = (0, Qk.F)();
      return (0, Ck.jsx)(Zk.ab, {
        className: mk,
        ariaLabel: xk(Gk ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: hk
        }),
        pressed: Gk,
        analyticsClick: {
          id: "hud_layout.children",
          value: Gk ? "close" : "open"
        },
        onClick: () => {
          ck(!Gk)
        },
        children: (0, Ck.jsx)(wk.c, {
          name: Gk ? "angle-up" : "angle-down"
        })
      })
    }

    function Wk(kk) {
      const mk = kk.closest("[data-hud-row]"),
        Gk = null === mk || void 0 === mk ? void 0 : mk.querySelector(".HudElementRowName");
      mk && Gk && function(kk, mk) {
        var Gk;
        kk.contains(document.activeElement) && mk.focus({
          preventScroll: !0
        }), null === (Gk = (0, Yk.f)()) || void 0 === Gk || Gk.handOverPadFocus(kk, mk)
      }(mk, Gk)
    }

    function Vk() {
      const {
        t: kk
      } = (0, Qk.F)();
      return (0, Ck.jsx)(Zk.ab, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: kk => {
          Wk(kk.currentTarget), jk.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: kk("hudLayout:fixJoystick")
      })
    }
    var zk = Gk(1513),
      Ak = Gk(5009),
      yk = Gk(5760),
      Fk = Gk(13012),
      fk = Gk(13021);
    const rk = 1.65,
      sk = .68,
      km = 1,
      mm = 14,
      Gm = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Qm = 5,
      hm = ["Above", "Below", "Left", "Right"],
      cm = (kk, mk) => kk.left <= mk.left && kk.top <= mk.top && kk.right >= mk.right && kk.bottom >= mk.bottom;
    var xm = Gk(4400),
      Hm = Gk(4408),
      Jm = Gk(6143),
      dm = Gk(450),
      Zm = Gk(1922),
      jm = Gk(13030),
      Mm = Gk(4313);
    const nm = kk => ({
      [Ok.h]: kk
    });

    function em(kk) {
      let {
        id: mk,
        slot: Gk,
        icon: Qk,
        label: ck,
        hidden: xk,
        className: Hk,
        face: dk
      } = kk;
      const Zk = (0, hk.useRef)(null);
      return (0, hk.useLayoutEffect)((() => {
        dk && Zk.current && (0, jm.q)(Zk.current, dk)
      }), [dk]), (0, Ck.jsxs)("div", {
        className: Jk()("TouchKeyHit", `TouchSlot${Gk}`, Hk, {
          HudPreviewGhost: xk.has(mk)
        }),
        ...nm(mk),
        children: [dk && (0, Ck.jsx)("div", {
          ref: Zk,
          className: Jk()("TouchKey", {
            Labelled: dk.classList.contains("Labelled")
          })
        }), !dk && (0, Ck.jsxs)("div", {
          className: Jk()("TouchKey", {
            Labelled: void 0 !== ck
          }),
          children: [Qk && (0, Ck.jsx)(wk.c, {
            name: Qk
          }), void 0 !== ck && (0, Ck.jsx)("span", {
            className: "TouchKeyLabel",
            children: ck
          })]
        })]
      })
    }

    function Xm(kk) {
      let {
        item: mk,
        selected: Gk
      } = kk;
      const Qk = (0, hk.useRef)(null);
      return (0, hk.useLayoutEffect)((() => {
        Qk.current && (0, jm.q)(Qk.current, mk)
      }), [mk]), (0, Ck.jsx)("div", {
        ref: Qk,
        className: Jk()("InvenItem", {
          Selected: Gk
        })
      })
    }
    const Um = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function gm(kk) {
      let {
        id: mk,
        hidden: Gk,
        parked: Qk,
        unslotted: hk
      } = kk;
      return (0, Ck.jsx)("div", {
        className: Jk()("TopRightIcon", Hm.k[mk], {
          HudPreviewGhost: Gk.has(mk),
          [xm.b]: void 0 !== Qk,
          [xm.f]: hk
        }),
        style: void 0 === Qk ? void 0 : {
          "--parked": Qk
        },
        children: (0, Ck.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...nm(mk),
          children: (0, Ck.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Ck.jsx)(wk.c, {
              name: Um[mk]
            })
          })
        })
      })
    }

    function lm(kk) {
      let {
        portraitPhone: mk,
        hidden: Gk,
        moved: Qk
      } = kk;
      const hk = [...Ik.F].reverse(),
        ck = hk.filter((kk => Gk.has(kk) && !Qk.has(kk))),
        xk = (0, Mm.d)();
      return (0, Ck.jsx)("div", {
        className: Jk()("TopRightIcons TouchInGame", {
          Column: mk
        }),
        children: hk.map((kk => {
          const mk = ck.indexOf(kk);
          return [(0, Ck.jsx)(gm, {
            id: kk,
            hidden: Gk,
            parked: mk < 0 ? void 0 : mk,
            unslotted: Gk.has(kk) && Qk.has(kk)
          }, kk), "settings" === kk && xk && (0, Ck.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Ck.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Ck.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Ck.jsx)(wk.c, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function pm(kk) {
      let {
        social: mk,
        hidden: Gk,
        moved: Qk
      } = kk;
      const hk = Ik.W.filter((kk => mk || "social" !== kk)),
        ck = hk.filter((kk => Gk.has(kk) && !Qk.has(kk)));
      return (0, Ck.jsx)("div", {
        className: "LeftMenuButtons",
        ...nm("menuRow"),
        children: hk.map((kk => {
          const mk = ck.indexOf(kk);
          return (0, Ck.jsxs)("div", {
            className: Jk()("SecondaryButton LeftMenuButton", Hm.k[kk], {
              HudPreviewGhost: Gk.has(kk),
              [xm.b]: mk >= 0
            }),
            style: mk < 0 ? void 0 : {
              "--parked": mk
            },
            ...nm(kk),
            children: ["settings" === kk && (0, Ck.jsx)(Zm.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== kk && (0, Ck.jsx)(wk.c, {
              name: Um[kk]
            })]
          }, kk)
        }))
      })
    }

    function qm() {
      return (0, Ck.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Ck.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Ck.jsx)("div", {
            className: "SocialBar",
            children: (0, Ck.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Ck.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Ck.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Ck.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Ck.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Ck.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Ck.jsx)(wk.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Ck.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Ck.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Ck.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Ck.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Ck.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Ck.jsx)(wk.c, {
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
    const Cm = [{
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

    function om(kk) {
      let {
        ghost: mk
      } = kk;
      const {
        t: Gk
      } = (0, Qk.F)();
      return (0, Ck.jsx)("div", {
        className: Jk()("EffectInfosWrapper", {
          HudPreviewGhost: mk
        }),
        ...nm("effects"),
        children: Cm.map((kk => {
          let {
            icon: mk,
            labelKey: Qk,
            level: hk,
            leftMs: ck
          } = kk;
          return (0, Ck.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Ck.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Ck.jsx)(wk.c, {
                name: mk
              })
            }), (0, Ck.jsxs)("div", {
              className: Jk()("EffectInfoRightSide", {
                Untimed: null === ck
              }),
              children: [(0, Ck.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Ck.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Gk(Qk)
                }), hk > 1 && (0, Ck.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, dm.D)(hk)
                })]
              }), null !== ck && (0, Ck.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, dm.W)(ck)
              })]
            })]
          }, Qk)
        }))
      })
    }
    var Rm = Gk(6863),
      Pm = Gk(13034);
    const Lm = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      im = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Im = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Tm = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Sm(kk) {
      let {
        presence: mk,
        portraitPhone: Gk,
        hidden: hk,
        actionButtons: ck,
        joystickFixed: xk,
        keysAbove: Hk,
        auraBar: Zk,
        moved: jk,
        newHud: nk = !1
      } = kk;
      const {
        t: ek
      } = (0, Qk.F)(), {
        faces: Xk,
        items: Uk
      } = mk, gk = kk => ({
        HudPreviewGhost: (0, Ok.L)(kk, nk).some((kk => hk.has(kk)))
      }), lk = (0, Ck.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Ck.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Ck.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Ck.jsx)("div", {
          className: "InGameHeaderGameName",
          children: ek("hudLayout:previewGameName")
        })]
      });
      return (0, Ck.jsxs)("div", {
        className: Jk()("InGameUi HudPreviewInGameUi", {
          [Rm.d]: nk
        }),
        children: [nk && (0, Ck.jsxs)("div", {
          className: Pm.s,
          children: [lk, (0, Ck.jsx)(pm, {
            social: Mk.featureFlags.useSocialFeatures,
            hidden: hk,
            moved: jk
          })]
        }), !nk && (0, Ck.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: lk
        }), (0, Ck.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Ck.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Ck.jsxs)("div", {
              className: Jk()("Chat", {
                MinTouchText: nk
              }),
              children: [(0, Ck.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [ek("hudLayout:previewChatLine"), ek("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), ek("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((kk => (0, Ck.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Ck.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Ck.jsx)("div", {
                      className: "IndividualText",
                      children: kk
                    })
                  })
                }, kk)))
              }), !nk && (0, Ck.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Ck.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Jk()("ChatIconWrapper SmallTextLight", gk("chat")),
                  ...nm("chat"),
                  children: (0, Ck.jsx)(wk.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Ck.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Ck.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Jk()("QuickChatIconWrapper SmallTextLight", gk("quickChat")),
                    ...nm("quickChat"),
                    children: (0, Ck.jsx)(wk.c, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !nk && (0, Ck.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Ck.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Ck.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Ck.jsx)("div", {
                className: "TopRightIconsContainer",
                ...nm("menu"),
                children: (0, Ck.jsx)(lm, {
                  portraitPhone: Gk,
                  hidden: hk,
                  moved: jk
                })
              })
            }), Mk.featureFlags.useSocialFeatures && (0, Ck.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Ck.jsx)(qm, {})
            })]
          })
        }), (0, Ck.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Ck.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Ck.jsxs)("div", {
            className: "TouchInteractKey",
            ...nm("interact"),
            children: [(0, Ck.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Ck.jsx)(wk.c, {
                name: "hand-back-point-up"
              })
            }), (0, Ck.jsx)("div", {
              children: ek("hudLayout:previewInteract")
            })]
          })
        }), (0, Ck.jsx)("div", {
          className: "BottomCentre",
          children: (0, Ck.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Ck.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Ck.jsx)(om, {
                ghost: hk.has("effects")
              })
            }), (0, Ck.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Ck.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...nm("hotbar"),
                children: (0, Ck.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Ck.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Ck.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Ck.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Ck.jsx)(wk.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Zk && (0, Ck.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Ck.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Ck.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Jm.e)("glint"),
                    alt: ""
                  }), (0, Ck.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Ck.jsx)(dk.c, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Ck.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Ck.jsx)("div", {
                className: "HotBarRow",
                children: (0, Ck.jsx)("div", {
                  className: Jk()("HotBarContainer Touch", {
                    KeysAbove: Hk
                  }),
                  children: (0, Ck.jsxs)("div", {
                    className: "HotBar",
                    ...nm("hotbar"),
                    children: [(0, Ck.jsxs)("div", {
                      className: Jk()("TouchInventoryKeys", {
                        NoAuraBar: !Zk
                      }),
                      children: [(0, Ck.jsx)("div", {
                        className: Jk()("TouchInventoryKey ShopKey", gk("shop"), {
                          Hidden: !mk.shop
                        }),
                        ...nm("shop"),
                        children: (0, Ck.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Ck.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Ck.jsx)(wk.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Ck.jsx)("div", {
                        className: Jk()("TouchInventoryKey BagKey", gk("bag"), {
                          Hidden: !mk.bag
                        }),
                        ...nm("bag"),
                        children: (0, Ck.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Ck.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Ck.jsx)(wk.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Ck.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Uk && Uk.map(((kk, mk) => (0, Ck.jsx)(Xm, {
                        item: kk,
                        selected: kk.classList.contains("Selected")
                      }, mk))), null === Uk && Im.map((kk => {
                        const mk = Tm[kk];
                        return (0, Ck.jsx)("div", {
                          className: Jk()("InvenItem", {
                            Selected: 0 === kk
                          }),
                          children: mk && (0, Ck.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Ck.jsx)(wk.c, {
                              name: mk
                            })
                          })
                        }, kk)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Ck.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Ck.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Xk && jm.l.map((kk => {
                  const mk = Xk[kk];
                  return !mk && "U" === kk && ck && Xk.A ? (0, Ck.jsx)(em, {
                    id: "use",
                    slot: kk,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: hk
                  }, kk) : mk && (0, Ck.jsx)(em, {
                    id: jm.i[kk],
                    slot: kk,
                    face: mk,
                    className: Lm[kk],
                    hidden: hk
                  }, kk)
                })), (0, jm.t)(mk, ck).map((kk => (0, Ck.jsx)(em, {
                  id: jm.i[kk],
                  slot: kk,
                  icon: im[kk].icon,
                  label: ek(im[kk].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: hk
                }, kk))), null === Xk && (0, Ck.jsxs)(Ck.Fragment, {
                  children: [(0, Ck.jsx)(em, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: hk
                  }), (0, Ck.jsx)(em, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: hk
                  }), ck && (0, Ck.jsxs)(Ck.Fragment, {
                    children: [(0, Ck.jsx)(em, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: hk
                    }), (0, Ck.jsx)(em, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: hk
                    })]
                  }), (0, jm.m)(ck).map((kk => (0, Ck.jsx)(em, {
                    id: jm.i[kk],
                    slot: kk,
                    icon: im[kk].icon,
                    label: ek(im[kk].labelKey),
                    hidden: hk
                  }, kk))), (0, Ck.jsx)(em, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: hk
                  }), (0, Ck.jsx)(em, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: hk
                  }), (0, Ck.jsx)(em, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: hk
                  })]
                })]
              })
            })]
          })
        }), (0, Ck.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Ck.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Ck.jsxs)("div", {
              className: Jk()("Joystick Resting HudPreviewJoystick", {
                Floating: !xk
              }),
              ...nm("joystick"),
              children: [(0, Ck.jsx)("div", {
                className: "JoystickBase"
              }), (0, Ck.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), mk.sprint && (0, Ck.jsx)("div", {
            className: Jk()("TouchSprintHit", gk("sprint"), {
              AtHome: !xk
            }),
            ...nm("sprint"),
            children: (0, Ck.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Ck.jsx)(wk.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var um = Gk(1347),
      Dm = Gk(6861),
      am = Gk(6870);
    const wm = "HudPreviewDoc",
      Em = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Ym = new Set([wm, ...Object.values(Em), ...Object.values(am.e)]),
      Om = new Set(Ik.A.map(Hm.v)),
      Km = new Set(Hm.h),
      bm = 'style, link[rel="stylesheet"]';

    function tm(kk, mk, Gk, Qk) {
      const hk = new Map,
        ck = new Set,
        xk = new URL(kk.baseURI).origin,
        Hk = mk => {
          var Gk;
          if ("LINK" !== mk.nodeName) return !0;
          const Qk = null === (Gk = mk.getAttribute("href")) || void 0 === Gk ? void 0 : Gk.trim();
          if (!Qk) return !1;
          try {
            return new URL(Qk, kk.baseURI).origin === xk
          } catch {
            return !1
          }
        };
      let Jk = null;
      const dk = () => {
          Jk !== (0 === ck.size) && (Jk = 0 === ck.size, null === Qk || void 0 === Qk || Qk(Jk))
        },
        Zk = kk => {
          const mk = kk.cloneNode(!0);
          if ("LINK" === mk.tagName) {
            ck.add(mk);
            const kk = () => {
              ck.delete(mk), dk()
            };
            mk.addEventListener("load", kk), mk.addEventListener("error", kk), Gk && mk.addEventListener("load", Gk)
          }
          return mk
        },
        jk = () => {
          const Qk = function(kk) {
              const mk = [...kk.body.children].filter((kk => kk.matches(bm)));
              return [...kk.head.querySelectorAll(bm), ...mk]
            }(kk).filter(Hk),
            xk = new Set(Qk);
          for (const [kk, mk] of hk) xk.has(kk) || (mk.remove(), hk.delete(kk), ck.delete(mk));
          let Jk = null;
          for (let kk = Qk.length - 1; kk >= 0; kk--) {
            const ck = Qk[kk];
            let xk = hk.get(ck);
            xk ? "STYLE" === ck.tagName && xk.textContent !== ck.textContent && (xk.textContent = ck.textContent, null === Gk || void 0 === Gk || Gk()) : (xk = Zk(ck), hk.set(ck, xk), mk.head.insertBefore(xk, Jk)), Jk = xk
          }
          dk()
        };
      jk();
      const Mk = new MutationObserver(jk);
      return Mk.observe(kk.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Mk.observe(kk.body, {
        childList: !0
      }), () => {
        Mk.disconnect()
      }
    }

    function Bm(kk, mk, Gk) {
      const Qk = [...kk.documentElement.classList].filter((kk => !Ym.has(kk) && !Km.has(kk))),
        hk = [...mk.documentElement.classList].filter((kk => Km.has(kk))),
        ck = [wm, Em.hotbar, Em.hasShop, Em.hasBag, ...Object.values(am.e)];
      "above" === Gk ? ck.push(Em.keysAbove) : "bagOnly" === Gk && ck.push(Em.bagOnly), mk.documentElement.className = [...Qk, ...ck, ...hk].join(" ")
    }
    const Nm = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      Wm = Object.values(am.g);

    function Vm(kk, mk, Gk, Qk, hk) {
      let ck = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const xk = (0, Ik.B)(Gk, Qk, "joystick"),
        Hk = (0, Hm.w)((0, Hm.E)(Gk, Qk, hk), Qk),
        Jk = Hk.classes.filter((kk => !Om.has(kk))),
        dk = mk.documentElement,
        Zk = Gk.hudLayouts[Qk].hudSafe,
        jk = (0, Hm.y)(Zk, window.innerWidth, window.innerHeight, zm(), Zk ? (0, Hm.I)(mk) : 0);
      (0, Hm.L)({
        ...Hk,
        classes: Jk
      }, {
        vars: dk,
        safe: dk,
        classes: dk
      }), dk.style.setProperty("--preview-joystick-shift-left", `${jk[3]}px`), dk.style.setProperty("--preview-joystick-shift-bottom", `${jk[2]}px`), dk.style.setProperty("--preview-joystick-scale", String(xk[2])), (0, Dm.g)(dk, mk, Gk, Qk, ck);
      for (const Mk of Nm) dk.style.setProperty(Mk, kk.documentElement.style.getPropertyValue(Mk) || "0px");
      for (const Mk of Wm) dk.style.setProperty(Mk, kk.documentElement.style.getPropertyValue(Mk))
    }

    function zm() {
      return (0, Hm.D)(jk.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Am(kk) {
      return (0, Hm.r)(zm(), (0, Hm.I)(kk))
    }

    function ym(kk, mk, Gk) {
      const Qk = kk.documentElement.style,
        hk = (0, Hm.B)(mk),
        ck = Qk.getPropertyValue(hk);
      try {
        return Gk((kk => {
          Qk.setProperty(hk, String(kk))
        }))
      } finally {
        "" === ck ? Qk.removeProperty(hk) : Qk.setProperty(hk, ck)
      }
    }

    function Fm(kk, mk) {
      const [Gk, Qk] = ym(kk, "hotbar", (mk => {
        const Gk = Gk => {
          var Qk, hk;
          return mk(Gk), null !== (Qk = null === (hk = kk.querySelector(".HotBarGameItemsContainer")) || void 0 === hk ? void 0 : hk.getBoundingClientRect().width) && void 0 !== Qk ? Qk : 0
        };
        return [Gk(1), Gk(Ik.d)]
      }));
      return Gk <= 0 ? Ik.d : Math.min(Ik.d, Math.max(1, Math.floor(Qk / Gk / mk + 1e-6) * mk))
    }
    const fm = 3,
      rm = .5,
      sm = kk => kk.right - kk.left;
    const kG = (kk, mk) => Math.abs((0, Fk.c)(kk).x - (0, Fk.c)(mk).x) + Math.abs((0, Fk.c)(kk).y - (0, Fk.c)(mk).y) + Math.abs(sm(kk) - sm(mk));

    function mG(kk, mk, Gk, Qk, hk) {
      let {
        canKeep: ck = () => !0,
        passes: xk = fm,
        before: Hk
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Jk = mk.hudLayouts[Gk].hudLocked.filter(ck);
      if (0 === Jk.length) return mk;
      const dk = [...Ok.d].filter((Qk => !Jk.includes(Qk) && (0, Ik.B)(kk, Gk, Qk).join() === (0, Ik.B)(mk, Gk, Qk).join())),
        Zk = kk => {
          const mk = (0, Fk.N)(dk.flatMap((mk => kk[mk] ? [kk[mk]] : [])));
          return {
            ...kk,
            cluster: null !== mk && void 0 !== mk ? mk : void 0
          }
        };
      let jk = null;
      const Mk = kk => {
          jk = kk;
          const mk = hk(kk);
          return mk && {
            ...mk,
            boxes: Zk(mk.boxes)
          }
        },
        nk = Hk ? {
          ...Hk,
          boxes: Zk(Hk.boxes)
        } : Mk(kk),
        ek = nk && Mk(mk);
      if (!nk || !ek) return mk;
      const Xk = nk.boxes;
      let Uk = ek.boxes;
      const gk = nk.keysAbove !== ek.keysAbove,
        lk = gk || Boolean(nk.shopAlone) !== Boolean(ek.shopAlone),
        pk = new Set(Jk.filter((kk => !(0, Ok.D)(kk) || !("bag" === kk ? gk : lk))));
      let qk = mk;
      for (let Pk = 0; Pk < xk && pk.size > 0; Pk++) {
        var Ck, Rk;
        const kk = new Map;
        for (const mk of pk) {
          const hk = Xk[mk],
            ck = Uk[mk],
            xk = hk && ck ? GG((0, Ik.B)(qk, Gk, mk), hk, ck, Qk) : null;
          xk ? kk.set(mk, xk) : pk.delete(mk)
        }
        if (0 === kk.size) break;
        let hk = qk;
        for (const [mk, Qk] of kk) hk = (0, Ik.sb)(hk, Gk, mk, Qk);
        const ck = null === (Ck = Mk(hk)) || void 0 === Ck ? void 0 : Ck.boxes;
        if (!ck) return mk;
        let xk = qk;
        for (const [mk, Qk] of kk) {
          const kk = ck[mk];
          kk && kG(Xk[mk], kk) < kG(Xk[mk], Uk[mk]) - rm ? xk = (0, Ik.sb)(xk, Gk, mk, Qk) : pk.delete(mk)
        }
        if (xk === qk) break;
        const Hk = [...kk.keys()].every((kk => pk.has(kk)));
        qk = Hk ? hk : xk;
        const Jk = Hk ? ck : null === (Rk = Mk(qk)) || void 0 === Rk ? void 0 : Rk.boxes;
        if (!Jk) return mk;
        Uk = Jk
      }
      return jk !== qk && hk(qk), qk
    }

    function GG(kk, mk, Gk, Qk) {
      let [hk, ck, xk] = kk;
      const Hk = {};
      sm(Gk) > 0 && Math.abs(sm(mk) - sm(Gk)) > rm && (Hk.scale = Math.max(Ik.h, Math.min(Ik.d, xk * sm(mk) / sm(Gk))));
      const Jk = (0, Fk.c)(mk).x - (0, Fk.c)(Gk).x,
        dk = (0, Fk.c)(mk).y - (0, Fk.c)(Gk).y;
      return (Math.abs(Jk) > rm || Math.abs(dk) > rm) && (Hk.dx = hk + Jk / Qk.width, Hk.dy = ck + dk / Qk.height), void 0 === Hk.scale && void 0 === Hk.dx ? null : Hk
    }
    const QG = 40,
      hG = 5,
      cG = 6,
      xG = QG / 2,
      HG = 8;
    let JG = 0;

    function dG() {
      return JG > 0
    }
    const ZG = kk => 0 === kk.dx && 0 === kk.dy,
      jG = .001,
      MG = kk => Math.abs(kk.dx) >= 5e-4 || Math.abs(kk.dy) >= 5e-4 ? kk : {
        dx: kk.dx,
        dy: kk.dy < 0 ? -.001 : jG
      };

    function nG(kk) {
      let {
        preview: mk,
        stageRef: Gk,
        ringRef: Qk,
        centreLineRef: ck,
        snapCentre: xk,
        ready: Hk,
        measure: Jk,
        k: dk,
        viewport: Zk,
        boxes: jk,
        pieces: Mk,
        selected: nk,
        insets: ek,
        layout: Xk,
        canMove: Uk,
        onSelect: gk,
        onMove: lk,
        newHud: pk = !1
      } = kk;
      const qk = (0, hk.useRef)(null),
        Ck = (0, hk.useCallback)((() => null !== qk.current), []),
        Rk = (kk, mk) => {
          if (!mk) return null;
          const Gk = (0, Fk.c)(kk.origin),
            Qk = (0, Fk.c)(mk),
            hk = (kk.to.dx - kk.from.dx) * Zk.width,
            ck = (kk.to.dy - kk.from.dy) * Zk.height,
            xk = mk.right - mk.left,
            Hk = mk.bottom - mk.top;
          return {
            skew: {
              x: Qk.x - Gk.x - hk,
              y: Qk.y - Gk.y - ck
            },
            box: {
              left: Gk.x - xk / 2,
              top: Gk.y - Hk / 2,
              right: Gk.x + xk / 2,
              bottom: Gk.y + Hk / 2
            }
          }
        },
        Pk = (kk, Gk) => {
          var hk;
          const xk = qk.current;
          if (!xk || xk.pointerId !== kk.pointerId) return;
          qk.current = null, null === (hk = ck.current) || void 0 === hk || hk.classList.remove("Shown", "Snapped");
          const Hk = Qk.current;
          if (Hk && null !== xk.ringStyle && Hk.setAttribute("style", xk.ringStyle), Gk && xk.moved) {
            const kk = ZG(xk.to) ? null : Jk(xk.id),
              mk = kk ? (0, Fk.L)(kk, (0, Fk.H)(Zk.width, Zk.height, ek)) : {
                x: 0,
                y: 0
              },
              Gk = {
                dx: xk.to.dx + mk.x / Zk.width,
                dy: xk.to.dy + mk.y / Zk.height
              },
              Qk = ZG(xk.to) ? Gk : MG(Gk);
            lk(xk.id, Qk.dx, Qk.dy)
          } else mk(xk.id, null), Gk && xk.tapPick && gk(xk.tapPick)
        };
      return {
        busy: Ck,
        handlers: {
          onPointerDown: kk => {
            var mk;
            if (!Hk || qk.current || !kk.target.closest(".HudPreviewHandle")) return;
            const Qk = Gk.current.getBoundingClientRect(),
              hk = {
                x: (kk.clientX - Qk.left) / dk,
                y: (kk.clientY - Qk.top) / dk
              },
              ck = (0, Fk.A)(hk, Mk, QG / dk),
              xk = null !== nk ? Ok.p.get(nk) : void 0,
              Jk = void 0 !== xk && null !== (0, Fk.A)(hk, Mk.filter((kk => {
                let {
                  id: mk
                } = kk;
                return xk.has(mk)
              })), QG / dk),
              Zk = null !== nk && (0, Ik.U)(nk) ? jk[nk] : void 0,
              ek = void 0 !== Zk && (0, Fk.g)(Zk, hk) && (ck === nk || null !== ck && (0, xm.w)(ck, Xk.hudElements[ck], pk)),
              lk = Jk || ek ? nk : null,
              Ck = null !== lk,
              Rk = null !== lk && void 0 !== lk ? lk : ck;
            if (!Rk) return;
            if (function(kk) {
                JG++;
                const mk = Gk => {
                  Gk.pointerId === kk && (JG = Math.max(0, JG - 1), window.removeEventListener("pointerup", mk, !0), window.removeEventListener("pointercancel", mk, !0))
                };
                window.addEventListener("pointerup", mk, !0), window.addEventListener("pointercancel", mk, !0)
              }(kk.pointerId), !Uk(Rk)) return void gk(Ck && ck ? ck : Rk);
            gk(Rk);
            const [Pk, Lk] = null !== (mk = Xk.hudElements[Rk]) && void 0 !== mk ? mk : [0, 0], ik = {
              dx: Pk,
              dy: Lk
            }, Tk = {
              skew: {
                x: 0,
                y: 0
              },
              box: jk[Rk]
            };
            qk.current = {
              id: Rk,
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              origin: jk[Rk],
              from: ik,
              to: ik,
              moved: !1,
              home: ZG(ik) ? {
                centre: (0, Fk.c)(jk[Rk]),
                anchor: Tk
              } : null,
              away: ZG(ik) ? null : Tk,
              anchor: Tk,
              ringStyle: null,
              tapPick: Ck ? ck : null
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const Gk = qk.current;
            if (!Gk || Gk.pointerId !== kk.pointerId) return;
            const hk = kk.clientX - Gk.startX,
              Hk = kk.clientY - Gk.startY;
            if (!Gk.moved && Math.hypot(hk, Hk) < hG) return;
            const jk = !Gk.moved;
            var Mk, nk;
            (Gk.moved = !0, jk) && (Gk.ringStyle = null !== (Mk = null === (nk = Qk.current) || void 0 === nk ? void 0 : nk.getAttribute("style")) && void 0 !== Mk ? Mk : null);
            const Xk = (0, Fk.H)(Zk.width, Zk.height, ek);
            if (!Gk.home) {
              var Uk;
              Gk.to = {
                dx: 0,
                dy: 0
              }, mk(Gk.id, Gk.to);
              const kk = Jk(Gk.id),
                Qk = null !== (Uk = Rk(Gk, kk)) && void 0 !== Uk ? Uk : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Gk.origin
                },
                hk = (0, Fk.c)(Gk.origin);
              Gk.home = {
                centre: kk ? (0, Fk.c)(kk) : {
                  x: hk.x - Gk.from.dx * Zk.width,
                  y: hk.y - Gk.from.dy * Zk.height
                },
                anchor: Qk
              }
            }
            const gk = Gk.home;
            let lk = !1;
            const Ck = kk => {
                lk = !1;
                let Qk = (0, Fk.r)(kk.box, hk / dk, Hk / dk, Xk);
                const ck = Zk.width / 2;
                if (xk && Math.abs((0, Fk.c)(Gk.origin).x + Qk.x - ck) <= HG / dk) {
                  const mk = ck - (0, Fk.c)(Gk.origin).x,
                    hk = (0, Fk.r)(kk.box, mk, Qk.y, Xk);
                  lk = Math.abs(hk.x - mk) < .01, lk && (Qk = hk)
                }
                const Jk = (0, Fk.w)(Gk.from, Qk.x - kk.skew.x, Qk.y - kk.skew.y, Zk.width, Zk.height);
                Gk.to = MG(Jk), Gk.anchor = kk, mk(Gk.id, Gk.to)
              },
              Pk = (0, Fk.r)(gk.anchor.box, hk / dk, Hk / dk, Xk),
              Lk = ck.current,
              ik = (0, Fk.c)(Gk.origin),
              Tk = ((0, Ik.Q)(Gk.id, pk) ? xG : cG) / dk;
            if (Math.abs(ik.x + Pk.x - gk.centre.x) <= Tk && Math.abs(ik.y + Pk.y - gk.centre.y) <= Tk) Gk.to = {
              dx: 0,
              dy: 0
            }, Gk.anchor = gk.anchor, lk = xk && Math.abs(gk.centre.x - Zk.width / 2) < 1, mk(Gk.id, Gk.to);
            else if (Gk.away) Ck(Gk.away);
            else {
              var vk;
              Ck(gk.anchor), Gk.away = null !== (vk = Rk(Gk, Jk(Gk.id))) && void 0 !== vk ? vk : gk.anchor, Ck(Gk.away)
            }
            null === Lk || void 0 === Lk || Lk.classList.add("Shown"), null === Lk || void 0 === Lk || Lk.classList.toggle("Snapped", lk), (kk => {
              const mk = Qk.current;
              if (mk) {
                const {
                  skew: Gk,
                  box: Qk
                } = kk.anchor;
                mk.style.left = Qk.left * dk + "px", mk.style.top = Qk.top * dk + "px", mk.style.width = (Qk.right - Qk.left) * dk + "px", mk.style.height = (Qk.bottom - Qk.top) * dk + "px", mk.style.translate = `${((kk.to.dx-kk.from.dx)*Zk.width+Gk.x)*dk}px ${((kk.to.dy-kk.from.dy)*Zk.height+Gk.y)*dk}px`
              }
            })(Gk)
          },
          onPointerUp: kk => {
            Pk(kk, !0)
          },
          onPointerCancel: kk => {
            Pk(kk, !1)
          }
        }
      }
    }
    var eG = Gk(10438),
      XG = Gk(13041),
      UG = Gk(13060),
      gG = Gk(13062),
      lG = Gk(13068);
    const pG = "<!DOCTYPE html><html><head></head><body></body></html>";

    function qG(kk) {
      return kk.map((kk => {
        let {
          id: mk,
          box: Gk
        } = kk;
        return `${mk}:${Gk.left},${Gk.top},${Gk.right},${Gk.bottom}`
      })).join(";")
    }

    function CG(kk) {
      const mk = [],
        Gk = mk => (0, Ik.Q)(mk) && !kk.documentElement.classList.contains((0, Hm.x)(mk));
      for (const Hk of kk.querySelectorAll(`[${Ok.h}]`)) {
        if (Hk.matches(".TouchInventoryKey.Hidden")) continue;
        const kk = Gk(Hk.getAttribute(Ok.h)) ? Hk.querySelector(".ScaleOnHover") : null,
          Qk = (null !== kk && void 0 !== kk ? kk : Hk).getBoundingClientRect();
        (Qk.width > 0 || Qk.height > 0) && mk.push({
          id: Hk.getAttribute(Ok.h),
          box: (0, Fk.h)(Qk)
        })
      }
      const Qk = kk => (0, Fk.N)(mk.filter((mk => {
          let {
            id: Gk
          } = mk;
          return kk(Gk)
        })).map((kk => {
          let {
            box: mk
          } = kk;
          return mk
        }))),
        hk = {};
      for (const Hk of new Set(mk.map((kk => kk.id)))) hk[Hk] = Qk((kk => kk === Hk));
      for (const [Hk, Jk] of Ok.p) {
        const kk = Qk((kk => Jk.has(kk)));
        kk && (hk[Hk] = kk)
      }
      const ck = kk.querySelector(".TouchInventoryKeys"),
        xk = ck ? (0, Fk.h)(ck.getBoundingClientRect()) : null;
      return {
        boxes: hk,
        pieces: mk,
        pairHome: xk
      }
    }

    function oG(kk, mk, Gk) {
      const Qk = mk.right - mk.left,
        hk = mk.bottom - mk.top;
      return ym(kk, "cluster", (mk => {
        const ck = Gk => {
            mk(Gk);
            const Qk = [...kk.querySelectorAll(`[${Ok.h}]:not(.HudPreviewGhost)`)].filter((kk => Ok.d.has(kk.getAttribute(Ok.h)))).map((kk => (0, Fk.h)(kk.getBoundingClientRect()))),
              hk = (0, Fk.N)(Qk);
            return hk ? {
              w: hk.right - hk.left,
              h: hk.bottom - hk.top
            } : null
          },
          xk = kk => !kk || kk.w <= Qk && kk.h <= hk,
          Hk = ck(1),
          Jk = ck(Ik.d);
        if (!Hk || xk(Jk)) return Ik.d;
        const dk = (kk, mk, Gk) => mk > kk ? 1 + (Gk - kk) * (Ik.d - 1) / (mk - kk) : Ik.d;
        let Zk = Math.floor(Math.min(Ik.d, dk(Hk.w, Jk.w, Qk), dk(Hk.h, Jk.h, hk)) / Gk + 1e-6) * Gk;
        for (; Zk > 1 && !xk(ck(Zk));) Zk = Math.round(100 * (Zk - Gk)) / 100;
        return Math.max(1, Zk)
      }))
    }

    function RG(kk) {
      Bm(document, kk, "ends");
      const mk = (0, lG.d)(kk);
      return Bm(document, kk, mk), (0, UG.e)(kk, {
        inGame: !1
      }), mk
    }

    function PG(kk) {
      return "above" === RG(kk)
    }

    function LG(kk) {
      const mk = kk.querySelector(".TouchInventoryKey.ShopKey");
      return null !== mk && "1" === getComputedStyle(mk).getPropertyValue("--touch-shop-above").trim()
    }

    function iG(kk, mk) {
      let {
        layout: Gk,
        orientation: Qk,
        viewport: ck,
        replicaKey: xk,
        joystickFixed: Hk,
        newHud: Jk = !1,
        busy: dk
      } = mk;
      const [Zk, jk] = (0, hk.useState)(null), [Mk, nk] = (0, hk.useState)({
        boxes: {},
        pieces: []
      }), [ek, Xk] = (0, hk.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Uk, gk] = (0, hk.useState)("ends"), [lk, pk] = (0, hk.useState)(!1), [qk, Ck] = (0, hk.useState)(!1), Rk = (0, hk.useCallback)((kk => {
        pk(kk), kk && Ck(!0)
      }), []), Pk = Gk.hudLayouts[Qk].hudSafe;
      (0, hk.useLayoutEffect)((() => function(kk, mk) {
        const Gk = kk.contentDocument;
        try {
          Gk.open(), Gk.write(pG), Gk.close()
        } catch {
          const Gk = () => {
            const Qk = kk.contentDocument;
            "about:srcdoc" === (null === Qk || void 0 === Qk ? void 0 : Qk.URL) && "complete" === Qk.readyState && (kk.removeEventListener("load", Gk), mk(Qk))
          };
          return kk.addEventListener("load", Gk), kk.srcdoc = pG, () => {
            kk.removeEventListener("load", Gk)
          }
        }
        return mk(Gk), () => {}
      }(kk.current, jk)), [kk]);
      const Lk = (0, hk.useCallback)((() => {
          Zk && ((0, xm.A)(Zk), function(kk) {
            const mk = kk.querySelector(`.${Pm.s}`),
              Gk = mk ? `${mk.offsetHeight}px` : "",
              Qk = kk.documentElement.style;
            Qk.getPropertyValue(Pm.j) !== Gk && Qk.setProperty(Pm.j, Gk)
          }(Zk), nk(CG(Zk)), Xk(function(kk, mk) {
            const Gk = Am(kk),
              [Qk, hk, ck, xk] = mk ? (0, Hm.s)(mk, window.innerWidth, window.innerHeight, Gk) : Gk;
            return {
              top: Qk,
              right: hk,
              bottom: ck,
              left: xk
            }
          }(Zk, Pk)))
        }), [Zk, Pk]),
        ik = (0, hk.useCallback)((() => {
          Zk && gk(RG(Zk))
        }), [Zk]),
        Ik = (0, hk.useRef)((() => {}));
      return Ik.current = () => {
        ik(), dk() || Lk()
      }, (0, hk.useLayoutEffect)((() => {
        if (Zk) return tm(document, Zk, (() => {
          Ik.current()
        }), Rk)
      }), [Zk, Rk]), (0, hk.useLayoutEffect)(ik, [ik, ck]), (0, hk.useLayoutEffect)((() => {
        Zk && (Bm(document, Zk, Uk), Vm(document, Zk, Gk, Qk, Hk, Jk), ik(), Lk())
      }), [Zk, Gk, Qk, Uk, xk, Hk, Jk, ck, Lk, ik]), (0, hk.useEffect)((() => {
        var kk;
        if (!Zk) return;
        const mk = new ResizeObserver((() => {
          dk() || Lk()
        }));
        for (const Gk of Zk.querySelectorAll(`[${Ok.h}]`)) mk.observe(Gk);
        return null === (kk = Zk.fonts) || void 0 === kk || kk.ready.then(Lk), () => {
          mk.disconnect()
        }
      }), [Zk, Lk, dk, xk]), {
        doc: Zk,
        boxes: Mk.boxes,
        pieces: Mk.pieces,
        insets: ek,
        keysAbove: "above" === Uk,
        ready: lk,
        settled: qk
      }
    }
    const IG = 250;

    function TG(kk) {
      var mk;
      const {
        layout: Gk,
        orientation: ck,
        selected: xk,
        onSelect: Hk,
        onMove: dk,
        canMove: Zk,
        actionButtons: jk,
        joystickFixed: Mk,
        presence: nk,
        keyNames: ek,
        maxHeight: Uk,
        apiRef: gk,
        newHud: lk
      } = kk, {
        t: pk
      } = (0, Qk.F)(), qk = function() {
        const [kk, mk] = (0, Ak.d)();
        return (0, hk.useMemo)((() => ({
          width: kk,
          height: mk
        })), [kk, mk])
      }(), Rk = (null !== (mk = (0, Xk.g)("maxAuraLevel")) && void 0 !== mk ? mk : 0) > 0, Pk = Gk.hudLayouts[ck], Lk = (0, hk.useRef)(null), ik = (0, hk.useRef)(null), Tk = (0, hk.useRef)(null), vk = (0, hk.useRef)(null), Sk = (0, hk.useRef)(null), uk = (0, hk.useRef)(null), ak = (0, yk.b)(Lk).width, Ek = ak > 0 ? (0, Fk.D)(ak, qk.width, qk.height, Uk) : 0, Yk = (0, hk.useRef)((() => !1)), Kk = (0, hk.useCallback)((() => Yk.current()), []), bk = `${jk}:${Mk}:${Rk}:${lk}`, {
        doc: tk,
        boxes: Bk,
        pieces: Nk,
        insets: Wk,
        keysAbove: Vk,
        ready: zk,
        settled: Jm
      } = iG(Tk, {
        layout: Gk,
        orientation: ck,
        viewport: qk,
        replicaKey: bk,
        joystickFixed: Mk,
        newHud: lk,
        busy: Kk
      }), dm = (0, hk.useCallback)((function(kk) {
        tk && function(kk, mk, Gk, Qk, hk) {
          Vm(document, kk, mk, Gk, Qk, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === hk ? PG(kk) : ("bag" !== hk && "inventory" !== hk && "hotbar" !== hk || (0, XG.b)(kk), (0, gG.n)(kk))
        }(tk, kk, ck, Mk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, lk)
      }), [tk, ck, Mk, lk]), Zm = (0, hk.useCallback)((kk => {
        if (!tk || !Jm) return null;
        dm(kk);
        const mk = PG(tk),
          Gk = function(kk, mk) {
            let {
              boxes: Gk,
              pieces: Qk,
              pairHome: hk
            } = kk;
            const ck = Qk.find((kk => Ok.n.has(kk.id)));
            if (!ck || !hk) return Gk;
            const xk = (0, Fk.c)(hk),
              Hk = mk(ck.id),
              Jk = sm(ck.box) / Hk / 2,
              dk = (ck.box.bottom - ck.box.top) / Hk / 2;
            return {
              ...Gk,
              inventory: {
                left: xk.x - Jk,
                top: xk.y - dk,
                right: xk.x + Jk,
                bottom: xk.y + dk
              }
            }
          }(CG(tk), (mk => (0, Ik.B)(kk, ck, mk)[2]));
        return {
          boxes: Gk,
          keysAbove: mk,
          shopAlone: LG(tk)
        }
      }), [tk, Jm, dm, ck]), jm = (0, hk.useRef)(null), Mm = (0, hk.useRef)(null), nm = (0, hk.useRef)(Gk);
      nm.current = Gk;
      const em = (0, hk.useCallback)((() => {
        null !== jm.current && (cancelAnimationFrame(jm.current), jm.current = null)
      }), []);
      (0, hk.useEffect)((() => em), [Gk, em]);
      const Xm = (0, hk.useRef)(-1 / 0),
        {
          lockable: Um
        } = kk,
        gm = (0, hk.useCallback)((function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (dm(kk, mk), Xm.current = performance.now(), !Jm || 0 === Gk.hudLayouts[ck].hudLocked.length) return;
          const Qk = Gk;
          em(), jm.current = requestAnimationFrame((() => {
            var Gk;
            if (jm.current = null, nm.current !== Qk) return;
            const hk = (null === (Gk = Mm.current) || void 0 === Gk ? void 0 : Gk.from) === Qk ? Mm.current.measured : Zm(Qk);
            hk && (Mm.current = {
              from: Qk,
              measured: hk
            }), dm(hk ? mG(Qk, kk, ck, qk, Zm, {
              canKeep: Um,
              passes: 1,
              before: hk
            }) : kk, mk)
          }))
        }), [dm, Jm, Gk, ck, qk, Zm, Um, em]),
        lm = nG({
          preview: (kk, mk) => {
            mk ? gm((0, Ik.sb)(Gk, ck, kk, mk), kk) : (em(), dm(Gk, kk))
          },
          stageRef: ik,
          ringRef: vk,
          centreLineRef: Sk,
          snapCentre: Gk.hudSnapCentre,
          ready: Jm,
          measure: kk => {
            const mk = tk && zk ? CG(tk).boxes[kk] : void 0;
            return mk && (0, Fk.l)(mk, qk.width, qk.height) ? mk : null
          },
          k: Ek,
          viewport: qk,
          boxes: Bk,
          pieces: Nk,
          selected: xk,
          insets: Wk,
          layout: Pk,
          canMove: Zk,
          onSelect: Hk,
          onMove: (kk, mk, Gk) => {
            em(), dk(kk, mk, Gk)
          },
          newHud: lk
        });
      (0, hk.useLayoutEffect)((() => {
        Yk.current = lm.busy
      }), [lm.busy]);
      const pm = (0, hk.useRef)([]),
        qm = (0, hk.useRef)(Pk.hudElements);
      (0, hk.useEffect)((() => {
        for (const hk of Object.keys(Pk.hudElements)) {
          var kk, mk, Gk, Qk;
          (null !== (kk = null === (mk = Pk.hudElements[hk]) || void 0 === mk ? void 0 : mk[2]) && void 0 !== kk ? kk : 1) > (null !== (Gk = null === (Qk = qm.current[hk]) || void 0 === Qk ? void 0 : Qk[2]) && void 0 !== Gk ? Gk : 1) && Zk(hk) && !(0, xm.w)(hk, Pk.hudElements[hk], lk) && pm.current.push(...(0, Ok.I)(hk, Vk, Zk))
        }
        qm.current = Pk.hudElements
      }), [Pk.hudElements, Zk, Vk, lk]), (0, hk.useEffect)((() => {
        if (!zk) return;
        const kk = (0, Fk.H)(qk.width, qk.height, Wk);
        for (const Gk of (0, Ok.F)(pm.current.splice(0), Bk, kk, Zk)) {
          const Qk = Bk[Gk];
          if (!Qk || lm.busy() || !(0, Fk.l)(Qk, qk.width, qk.height)) continue;
          const hk = (0, Fk.L)(Qk, kk);
          if (0 !== hk.x || 0 !== hk.y) {
            var mk;
            const [kk, Qk] = null !== (mk = Pk.hudElements[Gk]) && void 0 !== mk ? mk : [0, 0];
            dk(Gk, kk + hk.x / qk.width, Qk + hk.y / qk.height, !0)
          }
        }
      }), [Bk, zk]), (0, hk.useImperativeHandle)(gk, (() => ({
        setScale: (kk, mk) => {
          gm((0, Ik.sb)(Gk, ck, kk, {
            scale: mk
          }))
        },
        setKeyStyle: kk => {
          dm({
            ...Gk,
            ...kk
          })
        },
        keepLocks: (kk, mk) => (em(), mG(kk, mk, ck, qk, Zm, {
          canKeep: Um
        })),
        setSafe: kk => {
          const mk = (0, Hm.s)(kk, qk.width, qk.height, Am(null !== tk && void 0 !== tk ? tk : document));
          gm((0, Ik.yb)(Gk, ck, kk)), uk.current && (uk.current.style.inset = mk.map((kk => kk * Ek + "px")).join(" "))
        }
      })), [dm, gm, Zm, em, Um, tk, Gk, ck, qk, Ek]);
      const Cm = (0, Ik.r)(Pk.hudElements),
        om = xk ? Bk[xk] : void 0,
        Rm = xk ? (0, Ok.A)(xk, jk, pk, ek) : "",
        Pm = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Lm = xk && om ? function(kk, mk, Gk, Qk, hk, ck, xk) {
          var Hk;
          let Jk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const dk = (mk.left + mk.right) / 2,
            Zk = (mk.top + mk.bottom) / 2,
            jk = ([...Gk].reduce(((kk, mk) => kk + (Gm.test(mk) ? km : sk)), 0) * xk + mm) / hk,
            Mk = rk * xk / hk,
            nk = Qm / hk,
            ek = {
              Above: {
                left: dk - jk / 2,
                top: mk.top - nk - Mk,
                right: dk + jk / 2,
                bottom: mk.top - nk
              },
              Below: {
                left: dk - jk / 2,
                top: mk.bottom + nk,
                right: dk + jk / 2,
                bottom: mk.bottom + nk + Mk
              },
              Left: {
                left: mk.left - nk - jk,
                top: Zk - Mk / 2,
                right: mk.left - nk,
                bottom: Zk + Mk / 2
              },
              Right: {
                left: mk.right + nk,
                top: Zk - Mk / 2,
                right: mk.right + nk + jk,
                bottom: Zk + Mk / 2
              }
            },
            Xk = (0, Ok.s)(kk, Jk),
            Uk = Qk.filter((Gk => {
              let {
                id: Qk,
                box: hk
              } = Gk;
              return Qk !== kk && !(Xk.includes(Qk) && cm(hk, mk))
            }));
          return null !== (Hk = hm.find((kk => {
            const mk = ek[kk];
            return mk.left >= 0 && mk.top >= 0 && mk.right <= ck.width && mk.bottom <= ck.height && !Uk.some((kk => {
              let {
                box: Gk
              } = kk;
              return (0, Fk.n)(mk, Gk, 0)
            }))
          }))) && void 0 !== Hk ? Hk : null
        }(xk, om, Rm, Nk, Ek, qk, Pm, lk) : null,
        im = xk ? (0, fk.f)(xk, Nk, Pk, lk) : [],
        Im = new Set((0, xm.s)(Pk.hudElements, lk)),
        Tm = im.join(),
        Dm = (0, hk.useRef)(kk.onReady);
      Dm.current = kk.onReady, (0, hk.useEffect)((() => {
        var kk;
        null === (kk = Dm.current) || void 0 === kk || kk.call(Dm, Jm)
      }), [Jm]);
      const am = (0, hk.useRef)(kk.onMeasured);
      (0, hk.useLayoutEffect)((() => {
        am.current = kk.onMeasured
      }));
      const wm = (0, hk.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Em = [qG(Nk), qk.width, qk.height, Wk.top, Wk.right, Wk.bottom, Wk.left, zk, bk].join("|");
      (0, hk.useEffect)((() => {
        const kk = Tm ? Tm.split(",") : [],
          mk = () => {
            var mk;
            null === (mk = am.current) || void 0 === mk || mk.call(am, Bk, kk, wm.current.caps)
          };
        let Gk;
        const Qk = () => {
          const kk = nm.current;
          if (!tk || kk === wm.current.layout && Em === wm.current.input) return !1;
          const hk = Xm.current + IG - performance.now();
          return kk === wm.current.layout && (hk > 0 || Kk()) ? (Gk = setTimeout((() => {
            Qk() && mk()
          }), Math.max(hk, IG / 4)), !1) : (wm.current = {
            layout: kk,
            input: Em,
            caps: {
              hotbar: Fm(tk, Ik.l),
              cluster: oG(tk, (0, Fk.H)(qk.width, qk.height, Wk), Ik.l)
            }
          }, !0)
        };
        return Qk(), mk(), () => {
          clearTimeout(Gk)
        }
      }), [Bk, Tm, tk, qk, Wk, Em, Kk]);
      const Ym = kk => ({
        left: kk.left * Ek,
        top: kk.top * Ek,
        width: (kk.right - kk.left) * Ek,
        height: (kk.bottom - kk.top) * Ek
      });
      return (0, Ck.jsx)("div", {
        ref: Lk,
        className: "HudPreviewBox",
        style: {
          height: qk.height * Ek
        },
        children: (0, Ck.jsxs)("div", {
          ref: ik,
          className: "HudPreviewStage",
          style: {
            width: qk.width * Ek,
            height: qk.height * Ek
          },
          children: [(0, Ck.jsx)("iframe", {
            ref: Tk,
            className: "HudPreviewFrame",
            title: pk("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: qk.width,
              height: qk.height,
              transform: `scale(${Ek})`
            }
          }), tk && (0, Dk.createPortal)((0, Ck.jsx)(Sm, {
            presence: nk,
            portraitPhone: (0, um.s)(qk.width, qk.height),
            hidden: Cm,
            actionButtons: jk,
            joystickFixed: Mk,
            keysAbove: Vk,
            auraBar: Rk,
            moved: Im,
            newHud: lk
          }), tk.body), (0, Ck.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...lm.handlers,
            ...eG.c,
            children: [(0, Ck.jsx)("div", {
              ref: uk,
              className: "HudPreviewSafeZone",
              style: {
                top: Wk.top * Ek,
                right: Wk.right * Ek,
                bottom: Wk.bottom * Ek,
                left: Wk.left * Ek
              }
            }), Nk.map(((kk, mk) => {
              let {
                id: Gk,
                box: Qk
              } = kk;
              return (0, Ck.jsx)("div", {
                className: "HudPreviewHandle",
                style: Ym((0, Fk.s)(Qk, QG / Ek))
              }, `${Gk}:${mk}`)
            })), Pk.hudLocked.filter((kk => !(0, xm.o)(kk, lk))).map((kk => {
              const mk = Bk[kk];
              return mk && (0, Ck.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: mk.right * Ek,
                  top: mk.top * Ek
                },
                children: (0, Ck.jsx)(wk.c, {
                  name: "lock"
                })
              }, kk)
            })), (0, Ck.jsx)("div", {
              ref: Sk,
              className: "HudPreviewCentreLine",
              style: {
                left: qk.width / 2 * Ek
              }
            }), xk && om && (0, Ck.jsx)("div", {
              ref: vk,
              className: Jk()("HudPreviewRing", {
                Fixed: !Zk(xk),
                Overlap: im.length > 0
              }),
              style: Ym(om),
              children: Lm && (0, Ck.jsx)("span", {
                className: Jk()("HudPreviewRingLabel", Lm),
                children: Rm
              })
            })]
          })]
        })
      })
    }
    var vG = Gk(5766);
    const SG = "hudFullScreen";

    function uG(kk) {
      let {
        onClose: mk,
        onUndo: Gk,
        undoSteps: ck,
        closePopup: xk,
        children: Hk,
        ...dk
      } = kk;
      const {
        t: jk
      } = (0, Qk.F)(), Mk = (0, hk.useRef)(null);
      (0, zk.w)("popup", Mk, mk),
      function(kk) {
        const mk = (0, hk.useRef)(kk);
        mk.current = kk, (0, hk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [SG]: !0
          }, "");
          let kk = !1;
          const Gk = () => {
            kk = !0, mk.current()
          };
          return window.addEventListener("popstate", Gk), () => {
            var mk;
            window.removeEventListener("popstate", Gk), !kk && null !== (mk = window.history.state) && void 0 !== mk && mk[SG] && window.history.back()
          }
        }), [])
      }(mk), (0, hk.useEffect)((() => {
        function kk(kk) {
          if ("Escape" === kk.key) {
            if (kk.stopPropagation(), kk.repeat) return;
            (null !== xk && void 0 !== xk ? xk : mk)()
          }
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [mk, xk]);
      const [nk, ek] = (0, hk.useState)(!1), {
        onReady: Xk
      } = dk, Uk = (0, hk.useCallback)((kk => {
        ek(kk), null === Xk || void 0 === Xk || Xk(kk)
      }), [Xk]), gk = (0, hk.useRef)(null), lk = (0, hk.useRef)(null);
      (0, vG.e)(gk, !nk), (0, vG.e)(lk, !nk);
      const pk = (0, hk.useRef)(null),
        qk = (0, yk.b)(pk).height;
      return (0, Dk.createPortal)((0, Ck.jsxs)("div", {
        ref: Mk,
        className: Jk()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === dk.orientation
        }),
        children: [(0, Ck.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Ck.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Ck.jsx)("div", {
              ref: gk,
              children: (0, Ck.jsx)(Zk.ab, {
                className: "HudEditorUndo",
                disabled: 0 === ck,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Gk,
                children: jk("hudLayout:undo")
              })
            }), (0, Ck.jsx)(Zk.d, {
              className: "HudEditorDone",
              onClick: mk,
              padDefaultFocus: !0,
              children: jk("hudLayout:done")
            })]
          }), (0, Ck.jsx)("div", {
            ref: lk,
            className: "HudEditorScroll",
            children: Hk
          })]
        }), (0, Ck.jsx)("div", {
          ref: pk,
          className: "HudEditorStage",
          children: qk > 0 && (0, Ck.jsx)(TG, {
            ...dk,
            maxHeight: qk,
            onReady: Uk
          })
        })]
      }), document.body)
    }
    var DG = Gk(13076);
    const aG = [{
        colour: Gk(4329).b,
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
      wG = 250;

    function EG(kk) {
      let {
        colour: mk,
        previewApi: Gk,
        flushRef: ck
      } = kk;
      const {
        t: xk
      } = (0, Qk.F)(), [Hk, Jk] = (0, hk.useState)(null), dk = (0, hk.useRef)(null), Zk = (0, hk.useRef)(), jk = (0, hk.useRef)(!1), Mk = (0, hk.useCallback)((() => {
        clearTimeout(Zk.current), null !== dk.current && ((0, Ik.bb)(dk.current), dk.current = null)
      }), []);
      (0, hk.useEffect)((() => Mk), [Mk]);
      const nk = (0, hk.useCallback)((() => {
        Mk(), Jk(null)
      }), [Mk]);
      return (0, hk.useImperativeHandle)(ck, (() => nk), [nk]), (0, Ck.jsx)(DG.c, {
        label: xk("hudLayout:keyColour"),
        value: null !== Hk && void 0 !== Hk ? Hk : mk,
        swatches: aG.map((kk => ({
          colour: kk.colour,
          label: xk(`hudLayout:keyColour_${kk.name}`)
        }))),
        customLabel: xk("hudLayout:keyColourCustom"),
        onChange: kk => {
          var mk;
          dk.current = kk, Jk(kk), null === (mk = Gk.current) || void 0 === mk || mk.setKeyStyle({
            hudKeyColour: kk
          }), clearTimeout(Zk.current), Zk.current = setTimeout(nk, wG), jk.current || (jk.current = !0, (0, Lk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const YG = ".HudEditorScroll",
      OG = 150,
      KG = 1500;
    const bG = kk => `${Math.round(100*kk)}%`;

    function tG(kk) {
      let {
        info: mk,
        tuple: Gk,
        props: hk
      } = kk;
      const {
        t: ck
      } = (0, Qk.F)();
      return (0, Ck.jsx)(ek.g, {
        name: ck("hudLayout:size"),
        min: Ik.h,
        max: Ik.d,
        step: Ik.l,
        initValue: Gk[2],
        disabled: hk.locked.has(mk.id),
        selectableMax: hk.scaleCaps[mk.id],
        cappedNote: ck("hudLayout:sizeCapped"),
        format: bG,
        onChange: kk => {
          hk.onScalePreview(mk.id, kk)
        },
        onChangeComplete: kk => {
          hk.onScale(mk.id, kk)
        }
      })
    }

    function BG(kk) {
      const {
        t: mk
      } = (0, Qk.F)(), {
        present: Gk,
        elements: ck,
        selected: xk,
        onSelect: Hk,
        onHidden: dk,
        onReset: Zk,
        note: jk,
        actionButtons: Mk,
        keyNames: nk,
        locked: ek,
        lockable: Xk,
        onLocked: Uk
      } = kk, {
        rowIconsOpen: gk,
        onRowIconsOpen: lk,
        newHud: pk = !1
      } = kk, qk = (0, hk.useRef)(null), Rk = null !== xk && (gk || !(0, Ik.Q)(xk, pk));
      return (0, hk.useEffect)((() => {
        var kk;
        const mk = xk ? null === (kk = qk.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-hud-row="${xk}"]`) : null;
        if (!mk) return;
        const Gk = mk.closest(YG),
          Qk = performance.now();
        let hk = null;
        const ck = () => {
            clearInterval(Jk), null === Gk || void 0 === Gk || Gk.removeEventListener("scroll", Hk)
          },
          Hk = () => {
            dG() || ck()
          },
          Jk = setInterval((() => {
            const kk = performance.now();
            kk - Qk > KG ? ck() : dG() ? hk = null : null === hk ? hk = kk : kk - hk >= OG && (ck(), function(kk) {
              const mk = kk.closest(YG);
              if (!mk) return;
              const {
                top: Gk,
                bottom: Qk
              } = mk.getBoundingClientRect(), hk = Gk + 8, ck = Qk - 8, xk = kk.getBoundingClientRect();
              xk.top < hk ? mk.scrollBy({
                top: xk.top - hk,
                behavior: "smooth"
              }) : xk.bottom > ck && mk.scrollBy({
                top: Math.min(xk.bottom - ck, xk.top - hk),
                behavior: "smooth"
              })
            }(mk))
          }), 50);
        return null === Gk || void 0 === Gk || Gk.addEventListener("scroll", Hk, {
          passive: !0
        }), ck
      }), [xk, Rk]), (0, Ck.jsx)("div", {
        ref: qk,
        className: "SettingBoxGroup HudElementList",
        children: (0, Ok.v)(pk).filter((kk => Gk.has(kk.id) && (gk || !(0, Ik.Q)(kk.id, pk)))).map((Gk => {
          const Qk = (0, Ik.C)(ck, Gk.id),
            hk = (0, Ik.v)(ck, Gk.id),
            qk = Gk.id === xk,
            Rk = jk(Gk.id, qk);
          return (0, Ck.jsxs)("div", {
            "data-hud-row": Gk.id,
            className: Jk()("SettingBox HudElementRow", {
              Open: qk,
              Hidden: hk,
              Child: void 0 !== Gk.parent,
              Grandchild: (0, Ok.s)(Gk.id, pk).length > 1
            }),
            children: [(0, Ck.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Ck.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": qk,
                onClick: () => {
                  Hk(Gk.id)
                },
                children: (0, Ck.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Ok.A)(Gk.id, Mk, mk, nk), 1 !== Qk[2] && !qk && (0, Ck.jsxs)(Ck.Fragment, {
                    children: [" ", (0, Ck.jsx)("span", {
                      className: "HudElementRowSize",
                      children: bG(Qk[2])
                    })]
                  }), " ", (0, Ck.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Ck.jsx)(Bk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Gk.id,
                actionButtons: Mk,
                keyNames: nk,
                locked: ek.has(Gk.id),
                lockable: Xk(Gk.id),
                onLocked: Uk
              }), (0, Ik.U)(Gk.id) && (0, Ck.jsx)(Nk, {
                className: "HudElementRowIcon",
                open: gk,
                name: (0, Ok.A)(Gk.id, Mk, mk, nk),
                onToggle: lk
              }), !(0, Ik.U)(Gk.id) && (0, Ck.jsx)(bk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Gk.id,
                elements: ck,
                actionButtons: Mk,
                keyNames: nk,
                onHidden: dk
              }), (0, Ck.jsx)(tk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: ek.has(Gk.id),
                sizeOnly: (0, xm.o)(Gk.id, pk),
                id: Gk.id,
                elements: ck,
                actionButtons: Mk,
                keyNames: nk,
                onReset: Zk
              })]
            }), qk && (0, Ck.jsx)(tG, {
              info: Gk,
              tuple: Qk,
              props: kk
            }), Rk && (0, Ck.jsx)("div", {
              className: "HudElementNote",
              children: Rk
            })]
          }, Gk.id)
        }))
      })
    }
    var NG = Gk(6853);
    const WG = 2,
      VG = kk => {
        const mk = Hm.l * ("sides" === kk ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(mk / WG) * WG)
      };

    function zG(kk, mk, Gk) {
      const [Qk, hk, ck, xk] = kk;
      return "sides" === mk ? [Qk, Gk, ck, Gk] : [Gk, hk, Gk, xk]
    }
    const AG = [null, null, null, null],
      yG = kk => `${kk}px`;

    function FG(kk) {
      let {
        safe: mk,
        onPreview: Gk,
        onCommit: ck
      } = kk;
      const {
        t: xk
      } = (0, Qk.F)(), Hk = (0, Hm.s)(null !== mk && void 0 !== mk ? mk : AG, window.innerWidth, window.innerHeight, Am(document).map(Math.round)), Jk = (0, hk.useRef)(null !== mk && void 0 !== mk ? mk : AG);
      Jk.current = null !== mk && void 0 !== mk ? mk : AG;
      const dk = kk => {
        const mk = Math.min(VG(kk), "sides" === kk ? Math.max(Hk[1], Hk[3]) : Math.max(Hk[0], Hk[2]));
        return (0, Ck.jsx)(ek.g, {
          name: xk("sides" === kk ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: VG(kk),
          step: WG,
          initValue: mk,
          format: yG,
          onChange: mk => {
            Gk(zG(Jk.current, kk, mk))
          },
          onChangeComplete: Qk => {
            if (Qk === mk) return void Gk(Jk.current);
            const hk = zG(Jk.current, kk, Qk);
            Jk.current = hk, ck(hk), (0, Lk.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: kk
            })
          }
        })
      };
      return (0, Ck.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Ck.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Ck.jsx)("div", {
            children: xk("hudLayout:safeZone")
          }), (0, Ck.jsx)(Zk.ab, {
            active: null === mk,
            pressed: null === mk,
            onClick: () => {
              ck(null)
            },
            children: xk("hudLayout:safeZoneAuto")
          })]
        }), dk("sides"), dk("ends")]
      })
    }
    const fG = 50;
    const rG = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function sG(kk) {
      let {
        onClose: mk
      } = kk;
      const {
        t: Gk
      } = (0, Qk.F)(), ck = (0, Ik.rb)(), {
        clientEscMenuOptions: xk
      } = (0, jk.o)(["clientEscMenuOptions"]), Hk = (0, Tk.j)(), Jk = xk.experimentalNewHud, dk = ck.hudLayouts[Hk], [Mk, nk] = (0, hk.useState)(null), {
        rowIconsOpen: Xk,
        onRowIconsOpen: Uk,
        select: gk
      } = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [Qk, ck] = (0, hk.useState)((() => (0, Ik.Y)(Gk).some((mk => void 0 !== kk.hudElements[mk] || kk.hudLocked.includes(mk))))), xk = (0, hk.useCallback)((kk => {
          mk(kk), (0, Ik.Q)(kk, Gk) && ck(!0)
        }), [mk, Gk]);
        return {
          rowIconsOpen: Qk,
          onRowIconsOpen: ck,
          select: xk
        }
      }(dk, nk, Jk), [lk, pk] = (0, hk.useState)([]), [qk, Rk] = (0, hk.useState)(null), [Pk, ik] = function() {
        const [kk, mk] = (0, hk.useState)({}), Gk = (0, hk.useCallback)((kk => {
          mk((mk => [...new Set([...Object.keys(mk), ...Object.keys(kk)])].every((Gk => mk[Gk] === kk[Gk])) ? mk : kk))
        }), []);
        return [kk, Gk]
      }(), vk = (0, hk.useCallback)(((kk, mk, Gk) => {
        pk(mk), ik(Gk);
        const Qk = Object.keys(kk);
        Rk((kk => (null === kk || void 0 === kk ? void 0 : kk.size) === Qk.length && Qk.every((mk => kk.has(mk))) ? kk : new Set(Qk)))
      }), [ik]), {
        gameState: Sk
      } = (0, jk.o)(["gameState"]), [uk] = (0, hk.useState)((() => "inGame" === Sk ? (0, jm.w)(document) : jm.e)), Dk = (0, hk.useRef)(null), ak = (0, NG.p)(xk.joystickMode), Ek = xk.touchActionButtons, Yk = (0, hk.useMemo)((() => (0, jm.u)(uk, Ek)), [uk, Ek]), Kk = (0, hk.useMemo)((() => new Set((0, jm.t)(uk, Ek).map((kk => jm.i[kk])))), [uk, Ek]);
      (0, hk.useEffect)((() => {
        (0, Lk.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const bk = function(kk, mk) {
          const Gk = (0, hk.useRef)([]),
            Qk = (0, hk.useRef)(kk),
            [ck, xk] = (0, hk.useState)(0),
            Hk = (0, hk.useCallback)((kk => {
              kk !== Qk.current && (Gk.current.push(Qk.current), Gk.current.length > fG && Gk.current.shift(), Qk.current = kk, xk(Gk.current.length))
            }), []);
          (0, hk.useEffect)((() => {
            Hk((0, Ik.o)())
          }), [kk, Hk]), (0, hk.useEffect)((() => {
            Gk.current = [], xk(0)
          }), [mk]);
          const Jk = (0, hk.useCallback)((kk => {
            Hk((0, Ik.o)()), kk() && (Qk.current = (0, Ik.o)())
          }), [Hk]);
          return {
            steps: ck,
            onUndo: (0, hk.useCallback)((() => {
              Hk((0, Ik.o)());
              const kk = Gk.current.pop();
              xk(Gk.current.length), kk && Jk((() => (0, Ik.lb)(kk)))
            }), [Hk, Jk]),
            amend: Jk
          }
        }(ck, Hk),
        tk = (0, hk.useRef)(null),
        [Bk, Nk] = (0, hk.useState)(!1),
        Wk = (0, hk.useCallback)((() => {
          Nk(!1)
        }), []),
        zk = (0, hk.useMemo)((() => new Set(dk.hudLocked.filter((kk => !(0, xm.o)(kk, Jk))))), [dk.hudLocked, Jk]),
        Ak = kk => {
          var mk, Gk;
          const Qk = (0, Ik.o)(),
            hk = kk(Qk);
          return (0, Ik.lb)(null !== (mk = null === (Gk = Dk.current) || void 0 === Gk ? void 0 : Gk.keepLocks(Qk, hk)) && void 0 !== mk ? mk : hk)
        },
        yk = (kk, mk) => Ak((Gk => (0, Ik.sb)(Gk, Hk, kk, mk))),
        Fk = kk => ("joystick" !== kk || ak) && !(0, xm.w)(kk, dk.hudElements[kk], Jk),
        fk = kk => ("joystick" !== kk || ak) && !zk.has(kk) && !(0, xm.o)(kk, Jk),
        rk = new Set((0, Ok.v)(Jk).map((kk => kk.id)).filter((kk => {
          const mk = Ik.z[kk].hiddenByDefault && !(0, jm.r)(uk, kk);
          return null === qk || qk.has(kk) || (0, Ik.v)(dk.hudElements, kk) && !mk
        }))),
        sk = {
          present: rk,
          actionButtons: Ek,
          keyNames: Yk,
          scaleCaps: Pk,
          elements: dk.hudElements,
          selected: Mk,
          onSelect: gk,
          rowIconsOpen: Xk,
          onRowIconsOpen: Uk,
          newHud: Jk,
          onScalePreview: (kk, mk) => {
            var Gk;
            null === (Gk = Dk.current) || void 0 === Gk || Gk.setScale(kk, mk)
          },
          onScale: (kk, mk) => {
            yk(kk, {
              scale: mk
            }), (0, Lk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${kk}`
            })
          },
          onHidden: (kk, mk) => {
            yk(kk, {
              hidden: mk
            }), (0, Lk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${mk?"hide":"show"}:${kk}`
            })
          },
          onReset: kk => {
            yk(kk, (0, xm.o)(kk, Jk) ? {
              scale: 1
            } : Ik.b)
          },
          locked: zk,
          lockable: Fk,
          onLocked: (kk, mk) => {
            Ak((Gk => (0, Ik.ub)(Gk, Hk, kk, mk)))
          },
          note: (kk, mk) => {
            const Qk = mk && lk.length > 0 ? (0, Ck.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Ck.jsx)(wk.c, {
                name: "triangle-exclamation"
              }), Gk("hudLayout:overlapsNote", {
                names: (0, Ok.x)(lk, Ek, Gk, Yk)
              })]
            }) : null;
            if (mk && function(kk, mk) {
                return "joystick" === kk && !mk
              }(kk, ak)) return (0, Ck.jsxs)(Ck.Fragment, {
              children: [Qk, (0, Ck.jsx)("span", {
                children: Gk("hudLayout:floatingJoystickNote")
              }), (0, Ck.jsx)(Vk, {})]
            });
            if (Qk) return Qk;
            const hk = mk && zk.has(kk) ? Gk("hudLayout:lockedNote") : null,
              ck = mk && Kk.has(kk) ? Gk("hudLayout:contextSlotNote") : null;
            if (hk || ck) return (0, Ck.jsxs)(Ck.Fragment, {
              children: [hk && (0, Ck.jsx)("span", {
                children: hk
              }), ck && (0, Ck.jsx)("span", {
                children: ck
              })]
            });
            if (mk && (0, xm.w)(kk, dk.hudElements[kk], Jk) && fk(kk)) return Gk("hudLayout:rowIconNote");
            const xk = (0, xm.o)(kk, Jk) ? "hudLayout:menuKeyNote" : rG[kk];
            return mk && xk ? Gk(xk) : (0, Ok.D)(kk) && (0, Ik.v)(dk.hudElements, kk) ? Gk("hudLayout:inventoryHiddenNote", {
              name: (0, Ok.A)(kk, Ek, Gk, Yk)
            }) : null
          }
        };
      return (0, Ck.jsxs)(uG, {
        layout: ck,
        orientation: Hk,
        selected: Mk,
        onSelect: gk,
        onMove: function(kk, mk, Gk) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? bk.amend((() => yk(kk, {
            dx: mk,
            dy: Gk
          }))) : (yk(kk, {
            dx: mk,
            dy: Gk
          }), (0, Lk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${kk}`
          }))
        },
        canMove: fk,
        actionButtons: Ek,
        joystickFixed: ak,
        presence: uk,
        keyNames: Yk,
        apiRef: Dk,
        onMeasured: vk,
        lockable: Fk,
        newHud: Jk,
        onClose: mk,
        onUndo: () => {
          var kk;
          null === (kk = tk.current) || void 0 === kk || kk.call(tk), bk.onUndo()
        },
        undoSteps: bk.steps,
        closePopup: Bk ? Wk : null,
        children: [(0, Ck.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Ck.jsx)("div", {
            className: "HudLayoutHint",
            children: Gk("hudLayout:editorHint")
          }), (0, Ck.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Gk("landscape" === Hk ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Ck.jsx)(BG, {
            ...sk
          }), (0, Ck.jsx)("div", {
            className: "HudLayoutHeading",
            children: Gk("hudLayout:lookHeading")
          }), (0, Ck.jsx)(EG, {
            colour: ck.hudKeyColour,
            flushRef: tk,
            previewApi: Dk
          }), (0, Ck.jsx)(ek.g, {
            name: Gk("hudLayout:opacity"),
            min: Ik.c,
            max: 1,
            step: .05,
            initValue: ck.hudKeyOpacity,
            format: kk => `${Math.round(100*kk)}%`,
            circleInfoText: Gk("hudLayout:opacityInfo"),
            onChange: kk => {
              var mk;
              null === (mk = Dk.current) || void 0 === mk || mk.setKeyStyle({
                hudKeyOpacity: kk
              })
            },
            onChangeComplete: kk => {
              (0, Ik.fb)(kk), (0, Lk.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Ck.jsx)(ek.c, {
            label: Gk("hudLayout:shape"),
            options: Ik.H.map((kk => ({
              value: kk,
              label: Gk(`hudLayout:shape_${kk}`)
            }))),
            value: ck.hudShape,
            onChange: kk => {
              Ak((mk => ({
                ...mk,
                hudShape: kk
              }))), (0, Lk.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: kk
              })
            }
          }), (0, Ck.jsx)("div", {
            className: "HudLayoutHeading",
            children: Gk("hudLayout:layoutHeading")
          }), (0, Ck.jsx)(FG, {
            safe: dk.hudSafe,
            onCommit: kk => {
              Ak((mk => (0, Ik.yb)(mk, Hk, kk)))
            },
            onPreview: kk => {
              var mk;
              null === (mk = Dk.current) || void 0 === mk || mk.setSafe(kk)
            }
          }), (0, Ck.jsx)(ek.b, {
            label: Gk("hudLayout:snapCentre"),
            checked: ck.hudSnapCentre,
            onClick: kk => {
              (0, Ik.hb)(kk)
            },
            circleInfoText: Gk("hudLayout:snapCentreInfo")
          }), (0, Ck.jsx)(Zk.S, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              Nk(!0)
            },
            children: Gk("hudLayout:resetAll")
          })]
        }), Bk && (0, Ck.jsx)(kQ, {
          close: Wk
        })]
      })
    }

    function kQ(kk) {
      let {
        close: mk
      } = kk;
      return (0, Dk.createPortal)((0, Ck.jsx)(Ek.e, {
        close: mk,
        disableExitButton: !0,
        body: (0, Ck.jsx)(Ek.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              mk(), (0, Ik.X)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: mk
          }
        })
      }), document.body)
    }

    function mQ() {
      const {
        t: kk
      } = (0, Qk.F)(), [mk, Gk] = (0, hk.useState)(!1), ck = (0, hk.useCallback)((() => {
        Gk(!1)
      }), []);
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(ak.c, {
          icon: "arrows-up-down-left-right",
          title: kk("hudLayout:title"),
          sub: kk("hudLayout:entrySub"),
          onClick: () => {
            Gk(!0)
          }
        }), mk && (0, Ck.jsx)(sG, {
          onClose: ck
        })]
      })
    }

    function GQ() {
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)(mQ, {}), (0, Ck.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ck.jsx)(vk, {}), (0, Ck.jsx)(Pk, {}), (0, Ck.jsx)(pk.e, {}), (0, Ck.jsx)(uk, {})]
        })]
      })
    }
    var QQ = Gk(12848),
      hQ = Gk(12844),
      cQ = Gk(2214);

    function xQ() {
      const {
        t: kk
      } = (0, Qk.F)(), mk = (0, QQ.n)(), Gk = hQ.f.filter((kk => void 0 !== mk[kk])).length;
      return (0, Ck.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Ck.jsxs)(ZQ, {
          title: kk("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [hQ.f.map(((kk, Gk) => (0, Ck.jsx)(HQ, {
            phraseKey: kk,
            number: Gk + 1,
            custom: mk[kk]
          }, kk))), Gk > 1 && (0, Ck.jsx)(Zk.S, {
            className: "QuickChatPhrasesResetAll",
            onClick: QQ.g,
            children: kk("quickChat:resetAll")
          })]
        })
      })
    }

    function HQ(kk) {
      let {
        phraseKey: mk,
        number: Gk,
        custom: ck
      } = kk;
      const {
        t: xk
      } = (0, Qk.F)(), Hk = xk(mk), Jk = null !== ck && void 0 !== ck ? ck : Hk, jk = (0, hk.useRef)(null);
      return (0, hk.useEffect)((() => {
        const kk = jk.current;
        return () => {
          var Gk;
          kk && (null !== (Gk = (0, QQ.c)()[mk]) && void 0 !== Gk ? Gk : Hk) === Jk && (0, QQ.l)(mk, kk.value, Hk)
        }
      }), [mk, Hk, Jk]), (0, Ck.jsxs)(dk.c, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Ck.jsx)(cQ.d, {
          domRef: jk,
          className: "QuickChatPhraseInput",
          defaultValue: Jk,
          maxLength: dm.Bc,
          ariaLabel: xk("quickChat:phraseNumber", {
            number: Gk
          }),
          onEnter: () => {
            var kk;
            null === (kk = jk.current) || void 0 === kk || kk.blur()
          },
          onBlur: () => {
            var kk;
            const Gk = jk.current;
            Gk && ((0, QQ.l)(mk, Gk.value, Hk), Gk.value = null !== (kk = (0, QQ.c)()[mk]) && void 0 !== kk ? kk : Hk)
          }
        }, Jk), (0, Ck.jsx)(Zk.ab, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === ck,
          ariaLabel: xk("quickChat:resetPhrase", {
            number: Gk
          }),
          onClick: () => {
            (0, QQ.j)(mk)
          },
          children: (0, Ck.jsx)(wk.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var JQ = Gk(6774);

    function dQ() {
      const {
        t: kk
      } = (0, Qk.F)(), {
        isTouchScreen: mk,
        clientEscMenuOptions: Gk,
        gameState: xk
      } = (0, jk.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Hk = (0, Xk.n)("ezBridging"), Jk = (0, Xk.n)("ezTowering"), dk = "inGame" !== xk || !0 === Hk, Uk = "inGame" !== xk || !0 === Jk, [, gk] = (0, hk.useReducer)((kk => kk + 1), 0), pk = (0, lk.c)(), [qk, Rk] = (0, hk.useState)(JQ.g);
      return (0, Ck.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [pk && (0, Ck.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Ck.jsx)("div", {
            children: kk("controller:settingsControlsNote")
          }), (0, Ck.jsx)(Zk.ab, {
            onClick: () => {
              jk.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: kk("controller:settingsOpenController")
          })]
        }), (0, Mk.isTouchscreen)() && !(0, Mk.isMobile)() && (0, Ck.jsx)(ek.b, {
          label: kk("settingsMenu:useTouchControls"),
          checked: qk,
          onClick: kk => {
            (0, JQ.e)(kk), Rk(kk)
          }
        }), mk && (0, Ck.jsx)(GQ, {}), "mouseOnly" !== (0, nk.b)() && (0, Ck.jsx)(ek.g, {
          name: kk("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Gk.touchscreenSensitivity,
          onChange: kk => {
            jk.b.setClientEscMenuOptions({
              touchscreenSensitivity: kk
            })
          }
        }), !(0, Mk.isMobile)() && (0, Ck.jsx)(ek.g, {
          name: kk("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Gk.mouseSensitivity,
          onChange: kk => {
            jk.b.setClientEscMenuOptions({
              mouseSensitivity: kk
            })
          }
        }), (0, Ck.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [dk && (0, Ck.jsx)(ek.b, {
            label: kk("settingsMenu:ezBridging"),
            checked: Gk.ezBridging,
            onClick: kk => {
              jk.b.setClientEscMenuOptions({
                ezBridging: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezBridgingInfo")
          }), Uk && (0, Ck.jsx)(ek.b, {
            label: kk("settingsMenu:ezTowering"),
            checked: Gk.ezTowering,
            onClick: kk => {
              jk.b.setClientEscMenuOptions({
                ezTowering: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezToweringInfo")
          }), (0, Ck.jsx)(ek.b, {
            label: kk("settingsMenu:disableBunnyHopping"),
            checked: Gk.disableBunnyHopping,
            onClick: kk => {
              jk.b.setClientEscMenuOptions({
                disableBunnyHopping: kk
              })
            }
          }), (0, Ck.jsx)(ek.b, {
            label: kk("settingsMenu:crouchToggle"),
            checked: Gk.crouchIsToggle,
            onClick: kk => {
              jk.b.setClientEscMenuOptions({
                crouchIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:crouchToggleInfo")
          }), (0, Ck.jsx)(ek.b, {
            label: kk("settingsMenu:hideUiToggle"),
            checked: Gk.hideUiIsToggle,
            onClick: kk => {
              jk.b.setClientEscMenuOptions({
                hideUiIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:hideUiToggleInfo")
          })]
        }), (mk || pk) && (0, Ck.jsx)(xQ, {}), !(0, Mk.isMobile)() && (0, Ck.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Ck.jsx)("div", {
            className: "SliderText",
            children: kk("settingsMenu:keyBindings")
          }), ck.g.map((mk => (0, Ck.jsx)(ZQ, {
            title: kk(mk.name.translationKey, mk.name.params),
            defaultOpen: ck.k.has(mk.id),
            children: mk.actions.map((kk => (0, Ck.jsx)(jQ, {
              noaAction: kk,
              forceUpdate: gk,
              clashesWith: mk.clashesWith,
              showPadGlyph: pk
            }, kk)))
          }, mk.name.translationKey))), (0, Ck.jsx)(Zk.S, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, ck.I)(), gk()
            },
            children: kk("controls:resetBindings")
          })]
        })]
      })
    }

    function ZQ(kk) {
      let {
        title: mk,
        defaultOpen: Gk,
        children: Qk
      } = kk;
      const [ck, xk] = (0, hk.useState)(Gk);
      return (0, Ck.jsxs)("div", {
        className: Jk()("ControlsSection", {
          Collapsed: !ck
        }),
        children: [(0, Ck.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            xk(!ck)
          },
          children: [(0, Ck.jsx)("div", {
            className: "ControlsSectionTitle",
            children: mk
          }), (0, Ck.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), ck && (0, Ck.jsx)("div", {
          className: "ControlsSectionRows",
          children: Qk
        })]
      })
    }

    function jQ(kk) {
      let {
        noaAction: mk,
        forceUpdate: Gk,
        clashesWith: Hk,
        showPadGlyph: jk
      } = kk;
      const {
        t: Mk
      } = (0, Qk.F)(), nk = (0, gk.d)(mk), [ek, Xk] = (0, hk.useState)(!1), [lk, pk] = (0, hk.useState)("controls:clickToEnterNewBinding"), [qk, Rk] = (0, hk.useState)(null), [Pk, Lk] = (0, hk.useState)(null), ik = (0, hk.useRef)(null);
      (0, hk.useEffect)((() => {
        ek && ik.current && ik.current.focus()
      }), [ek]);
      const Ik = ck.A[mk].filter((kk => xk.i[kk]));
      let Tk = null;
      const vk = [],
        Sk = Hk.flatMap((kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = ck.g.find((mk => mk.id === kk))) || void 0 === Gk ? void 0 : Gk.actions) && void 0 !== mk ? mk : []
        }));
      for (const Qk of Sk) {
        if (Qk === mk) continue;
        const kk = ck.A[Qk];
        for (const mk of kk) Ik.includes(mk) && vk.push(Mk(ck.C[Qk].translationKey, ck.C[Qk].params))
      }
      vk.length > 0 && (Tk = Mk("controls:sharedBindingsWarning") + " ", Tk += vk.join(", "));
      const uk = () => {
          Xk(!1), Rk(null), pk("controls:clickToEnterNewBinding"), Lk(null)
        },
        Dk = () => "BindingInput_" + mk;
      return (0, Ck.jsxs)(dk.c, {
        level: 3,
        surface: "panel",
        className: Jk()("ControlRow", {
          WarningBorder: null !== Tk
        }),
        children: [(0, Ck.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Ck.jsxs)("div", {
            className: "ControlName",
            children: [Mk(ck.C[mk].translationKey, ck.C[mk].params), jk && nk && (0, Ck.jsx)(Uk.c, {
              glyph: nk,
              className: "ControlPadGlyph"
            })]
          }), (0, Ck.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Ck.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Ik.map((kk => (0, Ck.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Ck.jsx)("div", {
                  children: (0, ck.o)(kk)
                }), (0, Ck.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Qk = (0, ck.E)(mk, kk);
                    Qk.isError() ? Lk(Qk.asError().message) : Lk(null), Gk()
                  },
                  children: "\xd7"
                })]
              }, kk))), !ek && (0, Ck.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Xk(!0), Lk(null)
                },
                children: (0, Ck.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), ek && (0, Ck.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Ck.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Ck.jsx)("div", {
                  className: "InputOverlay",
                  children: qk ? (0, ck.o)(qk) : (0, Ck.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Mk(lk)
                  })
                }), (0, Ck.jsx)("input", {
                  ref: ik,
                  id: Dk(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: kk => {
                    if ("Escape" === kk.code) return uk(), kk.preventDefault(), void kk.stopPropagation();
                    const mk = kk.code;
                    xk.e.includes(mk) ? (Lk(null), Rk(mk)) : (Lk("controls:keyIsReserved"), Rk(null)), kk.preventDefault(), kk.stopPropagation()
                  },
                  onMouseDown: kk => {
                    const mk = "Mouse" + (kk.button + 1);
                    document.activeElement && document.activeElement.id === Dk() ? xk.e.includes(mk) ? (Lk(null), Rk(mk)) : (Lk("controls:keyIsReserved"), Rk(null)) : pk("controls:enterNewBinding"), kk.stopPropagation()
                  },
                  onBlur: () => {
                    pk("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Ck.jsx)(Zk.d, {
                onPointerDown: kk => {
                  kk.preventDefault()
                },
                onClick: () => {
                  (0, ck.d)(mk, qk), Gk(), uk()
                },
                className: "ControlBindingAddButton",
                disabled: null === qk,
                children: Mk("general:add")
              }), (0, Ck.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  uk()
                },
                children: "\xd7"
              })]
            }), Pk && (0, Ck.jsx)("div", {
              className: "ControlBindingError",
              children: Mk(Pk)
            })]
          })]
        }), Tk && (0, Ck.jsx)("div", {
          className: "ControlRowWarning",
          children: Tk
        })]
      })
    }
  },
  13003: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(1807),
      ck = Gk(1322);
    const xk = (0, Qk.forwardRef)((function(kk, mk) {
      let {
        icon: Gk,
        title: Qk,
        sub: xk,
        expanded: Hk,
        onClick: Jk
      } = kk;
      return (0, ck.jsxs)("button", {
        ref: mk,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Hk,
        onClick: Jk,
        children: [(0, ck.jsx)(hk.c, {
          name: Gk,
          className: "FeaturedSettingsEntryIcon"
        }), (0, ck.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, ck.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Qk
          }), (0, ck.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: xk
          })]
        }), (0, ck.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13076: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1322);

    function xk(kk) {
      let {
        label: mk,
        value: Gk,
        swatches: Qk,
        customLabel: xk,
        onChange: Hk
      } = kk;
      const Jk = !Qk.some((kk => kk.colour === Gk));
      return (0, ck.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, ck.jsx)("div", {
          className: "SliderText",
          children: mk
        }), (0, ck.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": mk,
          children: [Qk.map((kk => (0, ck.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": kk.colour === Gk,
            "aria-label": kk.label,
            "data-pad-focusable": !0,
            className: hk()("SettingsSwatch", {
              Selected: kk.colour === Gk
            }),
            style: {
              background: kk.colour
            },
            onClick: () => {
              Hk(kk.colour)
            }
          }, kk.colour))), (0, ck.jsx)("label", {
            className: hk()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Jk
            }),
            style: Jk ? {
              background: Gk
            } : void 0,
            title: xk,
            "data-pad-focusable": !0,
            children: (0, ck.jsx)("input", {
              type: "color",
              "aria-label": xk,
              value: Gk,
              onChange: kk => {
                Hk(kk.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10414: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => gk,
      c: () => Pk,
      g: () => lk,
      i: () => Rk
    });
    var Qk = Gk(68),
      hk = Gk(10416),
      ck = Gk(6769),
      xk = Gk(1770),
      Hk = Gk(5066),
      Jk = Gk(1291),
      dk = Gk.n(Jk),
      Zk = Gk(19),
      jk = Gk(2113),
      Mk = Gk(1757),
      nk = Gk(2300),
      ek = Gk(10412),
      Xk = Gk(10438),
      Uk = Gk(1322);

    function gk(kk) {
      let {
        label: mk,
        onClick: Gk,
        checked: Qk,
        circleInfoText: hk,
        className: Hk,
        disabled: Jk,
        note: Zk
      } = kk;
      return (0, Uk.jsxs)("div", {
        "aria-disabled": Jk || void 0,
        "data-pad-focusable": !0,
        className: dk()("SettingBox CheckboxContainer", {
          [Hk]: Hk,
          SettingBoxDisabled: Jk
        }),
        onClick: () => {
          Jk || Gk(!Qk)
        },
        children: [(0, Uk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Uk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Uk.jsx)(ck.d, {
              className: "SettingsCheckbox",
              checked: Qk,
              disabled: Jk,
              onChange: () => {}
            })
          }), (0, Uk.jsxs)("div", {
            className: "CheckboxText",
            children: [mk, hk && (0, Uk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Uk.jsx)(xk.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: hk
              })
            })]
          })]
        }), Zk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Zk
        })]
      })
    }

    function lk(kk) {
      let {
        name: mk,
        onChange: Gk,
        min: hk,
        max: ck,
        step: Hk,
        initValue: Jk,
        circleInfoText: Zk,
        format: jk,
        formatLabel: Mk = jk,
        className: nk,
        padStep: ek,
        disabled: Xk = !1,
        selectableMax: gk,
        cappedNote: lk,
        cappedNoteOnPush: pk = !1,
        note: qk,
        onChangeComplete: Rk,
        labelAction: Pk
      } = kk;
      const [Lk, ik] = (0, Qk.useState)(Jk), Ik = (0, Qk.useRef)(Jk), [Tk, vk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        Jk !== Ik.current && vk(!1), Ik.current = Jk, ik(Jk)
      }), [Jk]), (0, Qk.useEffect)((() => {
        vk(!1)
      }), [gk]);
      const Sk = void 0 !== gk && gk < ck,
        uk = Sk ? {
          "--slider-selectable": (gk - hk) / (ck - hk)
        } : void 0,
        Dk = Sk && lk && (!pk || Tk) ? lk : qk,
        ak = (0, Uk.jsxs)("div", {
          className: "SliderText",
          children: [`${mk}: ${Mk?Mk(Lk):Lk}`, Zk && (0, Uk.jsx)(xk.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Zk
          })]
        });
      return (0, Uk.jsxs)("div", {
        className: dk()("SettingBox SettingsSliderDiv", {
          [nk]: nk,
          SettingBoxDisabled: Xk,
          SliderCapped: Sk
        }),
        style: uk,
        children: [void 0 === Pk && ak, void 0 !== Pk && (0, Uk.jsxs)("div", {
          className: "SliderHeader",
          children: [ak, Pk]
        }), (0, Uk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Uk.jsx)(Ck, {
            value: Lk,
            min: hk,
            max: ck,
            step: Hk,
            onChange: kk => {
              if (Sk && kk > gk && vk(!0), Sk && kk >= gk && Lk === gk) return;
              const mk = Sk ? Math.min(kk, gk) : kk;
              Sk && mk < gk && vk(!1), Ik.current = mk, ik(mk), Gk(mk)
            },
            onChangeComplete: Rk && (() => {
              Rk(Ik.current)
            }),
            format: jk,
            padStep: ek,
            disabled: Xk
          })
        }), Dk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Dk
        })]
      })
    }
    const pk = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function qk(kk) {
      var mk;
      return (null !== (mk = String(kk).split(".")[1]) && void 0 !== mk ? mk : "").length
    }

    function Ck(kk) {
      let {
        value: mk,
        min: Gk,
        max: ck,
        step: xk,
        onChange: Hk,
        orientation: Jk,
        reverse: dk,
        setIsChanging: Zk,
        tooltip: jk,
        labels: Mk,
        handleLabel: nk,
        format: gk,
        onChangeStart: lk,
        onChangeComplete: Ck,
        padStep: Rk,
        disabled: Pk = !1
      } = kk;
      const Lk = (0, Qk.useRef)(null),
        ik = (0, Qk.useRef)(null);
      (0, Qk.useLayoutEffect)((() => {
        var kk, mk, Gk;
        const Qk = null !== (kk = null === (mk = Lk.current) || void 0 === mk ? void 0 : mk.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === Qk || void 0 === Qk || Qk.setAttribute("data-pad-slider", ""), null === Qk || void 0 === Qk || Qk.setAttribute("data-pad-focusable", ""), null === Qk || void 0 === Qk || null === (Gk = Qk.querySelector(".rangeslider__handle")) || void 0 === Gk || Gk.setAttribute("data-pad-slider-handle", ""), ik.current = Qk
      }), []), (0, Qk.useLayoutEffect)((() => {
        var kk, mk;
        Pk ? null === (kk = ik.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (mk = ik.current) || void 0 === mk || mk.removeAttribute("aria-disabled")
      }), [Pk]);
      const Ik = Math.max(qk(xk), qk(Gk)),
        Tk = kk => {
          if (kk >= ck) return ck;
          if (kk <= Gk) return Gk;
          const mk = Number((Math.round((kk - Gk) / xk) * xk + Gk).toFixed(Ik));
          return Math.min(ck, Math.max(Gk, mk))
        },
        vk = (0, Qk.useRef)(Ck);
      vk.current = Ck, (0, Qk.useEffect)((() => {
        const kk = Lk.current;
        if (!kk) return;
        const mk = kk => {
          var mk;
          pk.has(kk.key) && (null === (mk = vk.current) || void 0 === mk || mk.call(vk))
        };
        return kk.addEventListener("keyup", mk), () => {
          kk.removeEventListener("keyup", mk)
        }
      }), []);
      const Sk = (0, Qk.useRef)(null),
        uk = (0, Qk.useRef)((() => {}));
      uk.current = () => {
        null === Zk || void 0 === Zk || Zk(!1), null === Ck || void 0 === Ck || Ck()
      }, (0, Qk.useLayoutEffect)((() => {
        const kk = Sk.current,
          mk = Lk.current;
        let Gk = !1;
        const Qk = () => {
            kk.state.active && kk.handleEnd()
          },
          hk = kk => {
            Gk = Array.from(kk.touches).some((kk => kk.target instanceof Node && mk.contains(kk.target))), "touchcancel" !== kk.type || Gk || Qk()
          },
          ck = () => {
            Gk || document.hasFocus() || Qk()
          },
          xk = kk => {
            Gk || kk.buttons !== 1 << [0, 2, 1][kk.button] || Qk()
          };
        return mk.addEventListener("touchstart", hk, !0), mk.addEventListener("touchend", hk, !0), mk.addEventListener("touchcancel", hk, !0), window.addEventListener("blur", ck), document.addEventListener("mousedown", xk, !0), () => {
          mk.removeEventListener("touchstart", hk, !0), mk.removeEventListener("touchend", hk, !0), mk.removeEventListener("touchcancel", hk, !0), window.removeEventListener("blur", ck), document.removeEventListener("mousedown", xk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && uk.current()
        }
      }), []);
      const Dk = (0, Qk.useRef)(!1);
      return (0, ek.f)(ik, {
        adjust: kk => {
          if (Pk) return;
          const Qk = null !== Rk && void 0 !== Rk ? Rk : Math.max(xk, Math.round((ck - Gk) / 20 / xk) * xk),
            hk = Tk(mk + kk * Qk * (dk ? -1 : 1));
          hk !== mk && (null === lk || void 0 === lk || lk(), Hk(hk), null === Ck || void 0 === Ck || Ck())
        },
        setFraction: kk => {
          if (Pk) return;
          const Qk = Tk(Gk + (dk ? 1 - kk : kk) * (ck - Gk));
          Qk !== mk && (Dk.current || (Dk.current = !0, null === lk || void 0 === lk || lk()), Hk(Qk))
        },
        endDrag: () => {
          Dk.current && (Dk.current = !1, null === Ck || void 0 === Ck || Ck())
        }
      }), (0, Uk.jsx)("div", {
        ref: Lk,
        style: {
          display: "contents"
        },
        ...Xk.c,
        children: (0, Uk.jsx)(hk.e, {
          ref: Sk,
          value: mk,
          min: Gk,
          max: ck,
          step: xk,
          onChange: (kk, mk) => {
            if ("keydown" !== mk.type) {
              if ("mousemove" === mk.type && 0 === mk.buttons) return void Sk.current.handleEnd();
              if (Sk.current.state.limit <= 0) return
            }
            Hk(Tk(kk))
          },
          orientation: Jk,
          reverse: dk,
          tooltip: jk,
          labels: Mk,
          handleLabel: nk,
          format: gk,
          onChangeStart: () => {
            null === lk || void 0 === lk || lk(), null === Zk || void 0 === Zk || Zk(!0)
          },
          onChangeComplete: () => {
            uk.current()
          }
        })
      })
    }
    async function Rk() {
      const kk = Mk.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Zk.b.get("gameState") || (0, jk.p)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, nk.reloadBloxd)()
    }

    function Pk(kk) {
      let {
        label: mk,
        options: Gk,
        value: Qk,
        onChange: hk,
        circleInfoText: ck,
        note: Jk
      } = kk;
      return (0, Uk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Uk.jsxs)("div", {
          className: "SliderText",
          children: [mk, ck && (0, Uk.jsx)(xk.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ck
          })]
        }), (0, Uk.jsx)(Hk.d, {
          ariaLabel: mk,
          options: Gk,
          value: Qk,
          onChange: hk
        }), Jk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Jk
        })]
      })
    }
  },
  13034: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      C: () => Xk,
      E: () => Pk,
      I: () => Lk,
      K: () => ik,
      N: () => Uk,
      O: () => Sk,
      S: () => ek,
      e: () => Rk,
      f: () => Ck,
      j: () => nk,
      l: () => pk,
      o: () => qk,
      s: () => Zk,
      t: () => Jk,
      v: () => dk,
      y: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(5009),
      ck = Gk(4408),
      xk = Gk(27),
      Hk = Gk(6603);
    const Jk = 8,
      dk = "InGameHeaderContainer",
      Zk = "TopLeftStack",
      jk = `.${dk}, .${Zk}`,
      Mk = "TopRightElements",
      nk = "--InGameHeaderRowsHeight";

    function ek(kk, mk, Gk) {
      const Qk = new ResizeObserver((() => {
        const Qk = `${kk.offsetHeight}px`;
        mk.style.getPropertyValue(Gk) !== Qk && mk.style.setProperty(Gk, Qk)
      }));
      return Qk.observe(kk), () => {
        Qk.disconnect(), mk.style.removeProperty(Gk)
      }
    }
    const Xk = "TopRightAlerts";

    function Uk(kk) {
      const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const mk = document.querySelector(jk),
          Gk = document.querySelector(`.${Mk}`),
          Qk = () => {
            const Qk = kk.getBoundingClientRect(),
              hk = mk ? mk.getBoundingClientRect().right : 0,
              xk = Gk ? Gk.getBoundingClientRect().left : window.innerWidth,
              Hk = Qk.left < hk + Jk,
              dk = Qk.right > xk - Jk;
            ck(Hk || dk)
          };
        Qk();
        const hk = new ResizeObserver(Qk);
        return hk.observe(kk), mk && hk.observe(mk), Gk && hk.observe(Gk), () => {
          hk.disconnect()
        }
      }), [kk, mk]), Gk
    }
    const gk = `.InGameUi .${dk}, .InGameUi .${Zk}`,
      lk = [gk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pk = `.InGameUi .${Mk}`,
      qk = `${pk} .${Hk.b}`,
      Ck = "cornerPushed",
      Rk = 1e3;

    function Pk(kk, mk, Gk) {
      for (const Qk of Gk) mk.includes(Qk) || kk.observe(Qk);
      for (const Qk of mk) Gk.includes(Qk) || kk.unobserve(Qk);
      return Gk
    }

    function Lk(kk, mk) {
      return Ik(kk).some((kk => Tk(kk, mk)))
    }

    function ik(kk, mk) {
      return Ik(kk).some((kk => {
        var Gk;
        return kk.getBoundingClientRect().bottom > mk.top && 0 !== (null === (Gk = kk.closest(`.${Hk.i}-exit`)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().height) && Tk(kk, mk)
      }))
    }

    function Ik(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
    }

    function Tk(kk, mk) {
      const Gk = kk.getBoundingClientRect(),
        Qk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return Gk.width > 0 && mk.left < Gk.right - Qk + Jk && mk.right > Gk.left - Qk - Jk
    }
    const vk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Sk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Hk, dk] = (0, Qk.useState)(vk), Zk = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const Qk = new ResizeObserver((() => {
          ek()
        }));
        Qk.observe(kk), mk && mk !== kk && Qk.observe(mk);
        let Hk = [],
          jk = null;

        function Mk(kk, mk, Gk) {
          dk((Qk => Qk.top === kk && Qk.bottom === mk && Qk.belowToasts === Gk ? Qk : {
            top: kk,
            bottom: mk,
            belowToasts: Gk
          }))
        }

        function nk(kk) {
          var Gk, Qk;
          const hk = null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : 0;
          return Math.ceil(kk + Jk / 2) - Math.round(hk)
        }

        function ek() {
          var mk;
          const ck = kk.getBoundingClientRect(),
            xk = Math.ceil(ck.bottom),
            dk = function() {
              var kk, mk;
              const Gk = lk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              jk = hk ? document.querySelector(qk) : null;
              const ck = null === (kk = jk) || void 0 === kk ? void 0 : kk.closest(pk),
                xk = null === (mk = jk) || void 0 === mk ? void 0 : mk.closest(`.${Xk}`);
              return Hk = Pk(Qk, Hk, jk && ck && xk ? [...Gk, jk, ck, xk] : Gk), Gk
            }(),
            Zk = function(kk) {
              if (!jk) return null;
              const mk = jk.getBoundingClientRect();
              return mk.height <= 0 ? null : Lk(jk, kk) ? nk(mk.bottom) : null
            }(ck),
            ek = dk.filter((kk => {
              const mk = kk.getBoundingClientRect();
              return mk.width > 0 && mk.height > 0 && ck.left < mk.right + Jk && ck.right > mk.left - Jk
            }));
          if (0 === ek.length && !Gk) return void Mk(null, xk, Zk);
          const Uk = dk.find((kk => kk.matches(gk)));
          Mk(nk(Math.max(null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.getBoundingClientRect().bottom) && void 0 !== mk ? mk : 0, ...ek.map((kk => kk.getBoundingClientRect().bottom)))), xk, Zk)
        }
        Zk.current = ek;
        const Uk = setInterval(ek, Rk);
        ek(), window.addEventListener("resize", ek);
        const Ck = (0, xk.n)(ck.d, ek);
        return () => {
          Zk.current = null, Qk.disconnect(), clearInterval(Uk), window.removeEventListener("resize", ek), Ck()
        }
      }), [kk, mk, Gk, hk]), (0, Qk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
      }), [Hk.top, Hk.belowToasts]), Hk
    }
  },
  12731: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk,
      h: () => Uk,
      k: () => Zk,
      n: () => lk,
      r: () => pk,
      s: () => Mk
    });
    var Qk = Gk(2202),
      hk = Gk(2308);
    const ck = kk => kk >= 56320 && kk <= 57343,
      xk = kk => kk >= 55296 && kk <= 56319,
      Hk = (kk, mk) => mk >= 2 && ck(kk.charCodeAt(mk - 1)) && xk(kk.charCodeAt(mk - 2)) ? mk - 2 : Math.max(0, mk - 1),
      Jk = (kk, mk) => {
        let Gk;
        var Qk, hk;
        return Gk = kk.start !== kk.end ? mk < 0 ? kk.start : kk.end : mk < 0 ? Hk(kk.value, kk.start) : (Qk = kk.value, (hk = kk.start) + 1 < Qk.length && xk(Qk.charCodeAt(hk)) && ck(Qk.charCodeAt(hk + 1)) ? hk + 2 : Math.min(Qk.length, hk + 1)), {
          value: kk.value,
          start: Gk,
          end: Gk
        }
      },
      dk = ["text", "search", "url", "email", "tel", "password", "number"],
      Zk = kk => !(!(0, hk.f)(kk) || kk.isContentEditable || kk.hasAttribute("data-pad-no-osk")) && (kk instanceof HTMLTextAreaElement || kk instanceof HTMLInputElement && dk.includes(kk.type)),
      jk = kk => null !== kk.selectionStart,
      Mk = kk => {
        var mk, Gk;
        const {
          value: Qk
        } = kk;
        return {
          value: Qk,
          start: null !== (mk = kk.selectionStart) && void 0 !== mk ? mk : Qk.length,
          end: null !== (Gk = kk.selectionEnd) && void 0 !== Gk ? Gk : Qk.length
        }
      },
      nk = (kk, mk, Gk) => {
        if (kk.readOnly) return;
        const hk = kk instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(hk, "value").set.call(kk, mk.value), jk(kk) && kk.setSelectionRange(mk.start, mk.end), (0, Qk.d)(kk, new InputEvent("input", {
          bubbles: !0,
          inputType: Gk
        }))
      };
    let ek = !1;
    const Xk = (kk, mk) => !!document.execCommand(kk, !1, mk) || (ek || (ek = !0, console.warn(`execCommand("${kk}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Uk = (kk, mk) => {
        Xk("insertText", mk) || nk(kk, function(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Qk = kk.value.slice(0, kk.start),
            hk = kk.value.slice(kk.end);
          let ck = Gk < 0 ? mk.length : Math.max(0, Gk - Qk.length - hk.length);
          ck > 0 && ck < mk.length && xk(mk.charCodeAt(ck - 1)) && ck--;
          const Hk = mk.slice(0, ck),
            Jk = Qk.length + Hk.length;
          return {
            value: Qk + Hk + hk,
            start: Jk,
            end: Jk
          }
        }(Mk(kk), mk, kk.maxLength), "insertText")
      },
      gk = kk => {
        Xk("delete") || nk(kk, (kk => {
          const mk = kk.start === kk.end ? Hk(kk.value, kk.start) : kk.start;
          return {
            value: kk.value.slice(0, mk) + kk.value.slice(kk.end),
            start: mk,
            end: mk
          }
        })(Mk(kk)), "deleteContentBackward")
      },
      lk = (kk, mk) => {
        if (!jk(kk)) return;
        const Gk = Jk(Mk(kk), mk);
        kk.setSelectionRange(Gk.start, Gk.end)
      },
      pk = kk => {
        jk(kk) && 0 === kk.selectionStart && 0 === kk.selectionEnd && kk.setSelectionRange(kk.value.length, kk.value.length)
      }
  },
  12966: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      e: () => ck,
      i: () => xk,
      l: () => hk,
      o: () => Hk
    });
    var Qk = Gk(2609);
    const hk = "controllerPadShopOpen",
      ck = kk => Qk.q.includes(kk),
      xk = kk => Object.values(kk).some((kk => !1 !== kk.canBuy && !kk.isRewardedAd)),
      Hk = (kk, mk, Gk) => {
        var Qk, hk, xk, Hk;
        const Jk = kk.filter((kk => !ck(kk))),
          dk = null !== mk && kk.includes(mk) ? mk : null;
        return null !== dk && !ck(dk) && Gk(dk) ? dk : null !== (Qk = null !== (hk = null !== (xk = null !== (Hk = Jk.find(Gk)) && void 0 !== Hk ? Hk : Jk[0]) && void 0 !== xk ? xk : dk) && void 0 !== hk ? hk : kk[0]) && void 0 !== Qk ? Qk : null
      },
      Jk = kk => kk.userInput || kk.isRewardedAd || "boolean" === typeof kk.isSelected ? null : JSON.stringify([kk.image, kk.cost, kk.currency, kk.amount, kk.customTitle, kk.buyButtonText, kk.description, kk.canBuy])
  },
  12985: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      c: () => Zk
    });
    var Qk = Gk(68),
      hk = Gk(1905),
      ck = Gk(2573),
      xk = Gk(1849),
      Hk = Gk(1874),
      Jk = Gk(1322);
    const dk = () => {
        const kk = (0, xk.y)();
        if ((0, Qk.useEffect)((() => {
            (0, xk.n)()
          }), []), !kk) return null;
        const {
          ControllerCategory: mk
        } = kk;
        return (0, Jk.jsx)(Hk.e, {
          children: (0, Jk.jsx)(mk, {})
        })
      },
      Zk = () => {
        var kk;
        const mk = (0, xk.y)(),
          [, Gk] = (0, Qk.useReducer)((kk => kk + 1), 0);
        return (0, hk.h)(ck.e, Gk), null !== (kk = null === mk || void 0 === mk ? void 0 : mk.hasActivePad()) && void 0 !== kk && kk
      }
  },
  12715: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Rk,
      D: () => Pk,
      H: () => Uk,
      L: () => Jk,
      P: () => Zk,
      e: () => gk,
      f: () => ik,
      i: () => Ck,
      k: () => qk,
      l: () => ek,
      o: () => Xk,
      p: () => Mk,
      q: () => nk,
      u: () => Lk,
      y: () => dk,
      z: () => Ik
    });
    var Qk = Gk(27),
      hk = Gk(2202),
      ck = Gk(12724),
      xk = Gk(12731),
      Hk = Gk(3167);
    const Jk = kk => (0, xk.k)(kk),
      dk = kk => {
        const mk = kk.getBoundingClientRect();
        return {
          x: mk.left + mk.width / 2,
          y: mk.top + mk.height / 2
        }
      },
      Zk = (kk, mk, Gk) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: kk.x,
        clientY: kk.y,
        screenX: kk.x,
        screenY: kk.y,
        button: mk,
        buttons: Gk,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      jk = (kk, mk) => {
        (0, hk.d)(kk, mk)
      },
      Mk = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Qk = 0 === Gk ? 1 : 2;
        jk(kk, new PointerEvent("pointerdown", Zk(mk, Gk, Qk))), jk(kk, new MouseEvent("mousedown", Zk(mk, Gk, Qk)))
      },
      nk = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        jk(kk, new PointerEvent("pointerup", Zk(mk, Gk, 0))), jk(kk, new MouseEvent("mouseup", Zk(mk, Gk, 0)))
      },
      ek = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Mk(kk, mk, Gk), nk(kk, mk, Gk), jk(kk, 0 === Gk ? new MouseEvent("click", Zk(mk, 0, 0)) : new MouseEvent("contextmenu", Zk(mk, 2, 0)))
      },
      Xk = function(kk, mk, Gk) {
        let {
          leaveBelow: Qk = null,
          enterBelow: hk = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (kk !== mk) {
          if (null !== kk && void 0 !== kk && kk.isConnected) {
            const hk = {
              ...Zk(Gk, 0, 0),
              relatedTarget: mk
            };
            jk(kk, new PointerEvent("pointerout", hk)), jk(kk, new MouseEvent("mouseout", hk));
            const ck = kk => !!mk && kk.contains(mk) || !!Qk && kk.contains(Qk);
            for (let mk = kk; mk && !ck(mk); mk = mk.parentElement) jk(mk, new PointerEvent("pointerleave", {
              ...hk,
              bubbles: !1
            })), jk(mk, new MouseEvent("mouseleave", {
              ...hk,
              bubbles: !1
            }))
          }
          if (mk) {
            const Qk = {
              ...Zk(Gk, 0, 0),
              relatedTarget: kk
            };
            jk(mk, new PointerEvent("pointerover", Qk)), jk(mk, new MouseEvent("mouseover", Qk));
            const ck = [],
              xk = mk => !(null === kk || void 0 === kk || !kk.isConnected) && mk.contains(kk) || !!hk && mk.contains(hk);
            for (let kk = mk; kk && !xk(kk); kk = kk.parentElement) ck.push(kk);
            for (const kk of ck.reverse()) jk(kk, new PointerEvent("pointerenter", {
              ...Qk,
              bubbles: !1
            })), jk(kk, new MouseEvent("mouseenter", {
              ...Qk,
              bubbles: !1
            }));
            jk(mk, new PointerEvent("pointermove", Zk(Gk, 0, 0))), jk(mk, new MouseEvent("mousemove", Zk(Gk, 0, 0)))
          }
        } else mk && (jk(mk, new PointerEvent("pointermove", Zk(Gk, 0, 0))), jk(mk, new MouseEvent("mousemove", Zk(Gk, 0, 0))))
      },
      Uk = kk => {
        Qk.l.Ij(ck.h, kk)
      },
      gk = kk => {
        if (Jk(kk)) return void Uk(kk);
        const mk = kk.hasAttribute("data-pad-focusable") ? kk.querySelector("a[href]") : null,
          Gk = null !== mk && void 0 !== mk ? mk : kk;
        ek(Gk, dk(Gk))
      },
      lk = ".Dropdown-root.is-open",
      pk = kk => {
        const mk = kk.querySelector(".Dropdown-control");
        return gk(mk), mk
      },
      qk = kk => {
        var mk;
        const Gk = null !== (mk = kk.closest(lk)) && void 0 !== mk ? mk : kk.querySelector(lk);
        return Gk ? pk(Gk) : null
      },
      Ck = kk => {
        for (const mk of document.querySelectorAll(lk)) mk.contains(kk) || pk(mk)
      },
      Rk = kk => null !== kk.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Pk = kk => {
        const mk = kk ? document.elementFromPoint(kk.x, kk.y) : null;
        return !(null === mk || void 0 === mk || !mk.closest("[data-pad-repeat]"))
      },
      Lk = kk => {
        var mk;
        return null !== (mk = [...kk.querySelectorAll("[data-pad-back]")].find(Hk.o)) && void 0 !== mk ? mk : null
      },
      ik = kk => {
        const mk = Lk(kk);
        return !!mk && (gk(mk), !0)
      },
      Ik = kk => {
        var mk, Gk, Qk, hk;
        return null !== (mk = null !== (Gk = null !== (Qk = kk.getAttribute("data-pad-key")) && void 0 !== Qk ? Qk : kk.getAttribute("href")) && void 0 !== Gk ? Gk : null === (hk = kk.querySelector("a[href]")) || void 0 === hk ? void 0 : hk.getAttribute("href")) && void 0 !== mk ? mk : null
      }
  },
  10412: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => xk
    });
    var Qk = Gk(68);
    const hk = new WeakMap,
      ck = kk => {
        var mk;
        const Gk = kk.closest("[data-pad-slider]");
        return Gk && null !== (mk = hk.get(Gk)) && void 0 !== mk ? mk : null
      },
      xk = (kk, mk) => {
        const Gk = (0, Qk.useRef)(mk);
        Gk.current = mk, (0, Qk.useEffect)((() => {
          if (kk.current) return ((kk, mk) => (hk.set(kk, mk), () => {
            hk.get(kk) === mk && hk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              Gk.current.adjust(kk)
            },
            setFraction: kk => {
              Gk.current.setFraction(kk)
            },
            endDrag: () => {
              Gk.current.endDrag()
            }
          })
        }), [kk])
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
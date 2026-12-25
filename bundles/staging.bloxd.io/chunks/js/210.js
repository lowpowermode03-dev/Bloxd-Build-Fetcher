export const id = 210;
export const ids = [210];
export const modules = {
  13313: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt
    });
    var kt = Bt(13),
      St = Bt(1452),
      Nt = Bt(10678),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        note: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), {
        clientEscMenuOptions: Lt
      } = (0, kt.j)(["clientEscMenuOptions"]);
      return (0, gt.jsx)(Nt.c, {
        label: Bt("touchSettings:actionButtons"),
        checked: Lt.touchActionButtons,
        onClick: tt => {
          kt.e.setClientEscMenuOptions({
            touchActionButtons: tt
          })
        },
        circleInfoText: Bt("touchSettings:actionButtonsInfo"),
        note: rt
      })
    }
  },
  13303: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dk,
      e: () => Yk
    });
    var kt = Bt(1452),
      St = Bt(69),
      Nt = Bt(2542),
      gt = Bt(2544),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(1540),
      dt = Bt(1902),
      xt = Bt(13),
      nt = Bt(112),
      Ut = Bt(811),
      Mt = Bt(10678),
      it = Bt(4414),
      Wt = Bt(2550),
      ft = Bt(2556),
      Kt = Bt(13310),
      Zt = Bt(13313),
      Xt = Bt(471),
      Qt = Bt(1338);
    const wt = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function ht() {
      const {
        t: tt
      } = (0, kt.B)(), {
        joystickMode: rt,
        touchSpeedCurve: Bt,
        autorun: St,
        jumpLock: Nt,
        touchEdgeGuard: gt
      } = (0, xt.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(Mt.e, {
          label: tt("settingsMenu:joystick"),
          options: Xt._b.map((rt => ({
            value: rt,
            label: tt(wt[rt])
          }))),
          value: rt,
          onChange: tt => {
            xt.e.setClientEscMenuOptions({
              joystickMode: tt
            })
          },
          circleInfoText: tt("settingsMenu:joystickInfo")
        }), (0, Qt.jsx)(Mt.c, {
          label: tt("settingsMenu:preciseWalking"),
          checked: Bt,
          onClick: tt => {
            xt.e.setClientEscMenuOptions({
              touchSpeedCurve: tt
            })
          },
          circleInfoText: tt("settingsMenu:preciseWalkingInfo")
        }), (0, Qt.jsx)(Mt.c, {
          label: tt("settingsMenu:autoRun"),
          checked: St,
          onClick: tt => {
            xt.e.setClientEscMenuOptions({
              autorun: tt
            })
          },
          circleInfoText: tt("settingsMenu:autoRunInfo")
        }), (0, Qt.jsx)(Mt.c, {
          label: tt("settingsMenu:jumpLock"),
          checked: Nt,
          onClick: tt => {
            xt.e.setClientEscMenuOptions({
              jumpLock: tt
            })
          },
          circleInfoText: tt("settingsMenu:jumpLockInfo")
        }), (0, Qt.jsx)(Mt.c, {
          label: tt("touchSettings:stopAtEdges"),
          checked: gt,
          onClick: tt => {
            xt.e.setClientEscMenuOptions({
              touchEdgeGuard: tt
            })
          },
          circleInfoText: tt("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var Ot = Bt(1938),
      jt = Bt(13322),
      Pt = Bt(4487),
      ct = Bt(4565);

    function bt() {
      const {
        t: tt
      } = (0, kt.B)(), {
        gameState: rt
      } = (0, xt.j)(["gameState"]), Bt = (0, jt.i)((0, it.n)("runningSpeed"), (0, it.n)("walkingSpeed")), St = !(0, Pt.z)((0, ct.e)().hudElements, "sprint");
      return "inGame" !== rt || Bt ? (0, Qt.jsx)(Mt.c, {
        label: tt("touchSettings:sprintKey"),
        checked: St,
        onClick: tt => {
          (0, Pt.mb)("sprint", !tt), (0, Ot.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: tt ? "show" : "hide"
          })
        },
        circleInfoText: tt("touchSettings:sprintKeyInfo")
      }) : null
    }
    var mt = Bt(13329);

    function yt() {
      const {
        t: tt
      } = (0, kt.B)(), {
        clientEscMenuOptions: rt
      } = (0, xt.j)(["clientEscMenuOptions"]);
      return (0, mt.e)() ? (0, Qt.jsx)(Mt.c, {
        label: tt("settingsMenu:vibration"),
        checked: rt.vibration,
        onClick: tt => {
          xt.e.setClientEscMenuOptions({
            vibration: tt
          })
        },
        circleInfoText: tt("settingsMenu:vibrationInfo")
      }) : null
    }
    var Ft = Bt(91),
      pt = Bt(13336),
      st = Bt(1815),
      Ct = Bt(1784),
      Vt = Bt(1841),
      Tt = Bt(7913);

    function ut(tt) {
      let {
        className: rt,
        keepPlace: Bt
      } = tt;
      return Bt ? (0, Qt.jsx)("div", {
        className: Yt()(rt, "Placeholder")
      }) : null
    }

    function Jt(tt) {
      let {
        id: rt,
        elements: Bt,
        actionButtons: St,
        keyNames: Nt,
        className: gt,
        keepPlace: Lt,
        onHidden: Yt
      } = tt;
      const {
        t: Dt
      } = (0, kt.B)();
      if (!Tt.j[rt].hide) return (0, Qt.jsx)(ut, {
        className: gt,
        keepPlace: Lt
      });
      const xt = (0, Pt.z)(Bt, rt);
      return (0, Qt.jsx)(dt.X, {
        className: gt,
        ariaLabel: Dt(xt ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Tt.y)(rt, St, Dt, Nt)
        }),
        pressed: !xt,
        onClick: () => {
          Yt(rt, !xt)
        },
        children: (0, Qt.jsx)(st.b, {
          name: xt ? "eye-slash" : "eye"
        })
      })
    }

    function At(tt) {
      var rt, Bt;
      let {
        id: St,
        elements: Nt,
        actionButtons: gt,
        keyNames: Lt,
        className: Yt,
        keepPlace: Dt,
        onlyWhenMoved: xt,
        locked: nt,
        sizeOnly: Ut = !1,
        onReset: Mt
      } = tt;
      const {
        t: it
      } = (0, kt.B)(), Wt = Ut ? 1 === (null !== (rt = null === (Bt = Nt[St]) || void 0 === Bt ? void 0 : Bt[2]) && void 0 !== rt ? rt : 1) : (0, Pt.T)(Nt[St]);
      return xt && Wt ? (0, Qt.jsx)(ut, {
        className: Yt,
        keepPlace: Dt
      }) : (0, Qt.jsx)(dt.X, {
        className: Yt,
        disabled: Wt || nt,
        ariaLabel: it("hudLayout:resetElement", {
          name: (0, Tt.y)(St, gt, it, Lt)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: St
        },
        onClick: tt => {
          xt && lt(tt.currentTarget), Mt(St)
        },
        children: (0, Qt.jsx)(st.b, {
          name: "rotate-left"
        })
      })
    }

    function qt(tt) {
      let {
        id: rt,
        actionButtons: Bt,
        keyNames: St,
        className: Nt,
        keepPlace: gt,
        locked: Lt,
        lockable: Yt,
        onLocked: Dt
      } = tt;
      const {
        t: xt
      } = (0, kt.B)();
      return Yt || Lt ? (0, Qt.jsx)(dt.X, {
        className: Nt,
        ariaLabel: xt(Lt ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Tt.y)(rt, Bt, xt, St)
        }),
        pressed: Lt,
        active: Lt,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Lt?"unlock":"lock"}:${rt}`
        },
        onClick: () => {
          Dt(rt, !Lt)
        },
        children: (0, Qt.jsx)(st.b, {
          name: Lt ? "lock" : "lock-open"
        })
      }) : (0, Qt.jsx)(ut, {
        className: Nt,
        keepPlace: gt
      })
    }

    function zt(tt) {
      let {
        className: rt,
        open: Bt,
        name: St,
        onToggle: Nt
      } = tt;
      const {
        t: gt
      } = (0, kt.B)();
      return (0, Qt.jsx)(dt.X, {
        className: rt,
        ariaLabel: gt(Bt ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: St
        }),
        pressed: Bt,
        analyticsClick: {
          id: "hud_layout.children",
          value: Bt ? "close" : "open"
        },
        onClick: () => {
          Nt(!Bt)
        },
        children: (0, Qt.jsx)(st.b, {
          name: Bt ? "angle-up" : "angle-down"
        })
      })
    }

    function lt(tt) {
      const rt = tt.closest("[data-hud-row]"),
        Bt = null === rt || void 0 === rt ? void 0 : rt.querySelector(".HudElementRowName");
      rt && Bt && function(tt, rt) {
        var Bt;
        tt.contains(document.activeElement) && rt.focus({
          preventScroll: !0
        }), null === (Bt = (0, Vt.e)()) || void 0 === Bt || Bt.handOverPadFocus(tt, rt)
      }(rt, Bt)
    }

    function ot() {
      const {
        t: tt
      } = (0, kt.B)();
      return (0, Qt.jsx)(dt.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: tt => {
          lt(tt.currentTarget), xt.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: tt("hudLayout:fixJoystick")
      })
    }
    var et = Bt(1559),
      Ht = Bt(5153),
      vt = Bt(5898),
      It = Bt(7888),
      Gt = Bt(7910);
    const Rt = 1.65,
      Et = .68,
      tr = 1,
      rr = 14,
      Br = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      kr = 5,
      Sr = ["Above", "Below", "Left", "Right"],
      Nr = (tt, rt) => tt.left <= rt.left && tt.top <= rt.top && tt.right >= rt.right && tt.bottom >= rt.bottom;
    var gr = Bt(4562),
      Lr = Bt(4574),
      Yr = Bt(6299),
      Dr = Bt(155),
      dr = Bt(1912),
      xr = Bt(7901),
      nr = Bt(4477);
    const Ur = tt => ({
      [Tt.i]: tt
    });

    function Mr(tt) {
      let {
        id: rt,
        slot: Bt,
        icon: kt,
        label: Nt,
        hidden: gt,
        className: Lt,
        face: Dt
      } = tt;
      const dt = (0, St.useRef)(null);
      return (0, St.useLayoutEffect)((() => {
        Dt && dt.current && (0, xr.n)(dt.current, Dt)
      }), [Dt]), (0, Qt.jsxs)("div", {
        className: Yt()("TouchKeyHit", `TouchSlot${Bt}`, Lt, {
          HudPreviewGhost: gt.has(rt)
        }),
        ...Ur(rt),
        children: [Dt && (0, Qt.jsx)("div", {
          ref: dt,
          className: Yt()("TouchKey", {
            Labelled: Dt.classList.contains("Labelled")
          })
        }), !Dt && (0, Qt.jsxs)("div", {
          className: Yt()("TouchKey", {
            Labelled: void 0 !== Nt
          }),
          children: [kt && (0, Qt.jsx)(st.b, {
            name: kt
          }), void 0 !== Nt && (0, Qt.jsx)("span", {
            className: "TouchKeyLabel",
            children: Nt
          })]
        })]
      })
    }

    function ir(tt) {
      let {
        item: rt,
        selected: Bt
      } = tt;
      const kt = (0, St.useRef)(null);
      return (0, St.useLayoutEffect)((() => {
        kt.current && (0, xr.n)(kt.current, rt)
      }), [rt]), (0, Qt.jsx)("div", {
        ref: kt,
        className: Yt()("InvenItem", {
          Selected: Bt
        })
      })
    }
    const Wr = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function fr(tt) {
      let {
        id: rt,
        hidden: Bt,
        parked: kt,
        unslotted: St
      } = tt;
      return (0, Qt.jsx)("div", {
        className: Yt()("TopRightIcon", Lr.t[rt], {
          HudPreviewGhost: Bt.has(rt),
          [gr.e]: void 0 !== kt,
          [gr.i]: St
        }),
        style: void 0 === kt ? void 0 : {
          "--parked": kt
        },
        children: (0, Qt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Ur(rt),
          children: (0, Qt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Qt.jsx)(st.b, {
              name: Wr[rt]
            })
          })
        })
      })
    }

    function Kr(tt) {
      let {
        portraitPhone: rt,
        hidden: Bt,
        moved: kt
      } = tt;
      const St = [...Pt.O].reverse(),
        Nt = St.filter((tt => Bt.has(tt) && !kt.has(tt))),
        gt = (0, nr.d)();
      return (0, Qt.jsx)("div", {
        className: Yt()("TopRightIcons TouchInGame", {
          Column: rt
        }),
        children: St.map((tt => {
          const rt = Nt.indexOf(tt);
          return [(0, Qt.jsx)(fr, {
            id: tt,
            hidden: Bt,
            parked: rt < 0 ? void 0 : rt,
            unslotted: Bt.has(tt) && kt.has(tt)
          }, tt), "settings" === tt && gt && (0, Qt.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Qt.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Qt.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Qt.jsx)(st.b, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function Zr(tt) {
      let {
        social: rt,
        hidden: Bt,
        moved: kt
      } = tt;
      const St = Pt.cb.filter((tt => rt || "social" !== tt)),
        Nt = St.filter((tt => Bt.has(tt) && !kt.has(tt)));
      return (0, Qt.jsx)("div", {
        className: "LeftMenuButtons",
        ...Ur("menuRow"),
        children: St.map((tt => {
          const rt = Nt.indexOf(tt);
          return (0, Qt.jsxs)("div", {
            className: Yt()("SecondaryButton LeftMenuButton", Lr.t[tt], {
              HudPreviewGhost: Bt.has(tt),
              [gr.e]: rt >= 0
            }),
            style: rt < 0 ? void 0 : {
              "--parked": rt
            },
            ...Ur(tt),
            children: ["settings" === tt && (0, Qt.jsx)(dr.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== tt && (0, Qt.jsx)(st.b, {
              name: Wr[tt]
            })]
          }, tt)
        }))
      })
    }

    function Xr() {
      return (0, Qt.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Qt.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Qt.jsx)("div", {
            className: "SocialBar",
            children: (0, Qt.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Qt.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Qt.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Qt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Qt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Qt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Qt.jsx)(st.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Qt.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Qt.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Qt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Qt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Qt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Qt.jsx)(st.b, {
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
    const Qr = [{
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

    function wr(tt) {
      let {
        ghost: rt
      } = tt;
      const {
        t: Bt
      } = (0, kt.B)();
      return (0, Qt.jsx)("div", {
        className: Yt()("EffectInfosWrapper", {
          HudPreviewGhost: rt
        }),
        ...Ur("effects"),
        children: Qr.map((tt => {
          let {
            icon: rt,
            labelKey: kt,
            level: St,
            leftMs: Nt
          } = tt;
          return (0, Qt.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Qt.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Qt.jsx)(st.b, {
                name: rt
              })
            }), (0, Qt.jsxs)("div", {
              className: Yt()("EffectInfoRightSide", {
                Untimed: null === Nt
              }),
              children: [(0, Qt.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Qt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Bt(kt)
                }), St > 1 && (0, Qt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Dr.B)(St)
                })]
              }), null !== Nt && (0, Qt.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Dr.Q)(Nt)
              })]
            })]
          }, kt)
        }))
      })
    }
    var hr = Bt(7017),
      Or = Bt(6755);
    const jr = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Pr = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      cr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      br = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function mr(tt) {
      let {
        presence: rt,
        portraitPhone: Bt,
        hidden: St,
        actionButtons: Nt,
        joystickFixed: gt,
        keysAbove: Lt,
        auraBar: dt,
        moved: xt,
        newHud: Ut = !1
      } = tt;
      const {
        t: Mt
      } = (0, kt.B)(), {
        faces: it,
        items: Wt
      } = rt, ft = tt => ({
        HudPreviewGhost: (0, Tt.H)(tt, Ut).some((tt => St.has(tt)))
      }), Kt = (0, Qt.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Qt.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Qt.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Qt.jsx)("div", {
          className: "InGameHeaderGameName",
          children: Mt("hudLayout:previewGameName")
        })]
      });
      return (0, Qt.jsxs)("div", {
        className: Yt()("InGameUi HudPreviewInGameUi", {
          [hr.b]: Ut
        }),
        children: [Ut && (0, Qt.jsxs)("div", {
          className: Or.k,
          children: [Kt, (0, Qt.jsx)(Zr, {
            social: nt.featureFlags.useSocialFeatures,
            hidden: St,
            moved: xt
          })]
        }), !Ut && (0, Qt.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: Kt
        }), (0, Qt.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Qt.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Qt.jsxs)("div", {
              className: Yt()("Chat", {
                MinTouchText: Ut
              }),
              children: [(0, Qt.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Mt("hudLayout:previewChatLine"), Mt("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Mt("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((tt => (0, Qt.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Qt.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Qt.jsx)("div", {
                      className: "IndividualText",
                      children: tt
                    })
                  })
                }, tt)))
              }), !Ut && (0, Qt.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Qt.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Yt()("ChatIconWrapper SmallTextLight", ft("chat")),
                  ...Ur("chat"),
                  children: (0, Qt.jsx)(st.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Qt.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Qt.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Yt()("QuickChatIconWrapper SmallTextLight", ft("quickChat")),
                    ...Ur("quickChat"),
                    children: (0, Qt.jsx)(st.b, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !Ut && (0, Qt.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Qt.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Qt.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Qt.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Ur("menu"),
                children: (0, Qt.jsx)(Kr, {
                  portraitPhone: Bt,
                  hidden: St,
                  moved: xt
                })
              })
            }), nt.featureFlags.useSocialFeatures && (0, Qt.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Qt.jsx)(Xr, {})
            })]
          })
        }), (0, Qt.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Qt.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Qt.jsxs)("div", {
            className: "TouchInteractKey",
            ...Ur("interact"),
            children: [(0, Qt.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Qt.jsx)(st.b, {
                name: "hand-back-point-up"
              })
            }), (0, Qt.jsx)("div", {
              children: Mt("hudLayout:previewInteract")
            })]
          })
        }), (0, Qt.jsx)("div", {
          className: "BottomCentre",
          children: (0, Qt.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Qt.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Qt.jsx)(wr, {
                ghost: St.has("effects")
              })
            }), (0, Qt.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Qt.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Ur("hotbar"),
                children: (0, Qt.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Qt.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Qt.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Qt.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Qt.jsx)(st.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), dt && (0, Qt.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Qt.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Qt.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Yr.e)("glint"),
                    alt: ""
                  }), (0, Qt.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Qt.jsx)(Dt.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Qt.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Qt.jsx)("div", {
                className: "HotBarRow",
                children: (0, Qt.jsx)("div", {
                  className: Yt()("HotBarContainer Touch", {
                    KeysAbove: Lt
                  }),
                  children: (0, Qt.jsxs)("div", {
                    className: "HotBar",
                    ...Ur("hotbar"),
                    children: [(0, Qt.jsxs)("div", {
                      className: Yt()("TouchInventoryKeys", {
                        NoAuraBar: !dt
                      }),
                      children: [(0, Qt.jsx)("div", {
                        className: Yt()("TouchInventoryKey ShopKey", ft("shop"), {
                          Hidden: !rt.shop
                        }),
                        ...Ur("shop"),
                        children: (0, Qt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Qt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Qt.jsx)(st.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Qt.jsx)("div", {
                        className: Yt()("TouchInventoryKey BagKey", ft("bag"), {
                          Hidden: !rt.bag
                        }),
                        ...Ur("bag"),
                        children: (0, Qt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Qt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Qt.jsx)(st.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Qt.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Wt && Wt.map(((tt, rt) => (0, Qt.jsx)(ir, {
                        item: tt,
                        selected: tt.classList.contains("Selected")
                      }, rt))), null === Wt && cr.map((tt => {
                        const rt = br[tt];
                        return (0, Qt.jsx)("div", {
                          className: Yt()("InvenItem", {
                            Selected: 0 === tt
                          }),
                          children: rt && (0, Qt.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Qt.jsx)(st.b, {
                              name: rt
                            })
                          })
                        }, tt)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Qt.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Qt.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== it && xr.j.map((tt => {
                  const rt = it[tt];
                  return !rt && "U" === tt && Nt && it.A ? (0, Qt.jsx)(Mr, {
                    id: "use",
                    slot: tt,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: St
                  }, tt) : rt && (0, Qt.jsx)(Mr, {
                    id: xr.g[tt],
                    slot: tt,
                    face: rt,
                    className: jr[tt],
                    hidden: St
                  }, tt)
                })), (0, xr.v)(rt, Nt).map((tt => (0, Qt.jsx)(Mr, {
                  id: xr.g[tt],
                  slot: tt,
                  icon: Pr[tt].icon,
                  label: Mt(Pr[tt].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: St
                }, tt))), null === it && (0, Qt.jsxs)(Qt.Fragment, {
                  children: [(0, Qt.jsx)(Mr, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: St
                  }), (0, Qt.jsx)(Mr, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: St
                  }), Nt && (0, Qt.jsxs)(Qt.Fragment, {
                    children: [(0, Qt.jsx)(Mr, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: St
                    }), (0, Qt.jsx)(Mr, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: St
                    })]
                  }), (0, xr.m)(Nt).map((tt => (0, Qt.jsx)(Mr, {
                    id: xr.g[tt],
                    slot: tt,
                    icon: Pr[tt].icon,
                    label: Mt(Pr[tt].labelKey),
                    hidden: St
                  }, tt))), (0, Qt.jsx)(Mr, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: St
                  }), (0, Qt.jsx)(Mr, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: St
                  }), (0, Qt.jsx)(Mr, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: St
                  })]
                })]
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Qt.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Qt.jsxs)("div", {
              className: Yt()("Joystick Resting HudPreviewJoystick", {
                Floating: !gt
              }),
              ...Ur("joystick"),
              children: [(0, Qt.jsx)("div", {
                className: "JoystickBase"
              }), (0, Qt.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), rt.sprint && (0, Qt.jsx)("div", {
            className: Yt()("TouchSprintHit", ft("sprint"), {
              AtHome: !gt
            }),
            ...Ur("sprint"),
            children: (0, Qt.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Qt.jsx)(st.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var yr = Bt(1357),
      Fr = Bt(7009),
      pr = Bt(7024);
    const ar = "HudPreviewDoc",
      sr = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Cr = new Set([ar, ...Object.values(sr), ...Object.values(pr.c)]),
      Vr = new Set(Pt.E.map(Lr.E)),
      Tr = new Set(Lr.i),
      ur = 'style, link[rel="stylesheet"]';

    function Jr(tt, rt, Bt, kt) {
      const St = new Map,
        Nt = new Set,
        gt = new URL(tt.baseURI).origin,
        Lt = rt => {
          var Bt;
          if ("LINK" !== rt.nodeName) return !0;
          const kt = null === (Bt = rt.getAttribute("href")) || void 0 === Bt ? void 0 : Bt.trim();
          if (!kt) return !1;
          try {
            return new URL(kt, tt.baseURI).origin === gt
          } catch {
            return !1
          }
        };
      let Yt = null;
      const Dt = () => {
          Yt !== (0 === Nt.size) && (Yt = 0 === Nt.size, null === kt || void 0 === kt || kt(Yt))
        },
        dt = tt => {
          const rt = tt.cloneNode(!0);
          if ("LINK" === rt.tagName) {
            Nt.add(rt);
            const tt = () => {
              Nt.delete(rt), Dt()
            };
            rt.addEventListener("load", tt), rt.addEventListener("error", tt), Bt && rt.addEventListener("load", Bt)
          }
          return rt
        },
        xt = () => {
          const kt = function(tt) {
              const rt = [...tt.body.children].filter((tt => tt.matches(ur)));
              return [...tt.head.querySelectorAll(ur), ...rt]
            }(tt).filter(Lt),
            gt = new Set(kt);
          for (const [tt, rt] of St) gt.has(tt) || (rt.remove(), St.delete(tt), Nt.delete(rt));
          let Yt = null;
          for (let tt = kt.length - 1; tt >= 0; tt--) {
            const Nt = kt[tt];
            let gt = St.get(Nt);
            gt ? "STYLE" === Nt.tagName && gt.textContent !== Nt.textContent && (gt.textContent = Nt.textContent, null === Bt || void 0 === Bt || Bt()) : (gt = dt(Nt), St.set(Nt, gt), rt.head.insertBefore(gt, Yt)), Yt = gt
          }
          Dt()
        };
      xt();
      const nt = new MutationObserver(xt);
      return nt.observe(tt.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), nt.observe(tt.body, {
        childList: !0
      }), () => {
        nt.disconnect()
      }
    }

    function Ar(tt, rt, Bt) {
      const kt = [...tt.documentElement.classList].filter((tt => !Cr.has(tt) && !Tr.has(tt))),
        St = [...rt.documentElement.classList].filter((tt => Tr.has(tt))),
        Nt = [ar, sr.hotbar, sr.hasShop, sr.hasBag, ...Object.values(pr.c)];
      "above" === Bt ? Nt.push(sr.keysAbove) : "bagOnly" === Bt && Nt.push(sr.bagOnly), rt.documentElement.className = [...kt, ...Nt, ...St].join(" ")
    }
    const qr = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      zr = Object.values(pr.d);

    function lr(tt, rt, Bt, kt, St) {
      let Nt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const gt = (0, Pt.G)(Bt, kt, "joystick"),
        Lt = (0, Lr.G)((0, Lr.P)(Bt, kt, St), kt),
        Yt = Lt.classes.filter((tt => !Vr.has(tt))),
        Dt = rt.documentElement,
        dt = Bt.hudLayouts[kt].hudSafe,
        xt = (0, Lr.L)(dt, window.innerWidth, window.innerHeight, or(), dt ? (0, Lr.R)(rt) : 0);
      (0, Lr.U)({
        ...Lt,
        classes: Yt
      }, {
        vars: Dt,
        safe: Dt,
        classes: Dt
      }), Dt.style.setProperty("--preview-joystick-shift-left", `${xt[3]}px`), Dt.style.setProperty("--preview-joystick-shift-bottom", `${xt[2]}px`), Dt.style.setProperty("--preview-joystick-scale", String(gt[2])), (0, Fr.e)(Dt, rt, Bt, kt, Nt);
      for (const nt of qr) Dt.style.setProperty(nt, tt.documentElement.style.getPropertyValue(nt) || "0px");
      for (const nt of zr) Dt.style.setProperty(nt, tt.documentElement.style.getPropertyValue(nt))
    }

    function or() {
      return (0, Lr.O)(xt.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function er(tt) {
      return (0, Lr.z)(or(), (0, Lr.R)(tt))
    }

    function Hr(tt, rt, Bt) {
      const kt = tt.documentElement.style,
        St = (0, Lr.N)(rt),
        Nt = kt.getPropertyValue(St);
      try {
        return Bt((tt => {
          kt.setProperty(St, String(tt))
        }))
      } finally {
        "" === Nt ? kt.removeProperty(St) : kt.setProperty(St, Nt)
      }
    }

    function vr(tt, rt) {
      const [Bt, kt] = Hr(tt, "hotbar", (rt => {
        const Bt = Bt => {
          var kt, St;
          return rt(Bt), null !== (kt = null === (St = tt.querySelector(".HotBarGameItemsContainer")) || void 0 === St ? void 0 : St.getBoundingClientRect().width) && void 0 !== kt ? kt : 0
        };
        return [Bt(1), Bt(Pt.j)]
      }));
      return Bt <= 0 ? Pt.j : Math.min(Pt.j, Math.max(1, Math.floor(kt / Bt / rt + 1e-6) * rt))
    }
    const Ir = 3,
      Gr = .5,
      Rr = tt => tt.right - tt.left;
    const Er = (tt, rt) => Math.abs((0, It.c)(tt).x - (0, It.c)(rt).x) + Math.abs((0, It.c)(tt).y - (0, It.c)(rt).y) + Math.abs(Rr(tt) - Rr(rt));

    function tB(tt, rt, Bt, kt, St) {
      let {
        canKeep: Nt = () => !0,
        passes: gt = Ir,
        before: Lt
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Yt = rt.hudLayouts[Bt].hudLocked.filter(Nt);
      if (0 === Yt.length) return rt;
      const Dt = [...Tt.e].filter((kt => !Yt.includes(kt) && (0, Pt.G)(tt, Bt, kt).join() === (0, Pt.G)(rt, Bt, kt).join())),
        dt = tt => {
          const rt = (0, It.C)(Dt.flatMap((rt => tt[rt] ? [tt[rt]] : [])));
          return {
            ...tt,
            cluster: null !== rt && void 0 !== rt ? rt : void 0
          }
        };
      let xt = null;
      const nt = tt => {
          xt = tt;
          const rt = St(tt);
          return rt && {
            ...rt,
            boxes: dt(rt.boxes)
          }
        },
        Ut = Lt ? {
          ...Lt,
          boxes: dt(Lt.boxes)
        } : nt(tt),
        Mt = Ut && nt(rt);
      if (!Ut || !Mt) return rt;
      const it = Ut.boxes;
      let Wt = Mt.boxes;
      const ft = Ut.keysAbove !== Mt.keysAbove,
        Kt = ft || Boolean(Ut.shopAlone) !== Boolean(Mt.shopAlone),
        Zt = new Set(Yt.filter((tt => !(0, Tt.z)(tt) || !("bag" === tt ? ft : Kt))));
      let Xt = rt;
      for (let ht = 0; ht < gt && Zt.size > 0; ht++) {
        var Qt, wt;
        const tt = new Map;
        for (const rt of Zt) {
          const St = it[rt],
            Nt = Wt[rt],
            gt = St && Nt ? rB((0, Pt.G)(Xt, Bt, rt), St, Nt, kt) : null;
          gt ? tt.set(rt, gt) : Zt.delete(rt)
        }
        if (0 === tt.size) break;
        let St = Xt;
        for (const [rt, kt] of tt) St = (0, Pt.Eb)(St, Bt, rt, kt);
        const Nt = null === (Qt = nt(St)) || void 0 === Qt ? void 0 : Qt.boxes;
        if (!Nt) return rt;
        let gt = Xt;
        for (const [rt, kt] of tt) {
          const tt = Nt[rt];
          tt && Er(it[rt], tt) < Er(it[rt], Wt[rt]) - Gr ? gt = (0, Pt.Eb)(gt, Bt, rt, kt) : Zt.delete(rt)
        }
        if (gt === Xt) break;
        const Lt = [...tt.keys()].every((tt => Zt.has(tt)));
        Xt = Lt ? St : gt;
        const Yt = Lt ? Nt : null === (wt = nt(Xt)) || void 0 === wt ? void 0 : wt.boxes;
        if (!Yt) return rt;
        Wt = Yt
      }
      return xt !== Xt && St(Xt), Xt
    }

    function rB(tt, rt, Bt, kt) {
      let [St, Nt, gt] = tt;
      const Lt = {};
      Rr(Bt) > 0 && Math.abs(Rr(rt) - Rr(Bt)) > Gr && (Lt.scale = Math.max(Pt.k, Math.min(Pt.j, gt * Rr(rt) / Rr(Bt))));
      const Yt = (0, It.c)(rt).x - (0, It.c)(Bt).x,
        Dt = (0, It.c)(rt).y - (0, It.c)(Bt).y;
      return (Math.abs(Yt) > Gr || Math.abs(Dt) > Gr) && (Lt.dx = St + Yt / kt.width, Lt.dy = Nt + Dt / kt.height), void 0 === Lt.scale && void 0 === Lt.dx ? null : Lt
    }
    const BB = 40,
      kB = 5,
      SB = 6,
      NB = BB / 2,
      gB = 8;
    let LB = 0;

    function YB() {
      return LB > 0
    }
    const DB = tt => 0 === tt.dx && 0 === tt.dy,
      dB = .001,
      xB = tt => Math.abs(tt.dx) >= 5e-4 || Math.abs(tt.dy) >= 5e-4 ? tt : {
        dx: tt.dx,
        dy: tt.dy < 0 ? -.001 : dB
      };

    function nB(tt) {
      let {
        preview: rt,
        stageRef: Bt,
        ringRef: kt,
        centreLineRef: Nt,
        snapCentre: gt,
        ready: Lt,
        measure: Yt,
        k: Dt,
        viewport: dt,
        boxes: xt,
        pieces: nt,
        selected: Ut,
        insets: Mt,
        layout: it,
        canMove: Wt,
        onSelect: ft,
        onMove: Kt,
        newHud: Zt = !1
      } = tt;
      const Xt = (0, St.useRef)(null),
        Qt = (0, St.useCallback)((() => null !== Xt.current), []),
        wt = (tt, rt) => {
          if (!rt) return null;
          const Bt = (0, It.c)(tt.origin),
            kt = (0, It.c)(rt),
            St = (tt.to.dx - tt.from.dx) * dt.width,
            Nt = (tt.to.dy - tt.from.dy) * dt.height,
            gt = rt.right - rt.left,
            Lt = rt.bottom - rt.top;
          return {
            skew: {
              x: kt.x - Bt.x - St,
              y: kt.y - Bt.y - Nt
            },
            box: {
              left: Bt.x - gt / 2,
              top: Bt.y - Lt / 2,
              right: Bt.x + gt / 2,
              bottom: Bt.y + Lt / 2
            }
          }
        },
        ht = (tt, Bt) => {
          var St;
          const gt = Xt.current;
          if (!gt || gt.pointerId !== tt.pointerId) return;
          Xt.current = null, null === (St = Nt.current) || void 0 === St || St.classList.remove("Shown", "Snapped");
          const Lt = kt.current;
          if (Lt && null !== gt.ringStyle && Lt.setAttribute("style", gt.ringStyle), Bt && gt.moved) {
            const tt = DB(gt.to) ? null : Yt(gt.id),
              rt = tt ? (0, It.A)(tt, (0, It.x)(dt.width, dt.height, Mt)) : {
                x: 0,
                y: 0
              },
              Bt = {
                dx: gt.to.dx + rt.x / dt.width,
                dy: gt.to.dy + rt.y / dt.height
              },
              kt = DB(gt.to) ? Bt : xB(Bt);
            Kt(gt.id, kt.dx, kt.dy)
          } else rt(gt.id, null), Bt && gt.tapPick && ft(gt.tapPick)
        };
      return {
        busy: Qt,
        handlers: {
          onPointerDown: tt => {
            var rt;
            if (!Lt || Xt.current || !tt.target.closest(".HudPreviewHandle")) return;
            const kt = Bt.current.getBoundingClientRect(),
              St = {
                x: (tt.clientX - kt.left) / Dt,
                y: (tt.clientY - kt.top) / Dt
              },
              Nt = (0, It.v)(St, nt, BB / Dt),
              gt = null !== Ut ? Tt.o.get(Ut) : void 0,
              Yt = void 0 !== gt && null !== (0, It.v)(St, nt.filter((tt => {
                let {
                  id: rt
                } = tt;
                return gt.has(rt)
              })), BB / Dt),
              dt = null !== Ut && (0, Pt.ab)(Ut) ? xt[Ut] : void 0,
              Mt = void 0 !== dt && (0, It.e)(dt, St) && (Nt === Ut || null !== Nt && (0, gr.A)(Nt, it.hudElements[Nt], Zt)),
              Kt = Yt || Mt ? Ut : null,
              Qt = null !== Kt,
              wt = null !== Kt && void 0 !== Kt ? Kt : Nt;
            if (!wt) return;
            if (function(tt) {
                LB++;
                const rt = Bt => {
                  Bt.pointerId === tt && (LB = Math.max(0, LB - 1), window.removeEventListener("pointerup", rt, !0), window.removeEventListener("pointercancel", rt, !0))
                };
                window.addEventListener("pointerup", rt, !0), window.addEventListener("pointercancel", rt, !0)
              }(tt.pointerId), !Wt(wt)) return void ft(Qt && Nt ? Nt : wt);
            ft(wt);
            const [ht, Ot] = null !== (rt = it.hudElements[wt]) && void 0 !== rt ? rt : [0, 0], jt = {
              dx: ht,
              dy: Ot
            }, ct = {
              skew: {
                x: 0,
                y: 0
              },
              box: xt[wt]
            };
            Xt.current = {
              id: wt,
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startY: tt.clientY,
              origin: xt[wt],
              from: jt,
              to: jt,
              moved: !1,
              home: DB(jt) ? {
                centre: (0, It.c)(xt[wt]),
                anchor: ct
              } : null,
              away: DB(jt) ? null : ct,
              anchor: ct,
              ringStyle: null,
              tapPick: Qt ? Nt : null
            }, tt.currentTarget.setPointerCapture(tt.pointerId)
          },
          onPointerMove: tt => {
            const Bt = Xt.current;
            if (!Bt || Bt.pointerId !== tt.pointerId) return;
            const St = tt.clientX - Bt.startX,
              Lt = tt.clientY - Bt.startY;
            if (!Bt.moved && Math.hypot(St, Lt) < kB) return;
            const xt = !Bt.moved;
            var nt, Ut;
            (Bt.moved = !0, xt) && (Bt.ringStyle = null !== (nt = null === (Ut = kt.current) || void 0 === Ut ? void 0 : Ut.getAttribute("style")) && void 0 !== nt ? nt : null);
            const it = (0, It.x)(dt.width, dt.height, Mt);
            if (!Bt.home) {
              var Wt;
              Bt.to = {
                dx: 0,
                dy: 0
              }, rt(Bt.id, Bt.to);
              const tt = Yt(Bt.id),
                kt = null !== (Wt = wt(Bt, tt)) && void 0 !== Wt ? Wt : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Bt.origin
                },
                St = (0, It.c)(Bt.origin);
              Bt.home = {
                centre: tt ? (0, It.c)(tt) : {
                  x: St.x - Bt.from.dx * dt.width,
                  y: St.y - Bt.from.dy * dt.height
                },
                anchor: kt
              }
            }
            const ft = Bt.home;
            let Kt = !1;
            const Qt = tt => {
                Kt = !1;
                let kt = (0, It.j)(tt.box, St / Dt, Lt / Dt, it);
                const Nt = dt.width / 2;
                if (gt && Math.abs((0, It.c)(Bt.origin).x + kt.x - Nt) <= gB / Dt) {
                  const rt = Nt - (0, It.c)(Bt.origin).x,
                    St = (0, It.j)(tt.box, rt, kt.y, it);
                  Kt = Math.abs(St.x - rt) < .01, Kt && (kt = St)
                }
                const Yt = (0, It.q)(Bt.from, kt.x - tt.skew.x, kt.y - tt.skew.y, dt.width, dt.height);
                Bt.to = xB(Yt), Bt.anchor = tt, rt(Bt.id, Bt.to)
              },
              ht = (0, It.j)(ft.anchor.box, St / Dt, Lt / Dt, it),
              Ot = Nt.current,
              jt = (0, It.c)(Bt.origin),
              ct = ((0, Pt.Y)(Bt.id, Zt) ? NB : SB) / Dt;
            if (Math.abs(jt.x + ht.x - ft.centre.x) <= ct && Math.abs(jt.y + ht.y - ft.centre.y) <= ct) Bt.to = {
              dx: 0,
              dy: 0
            }, Bt.anchor = ft.anchor, Kt = gt && Math.abs(ft.centre.x - dt.width / 2) < 1, rt(Bt.id, Bt.to);
            else if (Bt.away) Qt(Bt.away);
            else {
              var bt;
              Qt(ft.anchor), Bt.away = null !== (bt = wt(Bt, Yt(Bt.id))) && void 0 !== bt ? bt : ft.anchor, Qt(Bt.away)
            }
            null === Ot || void 0 === Ot || Ot.classList.add("Shown"), null === Ot || void 0 === Ot || Ot.classList.toggle("Snapped", Kt), (tt => {
              const rt = kt.current;
              if (rt) {
                const {
                  skew: Bt,
                  box: kt
                } = tt.anchor;
                rt.style.left = kt.left * Dt + "px", rt.style.top = kt.top * Dt + "px", rt.style.width = (kt.right - kt.left) * Dt + "px", rt.style.height = (kt.bottom - kt.top) * Dt + "px", rt.style.translate = `${((tt.to.dx-tt.from.dx)*dt.width+Bt.x)*Dt}px ${((tt.to.dy-tt.from.dy)*dt.height+Bt.y)*Dt}px`
              }
            })(Bt)
          },
          onPointerUp: tt => {
            ht(tt, !0)
          },
          onPointerCancel: tt => {
            ht(tt, !1)
          }
        }
      }
    }
    var UB = Bt(10700),
      MB = Bt(7932),
      iB = Bt(7880),
      WB = Bt(7941),
      fB = Bt(7950);
    const KB = "<!DOCTYPE html><html><head></head><body></body></html>";

    function ZB(tt) {
      return tt.map((tt => {
        let {
          id: rt,
          box: Bt
        } = tt;
        return `${rt}:${Bt.left},${Bt.top},${Bt.right},${Bt.bottom}`
      })).join(";")
    }

    function XB(tt) {
      const rt = [],
        Bt = rt => (0, Pt.Y)(rt) && !tt.documentElement.classList.contains((0, Lr.H)(rt));
      for (const Lt of tt.querySelectorAll(`[${Tt.i}]`)) {
        if (Lt.matches(".TouchInventoryKey.Hidden")) continue;
        const tt = Bt(Lt.getAttribute(Tt.i)) ? Lt.querySelector(".ScaleOnHover") : null,
          kt = (null !== tt && void 0 !== tt ? tt : Lt).getBoundingClientRect();
        (kt.width > 0 || kt.height > 0) && rt.push({
          id: Lt.getAttribute(Tt.i),
          box: (0, It.f)(kt)
        })
      }
      const kt = tt => (0, It.C)(rt.filter((rt => {
          let {
            id: Bt
          } = rt;
          return tt(Bt)
        })).map((tt => {
          let {
            box: rt
          } = tt;
          return rt
        }))),
        St = {};
      for (const Lt of new Set(rt.map((tt => tt.id)))) St[Lt] = kt((tt => tt === Lt));
      for (const [Lt, Yt] of Tt.o) {
        const tt = kt((tt => Yt.has(tt)));
        tt && (St[Lt] = tt)
      }
      const Nt = tt.querySelector(".TouchInventoryKeys"),
        gt = Nt ? (0, It.f)(Nt.getBoundingClientRect()) : null;
      return {
        boxes: St,
        pieces: rt,
        pairHome: gt
      }
    }

    function QB(tt, rt, Bt) {
      const kt = rt.right - rt.left,
        St = rt.bottom - rt.top;
      return Hr(tt, "cluster", (rt => {
        const Nt = Bt => {
            rt(Bt);
            const kt = [...tt.querySelectorAll(`[${Tt.i}]:not(.HudPreviewGhost)`)].filter((tt => Tt.e.has(tt.getAttribute(Tt.i)))).map((tt => (0, It.f)(tt.getBoundingClientRect()))),
              St = (0, It.C)(kt);
            return St ? {
              w: St.right - St.left,
              h: St.bottom - St.top
            } : null
          },
          gt = tt => !tt || tt.w <= kt && tt.h <= St,
          Lt = Nt(1),
          Yt = Nt(Pt.j);
        if (!Lt || gt(Yt)) return Pt.j;
        const Dt = (tt, rt, Bt) => rt > tt ? 1 + (Bt - tt) * (Pt.j - 1) / (rt - tt) : Pt.j;
        let dt = Math.floor(Math.min(Pt.j, Dt(Lt.w, Yt.w, kt), Dt(Lt.h, Yt.h, St)) / Bt + 1e-6) * Bt;
        for (; dt > 1 && !gt(Nt(dt));) dt = Math.round(100 * (dt - Bt)) / 100;
        return Math.max(1, dt)
      }))
    }

    function wB(tt) {
      Ar(document, tt, "ends");
      const rt = (0, fB.h)(tt);
      return Ar(document, tt, rt), (0, iB.d)(tt, {
        inGame: !1
      }), rt
    }

    function hB(tt) {
      return "above" === wB(tt)
    }

    function OB(tt) {
      const rt = tt.querySelector(".TouchInventoryKey.ShopKey");
      return null !== rt && "1" === getComputedStyle(rt).getPropertyValue("--touch-shop-above").trim()
    }

    function jB(tt, rt) {
      let {
        layout: Bt,
        orientation: kt,
        viewport: Nt,
        replicaKey: gt,
        joystickFixed: Lt,
        newHud: Yt = !1,
        busy: Dt
      } = rt;
      const [dt, xt] = (0, St.useState)(null), [nt, Ut] = (0, St.useState)({
        boxes: {},
        pieces: []
      }), [Mt, it] = (0, St.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Wt, ft] = (0, St.useState)("ends"), [Kt, Zt] = (0, St.useState)(!1), [Xt, Qt] = (0, St.useState)(!1), wt = (0, St.useCallback)((tt => {
        Zt(tt), tt && Qt(!0)
      }), []), ht = Bt.hudLayouts[kt].hudSafe;
      (0, St.useLayoutEffect)((() => function(tt, rt) {
        const Bt = tt.contentDocument;
        try {
          Bt.open(), Bt.write(KB), Bt.close()
        } catch {
          const Bt = () => {
            const kt = tt.contentDocument;
            "about:srcdoc" === (null === kt || void 0 === kt ? void 0 : kt.URL) && "complete" === kt.readyState && (tt.removeEventListener("load", Bt), rt(kt))
          };
          return tt.addEventListener("load", Bt), tt.srcdoc = KB, () => {
            tt.removeEventListener("load", Bt)
          }
        }
        return rt(Bt), () => {}
      }(tt.current, xt)), [tt]);
      const Ot = (0, St.useCallback)((() => {
          dt && ((0, gr.E)(dt), function(tt) {
            const rt = tt.querySelector(`.${Or.k}`),
              Bt = rt ? `${rt.offsetHeight}px` : "",
              kt = tt.documentElement.style;
            kt.getPropertyValue(Or.g) !== Bt && kt.setProperty(Or.g, Bt)
          }(dt), Ut(XB(dt)), it(function(tt, rt) {
            const Bt = er(tt),
              [kt, St, Nt, gt] = rt ? (0, Lr.D)(rt, window.innerWidth, window.innerHeight, Bt) : Bt;
            return {
              top: kt,
              right: St,
              bottom: Nt,
              left: gt
            }
          }(dt, ht)))
        }), [dt, ht]),
        jt = (0, St.useCallback)((() => {
          dt && ft(wB(dt))
        }), [dt]),
        Pt = (0, St.useRef)((() => {}));
      return Pt.current = () => {
        jt(), Dt() || Ot()
      }, (0, St.useLayoutEffect)((() => {
        if (dt) return Jr(document, dt, (() => {
          Pt.current()
        }), wt)
      }), [dt, wt]), (0, St.useLayoutEffect)(jt, [jt, Nt]), (0, St.useLayoutEffect)((() => {
        dt && (Ar(document, dt, Wt), lr(document, dt, Bt, kt, Lt, Yt), jt(), Ot())
      }), [dt, Bt, kt, Wt, gt, Lt, Yt, Nt, Ot, jt]), (0, St.useEffect)((() => {
        var tt;
        if (!dt) return;
        const rt = new ResizeObserver((() => {
          Dt() || Ot()
        }));
        for (const Bt of dt.querySelectorAll(`[${Tt.i}]`)) rt.observe(Bt);
        return null === (tt = dt.fonts) || void 0 === tt || tt.ready.then(Ot), () => {
          rt.disconnect()
        }
      }), [dt, Ot, Dt, gt]), {
        doc: dt,
        boxes: nt.boxes,
        pieces: nt.pieces,
        insets: Mt,
        keysAbove: "above" === Wt,
        ready: Kt,
        settled: Xt
      }
    }
    const PB = 250;

    function cB(tt) {
      var rt;
      const {
        layout: Bt,
        orientation: Nt,
        selected: gt,
        onSelect: Lt,
        onMove: Dt,
        canMove: dt,
        actionButtons: xt,
        joystickFixed: nt,
        presence: Ut,
        keyNames: Mt,
        maxHeight: Wt,
        apiRef: ft,
        newHud: Kt
      } = tt, {
        t: Zt
      } = (0, kt.B)(), Xt = function() {
        const [tt, rt] = (0, Ht.b)();
        return (0, St.useMemo)((() => ({
          width: tt,
          height: rt
        })), [tt, rt])
      }(), wt = (null !== (rt = (0, it.h)("maxAuraLevel")) && void 0 !== rt ? rt : 0) > 0, ht = Bt.hudLayouts[Nt], Ot = (0, St.useRef)(null), jt = (0, St.useRef)(null), ct = (0, St.useRef)(null), bt = (0, St.useRef)(null), mt = (0, St.useRef)(null), yt = (0, St.useRef)(null), pt = (0, vt.d)(Ot).width, Ct = pt > 0 ? (0, It.w)(pt, Xt.width, Xt.height, Wt) : 0, Vt = (0, St.useRef)((() => !1)), ut = (0, St.useCallback)((() => Vt.current()), []), Jt = `${xt}:${nt}:${wt}:${Kt}`, {
        doc: At,
        boxes: qt,
        pieces: zt,
        insets: lt,
        keysAbove: ot,
        ready: et,
        settled: Yr
      } = jB(ct, {
        layout: Bt,
        orientation: Nt,
        viewport: Xt,
        replicaKey: Jt,
        joystickFixed: nt,
        newHud: Kt,
        busy: ut
      }), Dr = (0, St.useCallback)((function(tt) {
        At && function(tt, rt, Bt, kt, St) {
          lr(document, tt, rt, Bt, kt, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === St ? hB(tt) : ("bag" !== St && "inventory" !== St && "hotbar" !== St || (0, MB.d)(tt), (0, WB.k)(tt))
        }(At, tt, Nt, nt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Kt)
      }), [At, Nt, nt, Kt]), dr = (0, St.useCallback)((tt => {
        if (!At || !Yr) return null;
        Dr(tt);
        const rt = hB(At),
          Bt = function(tt, rt) {
            let {
              boxes: Bt,
              pieces: kt,
              pairHome: St
            } = tt;
            const Nt = kt.find((tt => Tt.n.has(tt.id)));
            if (!Nt || !St) return Bt;
            const gt = (0, It.c)(St),
              Lt = rt(Nt.id),
              Yt = Rr(Nt.box) / Lt / 2,
              Dt = (Nt.box.bottom - Nt.box.top) / Lt / 2;
            return {
              ...Bt,
              inventory: {
                left: gt.x - Yt,
                top: gt.y - Dt,
                right: gt.x + Yt,
                bottom: gt.y + Dt
              }
            }
          }(XB(At), (rt => (0, Pt.G)(tt, Nt, rt)[2]));
        return {
          boxes: Bt,
          keysAbove: rt,
          shopAlone: OB(At)
        }
      }), [At, Yr, Dr, Nt]), xr = (0, St.useRef)(null), nr = (0, St.useRef)(null), Ur = (0, St.useRef)(Bt);
      Ur.current = Bt;
      const Mr = (0, St.useCallback)((() => {
        null !== xr.current && (cancelAnimationFrame(xr.current), xr.current = null)
      }), []);
      (0, St.useEffect)((() => Mr), [Bt, Mr]);
      const ir = (0, St.useRef)(-1 / 0),
        {
          lockable: Wr
        } = tt,
        fr = (0, St.useCallback)((function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Dr(tt, rt), ir.current = performance.now(), !Yr || 0 === Bt.hudLayouts[Nt].hudLocked.length) return;
          const kt = Bt;
          Mr(), xr.current = requestAnimationFrame((() => {
            var Bt;
            if (xr.current = null, Ur.current !== kt) return;
            const St = (null === (Bt = nr.current) || void 0 === Bt ? void 0 : Bt.from) === kt ? nr.current.measured : dr(kt);
            St && (nr.current = {
              from: kt,
              measured: St
            }), Dr(St ? tB(kt, tt, Nt, Xt, dr, {
              canKeep: Wr,
              passes: 1,
              before: St
            }) : tt, rt)
          }))
        }), [Dr, Yr, Bt, Nt, Xt, dr, Wr, Mr]),
        Kr = nB({
          preview: (tt, rt) => {
            rt ? fr((0, Pt.Eb)(Bt, Nt, tt, rt), tt) : (Mr(), Dr(Bt, tt))
          },
          stageRef: jt,
          ringRef: bt,
          centreLineRef: mt,
          snapCentre: Bt.hudSnapCentre,
          ready: Yr,
          measure: tt => {
            const rt = At && et ? XB(At).boxes[tt] : void 0;
            return rt && (0, It.h)(rt, Xt.width, Xt.height) ? rt : null
          },
          k: Ct,
          viewport: Xt,
          boxes: qt,
          pieces: zt,
          selected: gt,
          insets: lt,
          layout: ht,
          canMove: dt,
          onSelect: Lt,
          onMove: (tt, rt, Bt) => {
            Mr(), Dt(tt, rt, Bt)
          },
          newHud: Kt
        });
      (0, St.useLayoutEffect)((() => {
        Vt.current = Kr.busy
      }), [Kr.busy]);
      const Zr = (0, St.useRef)([]),
        Xr = (0, St.useRef)(ht.hudElements);
      (0, St.useEffect)((() => {
        for (const St of Object.keys(ht.hudElements)) {
          var tt, rt, Bt, kt;
          (null !== (tt = null === (rt = ht.hudElements[St]) || void 0 === rt ? void 0 : rt[2]) && void 0 !== tt ? tt : 1) > (null !== (Bt = null === (kt = Xr.current[St]) || void 0 === kt ? void 0 : kt[2]) && void 0 !== Bt ? Bt : 1) && dt(St) && !(0, gr.A)(St, ht.hudElements[St], Kt) && Zr.current.push(...(0, Tt.E)(St, ot, dt))
        }
        Xr.current = ht.hudElements
      }), [ht.hudElements, dt, ot, Kt]), (0, St.useEffect)((() => {
        if (!et) return;
        const tt = (0, It.x)(Xt.width, Xt.height, lt);
        for (const Bt of (0, Tt.C)(Zr.current.splice(0), qt, tt, dt)) {
          const kt = qt[Bt];
          if (!kt || Kr.busy() || !(0, It.h)(kt, Xt.width, Xt.height)) continue;
          const St = (0, It.A)(kt, tt);
          if (0 !== St.x || 0 !== St.y) {
            var rt;
            const [tt, kt] = null !== (rt = ht.hudElements[Bt]) && void 0 !== rt ? rt : [0, 0];
            Dt(Bt, tt + St.x / Xt.width, kt + St.y / Xt.height, !0)
          }
        }
      }), [qt, et]), (0, St.useImperativeHandle)(ft, (() => ({
        setScale: (tt, rt) => {
          fr((0, Pt.Eb)(Bt, Nt, tt, {
            scale: rt
          }))
        },
        setKeyStyle: tt => {
          Dr({
            ...Bt,
            ...tt
          })
        },
        keepLocks: (tt, rt) => (Mr(), tB(tt, rt, Nt, Xt, dr, {
          canKeep: Wr
        })),
        setSafe: tt => {
          const rt = (0, Lr.D)(tt, Xt.width, Xt.height, er(null !== At && void 0 !== At ? At : document));
          fr((0, Pt.Gb)(Bt, Nt, tt)), yt.current && (yt.current.style.inset = rt.map((tt => tt * Ct + "px")).join(" "))
        }
      })), [Dr, fr, dr, Mr, Wr, At, Bt, Nt, Xt, Ct]);
      const Qr = (0, Pt.v)(ht.hudElements),
        wr = gt ? qt[gt] : void 0,
        hr = gt ? (0, Tt.y)(gt, xt, Zt, Mt) : "",
        Or = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        jr = gt && wr ? function(tt, rt, Bt, kt, St, Nt, gt) {
          var Lt;
          let Yt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Dt = (rt.left + rt.right) / 2,
            dt = (rt.top + rt.bottom) / 2,
            xt = ([...Bt].reduce(((tt, rt) => tt + (Br.test(rt) ? tr : Et)), 0) * gt + rr) / St,
            nt = Rt * gt / St,
            Ut = kr / St,
            Mt = {
              Above: {
                left: Dt - xt / 2,
                top: rt.top - Ut - nt,
                right: Dt + xt / 2,
                bottom: rt.top - Ut
              },
              Below: {
                left: Dt - xt / 2,
                top: rt.bottom + Ut,
                right: Dt + xt / 2,
                bottom: rt.bottom + Ut + nt
              },
              Left: {
                left: rt.left - Ut - xt,
                top: dt - nt / 2,
                right: rt.left - Ut,
                bottom: dt + nt / 2
              },
              Right: {
                left: rt.right + Ut,
                top: dt - nt / 2,
                right: rt.right + Ut + xt,
                bottom: dt + nt / 2
              }
            },
            it = (0, Tt.p)(tt, Yt),
            Wt = kt.filter((Bt => {
              let {
                id: kt,
                box: St
              } = Bt;
              return kt !== tt && !(it.includes(kt) && Nr(St, rt))
            }));
          return null !== (Lt = Sr.find((tt => {
            const rt = Mt[tt];
            return rt.left >= 0 && rt.top >= 0 && rt.right <= Nt.width && rt.bottom <= Nt.height && !Wt.some((tt => {
              let {
                box: Bt
              } = tt;
              return (0, It.i)(rt, Bt, 0)
            }))
          }))) && void 0 !== Lt ? Lt : null
        }(gt, wr, hr, zt, Ct, Xt, Or, Kt) : null,
        Pr = gt ? (0, Gt.g)(gt, zt, ht, Kt) : [],
        cr = new Set((0, gr.x)(ht.hudElements, Kt)),
        br = Pr.join(),
        Fr = (0, St.useRef)(tt.onReady);
      Fr.current = tt.onReady, (0, St.useEffect)((() => {
        var tt;
        null === (tt = Fr.current) || void 0 === tt || tt.call(Fr, Yr)
      }), [Yr]);
      const pr = (0, St.useRef)(tt.onMeasured);
      (0, St.useLayoutEffect)((() => {
        pr.current = tt.onMeasured
      }));
      const ar = (0, St.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        sr = [ZB(zt), Xt.width, Xt.height, lt.top, lt.right, lt.bottom, lt.left, et, Jt].join("|");
      (0, St.useEffect)((() => {
        const tt = br ? br.split(",") : [],
          rt = () => {
            var rt;
            null === (rt = pr.current) || void 0 === rt || rt.call(pr, qt, tt, ar.current.caps)
          };
        let Bt;
        const kt = () => {
          const tt = Ur.current;
          if (!At || tt === ar.current.layout && sr === ar.current.input) return !1;
          const St = ir.current + PB - performance.now();
          return tt === ar.current.layout && (St > 0 || ut()) ? (Bt = setTimeout((() => {
            kt() && rt()
          }), Math.max(St, PB / 4)), !1) : (ar.current = {
            layout: tt,
            input: sr,
            caps: {
              hotbar: vr(At, Pt.m),
              cluster: QB(At, (0, It.x)(Xt.width, Xt.height, lt), Pt.m)
            }
          }, !0)
        };
        return kt(), rt(), () => {
          clearTimeout(Bt)
        }
      }), [qt, br, At, Xt, lt, sr, ut]);
      const Cr = tt => ({
        left: tt.left * Ct,
        top: tt.top * Ct,
        width: (tt.right - tt.left) * Ct,
        height: (tt.bottom - tt.top) * Ct
      });
      return (0, Qt.jsx)("div", {
        ref: Ot,
        className: "HudPreviewBox",
        style: {
          height: Xt.height * Ct
        },
        children: (0, Qt.jsxs)("div", {
          ref: jt,
          className: "HudPreviewStage",
          style: {
            width: Xt.width * Ct,
            height: Xt.height * Ct
          },
          children: [(0, Qt.jsx)("iframe", {
            ref: ct,
            className: "HudPreviewFrame",
            title: Zt("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Xt.width,
              height: Xt.height,
              transform: `scale(${Ct})`
            }
          }), At && (0, Ft.createPortal)((0, Qt.jsx)(mr, {
            presence: Ut,
            portraitPhone: (0, yr.v)(Xt.width, Xt.height),
            hidden: Qr,
            actionButtons: xt,
            joystickFixed: nt,
            keysAbove: ot,
            auraBar: wt,
            moved: cr,
            newHud: Kt
          }), At.body), (0, Qt.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Kr.handlers,
            ...UB.c,
            children: [(0, Qt.jsx)("div", {
              ref: yt,
              className: "HudPreviewSafeZone",
              style: {
                top: lt.top * Ct,
                right: lt.right * Ct,
                bottom: lt.bottom * Ct,
                left: lt.left * Ct
              }
            }), zt.map(((tt, rt) => {
              let {
                id: Bt,
                box: kt
              } = tt;
              return (0, Qt.jsx)("div", {
                className: "HudPreviewHandle",
                style: Cr((0, It.n)(kt, BB / Ct))
              }, `${Bt}:${rt}`)
            })), ht.hudLocked.filter((tt => !(0, gr.p)(tt, Kt))).map((tt => {
              const rt = qt[tt];
              return rt && (0, Qt.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: rt.right * Ct,
                  top: rt.top * Ct
                },
                children: (0, Qt.jsx)(st.b, {
                  name: "lock"
                })
              }, tt)
            })), (0, Qt.jsx)("div", {
              ref: mt,
              className: "HudPreviewCentreLine",
              style: {
                left: Xt.width / 2 * Ct
              }
            }), gt && wr && (0, Qt.jsx)("div", {
              ref: bt,
              className: Yt()("HudPreviewRing", {
                Fixed: !dt(gt),
                Overlap: Pr.length > 0
              }),
              style: Cr(wr),
              children: jr && (0, Qt.jsx)("span", {
                className: Yt()("HudPreviewRingLabel", jr),
                children: hr
              })
            })]
          })]
        })
      })
    }
    var bB = Bt(5902);
    const mB = "hudFullScreen";

    function yB(tt) {
      let {
        onClose: rt,
        onUndo: Bt,
        undoSteps: Nt,
        closePopup: gt,
        children: Lt,
        ...Dt
      } = tt;
      const {
        t: xt
      } = (0, kt.B)(), nt = (0, St.useRef)(null);
      (0, et.z)("popup", nt, rt),
      function(tt) {
        const rt = (0, St.useRef)(tt);
        rt.current = tt, (0, St.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [mB]: !0
          }, "");
          let tt = !1;
          const Bt = () => {
            tt = !0, rt.current()
          };
          return window.addEventListener("popstate", Bt), () => {
            var rt;
            window.removeEventListener("popstate", Bt), !tt && null !== (rt = window.history.state) && void 0 !== rt && rt[mB] && window.history.back()
          }
        }), [])
      }(rt), (0, St.useEffect)((() => {
        function tt(tt) {
          if ("Escape" === tt.key) {
            if (tt.stopPropagation(), tt.repeat) return;
            (null !== gt && void 0 !== gt ? gt : rt)()
          }
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [rt, gt]);
      const [Ut, Mt] = (0, St.useState)(!1), {
        onReady: it
      } = Dt, Wt = (0, St.useCallback)((tt => {
        Mt(tt), null === it || void 0 === it || it(tt)
      }), [it]), ft = (0, St.useRef)(null), Kt = (0, St.useRef)(null);
      (0, bB.b)(ft, !Ut), (0, bB.b)(Kt, !Ut);
      const Zt = (0, St.useRef)(null),
        Xt = (0, vt.d)(Zt).height;
      return (0, Ft.createPortal)((0, Qt.jsxs)("div", {
        ref: nt,
        className: Yt()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Dt.orientation
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Qt.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Qt.jsx)("div", {
              ref: ft,
              children: (0, Qt.jsx)(dt.X, {
                className: "HudEditorUndo",
                disabled: 0 === Nt,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Bt,
                children: xt("hudLayout:undo")
              })
            }), (0, Qt.jsx)(dt.g, {
              className: "HudEditorDone",
              onClick: rt,
              padDefaultFocus: !0,
              children: xt("hudLayout:done")
            })]
          }), (0, Qt.jsx)("div", {
            ref: Kt,
            className: "HudEditorScroll",
            children: Lt
          })]
        }), (0, Qt.jsx)("div", {
          ref: Zt,
          className: "HudEditorStage",
          children: Xt > 0 && (0, Qt.jsx)(cB, {
            ...Dt,
            maxHeight: Xt,
            onReady: Wt
          })
        })]
      }), document.body)
    }
    var FB = Bt(13340);
    const pB = [{
        colour: Bt(4495).d,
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
      aB = 250;

    function sB(tt) {
      let {
        colour: rt,
        previewApi: Bt,
        flushRef: Nt
      } = tt;
      const {
        t: gt
      } = (0, kt.B)(), [Lt, Yt] = (0, St.useState)(null), Dt = (0, St.useRef)(null), dt = (0, St.useRef)(), xt = (0, St.useRef)(!1), nt = (0, St.useCallback)((() => {
        clearTimeout(dt.current), null !== Dt.current && ((0, Pt.qb)(Dt.current), Dt.current = null)
      }), []);
      (0, St.useEffect)((() => nt), [nt]);
      const Ut = (0, St.useCallback)((() => {
        nt(), Yt(null)
      }), [nt]);
      return (0, St.useImperativeHandle)(Nt, (() => Ut), [Ut]), (0, Qt.jsx)(FB.d, {
        label: gt("hudLayout:keyColour"),
        value: null !== Lt && void 0 !== Lt ? Lt : rt,
        swatches: pB.map((tt => ({
          colour: tt.colour,
          label: gt(`hudLayout:keyColour_${tt.name}`)
        }))),
        customLabel: gt("hudLayout:keyColourCustom"),
        onChange: tt => {
          var rt;
          Dt.current = tt, Yt(tt), null === (rt = Bt.current) || void 0 === rt || rt.setKeyStyle({
            hudKeyColour: tt
          }), clearTimeout(dt.current), dt.current = setTimeout(Ut, aB), xt.current || (xt.current = !0, (0, Ot.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const CB = ".HudEditorScroll",
      VB = 150,
      TB = 1500;
    const uB = tt => `${Math.round(100*tt)}%`;

    function JB(tt) {
      let {
        info: rt,
        tuple: Bt,
        props: St
      } = tt;
      const {
        t: Nt
      } = (0, kt.B)();
      return (0, Qt.jsx)(Mt.i, {
        name: Nt("hudLayout:size"),
        min: Pt.k,
        max: Pt.j,
        step: Pt.m,
        initValue: Bt[2],
        disabled: St.locked.has(rt.id),
        selectableMax: St.scaleCaps[rt.id],
        cappedNote: Nt("hudLayout:sizeCapped"),
        format: uB,
        onChange: tt => {
          St.onScalePreview(rt.id, tt)
        },
        onChangeComplete: tt => {
          St.onScale(rt.id, tt)
        }
      })
    }

    function AB(tt) {
      const {
        t: rt
      } = (0, kt.B)(), {
        present: Bt,
        elements: Nt,
        selected: gt,
        onSelect: Lt,
        onHidden: Dt,
        onReset: dt,
        note: xt,
        actionButtons: nt,
        keyNames: Ut,
        locked: Mt,
        lockable: it,
        onLocked: Wt
      } = tt, {
        rowIconsOpen: ft,
        onRowIconsOpen: Kt,
        newHud: Zt = !1
      } = tt, Xt = (0, St.useRef)(null), wt = null !== gt && (ft || !(0, Pt.Y)(gt, Zt));
      return (0, St.useEffect)((() => {
        var tt;
        const rt = gt ? null === (tt = Xt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-hud-row="${gt}"]`) : null;
        if (!rt) return;
        const Bt = rt.closest(CB),
          kt = performance.now();
        let St = null;
        const Nt = () => {
            clearInterval(Yt), null === Bt || void 0 === Bt || Bt.removeEventListener("scroll", Lt)
          },
          Lt = () => {
            YB() || Nt()
          },
          Yt = setInterval((() => {
            const tt = performance.now();
            tt - kt > TB ? Nt() : YB() ? St = null : null === St ? St = tt : tt - St >= VB && (Nt(), function(tt) {
              const rt = tt.closest(CB);
              if (!rt) return;
              const {
                top: Bt,
                bottom: kt
              } = rt.getBoundingClientRect(), St = Bt + 8, Nt = kt - 8, gt = tt.getBoundingClientRect();
              gt.top < St ? rt.scrollBy({
                top: gt.top - St,
                behavior: "smooth"
              }) : gt.bottom > Nt && rt.scrollBy({
                top: Math.min(gt.bottom - Nt, gt.top - St),
                behavior: "smooth"
              })
            }(rt))
          }), 50);
        return null === Bt || void 0 === Bt || Bt.addEventListener("scroll", Lt, {
          passive: !0
        }), Nt
      }), [gt, wt]), (0, Qt.jsx)("div", {
        ref: Xt,
        className: "SettingBoxGroup HudElementList",
        children: (0, Tt.q)(Zt).filter((tt => Bt.has(tt.id) && (ft || !(0, Pt.Y)(tt.id, Zt)))).map((Bt => {
          const kt = (0, Pt.K)(Nt, Bt.id),
            St = (0, Pt.z)(Nt, Bt.id),
            Xt = Bt.id === gt,
            wt = xt(Bt.id, Xt);
          return (0, Qt.jsxs)("div", {
            "data-hud-row": Bt.id,
            className: Yt()("SettingBox HudElementRow", {
              Open: Xt,
              Hidden: St,
              Child: void 0 !== Bt.parent,
              Grandchild: (0, Tt.p)(Bt.id, Zt).length > 1
            }),
            children: [(0, Qt.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Qt.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Xt,
                onClick: () => {
                  Lt(Bt.id)
                },
                children: (0, Qt.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Tt.y)(Bt.id, nt, rt, Ut), 1 !== kt[2] && !Xt && (0, Qt.jsxs)(Qt.Fragment, {
                    children: [" ", (0, Qt.jsx)("span", {
                      className: "HudElementRowSize",
                      children: uB(kt[2])
                    })]
                  }), " ", (0, Qt.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Qt.jsx)(qt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Bt.id,
                actionButtons: nt,
                keyNames: Ut,
                locked: Mt.has(Bt.id),
                lockable: it(Bt.id),
                onLocked: Wt
              }), (0, Pt.ab)(Bt.id) && (0, Qt.jsx)(zt, {
                className: "HudElementRowIcon",
                open: ft,
                name: (0, Tt.y)(Bt.id, nt, rt, Ut),
                onToggle: Kt
              }), !(0, Pt.ab)(Bt.id) && (0, Qt.jsx)(Jt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Bt.id,
                elements: Nt,
                actionButtons: nt,
                keyNames: Ut,
                onHidden: Dt
              }), (0, Qt.jsx)(At, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Mt.has(Bt.id),
                sizeOnly: (0, gr.p)(Bt.id, Zt),
                id: Bt.id,
                elements: Nt,
                actionButtons: nt,
                keyNames: Ut,
                onReset: dt
              })]
            }), Xt && (0, Qt.jsx)(JB, {
              info: Bt,
              tuple: kt,
              props: tt
            }), wt && (0, Qt.jsx)("div", {
              className: "HudElementNote",
              children: wt
            })]
          }, Bt.id)
        }))
      })
    }
    var qB = Bt(7006);
    const zB = 2,
      lB = tt => {
        const rt = Lr.v * ("sides" === tt ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(rt / zB) * zB)
      };

    function oB(tt, rt, Bt) {
      const [kt, St, Nt, gt] = tt;
      return "sides" === rt ? [kt, Bt, Nt, Bt] : [Bt, St, Bt, gt]
    }
    const eB = [null, null, null, null],
      HB = tt => `${tt}px`;

    function vB(tt) {
      let {
        safe: rt,
        onPreview: Bt,
        onCommit: Nt
      } = tt;
      const {
        t: gt
      } = (0, kt.B)(), Lt = (0, Lr.D)(null !== rt && void 0 !== rt ? rt : eB, window.innerWidth, window.innerHeight, er(document).map(Math.round)), Yt = (0, St.useRef)(null !== rt && void 0 !== rt ? rt : eB);
      Yt.current = null !== rt && void 0 !== rt ? rt : eB;
      const Dt = tt => {
        const rt = Math.min(lB(tt), "sides" === tt ? Math.max(Lt[1], Lt[3]) : Math.max(Lt[0], Lt[2]));
        return (0, Qt.jsx)(Mt.i, {
          name: gt("sides" === tt ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: lB(tt),
          step: zB,
          initValue: rt,
          format: HB,
          onChange: rt => {
            Bt(oB(Yt.current, tt, rt))
          },
          onChangeComplete: kt => {
            if (kt === rt) return void Bt(Yt.current);
            const St = oB(Yt.current, tt, kt);
            Yt.current = St, Nt(St), (0, Ot.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: tt
            })
          }
        })
      };
      return (0, Qt.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Qt.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Qt.jsx)("div", {
            children: gt("hudLayout:safeZone")
          }), (0, Qt.jsx)(dt.X, {
            active: null === rt,
            pressed: null === rt,
            onClick: () => {
              Nt(null)
            },
            children: gt("hudLayout:safeZoneAuto")
          })]
        }), Dt("sides"), Dt("ends")]
      })
    }
    const IB = 50;
    const GB = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function RB(tt) {
      let {
        onClose: rt
      } = tt;
      const {
        t: Bt
      } = (0, kt.B)(), Nt = (0, Pt.Cb)(), {
        clientEscMenuOptions: gt
      } = (0, xt.j)(["clientEscMenuOptions"]), Lt = (0, ct.g)(), Yt = gt.experimentalNewHud, Dt = Nt.hudLayouts[Lt], [nt, Ut] = (0, St.useState)(null), {
        rowIconsOpen: it,
        onRowIconsOpen: Wt,
        select: ft
      } = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [kt, Nt] = (0, St.useState)((() => (0, Pt.ib)(Bt).some((rt => void 0 !== tt.hudElements[rt] || tt.hudLocked.includes(rt))))), gt = (0, St.useCallback)((tt => {
          rt(tt), (0, Pt.Y)(tt, Bt) && Nt(!0)
        }), [rt, Bt]);
        return {
          rowIconsOpen: kt,
          onRowIconsOpen: Nt,
          select: gt
        }
      }(Dt, Ut, Yt), [Kt, Zt] = (0, St.useState)([]), [Xt, wt] = (0, St.useState)(null), [ht, jt] = function() {
        const [tt, rt] = (0, St.useState)({}), Bt = (0, St.useCallback)((tt => {
          rt((rt => [...new Set([...Object.keys(rt), ...Object.keys(tt)])].every((Bt => rt[Bt] === tt[Bt])) ? rt : tt))
        }), []);
        return [tt, Bt]
      }(), bt = (0, St.useCallback)(((tt, rt, Bt) => {
        Zt(rt), jt(Bt);
        const kt = Object.keys(tt);
        wt((tt => (null === tt || void 0 === tt ? void 0 : tt.size) === kt.length && kt.every((rt => tt.has(rt))) ? tt : new Set(kt)))
      }), [jt]), {
        gameState: mt
      } = (0, xt.j)(["gameState"]), [yt] = (0, St.useState)((() => "inGame" === mt ? (0, xr.z)(document) : xr.c)), Ft = (0, St.useRef)(null), pt = (0, qB.n)(gt.joystickMode), Ct = gt.touchActionButtons, Vt = (0, St.useMemo)((() => (0, xr.w)(yt, Ct)), [yt, Ct]), ut = (0, St.useMemo)((() => new Set((0, xr.v)(yt, Ct).map((tt => xr.g[tt])))), [yt, Ct]);
      (0, St.useEffect)((() => {
        (0, Ot.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const Jt = function(tt, rt) {
          const Bt = (0, St.useRef)([]),
            kt = (0, St.useRef)(tt),
            [Nt, gt] = (0, St.useState)(0),
            Lt = (0, St.useCallback)((tt => {
              tt !== kt.current && (Bt.current.push(kt.current), Bt.current.length > IB && Bt.current.shift(), kt.current = tt, gt(Bt.current.length))
            }), []);
          (0, St.useEffect)((() => {
            Lt((0, Pt.r)())
          }), [tt, Lt]), (0, St.useEffect)((() => {
            Bt.current = [], gt(0)
          }), [rt]);
          const Yt = (0, St.useCallback)((tt => {
            Lt((0, Pt.r)()), tt() && (kt.current = (0, Pt.r)())
          }), [Lt]);
          return {
            steps: Nt,
            onUndo: (0, St.useCallback)((() => {
              Lt((0, Pt.r)());
              const tt = Bt.current.pop();
              gt(Bt.current.length), tt && Yt((() => (0, Pt.xb)(tt)))
            }), [Lt, Yt]),
            amend: Yt
          }
        }(Nt, Lt),
        At = (0, St.useRef)(null),
        [qt, zt] = (0, St.useState)(!1),
        lt = (0, St.useCallback)((() => {
          zt(!1)
        }), []),
        et = (0, St.useMemo)((() => new Set(Dt.hudLocked.filter((tt => !(0, gr.p)(tt, Yt))))), [Dt.hudLocked, Yt]),
        Ht = tt => {
          var rt, Bt;
          const kt = (0, Pt.r)(),
            St = tt(kt);
          return (0, Pt.xb)(null !== (rt = null === (Bt = Ft.current) || void 0 === Bt ? void 0 : Bt.keepLocks(kt, St)) && void 0 !== rt ? rt : St)
        },
        vt = (tt, rt) => Ht((Bt => (0, Pt.Eb)(Bt, Lt, tt, rt))),
        It = tt => ("joystick" !== tt || pt) && !(0, gr.A)(tt, Dt.hudElements[tt], Yt),
        Gt = tt => ("joystick" !== tt || pt) && !et.has(tt) && !(0, gr.p)(tt, Yt),
        Rt = new Set((0, Tt.q)(Yt).map((tt => tt.id)).filter((tt => {
          const rt = Pt.D[tt].hiddenByDefault && !(0, xr.r)(yt, tt);
          return null === Xt || Xt.has(tt) || (0, Pt.z)(Dt.hudElements, tt) && !rt
        }))),
        Et = {
          present: Rt,
          actionButtons: Ct,
          keyNames: Vt,
          scaleCaps: ht,
          elements: Dt.hudElements,
          selected: nt,
          onSelect: ft,
          rowIconsOpen: it,
          onRowIconsOpen: Wt,
          newHud: Yt,
          onScalePreview: (tt, rt) => {
            var Bt;
            null === (Bt = Ft.current) || void 0 === Bt || Bt.setScale(tt, rt)
          },
          onScale: (tt, rt) => {
            vt(tt, {
              scale: rt
            }), (0, Ot.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${tt}`
            })
          },
          onHidden: (tt, rt) => {
            vt(tt, {
              hidden: rt
            }), (0, Ot.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${rt?"hide":"show"}:${tt}`
            })
          },
          onReset: tt => {
            vt(tt, (0, gr.p)(tt, Yt) ? {
              scale: 1
            } : Pt.d)
          },
          locked: et,
          lockable: It,
          onLocked: (tt, rt) => {
            Ht((Bt => (0, Pt.Fb)(Bt, Lt, tt, rt)))
          },
          note: (tt, rt) => {
            const kt = rt && Kt.length > 0 ? (0, Qt.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Qt.jsx)(st.b, {
                name: "triangle-exclamation"
              }), Bt("hudLayout:overlapsNote", {
                names: (0, Tt.u)(Kt, Ct, Bt, Vt)
              })]
            }) : null;
            if (rt && function(tt, rt) {
                return "joystick" === tt && !rt
              }(tt, pt)) return (0, Qt.jsxs)(Qt.Fragment, {
              children: [kt, (0, Qt.jsx)("span", {
                children: Bt("hudLayout:floatingJoystickNote")
              }), (0, Qt.jsx)(ot, {})]
            });
            if (kt) return kt;
            const St = rt && et.has(tt) ? Bt("hudLayout:lockedNote") : null,
              Nt = rt && ut.has(tt) ? Bt("hudLayout:contextSlotNote") : null;
            if (St || Nt) return (0, Qt.jsxs)(Qt.Fragment, {
              children: [St && (0, Qt.jsx)("span", {
                children: St
              }), Nt && (0, Qt.jsx)("span", {
                children: Nt
              })]
            });
            if (rt && (0, gr.A)(tt, Dt.hudElements[tt], Yt) && Gt(tt)) return Bt("hudLayout:rowIconNote");
            const gt = (0, gr.p)(tt, Yt) ? "hudLayout:menuKeyNote" : GB[tt];
            return rt && gt ? Bt(gt) : (0, Tt.z)(tt) && (0, Pt.z)(Dt.hudElements, tt) ? Bt("hudLayout:inventoryHiddenNote", {
              name: (0, Tt.y)(tt, Ct, Bt, Vt)
            }) : null
          }
        };
      return (0, Qt.jsxs)(yB, {
        layout: Nt,
        orientation: Lt,
        selected: nt,
        onSelect: ft,
        onMove: function(tt, rt, Bt) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? Jt.amend((() => vt(tt, {
            dx: rt,
            dy: Bt
          }))) : (vt(tt, {
            dx: rt,
            dy: Bt
          }), (0, Ot.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${tt}`
          }))
        },
        canMove: Gt,
        actionButtons: Ct,
        joystickFixed: pt,
        presence: yt,
        keyNames: Vt,
        apiRef: Ft,
        onMeasured: bt,
        lockable: It,
        newHud: Yt,
        onClose: rt,
        onUndo: () => {
          var tt;
          null === (tt = At.current) || void 0 === tt || tt.call(At), Jt.onUndo()
        },
        undoSteps: Jt.steps,
        closePopup: qt ? lt : null,
        children: [(0, Qt.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Qt.jsx)("div", {
            className: "HudLayoutHint",
            children: Bt("hudLayout:editorHint")
          }), (0, Qt.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Bt("landscape" === Lt ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Qt.jsx)(AB, {
            ...Et
          }), (0, Qt.jsx)("div", {
            className: "HudLayoutHeading",
            children: Bt("hudLayout:lookHeading")
          }), (0, Qt.jsx)(sB, {
            colour: Nt.hudKeyColour,
            flushRef: At,
            previewApi: Ft
          }), (0, Qt.jsx)(Mt.i, {
            name: Bt("hudLayout:opacity"),
            min: Pt.h,
            max: 1,
            step: .05,
            initValue: Nt.hudKeyOpacity,
            format: tt => `${Math.round(100*tt)}%`,
            circleInfoText: Bt("hudLayout:opacityInfo"),
            onChange: tt => {
              var rt;
              null === (rt = Ft.current) || void 0 === rt || rt.setKeyStyle({
                hudKeyOpacity: tt
              })
            },
            onChangeComplete: tt => {
              (0, Pt.tb)(tt), (0, Ot.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Qt.jsx)(Mt.e, {
            label: Bt("hudLayout:shape"),
            options: Pt.Q.map((tt => ({
              value: tt,
              label: Bt(`hudLayout:shape_${tt}`)
            }))),
            value: Nt.hudShape,
            onChange: tt => {
              Ht((rt => ({
                ...rt,
                hudShape: tt
              }))), (0, Ot.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: tt
              })
            }
          }), (0, Qt.jsx)("div", {
            className: "HudLayoutHeading",
            children: Bt("hudLayout:layoutHeading")
          }), (0, Qt.jsx)(vB, {
            safe: Dt.hudSafe,
            onCommit: tt => {
              Ht((rt => (0, Pt.Gb)(rt, Lt, tt)))
            },
            onPreview: tt => {
              var rt;
              null === (rt = Ft.current) || void 0 === rt || rt.setSafe(tt)
            }
          }), (0, Qt.jsx)(Mt.c, {
            label: Bt("hudLayout:snapCentre"),
            checked: Nt.hudSnapCentre,
            onClick: tt => {
              (0, Pt.ub)(tt)
            },
            circleInfoText: Bt("hudLayout:snapCentreInfo")
          }), (0, Qt.jsx)(dt.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              zt(!0)
            },
            children: Bt("hudLayout:resetAll")
          })]
        }), qt && (0, Qt.jsx)(EB, {
          close: lt
        })]
      })
    }

    function EB(tt) {
      let {
        close: rt
      } = tt;
      return (0, Ft.createPortal)((0, Qt.jsx)(Ct.b, {
        close: rt,
        disableExitButton: !0,
        body: (0, Qt.jsx)(Ct.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              rt(), (0, Pt.fb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: rt
          }
        })
      }), document.body)
    }

    function tk() {
      const {
        t: tt
      } = (0, kt.B)(), [rt, Bt] = (0, St.useState)(!1), Nt = (0, St.useCallback)((() => {
        Bt(!1)
      }), []);
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(pt.c, {
          icon: "arrows-up-down-left-right",
          title: tt("hudLayout:title"),
          sub: tt("hudLayout:entrySub"),
          onClick: () => {
            Bt(!0)
          }
        }), rt && (0, Qt.jsx)(RB, {
          onClose: Nt
        })]
      })
    }

    function rk() {
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(tk, {}), (0, Qt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Qt.jsx)(bt, {}), (0, Qt.jsx)(ht, {}), (0, Qt.jsx)(Zt.e, {}), (0, Qt.jsx)(yt, {})]
        })]
      })
    }
    var Bk = Bt(13164),
      kk = Bt(13155),
      Sk = Bt(2241);

    function Nk() {
      const {
        t: tt
      } = (0, kt.B)(), rt = (0, Bk.j)(), Bt = kk.f.filter((tt => void 0 !== rt[tt])).length;
      return (0, Qt.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Qt.jsxs)(Dk, {
          title: tt("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [kk.f.map(((tt, Bt) => (0, Qt.jsx)(gk, {
            phraseKey: tt,
            number: Bt + 1,
            custom: rt[tt]
          }, tt))), Bt > 1 && (0, Qt.jsx)(dt.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: Bk.c,
            children: tt("quickChat:resetAll")
          })]
        })
      })
    }

    function gk(tt) {
      let {
        phraseKey: rt,
        number: Bt,
        custom: Nt
      } = tt;
      const {
        t: gt
      } = (0, kt.B)(), Lt = gt(rt), Yt = null !== Nt && void 0 !== Nt ? Nt : Lt, xt = (0, St.useRef)(null);
      return (0, St.useEffect)((() => {
        const tt = xt.current;
        return () => {
          var Bt;
          tt && (null !== (Bt = (0, Bk.b)()[rt]) && void 0 !== Bt ? Bt : Lt) === Yt && (0, Bk.i)(rt, tt.value, Lt)
        }
      }), [rt, Lt, Yt]), (0, Qt.jsxs)(Dt.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Qt.jsx)(Sk.e, {
          domRef: xt,
          className: "QuickChatPhraseInput",
          defaultValue: Yt,
          maxLength: Dr.Dc,
          ariaLabel: gt("quickChat:phraseNumber", {
            number: Bt
          }),
          onEnter: () => {
            var tt;
            null === (tt = xt.current) || void 0 === tt || tt.blur()
          },
          onBlur: () => {
            var tt;
            const Bt = xt.current;
            Bt && ((0, Bk.i)(rt, Bt.value, Lt), Bt.value = null !== (tt = (0, Bk.b)()[rt]) && void 0 !== tt ? tt : Lt)
          }
        }, Yt), (0, Qt.jsx)(dt.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Nt,
          ariaLabel: gt("quickChat:resetPhrase", {
            number: Bt
          }),
          onClick: () => {
            (0, Bk.e)(rt)
          },
          children: (0, Qt.jsx)(st.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Lk = Bt(6925);

    function Yk() {
      const {
        t: tt
      } = (0, kt.B)(), {
        isTouchScreen: rt,
        clientEscMenuOptions: Bt,
        gameState: gt
      } = (0, xt.j)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Lt = (0, it.n)("ezBridging"), Yt = (0, it.n)("ezTowering"), Dt = "inGame" !== gt || !0 === Lt, Wt = "inGame" !== gt || !0 === Yt, [, ft] = (0, St.useReducer)((tt => tt + 1), 0), Zt = (0, Kt.f)(), [Xt, wt] = (0, St.useState)(Lk.f);
      return (0, Qt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Zt && (0, Qt.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Qt.jsx)("div", {
            children: tt("controller:settingsControlsNote")
          }), (0, Qt.jsx)(dt.X, {
            onClick: () => {
              xt.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: tt("controller:settingsOpenController")
          })]
        }), (0, nt.isTouchscreen)() && !(0, nt.isMobile)() && (0, Qt.jsx)(Mt.c, {
          label: tt("settingsMenu:useTouchControls"),
          checked: Xt,
          onClick: tt => {
            (0, Lk.b)(tt), wt(tt)
          }
        }), rt && (0, Qt.jsx)(rk, {}), "mouseOnly" !== (0, Ut.b)() && (0, Qt.jsx)(Mt.i, {
          name: tt("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Bt.touchscreenSensitivity,
          onChange: tt => {
            xt.e.setClientEscMenuOptions({
              touchscreenSensitivity: tt
            })
          }
        }), !(0, nt.isMobile)() && (0, Qt.jsx)(Mt.i, {
          name: tt("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Bt.mouseSensitivity,
          onChange: tt => {
            xt.e.setClientEscMenuOptions({
              mouseSensitivity: tt
            })
          }
        }), (0, Qt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Dt && (0, Qt.jsx)(Mt.c, {
            label: tt("settingsMenu:ezBridging"),
            checked: Bt.ezBridging,
            onClick: tt => {
              xt.e.setClientEscMenuOptions({
                ezBridging: tt
              })
            },
            circleInfoText: tt("settingsMenu:ezBridgingInfo")
          }), Wt && (0, Qt.jsx)(Mt.c, {
            label: tt("settingsMenu:ezTowering"),
            checked: Bt.ezTowering,
            onClick: tt => {
              xt.e.setClientEscMenuOptions({
                ezTowering: tt
              })
            },
            circleInfoText: tt("settingsMenu:ezToweringInfo")
          }), (0, Qt.jsx)(Mt.c, {
            label: tt("settingsMenu:disableBunnyHopping"),
            checked: Bt.disableBunnyHopping,
            onClick: tt => {
              xt.e.setClientEscMenuOptions({
                disableBunnyHopping: tt
              })
            }
          }), (0, Qt.jsx)(Mt.c, {
            label: tt("settingsMenu:crouchToggle"),
            checked: Bt.crouchIsToggle,
            onClick: tt => {
              xt.e.setClientEscMenuOptions({
                crouchIsToggle: tt
              })
            },
            circleInfoText: tt("settingsMenu:crouchToggleInfo")
          }), (0, Qt.jsx)(Mt.c, {
            label: tt("settingsMenu:hideUiToggle"),
            checked: Bt.hideUiIsToggle,
            onClick: tt => {
              xt.e.setClientEscMenuOptions({
                hideUiIsToggle: tt
              })
            },
            circleInfoText: tt("settingsMenu:hideUiToggleInfo")
          })]
        }), (rt || Zt) && (0, Qt.jsx)(Nk, {}), !(0, nt.isMobile)() && (0, Qt.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Qt.jsx)("div", {
            className: "SliderText",
            children: tt("settingsMenu:keyBindings")
          }), Nt.e.map((rt => (0, Qt.jsx)(Dk, {
            title: tt(rt.name.translationKey, rt.name.params),
            defaultOpen: Nt.h.has(rt.id),
            children: rt.actions.map((tt => (0, Qt.jsx)(dk, {
              noaAction: tt,
              forceUpdate: ft,
              clashesWith: rt.clashesWith,
              showPadGlyph: Zt
            }, tt)))
          }, rt.name.translationKey))), (0, Qt.jsx)(dt.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Nt.A)(), ft()
            },
            children: tt("controls:resetBindings")
          })]
        })]
      })
    }

    function Dk(tt) {
      let {
        title: rt,
        defaultOpen: Bt,
        children: kt
      } = tt;
      const [Nt, gt] = (0, St.useState)(Bt);
      return (0, Qt.jsxs)("div", {
        className: Yt()("ControlsSection", {
          Collapsed: !Nt
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            gt(!Nt)
          },
          children: [(0, Qt.jsx)("div", {
            className: "ControlsSectionTitle",
            children: rt
          }), (0, Qt.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Nt && (0, Qt.jsx)("div", {
          className: "ControlsSectionRows",
          children: kt
        })]
      })
    }

    function dk(tt) {
      let {
        noaAction: rt,
        forceUpdate: Bt,
        clashesWith: Lt,
        showPadGlyph: xt
      } = tt;
      const {
        t: nt
      } = (0, kt.B)(), Ut = (0, ft.c)(rt), [Mt, it] = (0, St.useState)(!1), [Kt, Zt] = (0, St.useState)("controls:clickToEnterNewBinding"), [Xt, wt] = (0, St.useState)(null), [ht, Ot] = (0, St.useState)(null), jt = (0, St.useRef)(null);
      (0, St.useEffect)((() => {
        Mt && jt.current && jt.current.focus()
      }), [Mt]);
      const Pt = Nt.t[rt].filter((tt => gt.e[tt]));
      let ct = null;
      const bt = [],
        mt = Lt.flatMap((tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = Nt.e.find((rt => rt.id === tt))) || void 0 === Bt ? void 0 : Bt.actions) && void 0 !== rt ? rt : []
        }));
      for (const kt of mt) {
        if (kt === rt) continue;
        const tt = Nt.t[kt];
        for (const rt of tt) Pt.includes(rt) && bt.push(nt(Nt.v[kt].translationKey, Nt.v[kt].params))
      }
      bt.length > 0 && (ct = nt("controls:sharedBindingsWarning") + " ", ct += bt.join(", "));
      const yt = () => {
          it(!1), wt(null), Zt("controls:clickToEnterNewBinding"), Ot(null)
        },
        Ft = () => "BindingInput_" + rt;
      return (0, Qt.jsxs)(Dt.d, {
        level: 3,
        surface: "panel",
        className: Yt()("ControlRow", {
          WarningBorder: null !== ct
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Qt.jsxs)("div", {
            className: "ControlName",
            children: [nt(Nt.v[rt].translationKey, Nt.v[rt].params), xt && Ut && (0, Qt.jsx)(Wt.c, {
              glyph: Ut,
              className: "ControlPadGlyph"
            })]
          }), (0, Qt.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Qt.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Pt.map((tt => (0, Qt.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Qt.jsx)("div", {
                  children: (0, Nt.j)(tt)
                }), (0, Qt.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kt = (0, Nt.w)(rt, tt);
                    kt.isError() ? Ot(kt.asError().message) : Ot(null), Bt()
                  },
                  children: "\xd7"
                })]
              }, tt))), !Mt && (0, Qt.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  it(!0), Ot(null)
                },
                children: (0, Qt.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Mt && (0, Qt.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Qt.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Qt.jsx)("div", {
                  className: "InputOverlay",
                  children: Xt ? (0, Nt.j)(Xt) : (0, Qt.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: nt(Kt)
                  })
                }), (0, Qt.jsx)("input", {
                  ref: jt,
                  id: Ft(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: tt => {
                    if ("Escape" === tt.code) return yt(), tt.preventDefault(), void tt.stopPropagation();
                    const rt = tt.code;
                    gt.b.includes(rt) ? (Ot(null), wt(rt)) : (Ot("controls:keyIsReserved"), wt(null)), tt.preventDefault(), tt.stopPropagation()
                  },
                  onMouseDown: tt => {
                    const rt = "Mouse" + (tt.button + 1);
                    document.activeElement && document.activeElement.id === Ft() ? gt.b.includes(rt) ? (Ot(null), wt(rt)) : (Ot("controls:keyIsReserved"), wt(null)) : Zt("controls:enterNewBinding"), tt.stopPropagation()
                  },
                  onBlur: () => {
                    Zt("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Qt.jsx)(dt.g, {
                onPointerDown: tt => {
                  tt.preventDefault()
                },
                onClick: () => {
                  (0, Nt.d)(rt, Xt), Bt(), yt()
                },
                className: "ControlBindingAddButton",
                disabled: null === Xt,
                children: nt("general:add")
              }), (0, Qt.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  yt()
                },
                children: "\xd7"
              })]
            }), ht && (0, Qt.jsx)("div", {
              className: "ControlBindingError",
              children: nt(ht)
            })]
          })]
        }), ct && (0, Qt.jsx)("div", {
          className: "ControlRowWarning",
          children: ct
        })]
      })
    }
  },
  13336: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(69),
      St = Bt(1815),
      Nt = Bt(1338);
    const gt = (0, kt.forwardRef)((function(tt, rt) {
      let {
        icon: Bt,
        title: kt,
        sub: gt,
        expanded: Lt,
        onClick: Yt
      } = tt;
      return (0, Nt.jsxs)("button", {
        ref: rt,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Lt,
        onClick: Yt,
        children: [(0, Nt.jsx)(St.b, {
          name: Bt,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Nt.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Nt.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: kt
          }), (0, Nt.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: gt
          })]
        }), (0, Nt.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13340: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1338);

    function gt(tt) {
      let {
        label: rt,
        value: Bt,
        swatches: kt,
        customLabel: gt,
        onChange: Lt
      } = tt;
      const Yt = !kt.some((tt => tt.colour === Bt));
      return (0, Nt.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Nt.jsx)("div", {
          className: "SliderText",
          children: rt
        }), (0, Nt.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": rt,
          children: [kt.map((tt => (0, Nt.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": tt.colour === Bt,
            "aria-label": tt.label,
            "data-pad-focusable": !0,
            className: St()("SettingsSwatch", {
              Selected: tt.colour === Bt
            }),
            style: {
              background: tt.colour
            },
            onClick: () => {
              Lt(tt.colour)
            }
          }, tt.colour))), (0, Nt.jsx)("label", {
            className: St()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Yt
            }),
            style: Yt ? {
              background: Bt
            } : void 0,
            title: gt,
            "data-pad-focusable": !0,
            children: (0, Nt.jsx)("input", {
              type: "color",
              "aria-label": gt,
              value: Bt,
              onChange: tt => {
                Lt(tt.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10678: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => ft,
      e: () => ht,
      i: () => Kt,
      m: () => wt
    });
    var kt = Bt(69),
      St = Bt(10683),
      Nt = Bt(6920),
      gt = Bt(1787),
      Lt = Bt(5200),
      Yt = Bt(1313),
      Dt = Bt.n(Yt),
      dt = Bt(13),
      xt = Bt(2127),
      nt = Bt(1781),
      Ut = Bt(2320),
      Mt = Bt(10676),
      it = Bt(10700),
      Wt = Bt(1338);

    function ft(tt) {
      let {
        label: rt,
        onClick: Bt,
        checked: kt,
        circleInfoText: St,
        className: Lt,
        disabled: Yt,
        note: dt
      } = tt;
      return (0, Wt.jsxs)("div", {
        "aria-disabled": Yt || void 0,
        "data-pad-focusable": !0,
        className: Dt()("SettingBox CheckboxContainer", {
          [Lt]: Lt,
          SettingBoxDisabled: Yt
        }),
        onClick: () => {
          Yt || Bt(!kt)
        },
        children: [(0, Wt.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Wt.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Wt.jsx)(Nt.e, {
              className: "SettingsCheckbox",
              checked: kt,
              disabled: Yt,
              onChange: () => {}
            })
          }), (0, Wt.jsxs)("div", {
            className: "CheckboxText",
            children: [rt, St && (0, Wt.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, Wt.jsx)(gt.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: St
              })
            })]
          })]
        }), dt && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: dt
        })]
      })
    }

    function Kt(tt) {
      let {
        name: rt,
        onChange: Bt,
        min: St,
        max: Nt,
        step: Lt,
        initValue: Yt,
        circleInfoText: dt,
        format: xt,
        formatLabel: nt = xt,
        className: Ut,
        padStep: Mt,
        disabled: it = !1,
        selectableMax: ft,
        cappedNote: Kt,
        cappedNoteOnPush: Zt = !1,
        note: Xt,
        onChangeComplete: wt,
        labelAction: ht
      } = tt;
      const [Ot, jt] = (0, kt.useState)(Yt), Pt = (0, kt.useRef)(Yt), [ct, bt] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        Yt !== Pt.current && bt(!1), Pt.current = Yt, jt(Yt)
      }), [Yt]), (0, kt.useEffect)((() => {
        bt(!1)
      }), [ft]);
      const mt = void 0 !== ft && ft < Nt,
        yt = mt ? {
          "--slider-selectable": (ft - St) / (Nt - St)
        } : void 0,
        Ft = mt && Kt && (!Zt || ct) ? Kt : Xt,
        pt = (0, Wt.jsxs)("div", {
          className: "SliderText",
          children: [`${rt}: ${nt?nt(Ot):Ot}`, dt && (0, Wt.jsx)(gt.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: dt
          })]
        });
      return (0, Wt.jsxs)("div", {
        className: Dt()("SettingBox SettingsSliderDiv", {
          [Ut]: Ut,
          SettingBoxDisabled: it,
          SliderCapped: mt
        }),
        style: yt,
        children: [void 0 === ht && pt, void 0 !== ht && (0, Wt.jsxs)("div", {
          className: "SliderHeader",
          children: [pt, ht]
        }), (0, Wt.jsx)("div", {
          className: "SliderDiv",
          children: (0, Wt.jsx)(Qt, {
            value: Ot,
            min: St,
            max: Nt,
            step: Lt,
            onChange: tt => {
              if (mt && tt > ft && bt(!0), mt && tt >= ft && Ot === ft) return;
              const rt = mt ? Math.min(tt, ft) : tt;
              mt && rt < ft && bt(!1), Pt.current = rt, jt(rt), Bt(rt)
            },
            onChangeComplete: wt && (() => {
              wt(Pt.current)
            }),
            format: xt,
            padStep: Mt,
            disabled: it
          })
        }), Ft && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: Ft
        })]
      })
    }
    const Zt = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Xt(tt) {
      var rt;
      return (null !== (rt = String(tt).split(".")[1]) && void 0 !== rt ? rt : "").length
    }

    function Qt(tt) {
      let {
        value: rt,
        min: Bt,
        max: Nt,
        step: gt,
        onChange: Lt,
        orientation: Yt,
        reverse: Dt,
        setIsChanging: dt,
        tooltip: xt,
        labels: nt,
        handleLabel: Ut,
        format: ft,
        onChangeStart: Kt,
        onChangeComplete: Qt,
        padStep: wt,
        disabled: ht = !1
      } = tt;
      const Ot = (0, kt.useRef)(null),
        jt = (0, kt.useRef)(null);
      (0, kt.useLayoutEffect)((() => {
        var tt, rt, Bt;
        const kt = null !== (tt = null === (rt = Ot.current) || void 0 === rt ? void 0 : rt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === kt || void 0 === kt || kt.setAttribute("data-pad-slider", ""), null === kt || void 0 === kt || kt.setAttribute("data-pad-focusable", ""), null === kt || void 0 === kt || null === (Bt = kt.querySelector(".rangeslider__handle")) || void 0 === Bt || Bt.setAttribute("data-pad-slider-handle", ""), jt.current = kt
      }), []), (0, kt.useLayoutEffect)((() => {
        var tt, rt;
        ht ? null === (tt = jt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (rt = jt.current) || void 0 === rt || rt.removeAttribute("aria-disabled")
      }), [ht]);
      const Pt = Math.max(Xt(gt), Xt(Bt)),
        ct = tt => {
          if (tt >= Nt) return Nt;
          if (tt <= Bt) return Bt;
          const rt = Number((Math.round((tt - Bt) / gt) * gt + Bt).toFixed(Pt));
          return Math.min(Nt, Math.max(Bt, rt))
        },
        bt = (0, kt.useRef)(Qt);
      bt.current = Qt, (0, kt.useEffect)((() => {
        const tt = Ot.current;
        if (!tt) return;
        const rt = tt => {
          var rt;
          Zt.has(tt.key) && (null === (rt = bt.current) || void 0 === rt || rt.call(bt))
        };
        return tt.addEventListener("keyup", rt), () => {
          tt.removeEventListener("keyup", rt)
        }
      }), []);
      const mt = (0, kt.useRef)(null),
        yt = (0, kt.useRef)((() => {}));
      yt.current = () => {
        null === dt || void 0 === dt || dt(!1), null === Qt || void 0 === Qt || Qt()
      }, (0, kt.useLayoutEffect)((() => {
        const tt = mt.current,
          rt = Ot.current;
        let Bt = !1;
        const kt = () => {
            tt.state.active && tt.handleEnd()
          },
          St = tt => {
            Bt = Array.from(tt.touches).some((tt => tt.target instanceof Node && rt.contains(tt.target))), "touchcancel" !== tt.type || Bt || kt()
          },
          Nt = () => {
            Bt || document.hasFocus() || kt()
          },
          gt = tt => {
            Bt || tt.buttons !== 1 << [0, 2, 1][tt.button] || kt()
          };
        return rt.addEventListener("touchstart", St, !0), rt.addEventListener("touchend", St, !0), rt.addEventListener("touchcancel", St, !0), window.addEventListener("blur", Nt), document.addEventListener("mousedown", gt, !0), () => {
          rt.removeEventListener("touchstart", St, !0), rt.removeEventListener("touchend", St, !0), rt.removeEventListener("touchcancel", St, !0), window.removeEventListener("blur", Nt), document.removeEventListener("mousedown", gt, !0), document.removeEventListener("mousemove", tt.handleDrag), document.removeEventListener("mouseup", tt.handleEnd), tt.state.active && yt.current()
        }
      }), []);
      const Ft = (0, kt.useRef)(!1);
      return (0, Mt.f)(jt, {
        adjust: tt => {
          if (ht) return;
          const kt = null !== wt && void 0 !== wt ? wt : Math.max(gt, Math.round((Nt - Bt) / 20 / gt) * gt),
            St = ct(rt + tt * kt * (Dt ? -1 : 1));
          St !== rt && (null === Kt || void 0 === Kt || Kt(), Lt(St), null === Qt || void 0 === Qt || Qt())
        },
        setFraction: tt => {
          if (ht) return;
          const kt = ct(Bt + (Dt ? 1 - tt : tt) * (Nt - Bt));
          kt !== rt && (Ft.current || (Ft.current = !0, null === Kt || void 0 === Kt || Kt()), Lt(kt))
        },
        endDrag: () => {
          Ft.current && (Ft.current = !1, null === Qt || void 0 === Qt || Qt())
        }
      }), (0, Wt.jsx)("div", {
        ref: Ot,
        style: {
          display: "contents"
        },
        ...it.c,
        children: (0, Wt.jsx)(St.b, {
          ref: mt,
          value: rt,
          min: Bt,
          max: Nt,
          step: gt,
          onChange: (tt, rt) => {
            if ("keydown" !== rt.type) {
              if ("mousemove" === rt.type && 0 === rt.buttons) return void mt.current.handleEnd();
              if (mt.current.state.limit <= 0) return
            }
            Lt(ct(tt))
          },
          orientation: Yt,
          reverse: Dt,
          tooltip: xt,
          labels: nt,
          handleLabel: Ut,
          format: ft,
          onChangeStart: () => {
            null === Kt || void 0 === Kt || Kt(), null === dt || void 0 === dt || dt(!0)
          },
          onChangeComplete: () => {
            yt.current()
          }
        })
      })
    }
    async function wt() {
      const tt = nt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== dt.e.get("gameState") || (0, xt.s)() ? "confirm" : "cancel"
      });
      !0 === await tt.getResult() && (0, Ut.reloadBloxd)()
    }

    function ht(tt) {
      let {
        label: rt,
        options: Bt,
        value: kt,
        onChange: St,
        circleInfoText: Nt,
        note: Yt
      } = tt;
      return (0, Wt.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Wt.jsxs)("div", {
          className: "SliderText",
          children: [rt, Nt && (0, Wt.jsx)(gt.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Nt
          })]
        }), (0, Wt.jsx)(Lt.c, {
          ariaLabel: rt,
          options: Bt,
          value: kt,
          onChange: St
        }), Yt && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: Yt
        })]
      })
    }
  },
  13019: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft,
      e: () => Wt,
      g: () => dt,
      h: () => Kt,
      k: () => Zt,
      o: () => nt
    });
    var kt = Bt(2231),
      St = Bt(7030);
    const Nt = tt => tt >= 56320 && tt <= 57343,
      gt = tt => tt >= 55296 && tt <= 56319,
      Lt = (tt, rt) => rt >= 2 && Nt(tt.charCodeAt(rt - 1)) && gt(tt.charCodeAt(rt - 2)) ? rt - 2 : Math.max(0, rt - 1),
      Yt = (tt, rt) => {
        let Bt;
        var kt, St;
        return Bt = tt.start !== tt.end ? rt < 0 ? tt.start : tt.end : rt < 0 ? Lt(tt.value, tt.start) : (kt = tt.value, (St = tt.start) + 1 < kt.length && gt(kt.charCodeAt(St)) && Nt(kt.charCodeAt(St + 1)) ? St + 2 : Math.min(kt.length, St + 1)), {
          value: tt.value,
          start: Bt,
          end: Bt
        }
      },
      Dt = ["text", "search", "url", "email", "tel", "password", "number"],
      dt = tt => !(!(0, St.f)(tt) || tt.isContentEditable || tt.hasAttribute("data-pad-no-osk")) && (tt instanceof HTMLTextAreaElement || tt instanceof HTMLInputElement && Dt.includes(tt.type)),
      xt = tt => null !== tt.selectionStart,
      nt = tt => {
        var rt, Bt;
        const {
          value: kt
        } = tt;
        return {
          value: kt,
          start: null !== (rt = tt.selectionStart) && void 0 !== rt ? rt : kt.length,
          end: null !== (Bt = tt.selectionEnd) && void 0 !== Bt ? Bt : kt.length
        }
      },
      Ut = (tt, rt, Bt) => {
        if (tt.readOnly) return;
        const St = tt instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(St, "value").set.call(tt, rt.value), xt(tt) && tt.setSelectionRange(rt.start, rt.end), (0, kt.e)(tt, new InputEvent("input", {
          bubbles: !0,
          inputType: Bt
        }))
      };
    let Mt = !1;
    const it = (tt, rt) => !!document.execCommand(tt, !1, rt) || (Mt || (Mt = !0, console.warn(`execCommand("${tt}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Wt = (tt, rt) => {
        it("insertText", rt) || Ut(tt, function(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const kt = tt.value.slice(0, tt.start),
            St = tt.value.slice(tt.end);
          let Nt = Bt < 0 ? rt.length : Math.max(0, Bt - kt.length - St.length);
          Nt > 0 && Nt < rt.length && gt(rt.charCodeAt(Nt - 1)) && Nt--;
          const Lt = rt.slice(0, Nt),
            Yt = kt.length + Lt.length;
          return {
            value: kt + Lt + St,
            start: Yt,
            end: Yt
          }
        }(nt(tt), rt, tt.maxLength), "insertText")
      },
      ft = tt => {
        it("delete") || Ut(tt, (tt => {
          const rt = tt.start === tt.end ? Lt(tt.value, tt.start) : tt.start;
          return {
            value: tt.value.slice(0, rt) + tt.value.slice(tt.end),
            start: rt,
            end: rt
          }
        })(nt(tt)), "deleteContentBackward")
      },
      Kt = (tt, rt) => {
        if (!xt(tt)) return;
        const Bt = Yt(nt(tt), rt);
        tt.setSelectionRange(Bt.start, Bt.end)
      },
      Zt = tt => {
        xt(tt) && 0 === tt.selectionStart && 0 === tt.selectionEnd && tt.setSelectionRange(tt.value.length, tt.value.length)
      }
  },
  13281: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      f: () => Nt,
      j: () => gt,
      l: () => St,
      p: () => Lt
    });
    var kt = Bt(2605);
    const St = "controllerPadShopOpen",
      Nt = tt => kt.o.includes(tt),
      gt = tt => Object.values(tt).some((tt => !1 !== tt.canBuy && !tt.isRewardedAd)),
      Lt = (tt, rt, Bt) => {
        var kt, St, gt, Lt;
        const Yt = tt.filter((tt => !Nt(tt))),
          Dt = null !== rt && tt.includes(rt) ? rt : null;
        return null !== Dt && !Nt(Dt) && Bt(Dt) ? Dt : null !== (kt = null !== (St = null !== (gt = null !== (Lt = Yt.find(Bt)) && void 0 !== Lt ? Lt : Yt[0]) && void 0 !== gt ? gt : Dt) && void 0 !== St ? St : tt[0]) && void 0 !== kt ? kt : null
      },
      Yt = tt => tt.userInput || tt.isRewardedAd || "boolean" === typeof tt.isSelected ? null : JSON.stringify([tt.image, tt.cost, tt.currency, tt.amount, tt.customTitle, tt.buyButtonText, tt.description, tt.canBuy])
  },
  13310: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      f: () => dt
    });
    var kt = Bt(69),
      St = Bt(1895),
      Nt = Bt(2564),
      gt = Bt(1841),
      Lt = Bt(1867),
      Yt = Bt(1338);
    const Dt = () => {
        const tt = (0, gt.n)();
        if ((0, kt.useEffect)((() => {
            (0, gt.i)()
          }), []), !tt) return null;
        const {
          ControllerCategory: rt
        } = tt;
        return (0, Yt.jsx)(Lt.e, {
          children: (0, Yt.jsx)(rt, {})
        })
      },
      dt = () => {
        var tt;
        const rt = (0, gt.n)(),
          [, Bt] = (0, kt.useReducer)((tt => tt + 1), 0);
        return (0, St.e)(Nt.b, Bt), null !== (tt = null === rt || void 0 === rt ? void 0 : rt.hasActivePad()) && void 0 !== tt && tt
      }
  },
  13003: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => Pt,
      F: () => wt,
      J: () => ht,
      L: () => Wt,
      P: () => Yt,
      S: () => dt,
      b: () => ft,
      d: () => jt,
      h: () => Qt,
      i: () => Xt,
      k: () => Mt,
      m: () => it,
      p: () => nt,
      t: () => Ut,
      x: () => Ot,
      y: () => Dt
    });
    var kt = Bt(19),
      St = Bt(2231),
      Nt = Bt(13010),
      gt = Bt(13019),
      Lt = Bt(3129);
    const Yt = tt => (0, gt.g)(tt),
      Dt = tt => {
        const rt = tt.getBoundingClientRect();
        return {
          x: rt.left + rt.width / 2,
          y: rt.top + rt.height / 2
        }
      },
      dt = (tt, rt, Bt) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: tt.x,
        clientY: tt.y,
        screenX: tt.x,
        screenY: tt.y,
        button: rt,
        buttons: Bt,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      xt = (tt, rt) => {
        (0, St.e)(tt, rt)
      },
      nt = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kt = 0 === Bt ? 1 : 2;
        xt(tt, new PointerEvent("pointerdown", dt(rt, Bt, kt))), xt(tt, new MouseEvent("mousedown", dt(rt, Bt, kt)))
      },
      Ut = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        xt(tt, new PointerEvent("pointerup", dt(rt, Bt, 0))), xt(tt, new MouseEvent("mouseup", dt(rt, Bt, 0)))
      },
      Mt = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        nt(tt, rt, Bt), Ut(tt, rt, Bt), xt(tt, 0 === Bt ? new MouseEvent("click", dt(rt, 0, 0)) : new MouseEvent("contextmenu", dt(rt, 2, 0)))
      },
      it = function(tt, rt, Bt) {
        let {
          leaveBelow: kt = null,
          enterBelow: St = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (tt !== rt) {
          if (null !== tt && void 0 !== tt && tt.isConnected) {
            const St = {
              ...dt(Bt, 0, 0),
              relatedTarget: rt
            };
            xt(tt, new PointerEvent("pointerout", St)), xt(tt, new MouseEvent("mouseout", St));
            const Nt = tt => !!rt && tt.contains(rt) || !!kt && tt.contains(kt);
            for (let rt = tt; rt && !Nt(rt); rt = rt.parentElement) xt(rt, new PointerEvent("pointerleave", {
              ...St,
              bubbles: !1
            })), xt(rt, new MouseEvent("mouseleave", {
              ...St,
              bubbles: !1
            }))
          }
          if (rt) {
            const kt = {
              ...dt(Bt, 0, 0),
              relatedTarget: tt
            };
            xt(rt, new PointerEvent("pointerover", kt)), xt(rt, new MouseEvent("mouseover", kt));
            const Nt = [],
              gt = rt => !(null === tt || void 0 === tt || !tt.isConnected) && rt.contains(tt) || !!St && rt.contains(St);
            for (let tt = rt; tt && !gt(tt); tt = tt.parentElement) Nt.push(tt);
            for (const tt of Nt.reverse()) xt(tt, new PointerEvent("pointerenter", {
              ...kt,
              bubbles: !1
            })), xt(tt, new MouseEvent("mouseenter", {
              ...kt,
              bubbles: !1
            }));
            xt(rt, new PointerEvent("pointermove", dt(Bt, 0, 0))), xt(rt, new MouseEvent("mousemove", dt(Bt, 0, 0)))
          }
        } else rt && (xt(rt, new PointerEvent("pointermove", dt(Bt, 0, 0))), xt(rt, new MouseEvent("mousemove", dt(Bt, 0, 0))))
      },
      Wt = tt => {
        kt.g.Fx(Nt.e, tt)
      },
      ft = tt => {
        if (Yt(tt)) return void Wt(tt);
        const rt = tt.hasAttribute("data-pad-focusable") ? tt.querySelector("a[href]") : null,
          Bt = null !== rt && void 0 !== rt ? rt : tt;
        Mt(Bt, Dt(Bt))
      },
      Kt = ".Dropdown-root.is-open",
      Zt = tt => {
        const rt = tt.querySelector(".Dropdown-control");
        return ft(rt), rt
      },
      Xt = tt => {
        var rt;
        const Bt = null !== (rt = tt.closest(Kt)) && void 0 !== rt ? rt : tt.querySelector(Kt);
        return Bt ? Zt(Bt) : null
      },
      Qt = tt => {
        for (const rt of document.querySelectorAll(Kt)) rt.contains(tt) || Zt(rt)
      },
      wt = tt => null !== tt.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      ht = tt => {
        const rt = tt ? document.elementFromPoint(tt.x, tt.y) : null;
        return !(null === rt || void 0 === rt || !rt.closest("[data-pad-repeat]"))
      },
      Ot = tt => {
        var rt;
        return null !== (rt = [...tt.querySelectorAll("[data-pad-back]")].find(Lt.t)) && void 0 !== rt ? rt : null
      },
      jt = tt => {
        const rt = Ot(tt);
        return !!rt && (ft(rt), !0)
      },
      Pt = tt => {
        var rt, Bt, kt, St;
        return null !== (rt = null !== (Bt = null !== (kt = tt.getAttribute("data-pad-key")) && void 0 !== kt ? kt : tt.getAttribute("href")) && void 0 !== Bt ? Bt : null === (St = tt.querySelector("a[href]")) || void 0 === St ? void 0 : St.getAttribute("href")) && void 0 !== rt ? rt : null
      }
  },
  10676: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      f: () => gt
    });
    var kt = Bt(69);
    const St = new WeakMap,
      Nt = tt => {
        var rt;
        const Bt = tt.closest("[data-pad-slider]");
        return Bt && null !== (rt = St.get(Bt)) && void 0 !== rt ? rt : null
      },
      gt = (tt, rt) => {
        const Bt = (0, kt.useRef)(rt);
        Bt.current = rt, (0, kt.useEffect)((() => {
          if (tt.current) return ((tt, rt) => (St.set(tt, rt), () => {
            St.get(tt) === rt && St.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              Bt.current.adjust(tt)
            },
            setFraction: tt => {
              Bt.current.setFraction(tt)
            },
            endDrag: () => {
              Bt.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  13322: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => gt,
      e: () => Lt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = "touchSprintChanged";
    let Nt = !0;

    function gt() {
      return Nt
    }

    function Lt(tt) {
      tt !== Nt && (Nt = tt, kt.g.Fx(St, tt))
    }

    function Yt(tt, rt) {
      return null !== tt && null !== rt && tt > rt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
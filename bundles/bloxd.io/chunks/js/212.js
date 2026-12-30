export const id = 212;
export const ids = [212];
export const modules = {
  13786: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(14),
      xm = Um(1471),
      Am = Um(11135),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        note: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), {
        clientEscMenuOptions: Bm
      } = (0, dm.l)(["clientEscMenuOptions"]);
      return (0, Dm.jsx)(Am.c, {
        label: Um("touchSettings:actionButtons"),
        checked: Bm.touchActionButtons,
        onClick: mm => {
          dm.d.setClientEscMenuOptions({
            touchActionButtons: mm
          })
        },
        circleInfoText: Um("touchSettings:actionButtonsInfo"),
        note: Hm
      })
    }
  },
  13772: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fd,
      d: () => Ld
    });
    var dm = Um(1471),
      xm = Um(50),
      Am = Um(2672),
      Dm = Um(2678),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(1544),
      Fm = Um(1946),
      hm = Um(14),
      bm = Um(92),
      am = Um(801),
      km = Um(11135),
      Rm = Um(4965),
      lm = Um(2685),
      Im = Um(2693),
      Nm = Um(13778),
      sm = Um(13786),
      pm = Um(483),
      Mm = Um(1361);
    const Km = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Qm() {
      const {
        t: mm
      } = (0, dm.I)(), {
        joystickMode: Hm,
        touchSpeedCurve: Um,
        autorun: xm,
        jumpLock: Am,
        touchEdgeGuard: Dm
      } = (0, hm.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)(km.d, {
          label: mm("settingsMenu:joystick"),
          options: pm.Yb.map((Hm => ({
            value: Hm,
            label: mm(Km[Hm])
          }))),
          value: Hm,
          onChange: mm => {
            hm.d.setClientEscMenuOptions({
              joystickMode: mm
            })
          },
          circleInfoText: mm("settingsMenu:joystickInfo")
        }), (0, Mm.jsx)(km.c, {
          label: mm("settingsMenu:preciseWalking"),
          checked: Um,
          onClick: mm => {
            hm.d.setClientEscMenuOptions({
              touchSpeedCurve: mm
            })
          },
          circleInfoText: mm("settingsMenu:preciseWalkingInfo")
        }), (0, Mm.jsx)(km.c, {
          label: mm("settingsMenu:autoRun"),
          checked: xm,
          onClick: mm => {
            hm.d.setClientEscMenuOptions({
              autorun: mm
            })
          },
          circleInfoText: mm("settingsMenu:autoRunInfo")
        }), (0, Mm.jsx)(km.c, {
          label: mm("settingsMenu:jumpLock"),
          checked: Am,
          onClick: mm => {
            hm.d.setClientEscMenuOptions({
              jumpLock: mm
            })
          },
          circleInfoText: mm("settingsMenu:jumpLockInfo")
        }), (0, Mm.jsx)(km.c, {
          label: mm("touchSettings:stopAtEdges"),
          checked: Dm,
          onClick: mm => {
            hm.d.setClientEscMenuOptions({
              touchEdgeGuard: mm
            })
          },
          circleInfoText: mm("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var qm = Um(1972),
      cm = Um(13795),
      Xm = Um(5024),
      tm = Um(5087);

    function jm() {
      const {
        t: mm
      } = (0, dm.I)(), {
        gameState: Hm
      } = (0, hm.l)(["gameState"]), Um = (0, cm.k)((0, Rm.n)("runningSpeed"), (0, Rm.n)("walkingSpeed")), xm = !(0, Xm.t)((0, tm.f)().hudElements, "sprint");
      return "inGame" !== Hm || Um ? (0, Mm.jsx)(km.c, {
        label: mm("touchSettings:sprintKey"),
        checked: xm,
        onClick: mm => {
          (0, Xm.eb)("sprint", !mm), (0, qm.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: mm ? "show" : "hide"
          })
        },
        circleInfoText: mm("touchSettings:sprintKeyInfo")
      }) : null
    }
    var Zm = Um(13804);

    function Cm() {
      const {
        t: mm
      } = (0, dm.I)(), {
        clientEscMenuOptions: Hm
      } = (0, hm.l)(["clientEscMenuOptions"]);
      return (0, Zm.e)() ? (0, Mm.jsx)(km.c, {
        label: mm("settingsMenu:vibration"),
        checked: Hm.vibration,
        onClick: mm => {
          hm.d.setClientEscMenuOptions({
            vibration: mm
          })
        },
        circleInfoText: mm("settingsMenu:vibrationInfo")
      }) : null
    }
    var nm = Um(65),
      om = Um(13813),
      zm = Um(1844),
      Jm = Um(1820),
      um = Um(1882),
      Tm = Um(8386);

    function em(mm) {
      let {
        className: Hm,
        keepPlace: Um
      } = mm;
      return Um ? (0, Mm.jsx)("div", {
        className: Pm()(Hm, "Placeholder")
      }) : null
    }

    function Sm(mm) {
      let {
        id: Hm,
        elements: Um,
        actionButtons: xm,
        keyNames: Am,
        className: Dm,
        keepPlace: Bm,
        onHidden: Pm
      } = mm;
      const {
        t: Lm
      } = (0, dm.I)();
      if (!Tm.e[Hm].hide) return (0, Mm.jsx)(em, {
        className: Dm,
        keepPlace: Bm
      });
      const hm = (0, Xm.t)(Um, Hm);
      return (0, Mm.jsx)(Fm.X, {
        className: Dm,
        ariaLabel: Lm(hm ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Tm.x)(Hm, xm, Lm, Am)
        }),
        pressed: !hm,
        onClick: () => {
          Pm(Hm, !hm)
        },
        children: (0, Mm.jsx)(zm.d, {
          name: hm ? "eye-slash" : "eye"
        })
      })
    }

    function rm(mm) {
      var Hm, Um;
      let {
        id: xm,
        elements: Am,
        actionButtons: Dm,
        keyNames: Bm,
        className: Pm,
        keepPlace: Lm,
        onlyWhenMoved: hm,
        locked: bm,
        sizeOnly: am = !1,
        onReset: km
      } = mm;
      const {
        t: Rm
      } = (0, dm.I)(), lm = am ? 1 === (null !== (Hm = null === (Um = Am[xm]) || void 0 === Um ? void 0 : Um[2]) && void 0 !== Hm ? Hm : 1) : (0, Xm.R)(Am[xm]);
      return hm && lm ? (0, Mm.jsx)(em, {
        className: Pm,
        keepPlace: Lm
      }) : (0, Mm.jsx)(Fm.X, {
        className: Pm,
        disabled: lm || bm,
        ariaLabel: Rm("hudLayout:resetElement", {
          name: (0, Tm.x)(xm, Dm, Rm, Bm)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: xm
        },
        onClick: mm => {
          hm && Em(mm.currentTarget), km(xm)
        },
        children: (0, Mm.jsx)(zm.d, {
          name: "rotate-left"
        })
      })
    }

    function gm(mm) {
      let {
        id: Hm,
        actionButtons: Um,
        keyNames: xm,
        className: Am,
        keepPlace: Dm,
        locked: Bm,
        lockable: Pm,
        onLocked: Lm
      } = mm;
      const {
        t: hm
      } = (0, dm.I)();
      return Pm || Bm ? (0, Mm.jsx)(Fm.X, {
        className: Am,
        ariaLabel: hm(Bm ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Tm.x)(Hm, Um, hm, xm)
        }),
        pressed: Bm,
        active: Bm,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Bm?"unlock":"lock"}:${Hm}`
        },
        onClick: () => {
          Lm(Hm, !Bm)
        },
        children: (0, Mm.jsx)(zm.d, {
          name: Bm ? "lock" : "lock-open"
        })
      }) : (0, Mm.jsx)(em, {
        className: Am,
        keepPlace: Dm
      })
    }

    function ym(mm) {
      let {
        className: Hm,
        open: Um,
        name: xm,
        onToggle: Am
      } = mm;
      const {
        t: Dm
      } = (0, dm.I)();
      return (0, Mm.jsx)(Fm.X, {
        className: Hm,
        ariaLabel: Dm(Um ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: xm
        }),
        pressed: Um,
        analyticsClick: {
          id: "hud_layout.children",
          value: Um ? "close" : "open"
        },
        onClick: () => {
          Am(!Um)
        },
        children: (0, Mm.jsx)(zm.d, {
          name: Um ? "angle-up" : "angle-down"
        })
      })
    }

    function Em(mm) {
      const Hm = mm.closest("[data-hud-row]"),
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.querySelector(".HudElementRowName");
      Hm && Um && function(mm, Hm) {
        var Um;
        mm.contains(document.activeElement) && Hm.focus({
          preventScroll: !0
        }), null === (Um = (0, um.d)()) || void 0 === Um || Um.handOverPadFocus(mm, Hm)
      }(Hm, Um)
    }

    function Vm() {
      const {
        t: mm
      } = (0, dm.I)();
      return (0, Mm.jsx)(Fm.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: mm => {
          Em(mm.currentTarget), hm.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: mm("hudLayout:fixJoystick")
      })
    }
    var Wm = Um(1559),
      Om = Um(5699),
      fm = Um(6308),
      Gm = Um(8360),
      wm = Um(8383);
    const Ym = 1.65,
      im = .68,
      mH = 1,
      HH = 14,
      UH = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      dH = 5,
      xH = ["Above", "Below", "Left", "Right"],
      AH = (mm, Hm) => mm.left <= Hm.left && mm.top <= Hm.top && mm.right >= Hm.right && mm.bottom >= Hm.bottom;
    var DH = Um(5081),
      BH = Um(5096),
      PH = Um(6745),
      LH = Um(151),
      FH = Um(1957),
      hH = Um(8377),
      bH = Um(5014);
    const aH = mm => ({
      [Tm.d]: mm
    });

    function kH(mm) {
      let {
        id: Hm,
        slot: Um,
        icon: dm,
        label: Am,
        hidden: Dm,
        className: Bm,
        face: Lm
      } = mm;
      const Fm = (0, xm.useRef)(null);
      return (0, xm.useLayoutEffect)((() => {
        Lm && Fm.current && (0, hH.l)(Fm.current, Lm)
      }), [Lm]), (0, Mm.jsxs)("div", {
        className: Pm()("TouchKeyHit", `TouchSlot${Um}`, Bm, {
          HudPreviewGhost: Dm.has(Hm)
        }),
        ...aH(Hm),
        children: [Lm && (0, Mm.jsx)("div", {
          ref: Fm,
          className: Pm()("TouchKey", {
            Labelled: Lm.classList.contains("Labelled")
          })
        }), !Lm && (0, Mm.jsxs)("div", {
          className: Pm()("TouchKey", {
            Labelled: void 0 !== Am
          }),
          children: [dm && (0, Mm.jsx)(zm.d, {
            name: dm
          }), void 0 !== Am && (0, Mm.jsx)("span", {
            className: "TouchKeyLabel",
            children: Am
          })]
        })]
      })
    }

    function RH(mm) {
      let {
        item: Hm,
        selected: Um
      } = mm;
      const dm = (0, xm.useRef)(null);
      return (0, xm.useLayoutEffect)((() => {
        dm.current && (0, hH.l)(dm.current, Hm)
      }), [Hm]), (0, Mm.jsx)("div", {
        ref: dm,
        className: Pm()("InvenItem", {
          Selected: Um
        })
      })
    }
    const lH = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function IH(mm) {
      let {
        id: Hm,
        hidden: Um,
        parked: dm,
        unslotted: xm
      } = mm;
      return (0, Mm.jsx)("div", {
        className: Pm()("TopRightIcon", BH.q[Hm], {
          HudPreviewGhost: Um.has(Hm),
          [DH.c]: void 0 !== dm,
          [DH.e]: xm
        }),
        style: void 0 === dm ? void 0 : {
          "--parked": dm
        },
        children: (0, Mm.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...aH(Hm),
          children: (0, Mm.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Mm.jsx)(zm.d, {
              name: lH[Hm]
            })
          })
        })
      })
    }

    function NH(mm) {
      let {
        portraitPhone: Hm,
        hidden: Um,
        moved: dm
      } = mm;
      const xm = [...Xm.M].reverse(),
        Am = xm.filter((mm => Um.has(mm) && !dm.has(mm))),
        Dm = (0, bH.c)();
      return (0, Mm.jsx)("div", {
        className: Pm()("TopRightIcons TouchInGame", {
          Column: Hm
        }),
        children: xm.map((mm => {
          const Hm = Am.indexOf(mm);
          return [(0, Mm.jsx)(IH, {
            id: mm,
            hidden: Um,
            parked: Hm < 0 ? void 0 : Hm,
            unslotted: Um.has(mm) && dm.has(mm)
          }, mm), "settings" === mm && Dm && (0, Mm.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Mm.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Mm.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Mm.jsx)(zm.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function sH(mm) {
      let {
        social: Hm,
        hidden: Um,
        moved: dm
      } = mm;
      const xm = Xm.Z.filter((mm => Hm || "social" !== mm)),
        Am = xm.filter((mm => Um.has(mm) && !dm.has(mm)));
      return (0, Mm.jsx)("div", {
        className: "LeftMenuButtons",
        ...aH("menuRow"),
        children: xm.map((mm => {
          const Hm = Am.indexOf(mm);
          return (0, Mm.jsxs)("div", {
            className: Pm()("SecondaryButton LeftMenuButton", BH.q[mm], {
              HudPreviewGhost: Um.has(mm),
              [DH.c]: Hm >= 0
            }),
            style: Hm < 0 ? void 0 : {
              "--parked": Hm
            },
            ...aH(mm),
            children: ["settings" === mm && (0, Mm.jsx)(FH.e, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== mm && (0, Mm.jsx)(zm.d, {
              name: lH[mm]
            })]
          }, mm)
        }))
      })
    }

    function pH() {
      return (0, Mm.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Mm.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Mm.jsx)("div", {
            className: "SocialBar",
            children: (0, Mm.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Mm.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Mm.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Mm.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Mm.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Mm.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Mm.jsx)(zm.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Mm.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Mm.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Mm.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Mm.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Mm.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Mm.jsx)(zm.d, {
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
    const MH = [{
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

    function KH(mm) {
      let {
        ghost: Hm
      } = mm;
      const {
        t: Um
      } = (0, dm.I)();
      return (0, Mm.jsx)("div", {
        className: Pm()("EffectInfosWrapper", {
          HudPreviewGhost: Hm
        }),
        ...aH("effects"),
        children: MH.map((mm => {
          let {
            icon: Hm,
            labelKey: dm,
            level: xm,
            leftMs: Am
          } = mm;
          return (0, Mm.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Mm.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Mm.jsx)(zm.d, {
                name: Hm
              })
            }), (0, Mm.jsxs)("div", {
              className: Pm()("EffectInfoRightSide", {
                Untimed: null === Am
              }),
              children: [(0, Mm.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Mm.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Um(dm)
                }), xm > 1 && (0, Mm.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, LH.x)(xm)
                })]
              }), null !== Am && (0, Mm.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, LH.Q)(Am)
              })]
            })]
          }, dm)
        }))
      })
    }
    var QH = Um(7540),
      qH = Um(7279);
    const cH = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      vH = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      XH = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      tH = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function jH(mm) {
      let {
        presence: Hm,
        portraitPhone: Um,
        hidden: xm,
        actionButtons: Am,
        joystickFixed: Dm,
        keysAbove: Bm,
        auraBar: Fm,
        moved: hm,
        newHud: am = !1
      } = mm;
      const {
        t: km
      } = (0, dm.I)(), {
        faces: Rm,
        items: lm
      } = Hm, Im = mm => ({
        HudPreviewGhost: (0, Tm.E)(mm, am).some((mm => xm.has(mm)))
      }), Nm = (0, Mm.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Mm.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Mm.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Mm.jsx)("div", {
          className: "InGameHeaderGameName",
          children: km("hudLayout:previewGameName")
        })]
      });
      return (0, Mm.jsxs)("div", {
        className: Pm()("InGameUi HudPreviewInGameUi", {
          [QH.d]: am
        }),
        children: [am && (0, Mm.jsxs)("div", {
          className: qH.q,
          children: [Nm, (0, Mm.jsx)(sH, {
            social: bm.featureFlags.useSocialFeatures,
            hidden: xm,
            moved: hm
          })]
        }), !am && (0, Mm.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: Nm
        }), (0, Mm.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Mm.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Mm.jsxs)("div", {
              className: Pm()("Chat", {
                MinTouchText: am
              }),
              children: [(0, Mm.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [km("hudLayout:previewChatLine"), km("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), km("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((mm => (0, Mm.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Mm.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Mm.jsx)("div", {
                      className: "IndividualText",
                      children: mm
                    })
                  })
                }, mm)))
              }), !am && (0, Mm.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Mm.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Pm()("ChatIconWrapper SmallTextLight", Im("chat")),
                  ...aH("chat"),
                  children: (0, Mm.jsx)(zm.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Mm.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Mm.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Pm()("QuickChatIconWrapper SmallTextLight", Im("quickChat")),
                    ...aH("quickChat"),
                    children: (0, Mm.jsx)(zm.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !am && (0, Mm.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Mm.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Mm.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Mm.jsx)("div", {
                className: "TopRightIconsContainer",
                ...aH("menu"),
                children: (0, Mm.jsx)(NH, {
                  portraitPhone: Um,
                  hidden: xm,
                  moved: hm
                })
              })
            }), bm.featureFlags.useSocialFeatures && (0, Mm.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Mm.jsx)(pH, {})
            })]
          })
        }), (0, Mm.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Mm.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Mm.jsxs)("div", {
            className: "TouchInteractKey",
            ...aH("interact"),
            children: [(0, Mm.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Mm.jsx)(zm.d, {
                name: "hand-back-point-up"
              })
            }), (0, Mm.jsx)("div", {
              children: km("hudLayout:previewInteract")
            })]
          })
        }), (0, Mm.jsx)("div", {
          className: "BottomCentre",
          children: (0, Mm.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Mm.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Mm.jsx)(KH, {
                ghost: xm.has("effects")
              })
            }), (0, Mm.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Mm.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...aH("hotbar"),
                children: (0, Mm.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Mm.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Mm.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Mm.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Mm.jsx)(zm.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Fm && (0, Mm.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Mm.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Mm.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, PH.f)("glint"),
                    alt: ""
                  }), (0, Mm.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Mm.jsx)(Lm.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Mm.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Mm.jsx)("div", {
                className: "HotBarRow",
                children: (0, Mm.jsx)("div", {
                  className: Pm()("HotBarContainer Touch", {
                    KeysAbove: Bm
                  }),
                  children: (0, Mm.jsxs)("div", {
                    className: "HotBar",
                    ...aH("hotbar"),
                    children: [(0, Mm.jsxs)("div", {
                      className: Pm()("TouchInventoryKeys", {
                        NoAuraBar: !Fm
                      }),
                      children: [(0, Mm.jsx)("div", {
                        className: Pm()("TouchInventoryKey ShopKey", Im("shop"), {
                          Hidden: !Hm.shop
                        }),
                        ...aH("shop"),
                        children: (0, Mm.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Mm.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Mm.jsx)(zm.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Mm.jsx)("div", {
                        className: Pm()("TouchInventoryKey BagKey", Im("bag"), {
                          Hidden: !Hm.bag
                        }),
                        ...aH("bag"),
                        children: (0, Mm.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Mm.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Mm.jsx)(zm.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Mm.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== lm && lm.map(((mm, Hm) => (0, Mm.jsx)(RH, {
                        item: mm,
                        selected: mm.classList.contains("Selected")
                      }, Hm))), null === lm && XH.map((mm => {
                        const Hm = tH[mm];
                        return (0, Mm.jsx)("div", {
                          className: Pm()("InvenItem", {
                            Selected: 0 === mm
                          }),
                          children: Hm && (0, Mm.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Mm.jsx)(zm.d, {
                              name: Hm
                            })
                          })
                        }, mm)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Mm.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Mm.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Rm && hH.h.map((mm => {
                  const Hm = Rm[mm];
                  return !Hm && "U" === mm && Am && Rm.A ? (0, Mm.jsx)(kH, {
                    id: "use",
                    slot: mm,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: xm
                  }, mm) : Hm && (0, Mm.jsx)(kH, {
                    id: hH.e[mm],
                    slot: mm,
                    face: Hm,
                    className: cH[mm],
                    hidden: xm
                  }, mm)
                })), (0, hH.r)(Hm, Am).map((mm => (0, Mm.jsx)(kH, {
                  id: hH.e[mm],
                  slot: mm,
                  icon: vH[mm].icon,
                  label: km(vH[mm].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: xm
                }, mm))), null === Rm && (0, Mm.jsxs)(Mm.Fragment, {
                  children: [(0, Mm.jsx)(kH, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: xm
                  }), (0, Mm.jsx)(kH, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: xm
                  }), Am && (0, Mm.jsxs)(Mm.Fragment, {
                    children: [(0, Mm.jsx)(kH, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: xm
                    }), (0, Mm.jsx)(kH, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: xm
                    })]
                  }), (0, hH.i)(Am).map((mm => (0, Mm.jsx)(kH, {
                    id: hH.e[mm],
                    slot: mm,
                    icon: vH[mm].icon,
                    label: km(vH[mm].labelKey),
                    hidden: xm
                  }, mm))), (0, Mm.jsx)(kH, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: xm
                  }), (0, Mm.jsx)(kH, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: xm
                  }), (0, Mm.jsx)(kH, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: xm
                  })]
                })]
              })
            })]
          })
        }), (0, Mm.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Mm.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Mm.jsxs)("div", {
              className: Pm()("Joystick Resting HudPreviewJoystick", {
                Floating: !Dm
              }),
              ...aH("joystick"),
              children: [(0, Mm.jsx)("div", {
                className: "JoystickBase"
              }), (0, Mm.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Hm.sprint && (0, Mm.jsx)("div", {
            className: Pm()("TouchSprintHit", Im("sprint"), {
              AtHome: !Dm
            }),
            ...aH("sprint"),
            children: (0, Mm.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Mm.jsx)(zm.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var ZH = Um(1373),
      CH = Um(7535),
      nH = Um(7548);
    const oH = "HudPreviewDoc",
      zH = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      JH = new Set([oH, ...Object.values(zH), ...Object.values(nH.c)]),
      uH = new Set(Xm.A.map(BH.B)),
      TH = new Set(BH.h),
      eH = 'style, link[rel="stylesheet"]';

    function SH(mm, Hm, Um, dm) {
      const xm = new Map,
        Am = new Set,
        Dm = new URL(mm.baseURI).origin,
        Bm = Hm => {
          var Um;
          if ("LINK" !== Hm.nodeName) return !0;
          const dm = null === (Um = Hm.getAttribute("href")) || void 0 === Um ? void 0 : Um.trim();
          if (!dm) return !1;
          try {
            return new URL(dm, mm.baseURI).origin === Dm
          } catch {
            return !1
          }
        };
      let Pm = null;
      const Lm = () => {
          Pm !== (0 === Am.size) && (Pm = 0 === Am.size, null === dm || void 0 === dm || dm(Pm))
        },
        Fm = mm => {
          const Hm = mm.cloneNode(!0);
          if ("LINK" === Hm.tagName) {
            Am.add(Hm);
            const mm = () => {
              Am.delete(Hm), Lm()
            };
            Hm.addEventListener("load", mm), Hm.addEventListener("error", mm), Um && Hm.addEventListener("load", Um)
          }
          return Hm
        },
        hm = () => {
          const dm = function(mm) {
              const Hm = [...mm.body.children].filter((mm => mm.matches(eH)));
              return [...mm.head.querySelectorAll(eH), ...Hm]
            }(mm).filter(Bm),
            Dm = new Set(dm);
          for (const [mm, Hm] of xm) Dm.has(mm) || (Hm.remove(), xm.delete(mm), Am.delete(Hm));
          let Pm = null;
          for (let mm = dm.length - 1; mm >= 0; mm--) {
            const Am = dm[mm];
            let Dm = xm.get(Am);
            Dm ? "STYLE" === Am.tagName && Dm.textContent !== Am.textContent && (Dm.textContent = Am.textContent, null === Um || void 0 === Um || Um()) : (Dm = Fm(Am), xm.set(Am, Dm), Hm.head.insertBefore(Dm, Pm)), Pm = Dm
          }
          Lm()
        };
      hm();
      const bm = new MutationObserver(hm);
      return bm.observe(mm.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), bm.observe(mm.body, {
        childList: !0
      }), () => {
        bm.disconnect()
      }
    }

    function rH(mm, Hm, Um) {
      const dm = [...mm.documentElement.classList].filter((mm => !JH.has(mm) && !TH.has(mm))),
        xm = [...Hm.documentElement.classList].filter((mm => TH.has(mm))),
        Am = [oH, zH.hotbar, zH.hasShop, zH.hasBag, ...Object.values(nH.c)];
      "above" === Um ? Am.push(zH.keysAbove) : "bagOnly" === Um && Am.push(zH.bagOnly), Hm.documentElement.className = [...dm, ...Am, ...xm].join(" ")
    }
    const gH = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      yH = Object.values(nH.g);

    function EH(mm, Hm, Um, dm, xm) {
      let Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Dm = (0, Xm.E)(Um, dm, "joystick"),
        Bm = (0, BH.C)((0, BH.Q)(Um, dm, xm), dm),
        Pm = Bm.classes.filter((mm => !uH.has(mm))),
        Lm = Hm.documentElement,
        Fm = Um.hudLayouts[dm].hudSafe,
        hm = (0, BH.H)(Fm, window.innerWidth, window.innerHeight, VH(), Fm ? (0, BH.S)(Hm) : 0);
      (0, BH.V)({
        ...Bm,
        classes: Pm
      }, {
        vars: Lm,
        safe: Lm,
        classes: Lm
      }), Lm.style.setProperty("--preview-joystick-shift-left", `${hm[3]}px`), Lm.style.setProperty("--preview-joystick-shift-bottom", `${hm[2]}px`), Lm.style.setProperty("--preview-joystick-scale", String(Dm[2])), (0, CH.d)(Lm, Hm, Um, dm, Am);
      for (const bm of gH) Lm.style.setProperty(bm, mm.documentElement.style.getPropertyValue(bm) || "0px");
      for (const bm of yH) Lm.style.setProperty(bm, mm.documentElement.style.getPropertyValue(bm))
    }

    function VH() {
      return (0, BH.O)(hm.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function WH(mm) {
      return (0, BH.x)(VH(), (0, BH.S)(mm))
    }

    function OH(mm, Hm, Um) {
      const dm = mm.documentElement.style,
        xm = (0, BH.N)(Hm),
        Am = dm.getPropertyValue(xm);
      try {
        return Um((mm => {
          dm.setProperty(xm, String(mm))
        }))
      } finally {
        "" === Am ? dm.removeProperty(xm) : dm.setProperty(xm, Am)
      }
    }

    function fH(mm, Hm) {
      const [Um, dm] = OH(mm, "hotbar", (Hm => {
        const Um = Um => {
          var dm, xm;
          return Hm(Um), null !== (dm = null === (xm = mm.querySelector(".HotBarGameItemsContainer")) || void 0 === xm ? void 0 : xm.getBoundingClientRect().width) && void 0 !== dm ? dm : 0
        };
        return [Um(1), Um(Xm.d)]
      }));
      return Um <= 0 ? Xm.d : Math.min(Xm.d, Math.max(1, Math.floor(dm / Um / Hm + 1e-6) * Hm))
    }
    const GH = 3,
      wH = .5,
      YH = mm => mm.right - mm.left;
    const iH = (mm, Hm) => Math.abs((0, Gm.d)(mm).x - (0, Gm.d)(Hm).x) + Math.abs((0, Gm.d)(mm).y - (0, Gm.d)(Hm).y) + Math.abs(YH(mm) - YH(Hm));

    function mU(mm, Hm, Um, dm, xm) {
      let {
        canKeep: Am = () => !0,
        passes: Dm = GH,
        before: Bm
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Pm = Hm.hudLayouts[Um].hudLocked.filter(Am);
      if (0 === Pm.length) return Hm;
      const Lm = [...Tm.b].filter((dm => !Pm.includes(dm) && (0, Xm.E)(mm, Um, dm).join() === (0, Xm.E)(Hm, Um, dm).join())),
        Fm = mm => {
          const Hm = (0, Gm.M)(Lm.flatMap((Hm => mm[Hm] ? [mm[Hm]] : [])));
          return {
            ...mm,
            cluster: null !== Hm && void 0 !== Hm ? Hm : void 0
          }
        };
      let hm = null;
      const bm = mm => {
          hm = mm;
          const Hm = xm(mm);
          return Hm && {
            ...Hm,
            boxes: Fm(Hm.boxes)
          }
        },
        am = Bm ? {
          ...Bm,
          boxes: Fm(Bm.boxes)
        } : bm(mm),
        km = am && bm(Hm);
      if (!am || !km) return Hm;
      const Rm = am.boxes;
      let lm = km.boxes;
      const Im = am.keysAbove !== km.keysAbove,
        Nm = Im || Boolean(am.shopAlone) !== Boolean(km.shopAlone),
        sm = new Set(Pm.filter((mm => !(0, Tm.y)(mm) || !("bag" === mm ? Im : Nm))));
      let pm = Hm;
      for (let Qm = 0; Qm < Dm && sm.size > 0; Qm++) {
        var Mm, Km;
        const mm = new Map;
        for (const Hm of sm) {
          const xm = Rm[Hm],
            Am = lm[Hm],
            Dm = xm && Am ? HU((0, Xm.E)(pm, Um, Hm), xm, Am, dm) : null;
          Dm ? mm.set(Hm, Dm) : sm.delete(Hm)
        }
        if (0 === mm.size) break;
        let xm = pm;
        for (const [Hm, dm] of mm) xm = (0, Xm.tb)(xm, Um, Hm, dm);
        const Am = null === (Mm = bm(xm)) || void 0 === Mm ? void 0 : Mm.boxes;
        if (!Am) return Hm;
        let Dm = pm;
        for (const [Hm, dm] of mm) {
          const mm = Am[Hm];
          mm && iH(Rm[Hm], mm) < iH(Rm[Hm], lm[Hm]) - wH ? Dm = (0, Xm.tb)(Dm, Um, Hm, dm) : sm.delete(Hm)
        }
        if (Dm === pm) break;
        const Bm = [...mm.keys()].every((mm => sm.has(mm)));
        pm = Bm ? xm : Dm;
        const Pm = Bm ? Am : null === (Km = bm(pm)) || void 0 === Km ? void 0 : Km.boxes;
        if (!Pm) return Hm;
        lm = Pm
      }
      return hm !== pm && xm(pm), pm
    }

    function HU(mm, Hm, Um, dm) {
      let [xm, Am, Dm] = mm;
      const Bm = {};
      YH(Um) > 0 && Math.abs(YH(Hm) - YH(Um)) > wH && (Bm.scale = Math.max(Xm.f, Math.min(Xm.d, Dm * YH(Hm) / YH(Um))));
      const Pm = (0, Gm.d)(Hm).x - (0, Gm.d)(Um).x,
        Lm = (0, Gm.d)(Hm).y - (0, Gm.d)(Um).y;
      return (Math.abs(Pm) > wH || Math.abs(Lm) > wH) && (Bm.dx = xm + Pm / dm.width, Bm.dy = Am + Lm / dm.height), void 0 === Bm.scale && void 0 === Bm.dx ? null : Bm
    }
    const UU = 40,
      dU = 5,
      xU = 6,
      AU = UU / 2,
      DU = 8;
    let BU = 0;

    function PU() {
      return BU > 0
    }
    const LU = mm => 0 === mm.dx && 0 === mm.dy,
      FU = .001,
      hU = mm => Math.abs(mm.dx) >= 5e-4 || Math.abs(mm.dy) >= 5e-4 ? mm : {
        dx: mm.dx,
        dy: mm.dy < 0 ? -.001 : FU
      };

    function bU(mm) {
      let {
        preview: Hm,
        stageRef: Um,
        ringRef: dm,
        centreLineRef: Am,
        snapCentre: Dm,
        ready: Bm,
        measure: Pm,
        k: Lm,
        viewport: Fm,
        boxes: hm,
        pieces: bm,
        selected: am,
        insets: km,
        layout: Rm,
        canMove: lm,
        onSelect: Im,
        onMove: Nm,
        newHud: sm = !1
      } = mm;
      const pm = (0, xm.useRef)(null),
        Mm = (0, xm.useCallback)((() => null !== pm.current), []),
        Km = (mm, Hm) => {
          if (!Hm) return null;
          const Um = (0, Gm.d)(mm.origin),
            dm = (0, Gm.d)(Hm),
            xm = (mm.to.dx - mm.from.dx) * Fm.width,
            Am = (mm.to.dy - mm.from.dy) * Fm.height,
            Dm = Hm.right - Hm.left,
            Bm = Hm.bottom - Hm.top;
          return {
            skew: {
              x: dm.x - Um.x - xm,
              y: dm.y - Um.y - Am
            },
            box: {
              left: Um.x - Dm / 2,
              top: Um.y - Bm / 2,
              right: Um.x + Dm / 2,
              bottom: Um.y + Bm / 2
            }
          }
        },
        Qm = (mm, Um) => {
          var xm;
          const Dm = pm.current;
          if (!Dm || Dm.pointerId !== mm.pointerId) return;
          pm.current = null, null === (xm = Am.current) || void 0 === xm || xm.classList.remove("Shown", "Snapped");
          const Bm = dm.current;
          if (Bm && null !== Dm.ringStyle && Bm.setAttribute("style", Dm.ringStyle), Um && Dm.moved) {
            const mm = LU(Dm.to) ? null : Pm(Dm.id),
              Hm = mm ? (0, Gm.K)(mm, (0, Gm.J)(Fm.width, Fm.height, km)) : {
                x: 0,
                y: 0
              },
              Um = {
                dx: Dm.to.dx + Hm.x / Fm.width,
                dy: Dm.to.dy + Hm.y / Fm.height
              },
              dm = LU(Dm.to) ? Um : hU(Um);
            Nm(Dm.id, dm.dx, dm.dy)
          } else Hm(Dm.id, null), Um && Dm.tapPick && Im(Dm.tapPick)
        };
      return {
        busy: Mm,
        handlers: {
          onPointerDown: mm => {
            var Hm;
            if (!Bm || pm.current || !mm.target.closest(".HudPreviewHandle")) return;
            const dm = Um.current.getBoundingClientRect(),
              xm = {
                x: (mm.clientX - dm.left) / Lm,
                y: (mm.clientY - dm.top) / Lm
              },
              Am = (0, Gm.B)(xm, bm, UU / Lm),
              Dm = null !== am ? Tm.k.get(am) : void 0,
              Pm = void 0 !== Dm && null !== (0, Gm.B)(xm, bm.filter((mm => {
                let {
                  id: Hm
                } = mm;
                return Dm.has(Hm)
              })), UU / Lm),
              Fm = null !== am && (0, Xm.X)(am) ? hm[am] : void 0,
              km = void 0 !== Fm && (0, Gm.e)(Fm, xm) && (Am === am || null !== Am && (0, DH.v)(Am, Rm.hudElements[Am], sm)),
              Nm = Pm || km ? am : null,
              Mm = null !== Nm,
              Km = null !== Nm && void 0 !== Nm ? Nm : Am;
            if (!Km) return;
            if (function(mm) {
                BU++;
                const Hm = Um => {
                  Um.pointerId === mm && (BU = Math.max(0, BU - 1), window.removeEventListener("pointerup", Hm, !0), window.removeEventListener("pointercancel", Hm, !0))
                };
                window.addEventListener("pointerup", Hm, !0), window.addEventListener("pointercancel", Hm, !0)
              }(mm.pointerId), !lm(Km)) return void Im(Mm && Am ? Am : Km);
            Im(Km);
            const [Qm, qm] = null !== (Hm = Rm.hudElements[Km]) && void 0 !== Hm ? Hm : [0, 0], cm = {
              dx: Qm,
              dy: qm
            }, tm = {
              skew: {
                x: 0,
                y: 0
              },
              box: hm[Km]
            };
            pm.current = {
              id: Km,
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startY: mm.clientY,
              origin: hm[Km],
              from: cm,
              to: cm,
              moved: !1,
              home: LU(cm) ? {
                centre: (0, Gm.d)(hm[Km]),
                anchor: tm
              } : null,
              away: LU(cm) ? null : tm,
              anchor: tm,
              ringStyle: null,
              tapPick: Mm ? Am : null
            }, mm.currentTarget.setPointerCapture(mm.pointerId)
          },
          onPointerMove: mm => {
            const Um = pm.current;
            if (!Um || Um.pointerId !== mm.pointerId) return;
            const xm = mm.clientX - Um.startX,
              Bm = mm.clientY - Um.startY;
            if (!Um.moved && Math.hypot(xm, Bm) < dU) return;
            const hm = !Um.moved;
            var bm, am;
            (Um.moved = !0, hm) && (Um.ringStyle = null !== (bm = null === (am = dm.current) || void 0 === am ? void 0 : am.getAttribute("style")) && void 0 !== bm ? bm : null);
            const Rm = (0, Gm.J)(Fm.width, Fm.height, km);
            if (!Um.home) {
              var lm;
              Um.to = {
                dx: 0,
                dy: 0
              }, Hm(Um.id, Um.to);
              const mm = Pm(Um.id),
                dm = null !== (lm = Km(Um, mm)) && void 0 !== lm ? lm : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Um.origin
                },
                xm = (0, Gm.d)(Um.origin);
              Um.home = {
                centre: mm ? (0, Gm.d)(mm) : {
                  x: xm.x - Um.from.dx * Fm.width,
                  y: xm.y - Um.from.dy * Fm.height
                },
                anchor: dm
              }
            }
            const Im = Um.home;
            let Nm = !1;
            const Mm = mm => {
                Nm = !1;
                let dm = (0, Gm.q)(mm.box, xm / Lm, Bm / Lm, Rm);
                const Am = Fm.width / 2;
                if (Dm && Math.abs((0, Gm.d)(Um.origin).x + dm.x - Am) <= DU / Lm) {
                  const Hm = Am - (0, Gm.d)(Um.origin).x,
                    xm = (0, Gm.q)(mm.box, Hm, dm.y, Rm);
                  Nm = Math.abs(xm.x - Hm) < .01, Nm && (dm = xm)
                }
                const Pm = (0, Gm.v)(Um.from, dm.x - mm.skew.x, dm.y - mm.skew.y, Fm.width, Fm.height);
                Um.to = hU(Pm), Um.anchor = mm, Hm(Um.id, Um.to)
              },
              Qm = (0, Gm.q)(Im.anchor.box, xm / Lm, Bm / Lm, Rm),
              qm = Am.current,
              cm = (0, Gm.d)(Um.origin),
              tm = ((0, Xm.V)(Um.id, sm) ? AU : xU) / Lm;
            if (Math.abs(cm.x + Qm.x - Im.centre.x) <= tm && Math.abs(cm.y + Qm.y - Im.centre.y) <= tm) Um.to = {
              dx: 0,
              dy: 0
            }, Um.anchor = Im.anchor, Nm = Dm && Math.abs(Im.centre.x - Fm.width / 2) < 1, Hm(Um.id, Um.to);
            else if (Um.away) Mm(Um.away);
            else {
              var jm;
              Mm(Im.anchor), Um.away = null !== (jm = Km(Um, Pm(Um.id))) && void 0 !== jm ? jm : Im.anchor, Mm(Um.away)
            }
            null === qm || void 0 === qm || qm.classList.add("Shown"), null === qm || void 0 === qm || qm.classList.toggle("Snapped", Nm), (mm => {
              const Hm = dm.current;
              if (Hm) {
                const {
                  skew: Um,
                  box: dm
                } = mm.anchor;
                Hm.style.left = dm.left * Lm + "px", Hm.style.top = dm.top * Lm + "px", Hm.style.width = (dm.right - dm.left) * Lm + "px", Hm.style.height = (dm.bottom - dm.top) * Lm + "px", Hm.style.translate = `${((mm.to.dx-mm.from.dx)*Fm.width+Um.x)*Lm}px ${((mm.to.dy-mm.from.dy)*Fm.height+Um.y)*Lm}px`
              }
            })(Um)
          },
          onPointerUp: mm => {
            Qm(mm, !0)
          },
          onPointerCancel: mm => {
            Qm(mm, !1)
          }
        }
      }
    }
    var aU = Um(11155),
      kU = Um(8408),
      RU = Um(8356),
      lU = Um(8412),
      IU = Um(8415);
    const NU = "<!DOCTYPE html><html><head></head><body></body></html>";

    function sU(mm) {
      return mm.map((mm => {
        let {
          id: Hm,
          box: Um
        } = mm;
        return `${Hm}:${Um.left},${Um.top},${Um.right},${Um.bottom}`
      })).join(";")
    }

    function pU(mm) {
      const Hm = [],
        Um = Hm => (0, Xm.V)(Hm) && !mm.documentElement.classList.contains((0, BH.E)(Hm));
      for (const Bm of mm.querySelectorAll(`[${Tm.d}]`)) {
        if (Bm.matches(".TouchInventoryKey.Hidden")) continue;
        const mm = Um(Bm.getAttribute(Tm.d)) ? Bm.querySelector(".ScaleOnHover") : null,
          dm = (null !== mm && void 0 !== mm ? mm : Bm).getBoundingClientRect();
        (dm.width > 0 || dm.height > 0) && Hm.push({
          id: Bm.getAttribute(Tm.d),
          box: (0, Gm.i)(dm)
        })
      }
      const dm = mm => (0, Gm.M)(Hm.filter((Hm => {
          let {
            id: Um
          } = Hm;
          return mm(Um)
        })).map((mm => {
          let {
            box: Hm
          } = mm;
          return Hm
        }))),
        xm = {};
      for (const Bm of new Set(Hm.map((mm => mm.id)))) xm[Bm] = dm((mm => mm === Bm));
      for (const [Bm, Pm] of Tm.k) {
        const mm = dm((mm => Pm.has(mm)));
        mm && (xm[Bm] = mm)
      }
      const Am = mm.querySelector(".TouchInventoryKeys"),
        Dm = Am ? (0, Gm.i)(Am.getBoundingClientRect()) : null;
      return {
        boxes: xm,
        pieces: Hm,
        pairHome: Dm
      }
    }

    function MU(mm, Hm, Um) {
      const dm = Hm.right - Hm.left,
        xm = Hm.bottom - Hm.top;
      return OH(mm, "cluster", (Hm => {
        const Am = Um => {
            Hm(Um);
            const dm = [...mm.querySelectorAll(`[${Tm.d}]:not(.HudPreviewGhost)`)].filter((mm => Tm.b.has(mm.getAttribute(Tm.d)))).map((mm => (0, Gm.i)(mm.getBoundingClientRect()))),
              xm = (0, Gm.M)(dm);
            return xm ? {
              w: xm.right - xm.left,
              h: xm.bottom - xm.top
            } : null
          },
          Dm = mm => !mm || mm.w <= dm && mm.h <= xm,
          Bm = Am(1),
          Pm = Am(Xm.d);
        if (!Bm || Dm(Pm)) return Xm.d;
        const Lm = (mm, Hm, Um) => Hm > mm ? 1 + (Um - mm) * (Xm.d - 1) / (Hm - mm) : Xm.d;
        let Fm = Math.floor(Math.min(Xm.d, Lm(Bm.w, Pm.w, dm), Lm(Bm.h, Pm.h, xm)) / Um + 1e-6) * Um;
        for (; Fm > 1 && !Dm(Am(Fm));) Fm = Math.round(100 * (Fm - Um)) / 100;
        return Math.max(1, Fm)
      }))
    }

    function KU(mm) {
      rH(document, mm, "ends");
      const Hm = (0, IU.i)(mm);
      return rH(document, mm, Hm), (0, RU.i)(mm, {
        inGame: !1
      }), Hm
    }

    function QU(mm) {
      return "above" === KU(mm)
    }

    function qU(mm) {
      const Hm = mm.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Hm && "1" === getComputedStyle(Hm).getPropertyValue("--touch-shop-above").trim()
    }

    function cU(mm, Hm) {
      let {
        layout: Um,
        orientation: dm,
        viewport: Am,
        replicaKey: Dm,
        joystickFixed: Bm,
        newHud: Pm = !1,
        busy: Lm
      } = Hm;
      const [Fm, hm] = (0, xm.useState)(null), [bm, am] = (0, xm.useState)({
        boxes: {},
        pieces: []
      }), [km, Rm] = (0, xm.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [lm, Im] = (0, xm.useState)("ends"), [Nm, sm] = (0, xm.useState)(!1), [pm, Mm] = (0, xm.useState)(!1), Km = (0, xm.useCallback)((mm => {
        sm(mm), mm && Mm(!0)
      }), []), Qm = Um.hudLayouts[dm].hudSafe;
      (0, xm.useLayoutEffect)((() => function(mm, Hm) {
        const Um = mm.contentDocument;
        try {
          Um.open(), Um.write(NU), Um.close()
        } catch {
          const Um = () => {
            const dm = mm.contentDocument;
            "about:srcdoc" === (null === dm || void 0 === dm ? void 0 : dm.URL) && "complete" === dm.readyState && (mm.removeEventListener("load", Um), Hm(dm))
          };
          return mm.addEventListener("load", Um), mm.srcdoc = NU, () => {
            mm.removeEventListener("load", Um)
          }
        }
        return Hm(Um), () => {}
      }(mm.current, hm)), [mm]);
      const qm = (0, xm.useCallback)((() => {
          Fm && ((0, DH.x)(Fm), function(mm) {
            const Hm = mm.querySelector(`.${qH.q}`),
              Um = Hm ? `${Hm.offsetHeight}px` : "",
              dm = mm.documentElement.style;
            dm.getPropertyValue(qH.j) !== Um && dm.setProperty(qH.j, Um)
          }(Fm), am(pU(Fm)), Rm(function(mm, Hm) {
            const Um = WH(mm),
              [dm, xm, Am, Dm] = Hm ? (0, BH.z)(Hm, window.innerWidth, window.innerHeight, Um) : Um;
            return {
              top: dm,
              right: xm,
              bottom: Am,
              left: Dm
            }
          }(Fm, Qm)))
        }), [Fm, Qm]),
        cm = (0, xm.useCallback)((() => {
          Fm && Im(KU(Fm))
        }), [Fm]),
        Xm = (0, xm.useRef)((() => {}));
      return Xm.current = () => {
        cm(), Lm() || qm()
      }, (0, xm.useLayoutEffect)((() => {
        if (Fm) return SH(document, Fm, (() => {
          Xm.current()
        }), Km)
      }), [Fm, Km]), (0, xm.useLayoutEffect)(cm, [cm, Am]), (0, xm.useLayoutEffect)((() => {
        Fm && (rH(document, Fm, lm), EH(document, Fm, Um, dm, Bm, Pm), cm(), qm())
      }), [Fm, Um, dm, lm, Dm, Bm, Pm, Am, qm, cm]), (0, xm.useEffect)((() => {
        var mm;
        if (!Fm) return;
        const Hm = new ResizeObserver((() => {
          Lm() || qm()
        }));
        for (const Um of Fm.querySelectorAll(`[${Tm.d}]`)) Hm.observe(Um);
        return null === (mm = Fm.fonts) || void 0 === mm || mm.ready.then(qm), () => {
          Hm.disconnect()
        }
      }), [Fm, qm, Lm, Dm]), {
        doc: Fm,
        boxes: bm.boxes,
        pieces: bm.pieces,
        insets: km,
        keysAbove: "above" === lm,
        ready: Nm,
        settled: pm
      }
    }
    const vU = 250;

    function XU(mm) {
      var Hm;
      const {
        layout: Um,
        orientation: Am,
        selected: Dm,
        onSelect: Bm,
        onMove: Lm,
        canMove: Fm,
        actionButtons: hm,
        joystickFixed: bm,
        presence: am,
        keyNames: km,
        maxHeight: lm,
        apiRef: Im,
        newHud: Nm
      } = mm, {
        t: sm
      } = (0, dm.I)(), pm = function() {
        const [mm, Hm] = (0, Om.d)();
        return (0, xm.useMemo)((() => ({
          width: mm,
          height: Hm
        })), [mm, Hm])
      }(), Km = (null !== (Hm = (0, Rm.h)("maxAuraLevel")) && void 0 !== Hm ? Hm : 0) > 0, Qm = Um.hudLayouts[Am], qm = (0, xm.useRef)(null), cm = (0, xm.useRef)(null), tm = (0, xm.useRef)(null), jm = (0, xm.useRef)(null), Zm = (0, xm.useRef)(null), Cm = (0, xm.useRef)(null), om = (0, fm.e)(qm).width, Jm = om > 0 ? (0, Gm.F)(om, pm.width, pm.height, lm) : 0, um = (0, xm.useRef)((() => !1)), em = (0, xm.useCallback)((() => um.current()), []), Sm = `${hm}:${bm}:${Km}:${Nm}`, {
        doc: rm,
        boxes: gm,
        pieces: ym,
        insets: Em,
        keysAbove: Vm,
        ready: Wm,
        settled: PH
      } = cU(tm, {
        layout: Um,
        orientation: Am,
        viewport: pm,
        replicaKey: Sm,
        joystickFixed: bm,
        newHud: Nm,
        busy: em
      }), LH = (0, xm.useCallback)((function(mm) {
        rm && function(mm, Hm, Um, dm, xm) {
          EH(document, mm, Hm, Um, dm, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === xm ? QU(mm) : ("bag" !== xm && "inventory" !== xm && "hotbar" !== xm || (0, kU.c)(mm), (0, lU.p)(mm))
        }(rm, mm, Am, bm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Nm)
      }), [rm, Am, bm, Nm]), FH = (0, xm.useCallback)((mm => {
        if (!rm || !PH) return null;
        LH(mm);
        const Hm = QU(rm),
          Um = function(mm, Hm) {
            let {
              boxes: Um,
              pieces: dm,
              pairHome: xm
            } = mm;
            const Am = dm.find((mm => Tm.h.has(mm.id)));
            if (!Am || !xm) return Um;
            const Dm = (0, Gm.d)(xm),
              Bm = Hm(Am.id),
              Pm = YH(Am.box) / Bm / 2,
              Lm = (Am.box.bottom - Am.box.top) / Bm / 2;
            return {
              ...Um,
              inventory: {
                left: Dm.x - Pm,
                top: Dm.y - Lm,
                right: Dm.x + Pm,
                bottom: Dm.y + Lm
              }
            }
          }(pU(rm), (Hm => (0, Xm.E)(mm, Am, Hm)[2]));
        return {
          boxes: Um,
          keysAbove: Hm,
          shopAlone: qU(rm)
        }
      }), [rm, PH, LH, Am]), hH = (0, xm.useRef)(null), bH = (0, xm.useRef)(null), aH = (0, xm.useRef)(Um);
      aH.current = Um;
      const kH = (0, xm.useCallback)((() => {
        null !== hH.current && (cancelAnimationFrame(hH.current), hH.current = null)
      }), []);
      (0, xm.useEffect)((() => kH), [Um, kH]);
      const RH = (0, xm.useRef)(-1 / 0),
        {
          lockable: lH
        } = mm,
        IH = (0, xm.useCallback)((function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (LH(mm, Hm), RH.current = performance.now(), !PH || 0 === Um.hudLayouts[Am].hudLocked.length) return;
          const dm = Um;
          kH(), hH.current = requestAnimationFrame((() => {
            var Um;
            if (hH.current = null, aH.current !== dm) return;
            const xm = (null === (Um = bH.current) || void 0 === Um ? void 0 : Um.from) === dm ? bH.current.measured : FH(dm);
            xm && (bH.current = {
              from: dm,
              measured: xm
            }), LH(xm ? mU(dm, mm, Am, pm, FH, {
              canKeep: lH,
              passes: 1,
              before: xm
            }) : mm, Hm)
          }))
        }), [LH, PH, Um, Am, pm, FH, lH, kH]),
        NH = bU({
          preview: (mm, Hm) => {
            Hm ? IH((0, Xm.tb)(Um, Am, mm, Hm), mm) : (kH(), LH(Um, mm))
          },
          stageRef: cm,
          ringRef: jm,
          centreLineRef: Zm,
          snapCentre: Um.hudSnapCentre,
          ready: PH,
          measure: mm => {
            const Hm = rm && Wm ? pU(rm).boxes[mm] : void 0;
            return Hm && (0, Gm.l)(Hm, pm.width, pm.height) ? Hm : null
          },
          k: Jm,
          viewport: pm,
          boxes: gm,
          pieces: ym,
          selected: Dm,
          insets: Em,
          layout: Qm,
          canMove: Fm,
          onSelect: Bm,
          onMove: (mm, Hm, Um) => {
            kH(), Lm(mm, Hm, Um)
          },
          newHud: Nm
        });
      (0, xm.useLayoutEffect)((() => {
        um.current = NH.busy
      }), [NH.busy]);
      const sH = (0, xm.useRef)([]),
        pH = (0, xm.useRef)(Qm.hudElements);
      (0, xm.useEffect)((() => {
        for (const xm of Object.keys(Qm.hudElements)) {
          var mm, Hm, Um, dm;
          (null !== (mm = null === (Hm = Qm.hudElements[xm]) || void 0 === Hm ? void 0 : Hm[2]) && void 0 !== mm ? mm : 1) > (null !== (Um = null === (dm = pH.current[xm]) || void 0 === dm ? void 0 : dm[2]) && void 0 !== Um ? Um : 1) && Fm(xm) && !(0, DH.v)(xm, Qm.hudElements[xm], Nm) && sH.current.push(...(0, Tm.C)(xm, Vm, Fm))
        }
        pH.current = Qm.hudElements
      }), [Qm.hudElements, Fm, Vm, Nm]), (0, xm.useEffect)((() => {
        if (!Wm) return;
        const mm = (0, Gm.J)(pm.width, pm.height, Em);
        for (const Um of (0, Tm.z)(sH.current.splice(0), gm, mm, Fm)) {
          const dm = gm[Um];
          if (!dm || NH.busy() || !(0, Gm.l)(dm, pm.width, pm.height)) continue;
          const xm = (0, Gm.K)(dm, mm);
          if (0 !== xm.x || 0 !== xm.y) {
            var Hm;
            const [mm, dm] = null !== (Hm = Qm.hudElements[Um]) && void 0 !== Hm ? Hm : [0, 0];
            Lm(Um, mm + xm.x / pm.width, dm + xm.y / pm.height, !0)
          }
        }
      }), [gm, Wm]), (0, xm.useImperativeHandle)(Im, (() => ({
        setScale: (mm, Hm) => {
          IH((0, Xm.tb)(Um, Am, mm, {
            scale: Hm
          }))
        },
        setKeyStyle: mm => {
          LH({
            ...Um,
            ...mm
          })
        },
        keepLocks: (mm, Hm) => (kH(), mU(mm, Hm, Am, pm, FH, {
          canKeep: lH
        })),
        setSafe: mm => {
          const Hm = (0, BH.z)(mm, pm.width, pm.height, WH(null !== rm && void 0 !== rm ? rm : document));
          IH((0, Xm.Ab)(Um, Am, mm)), Cm.current && (Cm.current.style.inset = Hm.map((mm => mm * Jm + "px")).join(" "))
        }
      })), [LH, IH, FH, kH, lH, rm, Um, Am, pm, Jm]);
      const MH = (0, Xm.q)(Qm.hudElements),
        KH = Dm ? gm[Dm] : void 0,
        QH = Dm ? (0, Tm.x)(Dm, hm, sm, km) : "",
        qH = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        cH = Dm && KH ? function(mm, Hm, Um, dm, xm, Am, Dm) {
          var Bm;
          let Pm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Lm = (Hm.left + Hm.right) / 2,
            Fm = (Hm.top + Hm.bottom) / 2,
            hm = ([...Um].reduce(((mm, Hm) => mm + (UH.test(Hm) ? mH : im)), 0) * Dm + HH) / xm,
            bm = Ym * Dm / xm,
            am = dH / xm,
            km = {
              Above: {
                left: Lm - hm / 2,
                top: Hm.top - am - bm,
                right: Lm + hm / 2,
                bottom: Hm.top - am
              },
              Below: {
                left: Lm - hm / 2,
                top: Hm.bottom + am,
                right: Lm + hm / 2,
                bottom: Hm.bottom + am + bm
              },
              Left: {
                left: Hm.left - am - hm,
                top: Fm - bm / 2,
                right: Hm.left - am,
                bottom: Fm + bm / 2
              },
              Right: {
                left: Hm.right + am,
                top: Fm - bm / 2,
                right: Hm.right + am + hm,
                bottom: Fm + bm / 2
              }
            },
            Rm = (0, Tm.n)(mm, Pm),
            lm = dm.filter((Um => {
              let {
                id: dm,
                box: xm
              } = Um;
              return dm !== mm && !(Rm.includes(dm) && AH(xm, Hm))
            }));
          return null !== (Bm = xH.find((mm => {
            const Hm = km[mm];
            return Hm.left >= 0 && Hm.top >= 0 && Hm.right <= Am.width && Hm.bottom <= Am.height && !lm.some((mm => {
              let {
                box: Um
              } = mm;
              return (0, Gm.n)(Hm, Um, 0)
            }))
          }))) && void 0 !== Bm ? Bm : null
        }(Dm, KH, QH, ym, Jm, pm, qH, Nm) : null,
        vH = Dm ? (0, wm.g)(Dm, ym, Qm, Nm) : [],
        XH = new Set((0, DH.s)(Qm.hudElements, Nm)),
        tH = vH.join(),
        CH = (0, xm.useRef)(mm.onReady);
      CH.current = mm.onReady, (0, xm.useEffect)((() => {
        var mm;
        null === (mm = CH.current) || void 0 === mm || mm.call(CH, PH)
      }), [PH]);
      const nH = (0, xm.useRef)(mm.onMeasured);
      (0, xm.useLayoutEffect)((() => {
        nH.current = mm.onMeasured
      }));
      const oH = (0, xm.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        zH = [sU(ym), pm.width, pm.height, Em.top, Em.right, Em.bottom, Em.left, Wm, Sm].join("|");
      (0, xm.useEffect)((() => {
        const mm = tH ? tH.split(",") : [],
          Hm = () => {
            var Hm;
            null === (Hm = nH.current) || void 0 === Hm || Hm.call(nH, gm, mm, oH.current.caps)
          };
        let Um;
        const dm = () => {
          const mm = aH.current;
          if (!rm || mm === oH.current.layout && zH === oH.current.input) return !1;
          const xm = RH.current + vU - performance.now();
          return mm === oH.current.layout && (xm > 0 || em()) ? (Um = setTimeout((() => {
            dm() && Hm()
          }), Math.max(xm, vU / 4)), !1) : (oH.current = {
            layout: mm,
            input: zH,
            caps: {
              hotbar: fH(rm, Xm.g),
              cluster: MU(rm, (0, Gm.J)(pm.width, pm.height, Em), Xm.g)
            }
          }, !0)
        };
        return dm(), Hm(), () => {
          clearTimeout(Um)
        }
      }), [gm, tH, rm, pm, Em, zH, em]);
      const JH = mm => ({
        left: mm.left * Jm,
        top: mm.top * Jm,
        width: (mm.right - mm.left) * Jm,
        height: (mm.bottom - mm.top) * Jm
      });
      return (0, Mm.jsx)("div", {
        ref: qm,
        className: "HudPreviewBox",
        style: {
          height: pm.height * Jm
        },
        children: (0, Mm.jsxs)("div", {
          ref: cm,
          className: "HudPreviewStage",
          style: {
            width: pm.width * Jm,
            height: pm.height * Jm
          },
          children: [(0, Mm.jsx)("iframe", {
            ref: tm,
            className: "HudPreviewFrame",
            title: sm("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: pm.width,
              height: pm.height,
              transform: `scale(${Jm})`
            }
          }), rm && (0, nm.createPortal)((0, Mm.jsx)(jH, {
            presence: am,
            portraitPhone: (0, ZH.t)(pm.width, pm.height),
            hidden: MH,
            actionButtons: hm,
            joystickFixed: bm,
            keysAbove: Vm,
            auraBar: Km,
            moved: XH,
            newHud: Nm
          }), rm.body), (0, Mm.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...NH.handlers,
            ...aU.e,
            children: [(0, Mm.jsx)("div", {
              ref: Cm,
              className: "HudPreviewSafeZone",
              style: {
                top: Em.top * Jm,
                right: Em.right * Jm,
                bottom: Em.bottom * Jm,
                left: Em.left * Jm
              }
            }), ym.map(((mm, Hm) => {
              let {
                id: Um,
                box: dm
              } = mm;
              return (0, Mm.jsx)("div", {
                className: "HudPreviewHandle",
                style: JH((0, Gm.s)(dm, UU / Jm))
              }, `${Um}:${Hm}`)
            })), Qm.hudLocked.filter((mm => !(0, DH.o)(mm, Nm))).map((mm => {
              const Hm = gm[mm];
              return Hm && (0, Mm.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Hm.right * Jm,
                  top: Hm.top * Jm
                },
                children: (0, Mm.jsx)(zm.d, {
                  name: "lock"
                })
              }, mm)
            })), (0, Mm.jsx)("div", {
              ref: Zm,
              className: "HudPreviewCentreLine",
              style: {
                left: pm.width / 2 * Jm
              }
            }), Dm && KH && (0, Mm.jsx)("div", {
              ref: jm,
              className: Pm()("HudPreviewRing", {
                Fixed: !Fm(Dm),
                Overlap: vH.length > 0
              }),
              style: JH(KH),
              children: cH && (0, Mm.jsx)("span", {
                className: Pm()("HudPreviewRingLabel", cH),
                children: QH
              })
            })]
          })]
        })
      })
    }
    var tU = Um(6311),
      jU = Um(1943);
    const ZU = "hudFullScreen";

    function CU(mm) {
      let {
        onClose: Hm,
        onUndo: Um,
        undoSteps: Am,
        closePopup: Dm,
        children: Bm,
        ...Lm
      } = mm;
      const {
        t: hm
      } = (0, dm.I)(), bm = (0, xm.useRef)(null);
      (0, Wm.v)("popup", bm, Hm),
      function(mm) {
        const Hm = (0, xm.useRef)(mm);
        Hm.current = mm, (0, xm.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [ZU]: !0
          }, "");
          let mm = !1;
          const Um = () => {
            mm = !0, Hm.current()
          };
          return window.addEventListener("popstate", Um), () => {
            var Hm;
            window.removeEventListener("popstate", Um), !mm && null !== (Hm = window.history.state) && void 0 !== Hm && Hm[ZU] && window.history.back()
          }
        }), [])
      }(Hm), (0, xm.useEffect)((() => {
        function mm(mm) {
          if ("Escape" === mm.key) {
            if (mm.stopPropagation(), mm.repeat) return;
            (null !== Dm && void 0 !== Dm ? Dm : Hm)()
          }
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [Hm, Dm]);
      const [am, km] = (0, xm.useState)(!1), {
        onReady: Rm
      } = Lm, lm = (0, xm.useCallback)((mm => {
        km(mm), null === Rm || void 0 === Rm || Rm(mm)
      }), [Rm]), Im = (0, xm.useRef)(null), Nm = (0, xm.useRef)(null);
      (0, tU.e)(Im, !am), (0, tU.e)(Nm, !am);
      const sm = (0, xm.useRef)(null),
        pm = (0, fm.e)(sm).height;
      return (0, nm.createPortal)((0, Mm.jsxs)("div", {
        ref: bm,
        className: Pm()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Lm.orientation
        }),
        children: [(0, Mm.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Mm.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Mm.jsx)("div", {
              ref: Im,
              children: (0, Mm.jsx)(Fm.X, {
                className: "HudEditorUndo",
                disabled: 0 === Am,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Um,
                children: hm("hudLayout:undo")
              })
            }), (0, Mm.jsx)(Fm.d, {
              className: "HudEditorDone",
              onClick: Hm,
              padDefaultFocus: !0,
              children: hm("hudLayout:done")
            })]
          }), (0, Mm.jsx)("div", {
            ref: Nm,
            className: "HudEditorScroll",
            children: Bm
          })]
        }), (0, Mm.jsx)("div", {
          ref: sm,
          className: "HudEditorStage",
          children: pm > 0 && (0, Mm.jsx)(XU, {
            ...Lm,
            maxHeight: pm,
            onReady: lm
          })
        })]
      }), (0, jU.e)())
    }
    var nU = Um(13816);
    const oU = [{
        colour: Um(5029).e,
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
      zU = 250;

    function JU(mm) {
      let {
        colour: Hm,
        previewApi: Um,
        flushRef: Am
      } = mm;
      const {
        t: Dm
      } = (0, dm.I)(), [Bm, Pm] = (0, xm.useState)(null), Lm = (0, xm.useRef)(null), Fm = (0, xm.useRef)(), hm = (0, xm.useRef)(!1), bm = (0, xm.useCallback)((() => {
        clearTimeout(Fm.current), null !== Lm.current && ((0, Xm.fb)(Lm.current), Lm.current = null)
      }), []);
      (0, xm.useEffect)((() => bm), [bm]);
      const am = (0, xm.useCallback)((() => {
        bm(), Pm(null)
      }), [bm]);
      return (0, xm.useImperativeHandle)(Am, (() => am), [am]), (0, Mm.jsx)(nU.b, {
        label: Dm("hudLayout:keyColour"),
        value: null !== Bm && void 0 !== Bm ? Bm : Hm,
        swatches: oU.map((mm => ({
          colour: mm.colour,
          label: Dm(`hudLayout:keyColour_${mm.name}`)
        }))),
        customLabel: Dm("hudLayout:keyColourCustom"),
        onChange: mm => {
          var Hm;
          Lm.current = mm, Pm(mm), null === (Hm = Um.current) || void 0 === Hm || Hm.setKeyStyle({
            hudKeyColour: mm
          }), clearTimeout(Fm.current), Fm.current = setTimeout(am, zU), hm.current || (hm.current = !0, (0, qm.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const uU = ".HudEditorScroll",
      TU = 150,
      eU = 1500;
    const SU = mm => `${Math.round(100*mm)}%`;

    function rU(mm) {
      let {
        info: Hm,
        tuple: Um,
        props: xm
      } = mm;
      const {
        t: Am
      } = (0, dm.I)();
      return (0, Mm.jsx)(km.f, {
        name: Am("hudLayout:size"),
        min: Xm.f,
        max: Xm.d,
        step: Xm.g,
        initValue: Um[2],
        disabled: xm.locked.has(Hm.id),
        selectableMax: xm.scaleCaps[Hm.id],
        cappedNote: Am("hudLayout:sizeCapped"),
        format: SU,
        onChange: mm => {
          xm.onScalePreview(Hm.id, mm)
        },
        onChangeComplete: mm => {
          xm.onScale(Hm.id, mm)
        }
      })
    }

    function gU(mm) {
      const {
        t: Hm
      } = (0, dm.I)(), {
        present: Um,
        elements: Am,
        selected: Dm,
        onSelect: Bm,
        onHidden: Lm,
        onReset: Fm,
        note: hm,
        actionButtons: bm,
        keyNames: am,
        locked: km,
        lockable: Rm,
        onLocked: lm
      } = mm, {
        rowIconsOpen: Im,
        onRowIconsOpen: Nm,
        newHud: sm = !1
      } = mm, pm = (0, xm.useRef)(null), Km = null !== Dm && (Im || !(0, Xm.V)(Dm, sm));
      return (0, xm.useEffect)((() => {
        var mm;
        const Hm = Dm ? null === (mm = pm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-hud-row="${Dm}"]`) : null;
        if (!Hm) return;
        const Um = Hm.closest(uU),
          dm = performance.now();
        let xm = null;
        const Am = () => {
            clearInterval(Pm), null === Um || void 0 === Um || Um.removeEventListener("scroll", Bm)
          },
          Bm = () => {
            PU() || Am()
          },
          Pm = setInterval((() => {
            const mm = performance.now();
            mm - dm > eU ? Am() : PU() ? xm = null : null === xm ? xm = mm : mm - xm >= TU && (Am(), function(mm) {
              const Hm = mm.closest(uU);
              if (!Hm) return;
              const {
                top: Um,
                bottom: dm
              } = Hm.getBoundingClientRect(), xm = Um + 8, Am = dm - 8, Dm = mm.getBoundingClientRect();
              Dm.top < xm ? Hm.scrollBy({
                top: Dm.top - xm,
                behavior: "smooth"
              }) : Dm.bottom > Am && Hm.scrollBy({
                top: Math.min(Dm.bottom - Am, Dm.top - xm),
                behavior: "smooth"
              })
            }(Hm))
          }), 50);
        return null === Um || void 0 === Um || Um.addEventListener("scroll", Bm, {
          passive: !0
        }), Am
      }), [Dm, Km]), (0, Mm.jsx)("div", {
        ref: pm,
        className: "SettingBoxGroup HudElementList",
        children: (0, Tm.r)(sm).filter((mm => Um.has(mm.id) && (Im || !(0, Xm.V)(mm.id, sm)))).map((Um => {
          const dm = (0, Xm.I)(Am, Um.id),
            xm = (0, Xm.t)(Am, Um.id),
            pm = Um.id === Dm,
            Km = hm(Um.id, pm);
          return (0, Mm.jsxs)("div", {
            "data-hud-row": Um.id,
            className: Pm()("SettingBox HudElementRow", {
              Open: pm,
              Hidden: xm,
              Child: void 0 !== Um.parent,
              Grandchild: (0, Tm.n)(Um.id, sm).length > 1
            }),
            children: [(0, Mm.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Mm.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": pm,
                onClick: () => {
                  Bm(Um.id)
                },
                children: (0, Mm.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Tm.x)(Um.id, bm, Hm, am), 1 !== dm[2] && !pm && (0, Mm.jsxs)(Mm.Fragment, {
                    children: [" ", (0, Mm.jsx)("span", {
                      className: "HudElementRowSize",
                      children: SU(dm[2])
                    })]
                  }), " ", (0, Mm.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Mm.jsx)(gm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Um.id,
                actionButtons: bm,
                keyNames: am,
                locked: km.has(Um.id),
                lockable: Rm(Um.id),
                onLocked: lm
              }), (0, Xm.X)(Um.id) && (0, Mm.jsx)(ym, {
                className: "HudElementRowIcon",
                open: Im,
                name: (0, Tm.x)(Um.id, bm, Hm, am),
                onToggle: Nm
              }), !(0, Xm.X)(Um.id) && (0, Mm.jsx)(Sm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Um.id,
                elements: Am,
                actionButtons: bm,
                keyNames: am,
                onHidden: Lm
              }), (0, Mm.jsx)(rm, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: km.has(Um.id),
                sizeOnly: (0, DH.o)(Um.id, sm),
                id: Um.id,
                elements: Am,
                actionButtons: bm,
                keyNames: am,
                onReset: Fm
              })]
            }), pm && (0, Mm.jsx)(rU, {
              info: Um,
              tuple: dm,
              props: mm
            }), Km && (0, Mm.jsx)("div", {
              className: "HudElementNote",
              children: Km
            })]
          }, Um.id)
        }))
      })
    }
    var yU = Um(7532);
    const EU = 2,
      VU = mm => {
        const Hm = BH.t * ("sides" === mm ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(Hm / EU) * EU)
      };

    function WU(mm, Hm, Um) {
      const [dm, xm, Am, Dm] = mm;
      return "sides" === Hm ? [dm, Um, Am, Um] : [Um, xm, Um, Dm]
    }
    const OU = [null, null, null, null],
      fU = mm => `${mm}px`;

    function GU(mm) {
      let {
        safe: Hm,
        onPreview: Um,
        onCommit: Am
      } = mm;
      const {
        t: Dm
      } = (0, dm.I)(), Bm = (0, BH.z)(null !== Hm && void 0 !== Hm ? Hm : OU, window.innerWidth, window.innerHeight, WH(document).map(Math.round)), Pm = (0, xm.useRef)(null !== Hm && void 0 !== Hm ? Hm : OU);
      Pm.current = null !== Hm && void 0 !== Hm ? Hm : OU;
      const Lm = mm => {
        const Hm = Math.min(VU(mm), "sides" === mm ? Math.max(Bm[1], Bm[3]) : Math.max(Bm[0], Bm[2]));
        return (0, Mm.jsx)(km.f, {
          name: Dm("sides" === mm ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: VU(mm),
          step: EU,
          initValue: Hm,
          format: fU,
          onChange: Hm => {
            Um(WU(Pm.current, mm, Hm))
          },
          onChangeComplete: dm => {
            if (dm === Hm) return void Um(Pm.current);
            const xm = WU(Pm.current, mm, dm);
            Pm.current = xm, Am(xm), (0, qm.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: mm
            })
          }
        })
      };
      return (0, Mm.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Mm.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Mm.jsx)("div", {
            children: Dm("hudLayout:safeZone")
          }), (0, Mm.jsx)(Fm.X, {
            active: null === Hm,
            pressed: null === Hm,
            onClick: () => {
              Am(null)
            },
            children: Dm("hudLayout:safeZoneAuto")
          })]
        }), Lm("sides"), Lm("ends")]
      })
    }
    const wU = 50;
    const YU = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function iU(mm) {
      let {
        onClose: Hm
      } = mm;
      const {
        t: Um
      } = (0, dm.I)(), Am = (0, Xm.rb)(), {
        clientEscMenuOptions: Dm
      } = (0, hm.l)(["clientEscMenuOptions"]), Bm = (0, tm.j)(), Pm = Dm.experimentalNewHud, Lm = Am.hudLayouts[Bm], [bm, am] = (0, xm.useState)(null), {
        rowIconsOpen: Rm,
        onRowIconsOpen: lm,
        select: Im
      } = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [dm, Am] = (0, xm.useState)((() => (0, Xm.bb)(Um).some((Hm => void 0 !== mm.hudElements[Hm] || mm.hudLocked.includes(Hm))))), Dm = (0, xm.useCallback)((mm => {
          Hm(mm), (0, Xm.V)(mm, Um) && Am(!0)
        }), [Hm, Um]);
        return {
          rowIconsOpen: dm,
          onRowIconsOpen: Am,
          select: Dm
        }
      }(Lm, am, Pm), [Nm, sm] = (0, xm.useState)([]), [pm, Km] = (0, xm.useState)(null), [Qm, cm] = function() {
        const [mm, Hm] = (0, xm.useState)({}), Um = (0, xm.useCallback)((mm => {
          Hm((Hm => [...new Set([...Object.keys(Hm), ...Object.keys(mm)])].every((Um => Hm[Um] === mm[Um])) ? Hm : mm))
        }), []);
        return [mm, Um]
      }(), jm = (0, xm.useCallback)(((mm, Hm, Um) => {
        sm(Hm), cm(Um);
        const dm = Object.keys(mm);
        Km((mm => (null === mm || void 0 === mm ? void 0 : mm.size) === dm.length && dm.every((Hm => mm.has(Hm))) ? mm : new Set(dm)))
      }), [cm]), {
        gameState: Zm
      } = (0, hm.l)(["gameState"]), [Cm] = (0, xm.useState)((() => "inGame" === Zm ? (0, hH.y)(document) : hH.d)), nm = (0, xm.useRef)(null), om = (0, yU.t)(Dm.joystickMode), Jm = Dm.touchActionButtons, um = (0, xm.useMemo)((() => (0, hH.u)(Cm, Jm)), [Cm, Jm]), em = (0, xm.useMemo)((() => new Set((0, hH.r)(Cm, Jm).map((mm => hH.e[mm])))), [Cm, Jm]);
      (0, xm.useEffect)((() => {
        (0, qm.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const Sm = function(mm, Hm) {
          const Um = (0, xm.useRef)([]),
            dm = (0, xm.useRef)(mm),
            [Am, Dm] = (0, xm.useState)(0),
            Bm = (0, xm.useCallback)((mm => {
              mm !== dm.current && (Um.current.push(dm.current), Um.current.length > wU && Um.current.shift(), dm.current = mm, Dm(Um.current.length))
            }), []);
          (0, xm.useEffect)((() => {
            Bm((0, Xm.m)())
          }), [mm, Bm]), (0, xm.useEffect)((() => {
            Um.current = [], Dm(0)
          }), [Hm]);
          const Pm = (0, xm.useCallback)((mm => {
            Bm((0, Xm.m)()), mm() && (dm.current = (0, Xm.m)())
          }), [Bm]);
          return {
            steps: Am,
            onUndo: (0, xm.useCallback)((() => {
              Bm((0, Xm.m)());
              const mm = Um.current.pop();
              Dm(Um.current.length), mm && Pm((() => (0, Xm.lb)(mm)))
            }), [Bm, Pm]),
            amend: Pm
          }
        }(Am, Bm),
        rm = (0, xm.useRef)(null),
        [gm, ym] = (0, xm.useState)(!1),
        Em = (0, xm.useCallback)((() => {
          ym(!1)
        }), []),
        Wm = (0, xm.useMemo)((() => new Set(Lm.hudLocked.filter((mm => !(0, DH.o)(mm, Pm))))), [Lm.hudLocked, Pm]),
        Om = mm => {
          var Hm, Um;
          const dm = (0, Xm.m)(),
            xm = mm(dm);
          return (0, Xm.lb)(null !== (Hm = null === (Um = nm.current) || void 0 === Um ? void 0 : Um.keepLocks(dm, xm)) && void 0 !== Hm ? Hm : xm)
        },
        fm = (mm, Hm) => Om((Um => (0, Xm.tb)(Um, Bm, mm, Hm))),
        Gm = mm => ("joystick" !== mm || om) && !(0, DH.v)(mm, Lm.hudElements[mm], Pm),
        wm = mm => ("joystick" !== mm || om) && !Wm.has(mm) && !(0, DH.o)(mm, Pm),
        Ym = new Set((0, Tm.r)(Pm).map((mm => mm.id)).filter((mm => {
          const Hm = Xm.x[mm].hiddenByDefault && !(0, hH.o)(Cm, mm);
          return null === pm || pm.has(mm) || (0, Xm.t)(Lm.hudElements, mm) && !Hm
        }))),
        im = {
          present: Ym,
          actionButtons: Jm,
          keyNames: um,
          scaleCaps: Qm,
          elements: Lm.hudElements,
          selected: bm,
          onSelect: Im,
          rowIconsOpen: Rm,
          onRowIconsOpen: lm,
          newHud: Pm,
          onScalePreview: (mm, Hm) => {
            var Um;
            null === (Um = nm.current) || void 0 === Um || Um.setScale(mm, Hm)
          },
          onScale: (mm, Hm) => {
            fm(mm, {
              scale: Hm
            }), (0, qm.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${mm}`
            })
          },
          onHidden: (mm, Hm) => {
            fm(mm, {
              hidden: Hm
            }), (0, qm.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${Hm?"hide":"show"}:${mm}`
            })
          },
          onReset: mm => {
            fm(mm, (0, DH.o)(mm, Pm) ? {
              scale: 1
            } : Xm.b)
          },
          locked: Wm,
          lockable: Gm,
          onLocked: (mm, Hm) => {
            Om((Um => (0, Xm.xb)(Um, Bm, mm, Hm)))
          },
          note: (mm, Hm) => {
            const dm = Hm && Nm.length > 0 ? (0, Mm.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Mm.jsx)(zm.d, {
                name: "triangle-exclamation"
              }), Um("hudLayout:overlapsNote", {
                names: (0, Tm.u)(Nm, Jm, Um, um)
              })]
            }) : null;
            if (Hm && function(mm, Hm) {
                return "joystick" === mm && !Hm
              }(mm, om)) return (0, Mm.jsxs)(Mm.Fragment, {
              children: [dm, (0, Mm.jsx)("span", {
                children: Um("hudLayout:floatingJoystickNote")
              }), (0, Mm.jsx)(Vm, {})]
            });
            if (dm) return dm;
            const xm = Hm && Wm.has(mm) ? Um("hudLayout:lockedNote") : null,
              Am = Hm && em.has(mm) ? Um("hudLayout:contextSlotNote") : null;
            if (xm || Am) return (0, Mm.jsxs)(Mm.Fragment, {
              children: [xm && (0, Mm.jsx)("span", {
                children: xm
              }), Am && (0, Mm.jsx)("span", {
                children: Am
              })]
            });
            if (Hm && (0, DH.v)(mm, Lm.hudElements[mm], Pm) && wm(mm)) return Um("hudLayout:rowIconNote");
            const Dm = (0, DH.o)(mm, Pm) ? "hudLayout:menuKeyNote" : YU[mm];
            return Hm && Dm ? Um(Dm) : (0, Tm.y)(mm) && (0, Xm.t)(Lm.hudElements, mm) ? Um("hudLayout:inventoryHiddenNote", {
              name: (0, Tm.x)(mm, Jm, Um, um)
            }) : null
          }
        };
      return (0, Mm.jsxs)(CU, {
        layout: Am,
        orientation: Bm,
        selected: bm,
        onSelect: Im,
        onMove: function(mm, Hm, Um) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? Sm.amend((() => fm(mm, {
            dx: Hm,
            dy: Um
          }))) : (fm(mm, {
            dx: Hm,
            dy: Um
          }), (0, qm.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${mm}`
          }))
        },
        canMove: wm,
        actionButtons: Jm,
        joystickFixed: om,
        presence: Cm,
        keyNames: um,
        apiRef: nm,
        onMeasured: jm,
        lockable: Gm,
        newHud: Pm,
        onClose: Hm,
        onUndo: () => {
          var mm;
          null === (mm = rm.current) || void 0 === mm || mm.call(rm), Sm.onUndo()
        },
        undoSteps: Sm.steps,
        closePopup: gm ? Em : null,
        children: [(0, Mm.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Mm.jsx)("div", {
            className: "HudLayoutHint",
            children: Um("hudLayout:editorHint")
          }), (0, Mm.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Um("landscape" === Bm ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Mm.jsx)(gU, {
            ...im
          }), (0, Mm.jsx)("div", {
            className: "HudLayoutHeading",
            children: Um("hudLayout:lookHeading")
          }), (0, Mm.jsx)(JU, {
            colour: Am.hudKeyColour,
            flushRef: rm,
            previewApi: nm
          }), (0, Mm.jsx)(km.f, {
            name: Um("hudLayout:opacity"),
            min: Xm.c,
            max: 1,
            step: .05,
            initValue: Am.hudKeyOpacity,
            format: mm => `${Math.round(100*mm)}%`,
            circleInfoText: Um("hudLayout:opacityInfo"),
            onChange: mm => {
              var Hm;
              null === (Hm = nm.current) || void 0 === Hm || Hm.setKeyStyle({
                hudKeyOpacity: mm
              })
            },
            onChangeComplete: mm => {
              (0, Xm.gb)(mm), (0, qm.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Mm.jsx)(km.d, {
            label: Um("hudLayout:shape"),
            options: Xm.N.map((mm => ({
              value: mm,
              label: Um(`hudLayout:shape_${mm}`)
            }))),
            value: Am.hudShape,
            onChange: mm => {
              Om((Hm => ({
                ...Hm,
                hudShape: mm
              }))), (0, qm.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: mm
              })
            }
          }), (0, Mm.jsx)("div", {
            className: "HudLayoutHeading",
            children: Um("hudLayout:layoutHeading")
          }), (0, Mm.jsx)(GU, {
            safe: Lm.hudSafe,
            onCommit: mm => {
              Om((Hm => (0, Xm.Ab)(Hm, Bm, mm)))
            },
            onPreview: mm => {
              var Hm;
              null === (Hm = nm.current) || void 0 === Hm || Hm.setSafe(mm)
            }
          }), (0, Mm.jsx)(km.c, {
            label: Um("hudLayout:snapCentre"),
            checked: Am.hudSnapCentre,
            onClick: mm => {
              (0, Xm.hb)(mm)
            },
            circleInfoText: Um("hudLayout:snapCentreInfo")
          }), (0, Mm.jsx)(Fm.N, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              ym(!0)
            },
            children: Um("hudLayout:resetAll")
          })]
        }), gm && (0, Mm.jsx)(md, {
          close: Em
        })]
      })
    }

    function md(mm) {
      let {
        close: Hm
      } = mm;
      return (0, nm.createPortal)((0, Mm.jsx)(Jm.e, {
        close: Hm,
        disableExitButton: !0,
        body: (0, Mm.jsx)(Jm.m, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              Hm(), (0, Xm._)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: Hm
          }
        })
      }), (0, jU.e)())
    }

    function Hd() {
      const {
        t: mm
      } = (0, dm.I)(), [Hm, Um] = (0, xm.useState)(!1), Am = (0, xm.useCallback)((() => {
        Um(!1)
      }), []);
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)(om.d, {
          icon: "arrows-up-down-left-right",
          title: mm("hudLayout:title"),
          sub: mm("hudLayout:entrySub"),
          onClick: () => {
            Um(!0)
          }
        }), Hm && (0, Mm.jsx)(iU, {
          onClose: Am
        })]
      })
    }

    function Ud() {
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)(Hd, {}), (0, Mm.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Mm.jsx)(jm, {}), (0, Mm.jsx)(Qm, {}), (0, Mm.jsx)(sm.d, {}), (0, Mm.jsx)(Cm, {})]
        })]
      })
    }
    var dd = Um(13653),
      xd = Um(13651),
      Ad = Um(2317);

    function Dd() {
      const {
        t: mm
      } = (0, dm.I)(), Hm = (0, dd.k)(), Um = xd.f.filter((mm => void 0 !== Hm[mm])).length;
      return (0, Mm.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Mm.jsxs)(Fd, {
          title: mm("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [xd.f.map(((mm, Um) => (0, Mm.jsx)(Bd, {
            phraseKey: mm,
            number: Um + 1,
            custom: Hm[mm]
          }, mm))), Um > 1 && (0, Mm.jsx)(Fm.N, {
            className: "QuickChatPhrasesResetAll",
            onClick: dd.f,
            children: mm("quickChat:resetAll")
          })]
        })
      })
    }

    function Bd(mm) {
      let {
        phraseKey: Hm,
        number: Um,
        custom: Am
      } = mm;
      const {
        t: Dm
      } = (0, dm.I)(), Bm = Dm(Hm), Pm = null !== Am && void 0 !== Am ? Am : Bm, hm = (0, xm.useRef)(null);
      return (0, xm.useEffect)((() => {
        const mm = hm.current;
        return () => {
          var Um;
          mm && (null !== (Um = (0, dd.e)()[Hm]) && void 0 !== Um ? Um : Bm) === Pm && (0, dd.j)(Hm, mm.value, Bm)
        }
      }), [Hm, Bm, Pm]), (0, Mm.jsxs)(Lm.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Mm.jsx)(Ad.b, {
          domRef: hm,
          className: "QuickChatPhraseInput",
          defaultValue: Pm,
          maxLength: LH.Dc,
          ariaLabel: Dm("quickChat:phraseNumber", {
            number: Um
          }),
          onEnter: () => {
            var mm;
            null === (mm = hm.current) || void 0 === mm || mm.blur()
          },
          onBlur: () => {
            var mm;
            const Um = hm.current;
            Um && ((0, dd.j)(Hm, Um.value, Bm), Um.value = null !== (mm = (0, dd.e)()[Hm]) && void 0 !== mm ? mm : Bm)
          }
        }, Pm), (0, Mm.jsx)(Fm.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Am,
          ariaLabel: Dm("quickChat:resetPhrase", {
            number: Um
          }),
          onClick: () => {
            (0, dd.i)(Hm)
          },
          children: (0, Mm.jsx)(zm.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Pd = Um(7430);

    function Ld() {
      const {
        t: mm
      } = (0, dm.I)(), {
        isTouchScreen: Hm,
        clientEscMenuOptions: Um,
        gameState: Dm
      } = (0, hm.l)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Bm = (0, Rm.n)("ezBridging"), Pm = (0, Rm.n)("ezTowering"), Lm = "inGame" !== Dm || !0 === Bm, lm = "inGame" !== Dm || !0 === Pm, [, Im] = (0, xm.useReducer)((mm => mm + 1), 0), sm = (0, Nm.i)(), [pm, Km] = (0, xm.useState)(Pd.f);
      return (0, Mm.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [sm && (0, Mm.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Mm.jsx)("div", {
            children: mm("controller:settingsControlsNote")
          }), (0, Mm.jsx)(Fm.X, {
            onClick: () => {
              hm.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: mm("controller:settingsOpenController")
          })]
        }), (0, bm.isTouchscreen)() && !(0, bm.isMobile)() && (0, Mm.jsx)(km.c, {
          label: mm("settingsMenu:useTouchControls"),
          checked: pm,
          onClick: mm => {
            (0, Pd.b)(mm), Km(mm)
          }
        }), Hm && (0, Mm.jsx)(Ud, {}), "mouseOnly" !== (0, am.c)() && (0, Mm.jsx)(km.f, {
          name: mm("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Um.touchscreenSensitivity,
          onChange: mm => {
            hm.d.setClientEscMenuOptions({
              touchscreenSensitivity: mm
            })
          }
        }), !(0, bm.isMobile)() && (0, Mm.jsx)(km.f, {
          name: mm("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Um.mouseSensitivity,
          onChange: mm => {
            hm.d.setClientEscMenuOptions({
              mouseSensitivity: mm
            })
          }
        }), (0, Mm.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Lm && (0, Mm.jsx)(km.c, {
            label: mm("settingsMenu:ezBridging"),
            checked: Um.ezBridging,
            onClick: mm => {
              hm.d.setClientEscMenuOptions({
                ezBridging: mm
              })
            },
            circleInfoText: mm("settingsMenu:ezBridgingInfo")
          }), lm && (0, Mm.jsx)(km.c, {
            label: mm("settingsMenu:ezTowering"),
            checked: Um.ezTowering,
            onClick: mm => {
              hm.d.setClientEscMenuOptions({
                ezTowering: mm
              })
            },
            circleInfoText: mm("settingsMenu:ezToweringInfo")
          }), (0, Mm.jsx)(km.c, {
            label: mm("settingsMenu:disableBunnyHopping"),
            checked: Um.disableBunnyHopping,
            onClick: mm => {
              hm.d.setClientEscMenuOptions({
                disableBunnyHopping: mm
              })
            }
          }), (0, Mm.jsx)(km.c, {
            label: mm("settingsMenu:crouchToggle"),
            checked: Um.crouchIsToggle,
            onClick: mm => {
              hm.d.setClientEscMenuOptions({
                crouchIsToggle: mm
              })
            },
            circleInfoText: mm("settingsMenu:crouchToggleInfo")
          }), (0, Mm.jsx)(km.c, {
            label: mm("settingsMenu:hideUiToggle"),
            checked: Um.hideUiIsToggle,
            onClick: mm => {
              hm.d.setClientEscMenuOptions({
                hideUiIsToggle: mm
              })
            },
            circleInfoText: mm("settingsMenu:hideUiToggleInfo")
          })]
        }), (Hm || sm) && (0, Mm.jsx)(Dd, {}), !(0, bm.isMobile)() && (0, Mm.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Mm.jsx)("div", {
            className: "SliderText",
            children: mm("settingsMenu:keyBindings")
          }), Am.g.map((Hm => (0, Mm.jsx)(Fd, {
            title: mm(Hm.name.translationKey, Hm.name.params),
            defaultOpen: Am.i.has(Hm.id),
            children: Hm.actions.map((mm => (0, Mm.jsx)(hd, {
              noaAction: mm,
              forceUpdate: Im,
              clashesWith: Hm.clashesWith,
              showPadGlyph: sm
            }, mm)))
          }, Hm.name.translationKey))), (0, Mm.jsx)(Fm.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Am.K)(), Im()
            },
            children: mm("controls:resetBindings")
          })]
        })]
      })
    }

    function Fd(mm) {
      let {
        title: Hm,
        defaultOpen: Um,
        children: dm
      } = mm;
      const [Am, Dm] = (0, xm.useState)(Um);
      return (0, Mm.jsxs)("div", {
        className: Pm()("ControlsSection", {
          Collapsed: !Am
        }),
        children: [(0, Mm.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Dm(!Am)
          },
          children: [(0, Mm.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Hm
          }), (0, Mm.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Am && (0, Mm.jsx)("div", {
          className: "ControlsSectionRows",
          children: dm
        })]
      })
    }

    function hd(mm) {
      let {
        noaAction: Hm,
        forceUpdate: Um,
        clashesWith: Bm,
        showPadGlyph: hm
      } = mm;
      const {
        t: bm
      } = (0, dm.I)(), am = (0, Im.d)(Hm), [km, Rm] = (0, xm.useState)(!1), [Nm, sm] = (0, xm.useState)("controls:clickToEnterNewBinding"), [pm, Km] = (0, xm.useState)(null), [Qm, qm] = (0, xm.useState)(null), cm = (0, xm.useRef)(null);
      (0, xm.useEffect)((() => {
        km && cm.current && cm.current.focus()
      }), [km]);
      const Xm = Am.A[Hm].filter((mm => Dm.e[mm]));
      let tm = null;
      const jm = [],
        Zm = Bm.flatMap((mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = Am.g.find((Hm => Hm.id === mm))) || void 0 === Um ? void 0 : Um.actions) && void 0 !== Hm ? Hm : []
        }));
      for (const dm of Zm) {
        if (dm === Hm) continue;
        const mm = Am.A[dm];
        for (const Hm of mm) Xm.includes(Hm) && jm.push(bm(Am.E[dm].translationKey, Am.E[dm].params))
      }
      jm.length > 0 && (tm = bm("controls:sharedBindingsWarning") + " ", tm += jm.join(", "));
      const Cm = () => {
          Rm(!1), Km(null), sm("controls:clickToEnterNewBinding"), qm(null)
        },
        nm = () => "BindingInput_" + Hm;
      return (0, Mm.jsxs)(Lm.d, {
        level: 3,
        surface: "panel",
        className: Pm()("ControlRow", {
          WarningBorder: null !== tm
        }),
        children: [(0, Mm.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Mm.jsxs)("div", {
            className: "ControlName",
            children: [bm(Am.E[Hm].translationKey, Am.E[Hm].params), hm && am && (0, Mm.jsx)(lm.b, {
              glyph: am,
              className: "ControlPadGlyph"
            })]
          }), (0, Mm.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Mm.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Xm.map((mm => (0, Mm.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Mm.jsx)("div", {
                  children: (0, Am.m)(mm)
                }), (0, Mm.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const dm = (0, Am.F)(Hm, mm);
                    dm.isError() ? qm(dm.asError().message) : qm(null), Um()
                  },
                  children: "\xd7"
                })]
              }, mm))), !km && (0, Mm.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  Rm(!0), qm(null)
                },
                children: (0, Mm.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), km && (0, Mm.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Mm.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Mm.jsx)("div", {
                  className: "InputOverlay",
                  children: pm ? (0, Am.m)(pm) : (0, Mm.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: bm(Nm)
                  })
                }), (0, Mm.jsx)("input", {
                  ref: cm,
                  id: nm(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: mm => {
                    if ("Escape" === mm.code) return Cm(), mm.preventDefault(), void mm.stopPropagation();
                    const Hm = mm.code;
                    Dm.c.includes(Hm) ? (qm(null), Km(Hm)) : (qm("controls:keyIsReserved"), Km(null)), mm.preventDefault(), mm.stopPropagation()
                  },
                  onMouseDown: mm => {
                    const Hm = "Mouse" + (mm.button + 1);
                    document.activeElement && document.activeElement.id === nm() ? Dm.c.includes(Hm) ? (qm(null), Km(Hm)) : (qm("controls:keyIsReserved"), Km(null)) : sm("controls:enterNewBinding"), mm.stopPropagation()
                  },
                  onBlur: () => {
                    sm("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Mm.jsx)(Fm.d, {
                onPointerDown: mm => {
                  mm.preventDefault()
                },
                onClick: () => {
                  (0, Am.e)(Hm, pm), Um(), Cm()
                },
                className: "ControlBindingAddButton",
                disabled: null === pm,
                children: bm("general:add")
              }), (0, Mm.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  Cm()
                },
                children: "\xd7"
              })]
            }), Qm && (0, Mm.jsx)("div", {
              className: "ControlBindingError",
              children: bm(Qm)
            })]
          })]
        }), tm && (0, Mm.jsx)("div", {
          className: "ControlRowWarning",
          children: tm
        })]
      })
    }
  },
  13813: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(50),
      xm = Um(1844),
      Am = Um(1361);
    const Dm = (0, dm.forwardRef)((function(mm, Hm) {
      let {
        icon: Um,
        title: dm,
        sub: Dm,
        expanded: Bm,
        onClick: Pm
      } = mm;
      return (0, Am.jsxs)("button", {
        ref: Hm,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Bm,
        onClick: Pm,
        children: [(0, Am.jsx)(xm.d, {
          name: Um,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Am.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Am.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: dm
          }), (0, Am.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Dm
          })]
        }), (0, Am.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13816: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1361);

    function Dm(mm) {
      let {
        label: Hm,
        value: Um,
        swatches: dm,
        customLabel: Dm,
        onChange: Bm
      } = mm;
      const Pm = !dm.some((mm => mm.colour === Um));
      return (0, Am.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Am.jsx)("div", {
          className: "SliderText",
          children: Hm
        }), (0, Am.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Hm,
          children: [dm.map((mm => (0, Am.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": mm.colour === Um,
            "aria-label": mm.label,
            "data-pad-focusable": !0,
            className: xm()("SettingsSwatch", {
              Selected: mm.colour === Um
            }),
            style: {
              background: mm.colour
            },
            onClick: () => {
              Bm(mm.colour)
            }
          }, mm.colour))), (0, Am.jsx)("label", {
            className: xm()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Pm
            }),
            style: Pm ? {
              background: Um
            } : void 0,
            title: Dm,
            "data-pad-focusable": !0,
            children: (0, Am.jsx)("input", {
              type: "color",
              "aria-label": Dm,
              value: Um,
              onChange: mm => {
                Bm(mm.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11135: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im,
      d: () => Qm,
      f: () => Nm,
      i: () => Km
    });
    var dm = Um(50),
      xm = Um(11142),
      Am = Um(7428),
      Dm = Um(1822),
      Bm = Um(5755),
      Pm = Um(1319),
      Lm = Um.n(Pm),
      Fm = Um(14),
      hm = Um(2179),
      bm = Um(1814),
      am = Um(2438),
      km = Um(11131),
      Rm = Um(11155),
      lm = Um(1361);

    function Im(mm) {
      let {
        label: Hm,
        onClick: Um,
        checked: dm,
        circleInfoText: xm,
        className: Bm,
        disabled: Pm,
        note: Fm
      } = mm;
      return (0, lm.jsxs)("div", {
        "aria-disabled": Pm || void 0,
        "data-pad-focusable": !0,
        className: Lm()("SettingBox CheckboxContainer", {
          [Bm]: Bm,
          SettingBoxDisabled: Pm
        }),
        onClick: () => {
          Pm || Um(!dm)
        },
        children: [(0, lm.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, lm.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, lm.jsx)(Am.b, {
              className: "SettingsCheckbox",
              checked: dm,
              disabled: Pm,
              onChange: () => {}
            })
          }), (0, lm.jsxs)("div", {
            className: "CheckboxText",
            children: [Hm, xm && (0, lm.jsx)("span", {
              onClick: mm => mm.stopPropagation(),
              children: (0, lm.jsx)(Dm.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: xm
              })
            })]
          })]
        }), Fm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: Fm
        })]
      })
    }

    function Nm(mm) {
      let {
        name: Hm,
        onChange: Um,
        min: xm,
        max: Am,
        step: Bm,
        initValue: Pm,
        circleInfoText: Fm,
        format: hm,
        formatLabel: bm = hm,
        className: am,
        padStep: km,
        disabled: Rm = !1,
        selectableMax: Im,
        cappedNote: Nm,
        cappedNoteOnPush: sm = !1,
        note: pm,
        onChangeComplete: Km,
        labelAction: Qm
      } = mm;
      const [qm, cm] = (0, dm.useState)(Pm), Xm = (0, dm.useRef)(Pm), [tm, jm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        Pm !== Xm.current && jm(!1), Xm.current = Pm, cm(Pm)
      }), [Pm]), (0, dm.useEffect)((() => {
        jm(!1)
      }), [Im]);
      const Zm = void 0 !== Im && Im < Am,
        Cm = Zm ? {
          "--slider-selectable": (Im - xm) / (Am - xm)
        } : void 0,
        nm = Zm && Nm && (!sm || tm) ? Nm : pm,
        om = (0, lm.jsxs)("div", {
          className: "SliderText",
          children: [`${Hm}: ${bm?bm(qm):qm}`, Fm && (0, lm.jsx)(Dm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Fm
          })]
        });
      return (0, lm.jsxs)("div", {
        className: Lm()("SettingBox SettingsSliderDiv", {
          [am]: am,
          SettingBoxDisabled: Rm,
          SliderCapped: Zm
        }),
        style: Cm,
        children: [void 0 === Qm && om, void 0 !== Qm && (0, lm.jsxs)("div", {
          className: "SliderHeader",
          children: [om, Qm]
        }), (0, lm.jsx)("div", {
          className: "SliderDiv",
          children: (0, lm.jsx)(Mm, {
            value: qm,
            min: xm,
            max: Am,
            step: Bm,
            onChange: mm => {
              if (Zm && mm > Im && jm(!0), Zm && mm >= Im && qm === Im) return;
              const Hm = Zm ? Math.min(mm, Im) : mm;
              Zm && Hm < Im && jm(!1), Xm.current = Hm, cm(Hm), Um(Hm)
            },
            onChangeComplete: Km && (() => {
              Km(Xm.current)
            }),
            format: hm,
            padStep: km,
            disabled: Rm
          })
        }), nm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: nm
        })]
      })
    }
    const sm = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function pm(mm) {
      var Hm;
      return (null !== (Hm = String(mm).split(".")[1]) && void 0 !== Hm ? Hm : "").length
    }

    function Mm(mm) {
      let {
        value: Hm,
        min: Um,
        max: Am,
        step: Dm,
        onChange: Bm,
        orientation: Pm,
        reverse: Lm,
        setIsChanging: Fm,
        tooltip: hm,
        labels: bm,
        handleLabel: am,
        format: Im,
        onChangeStart: Nm,
        onChangeComplete: Mm,
        padStep: Km,
        disabled: Qm = !1
      } = mm;
      const qm = (0, dm.useRef)(null),
        cm = (0, dm.useRef)(null);
      (0, dm.useLayoutEffect)((() => {
        var mm, Hm, Um;
        const dm = null !== (mm = null === (Hm = qm.current) || void 0 === Hm ? void 0 : Hm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
        null === dm || void 0 === dm || dm.setAttribute("data-pad-slider", ""), null === dm || void 0 === dm || dm.setAttribute("data-pad-focusable", ""), null === dm || void 0 === dm || null === (Um = dm.querySelector(".rangeslider__handle")) || void 0 === Um || Um.setAttribute("data-pad-slider-handle", ""), cm.current = dm
      }), []), (0, dm.useLayoutEffect)((() => {
        var mm, Hm;
        Qm ? null === (mm = cm.current) || void 0 === mm || mm.setAttribute("aria-disabled", "true") : null === (Hm = cm.current) || void 0 === Hm || Hm.removeAttribute("aria-disabled")
      }), [Qm]);
      const Xm = Math.max(pm(Dm), pm(Um)),
        tm = mm => {
          if (mm >= Am) return Am;
          if (mm <= Um) return Um;
          const Hm = Number((Math.round((mm - Um) / Dm) * Dm + Um).toFixed(Xm));
          return Math.min(Am, Math.max(Um, Hm))
        },
        jm = (0, dm.useRef)(Mm);
      jm.current = Mm, (0, dm.useEffect)((() => {
        const mm = qm.current;
        if (!mm) return;
        const Hm = mm => {
          var Hm;
          sm.has(mm.key) && (null === (Hm = jm.current) || void 0 === Hm || Hm.call(jm))
        };
        return mm.addEventListener("keyup", Hm), () => {
          mm.removeEventListener("keyup", Hm)
        }
      }), []);
      const Zm = (0, dm.useRef)(null),
        Cm = (0, dm.useRef)((() => {}));
      Cm.current = () => {
        null === Fm || void 0 === Fm || Fm(!1), null === Mm || void 0 === Mm || Mm()
      }, (0, dm.useLayoutEffect)((() => {
        const mm = Zm.current,
          Hm = qm.current;
        let Um = !1;
        const dm = () => {
            mm.state.active && mm.handleEnd()
          },
          xm = mm => {
            Um = Array.from(mm.touches).some((mm => mm.target instanceof Node && Hm.contains(mm.target))), "touchcancel" !== mm.type || Um || dm()
          },
          Am = () => {
            Um || document.hasFocus() || dm()
          },
          Dm = mm => {
            Um || mm.buttons !== 1 << [0, 2, 1][mm.button] || dm()
          };
        return Hm.addEventListener("touchstart", xm, !0), Hm.addEventListener("touchend", xm, !0), Hm.addEventListener("touchcancel", xm, !0), window.addEventListener("blur", Am), document.addEventListener("mousedown", Dm, !0), () => {
          Hm.removeEventListener("touchstart", xm, !0), Hm.removeEventListener("touchend", xm, !0), Hm.removeEventListener("touchcancel", xm, !0), window.removeEventListener("blur", Am), document.removeEventListener("mousedown", Dm, !0), document.removeEventListener("mousemove", mm.handleDrag), document.removeEventListener("mouseup", mm.handleEnd), mm.state.active && Cm.current()
        }
      }), []);
      const nm = (0, dm.useRef)(!1);
      return (0, km.f)(cm, {
        adjust: mm => {
          if (Qm) return;
          const dm = null !== Km && void 0 !== Km ? Km : Math.max(Dm, Math.round((Am - Um) / 20 / Dm) * Dm),
            xm = tm(Hm + mm * dm * (Lm ? -1 : 1));
          xm !== Hm && (null === Nm || void 0 === Nm || Nm(), Bm(xm), null === Mm || void 0 === Mm || Mm())
        },
        setFraction: mm => {
          if (Qm) return;
          const dm = tm(Um + (Lm ? 1 - mm : mm) * (Am - Um));
          dm !== Hm && (nm.current || (nm.current = !0, null === Nm || void 0 === Nm || Nm()), Bm(dm))
        },
        endDrag: () => {
          nm.current && (nm.current = !1, null === Mm || void 0 === Mm || Mm())
        }
      }), (0, lm.jsx)("div", {
        ref: qm,
        style: {
          display: "contents"
        },
        ...Rm.e,
        children: (0, lm.jsx)(xm.b, {
          ref: Zm,
          value: Hm,
          min: Um,
          max: Am,
          step: Dm,
          onChange: (mm, Hm) => {
            if ("keydown" !== Hm.type) {
              if ("mousemove" === Hm.type && 0 === Hm.buttons) return void Zm.current.handleEnd();
              if (Zm.current.state.limit <= 0) return
            }
            Bm(tm(mm))
          },
          orientation: Pm,
          reverse: Lm,
          tooltip: hm,
          labels: bm,
          handleLabel: am,
          format: Im,
          onChangeStart: () => {
            null === Nm || void 0 === Nm || Nm(), null === Fm || void 0 === Fm || Fm(!0)
          },
          onChangeComplete: () => {
            Cm.current()
          }
        })
      })
    }
    async function Km() {
      const mm = bm.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Fm.d.get("gameState") || (0, hm.o)() ? "confirm" : "cancel"
      });
      !0 === await mm.getResult() && (0, am.reloadBloxd)()
    }

    function Qm(mm) {
      let {
        label: Hm,
        options: Um,
        value: dm,
        onChange: xm,
        circleInfoText: Am,
        note: Pm
      } = mm;
      return (0, lm.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, lm.jsxs)("div", {
          className: "SliderText",
          children: [Hm, Am && (0, lm.jsx)(Dm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Am
          })]
        }), (0, lm.jsx)(Bm.e, {
          ariaLabel: Hm,
          options: Um,
          value: dm,
          onChange: xm
        }), Pm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: Pm
        })]
      })
    }
  },
  13539: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im,
      g: () => lm,
      h: () => Fm,
      l: () => Nm,
      m: () => sm,
      p: () => bm
    });
    var dm = Um(2297),
      xm = Um(7555);
    const Am = mm => mm >= 56320 && mm <= 57343,
      Dm = mm => mm >= 55296 && mm <= 56319,
      Bm = (mm, Hm) => Hm >= 2 && Am(mm.charCodeAt(Hm - 1)) && Dm(mm.charCodeAt(Hm - 2)) ? Hm - 2 : Math.max(0, Hm - 1),
      Pm = (mm, Hm) => {
        let Um;
        var dm, xm;
        return Um = mm.start !== mm.end ? Hm < 0 ? mm.start : mm.end : Hm < 0 ? Bm(mm.value, mm.start) : (dm = mm.value, (xm = mm.start) + 1 < dm.length && Dm(dm.charCodeAt(xm)) && Am(dm.charCodeAt(xm + 1)) ? xm + 2 : Math.min(dm.length, xm + 1)), {
          value: mm.value,
          start: Um,
          end: Um
        }
      },
      Lm = ["text", "search", "url", "email", "tel", "password", "number"],
      Fm = mm => !(!(0, xm.f)(mm) || mm.isContentEditable || mm.hasAttribute("data-pad-no-osk")) && (mm instanceof HTMLTextAreaElement || mm instanceof HTMLInputElement && Lm.includes(mm.type)),
      hm = mm => null !== mm.selectionStart,
      bm = mm => {
        var Hm, Um;
        const {
          value: dm
        } = mm;
        return {
          value: dm,
          start: null !== (Hm = mm.selectionStart) && void 0 !== Hm ? Hm : dm.length,
          end: null !== (Um = mm.selectionEnd) && void 0 !== Um ? Um : dm.length
        }
      },
      am = (mm, Hm, Um) => {
        if (mm.readOnly) return;
        const xm = mm instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(xm, "value").set.call(mm, Hm.value), hm(mm) && mm.setSelectionRange(Hm.start, Hm.end), (0, dm.h)(mm, new InputEvent("input", {
          bubbles: !0,
          inputType: Um
        }))
      };
    let km = !1;
    const Rm = (mm, Hm) => !!document.execCommand(mm, !1, Hm) || (km || (km = !0, console.warn(`execCommand("${mm}") failed; the on-screen keyboard is setting the value directly`)), !1),
      lm = (mm, Hm) => {
        Rm("insertText", Hm) || am(mm, function(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const dm = mm.value.slice(0, mm.start),
            xm = mm.value.slice(mm.end);
          let Am = Um < 0 ? Hm.length : Math.max(0, Um - dm.length - xm.length);
          Am > 0 && Am < Hm.length && Dm(Hm.charCodeAt(Am - 1)) && Am--;
          const Bm = Hm.slice(0, Am),
            Pm = dm.length + Bm.length;
          return {
            value: dm + Bm + xm,
            start: Pm,
            end: Pm
          }
        }(bm(mm), Hm, mm.maxLength), "insertText")
      },
      Im = mm => {
        Rm("delete") || am(mm, (mm => {
          const Hm = mm.start === mm.end ? Bm(mm.value, mm.start) : mm.start;
          return {
            value: mm.value.slice(0, Hm) + mm.value.slice(mm.end),
            start: Hm,
            end: Hm
          }
        })(bm(mm)), "deleteContentBackward")
      },
      Nm = (mm, Hm) => {
        if (!hm(mm)) return;
        const Um = Pm(bm(mm), Hm);
        mm.setSelectionRange(Um.start, Um.end)
      },
      sm = mm => {
        hm(mm) && 0 === mm.selectionStart && 0 === mm.selectionEnd && mm.setSelectionRange(mm.value.length, mm.value.length)
      }
  },
  13760: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Am,
      j: () => Dm,
      l: () => xm,
      o: () => Bm
    });
    var dm = Um(2734);
    const xm = "controllerPadShopOpen",
      Am = mm => dm.y.includes(mm),
      Dm = mm => Object.values(mm).some((mm => !1 !== mm.canBuy && !mm.isRewardedAd)),
      Bm = (mm, Hm, Um) => {
        var dm, xm, Dm, Bm;
        const Pm = mm.filter((mm => !Am(mm))),
          Lm = null !== Hm && mm.includes(Hm) ? Hm : null;
        return null !== Lm && !Am(Lm) && Um(Lm) ? Lm : null !== (dm = null !== (xm = null !== (Dm = null !== (Bm = Pm.find(Um)) && void 0 !== Bm ? Bm : Pm[0]) && void 0 !== Dm ? Dm : Lm) && void 0 !== xm ? xm : mm[0]) && void 0 !== dm ? dm : null
      },
      Pm = mm => mm.userInput || mm.isRewardedAd || "boolean" === typeof mm.isSelected ? null : JSON.stringify([mm.image, mm.cost, mm.currency, mm.amount, mm.customTitle, mm.buyButtonText, mm.description, mm.canBuy])
  },
  13778: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      i: () => Fm
    });
    var dm = Um(50),
      xm = Um(1934),
      Am = Um(2699),
      Dm = Um(1882),
      Bm = Um(1913),
      Pm = Um(1361);
    const Lm = () => {
        const mm = (0, Dm.r)();
        if ((0, dm.useEffect)((() => {
            (0, Dm.h)()
          }), []), !mm) return null;
        const {
          ControllerCategory: Hm
        } = mm;
        return (0, Pm.jsx)(Bm.d, {
          children: (0, Pm.jsx)(Hm, {})
        })
      },
      Fm = () => {
        var mm;
        const Hm = (0, Dm.r)(),
          [, Um] = (0, dm.useReducer)((mm => mm + 1), 0);
        return (0, xm.e)(Am.b, Um), null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.hasActivePad()) && void 0 !== mm && mm
      }
  },
  13526: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => cm,
      E: () => Fm,
      H: () => tm,
      J: () => Qm,
      M: () => qm,
      P: () => Im,
      T: () => Lm,
      V: () => hm,
      e: () => Nm,
      i: () => Xm,
      l: () => Km,
      p: () => Mm,
      s: () => Rm,
      u: () => lm,
      w: () => am,
      y: () => km
    });
    var dm = Um(17),
      xm = Um(2297),
      Am = Um(13534),
      Dm = Um(13539),
      Bm = Um(3326),
      Pm = Um(2308);
    const Lm = mm => (0, Dm.h)(mm),
      Fm = mm => {
        const Hm = mm.getBoundingClientRect();
        return {
          x: Hm.left + Hm.width / 2,
          y: Hm.top + Hm.height / 2
        }
      },
      hm = (mm, Hm, Um) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: mm.x,
        clientY: mm.y,
        screenX: mm.x,
        screenY: mm.y,
        button: Hm,
        buttons: Um,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      bm = (mm, Hm) => {
        (0, xm.h)(mm, Hm)
      },
      am = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dm = 0 === Um ? 1 : 2;
        bm(mm, new PointerEvent("pointerdown", hm(Hm, Um, dm))), bm(mm, new MouseEvent("mousedown", hm(Hm, Um, dm)))
      },
      km = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        bm(mm, new PointerEvent("pointerup", hm(Hm, Um, 0))), bm(mm, new MouseEvent("mouseup", hm(Hm, Um, 0)))
      },
      Rm = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        am(mm, Hm, Um), km(mm, Hm, Um), bm(mm, 0 === Um ? new MouseEvent("click", hm(Hm, 0, 0)) : new MouseEvent("contextmenu", hm(Hm, 2, 0)))
      },
      lm = function(mm, Hm, Um) {
        let {
          leaveBelow: dm = null,
          enterBelow: xm = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (mm !== Hm) {
          if (null !== mm && void 0 !== mm && mm.isConnected) {
            const xm = {
              ...hm(Um, 0, 0),
              relatedTarget: Hm
            };
            bm(mm, new PointerEvent("pointerout", xm)), bm(mm, new MouseEvent("mouseout", xm));
            const Am = mm => !!Hm && mm.contains(Hm) || !!dm && mm.contains(dm);
            for (let Hm = mm; Hm && !Am(Hm); Hm = Hm.parentElement) bm(Hm, new PointerEvent("pointerleave", {
              ...xm,
              bubbles: !1
            })), bm(Hm, new MouseEvent("mouseleave", {
              ...xm,
              bubbles: !1
            }))
          }
          if (Hm) {
            const dm = {
              ...hm(Um, 0, 0),
              relatedTarget: mm
            };
            bm(Hm, new PointerEvent("pointerover", dm)), bm(Hm, new MouseEvent("mouseover", dm));
            const Am = [],
              Dm = Hm => !(null === mm || void 0 === mm || !mm.isConnected) && Hm.contains(mm) || !!xm && Hm.contains(xm);
            for (let mm = Hm; mm && !Dm(mm); mm = mm.parentElement) Am.push(mm);
            for (const mm of Am.reverse()) bm(mm, new PointerEvent("pointerenter", {
              ...dm,
              bubbles: !1
            })), bm(mm, new MouseEvent("mouseenter", {
              ...dm,
              bubbles: !1
            }));
            bm(Hm, new PointerEvent("pointermove", hm(Um, 0, 0))), bm(Hm, new MouseEvent("mousemove", hm(Um, 0, 0)))
          }
        } else Hm && (bm(Hm, new PointerEvent("pointermove", hm(Um, 0, 0))), bm(Hm, new MouseEvent("mousemove", hm(Um, 0, 0))))
      },
      Im = mm => {
        dm.l.Oh(Am.e, mm)
      },
      Nm = mm => {
        if (Lm(mm)) return void Im(mm);
        const Hm = mm.hasAttribute("data-pad-focusable") ? mm.querySelector("a[href]") : null,
          Um = null !== Hm && void 0 !== Hm ? Hm : mm;
        Rm(Um, Fm(Um))
      },
      sm = ".Dropdown-root.is-open",
      pm = mm => {
        const Hm = mm.querySelector(".Dropdown-control");
        return (0, Pm.i)((() => {
          Nm(Hm)
        })), Hm
      },
      Mm = mm => {
        var Hm;
        const Um = null !== (Hm = mm.closest(sm)) && void 0 !== Hm ? Hm : mm.querySelector(sm);
        return Um ? pm(Um) : null
      },
      Km = mm => {
        for (const Hm of document.querySelectorAll(sm)) Hm.contains(mm) || pm(Hm)
      },
      Qm = mm => null !== mm.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      qm = mm => {
        const Hm = mm ? document.elementFromPoint(mm.x, mm.y) : null;
        return !(null === Hm || void 0 === Hm || !Hm.closest("[data-pad-repeat]"))
      },
      cm = mm => {
        var Hm;
        return null !== (Hm = [...mm.querySelectorAll("[data-pad-back]")].find(Bm.t)) && void 0 !== Hm ? Hm : null
      },
      Xm = mm => {
        const Hm = cm(mm);
        return !!Hm && (Nm(Hm), !0)
      },
      tm = mm => {
        var Hm, Um, dm, xm;
        return null !== (Hm = null !== (Um = null !== (dm = mm.getAttribute("data-pad-key")) && void 0 !== dm ? dm : mm.getAttribute("href")) && void 0 !== Um ? Um : null === (xm = mm.querySelector("a[href]")) || void 0 === xm ? void 0 : xm.getAttribute("href")) && void 0 !== Hm ? Hm : null
      }
  },
  11131: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(50);
    const xm = new WeakMap,
      Am = mm => {
        var Hm;
        const Um = mm.closest("[data-pad-slider]");
        return Um && null !== (Hm = xm.get(Um)) && void 0 !== Hm ? Hm : null
      },
      Dm = (mm, Hm) => {
        const Um = (0, dm.useRef)(Hm);
        Um.current = Hm, (0, dm.useEffect)((() => {
          if (mm.current) return ((mm, Hm) => (xm.set(mm, Hm), () => {
            xm.get(mm) === Hm && xm.delete(mm)
          }))(mm.current, {
            adjust: mm => {
              Um.current.adjust(mm)
            },
            setFraction: mm => {
              Um.current.setFraction(mm)
            },
            endDrag: () => {
              Um.current.endDrag()
            }
          })
        }), [mm])
      }
  },
  13717: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      f: () => xm
    });
    let dm = null;

    function xm() {
      dm = performance.now()
    }

    function Am() {
      return dm
    }
  },
  13795: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      d: () => Dm,
      h: () => Bm,
      k: () => Pm
    });
    var dm = Um(17);
    const xm = "touchSprintChanged";
    let Am = !0;

    function Dm() {
      return Am
    }

    function Bm(mm) {
      mm !== Am && (Am = mm, dm.l.Oh(xm, mm))
    }

    function Pm(mm, Hm) {
      return null !== mm && null !== Hm && mm > Hm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
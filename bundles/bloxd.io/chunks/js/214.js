export const id = 214;
export const ids = [214];
export const modules = {
  13997: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(28),
      cU = aU(1609),
      XU = aU(11293),
      dU = aU(1455);

    function HU(UU) {
      let {
        note: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), {
        clientEscMenuOptions: HU
      } = (0, EU.o)(["clientEscMenuOptions"]);
      return (0, dU.jsx)(XU.b, {
        label: aU("touchSettings:actionButtons"),
        checked: HU.touchActionButtons,
        onClick: UU => {
          EU.e.setClientEscMenuOptions({
            touchActionButtons: UU
          })
        },
        circleInfoText: aU("touchSettings:actionButtonsInfo"),
        note: pU
      })
    }
  },
  13986: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => FE,
      f: () => RE
    });
    var EU = aU(1609),
      cU = aU(76),
      XU = aU(2728),
      dU = aU(2733),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(1651),
      DU = aU(2018),
      vU = aU(28),
      AU = aU(106),
      nU = aU(823),
      MU = aU(11293),
      KU = aU(5093),
      VU = aU(2737),
      bU = aU(2746),
      CU = aU(13995),
      rU = aU(13997),
      TU = aU(467),
      fU = aU(1455);
    const WU = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function qU() {
      const {
        t: UU
      } = (0, EU.J)(), {
        joystickMode: pU,
        touchSpeedCurve: aU,
        autorun: cU,
        jumpLock: XU,
        touchEdgeGuard: dU
      } = (0, vU.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(MU.c, {
          label: UU("settingsMenu:joystick"),
          options: TU.Zb.map((pU => ({
            value: pU,
            label: UU(WU[pU])
          }))),
          value: pU,
          onChange: UU => {
            vU.e.setClientEscMenuOptions({
              joystickMode: UU
            })
          },
          circleInfoText: UU("settingsMenu:joystickInfo")
        }), (0, fU.jsx)(MU.b, {
          label: UU("settingsMenu:preciseWalking"),
          checked: aU,
          onClick: UU => {
            vU.e.setClientEscMenuOptions({
              touchSpeedCurve: UU
            })
          },
          circleInfoText: UU("settingsMenu:preciseWalkingInfo")
        }), (0, fU.jsx)(MU.b, {
          label: UU("settingsMenu:autoRun"),
          checked: cU,
          onClick: UU => {
            vU.e.setClientEscMenuOptions({
              autorun: UU
            })
          },
          circleInfoText: UU("settingsMenu:autoRunInfo")
        }), (0, fU.jsx)(MU.b, {
          label: UU("settingsMenu:jumpLock"),
          checked: XU,
          onClick: UU => {
            vU.e.setClientEscMenuOptions({
              jumpLock: UU
            })
          },
          circleInfoText: UU("settingsMenu:jumpLockInfo")
        }), (0, fU.jsx)(MU.b, {
          label: UU("touchSettings:stopAtEdges"),
          checked: dU,
          onClick: UU => {
            vU.e.setClientEscMenuOptions({
              touchEdgeGuard: UU
            })
          },
          circleInfoText: UU("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var lU = aU(2038),
      RU = aU(13999),
      FU = aU(5182),
      PU = aU(5265);

    function IU() {
      const {
        t: UU
      } = (0, EU.J)(), {
        gameState: pU
      } = (0, vU.o)(["gameState"]), aU = (0, RU.l)((0, KU.h)("runningSpeed"), (0, KU.h)("walkingSpeed")), cU = !(0, FU.v)((0, PU.d)().hudElements, "sprint");
      return "inGame" !== pU || aU ? (0, fU.jsx)(MU.b, {
        label: UU("touchSettings:sprintKey"),
        checked: cU,
        onClick: UU => {
          (0, FU.bb)("sprint", !UU), (0, lU.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: UU ? "show" : "hide"
          })
        },
        circleInfoText: UU("touchSettings:sprintKeyInfo")
      }) : null
    }
    var ZU = aU(14002);

    function xU() {
      const {
        t: UU
      } = (0, EU.J)(), {
        clientEscMenuOptions: pU
      } = (0, vU.o)(["clientEscMenuOptions"]);
      return (0, ZU.e)() ? (0, fU.jsx)(MU.b, {
        label: UU("settingsMenu:vibration"),
        checked: pU.vibration,
        onClick: UU => {
          vU.e.setClientEscMenuOptions({
            vibration: UU
          })
        },
        circleInfoText: UU("settingsMenu:vibrationInfo")
      }) : null
    }
    var zU = aU(89),
      BU = aU(14005),
      uU = aU(1932),
      YU = aU(1901),
      NU = aU(1961),
      LU = aU(8518);

    function GU(UU) {
      let {
        className: pU,
        keepPlace: aU
      } = UU;
      return aU ? (0, fU.jsx)("div", {
        className: sU()(pU, "Placeholder")
      }) : null
    }

    function SU(UU) {
      let {
        id: pU,
        elements: aU,
        actionButtons: cU,
        keyNames: XU,
        className: dU,
        keepPlace: HU,
        onHidden: sU
      } = UU;
      const {
        t: hU
      } = (0, EU.J)();
      if (!LU.g[pU].hide) return (0, fU.jsx)(GU, {
        className: dU,
        keepPlace: HU
      });
      const vU = (0, FU.v)(aU, pU);
      return (0, fU.jsx)(DU.V, {
        className: dU,
        ariaLabel: hU(vU ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, LU.u)(pU, cU, hU, XU)
        }),
        pressed: !vU,
        onClick: () => {
          sU(pU, !vU)
        },
        children: (0, fU.jsx)(uU.d, {
          name: vU ? "eye-slash" : "eye"
        })
      })
    }

    function iU(UU) {
      var pU, aU;
      let {
        id: cU,
        elements: XU,
        actionButtons: dU,
        keyNames: HU,
        className: sU,
        keepPlace: hU,
        onlyWhenMoved: vU,
        locked: AU,
        sizeOnly: nU = !1,
        onReset: MU
      } = UU;
      const {
        t: KU
      } = (0, EU.J)(), VU = nU ? 1 === (null !== (pU = null === (aU = XU[cU]) || void 0 === aU ? void 0 : aU[2]) && void 0 !== pU ? pU : 1) : (0, FU.M)(XU[cU]);
      return vU && VU ? (0, fU.jsx)(GU, {
        className: sU,
        keepPlace: hU
      }) : (0, fU.jsx)(DU.V, {
        className: sU,
        disabled: VU || AU,
        ariaLabel: KU("hudLayout:resetElement", {
          name: (0, LU.u)(cU, dU, KU, HU)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: cU
        },
        onClick: UU => {
          vU && tU(UU.currentTarget), MU(cU)
        },
        children: (0, fU.jsx)(uU.d, {
          name: "rotate-left"
        })
      })
    }

    function jU(UU) {
      let {
        id: pU,
        actionButtons: aU,
        keyNames: cU,
        className: XU,
        keepPlace: dU,
        locked: HU,
        lockable: sU,
        onLocked: hU
      } = UU;
      const {
        t: vU
      } = (0, EU.J)();
      return sU || HU ? (0, fU.jsx)(DU.V, {
        className: XU,
        ariaLabel: vU(HU ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, LU.u)(pU, aU, vU, cU)
        }),
        pressed: HU,
        active: HU,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${HU?"unlock":"lock"}:${pU}`
        },
        onClick: () => {
          hU(pU, !HU)
        },
        children: (0, fU.jsx)(uU.d, {
          name: HU ? "lock" : "lock-open"
        })
      }) : (0, fU.jsx)(GU, {
        className: XU,
        keepPlace: dU
      })
    }

    function eU(UU) {
      let {
        className: pU,
        open: aU,
        name: cU,
        onToggle: XU
      } = UU;
      const {
        t: dU
      } = (0, EU.J)();
      return (0, fU.jsx)(DU.V, {
        className: pU,
        ariaLabel: dU(aU ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: cU
        }),
        pressed: aU,
        analyticsClick: {
          id: "hud_layout.children",
          value: aU ? "close" : "open"
        },
        onClick: () => {
          XU(!aU)
        },
        children: (0, fU.jsx)(uU.d, {
          name: aU ? "angle-up" : "angle-down"
        })
      })
    }

    function QU(UU, pU) {
      var aU;
      UU.contains(document.activeElement) && pU.focus({
        preventScroll: !0
      }), null === (aU = (0, NU.g)()) || void 0 === aU || aU.handOverPadFocus(UU, pU)
    }

    function tU(UU) {
      const pU = UU.closest("[data-hud-row]"),
        aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".HudElementRowName");
      pU && aU && QU(pU, aU)
    }

    function JU(UU, pU) {
      return "joystick" === UU && !pU
    }

    function yU() {
      const {
        t: UU
      } = (0, EU.J)();
      return (0, fU.jsx)(DU.V, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: UU => {
          tU(UU.currentTarget), vU.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: UU("hudLayout:fixJoystick")
      })
    }
    var kU = aU(1673),
      oU = aU(5932),
      gU = aU(6508),
      mU = aU(8500),
      wU = aU(8516);
    const OU = 1.65,
      Up = .68,
      pp = 1,
      ap = 14,
      Ep = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      cp = 5,
      Xp = ["Above", "Below", "Left", "Right"],
      dp = (UU, pU) => UU.left <= pU.left && UU.top <= pU.top && UU.right >= pU.right && UU.bottom >= pU.bottom;

    function Hp(UU, pU, aU, EU, cU, XU, dU) {
      var HU;
      let sU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const hU = (pU.left + pU.right) / 2,
        DU = (pU.top + pU.bottom) / 2,
        vU = ([...aU].reduce(((UU, pU) => UU + (Ep.test(pU) ? pp : Up)), 0) * dU + ap) / cU,
        AU = OU * dU / cU,
        nU = cp / cU,
        MU = {
          Above: {
            left: hU - vU / 2,
            top: pU.top - nU - AU,
            right: hU + vU / 2,
            bottom: pU.top - nU
          },
          Below: {
            left: hU - vU / 2,
            top: pU.bottom + nU,
            right: hU + vU / 2,
            bottom: pU.bottom + nU + AU
          },
          Left: {
            left: pU.left - nU - vU,
            top: DU - AU / 2,
            right: pU.left - nU,
            bottom: DU + AU / 2
          },
          Right: {
            left: pU.right + nU,
            top: DU - AU / 2,
            right: pU.right + nU + vU,
            bottom: DU + AU / 2
          }
        },
        KU = (0, LU.n)(UU, sU),
        VU = EU.filter((aU => {
          let {
            id: EU,
            box: cU
          } = aU;
          return EU !== UU && !(KU.includes(EU) && dp(cU, pU))
        }));
      return null !== (HU = Xp.find((UU => {
        const pU = MU[UU];
        return pU.left >= 0 && pU.top >= 0 && pU.right <= XU.width && pU.bottom <= XU.height && !VU.some((UU => {
          let {
            box: aU
          } = UU;
          return (0, mU.m)(pU, aU, 0)
        }))
      }))) && void 0 !== HU ? HU : null
    }
    var sp = aU(5262),
      hp = aU(5271),
      Dp = aU(6952),
      vp = aU(153),
      Ap = aU(2027),
      np = aU(8513),
      Mp = aU(5166);
    const Kp = UU => ({
      [LU.e]: UU
    });

    function Vp(UU) {
      let {
        id: pU,
        slot: aU,
        icon: EU,
        label: XU,
        hidden: dU,
        className: HU,
        face: hU
      } = UU;
      const DU = (0, cU.useRef)(null);
      return (0, cU.useLayoutEffect)((() => {
        hU && DU.current && (0, np.k)(DU.current, hU)
      }), [hU]), (0, fU.jsxs)("div", {
        className: sU()("TouchKeyHit", `TouchSlot${aU}`, HU, {
          HudPreviewGhost: dU.has(pU)
        }),
        ...Kp(pU),
        children: [hU && (0, fU.jsx)("div", {
          ref: DU,
          className: sU()("TouchKey", {
            Labelled: hU.classList.contains("Labelled")
          })
        }), !hU && (0, fU.jsxs)("div", {
          className: sU()("TouchKey", {
            Labelled: void 0 !== XU
          }),
          children: [EU && (0, fU.jsx)(uU.d, {
            name: EU
          }), void 0 !== XU && (0, fU.jsx)("span", {
            className: "TouchKeyLabel",
            children: XU
          })]
        })]
      })
    }

    function bp(UU) {
      let {
        item: pU,
        selected: aU
      } = UU;
      const EU = (0, cU.useRef)(null);
      return (0, cU.useLayoutEffect)((() => {
        EU.current && (0, np.k)(EU.current, pU)
      }), [pU]), (0, fU.jsx)("div", {
        ref: EU,
        className: sU()("InvenItem", {
          Selected: aU
        })
      })
    }
    const Cp = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function rp(UU) {
      let {
        id: pU,
        hidden: aU,
        parked: EU,
        unslotted: cU
      } = UU;
      return (0, fU.jsx)("div", {
        className: sU()("TopRightIcon", hp.p[pU], {
          HudPreviewGhost: aU.has(pU),
          [sp.d]: void 0 !== EU,
          [sp.h]: cU
        }),
        style: void 0 === EU ? void 0 : {
          "--parked": EU
        },
        children: (0, fU.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Kp(pU),
          children: (0, fU.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, fU.jsx)(uU.d, {
              name: Cp[pU]
            })
          })
        })
      })
    }

    function Tp(UU) {
      let {
        portraitPhone: pU,
        hidden: aU,
        moved: EU
      } = UU;
      const cU = [...FU.H].reverse(),
        XU = cU.filter((UU => aU.has(UU) && !EU.has(UU))),
        dU = (0, Mp.b)();
      return (0, fU.jsx)("div", {
        className: sU()("TopRightIcons TouchInGame", {
          Column: pU
        }),
        children: cU.map((UU => {
          const pU = XU.indexOf(UU);
          return [(0, fU.jsx)(rp, {
            id: UU,
            hidden: aU,
            parked: pU < 0 ? void 0 : pU,
            unslotted: aU.has(UU) && EU.has(UU)
          }, UU), "settings" === UU && dU && (0, fU.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, fU.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, fU.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, fU.jsx)(uU.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function fp(UU) {
      let {
        social: pU,
        hidden: aU,
        moved: EU
      } = UU;
      const cU = FU.W.filter((UU => pU || "social" !== UU)),
        XU = cU.filter((UU => aU.has(UU) && !EU.has(UU)));
      return (0, fU.jsx)("div", {
        className: "LeftMenuButtons",
        ...Kp("menuRow"),
        children: cU.map((UU => {
          const pU = XU.indexOf(UU);
          return (0, fU.jsxs)("div", {
            className: sU()("SecondaryButton LeftMenuButton", hp.p[UU], {
              HudPreviewGhost: aU.has(UU),
              [sp.d]: pU >= 0
            }),
            style: pU < 0 ? void 0 : {
              "--parked": pU
            },
            ...Kp(UU),
            children: ["settings" === UU && (0, fU.jsx)(Ap.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== UU && (0, fU.jsx)(uU.d, {
              name: Cp[UU]
            })]
          }, UU)
        }))
      })
    }

    function Wp() {
      return (0, fU.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, fU.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, fU.jsx)("div", {
            className: "SocialBar",
            children: (0, fU.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, fU.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, fU.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, fU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, fU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, fU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, fU.jsx)(uU.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, fU.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, fU.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, fU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, fU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, fU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, fU.jsx)(uU.d, {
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
    const qp = [{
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

    function lp(UU) {
      let {
        ghost: pU
      } = UU;
      const {
        t: aU
      } = (0, EU.J)();
      return (0, fU.jsx)("div", {
        className: sU()("EffectInfosWrapper", {
          HudPreviewGhost: pU
        }),
        ...Kp("effects"),
        children: qp.map((UU => {
          let {
            icon: pU,
            labelKey: EU,
            level: cU,
            leftMs: XU
          } = UU;
          return (0, fU.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, fU.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, fU.jsx)(uU.d, {
                name: pU
              })
            }), (0, fU.jsxs)("div", {
              className: sU()("EffectInfoRightSide", {
                Untimed: null === XU
              }),
              children: [(0, fU.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, fU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: aU(EU)
                }), cU > 1 && (0, fU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, vp.B)(cU)
                })]
              }), null !== XU && (0, fU.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, vp.X)(XU)
              })]
            })]
          }, EU)
        }))
      })
    }
    var Rp = aU(7712),
      Fp = aU(7462);
    const Pp = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Ip = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Zp = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      xp = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function zp(UU) {
      let {
        presence: pU,
        portraitPhone: aU,
        hidden: cU,
        actionButtons: XU,
        joystickFixed: dU,
        keysAbove: HU,
        auraBar: DU,
        moved: vU,
        newHud: nU = !1
      } = UU;
      const {
        t: MU
      } = (0, EU.J)(), {
        faces: KU,
        items: VU
      } = pU, bU = UU => ({
        HudPreviewGhost: (0, LU.B)(UU, nU).some((UU => cU.has(UU)))
      }), CU = (0, fU.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, fU.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, fU.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, fU.jsx)("div", {
          className: "InGameHeaderGameName",
          children: MU("hudLayout:previewGameName")
        })]
      });
      return (0, fU.jsxs)("div", {
        className: sU()("InGameUi HudPreviewInGameUi", {
          [Rp.b]: nU
        }),
        children: [nU && (0, fU.jsxs)("div", {
          className: Fp.m,
          children: [CU, (0, fU.jsx)(fp, {
            social: AU.featureFlags.useSocialFeatures,
            hidden: cU,
            moved: vU
          })]
        }), !nU && (0, fU.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: CU
        }), (0, fU.jsx)("div", {
          className: "TopLeftElements",
          children: (0, fU.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, fU.jsxs)("div", {
              className: sU()("Chat", {
                MinTouchText: nU
              }),
              children: [(0, fU.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [MU("hudLayout:previewChatLine"), MU("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), MU("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((UU => (0, fU.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, fU.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, fU.jsx)("div", {
                      className: "IndividualText",
                      children: UU
                    })
                  })
                }, UU)))
              }), !nU && (0, fU.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, fU.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: sU()("ChatIconWrapper SmallTextLight", bU("chat")),
                  ...Kp("chat"),
                  children: (0, fU.jsx)(uU.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, fU.jsx)("div", {
                  className: "QuickChat",
                  children: (0, fU.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: sU()("QuickChatIconWrapper SmallTextLight", bU("quickChat")),
                    ...Kp("quickChat"),
                    children: (0, fU.jsx)(uU.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !nU && (0, fU.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, fU.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, fU.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, fU.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Kp("menu"),
                children: (0, fU.jsx)(Tp, {
                  portraitPhone: aU,
                  hidden: cU,
                  moved: vU
                })
              })
            }), AU.featureFlags.useSocialFeatures && (0, fU.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, fU.jsx)(Wp, {})
            })]
          })
        }), (0, fU.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, fU.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, fU.jsxs)("div", {
            className: "TouchInteractKey",
            ...Kp("interact"),
            children: [(0, fU.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, fU.jsx)(uU.d, {
                name: "hand-back-point-up"
              })
            }), (0, fU.jsx)("div", {
              children: MU("hudLayout:previewInteract")
            })]
          })
        }), (0, fU.jsx)("div", {
          className: "BottomCentre",
          children: (0, fU.jsxs)("div", {
            className: "BottomElements",
            children: [(0, fU.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, fU.jsx)(lp, {
                ghost: cU.has("effects")
              })
            }), (0, fU.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, fU.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Kp("hotbar"),
                children: (0, fU.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, fU.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, fU.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, fU.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, fU.jsx)(uU.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), DU && (0, fU.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, fU.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, fU.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Dp.h)("glint"),
                    alt: ""
                  }), (0, fU.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, fU.jsx)(hU.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, fU.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, fU.jsx)("div", {
                className: "HotBarRow",
                children: (0, fU.jsx)("div", {
                  className: sU()("HotBarContainer Touch", {
                    KeysAbove: HU
                  }),
                  children: (0, fU.jsxs)("div", {
                    className: "HotBar",
                    ...Kp("hotbar"),
                    children: [(0, fU.jsxs)("div", {
                      className: sU()("TouchInventoryKeys", {
                        NoAuraBar: !DU
                      }),
                      children: [(0, fU.jsx)("div", {
                        className: sU()("TouchInventoryKey ShopKey", bU("shop"), {
                          Hidden: !pU.shop
                        }),
                        ...Kp("shop"),
                        children: (0, fU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, fU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, fU.jsx)(uU.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, fU.jsx)("div", {
                        className: sU()("TouchInventoryKey BagKey", bU("bag"), {
                          Hidden: !pU.bag
                        }),
                        ...Kp("bag"),
                        children: (0, fU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, fU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, fU.jsx)(uU.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, fU.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== VU && VU.map(((UU, pU) => (0, fU.jsx)(bp, {
                        item: UU,
                        selected: UU.classList.contains("Selected")
                      }, pU))), null === VU && Zp.map((UU => {
                        const pU = xp[UU];
                        return (0, fU.jsx)("div", {
                          className: sU()("InvenItem", {
                            Selected: 0 === UU
                          }),
                          children: pU && (0, fU.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, fU.jsx)(uU.d, {
                              name: pU
                            })
                          })
                        }, UU)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, fU.jsx)("div", {
              className: "BottomRightElements",
              children: (0, fU.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== KU && np.g.map((UU => {
                  const pU = KU[UU];
                  return !pU && "U" === UU && XU && KU.A ? (0, fU.jsx)(Vp, {
                    id: "use",
                    slot: UU,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: cU
                  }, UU) : pU && (0, fU.jsx)(Vp, {
                    id: np.e[UU],
                    slot: UU,
                    face: pU,
                    className: Pp[UU],
                    hidden: cU
                  }, UU)
                })), (0, np.q)(pU, XU).map((UU => (0, fU.jsx)(Vp, {
                  id: np.e[UU],
                  slot: UU,
                  icon: Ip[UU].icon,
                  label: MU(Ip[UU].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: cU
                }, UU))), null === KU && (0, fU.jsxs)(fU.Fragment, {
                  children: [(0, fU.jsx)(Vp, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: cU
                  }), (0, fU.jsx)(Vp, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: cU
                  }), XU && (0, fU.jsxs)(fU.Fragment, {
                    children: [(0, fU.jsx)(Vp, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: cU
                    }), (0, fU.jsx)(Vp, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: cU
                    })]
                  }), (0, np.i)(XU).map((UU => (0, fU.jsx)(Vp, {
                    id: np.e[UU],
                    slot: UU,
                    icon: Ip[UU].icon,
                    label: MU(Ip[UU].labelKey),
                    hidden: cU
                  }, UU))), (0, fU.jsx)(Vp, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: cU
                  }), (0, fU.jsx)(Vp, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: cU
                  }), (0, fU.jsx)(Vp, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: cU
                  })]
                })]
              })
            })]
          })
        }), (0, fU.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, fU.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, fU.jsxs)("div", {
              className: sU()("Joystick Resting HudPreviewJoystick", {
                Floating: !dU
              }),
              ...Kp("joystick"),
              children: [(0, fU.jsx)("div", {
                className: "JoystickBase"
              }), (0, fU.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), pU.sprint && (0, fU.jsx)("div", {
            className: sU()("TouchSprintHit", bU("sprint"), {
              AtHome: !dU
            }),
            ...Kp("sprint"),
            children: (0, fU.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, fU.jsx)(uU.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Bp = aU(1473),
      Yp = aU(7703),
      Np = aU(7721);
    const Lp = "HudPreviewDoc",
      Gp = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Sp = new Set([Lp, ...Object.values(Gp), ...Object.values(Np.b)]),
      ip = new Set(FU.A.map(hp.E)),
      jp = new Set(hp.f),
      ep = 'style, link[rel="stylesheet"]';

    function Qp(UU) {
      const pU = [...UU.body.children].filter((UU => UU.matches(ep)));
      return [...UU.head.querySelectorAll(ep), ...pU]
    }

    function tp(UU, pU, aU, EU) {
      const cU = new Map,
        XU = new Set,
        dU = new URL(UU.baseURI).origin,
        HU = pU => {
          var aU;
          if ("LINK" !== pU.nodeName) return !0;
          const EU = null === (aU = pU.getAttribute("href")) || void 0 === aU ? void 0 : aU.trim();
          if (!EU) return !1;
          try {
            return new URL(EU, UU.baseURI).origin === dU
          } catch {
            return !1
          }
        };
      let sU = null;
      const hU = () => {
          sU !== (0 === XU.size) && (sU = 0 === XU.size, null === EU || void 0 === EU || EU(sU))
        },
        DU = UU => {
          const pU = UU.cloneNode(!0);
          if ("LINK" === pU.tagName) {
            XU.add(pU);
            const UU = () => {
              XU.delete(pU), hU()
            };
            pU.addEventListener("load", UU), pU.addEventListener("error", UU), aU && pU.addEventListener("load", aU)
          }
          return pU
        },
        vU = () => {
          const EU = Qp(UU).filter(HU),
            dU = new Set(EU);
          for (const [UU, pU] of cU) dU.has(UU) || (pU.remove(), cU.delete(UU), XU.delete(pU));
          let sU = null;
          for (let UU = EU.length - 1; UU >= 0; UU--) {
            const XU = EU[UU];
            let dU = cU.get(XU);
            dU ? "STYLE" === XU.tagName && dU.textContent !== XU.textContent && (dU.textContent = XU.textContent, null === aU || void 0 === aU || aU()) : (dU = DU(XU), cU.set(XU, dU), pU.head.insertBefore(dU, sU)), sU = dU
          }
          hU()
        };
      vU();
      const AU = new MutationObserver(vU);
      return AU.observe(UU.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), AU.observe(UU.body, {
        childList: !0
      }), () => {
        AU.disconnect()
      }
    }

    function Jp(UU, pU, aU) {
      const EU = [...UU.documentElement.classList].filter((UU => !Sp.has(UU) && !jp.has(UU))),
        cU = [...pU.documentElement.classList].filter((UU => jp.has(UU))),
        XU = [Lp, Gp.hotbar, Gp.hasShop, Gp.hasBag, ...Object.values(Np.b)];
      "above" === aU ? XU.push(Gp.keysAbove) : "bagOnly" === aU && XU.push(Gp.bagOnly), pU.documentElement.className = [...EU, ...XU, ...cU].join(" ")
    }
    const yp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      kp = Object.values(Np.d);

    function op(UU, pU, aU, EU, cU) {
      let XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const dU = (0, FU.C)(aU, EU, "joystick"),
        HU = (0, hp.G)((0, hp.Y)(aU, EU, cU), EU),
        sU = HU.classes.filter((UU => !ip.has(UU))),
        hU = pU.documentElement,
        DU = aU.hudLayouts[EU].hudSafe,
        vU = (0, hp.O)(DU, window.innerWidth, window.innerHeight, mp(), DU ? (0, hp._)(pU) : 0);
      (0, hp.ab)({
        ...HU,
        classes: sU
      }, {
        vars: hU,
        safe: hU,
        classes: hU
      }), hU.style.setProperty("--preview-joystick-shift-left", `${vU[3]}px`), hU.style.setProperty("--preview-joystick-shift-bottom", `${vU[2]}px`), hU.style.setProperty("--preview-joystick-scale", String(dU[2])), (0, Yp.e)(hU, pU, aU, EU, XU);
      for (const AU of yp) hU.style.setProperty(AU, UU.documentElement.style.getPropertyValue(AU) || "0px");
      for (const AU of kp) hU.style.setProperty(AU, UU.documentElement.style.getPropertyValue(AU))
    }

    function gp(UU) {
      const pU = UU.querySelector(`.${Fp.m}`),
        aU = pU ? `${pU.offsetHeight}px` : "",
        EU = UU.documentElement.style;
      EU.getPropertyValue(Fp.g) !== aU && EU.setProperty(Fp.g, aU)
    }

    function mp() {
      return (0, hp.X)(vU.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function wp(UU) {
      return (0, hp.y)(mp(), (0, hp._)(UU))
    }

    function Op(UU, pU, aU) {
      const EU = UU.documentElement.style,
        cU = (0, hp.T)(pU),
        XU = EU.getPropertyValue(cU);
      try {
        return aU((UU => {
          EU.setProperty(cU, String(UU))
        }))
      } finally {
        "" === XU ? EU.removeProperty(cU) : EU.setProperty(cU, XU)
      }
    }

    function Ua(UU, pU) {
      const [aU, EU] = Op(UU, "hotbar", (pU => {
        const aU = aU => {
          var EU, cU;
          return pU(aU), null !== (EU = null === (cU = UU.querySelector(".HotBarGameItemsContainer")) || void 0 === cU ? void 0 : cU.getBoundingClientRect().width) && void 0 !== EU ? EU : 0
        };
        return [aU(1), aU(FU.i)]
      }));
      return aU <= 0 ? FU.i : Math.min(FU.i, Math.max(1, Math.floor(EU / aU / pU + 1e-6) * pU))
    }
    const pa = 3,
      aa = .5,
      Ea = UU => UU.right - UU.left;

    function ca(UU, pU) {
      let {
        boxes: aU,
        pieces: EU,
        pairHome: cU
      } = UU;
      const XU = EU.find((UU => LU.i.has(UU.id)));
      if (!XU || !cU) return aU;
      const dU = (0, mU.e)(cU),
        HU = pU(XU.id),
        sU = Ea(XU.box) / HU / 2,
        hU = (XU.box.bottom - XU.box.top) / HU / 2;
      return {
        ...aU,
        inventory: {
          left: dU.x - sU,
          top: dU.y - hU,
          right: dU.x + sU,
          bottom: dU.y + hU
        }
      }
    }
    const Xa = (UU, pU) => Math.abs((0, mU.e)(UU).x - (0, mU.e)(pU).x) + Math.abs((0, mU.e)(UU).y - (0, mU.e)(pU).y) + Math.abs(Ea(UU) - Ea(pU));

    function da(UU, pU, aU, EU, cU) {
      let {
        canKeep: XU = () => !0,
        passes: dU = pa,
        before: HU
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const sU = pU.hudLayouts[aU].hudLocked.filter(XU);
      if (0 === sU.length) return pU;
      const hU = [...LU.b].filter((EU => !sU.includes(EU) && (0, FU.C)(UU, aU, EU).join() === (0, FU.C)(pU, aU, EU).join())),
        DU = UU => {
          const pU = (0, mU.Q)(hU.flatMap((pU => UU[pU] ? [UU[pU]] : [])));
          return {
            ...UU,
            cluster: null !== pU && void 0 !== pU ? pU : void 0
          }
        };
      let vU = null;
      const AU = UU => {
          vU = UU;
          const pU = cU(UU);
          return pU && {
            ...pU,
            boxes: DU(pU.boxes)
          }
        },
        nU = HU ? {
          ...HU,
          boxes: DU(HU.boxes)
        } : AU(UU),
        MU = nU && AU(pU);
      if (!nU || !MU) return pU;
      const KU = nU.boxes;
      let VU = MU.boxes;
      const bU = nU.keysAbove !== MU.keysAbove,
        CU = bU || Boolean(nU.shopAlone) !== Boolean(MU.shopAlone),
        rU = new Set(sU.filter((UU => !(0, LU.w)(UU) || !("bag" === UU ? bU : CU))));
      let TU = pU;
      for (let qU = 0; qU < dU && rU.size > 0; qU++) {
        var fU, WU;
        const UU = new Map;
        for (const pU of rU) {
          const cU = KU[pU],
            XU = VU[pU],
            dU = cU && XU ? Ha((0, FU.C)(TU, aU, pU), cU, XU, EU) : null;
          dU ? UU.set(pU, dU) : rU.delete(pU)
        }
        if (0 === UU.size) break;
        let cU = TU;
        for (const [pU, EU] of UU) cU = (0, FU.tb)(cU, aU, pU, EU);
        const XU = null === (fU = AU(cU)) || void 0 === fU ? void 0 : fU.boxes;
        if (!XU) return pU;
        let dU = TU;
        for (const [pU, EU] of UU) {
          const UU = XU[pU];
          UU && Xa(KU[pU], UU) < Xa(KU[pU], VU[pU]) - aa ? dU = (0, FU.tb)(dU, aU, pU, EU) : rU.delete(pU)
        }
        if (dU === TU) break;
        const HU = [...UU.keys()].every((UU => rU.has(UU)));
        TU = HU ? cU : dU;
        const sU = HU ? XU : null === (WU = AU(TU)) || void 0 === WU ? void 0 : WU.boxes;
        if (!sU) return pU;
        VU = sU
      }
      return vU !== TU && cU(TU), TU
    }

    function Ha(UU, pU, aU, EU) {
      let [cU, XU, dU] = UU;
      const HU = {};
      Ea(aU) > 0 && Math.abs(Ea(pU) - Ea(aU)) > aa && (HU.scale = Math.max(FU.l, Math.min(FU.i, dU * Ea(pU) / Ea(aU))));
      const sU = (0, mU.e)(pU).x - (0, mU.e)(aU).x,
        hU = (0, mU.e)(pU).y - (0, mU.e)(aU).y;
      return (Math.abs(sU) > aa || Math.abs(hU) > aa) && (HU.dx = cU + sU / EU.width, HU.dy = XU + hU / EU.height), void 0 === HU.scale && void 0 === HU.dx ? null : HU
    }
    const sa = 40,
      ha = 5,
      Da = 6,
      va = sa / 2,
      Aa = 8;
    let na = 0;

    function Ma() {
      return na > 0
    }

    function Ka(UU) {
      na++;
      const pU = aU => {
        aU.pointerId === UU && (na = Math.max(0, na - 1), window.removeEventListener("pointerup", pU, !0), window.removeEventListener("pointercancel", pU, !0))
      };
      window.addEventListener("pointerup", pU, !0), window.addEventListener("pointercancel", pU, !0)
    }
    const Va = UU => 0 === UU.dx && 0 === UU.dy,
      ba = .001,
      Ca = UU => Math.abs(UU.dx) >= 5e-4 || Math.abs(UU.dy) >= 5e-4 ? UU : {
        dx: UU.dx,
        dy: UU.dy < 0 ? -.001 : ba
      };

    function ra(UU) {
      let {
        preview: pU,
        stageRef: aU,
        ringRef: EU,
        centreLineRef: XU,
        snapCentre: dU,
        ready: HU,
        measure: sU,
        k: hU,
        viewport: DU,
        boxes: vU,
        pieces: AU,
        selected: nU,
        insets: MU,
        layout: KU,
        canMove: VU,
        onSelect: bU,
        onMove: CU,
        newHud: rU = !1
      } = UU;
      const TU = (0, cU.useRef)(null),
        fU = (0, cU.useCallback)((() => null !== TU.current), []),
        WU = UU => {
          const pU = EU.current;
          if (pU) {
            const {
              skew: aU,
              box: EU
            } = UU.anchor;
            pU.style.left = EU.left * hU + "px", pU.style.top = EU.top * hU + "px", pU.style.width = (EU.right - EU.left) * hU + "px", pU.style.height = (EU.bottom - EU.top) * hU + "px", pU.style.translate = `${((UU.to.dx-UU.from.dx)*DU.width+aU.x)*hU}px ${((UU.to.dy-UU.from.dy)*DU.height+aU.y)*hU}px`
          }
        },
        qU = (UU, pU) => {
          if (!pU) return null;
          const aU = (0, mU.e)(UU.origin),
            EU = (0, mU.e)(pU),
            cU = (UU.to.dx - UU.from.dx) * DU.width,
            XU = (UU.to.dy - UU.from.dy) * DU.height,
            dU = pU.right - pU.left,
            HU = pU.bottom - pU.top;
          return {
            skew: {
              x: EU.x - aU.x - cU,
              y: EU.y - aU.y - XU
            },
            box: {
              left: aU.x - dU / 2,
              top: aU.y - HU / 2,
              right: aU.x + dU / 2,
              bottom: aU.y + HU / 2
            }
          }
        },
        lU = (UU, aU) => {
          var cU;
          const dU = TU.current;
          if (!dU || dU.pointerId !== UU.pointerId) return;
          TU.current = null, null === (cU = XU.current) || void 0 === cU || cU.classList.remove("Shown", "Snapped");
          const HU = EU.current;
          if (HU && null !== dU.ringStyle && HU.setAttribute("style", dU.ringStyle), aU && dU.moved) {
            const UU = Va(dU.to) ? null : sU(dU.id),
              pU = UU ? (0, mU.O)(UU, (0, mU.K)(DU.width, DU.height, MU)) : {
                x: 0,
                y: 0
              },
              aU = {
                dx: dU.to.dx + pU.x / DU.width,
                dy: dU.to.dy + pU.y / DU.height
              },
              EU = Va(dU.to) ? aU : Ca(aU);
            CU(dU.id, EU.dx, EU.dy)
          } else pU(dU.id, null), aU && dU.tapPick && bU(dU.tapPick)
        };
      return {
        busy: fU,
        handlers: {
          onPointerDown: UU => {
            var pU;
            if (!HU || TU.current || !UU.target.closest(".HudPreviewHandle")) return;
            const EU = aU.current.getBoundingClientRect(),
              cU = {
                x: (UU.clientX - EU.left) / hU,
                y: (UU.clientY - EU.top) / hU
              },
              XU = (0, mU.D)(cU, AU, sa / hU),
              dU = null !== nU ? LU.l.get(nU) : void 0,
              sU = void 0 !== dU && null !== (0, mU.D)(cU, AU.filter((UU => {
                let {
                  id: pU
                } = UU;
                return dU.has(pU)
              })), sa / hU),
              DU = null !== nU && (0, FU.V)(nU) ? vU[nU] : void 0,
              MU = void 0 !== DU && (0, mU.h)(DU, cU) && (XU === nU || null !== XU && (0, sp.w)(XU, KU.hudElements[XU], rU)),
              CU = sU || MU ? nU : null,
              fU = null !== CU,
              WU = null !== CU && void 0 !== CU ? CU : XU;
            if (!WU) return;
            if (Ka(UU.pointerId), !VU(WU)) return void bU(fU && XU ? XU : WU);
            bU(WU);
            const [qU, lU] = null !== (pU = KU.hudElements[WU]) && void 0 !== pU ? pU : [0, 0], RU = {
              dx: qU,
              dy: lU
            }, PU = {
              skew: {
                x: 0,
                y: 0
              },
              box: vU[WU]
            };
            TU.current = {
              id: WU,
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startY: UU.clientY,
              origin: vU[WU],
              from: RU,
              to: RU,
              moved: !1,
              home: Va(RU) ? {
                centre: (0, mU.e)(vU[WU]),
                anchor: PU
              } : null,
              away: Va(RU) ? null : PU,
              anchor: PU,
              ringStyle: null,
              tapPick: fU ? XU : null
            }, UU.currentTarget.setPointerCapture(UU.pointerId)
          },
          onPointerMove: UU => {
            const aU = TU.current;
            if (!aU || aU.pointerId !== UU.pointerId) return;
            const cU = UU.clientX - aU.startX,
              HU = UU.clientY - aU.startY;
            if (!aU.moved && Math.hypot(cU, HU) < ha) return;
            const vU = !aU.moved;
            var AU, nU;
            (aU.moved = !0, vU) && (aU.ringStyle = null !== (AU = null === (nU = EU.current) || void 0 === nU ? void 0 : nU.getAttribute("style")) && void 0 !== AU ? AU : null);
            const KU = (0, mU.K)(DU.width, DU.height, MU);
            if (!aU.home) {
              var VU;
              aU.to = {
                dx: 0,
                dy: 0
              }, pU(aU.id, aU.to);
              const UU = sU(aU.id),
                EU = null !== (VU = qU(aU, UU)) && void 0 !== VU ? VU : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: aU.origin
                },
                cU = (0, mU.e)(aU.origin);
              aU.home = {
                centre: UU ? (0, mU.e)(UU) : {
                  x: cU.x - aU.from.dx * DU.width,
                  y: cU.y - aU.from.dy * DU.height
                },
                anchor: EU
              }
            }
            const bU = aU.home;
            let CU = !1;
            const fU = UU => {
                CU = !1;
                let EU = (0, mU.q)(UU.box, cU / hU, HU / hU, KU);
                const XU = DU.width / 2;
                if (dU && Math.abs((0, mU.e)(aU.origin).x + EU.x - XU) <= Aa / hU) {
                  const pU = XU - (0, mU.e)(aU.origin).x,
                    cU = (0, mU.q)(UU.box, pU, EU.y, KU);
                  CU = Math.abs(cU.x - pU) < .01, CU && (EU = cU)
                }
                const sU = (0, mU.z)(aU.from, EU.x - UU.skew.x, EU.y - UU.skew.y, DU.width, DU.height);
                aU.to = Ca(sU), aU.anchor = UU, pU(aU.id, aU.to)
              },
              lU = (0, mU.q)(bU.anchor.box, cU / hU, HU / hU, KU),
              RU = XU.current,
              PU = (0, mU.e)(aU.origin),
              IU = ((0, FU.R)(aU.id, rU) ? va : Da) / hU;
            if (Math.abs(PU.x + lU.x - bU.centre.x) <= IU && Math.abs(PU.y + lU.y - bU.centre.y) <= IU) aU.to = {
              dx: 0,
              dy: 0
            }, aU.anchor = bU.anchor, CU = dU && Math.abs(bU.centre.x - DU.width / 2) < 1, pU(aU.id, aU.to);
            else if (aU.away) fU(aU.away);
            else {
              var ZU;
              fU(bU.anchor), aU.away = null !== (ZU = qU(aU, sU(aU.id))) && void 0 !== ZU ? ZU : bU.anchor, fU(aU.away)
            }
            null === RU || void 0 === RU || RU.classList.add("Shown"), null === RU || void 0 === RU || RU.classList.toggle("Snapped", CU), WU(aU)
          },
          onPointerUp: UU => {
            lU(UU, !0)
          },
          onPointerCancel: UU => {
            lU(UU, !1)
          }
        }
      }
    }
    var Ta = aU(11328),
      fa = aU(8535),
      Wa = aU(8491),
      qa = aU(8540),
      la = aU(8543);
    const Ra = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Fa(UU) {
      return UU.map((UU => {
        let {
          id: pU,
          box: aU
        } = UU;
        return `${pU}:${aU.left},${aU.top},${aU.right},${aU.bottom}`
      })).join(";")
    }

    function Pa(UU) {
      const pU = [],
        aU = pU => (0, FU.R)(pU) && !UU.documentElement.classList.contains((0, hp.K)(pU));
      for (const HU of UU.querySelectorAll(`[${LU.e}]`)) {
        if (HU.matches(".TouchInventoryKey.Hidden")) continue;
        const UU = aU(HU.getAttribute(LU.e)) ? HU.querySelector(".ScaleOnHover") : null,
          EU = (null !== UU && void 0 !== UU ? UU : HU).getBoundingClientRect();
        (EU.width > 0 || EU.height > 0) && pU.push({
          id: HU.getAttribute(LU.e),
          box: (0, mU.i)(EU)
        })
      }
      const EU = UU => (0, mU.Q)(pU.filter((pU => {
          let {
            id: aU
          } = pU;
          return UU(aU)
        })).map((UU => {
          let {
            box: pU
          } = UU;
          return pU
        }))),
        cU = {};
      for (const HU of new Set(pU.map((UU => UU.id)))) cU[HU] = EU((UU => UU === HU));
      for (const [HU, sU] of LU.l) {
        const UU = EU((UU => sU.has(UU)));
        UU && (cU[HU] = UU)
      }
      const XU = UU.querySelector(".TouchInventoryKeys"),
        dU = XU ? (0, mU.i)(XU.getBoundingClientRect()) : null;
      return {
        boxes: cU,
        pieces: pU,
        pairHome: dU
      }
    }

    function Ia(UU, pU, aU) {
      const EU = pU.right - pU.left,
        cU = pU.bottom - pU.top;
      return Op(UU, "cluster", (pU => {
        const XU = aU => {
            pU(aU);
            const EU = [...UU.querySelectorAll(`[${LU.e}]:not(.HudPreviewGhost)`)].filter((UU => LU.b.has(UU.getAttribute(LU.e)))).map((UU => (0, mU.i)(UU.getBoundingClientRect()))),
              cU = (0, mU.Q)(EU);
            return cU ? {
              w: cU.right - cU.left,
              h: cU.bottom - cU.top
            } : null
          },
          dU = UU => !UU || UU.w <= EU && UU.h <= cU,
          HU = XU(1),
          sU = XU(FU.i);
        if (!HU || dU(sU)) return FU.i;
        const hU = (UU, pU, aU) => pU > UU ? 1 + (aU - UU) * (FU.i - 1) / (pU - UU) : FU.i;
        let DU = Math.floor(Math.min(FU.i, hU(HU.w, sU.w, EU), hU(HU.h, sU.h, cU)) / aU + 1e-6) * aU;
        for (; DU > 1 && !dU(XU(DU));) DU = Math.round(100 * (DU - aU)) / 100;
        return Math.max(1, DU)
      }))
    }

    function Za(UU, pU) {
      const aU = wp(UU),
        [EU, cU, XU, dU] = pU ? (0, hp.B)(pU, window.innerWidth, window.innerHeight, aU) : aU;
      return {
        top: EU,
        right: cU,
        bottom: XU,
        left: dU
      }
    }

    function xa(UU) {
      Jp(document, UU, "ends");
      const pU = (0, la.g)(UU);
      return Jp(document, UU, pU), (0, Wa.d)(UU, {
        inGame: !1
      }), pU
    }

    function za(UU) {
      return "above" === xa(UU)
    }

    function Ba(UU, pU, aU, EU, cU) {
      op(document, UU, pU, aU, EU, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === cU ? za(UU) : ("bag" !== cU && "inventory" !== cU && "hotbar" !== cU || (0, fa.b)(UU), (0, qa.o)(UU))
    }

    function ua(UU) {
      const pU = UU.querySelector(".TouchInventoryKey.ShopKey");
      return null !== pU && "1" === getComputedStyle(pU).getPropertyValue("--touch-shop-above").trim()
    }

    function Ya(UU, pU) {
      const aU = UU.contentDocument;
      try {
        aU.open(), aU.write(Ra), aU.close()
      } catch {
        const aU = () => {
          const EU = UU.contentDocument;
          "about:srcdoc" === (null === EU || void 0 === EU ? void 0 : EU.URL) && "complete" === EU.readyState && (UU.removeEventListener("load", aU), pU(EU))
        };
        return UU.addEventListener("load", aU), UU.srcdoc = Ra, () => {
          UU.removeEventListener("load", aU)
        }
      }
      return pU(aU), () => {}
    }

    function Na(UU, pU) {
      let {
        layout: aU,
        orientation: EU,
        viewport: XU,
        replicaKey: dU,
        joystickFixed: HU,
        newHud: sU = !1,
        busy: hU
      } = pU;
      const [DU, vU] = (0, cU.useState)(null), [AU, nU] = (0, cU.useState)({
        boxes: {},
        pieces: []
      }), [MU, KU] = (0, cU.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [VU, bU] = (0, cU.useState)("ends"), [CU, rU] = (0, cU.useState)(!1), [TU, fU] = (0, cU.useState)(!1), WU = (0, cU.useCallback)((UU => {
        rU(UU), UU && fU(!0)
      }), []), qU = aU.hudLayouts[EU].hudSafe;
      (0, cU.useLayoutEffect)((() => Ya(UU.current, vU)), [UU]);
      const lU = (0, cU.useCallback)((() => {
          DU && ((0, sp.y)(DU), gp(DU), nU(Pa(DU)), KU(Za(DU, qU)))
        }), [DU, qU]),
        RU = (0, cU.useCallback)((() => {
          DU && bU(xa(DU))
        }), [DU]),
        FU = (0, cU.useRef)((() => {}));
      return FU.current = () => {
        RU(), hU() || lU()
      }, (0, cU.useLayoutEffect)((() => {
        if (DU) return tp(document, DU, (() => {
          FU.current()
        }), WU)
      }), [DU, WU]), (0, cU.useLayoutEffect)(RU, [RU, XU]), (0, cU.useLayoutEffect)((() => {
        DU && (Jp(document, DU, VU), op(document, DU, aU, EU, HU, sU), RU(), lU())
      }), [DU, aU, EU, VU, dU, HU, sU, XU, lU, RU]), (0, cU.useEffect)((() => {
        var UU;
        if (!DU) return;
        const pU = new ResizeObserver((() => {
          hU() || lU()
        }));
        for (const aU of DU.querySelectorAll(`[${LU.e}]`)) pU.observe(aU);
        return null === (UU = DU.fonts) || void 0 === UU || UU.ready.then(lU), () => {
          pU.disconnect()
        }
      }), [DU, lU, hU, dU]), {
        doc: DU,
        boxes: AU.boxes,
        pieces: AU.pieces,
        insets: MU,
        keysAbove: "above" === VU,
        ready: CU,
        settled: TU
      }
    }
    const La = 250;

    function Ga() {
      const [UU, pU] = (0, oU.e)();
      return (0, cU.useMemo)((() => ({
        width: UU,
        height: pU
      })), [UU, pU])
    }

    function Sa(UU) {
      var pU;
      const {
        layout: aU,
        orientation: XU,
        selected: dU,
        onSelect: HU,
        onMove: hU,
        canMove: DU,
        actionButtons: vU,
        joystickFixed: AU,
        presence: nU,
        keyNames: MU,
        maxHeight: VU,
        apiRef: bU,
        newHud: CU
      } = UU, {
        t: rU
      } = (0, EU.J)(), TU = Ga(), WU = (null !== (pU = (0, KU.f)("maxAuraLevel")) && void 0 !== pU ? pU : 0) > 0, qU = aU.hudLayouts[XU], lU = (0, cU.useRef)(null), RU = (0, cU.useRef)(null), PU = (0, cU.useRef)(null), IU = (0, cU.useRef)(null), ZU = (0, cU.useRef)(null), xU = (0, cU.useRef)(null), BU = (0, gU.e)(lU).width, YU = BU > 0 ? (0, mU.G)(BU, TU.width, TU.height, VU) : 0, NU = (0, cU.useRef)((() => !1)), GU = (0, cU.useCallback)((() => NU.current()), []), SU = `${vU}:${AU}:${WU}:${CU}`, {
        doc: iU,
        boxes: jU,
        pieces: eU,
        insets: QU,
        keysAbove: tU,
        ready: JU,
        settled: yU
      } = Na(PU, {
        layout: aU,
        orientation: XU,
        viewport: TU,
        replicaKey: SU,
        joystickFixed: AU,
        newHud: CU,
        busy: GU
      }), kU = (0, cU.useCallback)((function(UU) {
        iU && Ba(iU, UU, XU, AU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, CU)
      }), [iU, XU, AU, CU]), oU = (0, cU.useCallback)((UU => {
        if (!iU || !yU) return null;
        kU(UU);
        const pU = za(iU),
          aU = ca(Pa(iU), (pU => (0, FU.C)(UU, XU, pU)[2]));
        return {
          boxes: aU,
          keysAbove: pU,
          shopAlone: ua(iU)
        }
      }), [iU, yU, kU, XU]), OU = (0, cU.useRef)(null), Up = (0, cU.useRef)(null), pp = (0, cU.useRef)(aU);
      pp.current = aU;
      const ap = (0, cU.useCallback)((() => {
        null !== OU.current && (cancelAnimationFrame(OU.current), OU.current = null)
      }), []);
      (0, cU.useEffect)((() => ap), [aU, ap]);
      const Ep = (0, cU.useRef)(-1 / 0),
        {
          lockable: cp
        } = UU,
        Xp = (0, cU.useCallback)((function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (kU(UU, pU), Ep.current = performance.now(), !yU || 0 === aU.hudLayouts[XU].hudLocked.length) return;
          const EU = aU;
          ap(), OU.current = requestAnimationFrame((() => {
            var aU;
            if (OU.current = null, pp.current !== EU) return;
            const cU = (null === (aU = Up.current) || void 0 === aU ? void 0 : aU.from) === EU ? Up.current.measured : oU(EU);
            cU && (Up.current = {
              from: EU,
              measured: cU
            }), kU(cU ? da(EU, UU, XU, TU, oU, {
              canKeep: cp,
              passes: 1,
              before: cU
            }) : UU, pU)
          }))
        }), [kU, yU, aU, XU, TU, oU, cp, ap]),
        dp = ra({
          preview: (UU, pU) => {
            pU ? Xp((0, FU.tb)(aU, XU, UU, pU), UU) : (ap(), kU(aU, UU))
          },
          stageRef: RU,
          ringRef: IU,
          centreLineRef: ZU,
          snapCentre: aU.hudSnapCentre,
          ready: yU,
          measure: UU => {
            const pU = iU && JU ? Pa(iU).boxes[UU] : void 0;
            return pU && (0, mU.k)(pU, TU.width, TU.height) ? pU : null
          },
          k: YU,
          viewport: TU,
          boxes: jU,
          pieces: eU,
          selected: dU,
          insets: QU,
          layout: qU,
          canMove: DU,
          onSelect: HU,
          onMove: (UU, pU, aU) => {
            ap(), hU(UU, pU, aU)
          },
          newHud: CU
        });
      (0, cU.useLayoutEffect)((() => {
        NU.current = dp.busy
      }), [dp.busy]);
      const Dp = (0, cU.useRef)([]),
        vp = (0, cU.useRef)(qU.hudElements);
      (0, cU.useEffect)((() => {
        for (const cU of Object.keys(qU.hudElements)) {
          var UU, pU, aU, EU;
          (null !== (UU = null === (pU = qU.hudElements[cU]) || void 0 === pU ? void 0 : pU[2]) && void 0 !== UU ? UU : 1) > (null !== (aU = null === (EU = vp.current[cU]) || void 0 === EU ? void 0 : EU[2]) && void 0 !== aU ? aU : 1) && DU(cU) && !(0, sp.w)(cU, qU.hudElements[cU], CU) && Dp.current.push(...(0, LU.z)(cU, tU, DU))
        }
        vp.current = qU.hudElements
      }), [qU.hudElements, DU, tU, CU]), (0, cU.useEffect)((() => {
        if (!JU) return;
        const UU = (0, mU.K)(TU.width, TU.height, QU);
        for (const aU of (0, LU.y)(Dp.current.splice(0), jU, UU, DU)) {
          const EU = jU[aU];
          if (!EU || dp.busy() || !(0, mU.k)(EU, TU.width, TU.height)) continue;
          const cU = (0, mU.O)(EU, UU);
          if (0 !== cU.x || 0 !== cU.y) {
            var pU;
            const [UU, EU] = null !== (pU = qU.hudElements[aU]) && void 0 !== pU ? pU : [0, 0];
            hU(aU, UU + cU.x / TU.width, EU + cU.y / TU.height, !0)
          }
        }
      }), [jU, JU]), (0, cU.useImperativeHandle)(bU, (() => ({
        setScale: (UU, pU) => {
          Xp((0, FU.tb)(aU, XU, UU, {
            scale: pU
          }))
        },
        setKeyStyle: UU => {
          kU({
            ...aU,
            ...UU
          })
        },
        keepLocks: (UU, pU) => (ap(), da(UU, pU, XU, TU, oU, {
          canKeep: cp
        })),
        setSafe: UU => {
          const pU = (0, hp.B)(UU, TU.width, TU.height, wp(null !== iU && void 0 !== iU ? iU : document));
          Xp((0, FU.zb)(aU, XU, UU)), xU.current && (xU.current.style.inset = pU.map((UU => UU * YU + "px")).join(" "))
        }
      })), [kU, Xp, oU, ap, cp, iU, aU, XU, TU, YU]);
      const Ap = (0, FU.s)(qU.hudElements),
        np = dU ? jU[dU] : void 0,
        Mp = dU ? (0, LU.u)(dU, vU, rU, MU) : "",
        Kp = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Vp = dU && np ? Hp(dU, np, Mp, eU, YU, TU, Kp, CU) : null,
        bp = dU ? (0, wU.e)(dU, eU, qU, CU) : [],
        Cp = new Set((0, sp.u)(qU.hudElements, CU)),
        rp = bp.join(),
        Tp = (0, cU.useRef)(UU.onReady);
      Tp.current = UU.onReady, (0, cU.useEffect)((() => {
        var UU;
        null === (UU = Tp.current) || void 0 === UU || UU.call(Tp, yU)
      }), [yU]);
      const fp = (0, cU.useRef)(UU.onMeasured);
      (0, cU.useLayoutEffect)((() => {
        fp.current = UU.onMeasured
      }));
      const Wp = (0, cU.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        qp = [Fa(eU), TU.width, TU.height, QU.top, QU.right, QU.bottom, QU.left, JU, SU].join("|");
      (0, cU.useEffect)((() => {
        const UU = rp ? rp.split(",") : [],
          pU = () => {
            var pU;
            null === (pU = fp.current) || void 0 === pU || pU.call(fp, jU, UU, Wp.current.caps)
          };
        let aU;
        const EU = () => {
          const UU = pp.current;
          if (!iU || UU === Wp.current.layout && qp === Wp.current.input) return !1;
          const cU = Ep.current + La - performance.now();
          return UU === Wp.current.layout && (cU > 0 || GU()) ? (aU = setTimeout((() => {
            EU() && pU()
          }), Math.max(cU, La / 4)), !1) : (Wp.current = {
            layout: UU,
            input: qp,
            caps: {
              hotbar: Ua(iU, FU.n),
              cluster: Ia(iU, (0, mU.K)(TU.width, TU.height, QU), FU.n)
            }
          }, !0)
        };
        return EU(), pU(), () => {
          clearTimeout(aU)
        }
      }), [jU, rp, iU, TU, QU, qp, GU]);
      const lp = UU => ({
        left: UU.left * YU,
        top: UU.top * YU,
        width: (UU.right - UU.left) * YU,
        height: (UU.bottom - UU.top) * YU
      });
      return (0, fU.jsx)("div", {
        ref: lU,
        className: "HudPreviewBox",
        style: {
          height: TU.height * YU
        },
        children: (0, fU.jsxs)("div", {
          ref: RU,
          className: "HudPreviewStage",
          style: {
            width: TU.width * YU,
            height: TU.height * YU
          },
          children: [(0, fU.jsx)("iframe", {
            ref: PU,
            className: "HudPreviewFrame",
            title: rU("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: TU.width,
              height: TU.height,
              transform: `scale(${YU})`
            }
          }), iU && (0, zU.createPortal)((0, fU.jsx)(zp, {
            presence: nU,
            portraitPhone: (0, Bp.v)(TU.width, TU.height),
            hidden: Ap,
            actionButtons: vU,
            joystickFixed: AU,
            keysAbove: tU,
            auraBar: WU,
            moved: Cp,
            newHud: CU
          }), iU.body), (0, fU.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...dp.handlers,
            ...Ta.e,
            children: [(0, fU.jsx)("div", {
              ref: xU,
              className: "HudPreviewSafeZone",
              style: {
                top: QU.top * YU,
                right: QU.right * YU,
                bottom: QU.bottom * YU,
                left: QU.left * YU
              }
            }), eU.map(((UU, pU) => {
              let {
                id: aU,
                box: EU
              } = UU;
              return (0, fU.jsx)("div", {
                className: "HudPreviewHandle",
                style: lp((0, mU.u)(EU, sa / YU))
              }, `${aU}:${pU}`)
            })), qU.hudLocked.filter((UU => !(0, sp.q)(UU, CU))).map((UU => {
              const pU = jU[UU];
              return pU && (0, fU.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: pU.right * YU,
                  top: pU.top * YU
                },
                children: (0, fU.jsx)(uU.d, {
                  name: "lock"
                })
              }, UU)
            })), (0, fU.jsx)("div", {
              ref: ZU,
              className: "HudPreviewCentreLine",
              style: {
                left: TU.width / 2 * YU
              }
            }), dU && np && (0, fU.jsx)("div", {
              ref: IU,
              className: sU()("HudPreviewRing", {
                Fixed: !DU(dU),
                Overlap: bp.length > 0
              }),
              style: lp(np),
              children: Vp && (0, fU.jsx)("span", {
                className: sU()("HudPreviewRingLabel", Vp),
                children: Mp
              })
            })]
          })]
        })
      })
    }
    var ia = aU(6514),
      ja = aU(2016);
    const ea = "hudFullScreen";

    function Qa(UU) {
      const pU = (0, cU.useRef)(UU);
      pU.current = UU, (0, cU.useEffect)((() => {
        window.history.pushState({
          ...window.history.state,
          [ea]: !0
        }, "");
        let UU = !1;
        const aU = () => {
          UU = !0, pU.current()
        };
        return window.addEventListener("popstate", aU), () => {
          var pU;
          window.removeEventListener("popstate", aU), !UU && null !== (pU = window.history.state) && void 0 !== pU && pU[ea] && window.history.back()
        }
      }), [])
    }

    function ta(UU) {
      let {
        onClose: pU,
        onUndo: aU,
        undoSteps: XU,
        closePopup: dU,
        children: HU,
        ...hU
      } = UU;
      const {
        t: vU
      } = (0, EU.J)(), AU = (0, cU.useRef)(null);
      (0, kU.x)("popup", AU, pU), Qa(pU), (0, cU.useEffect)((() => {
        function UU(UU) {
          if ("Escape" === UU.key) {
            if (UU.stopPropagation(), UU.repeat) return;
            (null !== dU && void 0 !== dU ? dU : pU)()
          }
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [pU, dU]);
      const [nU, MU] = (0, cU.useState)(!1), {
        onReady: KU
      } = hU, VU = (0, cU.useCallback)((UU => {
        MU(UU), null === KU || void 0 === KU || KU(UU)
      }), [KU]), bU = (0, cU.useRef)(null), CU = (0, cU.useRef)(null);
      (0, ia.d)(bU, !nU), (0, ia.d)(CU, !nU);
      const rU = (0, cU.useRef)(null),
        TU = (0, gU.e)(rU).height;
      return (0, zU.createPortal)((0, fU.jsxs)("div", {
        ref: AU,
        className: sU()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === hU.orientation
        }),
        children: [(0, fU.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, fU.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, fU.jsx)("div", {
              ref: bU,
              children: (0, fU.jsx)(DU.V, {
                className: "HudEditorUndo",
                disabled: 0 === XU,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: aU,
                children: vU("hudLayout:undo")
              })
            }), (0, fU.jsx)(DU.c, {
              className: "HudEditorDone",
              onClick: pU,
              padDefaultFocus: !0,
              children: vU("hudLayout:done")
            })]
          }), (0, fU.jsx)("div", {
            ref: CU,
            className: "HudEditorScroll",
            children: HU
          })]
        }), (0, fU.jsx)("div", {
          ref: rU,
          className: "HudEditorStage",
          children: TU > 0 && (0, fU.jsx)(Sa, {
            ...hU,
            maxHeight: TU,
            onReady: VU
          })
        })]
      }), (0, ja.d)())
    }
    var Ja = aU(14009);
    const ya = [{
        colour: aU(5190).c,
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
      ka = 250;

    function oa(UU) {
      let {
        colour: pU,
        previewApi: aU,
        flushRef: XU
      } = UU;
      const {
        t: dU
      } = (0, EU.J)(), [HU, sU] = (0, cU.useState)(null), hU = (0, cU.useRef)(null), DU = (0, cU.useRef)(), vU = (0, cU.useRef)(!1), AU = (0, cU.useCallback)((() => {
        clearTimeout(DU.current), null !== hU.current && ((0, FU.fb)(hU.current), hU.current = null)
      }), []);
      (0, cU.useEffect)((() => AU), [AU]);
      const nU = (0, cU.useCallback)((() => {
        AU(), sU(null)
      }), [AU]);
      return (0, cU.useImperativeHandle)(XU, (() => nU), [nU]), (0, fU.jsx)(Ja.e, {
        label: dU("hudLayout:keyColour"),
        value: null !== HU && void 0 !== HU ? HU : pU,
        swatches: ya.map((UU => ({
          colour: UU.colour,
          label: dU(`hudLayout:keyColour_${UU.name}`)
        }))),
        customLabel: dU("hudLayout:keyColourCustom"),
        onChange: UU => {
          var pU;
          hU.current = UU, sU(UU), null === (pU = aU.current) || void 0 === pU || pU.setKeyStyle({
            hudKeyColour: UU
          }), clearTimeout(DU.current), DU.current = setTimeout(nU, ka), vU.current || (vU.current = !0, (0, lU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const ga = ".HudEditorScroll",
      ma = 150,
      wa = 1500;

    function Oa(UU) {
      const pU = UU.closest(ga);
      if (!pU) return;
      const {
        top: aU,
        bottom: EU
      } = pU.getBoundingClientRect(), cU = aU + 8, XU = EU - 8, dU = UU.getBoundingClientRect();
      dU.top < cU ? pU.scrollBy({
        top: dU.top - cU,
        behavior: "smooth"
      }) : dU.bottom > XU && pU.scrollBy({
        top: Math.min(dU.bottom - XU, dU.top - cU),
        behavior: "smooth"
      })
    }
    const UE = UU => `${Math.round(100*UU)}%`;

    function pE(UU) {
      let {
        info: pU,
        tuple: aU,
        props: cU
      } = UU;
      const {
        t: XU
      } = (0, EU.J)();
      return (0, fU.jsx)(MU.f, {
        name: XU("hudLayout:size"),
        min: FU.l,
        max: FU.i,
        step: FU.n,
        initValue: aU[2],
        disabled: cU.locked.has(pU.id),
        selectableMax: cU.scaleCaps[pU.id],
        cappedNote: XU("hudLayout:sizeCapped"),
        format: UE,
        onChange: UU => {
          cU.onScalePreview(pU.id, UU)
        },
        onChangeComplete: UU => {
          cU.onScale(pU.id, UU)
        }
      })
    }

    function aE(UU) {
      const {
        t: pU
      } = (0, EU.J)(), {
        present: aU,
        elements: XU,
        selected: dU,
        onSelect: HU,
        onHidden: hU,
        onReset: DU,
        note: vU,
        actionButtons: AU,
        keyNames: nU,
        locked: MU,
        lockable: KU,
        onLocked: VU
      } = UU, {
        rowIconsOpen: bU,
        onRowIconsOpen: CU,
        newHud: rU = !1
      } = UU, TU = (0, cU.useRef)(null), WU = null !== dU && (bU || !(0, FU.R)(dU, rU));
      return (0, cU.useEffect)((() => {
        var UU;
        const pU = dU ? null === (UU = TU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-hud-row="${dU}"]`) : null;
        if (!pU) return;
        const aU = pU.closest(ga),
          EU = performance.now();
        let cU = null;
        const XU = () => {
            clearInterval(sU), null === aU || void 0 === aU || aU.removeEventListener("scroll", HU)
          },
          HU = () => {
            Ma() || XU()
          },
          sU = setInterval((() => {
            const UU = performance.now();
            UU - EU > wa ? XU() : Ma() ? cU = null : null === cU ? cU = UU : UU - cU >= ma && (XU(), Oa(pU))
          }), 50);
        return null === aU || void 0 === aU || aU.addEventListener("scroll", HU, {
          passive: !0
        }), XU
      }), [dU, WU]), (0, fU.jsx)("div", {
        ref: TU,
        className: "SettingBoxGroup HudElementList",
        children: (0, LU.q)(rU).filter((UU => aU.has(UU.id) && (bU || !(0, FU.R)(UU.id, rU)))).map((aU => {
          const EU = (0, FU.E)(XU, aU.id),
            cU = (0, FU.v)(XU, aU.id),
            TU = aU.id === dU,
            WU = vU(aU.id, TU);
          return (0, fU.jsxs)("div", {
            "data-hud-row": aU.id,
            className: sU()("SettingBox HudElementRow", {
              Open: TU,
              Hidden: cU,
              Child: void 0 !== aU.parent,
              Grandchild: (0, LU.n)(aU.id, rU).length > 1
            }),
            children: [(0, fU.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, fU.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": TU,
                onClick: () => {
                  HU(aU.id)
                },
                children: (0, fU.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, LU.u)(aU.id, AU, pU, nU), 1 !== EU[2] && !TU && (0, fU.jsxs)(fU.Fragment, {
                    children: [" ", (0, fU.jsx)("span", {
                      className: "HudElementRowSize",
                      children: UE(EU[2])
                    })]
                  }), " ", (0, fU.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, fU.jsx)(jU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: aU.id,
                actionButtons: AU,
                keyNames: nU,
                locked: MU.has(aU.id),
                lockable: KU(aU.id),
                onLocked: VU
              }), (0, FU.V)(aU.id) && (0, fU.jsx)(eU, {
                className: "HudElementRowIcon",
                open: bU,
                name: (0, LU.u)(aU.id, AU, pU, nU),
                onToggle: CU
              }), !(0, FU.V)(aU.id) && (0, fU.jsx)(SU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: aU.id,
                elements: XU,
                actionButtons: AU,
                keyNames: nU,
                onHidden: hU
              }), (0, fU.jsx)(iU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: MU.has(aU.id),
                sizeOnly: (0, sp.q)(aU.id, rU),
                id: aU.id,
                elements: XU,
                actionButtons: AU,
                keyNames: nU,
                onReset: DU
              })]
            }), TU && (0, fU.jsx)(pE, {
              info: aU,
              tuple: EU,
              props: UU
            }), WU && (0, fU.jsx)("div", {
              className: "HudElementNote",
              children: WU
            })]
          }, aU.id)
        }))
      })
    }

    function EE(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [EU, XU] = (0, cU.useState)((() => (0, FU.Z)(aU).some((pU => void 0 !== UU.hudElements[pU] || UU.hudLocked.includes(pU))))), dU = (0, cU.useCallback)((UU => {
        pU(UU), (0, FU.R)(UU, aU) && XU(!0)
      }), [pU, aU]);
      return {
        rowIconsOpen: EU,
        onRowIconsOpen: XU,
        select: dU
      }
    }

    function cE() {
      const [UU, pU] = (0, cU.useState)({}), aU = (0, cU.useCallback)((UU => {
        pU((pU => [...new Set([...Object.keys(pU), ...Object.keys(UU)])].every((aU => pU[aU] === UU[aU])) ? pU : UU))
      }), []);
      return [UU, aU]
    }
    var XE = aU(7696);
    const dE = 2,
      HE = UU => {
        const pU = hp.t * ("sides" === UU ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(pU / dE) * dE)
      };

    function sE(UU, pU, aU) {
      const [EU, cU, XU, dU] = UU;
      return "sides" === pU ? [EU, aU, XU, aU] : [aU, cU, aU, dU]
    }
    const hE = [null, null, null, null],
      DE = UU => `${UU}px`;

    function vE(UU) {
      let {
        safe: pU,
        onPreview: aU,
        onCommit: XU
      } = UU;
      const {
        t: dU
      } = (0, EU.J)(), HU = (0, hp.B)(null !== pU && void 0 !== pU ? pU : hE, window.innerWidth, window.innerHeight, wp(document).map(Math.round)), sU = (0, cU.useRef)(null !== pU && void 0 !== pU ? pU : hE);
      sU.current = null !== pU && void 0 !== pU ? pU : hE;
      const hU = UU => {
        const pU = Math.min(HE(UU), "sides" === UU ? Math.max(HU[1], HU[3]) : Math.max(HU[0], HU[2]));
        return (0, fU.jsx)(MU.f, {
          name: dU("sides" === UU ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: HE(UU),
          step: dE,
          initValue: pU,
          format: DE,
          onChange: pU => {
            aU(sE(sU.current, UU, pU))
          },
          onChangeComplete: EU => {
            if (EU === pU) return void aU(sU.current);
            const cU = sE(sU.current, UU, EU);
            sU.current = cU, XU(cU), (0, lU.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: UU
            })
          }
        })
      };
      return (0, fU.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, fU.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, fU.jsx)("div", {
            children: dU("hudLayout:safeZone")
          }), (0, fU.jsx)(DU.V, {
            active: null === pU,
            pressed: null === pU,
            onClick: () => {
              XU(null)
            },
            children: dU("hudLayout:safeZoneAuto")
          })]
        }), hU("sides"), hU("ends")]
      })
    }
    const AE = 50;

    function nE(UU, pU) {
      const aU = (0, cU.useRef)([]),
        EU = (0, cU.useRef)(UU),
        [XU, dU] = (0, cU.useState)(0),
        HU = (0, cU.useCallback)((UU => {
          UU !== EU.current && (aU.current.push(EU.current), aU.current.length > AE && aU.current.shift(), EU.current = UU, dU(aU.current.length))
        }), []);
      (0, cU.useEffect)((() => {
        HU((0, FU.q)())
      }), [UU, HU]), (0, cU.useEffect)((() => {
        aU.current = [], dU(0)
      }), [pU]);
      const sU = (0, cU.useCallback)((UU => {
        HU((0, FU.q)()), UU() && (EU.current = (0, FU.q)())
      }), [HU]);
      return {
        steps: XU,
        onUndo: (0, cU.useCallback)((() => {
          HU((0, FU.q)());
          const UU = aU.current.pop();
          dU(aU.current.length), UU && sU((() => (0, FU.lb)(UU)))
        }), [HU, sU]),
        amend: sU
      }
    }
    const ME = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function KE(UU) {
      let {
        onClose: pU
      } = UU;
      const {
        t: aU
      } = (0, EU.J)(), XU = (0, FU.sb)(), {
        clientEscMenuOptions: dU
      } = (0, vU.o)(["clientEscMenuOptions"]), HU = (0, PU.g)(), sU = dU.experimentalNewHud, hU = XU.hudLayouts[HU], [AU, nU] = (0, cU.useState)(null), {
        rowIconsOpen: KU,
        onRowIconsOpen: VU,
        select: bU
      } = EE(hU, nU, sU), [CU, rU] = (0, cU.useState)([]), [TU, WU] = (0, cU.useState)(null), [qU, RU] = cE(), IU = (0, cU.useCallback)(((UU, pU, aU) => {
        rU(pU), RU(aU);
        const EU = Object.keys(UU);
        WU((UU => (null === UU || void 0 === UU ? void 0 : UU.size) === EU.length && EU.every((pU => UU.has(pU))) ? UU : new Set(EU)))
      }), [RU]), {
        gameState: ZU
      } = (0, vU.o)(["gameState"]), [xU] = (0, cU.useState)((() => "inGame" === ZU ? (0, np.v)(document) : np.c)), zU = (0, cU.useRef)(null), BU = (0, XE.o)(dU.joystickMode), YU = dU.touchActionButtons, NU = (0, cU.useMemo)((() => (0, np.t)(xU, YU)), [xU, YU]), GU = (0, cU.useMemo)((() => new Set((0, np.q)(xU, YU).map((UU => np.e[UU])))), [xU, YU]);
      (0, cU.useEffect)((() => {
        (0, lU.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const SU = nE(XU, HU),
        iU = (0, cU.useRef)(null),
        [jU, eU] = (0, cU.useState)(!1),
        QU = (0, cU.useCallback)((() => {
          eU(!1)
        }), []),
        tU = (0, cU.useMemo)((() => new Set(hU.hudLocked.filter((UU => !(0, sp.q)(UU, sU))))), [hU.hudLocked, sU]),
        kU = UU => {
          var pU, aU;
          const EU = (0, FU.q)(),
            cU = UU(EU);
          return (0, FU.lb)(null !== (pU = null === (aU = zU.current) || void 0 === aU ? void 0 : aU.keepLocks(EU, cU)) && void 0 !== pU ? pU : cU)
        },
        oU = (UU, pU) => kU((aU => (0, FU.tb)(aU, HU, UU, pU))),
        gU = UU => ("joystick" !== UU || BU) && !(0, sp.w)(UU, hU.hudElements[UU], sU),
        mU = UU => ("joystick" !== UU || BU) && !tU.has(UU) && !(0, sp.q)(UU, sU),
        wU = new Set((0, LU.q)(sU).map((UU => UU.id)).filter((UU => {
          const pU = FU.z[UU].hiddenByDefault && !(0, np.m)(xU, UU);
          return null === TU || TU.has(UU) || (0, FU.v)(hU.hudElements, UU) && !pU
        }))),
        OU = {
          present: wU,
          actionButtons: YU,
          keyNames: NU,
          scaleCaps: qU,
          elements: hU.hudElements,
          selected: AU,
          onSelect: bU,
          rowIconsOpen: KU,
          onRowIconsOpen: VU,
          newHud: sU,
          onScalePreview: (UU, pU) => {
            var aU;
            null === (aU = zU.current) || void 0 === aU || aU.setScale(UU, pU)
          },
          onScale: (UU, pU) => {
            oU(UU, {
              scale: pU
            }), (0, lU.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${UU}`
            })
          },
          onHidden: (UU, pU) => {
            oU(UU, {
              hidden: pU
            }), (0, lU.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${pU?"hide":"show"}:${UU}`
            })
          },
          onReset: UU => {
            oU(UU, (0, sp.q)(UU, sU) ? {
              scale: 1
            } : FU.d)
          },
          locked: tU,
          lockable: gU,
          onLocked: (UU, pU) => {
            kU((aU => (0, FU.wb)(aU, HU, UU, pU)))
          },
          note: (UU, pU) => {
            const EU = pU && CU.length > 0 ? (0, fU.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, fU.jsx)(uU.d, {
                name: "triangle-exclamation"
              }), aU("hudLayout:overlapsNote", {
                names: (0, LU.t)(CU, YU, aU, NU)
              })]
            }) : null;
            if (pU && JU(UU, BU)) return (0, fU.jsxs)(fU.Fragment, {
              children: [EU, (0, fU.jsx)("span", {
                children: aU("hudLayout:floatingJoystickNote")
              }), (0, fU.jsx)(yU, {})]
            });
            if (EU) return EU;
            const cU = pU && tU.has(UU) ? aU("hudLayout:lockedNote") : null,
              XU = pU && GU.has(UU) ? aU("hudLayout:contextSlotNote") : null;
            if (cU || XU) return (0, fU.jsxs)(fU.Fragment, {
              children: [cU && (0, fU.jsx)("span", {
                children: cU
              }), XU && (0, fU.jsx)("span", {
                children: XU
              })]
            });
            if (pU && (0, sp.w)(UU, hU.hudElements[UU], sU) && mU(UU)) return aU("hudLayout:rowIconNote");
            const dU = (0, sp.q)(UU, sU) ? "hudLayout:menuKeyNote" : ME[UU];
            return pU && dU ? aU(dU) : (0, LU.w)(UU) && (0, FU.v)(hU.hudElements, UU) ? aU("hudLayout:inventoryHiddenNote", {
              name: (0, LU.u)(UU, YU, aU, NU)
            }) : null
          }
        };
      return (0, fU.jsxs)(ta, {
        layout: XU,
        orientation: HU,
        selected: AU,
        onSelect: bU,
        onMove: function(UU, pU, aU) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? SU.amend((() => oU(UU, {
            dx: pU,
            dy: aU
          }))) : (oU(UU, {
            dx: pU,
            dy: aU
          }), (0, lU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${UU}`
          }))
        },
        canMove: mU,
        actionButtons: YU,
        joystickFixed: BU,
        presence: xU,
        keyNames: NU,
        apiRef: zU,
        onMeasured: IU,
        lockable: gU,
        newHud: sU,
        onClose: pU,
        onUndo: () => {
          var UU;
          null === (UU = iU.current) || void 0 === UU || UU.call(iU), SU.onUndo()
        },
        undoSteps: SU.steps,
        closePopup: jU ? QU : null,
        children: [(0, fU.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, fU.jsx)("div", {
            className: "HudLayoutHint",
            children: aU("hudLayout:editorHint")
          }), (0, fU.jsx)("div", {
            className: "HudLayoutOrientation",
            children: aU("landscape" === HU ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, fU.jsx)(aE, {
            ...OU
          }), (0, fU.jsx)("div", {
            className: "HudLayoutHeading",
            children: aU("hudLayout:lookHeading")
          }), (0, fU.jsx)(oa, {
            colour: XU.hudKeyColour,
            flushRef: iU,
            previewApi: zU
          }), (0, fU.jsx)(MU.f, {
            name: aU("hudLayout:opacity"),
            min: FU.e,
            max: 1,
            step: .05,
            initValue: XU.hudKeyOpacity,
            format: UU => `${Math.round(100*UU)}%`,
            circleInfoText: aU("hudLayout:opacityInfo"),
            onChange: UU => {
              var pU;
              null === (pU = zU.current) || void 0 === pU || pU.setKeyStyle({
                hudKeyOpacity: UU
              })
            },
            onChangeComplete: UU => {
              (0, FU.gb)(UU), (0, lU.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, fU.jsx)(MU.c, {
            label: aU("hudLayout:shape"),
            options: FU.I.map((UU => ({
              value: UU,
              label: aU(`hudLayout:shape_${UU}`)
            }))),
            value: XU.hudShape,
            onChange: UU => {
              kU((pU => ({
                ...pU,
                hudShape: UU
              }))), (0, lU.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: UU
              })
            }
          }), (0, fU.jsx)("div", {
            className: "HudLayoutHeading",
            children: aU("hudLayout:layoutHeading")
          }), (0, fU.jsx)(vE, {
            safe: hU.hudSafe,
            onCommit: UU => {
              kU((pU => (0, FU.zb)(pU, HU, UU)))
            },
            onPreview: UU => {
              var pU;
              null === (pU = zU.current) || void 0 === pU || pU.setSafe(UU)
            }
          }), (0, fU.jsx)(MU.b, {
            label: aU("hudLayout:snapCentre"),
            checked: XU.hudSnapCentre,
            onClick: UU => {
              (0, FU.kb)(UU)
            },
            circleInfoText: aU("hudLayout:snapCentreInfo")
          }), (0, fU.jsx)(DU.K, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              eU(!0)
            },
            children: aU("hudLayout:resetAll")
          })]
        }), jU && (0, fU.jsx)(VE, {
          close: QU
        })]
      })
    }

    function VE(UU) {
      let {
        close: pU
      } = UU;
      return (0, zU.createPortal)((0, fU.jsx)(YU.b, {
        close: pU,
        disableExitButton: !0,
        body: (0, fU.jsx)(YU.i, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              pU(), (0, FU.Y)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: pU
          }
        })
      }), (0, ja.d)())
    }

    function bE() {
      const {
        t: UU
      } = (0, EU.J)(), [pU, aU] = (0, cU.useState)(!1), XU = (0, cU.useCallback)((() => {
        aU(!1)
      }), []);
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(BU.d, {
          icon: "arrows-up-down-left-right",
          title: UU("hudLayout:title"),
          sub: UU("hudLayout:entrySub"),
          onClick: () => {
            aU(!0)
          }
        }), pU && (0, fU.jsx)(KE, {
          onClose: XU
        })]
      })
    }

    function CE() {
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(bE, {}), (0, fU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fU.jsx)(IU, {}), (0, fU.jsx)(qU, {}), (0, fU.jsx)(rU.e, {}), (0, fU.jsx)(xU, {})]
        })]
      })
    }
    var rE = aU(13875),
      TE = aU(13872),
      fE = aU(2370);

    function WE() {
      const {
        t: UU
      } = (0, EU.J)(), pU = (0, rE.n)(), aU = TE.f.filter((UU => void 0 !== pU[UU])).length;
      return (0, fU.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, fU.jsxs)(FE, {
          title: UU("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [TE.f.map(((UU, aU) => (0, fU.jsx)(qE, {
            phraseKey: UU,
            number: aU + 1,
            custom: pU[UU]
          }, UU))), aU > 1 && (0, fU.jsx)(DU.K, {
            className: "QuickChatPhrasesResetAll",
            onClick: rE.f,
            children: UU("quickChat:resetAll")
          })]
        })
      })
    }

    function qE(UU) {
      let {
        phraseKey: pU,
        number: aU,
        custom: XU
      } = UU;
      const {
        t: dU
      } = (0, EU.J)(), HU = dU(pU), sU = null !== XU && void 0 !== XU ? XU : HU, vU = (0, cU.useRef)(null);
      return (0, cU.useEffect)((() => {
        const UU = vU.current;
        return () => {
          var aU;
          UU && (null !== (aU = (0, rE.c)()[pU]) && void 0 !== aU ? aU : HU) === sU && (0, rE.j)(pU, UU.value, HU)
        }
      }), [pU, HU, sU]), (0, fU.jsxs)(hU.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, fU.jsx)(fE.e, {
          domRef: vU,
          className: "QuickChatPhraseInput",
          defaultValue: sU,
          maxLength: vp.Vc,
          ariaLabel: dU("quickChat:phraseNumber", {
            number: aU
          }),
          onEnter: () => {
            var UU;
            null === (UU = vU.current) || void 0 === UU || UU.blur()
          },
          onBlur: () => {
            var UU;
            const aU = vU.current;
            aU && ((0, rE.j)(pU, aU.value, HU), aU.value = null !== (UU = (0, rE.c)()[pU]) && void 0 !== UU ? UU : HU)
          }
        }, sU), (0, fU.jsx)(DU.V, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === XU,
          ariaLabel: dU("quickChat:resetPhrase", {
            number: aU
          }),
          onClick: () => {
            (0, rE.g)(pU)
          },
          children: (0, fU.jsx)(uU.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var lE = aU(7611);

    function RE() {
      const {
        t: UU
      } = (0, EU.J)(), {
        isTouchScreen: pU,
        clientEscMenuOptions: aU,
        gameState: dU
      } = (0, vU.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), HU = (0, KU.h)("ezBridging"), sU = (0, KU.h)("ezTowering"), hU = "inGame" !== dU || !0 === HU, VU = "inGame" !== dU || !0 === sU, [, bU] = (0, cU.useReducer)((UU => UU + 1), 0), rU = (0, CU.d)(), [TU, WU] = (0, cU.useState)(lE.d);
      return (0, fU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rU && (0, fU.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, fU.jsx)("div", {
            children: UU("controller:settingsControlsNote")
          }), (0, fU.jsx)(DU.V, {
            onClick: () => {
              vU.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: UU("controller:settingsOpenController")
          })]
        }), (0, AU.isTouchscreen)() && !(0, AU.isMobile)() && (0, fU.jsx)(MU.b, {
          label: UU("settingsMenu:useTouchControls"),
          checked: TU,
          onClick: UU => {
            (0, lE.c)(UU), WU(UU)
          }
        }), pU && (0, fU.jsx)(CE, {}), "mouseOnly" !== (0, nU.c)() && (0, fU.jsx)(MU.f, {
          name: UU("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: aU.touchscreenSensitivity,
          onChange: UU => {
            vU.e.setClientEscMenuOptions({
              touchscreenSensitivity: UU
            })
          }
        }), !(0, AU.isMobile)() && (0, fU.jsx)(MU.f, {
          name: UU("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: aU.mouseSensitivity,
          onChange: UU => {
            vU.e.setClientEscMenuOptions({
              mouseSensitivity: UU
            })
          }
        }), (0, fU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hU && (0, fU.jsx)(MU.b, {
            label: UU("settingsMenu:ezBridging"),
            checked: aU.ezBridging,
            onClick: UU => {
              vU.e.setClientEscMenuOptions({
                ezBridging: UU
              })
            },
            circleInfoText: UU("settingsMenu:ezBridgingInfo")
          }), VU && (0, fU.jsx)(MU.b, {
            label: UU("settingsMenu:ezTowering"),
            checked: aU.ezTowering,
            onClick: UU => {
              vU.e.setClientEscMenuOptions({
                ezTowering: UU
              })
            },
            circleInfoText: UU("settingsMenu:ezToweringInfo")
          }), (0, fU.jsx)(MU.b, {
            label: UU("settingsMenu:disableBunnyHopping"),
            checked: aU.disableBunnyHopping,
            onClick: UU => {
              vU.e.setClientEscMenuOptions({
                disableBunnyHopping: UU
              })
            }
          }), (0, fU.jsx)(MU.b, {
            label: UU("settingsMenu:crouchToggle"),
            checked: aU.crouchIsToggle,
            onClick: UU => {
              vU.e.setClientEscMenuOptions({
                crouchIsToggle: UU
              })
            },
            circleInfoText: UU("settingsMenu:crouchToggleInfo")
          }), (0, fU.jsx)(MU.b, {
            label: UU("settingsMenu:hideUiToggle"),
            checked: aU.hideUiIsToggle,
            onClick: UU => {
              vU.e.setClientEscMenuOptions({
                hideUiIsToggle: UU
              })
            },
            circleInfoText: UU("settingsMenu:hideUiToggleInfo")
          })]
        }), (pU || rU) && (0, fU.jsx)(WE, {}), !(0, AU.isMobile)() && (0, fU.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, fU.jsx)("div", {
            className: "SliderText",
            children: UU("settingsMenu:keyBindings")
          }), XU.h.map((pU => (0, fU.jsx)(FE, {
            title: UU(pU.name.translationKey, pU.name.params),
            defaultOpen: XU.k.has(pU.id),
            children: pU.actions.map((UU => !aU.enableReplayMode && XU.C.has(UU) ? null : (0, fU.jsx)(PE, {
              noaAction: UU,
              forceUpdate: bU,
              clashesWith: pU.clashesWith,
              showPadGlyph: rU,
              replayModeOn: aU.enableReplayMode
            }, UU)))
          }, pU.name.translationKey))), (0, fU.jsx)(DU.K, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, XU.L)(), bU()
            },
            children: UU("controls:resetBindings")
          })]
        })]
      })
    }

    function FE(UU) {
      let {
        title: pU,
        defaultOpen: aU,
        children: EU
      } = UU;
      const [XU, dU] = (0, cU.useState)(aU);
      return (0, fU.jsxs)("div", {
        className: sU()("ControlsSection", {
          Collapsed: !XU
        }),
        children: [(0, fU.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            dU(!XU)
          },
          children: [(0, fU.jsx)("div", {
            className: "ControlsSectionTitle",
            children: pU
          }), (0, fU.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), XU && (0, fU.jsx)("div", {
          className: "ControlsSectionRows",
          children: EU
        })]
      })
    }

    function PE(UU) {
      let {
        noaAction: pU,
        forceUpdate: aU,
        clashesWith: HU,
        showPadGlyph: vU,
        replayModeOn: AU
      } = UU;
      const {
        t: nU
      } = (0, EU.J)(), MU = (0, bU.c)(pU), [KU, CU] = (0, cU.useState)(!1), [rU, TU] = (0, cU.useState)("controls:clickToEnterNewBinding"), [WU, qU] = (0, cU.useState)(null), [lU, RU] = (0, cU.useState)(null), FU = (0, cU.useRef)(null);
      (0, cU.useEffect)((() => {
        KU && FU.current && FU.current.focus()
      }), [KU]);
      const PU = XU.D[pU].filter((UU => dU.f[UU]));
      let IU = null;
      const ZU = [],
        xU = HU.flatMap((UU => {
          var pU, aU;
          return null !== (pU = null === (aU = XU.h.find((pU => pU.id === UU))) || void 0 === aU ? void 0 : aU.actions) && void 0 !== pU ? pU : []
        }));
      for (const EU of xU) {
        const UU = !AU && XU.C.has(EU) && "replayViewerOpen" !== EU;
        if (EU === pU || UU) continue;
        const aU = XU.D[EU];
        for (const pU of aU) PU.includes(pU) && ZU.push(nU(XU.F[EU].translationKey, XU.F[EU].params))
      }
      ZU.length > 0 && (IU = nU("controls:sharedBindingsWarning") + " ", IU += ZU.join(", "));
      const zU = () => {
          CU(!1), qU(null), TU("controls:clickToEnterNewBinding"), RU(null)
        },
        BU = () => "BindingInput_" + pU;
      return (0, fU.jsxs)(hU.e, {
        level: 3,
        surface: "panel",
        className: sU()("ControlRow", {
          WarningBorder: null !== IU
        }),
        children: [(0, fU.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, fU.jsxs)("div", {
            className: "ControlName",
            children: [nU(XU.F[pU].translationKey, XU.F[pU].params), vU && MU && (0, fU.jsx)(VU.e, {
              glyph: MU,
              className: "ControlPadGlyph"
            })]
          }), (0, fU.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, fU.jsxs)("div", {
              className: "ControlBindingsList",
              children: [PU.map((UU => (0, fU.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, fU.jsx)("div", {
                  children: (0, XU.q)(UU)
                }), (0, fU.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const EU = (0, XU.H)(pU, UU);
                    EU.isError() ? RU(EU.asError().message) : RU(null), aU()
                  },
                  children: "\xd7"
                })]
              }, UU))), !KU && (0, fU.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  CU(!0), RU(null)
                },
                children: (0, fU.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), KU && (0, fU.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, fU.jsxs)("div", {
                className: "InputContainer",
                children: [(0, fU.jsx)("div", {
                  className: "InputOverlay",
                  children: WU ? (0, XU.q)(WU) : (0, fU.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: nU(rU)
                  })
                }), (0, fU.jsx)("input", {
                  ref: FU,
                  id: BU(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: UU => {
                    if ("Escape" === UU.code) return zU(), UU.preventDefault(), void UU.stopPropagation();
                    const pU = UU.code;
                    dU.c.includes(pU) ? (RU(null), qU(pU)) : (RU("controls:keyIsReserved"), qU(null)), UU.preventDefault(), UU.stopPropagation()
                  },
                  onMouseDown: UU => {
                    const pU = "Mouse" + (UU.button + 1);
                    document.activeElement && document.activeElement.id === BU() ? dU.c.includes(pU) ? (RU(null), qU(pU)) : (RU("controls:keyIsReserved"), qU(null)) : TU("controls:enterNewBinding"), UU.stopPropagation()
                  },
                  onBlur: () => {
                    TU("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, fU.jsx)(DU.c, {
                onPointerDown: UU => {
                  UU.preventDefault()
                },
                onClick: () => {
                  (0, XU.e)(pU, WU), aU(), zU()
                },
                className: "ControlBindingAddButton",
                disabled: null === WU,
                children: nU("general:add")
              }), (0, fU.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  zU()
                },
                children: "\xd7"
              })]
            }), lU && (0, fU.jsx)("div", {
              className: "ControlBindingError",
              children: nU(lU)
            })]
          })]
        }), IU && (0, fU.jsx)("div", {
          className: "ControlRowWarning",
          children: IU
        })]
      })
    }
  },
  14005: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU
    });
    var EU = aU(76),
      cU = aU(1932),
      XU = aU(1455);
    const dU = (0, EU.forwardRef)((function(UU, pU) {
      let {
        icon: aU,
        title: EU,
        sub: dU,
        expanded: HU,
        onClick: sU
      } = UU;
      return (0, XU.jsxs)("button", {
        ref: pU,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": HU,
        onClick: sU,
        children: [(0, XU.jsx)(cU.d, {
          name: aU,
          className: "FeaturedSettingsEntryIcon"
        }), (0, XU.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, XU.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: EU
          }), (0, XU.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: dU
          })]
        }), (0, XU.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  14009: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1455);

    function dU(UU) {
      let {
        label: pU,
        value: aU,
        swatches: EU,
        customLabel: dU,
        onChange: HU
      } = UU;
      const sU = !EU.some((UU => UU.colour === aU));
      return (0, XU.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, XU.jsx)("div", {
          className: "SliderText",
          children: pU
        }), (0, XU.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": pU,
          children: [EU.map((UU => (0, XU.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": UU.colour === aU,
            "aria-label": UU.label,
            "data-pad-focusable": !0,
            className: cU()("SettingsSwatch", {
              Selected: UU.colour === aU
            }),
            style: {
              background: UU.colour
            },
            onClick: () => {
              HU(UU.colour)
            }
          }, UU.colour))), (0, XU.jsx)("label", {
            className: cU()("SettingsSwatch SettingsSwatchCustom", {
              Selected: sU
            }),
            style: sU ? {
              background: aU
            } : void 0,
            title: dU,
            "data-pad-focusable": !0,
            children: (0, XU.jsx)("input", {
              type: "color",
              "aria-label": dU,
              value: aU,
              onChange: UU => {
                HU(UU.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11293: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => bU,
      c: () => qU,
      f: () => CU,
      h: () => WU
    });
    var EU = aU(76),
      cU = aU(11302),
      XU = aU(7609),
      dU = aU(1906),
      HU = aU(5980),
      sU = aU(1423),
      hU = aU.n(sU),
      DU = aU(28),
      vU = aU(2231),
      AU = aU(1897),
      nU = aU(2485),
      MU = aU(11288),
      KU = aU(11328),
      VU = aU(1455);

    function bU(UU) {
      let {
        label: pU,
        onClick: aU,
        checked: EU,
        circleInfoText: cU,
        className: HU,
        disabled: sU,
        note: DU
      } = UU;
      return (0, VU.jsxs)("div", {
        "aria-disabled": sU || void 0,
        "data-pad-focusable": !0,
        className: hU()("SettingBox CheckboxContainer", {
          [HU]: HU,
          SettingBoxDisabled: sU
        }),
        onClick: () => {
          sU || aU(!EU)
        },
        children: [(0, VU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, VU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, VU.jsx)(XU.b, {
              className: "SettingsCheckbox",
              checked: EU,
              disabled: sU,
              onChange: () => {}
            })
          }), (0, VU.jsxs)("div", {
            className: "CheckboxText",
            children: [pU, cU && (0, VU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, VU.jsx)(dU.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: cU
              })
            })]
          })]
        }), DU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: DU
        })]
      })
    }

    function CU(UU) {
      let {
        name: pU,
        onChange: aU,
        min: cU,
        max: XU,
        step: HU,
        initValue: sU,
        circleInfoText: DU,
        format: vU,
        formatLabel: AU = vU,
        className: nU,
        padStep: MU,
        disabled: KU = !1,
        selectableMax: bU,
        cappedNote: CU,
        cappedNoteOnPush: rU = !1,
        note: TU,
        onChangeComplete: WU,
        labelAction: qU
      } = UU;
      const [lU, RU] = (0, EU.useState)(sU), FU = (0, EU.useRef)(sU), [PU, IU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        sU !== FU.current && IU(!1), FU.current = sU, RU(sU)
      }), [sU]), (0, EU.useEffect)((() => {
        IU(!1)
      }), [bU]);
      const ZU = void 0 !== bU && bU < XU,
        xU = ZU ? {
          "--slider-selectable": (bU - cU) / (XU - cU)
        } : void 0,
        zU = ZU && CU && (!rU || PU) ? CU : TU,
        BU = (0, VU.jsxs)("div", {
          className: "SliderText",
          children: [`${pU}: ${AU?AU(lU):lU}`, DU && (0, VU.jsx)(dU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: DU
          })]
        });
      return (0, VU.jsxs)("div", {
        className: hU()("SettingBox SettingsSliderDiv", {
          [nU]: nU,
          SettingBoxDisabled: KU,
          SliderCapped: ZU
        }),
        style: xU,
        children: [void 0 === qU && BU, void 0 !== qU && (0, VU.jsxs)("div", {
          className: "SliderHeader",
          children: [BU, qU]
        }), (0, VU.jsx)("div", {
          className: "SliderDiv",
          children: (0, VU.jsx)(fU, {
            value: lU,
            min: cU,
            max: XU,
            step: HU,
            onChange: UU => {
              if (ZU && UU > bU && IU(!0), ZU && UU >= bU && lU === bU) return;
              const pU = ZU ? Math.min(UU, bU) : UU;
              ZU && pU < bU && IU(!1), FU.current = pU, RU(pU), aU(pU)
            },
            onChangeComplete: WU && (() => {
              WU(FU.current)
            }),
            format: vU,
            padStep: MU,
            disabled: KU
          })
        }), zU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: zU
        })]
      })
    }
    const rU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function TU(UU) {
      var pU;
      return (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length
    }

    function fU(UU) {
      let {
        value: pU,
        min: aU,
        max: XU,
        step: dU,
        onChange: HU,
        orientation: sU,
        reverse: hU,
        setIsChanging: DU,
        tooltip: vU,
        labels: AU,
        handleLabel: nU,
        format: bU,
        onChangeStart: CU,
        onChangeComplete: fU,
        padStep: WU,
        disabled: qU = !1
      } = UU;
      const lU = (0, EU.useRef)(null),
        RU = (0, EU.useRef)(null);
      (0, EU.useLayoutEffect)((() => {
        var UU, pU, aU;
        const EU = null !== (UU = null === (pU = lU.current) || void 0 === pU ? void 0 : pU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === EU || void 0 === EU || EU.setAttribute("data-pad-slider", ""), null === EU || void 0 === EU || EU.setAttribute("data-pad-focusable", ""), null === EU || void 0 === EU || null === (aU = EU.querySelector(".rangeslider__handle")) || void 0 === aU || aU.setAttribute("data-pad-slider-handle", ""), RU.current = EU
      }), []), (0, EU.useLayoutEffect)((() => {
        var UU, pU;
        qU ? null === (UU = RU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (pU = RU.current) || void 0 === pU || pU.removeAttribute("aria-disabled")
      }), [qU]);
      const FU = Math.max(TU(dU), TU(aU)),
        PU = UU => {
          if (UU >= XU) return XU;
          if (UU <= aU) return aU;
          const pU = Number((Math.round((UU - aU) / dU) * dU + aU).toFixed(FU));
          return Math.min(XU, Math.max(aU, pU))
        },
        IU = (0, EU.useRef)(fU);
      IU.current = fU, (0, EU.useEffect)((() => {
        const UU = lU.current;
        if (!UU) return;
        const pU = UU => {
          var pU;
          rU.has(UU.key) && (null === (pU = IU.current) || void 0 === pU || pU.call(IU))
        };
        return UU.addEventListener("keyup", pU), () => {
          UU.removeEventListener("keyup", pU)
        }
      }), []);
      const ZU = (0, EU.useRef)(null),
        xU = (0, EU.useRef)((() => {}));
      xU.current = () => {
        null === DU || void 0 === DU || DU(!1), null === fU || void 0 === fU || fU()
      }, (0, EU.useLayoutEffect)((() => {
        const UU = ZU.current,
          pU = lU.current;
        let aU = !1;
        const EU = () => {
            UU.state.active && UU.handleEnd()
          },
          cU = UU => {
            aU = Array.from(UU.touches).some((UU => UU.target instanceof Node && pU.contains(UU.target))), "touchcancel" !== UU.type || aU || EU()
          },
          XU = () => {
            aU || document.hasFocus() || EU()
          },
          dU = UU => {
            aU || UU.buttons !== 1 << [0, 2, 1][UU.button] || EU()
          };
        return pU.addEventListener("touchstart", cU, !0), pU.addEventListener("touchend", cU, !0), pU.addEventListener("touchcancel", cU, !0), window.addEventListener("blur", XU), document.addEventListener("mousedown", dU, !0), () => {
          pU.removeEventListener("touchstart", cU, !0), pU.removeEventListener("touchend", cU, !0), pU.removeEventListener("touchcancel", cU, !0), window.removeEventListener("blur", XU), document.removeEventListener("mousedown", dU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && xU.current()
        }
      }), []);
      const zU = (0, EU.useRef)(!1);
      return (0, MU.f)(RU, {
        adjust: UU => {
          if (qU) return;
          const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
            cU = PU(pU + UU * EU * (hU ? -1 : 1));
          cU !== pU && (null === CU || void 0 === CU || CU(), HU(cU), null === fU || void 0 === fU || fU())
        },
        setFraction: UU => {
          if (qU) return;
          const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
          EU !== pU && (zU.current || (zU.current = !0, null === CU || void 0 === CU || CU()), HU(EU))
        },
        endDrag: () => {
          zU.current && (zU.current = !1, null === fU || void 0 === fU || fU())
        }
      }), (0, VU.jsx)("div", {
        ref: lU,
        style: {
          display: "contents"
        },
        ...KU.e,
        children: (0, VU.jsx)(cU.b, {
          ref: ZU,
          value: pU,
          min: aU,
          max: XU,
          step: dU,
          onChange: (UU, pU) => {
            if ("keydown" !== pU.type) {
              if ("mousemove" === pU.type && 0 === pU.buttons) return void ZU.current.handleEnd();
              if (ZU.current.state.limit <= 0) return
            }
            HU(PU(UU))
          },
          orientation: sU,
          reverse: hU,
          tooltip: vU,
          labels: AU,
          handleLabel: nU,
          format: bU,
          onChangeStart: () => {
            null === CU || void 0 === CU || CU(), null === DU || void 0 === DU || DU(!0)
          },
          onChangeComplete: () => {
            xU.current()
          }
        })
      })
    }
    async function WU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== DU.e.get("gameState") || (0, vU.s)() ? "confirm" : "cancel"
      });
      !0 === await UU.getResult() && (0, nU.reloadBloxd)()
    }

    function qU(UU) {
      let {
        label: pU,
        options: aU,
        value: EU,
        onChange: cU,
        circleInfoText: XU,
        note: sU
      } = UU;
      return (0, VU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, VU.jsxs)("div", {
          className: "SliderText",
          children: [pU, XU && (0, VU.jsx)(dU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: XU
          })]
        }), (0, VU.jsx)(HU.e, {
          ariaLabel: pU,
          options: aU,
          value: EU,
          onChange: cU
        }), sU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: sU
        })]
      })
    }
  },
  13749: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => rU,
      g: () => CU,
      h: () => AU,
      k: () => TU,
      o: () => fU,
      q: () => MU
    });
    var EU = aU(2351),
      cU = aU(1685);
    const XU = UU => UU >= 56320 && UU <= 57343,
      dU = UU => UU >= 55296 && UU <= 56319,
      HU = (UU, pU) => pU >= 2 && XU(UU.charCodeAt(pU - 1)) && dU(UU.charCodeAt(pU - 2)) ? pU - 2 : Math.max(0, pU - 1),
      sU = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        const EU = UU.value.slice(0, UU.start),
          cU = UU.value.slice(UU.end);
        let XU = aU < 0 ? pU.length : Math.max(0, aU - EU.length - cU.length);
        XU > 0 && XU < pU.length && dU(pU.charCodeAt(XU - 1)) && XU--;
        const HU = pU.slice(0, XU),
          sU = EU.length + HU.length;
        return {
          value: EU + HU + cU,
          start: sU,
          end: sU
        }
      },
      hU = UU => {
        const pU = UU.start === UU.end ? HU(UU.value, UU.start) : UU.start;
        return {
          value: UU.value.slice(0, pU) + UU.value.slice(UU.end),
          start: pU,
          end: pU
        }
      },
      DU = (UU, pU) => {
        let aU;
        var EU, cU;
        return aU = UU.start !== UU.end ? pU < 0 ? UU.start : UU.end : pU < 0 ? HU(UU.value, UU.start) : (EU = UU.value, (cU = UU.start) + 1 < EU.length && dU(EU.charCodeAt(cU)) && XU(EU.charCodeAt(cU + 1)) ? cU + 2 : Math.min(EU.length, cU + 1)), {
          value: UU.value,
          start: aU,
          end: aU
        }
      },
      vU = ["text", "search", "url", "email", "tel", "password", "number"],
      AU = UU => !(!(0, cU.h)(UU) || UU.isContentEditable || UU.hasAttribute("data-pad-no-osk")) && (UU instanceof HTMLTextAreaElement || UU instanceof HTMLInputElement && vU.includes(UU.type)),
      nU = UU => null !== UU.selectionStart,
      MU = UU => {
        var pU, aU;
        const {
          value: EU
        } = UU;
        return {
          value: EU,
          start: null !== (pU = UU.selectionStart) && void 0 !== pU ? pU : EU.length,
          end: null !== (aU = UU.selectionEnd) && void 0 !== aU ? aU : EU.length
        }
      },
      KU = (UU, pU, aU) => {
        if (UU.readOnly) return;
        const cU = UU instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(cU, "value").set.call(UU, pU.value), nU(UU) && UU.setSelectionRange(pU.start, pU.end), (0, EU.h)(UU, new InputEvent("input", {
          bubbles: !0,
          inputType: aU
        }))
      };
    let VU = !1;
    const bU = (UU, pU) => !!document.execCommand(UU, !1, pU) || (VU || (VU = !0, console.warn(`execCommand("${UU}") failed; the on-screen keyboard is setting the value directly`)), !1),
      CU = (UU, pU) => {
        bU("insertText", pU) || KU(UU, sU(MU(UU), pU, UU.maxLength), "insertText")
      },
      rU = UU => {
        bU("delete") || KU(UU, hU(MU(UU)), "deleteContentBackward")
      },
      TU = (UU, pU) => {
        if (!nU(UU)) return;
        const aU = DU(MU(UU), pU);
        UU.setSelectionRange(aU.start, aU.end)
      },
      fU = UU => {
        nU(UU) && 0 === UU.selectionStart && 0 === UU.selectionEnd && UU.setSelectionRange(UU.value.length, UU.value.length)
      }
  },
  13972: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => XU,
      l: () => dU,
      m: () => cU,
      o: () => HU
    });
    var EU = aU(2794);
    const cU = "controllerPadShopOpen",
      XU = UU => EU.s.includes(UU),
      dU = UU => Object.values(UU).some((UU => !1 !== UU.canBuy && !UU.isRewardedAd)),
      HU = (UU, pU, aU) => {
        var EU, cU, dU, HU;
        const sU = UU.filter((UU => !XU(UU))),
          hU = null !== pU && UU.includes(pU) ? pU : null;
        return null !== hU && !XU(hU) && aU(hU) ? hU : null !== (EU = null !== (cU = null !== (dU = null !== (HU = sU.find(aU)) && void 0 !== HU ? HU : sU[0]) && void 0 !== dU ? dU : hU) && void 0 !== cU ? cU : UU[0]) && void 0 !== EU ? EU : null
      },
      sU = UU => UU.userInput || UU.isRewardedAd || "boolean" === typeof UU.isSelected ? null : JSON.stringify([UU.image, UU.cost, UU.currency, UU.amount, UU.customTitle, UU.buyButtonText, UU.description, UU.canBuy])
  },
  13995: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      d: () => DU
    });
    var EU = aU(76),
      cU = aU(2010),
      XU = aU(2751),
      dU = aU(1961),
      HU = aU(1983),
      sU = aU(1455);
    const hU = () => {
        const UU = (0, dU.t)();
        if ((0, EU.useEffect)((() => {
            (0, dU.l)()
          }), []), !UU) return null;
        const {
          ControllerCategory: pU
        } = UU;
        return (0, sU.jsx)(HU.b, {
          children: (0, sU.jsx)(pU, {})
        })
      },
      DU = () => {
        var UU;
        const pU = (0, dU.t)(),
          [, aU] = (0, EU.useReducer)((UU => UU + 1), 0);
        return (0, cU.c)(XU.d, aU), null !== (UU = null === pU || void 0 === pU ? void 0 : pU.hasActivePad()) && void 0 !== UU && UU
      }
  },
  13742: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => qU,
      D: () => lU,
      H: () => bU,
      I: () => hU,
      J: () => vU,
      d: () => CU,
      h: () => FU,
      i: () => WU,
      j: () => fU,
      k: () => KU,
      l: () => VU,
      m: () => nU,
      o: () => MU,
      s: () => RU,
      v: () => DU,
      y: () => PU
    });
    var EU = aU(31),
      cU = aU(2351),
      XU = aU(13744),
      dU = aU(13749),
      HU = aU(3384),
      sU = aU(2362);
    const hU = UU => (0, dU.h)(UU),
      DU = UU => {
        const pU = UU.getBoundingClientRect();
        return {
          x: pU.left + pU.width / 2,
          y: pU.top + pU.height / 2
        }
      },
      vU = (UU, pU, aU) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: UU.x,
        clientY: UU.y,
        screenX: UU.x,
        screenY: UU.y,
        button: pU,
        buttons: aU,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      AU = (UU, pU) => {
        (0, cU.h)(UU, pU)
      },
      nU = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const EU = 0 === aU ? 1 : 2;
        AU(UU, new PointerEvent("pointerdown", vU(pU, aU, EU))), AU(UU, new MouseEvent("mousedown", vU(pU, aU, EU)))
      },
      MU = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        AU(UU, new PointerEvent("pointerup", vU(pU, aU, 0))), AU(UU, new MouseEvent("mouseup", vU(pU, aU, 0)))
      },
      KU = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        nU(UU, pU, aU), MU(UU, pU, aU), AU(UU, 0 === aU ? new MouseEvent("click", vU(pU, 0, 0)) : new MouseEvent("contextmenu", vU(pU, 2, 0)))
      },
      VU = function(UU, pU, aU) {
        let {
          leaveBelow: EU = null,
          enterBelow: cU = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (UU !== pU) {
          if (null !== UU && void 0 !== UU && UU.isConnected) {
            const cU = {
              ...vU(aU, 0, 0),
              relatedTarget: pU
            };
            AU(UU, new PointerEvent("pointerout", cU)), AU(UU, new MouseEvent("mouseout", cU));
            const XU = UU => !!pU && UU.contains(pU) || !!EU && UU.contains(EU);
            for (let pU = UU; pU && !XU(pU); pU = pU.parentElement) AU(pU, new PointerEvent("pointerleave", {
              ...cU,
              bubbles: !1
            })), AU(pU, new MouseEvent("mouseleave", {
              ...cU,
              bubbles: !1
            }))
          }
          if (pU) {
            const EU = {
              ...vU(aU, 0, 0),
              relatedTarget: UU
            };
            AU(pU, new PointerEvent("pointerover", EU)), AU(pU, new MouseEvent("mouseover", EU));
            const XU = [],
              dU = pU => !(null === UU || void 0 === UU || !UU.isConnected) && pU.contains(UU) || !!cU && pU.contains(cU);
            for (let UU = pU; UU && !dU(UU); UU = UU.parentElement) XU.push(UU);
            for (const UU of XU.reverse()) AU(UU, new PointerEvent("pointerenter", {
              ...EU,
              bubbles: !1
            })), AU(UU, new MouseEvent("mouseenter", {
              ...EU,
              bubbles: !1
            }));
            AU(pU, new PointerEvent("pointermove", vU(aU, 0, 0))), AU(pU, new MouseEvent("mousemove", vU(aU, 0, 0)))
          }
        } else pU && (AU(pU, new PointerEvent("pointermove", vU(aU, 0, 0))), AU(pU, new MouseEvent("mousemove", vU(aU, 0, 0))))
      },
      bU = UU => {
        EU.n.Ov(XU.f, UU)
      },
      CU = UU => {
        if (hU(UU)) return void bU(UU);
        const pU = UU.hasAttribute("data-pad-focusable") ? UU.querySelector("a[href]") : null,
          aU = null !== pU && void 0 !== pU ? pU : UU;
        KU(aU, DU(aU))
      },
      rU = ".Dropdown-root.is-open",
      TU = UU => {
        const pU = UU.querySelector(".Dropdown-control");
        return (0, sU.e)((() => {
          CU(pU)
        })), pU
      },
      fU = UU => {
        var pU;
        const aU = null !== (pU = UU.closest(rU)) && void 0 !== pU ? pU : UU.querySelector(rU);
        return aU ? TU(aU) : null
      },
      WU = UU => {
        for (const pU of document.querySelectorAll(rU)) pU.contains(UU) || TU(pU)
      },
      qU = UU => null !== UU.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      lU = UU => {
        const pU = UU ? document.elementFromPoint(UU.x, UU.y) : null;
        return !(null === pU || void 0 === pU || !pU.closest("[data-pad-repeat]"))
      },
      RU = UU => {
        var pU;
        return null !== (pU = [...UU.querySelectorAll("[data-pad-back]")].find(HU.p)) && void 0 !== pU ? pU : null
      },
      FU = UU => {
        const pU = RU(UU);
        return !!pU && (CU(pU), !0)
      },
      PU = UU => {
        var pU, aU, EU, cU;
        return null !== (pU = null !== (aU = null !== (EU = UU.getAttribute("data-pad-key")) && void 0 !== EU ? EU : UU.getAttribute("href")) && void 0 !== aU ? aU : null === (cU = UU.querySelector("a[href]")) || void 0 === cU ? void 0 : cU.getAttribute("href")) && void 0 !== pU ? pU : null
      }
  },
  11288: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => HU
    });
    var EU = aU(76);
    const cU = new WeakMap,
      XU = (UU, pU) => (cU.set(UU, pU), () => {
        cU.get(UU) === pU && cU.delete(UU)
      }),
      dU = UU => {
        var pU;
        const aU = UU.closest("[data-pad-slider]");
        return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
      },
      HU = (UU, pU) => {
        const aU = (0, EU.useRef)(pU);
        aU.current = pU, (0, EU.useEffect)((() => {
          if (UU.current) return XU(UU.current, {
            adjust: UU => {
              aU.current.adjust(UU)
            },
            setFraction: UU => {
              aU.current.setFraction(UU)
            },
            endDrag: () => {
              aU.current.endDrag()
            }
          })
        }), [UU])
      }
  },
  13930: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      g: () => cU
    });
    let EU = null;

    function cU() {
      EU = performance.now()
    }

    function XU() {
      return EU
    }
  },
  13999: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      e: () => dU,
      h: () => HU,
      l: () => sU
    });
    var EU = aU(31);
    const cU = "touchSprintChanged";
    let XU = !0;

    function dU() {
      return XU
    }

    function HU(UU) {
      UU !== XU && (XU = UU, EU.n.Ov(cU, UU))
    }

    function sU(UU, pU) {
      return null !== UU && null !== pU && UU > pU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
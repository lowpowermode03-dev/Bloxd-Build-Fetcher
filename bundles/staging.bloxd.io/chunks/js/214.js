export const id = 214;
export const ids = [214];
export const modules = {
  14001: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(29),
      wC = zC(1598),
      cC = zC(11421),
      gC = zC(1449);

    function yC(CC) {
      let {
        note: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), {
        clientEscMenuOptions: yC
      } = (0, IC.q)(["clientEscMenuOptions"]);
      return (0, gC.jsx)(cC.d, {
        label: zC("touchSettings:actionButtons"),
        checked: yC.touchActionButtons,
        onClick: CC => {
          IC.b.setClientEscMenuOptions({
            touchActionButtons: CC
          })
        },
        circleInfoText: zC("touchSettings:actionButtonsInfo"),
        note: FC
      })
    }
  },
  13988: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => HI,
      f: () => aI
    });
    var IC = zC(1598),
      wC = zC(81),
      cC = zC(2722),
      gC = zC(2726),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(1644),
      vC = zC(1992),
      pC = zC(29),
      nC = zC(119),
      MC = zC(862),
      NC = zC(11421),
      iC = zC(5096),
      tC = zC(2731),
      JC = zC(2736),
      fC = zC(13994),
      UC = zC(14001),
      SC = zC(481),
      PC = zC(1449);
    const WC = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function VC() {
      const {
        t: CC
      } = (0, IC.D)(), {
        joystickMode: FC,
        touchSpeedCurve: zC,
        autorun: wC,
        jumpLock: cC,
        touchEdgeGuard: gC
      } = (0, pC.q)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(NC.f, {
          label: CC("settingsMenu:joystick"),
          options: SC.Pb.map((FC => ({
            value: FC,
            label: CC(WC[FC])
          }))),
          value: FC,
          onChange: CC => {
            pC.b.setClientEscMenuOptions({
              joystickMode: CC
            })
          },
          circleInfoText: CC("settingsMenu:joystickInfo")
        }), (0, PC.jsx)(NC.d, {
          label: CC("settingsMenu:preciseWalking"),
          checked: zC,
          onClick: CC => {
            pC.b.setClientEscMenuOptions({
              touchSpeedCurve: CC
            })
          },
          circleInfoText: CC("settingsMenu:preciseWalkingInfo")
        }), (0, PC.jsx)(NC.d, {
          label: CC("settingsMenu:autoRun"),
          checked: wC,
          onClick: CC => {
            pC.b.setClientEscMenuOptions({
              autorun: CC
            })
          },
          circleInfoText: CC("settingsMenu:autoRunInfo")
        }), (0, PC.jsx)(NC.d, {
          label: CC("settingsMenu:jumpLock"),
          checked: cC,
          onClick: CC => {
            pC.b.setClientEscMenuOptions({
              jumpLock: CC
            })
          },
          circleInfoText: CC("settingsMenu:jumpLockInfo")
        }), (0, PC.jsx)(NC.d, {
          label: CC("touchSettings:stopAtEdges"),
          checked: gC,
          onClick: CC => {
            pC.b.setClientEscMenuOptions({
              touchEdgeGuard: CC
            })
          },
          circleInfoText: CC("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var aC = zC(2028),
      HC = zC(14005),
      RC = zC(5176),
      OC = zC(5255);

    function bC() {
      const {
        t: CC
      } = (0, IC.D)(), {
        gameState: FC
      } = (0, pC.q)(["gameState"]), zC = (0, HC.i)((0, iC.l)("runningSpeed"), (0, iC.l)("walkingSpeed")), wC = !(0, RC.w)((0, OC.g)().hudElements, "sprint");
      return "inGame" !== FC || zC ? (0, PC.jsx)(NC.d, {
        label: CC("touchSettings:sprintKey"),
        checked: wC,
        onClick: CC => {
          (0, RC.mb)("sprint", !CC), (0, aC.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: CC ? "show" : "hide"
          })
        },
        circleInfoText: CC("touchSettings:sprintKeyInfo")
      }) : null
    }
    var xC = zC(14011);

    function ZC() {
      const {
        t: CC
      } = (0, IC.D)(), {
        clientEscMenuOptions: FC
      } = (0, pC.q)(["clientEscMenuOptions"]);
      return (0, xC.d)() ? (0, PC.jsx)(NC.d, {
        label: CC("settingsMenu:vibration"),
        checked: FC.vibration,
        onClick: CC => {
          pC.b.setClientEscMenuOptions({
            vibration: CC
          })
        },
        circleInfoText: CC("settingsMenu:vibrationInfo")
      }) : null
    }
    var EC = zC(98),
      QC = zC(14017),
      DC = zC(1918),
      uC = zC(1880),
      qC = zC(1943),
      dC = zC(8541);

    function hC(CC) {
      let {
        className: FC,
        keepPlace: zC
      } = CC;
      return zC ? (0, PC.jsx)("div", {
        className: kC()(FC, "Placeholder")
      }) : null
    }

    function TC(CC) {
      let {
        id: FC,
        elements: zC,
        actionButtons: wC,
        keyNames: cC,
        className: gC,
        keepPlace: yC,
        onHidden: kC
      } = CC;
      const {
        t: GC
      } = (0, IC.D)();
      if (!dC.l[FC].hide) return (0, PC.jsx)(hC, {
        className: gC,
        keepPlace: yC
      });
      const pC = (0, RC.w)(zC, FC);
      return (0, PC.jsx)(vC.bb, {
        className: gC,
        ariaLabel: GC(pC ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, dC.w)(FC, wC, GC, cC)
        }),
        pressed: !pC,
        onClick: () => {
          kC(FC, !pC)
        },
        children: (0, PC.jsx)(DC.d, {
          name: pC ? "eye-slash" : "eye"
        })
      })
    }

    function BC(CC) {
      var FC, zC;
      let {
        id: wC,
        elements: cC,
        actionButtons: gC,
        keyNames: yC,
        className: kC,
        keepPlace: GC,
        onlyWhenMoved: pC,
        locked: nC,
        sizeOnly: MC = !1,
        onReset: NC
      } = CC;
      const {
        t: iC
      } = (0, IC.D)(), tC = MC ? 1 === (null !== (FC = null === (zC = cC[wC]) || void 0 === zC ? void 0 : zC[2]) && void 0 !== FC ? FC : 1) : (0, RC.R)(cC[wC]);
      return pC && tC ? (0, PC.jsx)(hC, {
        className: kC,
        keepPlace: GC
      }) : (0, PC.jsx)(vC.bb, {
        className: kC,
        disabled: tC || nC,
        ariaLabel: iC("hudLayout:resetElement", {
          name: (0, dC.w)(wC, gC, iC, yC)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: wC
        },
        onClick: CC => {
          pC && lC(CC.currentTarget), NC(wC)
        },
        children: (0, PC.jsx)(DC.d, {
          name: "rotate-left"
        })
      })
    }

    function XC(CC) {
      let {
        id: FC,
        actionButtons: zC,
        keyNames: wC,
        className: cC,
        keepPlace: gC,
        locked: yC,
        lockable: kC,
        onLocked: GC
      } = CC;
      const {
        t: pC
      } = (0, IC.D)();
      return kC || yC ? (0, PC.jsx)(vC.bb, {
        className: cC,
        ariaLabel: pC(yC ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, dC.w)(FC, zC, pC, wC)
        }),
        pressed: yC,
        active: yC,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${yC?"unlock":"lock"}:${FC}`
        },
        onClick: () => {
          GC(FC, !yC)
        },
        children: (0, PC.jsx)(DC.d, {
          name: yC ? "lock" : "lock-open"
        })
      }) : (0, PC.jsx)(hC, {
        className: cC,
        keepPlace: gC
      })
    }

    function mC(CC) {
      let {
        className: FC,
        open: zC,
        name: wC,
        onToggle: cC
      } = CC;
      const {
        t: gC
      } = (0, IC.D)();
      return (0, PC.jsx)(vC.bb, {
        className: FC,
        ariaLabel: gC(zC ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: wC
        }),
        pressed: zC,
        analyticsClick: {
          id: "hud_layout.children",
          value: zC ? "close" : "open"
        },
        onClick: () => {
          cC(!zC)
        },
        children: (0, PC.jsx)(DC.d, {
          name: zC ? "angle-up" : "angle-down"
        })
      })
    }

    function LC(CC, FC) {
      var zC;
      CC.contains(document.activeElement) && FC.focus({
        preventScroll: !0
      }), null === (zC = (0, qC.g)()) || void 0 === zC || zC.handOverPadFocus(CC, FC)
    }

    function lC(CC) {
      const FC = CC.closest("[data-hud-row]"),
        zC = null === FC || void 0 === FC ? void 0 : FC.querySelector(".HudElementRowName");
      FC && zC && LC(FC, zC)
    }

    function eC(CC, FC) {
      return "joystick" === CC && !FC
    }

    function sC() {
      const {
        t: CC
      } = (0, IC.D)();
      return (0, PC.jsx)(vC.bb, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: CC => {
          lC(CC.currentTarget), pC.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: CC("hudLayout:fixJoystick")
      })
    }
    var jC = zC(1654),
      KC = zC(5899),
      YC = zC(6490),
      rC = zC(8522),
      AC = zC(8539);
    const oC = 1.65,
      CF = .68,
      FF = 1,
      zF = 14,
      IF = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      wF = 5,
      cF = ["Above", "Below", "Left", "Right"],
      gF = (CC, FC) => CC.left <= FC.left && CC.top <= FC.top && CC.right >= FC.right && CC.bottom >= FC.bottom;

    function yF(CC, FC, zC, IC, wC, cC, gC) {
      var yC;
      let kC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const GC = (FC.left + FC.right) / 2,
        vC = (FC.top + FC.bottom) / 2,
        pC = ([...zC].reduce(((CC, FC) => CC + (IF.test(FC) ? FF : CF)), 0) * gC + zF) / wC,
        nC = oC * gC / wC,
        MC = wF / wC,
        NC = {
          Above: {
            left: GC - pC / 2,
            top: FC.top - MC - nC,
            right: GC + pC / 2,
            bottom: FC.top - MC
          },
          Below: {
            left: GC - pC / 2,
            top: FC.bottom + MC,
            right: GC + pC / 2,
            bottom: FC.bottom + MC + nC
          },
          Left: {
            left: FC.left - MC - pC,
            top: vC - nC / 2,
            right: FC.left - MC,
            bottom: vC + nC / 2
          },
          Right: {
            left: FC.right + MC,
            top: vC - nC / 2,
            right: FC.right + MC + pC,
            bottom: vC + nC / 2
          }
        },
        iC = (0, dC.r)(CC, kC),
        tC = IC.filter((zC => {
          let {
            id: IC,
            box: wC
          } = zC;
          return IC !== CC && !(iC.includes(IC) && gF(wC, FC))
        }));
      return null !== (yC = cF.find((CC => {
        const FC = NC[CC];
        return FC.left >= 0 && FC.top >= 0 && FC.right <= cC.width && FC.bottom <= cC.height && !tC.some((CC => {
          let {
            box: zC
          } = CC;
          return (0, rC.j)(FC, zC, 0)
        }))
      }))) && void 0 !== yC ? yC : null
    }
    var kF = zC(5248),
      GF = zC(5257),
      vF = zC(6956),
      pF = zC(169),
      nF = zC(2009),
      MF = zC(8533),
      NF = zC(5167);
    const iF = CC => ({
      [dC.h]: CC
    });

    function tF(CC) {
      let {
        id: FC,
        slot: zC,
        icon: IC,
        label: cC,
        hidden: gC,
        className: yC,
        face: GC
      } = CC;
      const vC = (0, wC.useRef)(null);
      return (0, wC.useLayoutEffect)((() => {
        GC && vC.current && (0, MF.m)(vC.current, GC)
      }), [GC]), (0, PC.jsxs)("div", {
        className: kC()("TouchKeyHit", `TouchSlot${zC}`, yC, {
          HudPreviewGhost: gC.has(FC)
        }),
        ...iF(FC),
        children: [GC && (0, PC.jsx)("div", {
          ref: vC,
          className: kC()("TouchKey", {
            Labelled: GC.classList.contains("Labelled")
          })
        }), !GC && (0, PC.jsxs)("div", {
          className: kC()("TouchKey", {
            Labelled: void 0 !== cC
          }),
          children: [IC && (0, PC.jsx)(DC.d, {
            name: IC
          }), void 0 !== cC && (0, PC.jsx)("span", {
            className: "TouchKeyLabel",
            children: cC
          })]
        })]
      })
    }

    function JF(CC) {
      let {
        item: FC,
        selected: zC
      } = CC;
      const IC = (0, wC.useRef)(null);
      return (0, wC.useLayoutEffect)((() => {
        IC.current && (0, MF.m)(IC.current, FC)
      }), [FC]), (0, PC.jsx)("div", {
        ref: IC,
        className: kC()("InvenItem", {
          Selected: zC
        })
      })
    }
    const fF = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function UF(CC) {
      let {
        id: FC,
        hidden: zC,
        parked: IC,
        unslotted: wC
      } = CC;
      return (0, PC.jsx)("div", {
        className: kC()("TopRightIcon", GF.r[FC], {
          HudPreviewGhost: zC.has(FC),
          [kF.e]: void 0 !== IC,
          [kF.i]: wC
        }),
        style: void 0 === IC ? void 0 : {
          "--parked": IC
        },
        children: (0, PC.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...iF(FC),
          children: (0, PC.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, PC.jsx)(DC.d, {
              name: fF[FC]
            })
          })
        })
      })
    }

    function SF(CC) {
      let {
        portraitPhone: FC,
        hidden: zC,
        moved: IC
      } = CC;
      const wC = [...RC.M].reverse(),
        cC = wC.filter((CC => zC.has(CC) && !IC.has(CC))),
        gC = (0, NF.e)();
      return (0, PC.jsx)("div", {
        className: kC()("TopRightIcons TouchInGame", {
          Column: FC
        }),
        children: wC.map((CC => {
          const FC = cC.indexOf(CC);
          return [(0, PC.jsx)(UF, {
            id: CC,
            hidden: zC,
            parked: FC < 0 ? void 0 : FC,
            unslotted: zC.has(CC) && IC.has(CC)
          }, CC), "settings" === CC && gC && (0, PC.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, PC.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, PC.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, PC.jsx)(DC.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function PF(CC) {
      let {
        social: FC,
        hidden: zC,
        moved: IC
      } = CC;
      const wC = RC.bb.filter((CC => FC || "social" !== CC)),
        cC = wC.filter((CC => zC.has(CC) && !IC.has(CC)));
      return (0, PC.jsx)("div", {
        className: "LeftMenuButtons",
        ...iF("menuRow"),
        children: wC.map((CC => {
          const FC = cC.indexOf(CC);
          return (0, PC.jsxs)("div", {
            className: kC()("SecondaryButton LeftMenuButton", GF.r[CC], {
              HudPreviewGhost: zC.has(CC),
              [kF.e]: FC >= 0
            }),
            style: FC < 0 ? void 0 : {
              "--parked": FC
            },
            ...iF(CC),
            children: ["settings" === CC && (0, PC.jsx)(nF.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== CC && (0, PC.jsx)(DC.d, {
              name: fF[CC]
            })]
          }, CC)
        }))
      })
    }

    function WF() {
      return (0, PC.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, PC.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, PC.jsx)("div", {
            className: "SocialBar",
            children: (0, PC.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, PC.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, PC.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, PC.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, PC.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, PC.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, PC.jsx)(DC.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, PC.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, PC.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, PC.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, PC.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, PC.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, PC.jsx)(DC.d, {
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
    const VF = [{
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

    function aF(CC) {
      let {
        ghost: FC
      } = CC;
      const {
        t: zC
      } = (0, IC.D)();
      return (0, PC.jsx)("div", {
        className: kC()("EffectInfosWrapper", {
          HudPreviewGhost: FC
        }),
        ...iF("effects"),
        children: VF.map((CC => {
          let {
            icon: FC,
            labelKey: IC,
            level: wC,
            leftMs: cC
          } = CC;
          return (0, PC.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, PC.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, PC.jsx)(DC.d, {
                name: FC
              })
            }), (0, PC.jsxs)("div", {
              className: kC()("EffectInfoRightSide", {
                Untimed: null === cC
              }),
              children: [(0, PC.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, PC.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: zC(IC)
                }), wC > 1 && (0, PC.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, pF.E)(wC)
                })]
              }), null !== cC && (0, PC.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, pF.$)(cC)
              })]
            })]
          }, IC)
        }))
      })
    }
    var HF = zC(7751),
      RF = zC(7477);
    const OF = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      bF = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      xF = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ZF = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function EF(CC) {
      let {
        presence: FC,
        portraitPhone: zC,
        hidden: wC,
        actionButtons: cC,
        joystickFixed: gC,
        keysAbove: yC,
        auraBar: vC,
        moved: pC,
        newHud: MC = !1
      } = CC;
      const {
        t: NC
      } = (0, IC.D)(), {
        faces: iC,
        items: tC
      } = FC, JC = CC => ({
        HudPreviewGhost: (0, dC.H)(CC, MC).some((CC => wC.has(CC)))
      }), fC = (0, PC.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, PC.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, PC.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, PC.jsx)("div", {
          className: "InGameHeaderGameName",
          children: NC("hudLayout:previewGameName")
        })]
      });
      return (0, PC.jsxs)("div", {
        className: kC()("InGameUi HudPreviewInGameUi", {
          [HF.e]: MC
        }),
        children: [MC && (0, PC.jsxs)("div", {
          className: RF.u,
          children: [fC, (0, PC.jsx)(PF, {
            social: nC.featureFlags.useSocialFeatures,
            hidden: wC,
            moved: pC
          })]
        }), !MC && (0, PC.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: fC
        }), (0, PC.jsx)("div", {
          className: "TopLeftElements",
          children: (0, PC.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, PC.jsxs)("div", {
              className: kC()("Chat", {
                MinTouchText: MC
              }),
              children: [(0, PC.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [NC("hudLayout:previewChatLine"), NC("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), NC("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((CC => (0, PC.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, PC.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, PC.jsx)("div", {
                      className: "IndividualText",
                      children: CC
                    })
                  })
                }, CC)))
              }), !MC && (0, PC.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, PC.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: kC()("ChatIconWrapper SmallTextLight", JC("chat")),
                  ...iF("chat"),
                  children: (0, PC.jsx)(DC.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, PC.jsx)("div", {
                  className: "QuickChat",
                  children: (0, PC.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: kC()("QuickChatIconWrapper SmallTextLight", JC("quickChat")),
                    ...iF("quickChat"),
                    children: (0, PC.jsx)(DC.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !MC && (0, PC.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, PC.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, PC.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, PC.jsx)("div", {
                className: "TopRightIconsContainer",
                ...iF("menu"),
                children: (0, PC.jsx)(SF, {
                  portraitPhone: zC,
                  hidden: wC,
                  moved: pC
                })
              })
            }), nC.featureFlags.useSocialFeatures && (0, PC.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, PC.jsx)(WF, {})
            })]
          })
        }), (0, PC.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, PC.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, PC.jsxs)("div", {
            className: "TouchInteractKey",
            ...iF("interact"),
            children: [(0, PC.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, PC.jsx)(DC.d, {
                name: "hand-back-point-up"
              })
            }), (0, PC.jsx)("div", {
              children: NC("hudLayout:previewInteract")
            })]
          })
        }), (0, PC.jsx)("div", {
          className: "BottomCentre",
          children: (0, PC.jsxs)("div", {
            className: "BottomElements",
            children: [(0, PC.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, PC.jsx)(aF, {
                ghost: wC.has("effects")
              })
            }), (0, PC.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, PC.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...iF("hotbar"),
                children: (0, PC.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, PC.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, PC.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, PC.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, PC.jsx)(DC.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), vC && (0, PC.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, PC.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, PC.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vF.e)("glint"),
                    alt: ""
                  }), (0, PC.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, PC.jsx)(GC.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, PC.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, PC.jsx)("div", {
                className: "HotBarRow",
                children: (0, PC.jsx)("div", {
                  className: kC()("HotBarContainer Touch", {
                    KeysAbove: yC
                  }),
                  children: (0, PC.jsxs)("div", {
                    className: "HotBar",
                    ...iF("hotbar"),
                    children: [(0, PC.jsxs)("div", {
                      className: kC()("TouchInventoryKeys", {
                        NoAuraBar: !vC
                      }),
                      children: [(0, PC.jsx)("div", {
                        className: kC()("TouchInventoryKey ShopKey", JC("shop"), {
                          Hidden: !FC.shop
                        }),
                        ...iF("shop"),
                        children: (0, PC.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, PC.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, PC.jsx)(DC.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, PC.jsx)("div", {
                        className: kC()("TouchInventoryKey BagKey", JC("bag"), {
                          Hidden: !FC.bag
                        }),
                        ...iF("bag"),
                        children: (0, PC.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, PC.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, PC.jsx)(DC.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, PC.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== tC && tC.map(((CC, FC) => (0, PC.jsx)(JF, {
                        item: CC,
                        selected: CC.classList.contains("Selected")
                      }, FC))), null === tC && xF.map((CC => {
                        const FC = ZF[CC];
                        return (0, PC.jsx)("div", {
                          className: kC()("InvenItem", {
                            Selected: 0 === CC
                          }),
                          children: FC && (0, PC.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, PC.jsx)(DC.d, {
                              name: FC
                            })
                          })
                        }, CC)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, PC.jsx)("div", {
              className: "BottomRightElements",
              children: (0, PC.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== iC && MF.g.map((CC => {
                  const FC = iC[CC];
                  return !FC && "U" === CC && cC && iC.A ? (0, PC.jsx)(tF, {
                    id: "use",
                    slot: CC,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: wC
                  }, CC) : FC && (0, PC.jsx)(tF, {
                    id: MF.f[CC],
                    slot: CC,
                    face: FC,
                    className: OF[CC],
                    hidden: wC
                  }, CC)
                })), (0, MF.r)(FC, cC).map((CC => (0, PC.jsx)(tF, {
                  id: MF.f[CC],
                  slot: CC,
                  icon: bF[CC].icon,
                  label: NC(bF[CC].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: wC
                }, CC))), null === iC && (0, PC.jsxs)(PC.Fragment, {
                  children: [(0, PC.jsx)(tF, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: wC
                  }), (0, PC.jsx)(tF, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: wC
                  }), cC && (0, PC.jsxs)(PC.Fragment, {
                    children: [(0, PC.jsx)(tF, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: wC
                    }), (0, PC.jsx)(tF, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: wC
                    })]
                  }), (0, MF.j)(cC).map((CC => (0, PC.jsx)(tF, {
                    id: MF.f[CC],
                    slot: CC,
                    icon: bF[CC].icon,
                    label: NC(bF[CC].labelKey),
                    hidden: wC
                  }, CC))), (0, PC.jsx)(tF, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: wC
                  }), (0, PC.jsx)(tF, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: wC
                  }), (0, PC.jsx)(tF, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: wC
                  })]
                })]
              })
            })]
          })
        }), (0, PC.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, PC.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, PC.jsxs)("div", {
              className: kC()("Joystick Resting HudPreviewJoystick", {
                Floating: !gC
              }),
              ...iF("joystick"),
              children: [(0, PC.jsx)("div", {
                className: "JoystickBase"
              }), (0, PC.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), FC.sprint && (0, PC.jsx)("div", {
            className: kC()("TouchSprintHit", JC("sprint"), {
              AtHome: !gC
            }),
            ...iF("sprint"),
            children: (0, PC.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, PC.jsx)(DC.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var QF = zC(1470),
      DF = zC(7745),
      uF = zC(7755);
    const qF = "HudPreviewDoc",
      dF = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      hF = new Set([qF, ...Object.values(dF), ...Object.values(uF.e)]),
      TF = new Set(RC.E.map(GF.B)),
      BF = new Set(GF.l),
      XF = 'style, link[rel="stylesheet"]';

    function mF(CC) {
      const FC = [...CC.body.children].filter((CC => CC.matches(XF)));
      return [...CC.head.querySelectorAll(XF), ...FC]
    }

    function LF(CC, FC, zC, IC) {
      const wC = new Map,
        cC = new Set,
        gC = new URL(CC.baseURI).origin,
        yC = FC => {
          var zC;
          if ("LINK" !== FC.nodeName) return !0;
          const IC = null === (zC = FC.getAttribute("href")) || void 0 === zC ? void 0 : zC.trim();
          if (!IC) return !1;
          try {
            return new URL(IC, CC.baseURI).origin === gC
          } catch {
            return !1
          }
        };
      let kC = null;
      const GC = () => {
          kC !== (0 === cC.size) && (kC = 0 === cC.size, null === IC || void 0 === IC || IC(kC))
        },
        vC = CC => {
          const FC = CC.cloneNode(!0);
          if ("LINK" === FC.tagName) {
            cC.add(FC);
            const CC = () => {
              cC.delete(FC), GC()
            };
            FC.addEventListener("load", CC), FC.addEventListener("error", CC), zC && FC.addEventListener("load", zC)
          }
          return FC
        },
        pC = () => {
          const IC = mF(CC).filter(yC),
            gC = new Set(IC);
          for (const [CC, FC] of wC) gC.has(CC) || (FC.remove(), wC.delete(CC), cC.delete(FC));
          let kC = null;
          for (let CC = IC.length - 1; CC >= 0; CC--) {
            const cC = IC[CC];
            let gC = wC.get(cC);
            gC ? "STYLE" === cC.tagName && gC.textContent !== cC.textContent && (gC.textContent = cC.textContent, null === zC || void 0 === zC || zC()) : (gC = vC(cC), wC.set(cC, gC), FC.head.insertBefore(gC, kC)), kC = gC
          }
          GC()
        };
      pC();
      const nC = new MutationObserver(pC);
      return nC.observe(CC.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), nC.observe(CC.body, {
        childList: !0
      }), () => {
        nC.disconnect()
      }
    }

    function lF(CC, FC, zC) {
      const IC = [...CC.documentElement.classList].filter((CC => !hF.has(CC) && !BF.has(CC))),
        wC = [...FC.documentElement.classList].filter((CC => BF.has(CC))),
        cC = [qF, dF.hotbar, dF.hasShop, dF.hasBag, ...Object.values(uF.e)];
      "above" === zC ? cC.push(dF.keysAbove) : "bagOnly" === zC && cC.push(dF.bagOnly), FC.documentElement.className = [...IC, ...cC, ...wC].join(" ")
    }
    const eF = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      sF = Object.values(uF.i);

    function jF(CC, FC, zC, IC, wC) {
      let cC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const gC = (0, RC.G)(zC, IC, "joystick"),
        yC = (0, GF.D)((0, GF.R)(zC, IC, wC), IC),
        kC = yC.classes.filter((CC => !TF.has(CC))),
        GC = FC.documentElement,
        vC = zC.hudLayouts[IC].hudSafe,
        pC = (0, GF.F)(vC, window.innerWidth, window.innerHeight, YF(), vC ? (0, GF.V)(FC) : 0);
      (0, GF.Z)({
        ...yC,
        classes: kC
      }, {
        vars: GC,
        safe: GC,
        classes: GC
      }), GC.style.setProperty("--preview-joystick-shift-left", `${pC[3]}px`), GC.style.setProperty("--preview-joystick-shift-bottom", `${pC[2]}px`), GC.style.setProperty("--preview-joystick-scale", String(gC[2])), (0, DF.e)(GC, FC, zC, IC, cC);
      for (const nC of eF) GC.style.setProperty(nC, CC.documentElement.style.getPropertyValue(nC) || "0px");
      for (const nC of sF) GC.style.setProperty(nC, CC.documentElement.style.getPropertyValue(nC))
    }

    function KF(CC) {
      const FC = CC.querySelector(`.${RF.u}`),
        zC = FC ? `${FC.offsetHeight}px` : "",
        IC = CC.documentElement.style;
      IC.getPropertyValue(RF.l) !== zC && IC.setProperty(RF.l, zC)
    }

    function YF() {
      return (0, GF.O)(pC.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function rF(CC) {
      return (0, GF.u)(YF(), (0, GF.V)(CC))
    }

    function AF(CC, FC, zC) {
      const IC = CC.documentElement.style,
        wC = (0, GF.M)(FC),
        cC = IC.getPropertyValue(wC);
      try {
        return zC((CC => {
          IC.setProperty(wC, String(CC))
        }))
      } finally {
        "" === cC ? IC.removeProperty(wC) : IC.setProperty(wC, cC)
      }
    }

    function oF(CC, FC) {
      const [zC, IC] = AF(CC, "hotbar", (FC => {
        const zC = zC => {
          var IC, wC;
          return FC(zC), null !== (IC = null === (wC = CC.querySelector(".HotBarGameItemsContainer")) || void 0 === wC ? void 0 : wC.getBoundingClientRect().width) && void 0 !== IC ? IC : 0
        };
        return [zC(1), zC(RC.i)]
      }));
      return zC <= 0 ? RC.i : Math.min(RC.i, Math.max(1, Math.floor(IC / zC / FC + 1e-6) * FC))
    }
    const Cz = 3,
      Fz = .5,
      zz = CC => CC.right - CC.left;

    function Iz(CC, FC) {
      let {
        boxes: zC,
        pieces: IC,
        pairHome: wC
      } = CC;
      const cC = IC.find((CC => dC.m.has(CC.id)));
      if (!cC || !wC) return zC;
      const gC = (0, rC.e)(wC),
        yC = FC(cC.id),
        kC = zz(cC.box) / yC / 2,
        GC = (cC.box.bottom - cC.box.top) / yC / 2;
      return {
        ...zC,
        inventory: {
          left: gC.x - kC,
          top: gC.y - GC,
          right: gC.x + kC,
          bottom: gC.y + GC
        }
      }
    }
    const wz = (CC, FC) => Math.abs((0, rC.e)(CC).x - (0, rC.e)(FC).x) + Math.abs((0, rC.e)(CC).y - (0, rC.e)(FC).y) + Math.abs(zz(CC) - zz(FC));

    function cz(CC, FC, zC, IC, wC) {
      let {
        canKeep: cC = () => !0,
        passes: gC = Cz,
        before: yC
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const kC = FC.hudLayouts[zC].hudLocked.filter(cC);
      if (0 === kC.length) return FC;
      const GC = [...dC.e].filter((IC => !kC.includes(IC) && (0, RC.G)(CC, zC, IC).join() === (0, RC.G)(FC, zC, IC).join())),
        vC = CC => {
          const FC = (0, rC.I)(GC.flatMap((FC => CC[FC] ? [CC[FC]] : [])));
          return {
            ...CC,
            cluster: null !== FC && void 0 !== FC ? FC : void 0
          }
        };
      let pC = null;
      const nC = CC => {
          pC = CC;
          const FC = wC(CC);
          return FC && {
            ...FC,
            boxes: vC(FC.boxes)
          }
        },
        MC = yC ? {
          ...yC,
          boxes: vC(yC.boxes)
        } : nC(CC),
        NC = MC && nC(FC);
      if (!MC || !NC) return FC;
      const iC = MC.boxes;
      let tC = NC.boxes;
      const JC = MC.keysAbove !== NC.keysAbove,
        fC = JC || Boolean(MC.shopAlone) !== Boolean(NC.shopAlone),
        UC = new Set(kC.filter((CC => !(0, dC.A)(CC) || !("bag" === CC ? JC : fC))));
      let SC = FC;
      for (let VC = 0; VC < gC && UC.size > 0; VC++) {
        var PC, WC;
        const CC = new Map;
        for (const FC of UC) {
          const wC = iC[FC],
            cC = tC[FC],
            gC = wC && cC ? gz((0, RC.G)(SC, zC, FC), wC, cC, IC) : null;
          gC ? CC.set(FC, gC) : UC.delete(FC)
        }
        if (0 === CC.size) break;
        let wC = SC;
        for (const [FC, IC] of CC) wC = (0, RC.Nb)(wC, zC, FC, IC);
        const cC = null === (PC = nC(wC)) || void 0 === PC ? void 0 : PC.boxes;
        if (!cC) return FC;
        let gC = SC;
        for (const [FC, IC] of CC) {
          const CC = cC[FC];
          CC && wz(iC[FC], CC) < wz(iC[FC], tC[FC]) - Fz ? gC = (0, RC.Nb)(gC, zC, FC, IC) : UC.delete(FC)
        }
        if (gC === SC) break;
        const yC = [...CC.keys()].every((CC => UC.has(CC)));
        SC = yC ? wC : gC;
        const kC = yC ? cC : null === (WC = nC(SC)) || void 0 === WC ? void 0 : WC.boxes;
        if (!kC) return FC;
        tC = kC
      }
      return pC !== SC && wC(SC), SC
    }

    function gz(CC, FC, zC, IC) {
      let [wC, cC, gC] = CC;
      const yC = {};
      zz(zC) > 0 && Math.abs(zz(FC) - zz(zC)) > Fz && (yC.scale = Math.max(RC.k, Math.min(RC.i, gC * zz(FC) / zz(zC))));
      const kC = (0, rC.e)(FC).x - (0, rC.e)(zC).x,
        GC = (0, rC.e)(FC).y - (0, rC.e)(zC).y;
      return (Math.abs(kC) > Fz || Math.abs(GC) > Fz) && (yC.dx = wC + kC / IC.width, yC.dy = cC + GC / IC.height), void 0 === yC.scale && void 0 === yC.dx ? null : yC
    }
    const yz = 40,
      kz = 5,
      Gz = 6,
      vz = yz / 2,
      pz = 8;
    let nz = 0;

    function Mz() {
      return nz > 0
    }

    function Nz(CC) {
      nz++;
      const FC = zC => {
        zC.pointerId === CC && (nz = Math.max(0, nz - 1), window.removeEventListener("pointerup", FC, !0), window.removeEventListener("pointercancel", FC, !0))
      };
      window.addEventListener("pointerup", FC, !0), window.addEventListener("pointercancel", FC, !0)
    }
    const iz = CC => 0 === CC.dx && 0 === CC.dy,
      tz = .001,
      Jz = CC => Math.abs(CC.dx) >= 5e-4 || Math.abs(CC.dy) >= 5e-4 ? CC : {
        dx: CC.dx,
        dy: CC.dy < 0 ? -.001 : tz
      };

    function fz(CC) {
      let {
        preview: FC,
        stageRef: zC,
        ringRef: IC,
        centreLineRef: cC,
        snapCentre: gC,
        ready: yC,
        measure: kC,
        k: GC,
        viewport: vC,
        boxes: pC,
        pieces: nC,
        selected: MC,
        insets: NC,
        layout: iC,
        canMove: tC,
        onSelect: JC,
        onMove: fC,
        newHud: UC = !1
      } = CC;
      const SC = (0, wC.useRef)(null),
        PC = (0, wC.useCallback)((() => null !== SC.current), []),
        WC = CC => {
          const FC = IC.current;
          if (FC) {
            const {
              skew: zC,
              box: IC
            } = CC.anchor;
            FC.style.left = IC.left * GC + "px", FC.style.top = IC.top * GC + "px", FC.style.width = (IC.right - IC.left) * GC + "px", FC.style.height = (IC.bottom - IC.top) * GC + "px", FC.style.translate = `${((CC.to.dx-CC.from.dx)*vC.width+zC.x)*GC}px ${((CC.to.dy-CC.from.dy)*vC.height+zC.y)*GC}px`
          }
        },
        VC = (CC, FC) => {
          if (!FC) return null;
          const zC = (0, rC.e)(CC.origin),
            IC = (0, rC.e)(FC),
            wC = (CC.to.dx - CC.from.dx) * vC.width,
            cC = (CC.to.dy - CC.from.dy) * vC.height,
            gC = FC.right - FC.left,
            yC = FC.bottom - FC.top;
          return {
            skew: {
              x: IC.x - zC.x - wC,
              y: IC.y - zC.y - cC
            },
            box: {
              left: zC.x - gC / 2,
              top: zC.y - yC / 2,
              right: zC.x + gC / 2,
              bottom: zC.y + yC / 2
            }
          }
        },
        aC = (CC, zC) => {
          var wC;
          const gC = SC.current;
          if (!gC || gC.pointerId !== CC.pointerId) return;
          SC.current = null, null === (wC = cC.current) || void 0 === wC || wC.classList.remove("Shown", "Snapped");
          const yC = IC.current;
          if (yC && null !== gC.ringStyle && yC.setAttribute("style", gC.ringStyle), zC && gC.moved) {
            const CC = iz(gC.to) ? null : kC(gC.id),
              FC = CC ? (0, rC.H)(CC, (0, rC.D)(vC.width, vC.height, NC)) : {
                x: 0,
                y: 0
              },
              zC = {
                dx: gC.to.dx + FC.x / vC.width,
                dy: gC.to.dy + FC.y / vC.height
              },
              IC = iz(gC.to) ? zC : Jz(zC);
            fC(gC.id, IC.dx, IC.dy)
          } else FC(gC.id, null), zC && gC.tapPick && JC(gC.tapPick)
        };
      return {
        busy: PC,
        handlers: {
          onPointerDown: CC => {
            var FC;
            if (!yC || SC.current || !CC.target.closest(".HudPreviewHandle")) return;
            const IC = zC.current.getBoundingClientRect(),
              wC = {
                x: (CC.clientX - IC.left) / GC,
                y: (CC.clientY - IC.top) / GC
              },
              cC = (0, rC.A)(wC, nC, yz / GC),
              gC = null !== MC ? dC.q.get(MC) : void 0,
              kC = void 0 !== gC && null !== (0, rC.A)(wC, nC.filter((CC => {
                let {
                  id: FC
                } = CC;
                return gC.has(FC)
              })), yz / GC),
              vC = null !== MC && (0, RC._)(MC) ? pC[MC] : void 0,
              NC = void 0 !== vC && (0, rC.g)(vC, wC) && (cC === MC || null !== cC && (0, kF.x)(cC, iC.hudElements[cC], UC)),
              fC = kC || NC ? MC : null,
              PC = null !== fC,
              WC = null !== fC && void 0 !== fC ? fC : cC;
            if (!WC) return;
            if (Nz(CC.pointerId), !tC(WC)) return void JC(PC && cC ? cC : WC);
            JC(WC);
            const [VC, aC] = null !== (FC = iC.hudElements[WC]) && void 0 !== FC ? FC : [0, 0], HC = {
              dx: VC,
              dy: aC
            }, OC = {
              skew: {
                x: 0,
                y: 0
              },
              box: pC[WC]
            };
            SC.current = {
              id: WC,
              pointerId: CC.pointerId,
              startX: CC.clientX,
              startY: CC.clientY,
              origin: pC[WC],
              from: HC,
              to: HC,
              moved: !1,
              home: iz(HC) ? {
                centre: (0, rC.e)(pC[WC]),
                anchor: OC
              } : null,
              away: iz(HC) ? null : OC,
              anchor: OC,
              ringStyle: null,
              tapPick: PC ? cC : null
            }, CC.currentTarget.setPointerCapture(CC.pointerId)
          },
          onPointerMove: CC => {
            const zC = SC.current;
            if (!zC || zC.pointerId !== CC.pointerId) return;
            const wC = CC.clientX - zC.startX,
              yC = CC.clientY - zC.startY;
            if (!zC.moved && Math.hypot(wC, yC) < kz) return;
            const pC = !zC.moved;
            var nC, MC;
            (zC.moved = !0, pC) && (zC.ringStyle = null !== (nC = null === (MC = IC.current) || void 0 === MC ? void 0 : MC.getAttribute("style")) && void 0 !== nC ? nC : null);
            const iC = (0, rC.D)(vC.width, vC.height, NC);
            if (!zC.home) {
              var tC;
              zC.to = {
                dx: 0,
                dy: 0
              }, FC(zC.id, zC.to);
              const CC = kC(zC.id),
                IC = null !== (tC = VC(zC, CC)) && void 0 !== tC ? tC : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: zC.origin
                },
                wC = (0, rC.e)(zC.origin);
              zC.home = {
                centre: CC ? (0, rC.e)(CC) : {
                  x: wC.x - zC.from.dx * vC.width,
                  y: wC.y - zC.from.dy * vC.height
                },
                anchor: IC
              }
            }
            const JC = zC.home;
            let fC = !1;
            const PC = CC => {
                fC = !1;
                let IC = (0, rC.k)(CC.box, wC / GC, yC / GC, iC);
                const cC = vC.width / 2;
                if (gC && Math.abs((0, rC.e)(zC.origin).x + IC.x - cC) <= pz / GC) {
                  const FC = cC - (0, rC.e)(zC.origin).x,
                    wC = (0, rC.k)(CC.box, FC, IC.y, iC);
                  fC = Math.abs(wC.x - FC) < .01, fC && (IC = wC)
                }
                const kC = (0, rC.v)(zC.from, IC.x - CC.skew.x, IC.y - CC.skew.y, vC.width, vC.height);
                zC.to = Jz(kC), zC.anchor = CC, FC(zC.id, zC.to)
              },
              aC = (0, rC.k)(JC.anchor.box, wC / GC, yC / GC, iC),
              HC = cC.current,
              OC = (0, rC.e)(zC.origin),
              bC = ((0, RC.X)(zC.id, UC) ? vz : Gz) / GC;
            if (Math.abs(OC.x + aC.x - JC.centre.x) <= bC && Math.abs(OC.y + aC.y - JC.centre.y) <= bC) zC.to = {
              dx: 0,
              dy: 0
            }, zC.anchor = JC.anchor, fC = gC && Math.abs(JC.centre.x - vC.width / 2) < 1, FC(zC.id, zC.to);
            else if (zC.away) PC(zC.away);
            else {
              var xC;
              PC(JC.anchor), zC.away = null !== (xC = VC(zC, kC(zC.id))) && void 0 !== xC ? xC : JC.anchor, PC(zC.away)
            }
            null === HC || void 0 === HC || HC.classList.add("Shown"), null === HC || void 0 === HC || HC.classList.toggle("Snapped", fC), WC(zC)
          },
          onPointerUp: CC => {
            aC(CC, !0)
          },
          onPointerCancel: CC => {
            aC(CC, !1)
          }
        }
      }
    }
    var Uz = zC(11454),
      Sz = zC(8560),
      Pz = zC(8516),
      Wz = zC(8564),
      Vz = zC(8568);
    const az = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Hz(CC) {
      return CC.map((CC => {
        let {
          id: FC,
          box: zC
        } = CC;
        return `${FC}:${zC.left},${zC.top},${zC.right},${zC.bottom}`
      })).join(";")
    }

    function Rz(CC) {
      const FC = [],
        zC = FC => (0, RC.X)(FC) && !CC.documentElement.classList.contains((0, GF.E)(FC));
      for (const yC of CC.querySelectorAll(`[${dC.h}]`)) {
        if (yC.matches(".TouchInventoryKey.Hidden")) continue;
        const CC = zC(yC.getAttribute(dC.h)) ? yC.querySelector(".ScaleOnHover") : null,
          IC = (null !== CC && void 0 !== CC ? CC : yC).getBoundingClientRect();
        (IC.width > 0 || IC.height > 0) && FC.push({
          id: yC.getAttribute(dC.h),
          box: (0, rC.h)(IC)
        })
      }
      const IC = CC => (0, rC.I)(FC.filter((FC => {
          let {
            id: zC
          } = FC;
          return CC(zC)
        })).map((CC => {
          let {
            box: FC
          } = CC;
          return FC
        }))),
        wC = {};
      for (const yC of new Set(FC.map((CC => CC.id)))) wC[yC] = IC((CC => CC === yC));
      for (const [yC, kC] of dC.q) {
        const CC = IC((CC => kC.has(CC)));
        CC && (wC[yC] = CC)
      }
      const cC = CC.querySelector(".TouchInventoryKeys"),
        gC = cC ? (0, rC.h)(cC.getBoundingClientRect()) : null;
      return {
        boxes: wC,
        pieces: FC,
        pairHome: gC
      }
    }

    function Oz(CC, FC, zC) {
      const IC = FC.right - FC.left,
        wC = FC.bottom - FC.top;
      return AF(CC, "cluster", (FC => {
        const cC = zC => {
            FC(zC);
            const IC = [...CC.querySelectorAll(`[${dC.h}]:not(.HudPreviewGhost)`)].filter((CC => dC.e.has(CC.getAttribute(dC.h)))).map((CC => (0, rC.h)(CC.getBoundingClientRect()))),
              wC = (0, rC.I)(IC);
            return wC ? {
              w: wC.right - wC.left,
              h: wC.bottom - wC.top
            } : null
          },
          gC = CC => !CC || CC.w <= IC && CC.h <= wC,
          yC = cC(1),
          kC = cC(RC.i);
        if (!yC || gC(kC)) return RC.i;
        const GC = (CC, FC, zC) => FC > CC ? 1 + (zC - CC) * (RC.i - 1) / (FC - CC) : RC.i;
        let vC = Math.floor(Math.min(RC.i, GC(yC.w, kC.w, IC), GC(yC.h, kC.h, wC)) / zC + 1e-6) * zC;
        for (; vC > 1 && !gC(cC(vC));) vC = Math.round(100 * (vC - zC)) / 100;
        return Math.max(1, vC)
      }))
    }

    function bz(CC, FC) {
      const zC = rF(CC),
        [IC, wC, cC, gC] = FC ? (0, GF.y)(FC, window.innerWidth, window.innerHeight, zC) : zC;
      return {
        top: IC,
        right: wC,
        bottom: cC,
        left: gC
      }
    }

    function xz(CC) {
      lF(document, CC, "ends");
      const FC = (0, Vz.j)(CC);
      return lF(document, CC, FC), (0, Pz.c)(CC, {
        inGame: !1
      }), FC
    }

    function Zz(CC) {
      return "above" === xz(CC)
    }

    function Ez(CC, FC, zC, IC, wC) {
      jF(document, CC, FC, zC, IC, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === wC ? Zz(CC) : ("bag" !== wC && "inventory" !== wC && "hotbar" !== wC || (0, Sz.c)(CC), (0, Wz.n)(CC))
    }

    function Qz(CC) {
      const FC = CC.querySelector(".TouchInventoryKey.ShopKey");
      return null !== FC && "1" === getComputedStyle(FC).getPropertyValue("--touch-shop-above").trim()
    }

    function Dz(CC, FC) {
      const zC = CC.contentDocument;
      try {
        zC.open(), zC.write(az), zC.close()
      } catch {
        const zC = () => {
          const IC = CC.contentDocument;
          "about:srcdoc" === (null === IC || void 0 === IC ? void 0 : IC.URL) && "complete" === IC.readyState && (CC.removeEventListener("load", zC), FC(IC))
        };
        return CC.addEventListener("load", zC), CC.srcdoc = az, () => {
          CC.removeEventListener("load", zC)
        }
      }
      return FC(zC), () => {}
    }

    function uz(CC, FC) {
      let {
        layout: zC,
        orientation: IC,
        viewport: cC,
        replicaKey: gC,
        joystickFixed: yC,
        newHud: kC = !1,
        busy: GC
      } = FC;
      const [vC, pC] = (0, wC.useState)(null), [nC, MC] = (0, wC.useState)({
        boxes: {},
        pieces: []
      }), [NC, iC] = (0, wC.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [tC, JC] = (0, wC.useState)("ends"), [fC, UC] = (0, wC.useState)(!1), [SC, PC] = (0, wC.useState)(!1), WC = (0, wC.useCallback)((CC => {
        UC(CC), CC && PC(!0)
      }), []), VC = zC.hudLayouts[IC].hudSafe;
      (0, wC.useLayoutEffect)((() => Dz(CC.current, pC)), [CC]);
      const aC = (0, wC.useCallback)((() => {
          vC && ((0, kF.z)(vC), KF(vC), MC(Rz(vC)), iC(bz(vC, VC)))
        }), [vC, VC]),
        HC = (0, wC.useCallback)((() => {
          vC && JC(xz(vC))
        }), [vC]),
        RC = (0, wC.useRef)((() => {}));
      return RC.current = () => {
        HC(), GC() || aC()
      }, (0, wC.useLayoutEffect)((() => {
        if (vC) return LF(document, vC, (() => {
          RC.current()
        }), WC)
      }), [vC, WC]), (0, wC.useLayoutEffect)(HC, [HC, cC]), (0, wC.useLayoutEffect)((() => {
        vC && (lF(document, vC, tC), jF(document, vC, zC, IC, yC, kC), HC(), aC())
      }), [vC, zC, IC, tC, gC, yC, kC, cC, aC, HC]), (0, wC.useEffect)((() => {
        var CC;
        if (!vC) return;
        const FC = new ResizeObserver((() => {
          GC() || aC()
        }));
        for (const zC of vC.querySelectorAll(`[${dC.h}]`)) FC.observe(zC);
        return null === (CC = vC.fonts) || void 0 === CC || CC.ready.then(aC), () => {
          FC.disconnect()
        }
      }), [vC, aC, GC, gC]), {
        doc: vC,
        boxes: nC.boxes,
        pieces: nC.pieces,
        insets: NC,
        keysAbove: "above" === tC,
        ready: fC,
        settled: SC
      }
    }
    const qz = 250;

    function dz() {
      const [CC, FC] = (0, KC.d)();
      return (0, wC.useMemo)((() => ({
        width: CC,
        height: FC
      })), [CC, FC])
    }

    function hz(CC) {
      var FC;
      const {
        layout: zC,
        orientation: cC,
        selected: gC,
        onSelect: yC,
        onMove: GC,
        canMove: vC,
        actionButtons: pC,
        joystickFixed: nC,
        presence: MC,
        keyNames: NC,
        maxHeight: tC,
        apiRef: JC,
        newHud: fC
      } = CC, {
        t: UC
      } = (0, IC.D)(), SC = dz(), WC = (null !== (FC = (0, iC.f)("maxAuraLevel")) && void 0 !== FC ? FC : 0) > 0, VC = zC.hudLayouts[cC], aC = (0, wC.useRef)(null), HC = (0, wC.useRef)(null), OC = (0, wC.useRef)(null), bC = (0, wC.useRef)(null), xC = (0, wC.useRef)(null), ZC = (0, wC.useRef)(null), QC = (0, YC.e)(aC).width, uC = QC > 0 ? (0, rC.C)(QC, SC.width, SC.height, tC) : 0, qC = (0, wC.useRef)((() => !1)), hC = (0, wC.useCallback)((() => qC.current()), []), TC = `${pC}:${nC}:${WC}:${fC}`, {
        doc: BC,
        boxes: XC,
        pieces: mC,
        insets: LC,
        keysAbove: lC,
        ready: eC,
        settled: sC
      } = uz(OC, {
        layout: zC,
        orientation: cC,
        viewport: SC,
        replicaKey: TC,
        joystickFixed: nC,
        newHud: fC,
        busy: hC
      }), jC = (0, wC.useCallback)((function(CC) {
        BC && Ez(BC, CC, cC, nC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, fC)
      }), [BC, cC, nC, fC]), KC = (0, wC.useCallback)((CC => {
        if (!BC || !sC) return null;
        jC(CC);
        const FC = Zz(BC),
          zC = Iz(Rz(BC), (FC => (0, RC.G)(CC, cC, FC)[2]));
        return {
          boxes: zC,
          keysAbove: FC,
          shopAlone: Qz(BC)
        }
      }), [BC, sC, jC, cC]), oC = (0, wC.useRef)(null), CF = (0, wC.useRef)(null), FF = (0, wC.useRef)(zC);
      FF.current = zC;
      const zF = (0, wC.useCallback)((() => {
        null !== oC.current && (cancelAnimationFrame(oC.current), oC.current = null)
      }), []);
      (0, wC.useEffect)((() => zF), [zC, zF]);
      const IF = (0, wC.useRef)(-1 / 0),
        {
          lockable: wF
        } = CC,
        cF = (0, wC.useCallback)((function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (jC(CC, FC), IF.current = performance.now(), !sC || 0 === zC.hudLayouts[cC].hudLocked.length) return;
          const IC = zC;
          zF(), oC.current = requestAnimationFrame((() => {
            var zC;
            if (oC.current = null, FF.current !== IC) return;
            const wC = (null === (zC = CF.current) || void 0 === zC ? void 0 : zC.from) === IC ? CF.current.measured : KC(IC);
            wC && (CF.current = {
              from: IC,
              measured: wC
            }), jC(wC ? cz(IC, CC, cC, SC, KC, {
              canKeep: wF,
              passes: 1,
              before: wC
            }) : CC, FC)
          }))
        }), [jC, sC, zC, cC, SC, KC, wF, zF]),
        gF = fz({
          preview: (CC, FC) => {
            FC ? cF((0, RC.Nb)(zC, cC, CC, FC), CC) : (zF(), jC(zC, CC))
          },
          stageRef: HC,
          ringRef: bC,
          centreLineRef: xC,
          snapCentre: zC.hudSnapCentre,
          ready: sC,
          measure: CC => {
            const FC = BC && eC ? Rz(BC).boxes[CC] : void 0;
            return FC && (0, rC.i)(FC, SC.width, SC.height) ? FC : null
          },
          k: uC,
          viewport: SC,
          boxes: XC,
          pieces: mC,
          selected: gC,
          insets: LC,
          layout: VC,
          canMove: vC,
          onSelect: yC,
          onMove: (CC, FC, zC) => {
            zF(), GC(CC, FC, zC)
          },
          newHud: fC
        });
      (0, wC.useLayoutEffect)((() => {
        qC.current = gF.busy
      }), [gF.busy]);
      const vF = (0, wC.useRef)([]),
        pF = (0, wC.useRef)(VC.hudElements);
      (0, wC.useEffect)((() => {
        for (const wC of Object.keys(VC.hudElements)) {
          var CC, FC, zC, IC;
          (null !== (CC = null === (FC = VC.hudElements[wC]) || void 0 === FC ? void 0 : FC[2]) && void 0 !== CC ? CC : 1) > (null !== (zC = null === (IC = pF.current[wC]) || void 0 === IC ? void 0 : IC[2]) && void 0 !== zC ? zC : 1) && vC(wC) && !(0, kF.x)(wC, VC.hudElements[wC], fC) && vF.current.push(...(0, dC.F)(wC, lC, vC))
        }
        pF.current = VC.hudElements
      }), [VC.hudElements, vC, lC, fC]), (0, wC.useEffect)((() => {
        if (!eC) return;
        const CC = (0, rC.D)(SC.width, SC.height, LC);
        for (const zC of (0, dC.C)(vF.current.splice(0), XC, CC, vC)) {
          const IC = XC[zC];
          if (!IC || gF.busy() || !(0, rC.i)(IC, SC.width, SC.height)) continue;
          const wC = (0, rC.H)(IC, CC);
          if (0 !== wC.x || 0 !== wC.y) {
            var FC;
            const [CC, IC] = null !== (FC = VC.hudElements[zC]) && void 0 !== FC ? FC : [0, 0];
            GC(zC, CC + wC.x / SC.width, IC + wC.y / SC.height, !0)
          }
        }
      }), [XC, eC]), (0, wC.useImperativeHandle)(JC, (() => ({
        setScale: (CC, FC) => {
          cF((0, RC.Nb)(zC, cC, CC, {
            scale: FC
          }))
        },
        setKeyStyle: CC => {
          jC({
            ...zC,
            ...CC
          })
        },
        keepLocks: (CC, FC) => (zF(), cz(CC, FC, cC, SC, KC, {
          canKeep: wF
        })),
        setSafe: CC => {
          const FC = (0, GF.y)(CC, SC.width, SC.height, rF(null !== BC && void 0 !== BC ? BC : document));
          cF((0, RC.Sb)(zC, cC, CC)), ZC.current && (ZC.current.style.inset = FC.map((CC => CC * uC + "px")).join(" "))
        }
      })), [jC, cF, KC, zF, wF, BC, zC, cC, SC, uC]);
      const nF = (0, RC.s)(VC.hudElements),
        MF = gC ? XC[gC] : void 0,
        NF = gC ? (0, dC.w)(gC, pC, UC, NC) : "",
        iF = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        tF = gC && MF ? yF(gC, MF, NF, mC, uC, SC, iF, fC) : null,
        JF = gC ? (0, AC.f)(gC, mC, VC, fC) : [],
        fF = new Set((0, kF.t)(VC.hudElements, fC)),
        UF = JF.join(),
        SF = (0, wC.useRef)(CC.onReady);
      SF.current = CC.onReady, (0, wC.useEffect)((() => {
        var CC;
        null === (CC = SF.current) || void 0 === CC || CC.call(SF, sC)
      }), [sC]);
      const PF = (0, wC.useRef)(CC.onMeasured);
      (0, wC.useLayoutEffect)((() => {
        PF.current = CC.onMeasured
      }));
      const WF = (0, wC.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        VF = [Hz(mC), SC.width, SC.height, LC.top, LC.right, LC.bottom, LC.left, eC, TC].join("|");
      (0, wC.useEffect)((() => {
        const CC = UF ? UF.split(",") : [],
          FC = () => {
            var FC;
            null === (FC = PF.current) || void 0 === FC || FC.call(PF, XC, CC, WF.current.caps)
          };
        let zC;
        const IC = () => {
          const CC = FF.current;
          if (!BC || CC === WF.current.layout && VF === WF.current.input) return !1;
          const wC = IF.current + qz - performance.now();
          return CC === WF.current.layout && (wC > 0 || hC()) ? (zC = setTimeout((() => {
            IC() && FC()
          }), Math.max(wC, qz / 4)), !1) : (WF.current = {
            layout: CC,
            input: VF,
            caps: {
              hotbar: oF(BC, RC.m),
              cluster: Oz(BC, (0, rC.D)(SC.width, SC.height, LC), RC.m)
            }
          }, !0)
        };
        return IC(), FC(), () => {
          clearTimeout(zC)
        }
      }), [XC, UF, BC, SC, LC, VF, hC]);
      const aF = CC => ({
        left: CC.left * uC,
        top: CC.top * uC,
        width: (CC.right - CC.left) * uC,
        height: (CC.bottom - CC.top) * uC
      });
      return (0, PC.jsx)("div", {
        ref: aC,
        className: "HudPreviewBox",
        style: {
          height: SC.height * uC
        },
        children: (0, PC.jsxs)("div", {
          ref: HC,
          className: "HudPreviewStage",
          style: {
            width: SC.width * uC,
            height: SC.height * uC
          },
          children: [(0, PC.jsx)("iframe", {
            ref: OC,
            className: "HudPreviewFrame",
            title: UC("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: SC.width,
              height: SC.height,
              transform: `scale(${uC})`
            }
          }), BC && (0, EC.createPortal)((0, PC.jsx)(EF, {
            presence: MC,
            portraitPhone: (0, QF.t)(SC.width, SC.height),
            hidden: nF,
            actionButtons: pC,
            joystickFixed: nC,
            keysAbove: lC,
            auraBar: WC,
            moved: fF,
            newHud: fC
          }), BC.body), (0, PC.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...gF.handlers,
            ...Uz.d,
            children: [(0, PC.jsx)("div", {
              ref: ZC,
              className: "HudPreviewSafeZone",
              style: {
                top: LC.top * uC,
                right: LC.right * uC,
                bottom: LC.bottom * uC,
                left: LC.left * uC
              }
            }), mC.map(((CC, FC) => {
              let {
                id: zC,
                box: IC
              } = CC;
              return (0, PC.jsx)("div", {
                className: "HudPreviewHandle",
                style: aF((0, rC.n)(IC, yz / uC))
              }, `${zC}:${FC}`)
            })), VC.hudLocked.filter((CC => !(0, kF.p)(CC, fC))).map((CC => {
              const FC = XC[CC];
              return FC && (0, PC.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: FC.right * uC,
                  top: FC.top * uC
                },
                children: (0, PC.jsx)(DC.d, {
                  name: "lock"
                })
              }, CC)
            })), (0, PC.jsx)("div", {
              ref: xC,
              className: "HudPreviewCentreLine",
              style: {
                left: SC.width / 2 * uC
              }
            }), gC && MF && (0, PC.jsx)("div", {
              ref: bC,
              className: kC()("HudPreviewRing", {
                Fixed: !vC(gC),
                Overlap: JF.length > 0
              }),
              style: aF(MF),
              children: tF && (0, PC.jsx)("span", {
                className: kC()("HudPreviewRingLabel", tF),
                children: NF
              })
            })]
          })]
        })
      })
    }
    var Tz = zC(6497),
      Bz = zC(1985);
    const Xz = "hudFullScreen";

    function mz(CC) {
      const FC = (0, wC.useRef)(CC);
      FC.current = CC, (0, wC.useEffect)((() => {
        window.history.pushState({
          ...window.history.state,
          [Xz]: !0
        }, "");
        let CC = !1;
        const zC = () => {
          CC = !0, FC.current()
        };
        return window.addEventListener("popstate", zC), () => {
          var FC;
          window.removeEventListener("popstate", zC), !CC && null !== (FC = window.history.state) && void 0 !== FC && FC[Xz] && window.history.back()
        }
      }), [])
    }

    function Lz(CC) {
      let {
        onClose: FC,
        onUndo: zC,
        undoSteps: cC,
        closePopup: gC,
        children: yC,
        ...GC
      } = CC;
      const {
        t: pC
      } = (0, IC.D)(), nC = (0, wC.useRef)(null);
      (0, jC.j)("popup", nC, FC), mz(FC), (0, wC.useEffect)((() => {
        function CC(CC) {
          if ("Escape" === CC.key) {
            if (CC.stopPropagation(), CC.repeat) return;
            (null !== gC && void 0 !== gC ? gC : FC)()
          }
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), [FC, gC]);
      const [MC, NC] = (0, wC.useState)(!1), {
        onReady: iC
      } = GC, tC = (0, wC.useCallback)((CC => {
        NC(CC), null === iC || void 0 === iC || iC(CC)
      }), [iC]), JC = (0, wC.useRef)(null), fC = (0, wC.useRef)(null);
      (0, Tz.b)(JC, !MC), (0, Tz.b)(fC, !MC);
      const UC = (0, wC.useRef)(null),
        SC = (0, YC.e)(UC).height;
      return (0, EC.createPortal)((0, PC.jsxs)("div", {
        ref: nC,
        className: kC()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === GC.orientation
        }),
        children: [(0, PC.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, PC.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, PC.jsx)("div", {
              ref: JC,
              children: (0, PC.jsx)(vC.bb, {
                className: "HudEditorUndo",
                disabled: 0 === cC,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: zC,
                children: pC("hudLayout:undo")
              })
            }), (0, PC.jsx)(vC.h, {
              className: "HudEditorDone",
              onClick: FC,
              padDefaultFocus: !0,
              children: pC("hudLayout:done")
            })]
          }), (0, PC.jsx)("div", {
            ref: fC,
            className: "HudEditorScroll",
            children: yC
          })]
        }), (0, PC.jsx)("div", {
          ref: UC,
          className: "HudEditorStage",
          children: SC > 0 && (0, PC.jsx)(hz, {
            ...GC,
            maxHeight: SC,
            onReady: tC
          })
        })]
      }), (0, Bz.h)())
    }
    var lz = zC(14020);
    const ez = [{
        colour: zC(5178).e,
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
      sz = 250;

    function jz(CC) {
      let {
        colour: FC,
        previewApi: zC,
        flushRef: cC
      } = CC;
      const {
        t: gC
      } = (0, IC.D)(), [yC, kC] = (0, wC.useState)(null), GC = (0, wC.useRef)(null), vC = (0, wC.useRef)(), pC = (0, wC.useRef)(!1), nC = (0, wC.useCallback)((() => {
        clearTimeout(vC.current), null !== GC.current && ((0, RC.qb)(GC.current), GC.current = null)
      }), []);
      (0, wC.useEffect)((() => nC), [nC]);
      const MC = (0, wC.useCallback)((() => {
        nC(), kC(null)
      }), [nC]);
      return (0, wC.useImperativeHandle)(cC, (() => MC), [MC]), (0, PC.jsx)(lz.d, {
        label: gC("hudLayout:keyColour"),
        value: null !== yC && void 0 !== yC ? yC : FC,
        swatches: ez.map((CC => ({
          colour: CC.colour,
          label: gC(`hudLayout:keyColour_${CC.name}`)
        }))),
        customLabel: gC("hudLayout:keyColourCustom"),
        onChange: CC => {
          var FC;
          GC.current = CC, kC(CC), null === (FC = zC.current) || void 0 === FC || FC.setKeyStyle({
            hudKeyColour: CC
          }), clearTimeout(vC.current), vC.current = setTimeout(MC, sz), pC.current || (pC.current = !0, (0, aC.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Kz = ".HudEditorScroll",
      Yz = 150,
      rz = 1500;

    function Az(CC) {
      const FC = CC.closest(Kz);
      if (!FC) return;
      const {
        top: zC,
        bottom: IC
      } = FC.getBoundingClientRect(), wC = zC + 8, cC = IC - 8, gC = CC.getBoundingClientRect();
      gC.top < wC ? FC.scrollBy({
        top: gC.top - wC,
        behavior: "smooth"
      }) : gC.bottom > cC && FC.scrollBy({
        top: Math.min(gC.bottom - cC, gC.top - wC),
        behavior: "smooth"
      })
    }
    const oz = CC => `${Math.round(100*CC)}%`;

    function CI(CC) {
      let {
        info: FC,
        tuple: zC,
        props: wC
      } = CC;
      const {
        t: cC
      } = (0, IC.D)();
      return (0, PC.jsx)(NC.i, {
        name: cC("hudLayout:size"),
        min: RC.k,
        max: RC.i,
        step: RC.m,
        initValue: zC[2],
        disabled: wC.locked.has(FC.id),
        selectableMax: wC.scaleCaps[FC.id],
        cappedNote: cC("hudLayout:sizeCapped"),
        format: oz,
        onChange: CC => {
          wC.onScalePreview(FC.id, CC)
        },
        onChangeComplete: CC => {
          wC.onScale(FC.id, CC)
        }
      })
    }

    function FI(CC) {
      const {
        t: FC
      } = (0, IC.D)(), {
        present: zC,
        elements: cC,
        selected: gC,
        onSelect: yC,
        onHidden: GC,
        onReset: vC,
        note: pC,
        actionButtons: nC,
        keyNames: MC,
        locked: NC,
        lockable: iC,
        onLocked: tC
      } = CC, {
        rowIconsOpen: JC,
        onRowIconsOpen: fC,
        newHud: UC = !1
      } = CC, SC = (0, wC.useRef)(null), WC = null !== gC && (JC || !(0, RC.X)(gC, UC));
      return (0, wC.useEffect)((() => {
        var CC;
        const FC = gC ? null === (CC = SC.current) || void 0 === CC ? void 0 : CC.querySelector(`[data-hud-row="${gC}"]`) : null;
        if (!FC) return;
        const zC = FC.closest(Kz),
          IC = performance.now();
        let wC = null;
        const cC = () => {
            clearInterval(kC), null === zC || void 0 === zC || zC.removeEventListener("scroll", yC)
          },
          yC = () => {
            Mz() || cC()
          },
          kC = setInterval((() => {
            const CC = performance.now();
            CC - IC > rz ? cC() : Mz() ? wC = null : null === wC ? wC = CC : CC - wC >= Yz && (cC(), Az(FC))
          }), 50);
        return null === zC || void 0 === zC || zC.addEventListener("scroll", yC, {
          passive: !0
        }), cC
      }), [gC, WC]), (0, PC.jsx)("div", {
        ref: SC,
        className: "SettingBoxGroup HudElementList",
        children: (0, dC.s)(UC).filter((CC => zC.has(CC.id) && (JC || !(0, RC.X)(CC.id, UC)))).map((zC => {
          const IC = (0, RC.J)(cC, zC.id),
            wC = (0, RC.w)(cC, zC.id),
            SC = zC.id === gC,
            WC = pC(zC.id, SC);
          return (0, PC.jsxs)("div", {
            "data-hud-row": zC.id,
            className: kC()("SettingBox HudElementRow", {
              Open: SC,
              Hidden: wC,
              Child: void 0 !== zC.parent,
              Grandchild: (0, dC.r)(zC.id, UC).length > 1
            }),
            children: [(0, PC.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, PC.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": SC,
                onClick: () => {
                  yC(zC.id)
                },
                children: (0, PC.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, dC.w)(zC.id, nC, FC, MC), 1 !== IC[2] && !SC && (0, PC.jsxs)(PC.Fragment, {
                    children: [" ", (0, PC.jsx)("span", {
                      className: "HudElementRowSize",
                      children: oz(IC[2])
                    })]
                  }), " ", (0, PC.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, PC.jsx)(XC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: zC.id,
                actionButtons: nC,
                keyNames: MC,
                locked: NC.has(zC.id),
                lockable: iC(zC.id),
                onLocked: tC
              }), (0, RC._)(zC.id) && (0, PC.jsx)(mC, {
                className: "HudElementRowIcon",
                open: JC,
                name: (0, dC.w)(zC.id, nC, FC, MC),
                onToggle: fC
              }), !(0, RC._)(zC.id) && (0, PC.jsx)(TC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: zC.id,
                elements: cC,
                actionButtons: nC,
                keyNames: MC,
                onHidden: GC
              }), (0, PC.jsx)(BC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: NC.has(zC.id),
                sizeOnly: (0, kF.p)(zC.id, UC),
                id: zC.id,
                elements: cC,
                actionButtons: nC,
                keyNames: MC,
                onReset: vC
              })]
            }), SC && (0, PC.jsx)(CI, {
              info: zC,
              tuple: IC,
              props: CC
            }), WC && (0, PC.jsx)("div", {
              className: "HudElementNote",
              children: WC
            })]
          }, zC.id)
        }))
      })
    }

    function zI(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [IC, cC] = (0, wC.useState)((() => (0, RC.ib)(zC).some((FC => void 0 !== CC.hudElements[FC] || CC.hudLocked.includes(FC))))), gC = (0, wC.useCallback)((CC => {
        FC(CC), (0, RC.X)(CC, zC) && cC(!0)
      }), [FC, zC]);
      return {
        rowIconsOpen: IC,
        onRowIconsOpen: cC,
        select: gC
      }
    }

    function II() {
      const [CC, FC] = (0, wC.useState)({}), zC = (0, wC.useCallback)((CC => {
        FC((FC => [...new Set([...Object.keys(FC), ...Object.keys(CC)])].every((zC => FC[zC] === CC[zC])) ? FC : CC))
      }), []);
      return [CC, zC]
    }
    var wI = zC(7742);
    const cI = 2,
      gI = CC => {
        const FC = GF.s * ("sides" === CC ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(FC / cI) * cI)
      };

    function yI(CC, FC, zC) {
      const [IC, wC, cC, gC] = CC;
      return "sides" === FC ? [IC, zC, cC, zC] : [zC, wC, zC, gC]
    }
    const kI = [null, null, null, null],
      GI = CC => `${CC}px`;

    function vI(CC) {
      let {
        safe: FC,
        onPreview: zC,
        onCommit: cC
      } = CC;
      const {
        t: gC
      } = (0, IC.D)(), yC = (0, GF.y)(null !== FC && void 0 !== FC ? FC : kI, window.innerWidth, window.innerHeight, rF(document).map(Math.round)), kC = (0, wC.useRef)(null !== FC && void 0 !== FC ? FC : kI);
      kC.current = null !== FC && void 0 !== FC ? FC : kI;
      const GC = CC => {
        const FC = Math.min(gI(CC), "sides" === CC ? Math.max(yC[1], yC[3]) : Math.max(yC[0], yC[2]));
        return (0, PC.jsx)(NC.i, {
          name: gC("sides" === CC ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: gI(CC),
          step: cI,
          initValue: FC,
          format: GI,
          onChange: FC => {
            zC(yI(kC.current, CC, FC))
          },
          onChangeComplete: IC => {
            if (IC === FC) return void zC(kC.current);
            const wC = yI(kC.current, CC, IC);
            kC.current = wC, cC(wC), (0, aC.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: CC
            })
          }
        })
      };
      return (0, PC.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, PC.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, PC.jsx)("div", {
            children: gC("hudLayout:safeZone")
          }), (0, PC.jsx)(vC.bb, {
            active: null === FC,
            pressed: null === FC,
            onClick: () => {
              cC(null)
            },
            children: gC("hudLayout:safeZoneAuto")
          })]
        }), GC("sides"), GC("ends")]
      })
    }
    const pI = 50;

    function nI(CC, FC) {
      const zC = (0, wC.useRef)([]),
        IC = (0, wC.useRef)(CC),
        [cC, gC] = (0, wC.useState)(0),
        yC = (0, wC.useCallback)((CC => {
          CC !== IC.current && (zC.current.push(IC.current), zC.current.length > pI && zC.current.shift(), IC.current = CC, gC(zC.current.length))
        }), []);
      (0, wC.useEffect)((() => {
        yC((0, RC.p)())
      }), [CC, yC]), (0, wC.useEffect)((() => {
        zC.current = [], gC(0)
      }), [FC]);
      const kC = (0, wC.useCallback)((CC => {
        yC((0, RC.p)()), CC() && (IC.current = (0, RC.p)())
      }), [yC]);
      return {
        steps: cC,
        onUndo: (0, wC.useCallback)((() => {
          yC((0, RC.p)());
          const CC = zC.current.pop();
          gC(zC.current.length), CC && kC((() => (0, RC.Cb)(CC)))
        }), [yC, kC]),
        amend: kC
      }
    }
    const MI = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function NI(CC) {
      let {
        onClose: FC
      } = CC;
      const {
        t: zC
      } = (0, IC.D)(), cC = (0, RC.Kb)(), {
        clientEscMenuOptions: gC
      } = (0, pC.q)(["clientEscMenuOptions"]), yC = (0, OC.k)(), kC = gC.experimentalNewHud, GC = cC.hudLayouts[yC], [nC, MC] = (0, wC.useState)(null), {
        rowIconsOpen: iC,
        onRowIconsOpen: tC,
        select: JC
      } = zI(GC, MC, kC), [fC, UC] = (0, wC.useState)([]), [SC, WC] = (0, wC.useState)(null), [VC, HC] = II(), bC = (0, wC.useCallback)(((CC, FC, zC) => {
        UC(FC), HC(zC);
        const IC = Object.keys(CC);
        WC((CC => (null === CC || void 0 === CC ? void 0 : CC.size) === IC.length && IC.every((FC => CC.has(FC))) ? CC : new Set(IC)))
      }), [HC]), {
        gameState: xC
      } = (0, pC.q)(["gameState"]), [ZC] = (0, wC.useState)((() => "inGame" === xC ? (0, MF.x)(document) : MF.d)), EC = (0, wC.useRef)(null), QC = (0, wI.q)(gC.joystickMode), uC = gC.touchActionButtons, qC = (0, wC.useMemo)((() => (0, MF.t)(ZC, uC)), [ZC, uC]), hC = (0, wC.useMemo)((() => new Set((0, MF.r)(ZC, uC).map((CC => MF.f[CC])))), [ZC, uC]);
      (0, wC.useEffect)((() => {
        (0, aC.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const TC = nI(cC, yC),
        BC = (0, wC.useRef)(null),
        [XC, mC] = (0, wC.useState)(!1),
        LC = (0, wC.useCallback)((() => {
          mC(!1)
        }), []),
        lC = (0, wC.useMemo)((() => new Set(GC.hudLocked.filter((CC => !(0, kF.p)(CC, kC))))), [GC.hudLocked, kC]),
        jC = CC => {
          var FC, zC;
          const IC = (0, RC.p)(),
            wC = CC(IC);
          return (0, RC.Cb)(null !== (FC = null === (zC = EC.current) || void 0 === zC ? void 0 : zC.keepLocks(IC, wC)) && void 0 !== FC ? FC : wC)
        },
        KC = (CC, FC) => jC((zC => (0, RC.Nb)(zC, yC, CC, FC))),
        YC = CC => ("joystick" !== CC || QC) && !(0, kF.x)(CC, GC.hudElements[CC], kC),
        rC = CC => ("joystick" !== CC || QC) && !lC.has(CC) && !(0, kF.p)(CC, kC),
        AC = new Set((0, dC.s)(kC).map((CC => CC.id)).filter((CC => {
          const FC = RC.A[CC].hiddenByDefault && !(0, MF.o)(ZC, CC);
          return null === SC || SC.has(CC) || (0, RC.w)(GC.hudElements, CC) && !FC
        }))),
        oC = {
          present: AC,
          actionButtons: uC,
          keyNames: qC,
          scaleCaps: VC,
          elements: GC.hudElements,
          selected: nC,
          onSelect: JC,
          rowIconsOpen: iC,
          onRowIconsOpen: tC,
          newHud: kC,
          onScalePreview: (CC, FC) => {
            var zC;
            null === (zC = EC.current) || void 0 === zC || zC.setScale(CC, FC)
          },
          onScale: (CC, FC) => {
            KC(CC, {
              scale: FC
            }), (0, aC.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${CC}`
            })
          },
          onHidden: (CC, FC) => {
            KC(CC, {
              hidden: FC
            }), (0, aC.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${FC?"hide":"show"}:${CC}`
            })
          },
          onReset: CC => {
            KC(CC, (0, kF.p)(CC, kC) ? {
              scale: 1
            } : RC.c)
          },
          locked: lC,
          lockable: YC,
          onLocked: (CC, FC) => {
            jC((zC => (0, RC.Ob)(zC, yC, CC, FC)))
          },
          note: (CC, FC) => {
            const IC = FC && fC.length > 0 ? (0, PC.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, PC.jsx)(DC.d, {
                name: "triangle-exclamation"
              }), zC("hudLayout:overlapsNote", {
                names: (0, dC.v)(fC, uC, zC, qC)
              })]
            }) : null;
            if (FC && eC(CC, QC)) return (0, PC.jsxs)(PC.Fragment, {
              children: [IC, (0, PC.jsx)("span", {
                children: zC("hudLayout:floatingJoystickNote")
              }), (0, PC.jsx)(sC, {})]
            });
            if (IC) return IC;
            const wC = FC && lC.has(CC) ? zC("hudLayout:lockedNote") : null,
              cC = FC && hC.has(CC) ? zC("hudLayout:contextSlotNote") : null;
            if (wC || cC) return (0, PC.jsxs)(PC.Fragment, {
              children: [wC && (0, PC.jsx)("span", {
                children: wC
              }), cC && (0, PC.jsx)("span", {
                children: cC
              })]
            });
            if (FC && (0, kF.x)(CC, GC.hudElements[CC], kC) && rC(CC)) return zC("hudLayout:rowIconNote");
            const gC = (0, kF.p)(CC, kC) ? "hudLayout:menuKeyNote" : MI[CC];
            return FC && gC ? zC(gC) : (0, dC.A)(CC) && (0, RC.w)(GC.hudElements, CC) ? zC("hudLayout:inventoryHiddenNote", {
              name: (0, dC.w)(CC, uC, zC, qC)
            }) : null
          }
        };
      return (0, PC.jsxs)(Lz, {
        layout: cC,
        orientation: yC,
        selected: nC,
        onSelect: JC,
        onMove: function(CC, FC, zC) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? TC.amend((() => KC(CC, {
            dx: FC,
            dy: zC
          }))) : (KC(CC, {
            dx: FC,
            dy: zC
          }), (0, aC.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${CC}`
          }))
        },
        canMove: rC,
        actionButtons: uC,
        joystickFixed: QC,
        presence: ZC,
        keyNames: qC,
        apiRef: EC,
        onMeasured: bC,
        lockable: YC,
        newHud: kC,
        onClose: FC,
        onUndo: () => {
          var CC;
          null === (CC = BC.current) || void 0 === CC || CC.call(BC), TC.onUndo()
        },
        undoSteps: TC.steps,
        closePopup: XC ? LC : null,
        children: [(0, PC.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, PC.jsx)("div", {
            className: "HudLayoutHint",
            children: zC("hudLayout:editorHint")
          }), (0, PC.jsx)("div", {
            className: "HudLayoutOrientation",
            children: zC("landscape" === yC ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, PC.jsx)(FI, {
            ...oC
          }), (0, PC.jsx)("div", {
            className: "HudLayoutHeading",
            children: zC("hudLayout:lookHeading")
          }), (0, PC.jsx)(jz, {
            colour: cC.hudKeyColour,
            flushRef: BC,
            previewApi: EC
          }), (0, PC.jsx)(NC.i, {
            name: zC("hudLayout:opacity"),
            min: RC.e,
            max: 1,
            step: .05,
            initValue: cC.hudKeyOpacity,
            format: CC => `${Math.round(100*CC)}%`,
            circleInfoText: zC("hudLayout:opacityInfo"),
            onChange: CC => {
              var FC;
              null === (FC = EC.current) || void 0 === FC || FC.setKeyStyle({
                hudKeyOpacity: CC
              })
            },
            onChangeComplete: CC => {
              (0, RC.ub)(CC), (0, aC.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, PC.jsx)(NC.f, {
            label: zC("hudLayout:shape"),
            options: RC.P.map((CC => ({
              value: CC,
              label: zC(`hudLayout:shape_${CC}`)
            }))),
            value: cC.hudShape,
            onChange: CC => {
              jC((FC => ({
                ...FC,
                hudShape: CC
              }))), (0, aC.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: CC
              })
            }
          }), (0, PC.jsx)("div", {
            className: "HudLayoutHeading",
            children: zC("hudLayout:layoutHeading")
          }), (0, PC.jsx)(vI, {
            safe: GC.hudSafe,
            onCommit: CC => {
              jC((FC => (0, RC.Sb)(FC, yC, CC)))
            },
            onPreview: CC => {
              var FC;
              null === (FC = EC.current) || void 0 === FC || FC.setSafe(CC)
            }
          }), (0, PC.jsx)(NC.d, {
            label: zC("hudLayout:snapCentre"),
            checked: cC.hudSnapCentre,
            onClick: CC => {
              (0, RC.yb)(CC)
            },
            circleInfoText: zC("hudLayout:snapCentreInfo")
          }), (0, PC.jsx)(vC.V, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              mC(!0)
            },
            children: zC("hudLayout:resetAll")
          })]
        }), XC && (0, PC.jsx)(iI, {
          close: LC
        })]
      })
    }

    function iI(CC) {
      let {
        close: FC
      } = CC;
      return (0, EC.createPortal)((0, PC.jsx)(uC.b, {
        close: FC,
        disableExitButton: !0,
        body: (0, PC.jsx)(uC.g, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              FC(), (0, RC.eb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: FC
          }
        })
      }), (0, Bz.h)())
    }

    function tI() {
      const {
        t: CC
      } = (0, IC.D)(), [FC, zC] = (0, wC.useState)(!1), cC = (0, wC.useCallback)((() => {
        zC(!1)
      }), []);
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(QC.d, {
          icon: "arrows-up-down-left-right",
          title: CC("hudLayout:title"),
          sub: CC("hudLayout:entrySub"),
          onClick: () => {
            zC(!0)
          }
        }), FC && (0, PC.jsx)(NI, {
          onClose: cC
        })]
      })
    }

    function JI() {
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(tI, {}), (0, PC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, PC.jsx)(bC, {}), (0, PC.jsx)(VC, {}), (0, PC.jsx)(UC.c, {}), (0, PC.jsx)(ZC, {})]
        })]
      })
    }
    var fI = zC(13865),
      UI = zC(13861),
      SI = zC(2346);

    function PI() {
      const {
        t: CC
      } = (0, IC.D)(), FC = (0, fI.j)(), zC = UI.g.filter((CC => void 0 !== FC[CC])).length;
      return (0, PC.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, PC.jsxs)(HI, {
          title: CC("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [UI.g.map(((CC, zC) => (0, PC.jsx)(WI, {
            phraseKey: CC,
            number: zC + 1,
            custom: FC[CC]
          }, CC))), zC > 1 && (0, PC.jsx)(vC.V, {
            className: "QuickChatPhrasesResetAll",
            onClick: fI.d,
            children: CC("quickChat:resetAll")
          })]
        })
      })
    }

    function WI(CC) {
      let {
        phraseKey: FC,
        number: zC,
        custom: cC
      } = CC;
      const {
        t: gC
      } = (0, IC.D)(), yC = gC(FC), kC = null !== cC && void 0 !== cC ? cC : yC, pC = (0, wC.useRef)(null);
      return (0, wC.useEffect)((() => {
        const CC = pC.current;
        return () => {
          var zC;
          CC && (null !== (zC = (0, fI.c)()[FC]) && void 0 !== zC ? zC : yC) === kC && (0, fI.h)(FC, CC.value, yC)
        }
      }), [FC, yC, kC]), (0, PC.jsxs)(GC.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, PC.jsx)(SI.e, {
          domRef: pC,
          className: "QuickChatPhraseInput",
          defaultValue: kC,
          maxLength: pF.Bc,
          ariaLabel: gC("quickChat:phraseNumber", {
            number: zC
          }),
          onEnter: () => {
            var CC;
            null === (CC = pC.current) || void 0 === CC || CC.blur()
          },
          onBlur: () => {
            var CC;
            const zC = pC.current;
            zC && ((0, fI.h)(FC, zC.value, yC), zC.value = null !== (CC = (0, fI.c)()[FC]) && void 0 !== CC ? CC : yC)
          }
        }, kC), (0, PC.jsx)(vC.bb, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === cC,
          ariaLabel: gC("quickChat:resetPhrase", {
            number: zC
          }),
          onClick: () => {
            (0, fI.e)(FC)
          },
          children: (0, PC.jsx)(DC.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var VI = zC(7646);

    function aI() {
      const {
        t: CC
      } = (0, IC.D)(), {
        isTouchScreen: FC,
        clientEscMenuOptions: zC,
        gameState: gC
      } = (0, pC.q)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), yC = (0, iC.l)("ezBridging"), kC = (0, iC.l)("ezTowering"), GC = "inGame" !== gC || !0 === yC, tC = "inGame" !== gC || !0 === kC, [, JC] = (0, wC.useReducer)((CC => CC + 1), 0), UC = (0, fC.g)(), [SC, WC] = (0, wC.useState)(VI.h);
      return (0, PC.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [UC && (0, PC.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, PC.jsx)("div", {
            children: CC("controller:settingsControlsNote")
          }), (0, PC.jsx)(vC.bb, {
            onClick: () => {
              pC.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: CC("controller:settingsOpenController")
          })]
        }), (0, nC.isTouchscreen)() && !(0, nC.isMobile)() && (0, PC.jsx)(NC.d, {
          label: CC("settingsMenu:useTouchControls"),
          checked: SC,
          onClick: CC => {
            (0, VI.e)(CC), WC(CC)
          }
        }), FC && (0, PC.jsx)(JI, {}), "mouseOnly" !== (0, MC.d)() && (0, PC.jsx)(NC.i, {
          name: CC("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: zC.touchscreenSensitivity,
          onChange: CC => {
            pC.b.setClientEscMenuOptions({
              touchscreenSensitivity: CC
            })
          }
        }), !(0, nC.isMobile)() && (0, PC.jsx)(NC.i, {
          name: CC("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: zC.mouseSensitivity,
          onChange: CC => {
            pC.b.setClientEscMenuOptions({
              mouseSensitivity: CC
            })
          }
        }), (0, PC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GC && (0, PC.jsx)(NC.d, {
            label: CC("settingsMenu:ezBridging"),
            checked: zC.ezBridging,
            onClick: CC => {
              pC.b.setClientEscMenuOptions({
                ezBridging: CC
              })
            },
            circleInfoText: CC("settingsMenu:ezBridgingInfo")
          }), tC && (0, PC.jsx)(NC.d, {
            label: CC("settingsMenu:ezTowering"),
            checked: zC.ezTowering,
            onClick: CC => {
              pC.b.setClientEscMenuOptions({
                ezTowering: CC
              })
            },
            circleInfoText: CC("settingsMenu:ezToweringInfo")
          }), (0, PC.jsx)(NC.d, {
            label: CC("settingsMenu:disableBunnyHopping"),
            checked: zC.disableBunnyHopping,
            onClick: CC => {
              pC.b.setClientEscMenuOptions({
                disableBunnyHopping: CC
              })
            }
          }), (0, PC.jsx)(NC.d, {
            label: CC("settingsMenu:crouchToggle"),
            checked: zC.crouchIsToggle,
            onClick: CC => {
              pC.b.setClientEscMenuOptions({
                crouchIsToggle: CC
              })
            },
            circleInfoText: CC("settingsMenu:crouchToggleInfo")
          }), (0, PC.jsx)(NC.d, {
            label: CC("settingsMenu:hideUiToggle"),
            checked: zC.hideUiIsToggle,
            onClick: CC => {
              pC.b.setClientEscMenuOptions({
                hideUiIsToggle: CC
              })
            },
            circleInfoText: CC("settingsMenu:hideUiToggleInfo")
          })]
        }), (FC || UC) && (0, PC.jsx)(PI, {}), !(0, nC.isMobile)() && (0, PC.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, PC.jsx)("div", {
            className: "SliderText",
            children: CC("settingsMenu:keyBindings")
          }), cC.f.map((FC => (0, PC.jsx)(HI, {
            title: CC(FC.name.translationKey, FC.name.params),
            defaultOpen: cC.h.has(FC.id),
            children: FC.actions.map((CC => !zC.enableReplayMode && cC.A.has(CC) ? null : (0, PC.jsx)(RI, {
              noaAction: CC,
              forceUpdate: JC,
              clashesWith: FC.clashesWith,
              showPadGlyph: UC,
              replayModeOn: zC.enableReplayMode
            }, CC)))
          }, FC.name.translationKey))), (0, PC.jsx)(vC.V, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, cC.K)(), JC()
            },
            children: CC("controls:resetBindings")
          })]
        })]
      })
    }

    function HI(CC) {
      let {
        title: FC,
        defaultOpen: zC,
        children: IC
      } = CC;
      const [cC, gC] = (0, wC.useState)(zC);
      return (0, PC.jsxs)("div", {
        className: kC()("ControlsSection", {
          Collapsed: !cC
        }),
        children: [(0, PC.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            gC(!cC)
          },
          children: [(0, PC.jsx)("div", {
            className: "ControlsSectionTitle",
            children: FC
          }), (0, PC.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), cC && (0, PC.jsx)("div", {
          className: "ControlsSectionRows",
          children: IC
        })]
      })
    }

    function RI(CC) {
      let {
        noaAction: FC,
        forceUpdate: zC,
        clashesWith: yC,
        showPadGlyph: pC,
        replayModeOn: nC
      } = CC;
      const {
        t: MC
      } = (0, IC.D)(), NC = (0, JC.c)(FC), [iC, fC] = (0, wC.useState)(!1), [UC, SC] = (0, wC.useState)("controls:clickToEnterNewBinding"), [WC, VC] = (0, wC.useState)(null), [aC, HC] = (0, wC.useState)(null), RC = (0, wC.useRef)(null);
      (0, wC.useEffect)((() => {
        iC && RC.current && RC.current.focus()
      }), [iC]);
      const OC = cC.B[FC].filter((CC => gC.f[CC]));
      let bC = null;
      const xC = [],
        ZC = yC.flatMap((CC => {
          var FC, zC;
          return null !== (FC = null === (zC = cC.f.find((FC => FC.id === CC))) || void 0 === zC ? void 0 : zC.actions) && void 0 !== FC ? FC : []
        }));
      for (const IC of ZC) {
        const CC = !nC && cC.A.has(IC) && "replayViewerOpen" !== IC;
        if (IC === FC || CC) continue;
        const zC = cC.B[IC];
        for (const FC of zC) OC.includes(FC) && xC.push(MC(cC.C[IC].translationKey, cC.C[IC].params))
      }
      xC.length > 0 && (bC = MC("controls:sharedBindingsWarning") + " ", bC += xC.join(", "));
      const EC = () => {
          fC(!1), VC(null), SC("controls:clickToEnterNewBinding"), HC(null)
        },
        QC = () => "BindingInput_" + FC;
      return (0, PC.jsxs)(GC.d, {
        level: 3,
        surface: "panel",
        className: kC()("ControlRow", {
          WarningBorder: null !== bC
        }),
        children: [(0, PC.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, PC.jsxs)("div", {
            className: "ControlName",
            children: [MC(cC.C[FC].translationKey, cC.C[FC].params), pC && NC && (0, PC.jsx)(tC.d, {
              glyph: NC,
              className: "ControlPadGlyph"
            })]
          }), (0, PC.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, PC.jsxs)("div", {
              className: "ControlBindingsList",
              children: [OC.map((CC => (0, PC.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, PC.jsx)("div", {
                  children: (0, cC.n)(CC)
                }), (0, PC.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const IC = (0, cC.G)(FC, CC);
                    IC.isError() ? HC(IC.asError().message) : HC(null), zC()
                  },
                  children: "\xd7"
                })]
              }, CC))), !iC && (0, PC.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  fC(!0), HC(null)
                },
                children: (0, PC.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), iC && (0, PC.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, PC.jsxs)("div", {
                className: "InputContainer",
                children: [(0, PC.jsx)("div", {
                  className: "InputOverlay",
                  children: WC ? (0, cC.n)(WC) : (0, PC.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: MC(UC)
                  })
                }), (0, PC.jsx)("input", {
                  ref: RC,
                  id: QC(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: CC => {
                    if ("Escape" === CC.code) return EC(), CC.preventDefault(), void CC.stopPropagation();
                    const FC = CC.code;
                    gC.b.includes(FC) ? (HC(null), VC(FC)) : (HC("controls:keyIsReserved"), VC(null)), CC.preventDefault(), CC.stopPropagation()
                  },
                  onMouseDown: CC => {
                    const FC = "Mouse" + (CC.button + 1);
                    document.activeElement && document.activeElement.id === QC() ? gC.b.includes(FC) ? (HC(null), VC(FC)) : (HC("controls:keyIsReserved"), VC(null)) : SC("controls:enterNewBinding"), CC.stopPropagation()
                  },
                  onBlur: () => {
                    SC("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, PC.jsx)(vC.h, {
                onPointerDown: CC => {
                  CC.preventDefault()
                },
                onClick: () => {
                  (0, cC.b)(FC, WC), zC(), EC()
                },
                className: "ControlBindingAddButton",
                disabled: null === WC,
                children: MC("general:add")
              }), (0, PC.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  EC()
                },
                children: "\xd7"
              })]
            }), aC && (0, PC.jsx)("div", {
              className: "ControlBindingError",
              children: MC(aC)
            })]
          })]
        }), bC && (0, PC.jsx)("div", {
          className: "ControlRowWarning",
          children: bC
        })]
      })
    }
  },
  14017: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(81),
      wC = zC(1918),
      cC = zC(1449);
    const gC = (0, IC.forwardRef)((function(CC, FC) {
      let {
        icon: zC,
        title: IC,
        sub: gC,
        expanded: yC,
        onClick: kC
      } = CC;
      return (0, cC.jsxs)("button", {
        ref: FC,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": yC,
        onClick: kC,
        children: [(0, cC.jsx)(wC.d, {
          name: zC,
          className: "FeaturedSettingsEntryIcon"
        }), (0, cC.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, cC.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: IC
          }), (0, cC.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: gC
          })]
        }), (0, cC.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  14020: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1449);

    function gC(CC) {
      let {
        label: FC,
        value: zC,
        swatches: IC,
        customLabel: gC,
        onChange: yC
      } = CC;
      const kC = !IC.some((CC => CC.colour === zC));
      return (0, cC.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, cC.jsx)("div", {
          className: "SliderText",
          children: FC
        }), (0, cC.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": FC,
          children: [IC.map((CC => (0, cC.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": CC.colour === zC,
            "aria-label": CC.label,
            "data-pad-focusable": !0,
            className: wC()("SettingsSwatch", {
              Selected: CC.colour === zC
            }),
            style: {
              background: CC.colour
            },
            onClick: () => {
              yC(CC.colour)
            }
          }, CC.colour))), (0, cC.jsx)("label", {
            className: wC()("SettingsSwatch SettingsSwatchCustom", {
              Selected: kC
            }),
            style: kC ? {
              background: zC
            } : void 0,
            title: gC,
            "data-pad-focusable": !0,
            children: (0, cC.jsx)("input", {
              type: "color",
              "aria-label": gC,
              value: zC,
              onChange: CC => {
                yC(CC.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11421: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC,
      f: () => VC,
      i: () => fC,
      k: () => WC
    });
    var IC = zC(81),
      wC = zC(11428),
      cC = zC(7639),
      gC = zC(1889),
      yC = zC(5950),
      kC = zC(1420),
      GC = zC.n(kC),
      vC = zC(29),
      pC = zC(2229),
      nC = zC(1874),
      MC = zC(2470),
      NC = zC(11418),
      iC = zC(11454),
      tC = zC(1449);

    function JC(CC) {
      let {
        label: FC,
        onClick: zC,
        checked: IC,
        circleInfoText: wC,
        className: yC,
        disabled: kC,
        note: vC
      } = CC;
      return (0, tC.jsxs)("div", {
        "aria-disabled": kC || void 0,
        "data-pad-focusable": !0,
        className: GC()("SettingBox CheckboxContainer", {
          [yC]: yC,
          SettingBoxDisabled: kC
        }),
        onClick: () => {
          kC || zC(!IC)
        },
        children: [(0, tC.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, tC.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, tC.jsx)(cC.c, {
              className: "SettingsCheckbox",
              checked: IC,
              disabled: kC,
              onChange: () => {}
            })
          }), (0, tC.jsxs)("div", {
            className: "CheckboxText",
            children: [FC, wC && (0, tC.jsx)("span", {
              onClick: CC => CC.stopPropagation(),
              children: (0, tC.jsx)(gC.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: wC
              })
            })]
          })]
        }), vC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: vC
        })]
      })
    }

    function fC(CC) {
      let {
        name: FC,
        onChange: zC,
        min: wC,
        max: cC,
        step: yC,
        initValue: kC,
        circleInfoText: vC,
        format: pC,
        formatLabel: nC = pC,
        className: MC,
        padStep: NC,
        disabled: iC = !1,
        selectableMax: JC,
        cappedNote: fC,
        cappedNoteOnPush: UC = !1,
        note: SC,
        onChangeComplete: WC,
        labelAction: VC
      } = CC;
      const [aC, HC] = (0, IC.useState)(kC), RC = (0, IC.useRef)(kC), [OC, bC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        kC !== RC.current && bC(!1), RC.current = kC, HC(kC)
      }), [kC]), (0, IC.useEffect)((() => {
        bC(!1)
      }), [JC]);
      const xC = void 0 !== JC && JC < cC,
        ZC = xC ? {
          "--slider-selectable": (JC - wC) / (cC - wC)
        } : void 0,
        EC = xC && fC && (!UC || OC) ? fC : SC,
        QC = (0, tC.jsxs)("div", {
          className: "SliderText",
          children: [`${FC}: ${nC?nC(aC):aC}`, vC && (0, tC.jsx)(gC.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vC
          })]
        });
      return (0, tC.jsxs)("div", {
        className: GC()("SettingBox SettingsSliderDiv", {
          [MC]: MC,
          SettingBoxDisabled: iC,
          SliderCapped: xC
        }),
        style: ZC,
        children: [void 0 === VC && QC, void 0 !== VC && (0, tC.jsxs)("div", {
          className: "SliderHeader",
          children: [QC, VC]
        }), (0, tC.jsx)("div", {
          className: "SliderDiv",
          children: (0, tC.jsx)(PC, {
            value: aC,
            min: wC,
            max: cC,
            step: yC,
            onChange: CC => {
              if (xC && CC > JC && bC(!0), xC && CC >= JC && aC === JC) return;
              const FC = xC ? Math.min(CC, JC) : CC;
              xC && FC < JC && bC(!1), RC.current = FC, HC(FC), zC(FC)
            },
            onChangeComplete: WC && (() => {
              WC(RC.current)
            }),
            format: pC,
            padStep: NC,
            disabled: iC
          })
        }), EC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: EC
        })]
      })
    }
    const UC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function SC(CC) {
      var FC;
      return (null !== (FC = String(CC).split(".")[1]) && void 0 !== FC ? FC : "").length
    }

    function PC(CC) {
      let {
        value: FC,
        min: zC,
        max: cC,
        step: gC,
        onChange: yC,
        orientation: kC,
        reverse: GC,
        setIsChanging: vC,
        tooltip: pC,
        labels: nC,
        handleLabel: MC,
        format: JC,
        onChangeStart: fC,
        onChangeComplete: PC,
        padStep: WC,
        disabled: VC = !1
      } = CC;
      const aC = (0, IC.useRef)(null),
        HC = (0, IC.useRef)(null);
      (0, IC.useLayoutEffect)((() => {
        var CC, FC, zC;
        const IC = null !== (CC = null === (FC = aC.current) || void 0 === FC ? void 0 : FC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
        null === IC || void 0 === IC || IC.setAttribute("data-pad-slider", ""), null === IC || void 0 === IC || IC.setAttribute("data-pad-focusable", ""), null === IC || void 0 === IC || null === (zC = IC.querySelector(".rangeslider__handle")) || void 0 === zC || zC.setAttribute("data-pad-slider-handle", ""), HC.current = IC
      }), []), (0, IC.useLayoutEffect)((() => {
        var CC, FC;
        VC ? null === (CC = HC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (FC = HC.current) || void 0 === FC || FC.removeAttribute("aria-disabled")
      }), [VC]);
      const RC = Math.max(SC(gC), SC(zC)),
        OC = CC => {
          if (CC >= cC) return cC;
          if (CC <= zC) return zC;
          const FC = Number((Math.round((CC - zC) / gC) * gC + zC).toFixed(RC));
          return Math.min(cC, Math.max(zC, FC))
        },
        bC = (0, IC.useRef)(PC);
      bC.current = PC, (0, IC.useEffect)((() => {
        const CC = aC.current;
        if (!CC) return;
        const FC = CC => {
          var FC;
          UC.has(CC.key) && (null === (FC = bC.current) || void 0 === FC || FC.call(bC))
        };
        return CC.addEventListener("keyup", FC), () => {
          CC.removeEventListener("keyup", FC)
        }
      }), []);
      const xC = (0, IC.useRef)(null),
        ZC = (0, IC.useRef)((() => {}));
      ZC.current = () => {
        null === vC || void 0 === vC || vC(!1), null === PC || void 0 === PC || PC()
      }, (0, IC.useLayoutEffect)((() => {
        const CC = xC.current,
          FC = aC.current;
        let zC = !1;
        const IC = () => {
            CC.state.active && CC.handleEnd()
          },
          wC = CC => {
            zC = Array.from(CC.touches).some((CC => CC.target instanceof Node && FC.contains(CC.target))), "touchcancel" !== CC.type || zC || IC()
          },
          cC = () => {
            zC || document.hasFocus() || IC()
          },
          gC = CC => {
            zC || CC.buttons !== 1 << [0, 2, 1][CC.button] || IC()
          };
        return FC.addEventListener("touchstart", wC, !0), FC.addEventListener("touchend", wC, !0), FC.addEventListener("touchcancel", wC, !0), window.addEventListener("blur", cC), document.addEventListener("mousedown", gC, !0), () => {
          FC.removeEventListener("touchstart", wC, !0), FC.removeEventListener("touchend", wC, !0), FC.removeEventListener("touchcancel", wC, !0), window.removeEventListener("blur", cC), document.removeEventListener("mousedown", gC, !0), document.removeEventListener("mousemove", CC.handleDrag), document.removeEventListener("mouseup", CC.handleEnd), CC.state.active && ZC.current()
        }
      }), []);
      const EC = (0, IC.useRef)(!1);
      return (0, NC.h)(HC, {
        adjust: CC => {
          if (VC) return;
          const IC = null !== WC && void 0 !== WC ? WC : Math.max(gC, Math.round((cC - zC) / 20 / gC) * gC),
            wC = OC(FC + CC * IC * (GC ? -1 : 1));
          wC !== FC && (null === fC || void 0 === fC || fC(), yC(wC), null === PC || void 0 === PC || PC())
        },
        setFraction: CC => {
          if (VC) return;
          const IC = OC(zC + (GC ? 1 - CC : CC) * (cC - zC));
          IC !== FC && (EC.current || (EC.current = !0, null === fC || void 0 === fC || fC()), yC(IC))
        },
        endDrag: () => {
          EC.current && (EC.current = !1, null === PC || void 0 === PC || PC())
        }
      }), (0, tC.jsx)("div", {
        ref: aC,
        style: {
          display: "contents"
        },
        ...iC.d,
        children: (0, tC.jsx)(wC.b, {
          ref: xC,
          value: FC,
          min: zC,
          max: cC,
          step: gC,
          onChange: (CC, FC) => {
            if ("keydown" !== FC.type) {
              if ("mousemove" === FC.type && 0 === FC.buttons) return void xC.current.handleEnd();
              if (xC.current.state.limit <= 0) return
            }
            yC(OC(CC))
          },
          orientation: kC,
          reverse: GC,
          tooltip: pC,
          labels: nC,
          handleLabel: MC,
          format: JC,
          onChangeStart: () => {
            null === fC || void 0 === fC || fC(), null === vC || void 0 === vC || vC(!0)
          },
          onChangeComplete: () => {
            ZC.current()
          }
        })
      })
    }
    async function WC() {
      const CC = nC.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== vC.b.get("gameState") || (0, pC.q)() ? "confirm" : "cancel"
      });
      !0 === await CC.getResult() && (0, MC.reloadBloxd)()
    }

    function VC(CC) {
      let {
        label: FC,
        options: zC,
        value: IC,
        onChange: wC,
        circleInfoText: cC,
        note: kC
      } = CC;
      return (0, tC.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, tC.jsxs)("div", {
          className: "SliderText",
          children: [FC, cC && (0, tC.jsx)(gC.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cC
          })]
        }), (0, tC.jsx)(yC.d, {
          ariaLabel: FC,
          options: zC,
          value: IC,
          onChange: wC
        }), kC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: kC
        })]
      })
    }
  },
  13756: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => UC,
      e: () => fC,
      i: () => nC,
      m: () => SC,
      n: () => PC,
      r: () => NC
    });
    var IC = zC(2325),
      wC = zC(1670);
    const cC = CC => CC >= 56320 && CC <= 57343,
      gC = CC => CC >= 55296 && CC <= 56319,
      yC = (CC, FC) => FC >= 2 && cC(CC.charCodeAt(FC - 1)) && gC(CC.charCodeAt(FC - 2)) ? FC - 2 : Math.max(0, FC - 1),
      kC = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        const IC = CC.value.slice(0, CC.start),
          wC = CC.value.slice(CC.end);
        let cC = zC < 0 ? FC.length : Math.max(0, zC - IC.length - wC.length);
        cC > 0 && cC < FC.length && gC(FC.charCodeAt(cC - 1)) && cC--;
        const yC = FC.slice(0, cC),
          kC = IC.length + yC.length;
        return {
          value: IC + yC + wC,
          start: kC,
          end: kC
        }
      },
      GC = CC => {
        const FC = CC.start === CC.end ? yC(CC.value, CC.start) : CC.start;
        return {
          value: CC.value.slice(0, FC) + CC.value.slice(CC.end),
          start: FC,
          end: FC
        }
      },
      vC = (CC, FC) => {
        let zC;
        var IC, wC;
        return zC = CC.start !== CC.end ? FC < 0 ? CC.start : CC.end : FC < 0 ? yC(CC.value, CC.start) : (IC = CC.value, (wC = CC.start) + 1 < IC.length && gC(IC.charCodeAt(wC)) && cC(IC.charCodeAt(wC + 1)) ? wC + 2 : Math.min(IC.length, wC + 1)), {
          value: CC.value,
          start: zC,
          end: zC
        }
      },
      pC = ["text", "search", "url", "email", "tel", "password", "number"],
      nC = CC => !(!(0, wC.i)(CC) || CC.isContentEditable || CC.hasAttribute("data-pad-no-osk")) && (CC instanceof HTMLTextAreaElement || CC instanceof HTMLInputElement && pC.includes(CC.type)),
      MC = CC => null !== CC.selectionStart,
      NC = CC => {
        var FC, zC;
        const {
          value: IC
        } = CC;
        return {
          value: IC,
          start: null !== (FC = CC.selectionStart) && void 0 !== FC ? FC : IC.length,
          end: null !== (zC = CC.selectionEnd) && void 0 !== zC ? zC : IC.length
        }
      },
      iC = (CC, FC, zC) => {
        if (CC.readOnly) return;
        const wC = CC instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(wC, "value").set.call(CC, FC.value), MC(CC) && CC.setSelectionRange(FC.start, FC.end), (0, IC.f)(CC, new InputEvent("input", {
          bubbles: !0,
          inputType: zC
        }))
      };
    let tC = !1;
    const JC = (CC, FC) => !!document.execCommand(CC, !1, FC) || (tC || (tC = !0, console.warn(`execCommand("${CC}") failed; the on-screen keyboard is setting the value directly`)), !1),
      fC = (CC, FC) => {
        JC("insertText", FC) || iC(CC, kC(NC(CC), FC, CC.maxLength), "insertText")
      },
      UC = CC => {
        JC("delete") || iC(CC, GC(NC(CC)), "deleteContentBackward")
      },
      SC = (CC, FC) => {
        if (!MC(CC)) return;
        const zC = vC(NC(CC), FC);
        CC.setSelectionRange(zC.start, zC.end)
      },
      PC = CC => {
        MC(CC) && 0 === CC.selectionStart && 0 === CC.selectionEnd && CC.setSelectionRange(CC.value.length, CC.value.length)
      }
  },
  13964: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      h: () => cC,
      k: () => gC,
      m: () => wC,
      p: () => yC
    });
    var IC = zC(2785);
    const wC = "controllerPadShopOpen",
      cC = CC => IC.t.includes(CC),
      gC = CC => Object.values(CC).some((CC => !1 !== CC.canBuy && !CC.isRewardedAd)),
      yC = (CC, FC, zC) => {
        var IC, wC, gC, yC;
        const kC = CC.filter((CC => !cC(CC))),
          GC = null !== FC && CC.includes(FC) ? FC : null;
        return null !== GC && !cC(GC) && zC(GC) ? GC : null !== (IC = null !== (wC = null !== (gC = null !== (yC = kC.find(zC)) && void 0 !== yC ? yC : kC[0]) && void 0 !== gC ? gC : GC) && void 0 !== wC ? wC : CC[0]) && void 0 !== IC ? IC : null
      },
      kC = CC => CC.userInput || CC.isRewardedAd || "boolean" === typeof CC.isSelected ? null : JSON.stringify([CC.image, CC.cost, CC.currency, CC.amount, CC.customTitle, CC.buyButtonText, CC.description, CC.canBuy])
  },
  13994: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      g: () => vC
    });
    var IC = zC(81),
      wC = zC(1981),
      cC = zC(2739),
      gC = zC(1943),
      yC = zC(1964),
      kC = zC(1449);
    const GC = () => {
        const CC = (0, gC.t)();
        if ((0, IC.useEffect)((() => {
            (0, gC.m)()
          }), []), !CC) return null;
        const {
          ControllerCategory: FC
        } = CC;
        return (0, kC.jsx)(yC.b, {
          children: (0, kC.jsx)(FC, {})
        })
      },
      vC = () => {
        var CC;
        const FC = (0, gC.t)(),
          [, zC] = (0, IC.useReducer)((CC => CC + 1), 0);
        return (0, wC.d)(cC.b, zC), null !== (CC = null === FC || void 0 === FC ? void 0 : FC.hasActivePad()) && void 0 !== CC && CC
      }
  },
  13749: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => vC,
      C: () => OC,
      D: () => VC,
      E: () => aC,
      H: () => JC,
      K: () => GC,
      L: () => pC,
      c: () => fC,
      d: () => RC,
      e: () => WC,
      g: () => PC,
      k: () => iC,
      n: () => tC,
      r: () => MC,
      v: () => NC,
      w: () => HC
    });
    var IC = zC(37),
      wC = zC(2325),
      cC = zC(13753),
      gC = zC(13756),
      yC = zC(3391),
      kC = zC(2342);
    const GC = CC => (0, gC.i)(CC),
      vC = CC => {
        const FC = CC.getBoundingClientRect();
        return {
          x: FC.left + FC.width / 2,
          y: FC.top + FC.height / 2
        }
      },
      pC = (CC, FC, zC) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: CC.x,
        clientY: CC.y,
        screenX: CC.x,
        screenY: CC.y,
        button: FC,
        buttons: zC,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      nC = (CC, FC) => {
        (0, wC.f)(CC, FC)
      },
      MC = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const IC = 0 === zC ? 1 : 2;
        nC(CC, new PointerEvent("pointerdown", pC(FC, zC, IC))), nC(CC, new MouseEvent("mousedown", pC(FC, zC, IC)))
      },
      NC = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        nC(CC, new PointerEvent("pointerup", pC(FC, zC, 0))), nC(CC, new MouseEvent("mouseup", pC(FC, zC, 0)))
      },
      iC = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        MC(CC, FC, zC), NC(CC, FC, zC), nC(CC, 0 === zC ? new MouseEvent("click", pC(FC, 0, 0)) : new MouseEvent("contextmenu", pC(FC, 2, 0)))
      },
      tC = function(CC, FC, zC) {
        let {
          leaveBelow: IC = null,
          enterBelow: wC = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (CC !== FC) {
          if (null !== CC && void 0 !== CC && CC.isConnected) {
            const wC = {
              ...pC(zC, 0, 0),
              relatedTarget: FC
            };
            nC(CC, new PointerEvent("pointerout", wC)), nC(CC, new MouseEvent("mouseout", wC));
            const cC = CC => !!FC && CC.contains(FC) || !!IC && CC.contains(IC);
            for (let FC = CC; FC && !cC(FC); FC = FC.parentElement) nC(FC, new PointerEvent("pointerleave", {
              ...wC,
              bubbles: !1
            })), nC(FC, new MouseEvent("mouseleave", {
              ...wC,
              bubbles: !1
            }))
          }
          if (FC) {
            const IC = {
              ...pC(zC, 0, 0),
              relatedTarget: CC
            };
            nC(FC, new PointerEvent("pointerover", IC)), nC(FC, new MouseEvent("mouseover", IC));
            const cC = [],
              gC = FC => !(null === CC || void 0 === CC || !CC.isConnected) && FC.contains(CC) || !!wC && FC.contains(wC);
            for (let CC = FC; CC && !gC(CC); CC = CC.parentElement) cC.push(CC);
            for (const CC of cC.reverse()) nC(CC, new PointerEvent("pointerenter", {
              ...IC,
              bubbles: !1
            })), nC(CC, new MouseEvent("mouseenter", {
              ...IC,
              bubbles: !1
            }));
            nC(FC, new PointerEvent("pointermove", pC(zC, 0, 0))), nC(FC, new MouseEvent("mousemove", pC(zC, 0, 0)))
          }
        } else FC && (nC(FC, new PointerEvent("pointermove", pC(zC, 0, 0))), nC(FC, new MouseEvent("mousemove", pC(zC, 0, 0))))
      },
      JC = CC => {
        IC.k.sp(cC.e, CC)
      },
      fC = CC => {
        if (GC(CC)) return void JC(CC);
        const FC = CC.hasAttribute("data-pad-focusable") ? CC.querySelector("a[href]") : null,
          zC = null !== FC && void 0 !== FC ? FC : CC;
        iC(zC, vC(zC))
      },
      UC = ".Dropdown-root.is-open",
      SC = CC => {
        const FC = CC.querySelector(".Dropdown-control");
        return (0, kC.d)((() => {
          fC(FC)
        })), FC
      },
      PC = CC => {
        var FC;
        const zC = null !== (FC = CC.closest(UC)) && void 0 !== FC ? FC : CC.querySelector(UC);
        return zC ? SC(zC) : null
      },
      WC = CC => {
        for (const FC of document.querySelectorAll(UC)) FC.contains(CC) || SC(FC)
      },
      VC = CC => null !== CC.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      aC = CC => {
        const FC = CC ? document.elementFromPoint(CC.x, CC.y) : null;
        return !(null === FC || void 0 === FC || !FC.closest("[data-pad-repeat]"))
      },
      HC = CC => {
        var FC;
        return null !== (FC = [...CC.querySelectorAll("[data-pad-back]")].find(yC.p)) && void 0 !== FC ? FC : null
      },
      RC = CC => {
        const FC = HC(CC);
        return !!FC && (fC(FC), !0)
      },
      OC = CC => {
        var FC, zC, IC, wC;
        return null !== (FC = null !== (zC = null !== (IC = CC.getAttribute("data-pad-key")) && void 0 !== IC ? IC : CC.getAttribute("href")) && void 0 !== zC ? zC : null === (wC = CC.querySelector("a[href]")) || void 0 === wC ? void 0 : wC.getAttribute("href")) && void 0 !== FC ? FC : null
      }
  },
  11418: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      h: () => yC
    });
    var IC = zC(81);
    const wC = new WeakMap,
      cC = (CC, FC) => (wC.set(CC, FC), () => {
        wC.get(CC) === FC && wC.delete(CC)
      }),
      gC = CC => {
        var FC;
        const zC = CC.closest("[data-pad-slider]");
        return zC && null !== (FC = wC.get(zC)) && void 0 !== FC ? FC : null
      },
      yC = (CC, FC) => {
        const zC = (0, IC.useRef)(FC);
        zC.current = FC, (0, IC.useEffect)((() => {
          if (CC.current) return cC(CC.current, {
            adjust: CC => {
              zC.current.adjust(CC)
            },
            setFraction: CC => {
              zC.current.setFraction(CC)
            },
            endDrag: () => {
              zC.current.endDrag()
            }
          })
        }), [CC])
      }
  },
  13925: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      i: () => wC
    });
    let IC = null;

    function wC() {
      IC = performance.now()
    }

    function cC() {
      return IC
    }
  },
  14005: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      f: () => gC,
      g: () => yC,
      i: () => kC
    });
    var IC = zC(37);
    const wC = "touchSprintChanged";
    let cC = !0;

    function gC() {
      return cC
    }

    function yC(CC) {
      CC !== cC && (cC = CC, IC.k.sp(wC, CC))
    }

    function kC(CC, FC) {
      return null !== CC && null !== FC && CC > FC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
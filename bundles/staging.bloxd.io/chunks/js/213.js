export const id = 213;
export const ids = [213];
export const modules = {
  13811: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(25),
      mD = aD(1522),
      kD = aD(11157),
      TD = aD(1435);

    function vD(DD) {
      let {
        note: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), {
        clientEscMenuOptions: vD
      } = (0, cD.n)(["clientEscMenuOptions"]);
      return (0, TD.jsx)(kD.d, {
        label: aD("touchSettings:actionButtons"),
        checked: vD.touchActionButtons,
        onClick: DD => {
          cD.d.setClientEscMenuOptions({
            touchActionButtons: DD
          })
        },
        circleInfoText: aD("touchSettings:actionButtonsInfo"),
        note: ED
      })
    }
  },
  13801: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sc,
      e: () => nc
    });
    var cD = aD(1522),
      mD = aD(70),
      kD = aD(2740),
      TD = aD(2748),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(1583),
      ID = aD(2012),
      uD = aD(25),
      yD = aD(104),
      SD = aD(759),
      CD = aD(11157),
      FD = aD(4967),
      jD = aD(2753),
      VD = aD(2759),
      eD = aD(13807),
      bD = aD(13811),
      WD = aD(442),
      wD = aD(1435);
    const MD = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function AD() {
      const {
        t: DD
      } = (0, cD.H)(), {
        joystickMode: ED,
        touchSpeedCurve: aD,
        autorun: mD,
        jumpLock: kD,
        touchEdgeGuard: TD
      } = (0, uD.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(CD.g, {
          label: DD("settingsMenu:joystick"),
          options: WD.Nb.map((ED => ({
            value: ED,
            label: DD(MD[ED])
          }))),
          value: ED,
          onChange: DD => {
            uD.d.setClientEscMenuOptions({
              joystickMode: DD
            })
          },
          circleInfoText: DD("settingsMenu:joystickInfo")
        }), (0, wD.jsx)(CD.d, {
          label: DD("settingsMenu:preciseWalking"),
          checked: aD,
          onClick: DD => {
            uD.d.setClientEscMenuOptions({
              touchSpeedCurve: DD
            })
          },
          circleInfoText: DD("settingsMenu:preciseWalkingInfo")
        }), (0, wD.jsx)(CD.d, {
          label: DD("settingsMenu:autoRun"),
          checked: mD,
          onClick: DD => {
            uD.d.setClientEscMenuOptions({
              autorun: DD
            })
          },
          circleInfoText: DD("settingsMenu:autoRunInfo")
        }), (0, wD.jsx)(CD.d, {
          label: DD("settingsMenu:jumpLock"),
          checked: kD,
          onClick: DD => {
            uD.d.setClientEscMenuOptions({
              jumpLock: DD
            })
          },
          circleInfoText: DD("settingsMenu:jumpLockInfo")
        }), (0, wD.jsx)(CD.d, {
          label: DD("touchSettings:stopAtEdges"),
          checked: TD,
          onClick: DD => {
            uD.d.setClientEscMenuOptions({
              touchEdgeGuard: DD
            })
          },
          circleInfoText: DD("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var PD = aD(2040),
      ND = aD(13813),
      GD = aD(5044),
      tD = aD(5127);

    function KD() {
      const {
        t: DD
      } = (0, cD.H)(), {
        gameState: ED
      } = (0, uD.n)(["gameState"]), aD = (0, ND.m)((0, FD.l)("runningSpeed"), (0, FD.l)("walkingSpeed")), mD = !(0, GD.D)((0, tD.c)().hudElements, "sprint");
      return "inGame" !== ED || aD ? (0, wD.jsx)(CD.d, {
        label: DD("touchSettings:sprintKey"),
        checked: mD,
        onClick: DD => {
          (0, GD.ob)("sprint", !DD), (0, PD.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: DD ? "show" : "hide"
          })
        },
        circleInfoText: DD("touchSettings:sprintKeyInfo")
      }) : null
    }
    var HD = aD(13822);

    function QD() {
      const {
        t: DD
      } = (0, cD.H)(), {
        clientEscMenuOptions: ED
      } = (0, uD.n)(["clientEscMenuOptions"]);
      return (0, HD.e)() ? (0, wD.jsx)(CD.d, {
        label: DD("settingsMenu:vibration"),
        checked: ED.vibration,
        onClick: DD => {
          uD.d.setClientEscMenuOptions({
            vibration: DD
          })
        },
        circleInfoText: DD("settingsMenu:vibrationInfo")
      }) : null
    }
    var rD = aD(85),
      qD = aD(13830),
      BD = aD(1911),
      JD = aD(1877),
      RD = aD(1953),
      XD = aD(8398);

    function oD(DD) {
      let {
        className: ED,
        keepPlace: aD
      } = DD;
      return aD ? (0, wD.jsx)("div", {
        className: nD()(ED, "Placeholder")
      }) : null
    }

    function LD(DD) {
      let {
        id: ED,
        elements: aD,
        actionButtons: mD,
        keyNames: kD,
        className: TD,
        keepPlace: vD,
        onHidden: nD
      } = DD;
      const {
        t: sD
      } = (0, cD.H)();
      if (!XD.i[ED].hide) return (0, wD.jsx)(oD, {
        className: TD,
        keepPlace: vD
      });
      const uD = (0, GD.D)(aD, ED);
      return (0, wD.jsx)(ID.Y, {
        className: TD,
        ariaLabel: sD(uD ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, XD.v)(ED, mD, sD, kD)
        }),
        pressed: !uD,
        onClick: () => {
          nD(ED, !uD)
        },
        children: (0, wD.jsx)(BD.e, {
          name: uD ? "eye-slash" : "eye"
        })
      })
    }

    function xD(DD) {
      var ED, aD;
      let {
        id: mD,
        elements: kD,
        actionButtons: TD,
        keyNames: vD,
        className: nD,
        keepPlace: sD,
        onlyWhenMoved: uD,
        locked: yD,
        sizeOnly: SD = !1,
        onReset: CD
      } = DD;
      const {
        t: FD
      } = (0, cD.H)(), jD = SD ? 1 === (null !== (ED = null === (aD = kD[mD]) || void 0 === aD ? void 0 : aD[2]) && void 0 !== ED ? ED : 1) : (0, GD.X)(kD[mD]);
      return uD && jD ? (0, wD.jsx)(oD, {
        className: nD,
        keepPlace: sD
      }) : (0, wD.jsx)(ID.Y, {
        className: nD,
        disabled: jD || yD,
        ariaLabel: FD("hudLayout:resetElement", {
          name: (0, XD.v)(mD, TD, FD, vD)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: mD
        },
        onClick: DD => {
          uD && fD(DD.currentTarget), CD(mD)
        },
        children: (0, wD.jsx)(BD.e, {
          name: "rotate-left"
        })
      })
    }

    function iD(DD) {
      let {
        id: ED,
        actionButtons: aD,
        keyNames: mD,
        className: kD,
        keepPlace: TD,
        locked: vD,
        lockable: nD,
        onLocked: sD
      } = DD;
      const {
        t: uD
      } = (0, cD.H)();
      return nD || vD ? (0, wD.jsx)(ID.Y, {
        className: kD,
        ariaLabel: uD(vD ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, XD.v)(ED, aD, uD, mD)
        }),
        pressed: vD,
        active: vD,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${vD?"unlock":"lock"}:${ED}`
        },
        onClick: () => {
          sD(ED, !vD)
        },
        children: (0, wD.jsx)(BD.e, {
          name: vD ? "lock" : "lock-open"
        })
      }) : (0, wD.jsx)(oD, {
        className: kD,
        keepPlace: TD
      })
    }

    function zD(DD) {
      let {
        className: ED,
        open: aD,
        name: mD,
        onToggle: kD
      } = DD;
      const {
        t: TD
      } = (0, cD.H)();
      return (0, wD.jsx)(ID.Y, {
        className: ED,
        ariaLabel: TD(aD ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: mD
        }),
        pressed: aD,
        analyticsClick: {
          id: "hud_layout.children",
          value: aD ? "close" : "open"
        },
        onClick: () => {
          kD(!aD)
        },
        children: (0, wD.jsx)(BD.e, {
          name: aD ? "angle-up" : "angle-down"
        })
      })
    }

    function fD(DD) {
      const ED = DD.closest("[data-hud-row]"),
        aD = null === ED || void 0 === ED ? void 0 : ED.querySelector(".HudElementRowName");
      ED && aD && function(DD, ED) {
        var aD;
        DD.contains(document.activeElement) && ED.focus({
          preventScroll: !0
        }), null === (aD = (0, RD.d)()) || void 0 === aD || aD.handOverPadFocus(DD, ED)
      }(ED, aD)
    }

    function lD() {
      const {
        t: DD
      } = (0, cD.H)();
      return (0, wD.jsx)(ID.Y, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: DD => {
          fD(DD.currentTarget), uD.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: DD("hudLayout:fixJoystick")
      })
    }
    var hD = aD(1606),
      YD = aD(5815),
      UD = aD(6387),
      pD = aD(8373),
      gD = aD(8390);
    const ZD = 1.65,
      OD = .68,
      dD = 1,
      DE = 14,
      EE = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      aE = 5,
      cE = ["Above", "Below", "Left", "Right"],
      mE = (DD, ED) => DD.left <= ED.left && DD.top <= ED.top && DD.right >= ED.right && DD.bottom >= ED.bottom;
    var kE = aD(5120),
      TE = aD(5132),
      vE = aD(6820),
      nE = aD(148),
      sE = aD(2025),
      IE = aD(8386),
      uE = aD(5031);
    const yE = DD => ({
      [XD.f]: DD
    });

    function SE(DD) {
      let {
        id: ED,
        slot: aD,
        icon: cD,
        label: kD,
        hidden: TD,
        className: vD,
        face: sD
      } = DD;
      const ID = (0, mD.useRef)(null);
      return (0, mD.useLayoutEffect)((() => {
        sD && ID.current && (0, IE.l)(ID.current, sD)
      }), [sD]), (0, wD.jsxs)("div", {
        className: nD()("TouchKeyHit", `TouchSlot${aD}`, vD, {
          HudPreviewGhost: TD.has(ED)
        }),
        ...yE(ED),
        children: [sD && (0, wD.jsx)("div", {
          ref: ID,
          className: nD()("TouchKey", {
            Labelled: sD.classList.contains("Labelled")
          })
        }), !sD && (0, wD.jsxs)("div", {
          className: nD()("TouchKey", {
            Labelled: void 0 !== kD
          }),
          children: [cD && (0, wD.jsx)(BD.e, {
            name: cD
          }), void 0 !== kD && (0, wD.jsx)("span", {
            className: "TouchKeyLabel",
            children: kD
          })]
        })]
      })
    }

    function CE(DD) {
      let {
        item: ED,
        selected: aD
      } = DD;
      const cD = (0, mD.useRef)(null);
      return (0, mD.useLayoutEffect)((() => {
        cD.current && (0, IE.l)(cD.current, ED)
      }), [ED]), (0, wD.jsx)("div", {
        ref: cD,
        className: nD()("InvenItem", {
          Selected: aD
        })
      })
    }
    const FE = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function jE(DD) {
      let {
        id: ED,
        hidden: aD,
        parked: cD,
        unslotted: mD
      } = DD;
      return (0, wD.jsx)("div", {
        className: nD()("TopRightIcon", TE.q[ED], {
          HudPreviewGhost: aD.has(ED),
          [kE.d]: void 0 !== cD,
          [kE.g]: mD
        }),
        style: void 0 === cD ? void 0 : {
          "--parked": cD
        },
        children: (0, wD.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...yE(ED),
          children: (0, wD.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, wD.jsx)(BD.e, {
              name: FE[ED]
            })
          })
        })
      })
    }

    function VE(DD) {
      let {
        portraitPhone: ED,
        hidden: aD,
        moved: cD
      } = DD;
      const mD = [...GD.R].reverse(),
        kD = mD.filter((DD => aD.has(DD) && !cD.has(DD))),
        TD = (0, uE.e)();
      return (0, wD.jsx)("div", {
        className: nD()("TopRightIcons TouchInGame", {
          Column: ED
        }),
        children: mD.map((DD => {
          const ED = kD.indexOf(DD);
          return [(0, wD.jsx)(jE, {
            id: DD,
            hidden: aD,
            parked: ED < 0 ? void 0 : ED,
            unslotted: aD.has(DD) && cD.has(DD)
          }, DD), "settings" === DD && TD && (0, wD.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, wD.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, wD.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, wD.jsx)(BD.e, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function eE(DD) {
      let {
        social: ED,
        hidden: aD,
        moved: cD
      } = DD;
      const mD = GD.gb.filter((DD => ED || "social" !== DD)),
        kD = mD.filter((DD => aD.has(DD) && !cD.has(DD)));
      return (0, wD.jsx)("div", {
        className: "LeftMenuButtons",
        ...yE("menuRow"),
        children: mD.map((DD => {
          const ED = kD.indexOf(DD);
          return (0, wD.jsxs)("div", {
            className: nD()("SecondaryButton LeftMenuButton", TE.q[DD], {
              HudPreviewGhost: aD.has(DD),
              [kE.d]: ED >= 0
            }),
            style: ED < 0 ? void 0 : {
              "--parked": ED
            },
            ...yE(DD),
            children: ["settings" === DD && (0, wD.jsx)(sE.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== DD && (0, wD.jsx)(BD.e, {
              name: FE[DD]
            })]
          }, DD)
        }))
      })
    }

    function bE() {
      return (0, wD.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, wD.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, wD.jsx)("div", {
            className: "SocialBar",
            children: (0, wD.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, wD.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, wD.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, wD.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, wD.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wD.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wD.jsx)(BD.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, wD.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, wD.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, wD.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, wD.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wD.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wD.jsx)(BD.e, {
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
    const WE = [{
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

    function wE(DD) {
      let {
        ghost: ED
      } = DD;
      const {
        t: aD
      } = (0, cD.H)();
      return (0, wD.jsx)("div", {
        className: nD()("EffectInfosWrapper", {
          HudPreviewGhost: ED
        }),
        ...yE("effects"),
        children: WE.map((DD => {
          let {
            icon: ED,
            labelKey: cD,
            level: mD,
            leftMs: kD
          } = DD;
          return (0, wD.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, wD.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, wD.jsx)(BD.e, {
                name: ED
              })
            }), (0, wD.jsxs)("div", {
              className: nD()("EffectInfoRightSide", {
                Untimed: null === kD
              }),
              children: [(0, wD.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, wD.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: aD(cD)
                }), mD > 1 && (0, wD.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, nE.F)(mD)
                })]
              }), null !== kD && (0, wD.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, nE.W)(kD)
              })]
            })]
          }, cD)
        }))
      })
    }
    var ME = aD(7628),
      AE = aD(7400);
    const PE = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      NE = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      GE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      tE = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function KE(DD) {
      let {
        presence: ED,
        portraitPhone: aD,
        hidden: mD,
        actionButtons: kD,
        joystickFixed: TD,
        keysAbove: vD,
        auraBar: ID,
        moved: uD,
        newHud: SD = !1
      } = DD;
      const {
        t: CD
      } = (0, cD.H)(), {
        faces: FD,
        items: jD
      } = ED, VD = DD => ({
        HudPreviewGhost: (0, XD.H)(DD, SD).some((DD => mD.has(DD)))
      }), eD = (0, wD.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, wD.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, wD.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, wD.jsx)("div", {
          className: "InGameHeaderGameName",
          children: CD("hudLayout:previewGameName")
        })]
      });
      return (0, wD.jsxs)("div", {
        className: nD()("InGameUi HudPreviewInGameUi", {
          [ME.d]: SD
        }),
        children: [SD && (0, wD.jsxs)("div", {
          className: AE.m,
          children: [eD, (0, wD.jsx)(eE, {
            social: yD.featureFlags.useSocialFeatures,
            hidden: mD,
            moved: uD
          })]
        }), !SD && (0, wD.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: eD
        }), (0, wD.jsx)("div", {
          className: "TopLeftElements",
          children: (0, wD.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, wD.jsxs)("div", {
              className: nD()("Chat", {
                MinTouchText: SD
              }),
              children: [(0, wD.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [CD("hudLayout:previewChatLine"), CD("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), CD("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((DD => (0, wD.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, wD.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, wD.jsx)("div", {
                      className: "IndividualText",
                      children: DD
                    })
                  })
                }, DD)))
              }), !SD && (0, wD.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, wD.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: nD()("ChatIconWrapper SmallTextLight", VD("chat")),
                  ...yE("chat"),
                  children: (0, wD.jsx)(BD.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, wD.jsx)("div", {
                  className: "QuickChat",
                  children: (0, wD.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: nD()("QuickChatIconWrapper SmallTextLight", VD("quickChat")),
                    ...yE("quickChat"),
                    children: (0, wD.jsx)(BD.e, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !SD && (0, wD.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, wD.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, wD.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, wD.jsx)("div", {
                className: "TopRightIconsContainer",
                ...yE("menu"),
                children: (0, wD.jsx)(VE, {
                  portraitPhone: aD,
                  hidden: mD,
                  moved: uD
                })
              })
            }), yD.featureFlags.useSocialFeatures && (0, wD.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, wD.jsx)(bE, {})
            })]
          })
        }), (0, wD.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, wD.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, wD.jsxs)("div", {
            className: "TouchInteractKey",
            ...yE("interact"),
            children: [(0, wD.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, wD.jsx)(BD.e, {
                name: "hand-back-point-up"
              })
            }), (0, wD.jsx)("div", {
              children: CD("hudLayout:previewInteract")
            })]
          })
        }), (0, wD.jsx)("div", {
          className: "BottomCentre",
          children: (0, wD.jsxs)("div", {
            className: "BottomElements",
            children: [(0, wD.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, wD.jsx)(wE, {
                ghost: mD.has("effects")
              })
            }), (0, wD.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, wD.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...yE("hotbar"),
                children: (0, wD.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, wD.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, wD.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, wD.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, wD.jsx)(BD.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), ID && (0, wD.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, wD.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, wD.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vE.d)("glint"),
                    alt: ""
                  }), (0, wD.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, wD.jsx)(sD.c, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, wD.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, wD.jsx)("div", {
                className: "HotBarRow",
                children: (0, wD.jsx)("div", {
                  className: nD()("HotBarContainer Touch", {
                    KeysAbove: vD
                  }),
                  children: (0, wD.jsxs)("div", {
                    className: "HotBar",
                    ...yE("hotbar"),
                    children: [(0, wD.jsxs)("div", {
                      className: nD()("TouchInventoryKeys", {
                        NoAuraBar: !ID
                      }),
                      children: [(0, wD.jsx)("div", {
                        className: nD()("TouchInventoryKey ShopKey", VD("shop"), {
                          Hidden: !ED.shop
                        }),
                        ...yE("shop"),
                        children: (0, wD.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wD.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wD.jsx)(BD.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, wD.jsx)("div", {
                        className: nD()("TouchInventoryKey BagKey", VD("bag"), {
                          Hidden: !ED.bag
                        }),
                        ...yE("bag"),
                        children: (0, wD.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wD.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wD.jsx)(BD.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, wD.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== jD && jD.map(((DD, ED) => (0, wD.jsx)(CE, {
                        item: DD,
                        selected: DD.classList.contains("Selected")
                      }, ED))), null === jD && GE.map((DD => {
                        const ED = tE[DD];
                        return (0, wD.jsx)("div", {
                          className: nD()("InvenItem", {
                            Selected: 0 === DD
                          }),
                          children: ED && (0, wD.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, wD.jsx)(BD.e, {
                              name: ED
                            })
                          })
                        }, DD)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, wD.jsx)("div", {
              className: "BottomRightElements",
              children: (0, wD.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== FD && IE.g.map((DD => {
                  const ED = FD[DD];
                  return !ED && "U" === DD && kD && FD.A ? (0, wD.jsx)(SE, {
                    id: "use",
                    slot: DD,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: mD
                  }, DD) : ED && (0, wD.jsx)(SE, {
                    id: IE.f[DD],
                    slot: DD,
                    face: ED,
                    className: PE[DD],
                    hidden: mD
                  }, DD)
                })), (0, IE.n)(ED, kD).map((DD => (0, wD.jsx)(SE, {
                  id: IE.f[DD],
                  slot: DD,
                  icon: NE[DD].icon,
                  label: CD(NE[DD].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: mD
                }, DD))), null === FD && (0, wD.jsxs)(wD.Fragment, {
                  children: [(0, wD.jsx)(SE, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: mD
                  }), (0, wD.jsx)(SE, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: mD
                  }), kD && (0, wD.jsxs)(wD.Fragment, {
                    children: [(0, wD.jsx)(SE, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: mD
                    }), (0, wD.jsx)(SE, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: mD
                    })]
                  }), (0, IE.j)(kD).map((DD => (0, wD.jsx)(SE, {
                    id: IE.f[DD],
                    slot: DD,
                    icon: NE[DD].icon,
                    label: CD(NE[DD].labelKey),
                    hidden: mD
                  }, DD))), (0, wD.jsx)(SE, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: mD
                  }), (0, wD.jsx)(SE, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: mD
                  }), (0, wD.jsx)(SE, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: mD
                  })]
                })]
              })
            })]
          })
        }), (0, wD.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, wD.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, wD.jsxs)("div", {
              className: nD()("Joystick Resting HudPreviewJoystick", {
                Floating: !TD
              }),
              ...yE("joystick"),
              children: [(0, wD.jsx)("div", {
                className: "JoystickBase"
              }), (0, wD.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ED.sprint && (0, wD.jsx)("div", {
            className: nD()("TouchSprintHit", VD("sprint"), {
              AtHome: !TD
            }),
            ...yE("sprint"),
            children: (0, wD.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, wD.jsx)(BD.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var HE = aD(1450),
      QE = aD(7625),
      rE = aD(7631);
    const qE = "HudPreviewDoc",
      BE = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      JE = new Set([qE, ...Object.values(BE), ...Object.values(rE.c)]),
      RE = new Set(GD.I.map(TE.y)),
      XE = new Set(TE.j),
      oE = 'style, link[rel="stylesheet"]';

    function LE(DD, ED, aD, cD) {
      const mD = new Map,
        kD = new Set,
        TD = new URL(DD.baseURI).origin,
        vD = ED => {
          var aD;
          if ("LINK" !== ED.nodeName) return !0;
          const cD = null === (aD = ED.getAttribute("href")) || void 0 === aD ? void 0 : aD.trim();
          if (!cD) return !1;
          try {
            return new URL(cD, DD.baseURI).origin === TD
          } catch {
            return !1
          }
        };
      let nD = null;
      const sD = () => {
          nD !== (0 === kD.size) && (nD = 0 === kD.size, null === cD || void 0 === cD || cD(nD))
        },
        ID = DD => {
          const ED = DD.cloneNode(!0);
          if ("LINK" === ED.tagName) {
            kD.add(ED);
            const DD = () => {
              kD.delete(ED), sD()
            };
            ED.addEventListener("load", DD), ED.addEventListener("error", DD), aD && ED.addEventListener("load", aD)
          }
          return ED
        },
        uD = () => {
          const cD = function(DD) {
              const ED = [...DD.body.children].filter((DD => DD.matches(oE)));
              return [...DD.head.querySelectorAll(oE), ...ED]
            }(DD).filter(vD),
            TD = new Set(cD);
          for (const [DD, ED] of mD) TD.has(DD) || (ED.remove(), mD.delete(DD), kD.delete(ED));
          let nD = null;
          for (let DD = cD.length - 1; DD >= 0; DD--) {
            const kD = cD[DD];
            let TD = mD.get(kD);
            TD ? "STYLE" === kD.tagName && TD.textContent !== kD.textContent && (TD.textContent = kD.textContent, null === aD || void 0 === aD || aD()) : (TD = ID(kD), mD.set(kD, TD), ED.head.insertBefore(TD, nD)), nD = TD
          }
          sD()
        };
      uD();
      const yD = new MutationObserver(uD);
      return yD.observe(DD.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), yD.observe(DD.body, {
        childList: !0
      }), () => {
        yD.disconnect()
      }
    }

    function xE(DD, ED, aD) {
      const cD = [...DD.documentElement.classList].filter((DD => !JE.has(DD) && !XE.has(DD))),
        mD = [...ED.documentElement.classList].filter((DD => XE.has(DD))),
        kD = [qE, BE.hotbar, BE.hasShop, BE.hasBag, ...Object.values(rE.c)];
      "above" === aD ? kD.push(BE.keysAbove) : "bagOnly" === aD && kD.push(BE.bagOnly), ED.documentElement.className = [...cD, ...kD, ...mD].join(" ")
    }
    const iE = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      zE = Object.values(rE.e);

    function fE(DD, ED, aD, cD, mD) {
      let kD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const TD = (0, GD.L)(aD, cD, "joystick"),
        vD = (0, TE.z)((0, TE.R)(aD, cD, mD), cD),
        nD = vD.classes.filter((DD => !RE.has(DD))),
        sD = ED.documentElement,
        ID = aD.hudLayouts[cD].hudSafe,
        uD = (0, TE.F)(ID, window.innerWidth, window.innerHeight, lE(), ID ? (0, TE.V)(ED) : 0);
      (0, TE.X)({
        ...vD,
        classes: nD
      }, {
        vars: sD,
        safe: sD,
        classes: sD
      }), sD.style.setProperty("--preview-joystick-shift-left", `${uD[3]}px`), sD.style.setProperty("--preview-joystick-shift-bottom", `${uD[2]}px`), sD.style.setProperty("--preview-joystick-scale", String(TD[2])), (0, QE.g)(sD, ED, aD, cD, kD);
      for (const yD of iE) sD.style.setProperty(yD, DD.documentElement.style.getPropertyValue(yD) || "0px");
      for (const yD of zE) sD.style.setProperty(yD, DD.documentElement.style.getPropertyValue(yD))
    }

    function lE() {
      return (0, TE.O)(uD.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function hE(DD) {
      return (0, TE.t)(lE(), (0, TE.V)(DD))
    }

    function YE(DD, ED, aD) {
      const cD = DD.documentElement.style,
        mD = (0, TE.K)(ED),
        kD = cD.getPropertyValue(mD);
      try {
        return aD((DD => {
          cD.setProperty(mD, String(DD))
        }))
      } finally {
        "" === kD ? cD.removeProperty(mD) : cD.setProperty(mD, kD)
      }
    }

    function UE(DD, ED) {
      const [aD, cD] = YE(DD, "hotbar", (ED => {
        const aD = aD => {
          var cD, mD;
          return ED(aD), null !== (cD = null === (mD = DD.querySelector(".HotBarGameItemsContainer")) || void 0 === mD ? void 0 : mD.getBoundingClientRect().width) && void 0 !== cD ? cD : 0
        };
        return [aD(1), aD(GD.k)]
      }));
      return aD <= 0 ? GD.k : Math.min(GD.k, Math.max(1, Math.floor(cD / aD / ED + 1e-6) * ED))
    }
    const pE = 3,
      gE = .5,
      ZE = DD => DD.right - DD.left;
    const OE = (DD, ED) => Math.abs((0, pD.d)(DD).x - (0, pD.d)(ED).x) + Math.abs((0, pD.d)(DD).y - (0, pD.d)(ED).y) + Math.abs(ZE(DD) - ZE(ED));

    function dE(DD, ED, aD, cD, mD) {
      let {
        canKeep: kD = () => !0,
        passes: TD = pE,
        before: vD
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const nD = ED.hudLayouts[aD].hudLocked.filter(kD);
      if (0 === nD.length) return ED;
      const sD = [...XD.d].filter((cD => !nD.includes(cD) && (0, GD.L)(DD, aD, cD).join() === (0, GD.L)(ED, aD, cD).join())),
        ID = DD => {
          const ED = (0, pD.T)(sD.flatMap((ED => DD[ED] ? [DD[ED]] : [])));
          return {
            ...DD,
            cluster: null !== ED && void 0 !== ED ? ED : void 0
          }
        };
      let uD = null;
      const yD = DD => {
          uD = DD;
          const ED = mD(DD);
          return ED && {
            ...ED,
            boxes: ID(ED.boxes)
          }
        },
        SD = vD ? {
          ...vD,
          boxes: ID(vD.boxes)
        } : yD(DD),
        CD = SD && yD(ED);
      if (!SD || !CD) return ED;
      const FD = SD.boxes;
      let jD = CD.boxes;
      const VD = SD.keysAbove !== CD.keysAbove,
        eD = VD || Boolean(SD.shopAlone) !== Boolean(CD.shopAlone),
        bD = new Set(nD.filter((DD => !(0, XD.x)(DD) || !("bag" === DD ? VD : eD))));
      let WD = ED;
      for (let AD = 0; AD < TD && bD.size > 0; AD++) {
        var wD, MD;
        const DD = new Map;
        for (const ED of bD) {
          const mD = FD[ED],
            kD = jD[ED],
            TD = mD && kD ? Da((0, GD.L)(WD, aD, ED), mD, kD, cD) : null;
          TD ? DD.set(ED, TD) : bD.delete(ED)
        }
        if (0 === DD.size) break;
        let mD = WD;
        for (const [ED, cD] of DD) mD = (0, GD.Bb)(mD, aD, ED, cD);
        const kD = null === (wD = yD(mD)) || void 0 === wD ? void 0 : wD.boxes;
        if (!kD) return ED;
        let TD = WD;
        for (const [ED, cD] of DD) {
          const DD = kD[ED];
          DD && OE(FD[ED], DD) < OE(FD[ED], jD[ED]) - gE ? TD = (0, GD.Bb)(TD, aD, ED, cD) : bD.delete(ED)
        }
        if (TD === WD) break;
        const vD = [...DD.keys()].every((DD => bD.has(DD)));
        WD = vD ? mD : TD;
        const nD = vD ? kD : null === (MD = yD(WD)) || void 0 === MD ? void 0 : MD.boxes;
        if (!nD) return ED;
        jD = nD
      }
      return uD !== WD && mD(WD), WD
    }

    function Da(DD, ED, aD, cD) {
      let [mD, kD, TD] = DD;
      const vD = {};
      ZE(aD) > 0 && Math.abs(ZE(ED) - ZE(aD)) > gE && (vD.scale = Math.max(GD.n, Math.min(GD.k, TD * ZE(ED) / ZE(aD))));
      const nD = (0, pD.d)(ED).x - (0, pD.d)(aD).x,
        sD = (0, pD.d)(ED).y - (0, pD.d)(aD).y;
      return (Math.abs(nD) > gE || Math.abs(sD) > gE) && (vD.dx = mD + nD / cD.width, vD.dy = kD + sD / cD.height), void 0 === vD.scale && void 0 === vD.dx ? null : vD
    }
    const Ea = 40,
      aa = 5,
      ca = 6,
      ma = Ea / 2,
      ka = 8;
    let Ta = 0;

    function va() {
      return Ta > 0
    }
    const na = DD => 0 === DD.dx && 0 === DD.dy,
      sa = .001,
      Ia = DD => Math.abs(DD.dx) >= 5e-4 || Math.abs(DD.dy) >= 5e-4 ? DD : {
        dx: DD.dx,
        dy: DD.dy < 0 ? -.001 : sa
      };

    function ua(DD) {
      let {
        preview: ED,
        stageRef: aD,
        ringRef: cD,
        centreLineRef: kD,
        snapCentre: TD,
        ready: vD,
        measure: nD,
        k: sD,
        viewport: ID,
        boxes: uD,
        pieces: yD,
        selected: SD,
        insets: CD,
        layout: FD,
        canMove: jD,
        onSelect: VD,
        onMove: eD,
        newHud: bD = !1
      } = DD;
      const WD = (0, mD.useRef)(null),
        wD = (0, mD.useCallback)((() => null !== WD.current), []),
        MD = (DD, ED) => {
          if (!ED) return null;
          const aD = (0, pD.d)(DD.origin),
            cD = (0, pD.d)(ED),
            mD = (DD.to.dx - DD.from.dx) * ID.width,
            kD = (DD.to.dy - DD.from.dy) * ID.height,
            TD = ED.right - ED.left,
            vD = ED.bottom - ED.top;
          return {
            skew: {
              x: cD.x - aD.x - mD,
              y: cD.y - aD.y - kD
            },
            box: {
              left: aD.x - TD / 2,
              top: aD.y - vD / 2,
              right: aD.x + TD / 2,
              bottom: aD.y + vD / 2
            }
          }
        },
        AD = (DD, aD) => {
          var mD;
          const TD = WD.current;
          if (!TD || TD.pointerId !== DD.pointerId) return;
          WD.current = null, null === (mD = kD.current) || void 0 === mD || mD.classList.remove("Shown", "Snapped");
          const vD = cD.current;
          if (vD && null !== TD.ringStyle && vD.setAttribute("style", TD.ringStyle), aD && TD.moved) {
            const DD = na(TD.to) ? null : nD(TD.id),
              ED = DD ? (0, pD.S)(DD, (0, pD.P)(ID.width, ID.height, CD)) : {
                x: 0,
                y: 0
              },
              aD = {
                dx: TD.to.dx + ED.x / ID.width,
                dy: TD.to.dy + ED.y / ID.height
              },
              cD = na(TD.to) ? aD : Ia(aD);
            eD(TD.id, cD.dx, cD.dy)
          } else ED(TD.id, null), aD && TD.tapPick && VD(TD.tapPick)
        };
      return {
        busy: wD,
        handlers: {
          onPointerDown: DD => {
            var ED;
            if (!vD || WD.current || !DD.target.closest(".HudPreviewHandle")) return;
            const cD = aD.current.getBoundingClientRect(),
              mD = {
                x: (DD.clientX - cD.left) / sD,
                y: (DD.clientY - cD.top) / sD
              },
              kD = (0, pD.J)(mD, yD, Ea / sD),
              TD = null !== SD ? XD.m.get(SD) : void 0,
              nD = void 0 !== TD && null !== (0, pD.J)(mD, yD.filter((DD => {
                let {
                  id: ED
                } = DD;
                return TD.has(ED)
              })), Ea / sD),
              ID = null !== SD && (0, GD.cb)(SD) ? uD[SD] : void 0,
              CD = void 0 !== ID && (0, pD.f)(ID, mD) && (kD === SD || null !== kD && (0, kE.v)(kD, FD.hudElements[kD], bD)),
              eD = nD || CD ? SD : null,
              wD = null !== eD,
              MD = null !== eD && void 0 !== eD ? eD : kD;
            if (!MD) return;
            if (function(DD) {
                Ta++;
                const ED = aD => {
                  aD.pointerId === DD && (Ta = Math.max(0, Ta - 1), window.removeEventListener("pointerup", ED, !0), window.removeEventListener("pointercancel", ED, !0))
                };
                window.addEventListener("pointerup", ED, !0), window.addEventListener("pointercancel", ED, !0)
              }(DD.pointerId), !jD(MD)) return void VD(wD && kD ? kD : MD);
            VD(MD);
            const [AD, PD] = null !== (ED = FD.hudElements[MD]) && void 0 !== ED ? ED : [0, 0], ND = {
              dx: AD,
              dy: PD
            }, tD = {
              skew: {
                x: 0,
                y: 0
              },
              box: uD[MD]
            };
            WD.current = {
              id: MD,
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startY: DD.clientY,
              origin: uD[MD],
              from: ND,
              to: ND,
              moved: !1,
              home: na(ND) ? {
                centre: (0, pD.d)(uD[MD]),
                anchor: tD
              } : null,
              away: na(ND) ? null : tD,
              anchor: tD,
              ringStyle: null,
              tapPick: wD ? kD : null
            }, DD.currentTarget.setPointerCapture(DD.pointerId)
          },
          onPointerMove: DD => {
            const aD = WD.current;
            if (!aD || aD.pointerId !== DD.pointerId) return;
            const mD = DD.clientX - aD.startX,
              vD = DD.clientY - aD.startY;
            if (!aD.moved && Math.hypot(mD, vD) < aa) return;
            const uD = !aD.moved;
            var yD, SD;
            (aD.moved = !0, uD) && (aD.ringStyle = null !== (yD = null === (SD = cD.current) || void 0 === SD ? void 0 : SD.getAttribute("style")) && void 0 !== yD ? yD : null);
            const FD = (0, pD.P)(ID.width, ID.height, CD);
            if (!aD.home) {
              var jD;
              aD.to = {
                dx: 0,
                dy: 0
              }, ED(aD.id, aD.to);
              const DD = nD(aD.id),
                cD = null !== (jD = MD(aD, DD)) && void 0 !== jD ? jD : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: aD.origin
                },
                mD = (0, pD.d)(aD.origin);
              aD.home = {
                centre: DD ? (0, pD.d)(DD) : {
                  x: mD.x - aD.from.dx * ID.width,
                  y: mD.y - aD.from.dy * ID.height
                },
                anchor: cD
              }
            }
            const VD = aD.home;
            let eD = !1;
            const wD = DD => {
                eD = !1;
                let cD = (0, pD.t)(DD.box, mD / sD, vD / sD, FD);
                const kD = ID.width / 2;
                if (TD && Math.abs((0, pD.d)(aD.origin).x + cD.x - kD) <= ka / sD) {
                  const ED = kD - (0, pD.d)(aD.origin).x,
                    mD = (0, pD.t)(DD.box, ED, cD.y, FD);
                  eD = Math.abs(mD.x - ED) < .01, eD && (cD = mD)
                }
                const nD = (0, pD.E)(aD.from, cD.x - DD.skew.x, cD.y - DD.skew.y, ID.width, ID.height);
                aD.to = Ia(nD), aD.anchor = DD, ED(aD.id, aD.to)
              },
              AD = (0, pD.t)(VD.anchor.box, mD / sD, vD / sD, FD),
              PD = kD.current,
              ND = (0, pD.d)(aD.origin),
              tD = ((0, GD.bb)(aD.id, bD) ? ma : ca) / sD;
            if (Math.abs(ND.x + AD.x - VD.centre.x) <= tD && Math.abs(ND.y + AD.y - VD.centre.y) <= tD) aD.to = {
              dx: 0,
              dy: 0
            }, aD.anchor = VD.anchor, eD = TD && Math.abs(VD.centre.x - ID.width / 2) < 1, ED(aD.id, aD.to);
            else if (aD.away) wD(aD.away);
            else {
              var KD;
              wD(VD.anchor), aD.away = null !== (KD = MD(aD, nD(aD.id))) && void 0 !== KD ? KD : VD.anchor, wD(aD.away)
            }
            null === PD || void 0 === PD || PD.classList.add("Shown"), null === PD || void 0 === PD || PD.classList.toggle("Snapped", eD), (DD => {
              const ED = cD.current;
              if (ED) {
                const {
                  skew: aD,
                  box: cD
                } = DD.anchor;
                ED.style.left = cD.left * sD + "px", ED.style.top = cD.top * sD + "px", ED.style.width = (cD.right - cD.left) * sD + "px", ED.style.height = (cD.bottom - cD.top) * sD + "px", ED.style.translate = `${((DD.to.dx-DD.from.dx)*ID.width+aD.x)*sD}px ${((DD.to.dy-DD.from.dy)*ID.height+aD.y)*sD}px`
              }
            })(aD)
          },
          onPointerUp: DD => {
            AD(DD, !0)
          },
          onPointerCancel: DD => {
            AD(DD, !1)
          }
        }
      }
    }
    var ya = aD(11187),
      Sa = aD(8414),
      Ca = aD(8366),
      Fa = aD(8419),
      ja = aD(8422);
    const Va = "<!DOCTYPE html><html><head></head><body></body></html>";

    function ea(DD) {
      return DD.map((DD => {
        let {
          id: ED,
          box: aD
        } = DD;
        return `${ED}:${aD.left},${aD.top},${aD.right},${aD.bottom}`
      })).join(";")
    }

    function ba(DD) {
      const ED = [],
        aD = ED => (0, GD.bb)(ED) && !DD.documentElement.classList.contains((0, TE.D)(ED));
      for (const vD of DD.querySelectorAll(`[${XD.f}]`)) {
        if (vD.matches(".TouchInventoryKey.Hidden")) continue;
        const DD = aD(vD.getAttribute(XD.f)) ? vD.querySelector(".ScaleOnHover") : null,
          cD = (null !== DD && void 0 !== DD ? DD : vD).getBoundingClientRect();
        (cD.width > 0 || cD.height > 0) && ED.push({
          id: vD.getAttribute(XD.f),
          box: (0, pD.j)(cD)
        })
      }
      const cD = DD => (0, pD.T)(ED.filter((ED => {
          let {
            id: aD
          } = ED;
          return DD(aD)
        })).map((DD => {
          let {
            box: ED
          } = DD;
          return ED
        }))),
        mD = {};
      for (const vD of new Set(ED.map((DD => DD.id)))) mD[vD] = cD((DD => DD === vD));
      for (const [vD, nD] of XD.m) {
        const DD = cD((DD => nD.has(DD)));
        DD && (mD[vD] = DD)
      }
      const kD = DD.querySelector(".TouchInventoryKeys"),
        TD = kD ? (0, pD.j)(kD.getBoundingClientRect()) : null;
      return {
        boxes: mD,
        pieces: ED,
        pairHome: TD
      }
    }

    function Wa(DD, ED, aD) {
      const cD = ED.right - ED.left,
        mD = ED.bottom - ED.top;
      return YE(DD, "cluster", (ED => {
        const kD = aD => {
            ED(aD);
            const cD = [...DD.querySelectorAll(`[${XD.f}]:not(.HudPreviewGhost)`)].filter((DD => XD.d.has(DD.getAttribute(XD.f)))).map((DD => (0, pD.j)(DD.getBoundingClientRect()))),
              mD = (0, pD.T)(cD);
            return mD ? {
              w: mD.right - mD.left,
              h: mD.bottom - mD.top
            } : null
          },
          TD = DD => !DD || DD.w <= cD && DD.h <= mD,
          vD = kD(1),
          nD = kD(GD.k);
        if (!vD || TD(nD)) return GD.k;
        const sD = (DD, ED, aD) => ED > DD ? 1 + (aD - DD) * (GD.k - 1) / (ED - DD) : GD.k;
        let ID = Math.floor(Math.min(GD.k, sD(vD.w, nD.w, cD), sD(vD.h, nD.h, mD)) / aD + 1e-6) * aD;
        for (; ID > 1 && !TD(kD(ID));) ID = Math.round(100 * (ID - aD)) / 100;
        return Math.max(1, ID)
      }))
    }

    function wa(DD) {
      xE(document, DD, "ends");
      const ED = (0, ja.g)(DD);
      return xE(document, DD, ED), (0, Ca.c)(DD, {
        inGame: !1
      }), ED
    }

    function Ma(DD) {
      return "above" === wa(DD)
    }

    function Aa(DD) {
      const ED = DD.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ED && "1" === getComputedStyle(ED).getPropertyValue("--touch-shop-above").trim()
    }

    function Pa(DD, ED) {
      let {
        layout: aD,
        orientation: cD,
        viewport: kD,
        replicaKey: TD,
        joystickFixed: vD,
        newHud: nD = !1,
        busy: sD
      } = ED;
      const [ID, uD] = (0, mD.useState)(null), [yD, SD] = (0, mD.useState)({
        boxes: {},
        pieces: []
      }), [CD, FD] = (0, mD.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [jD, VD] = (0, mD.useState)("ends"), [eD, bD] = (0, mD.useState)(!1), [WD, wD] = (0, mD.useState)(!1), MD = (0, mD.useCallback)((DD => {
        bD(DD), DD && wD(!0)
      }), []), AD = aD.hudLayouts[cD].hudSafe;
      (0, mD.useLayoutEffect)((() => function(DD, ED) {
        const aD = DD.contentDocument;
        try {
          aD.open(), aD.write(Va), aD.close()
        } catch {
          const aD = () => {
            const cD = DD.contentDocument;
            "about:srcdoc" === (null === cD || void 0 === cD ? void 0 : cD.URL) && "complete" === cD.readyState && (DD.removeEventListener("load", aD), ED(cD))
          };
          return DD.addEventListener("load", aD), DD.srcdoc = Va, () => {
            DD.removeEventListener("load", aD)
          }
        }
        return ED(aD), () => {}
      }(DD.current, uD)), [DD]);
      const PD = (0, mD.useCallback)((() => {
          ID && ((0, kE.z)(ID), function(DD) {
            const ED = DD.querySelector(`.${AE.m}`),
              aD = ED ? `${ED.offsetHeight}px` : "",
              cD = DD.documentElement.style;
            cD.getPropertyValue(AE.i) !== aD && cD.setProperty(AE.i, aD)
          }(ID), SD(ba(ID)), FD(function(DD, ED) {
            const aD = hE(DD),
              [cD, mD, kD, TD] = ED ? (0, TE.w)(ED, window.innerWidth, window.innerHeight, aD) : aD;
            return {
              top: cD,
              right: mD,
              bottom: kD,
              left: TD
            }
          }(ID, AD)))
        }), [ID, AD]),
        ND = (0, mD.useCallback)((() => {
          ID && VD(wa(ID))
        }), [ID]),
        GD = (0, mD.useRef)((() => {}));
      return GD.current = () => {
        ND(), sD() || PD()
      }, (0, mD.useLayoutEffect)((() => {
        if (ID) return LE(document, ID, (() => {
          GD.current()
        }), MD)
      }), [ID, MD]), (0, mD.useLayoutEffect)(ND, [ND, kD]), (0, mD.useLayoutEffect)((() => {
        ID && (xE(document, ID, jD), fE(document, ID, aD, cD, vD, nD), ND(), PD())
      }), [ID, aD, cD, jD, TD, vD, nD, kD, PD, ND]), (0, mD.useEffect)((() => {
        var DD;
        if (!ID) return;
        const ED = new ResizeObserver((() => {
          sD() || PD()
        }));
        for (const aD of ID.querySelectorAll(`[${XD.f}]`)) ED.observe(aD);
        return null === (DD = ID.fonts) || void 0 === DD || DD.ready.then(PD), () => {
          ED.disconnect()
        }
      }), [ID, PD, sD, TD]), {
        doc: ID,
        boxes: yD.boxes,
        pieces: yD.pieces,
        insets: CD,
        keysAbove: "above" === jD,
        ready: eD,
        settled: WD
      }
    }
    const Na = 250;

    function Ga(DD) {
      var ED;
      const {
        layout: aD,
        orientation: kD,
        selected: TD,
        onSelect: vD,
        onMove: sD,
        canMove: ID,
        actionButtons: uD,
        joystickFixed: yD,
        presence: SD,
        keyNames: CD,
        maxHeight: jD,
        apiRef: VD,
        newHud: eD
      } = DD, {
        t: bD
      } = (0, cD.H)(), WD = function() {
        const [DD, ED] = (0, YD.e)();
        return (0, mD.useMemo)((() => ({
          width: DD,
          height: ED
        })), [DD, ED])
      }(), MD = (null !== (ED = (0, FD.h)("maxAuraLevel")) && void 0 !== ED ? ED : 0) > 0, AD = aD.hudLayouts[kD], PD = (0, mD.useRef)(null), ND = (0, mD.useRef)(null), tD = (0, mD.useRef)(null), KD = (0, mD.useRef)(null), HD = (0, mD.useRef)(null), QD = (0, mD.useRef)(null), qD = (0, UD.b)(PD).width, JD = qD > 0 ? (0, pD.N)(qD, WD.width, WD.height, jD) : 0, RD = (0, mD.useRef)((() => !1)), oD = (0, mD.useCallback)((() => RD.current()), []), LD = `${uD}:${yD}:${MD}:${eD}`, {
        doc: xD,
        boxes: iD,
        pieces: zD,
        insets: fD,
        keysAbove: lD,
        ready: hD,
        settled: vE
      } = Pa(tD, {
        layout: aD,
        orientation: kD,
        viewport: WD,
        replicaKey: LD,
        joystickFixed: yD,
        newHud: eD,
        busy: oD
      }), nE = (0, mD.useCallback)((function(DD) {
        xD && function(DD, ED, aD, cD, mD) {
          fE(document, DD, ED, aD, cD, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === mD ? Ma(DD) : ("bag" !== mD && "inventory" !== mD && "hotbar" !== mD || (0, Sa.c)(DD), (0, Fa.m)(DD))
        }(xD, DD, kD, yD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, eD)
      }), [xD, kD, yD, eD]), sE = (0, mD.useCallback)((DD => {
        if (!xD || !vE) return null;
        nE(DD);
        const ED = Ma(xD),
          aD = function(DD, ED) {
            let {
              boxes: aD,
              pieces: cD,
              pairHome: mD
            } = DD;
            const kD = cD.find((DD => XD.j.has(DD.id)));
            if (!kD || !mD) return aD;
            const TD = (0, pD.d)(mD),
              vD = ED(kD.id),
              nD = ZE(kD.box) / vD / 2,
              sD = (kD.box.bottom - kD.box.top) / vD / 2;
            return {
              ...aD,
              inventory: {
                left: TD.x - nD,
                top: TD.y - sD,
                right: TD.x + nD,
                bottom: TD.y + sD
              }
            }
          }(ba(xD), (ED => (0, GD.L)(DD, kD, ED)[2]));
        return {
          boxes: aD,
          keysAbove: ED,
          shopAlone: Aa(xD)
        }
      }), [xD, vE, nE, kD]), IE = (0, mD.useRef)(null), uE = (0, mD.useRef)(null), yE = (0, mD.useRef)(aD);
      yE.current = aD;
      const SE = (0, mD.useCallback)((() => {
        null !== IE.current && (cancelAnimationFrame(IE.current), IE.current = null)
      }), []);
      (0, mD.useEffect)((() => SE), [aD, SE]);
      const CE = (0, mD.useRef)(-1 / 0),
        {
          lockable: FE
        } = DD,
        jE = (0, mD.useCallback)((function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (nE(DD, ED), CE.current = performance.now(), !vE || 0 === aD.hudLayouts[kD].hudLocked.length) return;
          const cD = aD;
          SE(), IE.current = requestAnimationFrame((() => {
            var aD;
            if (IE.current = null, yE.current !== cD) return;
            const mD = (null === (aD = uE.current) || void 0 === aD ? void 0 : aD.from) === cD ? uE.current.measured : sE(cD);
            mD && (uE.current = {
              from: cD,
              measured: mD
            }), nE(mD ? dE(cD, DD, kD, WD, sE, {
              canKeep: FE,
              passes: 1,
              before: mD
            }) : DD, ED)
          }))
        }), [nE, vE, aD, kD, WD, sE, FE, SE]),
        VE = ua({
          preview: (DD, ED) => {
            ED ? jE((0, GD.Bb)(aD, kD, DD, ED), DD) : (SE(), nE(aD, DD))
          },
          stageRef: ND,
          ringRef: KD,
          centreLineRef: HD,
          snapCentre: aD.hudSnapCentre,
          ready: vE,
          measure: DD => {
            const ED = xD && hD ? ba(xD).boxes[DD] : void 0;
            return ED && (0, pD.m)(ED, WD.width, WD.height) ? ED : null
          },
          k: JD,
          viewport: WD,
          boxes: iD,
          pieces: zD,
          selected: TD,
          insets: fD,
          layout: AD,
          canMove: ID,
          onSelect: vD,
          onMove: (DD, ED, aD) => {
            SE(), sD(DD, ED, aD)
          },
          newHud: eD
        });
      (0, mD.useLayoutEffect)((() => {
        RD.current = VE.busy
      }), [VE.busy]);
      const eE = (0, mD.useRef)([]),
        bE = (0, mD.useRef)(AD.hudElements);
      (0, mD.useEffect)((() => {
        for (const mD of Object.keys(AD.hudElements)) {
          var DD, ED, aD, cD;
          (null !== (DD = null === (ED = AD.hudElements[mD]) || void 0 === ED ? void 0 : ED[2]) && void 0 !== DD ? DD : 1) > (null !== (aD = null === (cD = bE.current[mD]) || void 0 === cD ? void 0 : cD[2]) && void 0 !== aD ? aD : 1) && ID(mD) && !(0, kE.v)(mD, AD.hudElements[mD], eD) && eE.current.push(...(0, XD.E)(mD, lD, ID))
        }
        bE.current = AD.hudElements
      }), [AD.hudElements, ID, lD, eD]), (0, mD.useEffect)((() => {
        if (!hD) return;
        const DD = (0, pD.P)(WD.width, WD.height, fD);
        for (const aD of (0, XD.B)(eE.current.splice(0), iD, DD, ID)) {
          const cD = iD[aD];
          if (!cD || VE.busy() || !(0, pD.m)(cD, WD.width, WD.height)) continue;
          const mD = (0, pD.S)(cD, DD);
          if (0 !== mD.x || 0 !== mD.y) {
            var ED;
            const [DD, cD] = null !== (ED = AD.hudElements[aD]) && void 0 !== ED ? ED : [0, 0];
            sD(aD, DD + mD.x / WD.width, cD + mD.y / WD.height, !0)
          }
        }
      }), [iD, hD]), (0, mD.useImperativeHandle)(VD, (() => ({
        setScale: (DD, ED) => {
          jE((0, GD.Bb)(aD, kD, DD, {
            scale: ED
          }))
        },
        setKeyStyle: DD => {
          nE({
            ...aD,
            ...DD
          })
        },
        keepLocks: (DD, ED) => (SE(), dE(DD, ED, kD, WD, sE, {
          canKeep: FE
        })),
        setSafe: DD => {
          const ED = (0, TE.w)(DD, WD.width, WD.height, hE(null !== xD && void 0 !== xD ? xD : document));
          jE((0, GD.Gb)(aD, kD, DD)), QD.current && (QD.current.style.inset = ED.map((DD => DD * JD + "px")).join(" "))
        }
      })), [nE, jE, sE, SE, FE, xD, aD, kD, WD, JD]);
      const WE = (0, GD.z)(AD.hudElements),
        wE = TD ? iD[TD] : void 0,
        ME = TD ? (0, XD.v)(TD, uD, bD, CD) : "",
        AE = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        PE = TD && wE ? function(DD, ED, aD, cD, mD, kD, TD) {
          var vD;
          let nD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const sD = (ED.left + ED.right) / 2,
            ID = (ED.top + ED.bottom) / 2,
            uD = ([...aD].reduce(((DD, ED) => DD + (EE.test(ED) ? dD : OD)), 0) * TD + DE) / mD,
            yD = ZD * TD / mD,
            SD = aE / mD,
            CD = {
              Above: {
                left: sD - uD / 2,
                top: ED.top - SD - yD,
                right: sD + uD / 2,
                bottom: ED.top - SD
              },
              Below: {
                left: sD - uD / 2,
                top: ED.bottom + SD,
                right: sD + uD / 2,
                bottom: ED.bottom + SD + yD
              },
              Left: {
                left: ED.left - SD - uD,
                top: ID - yD / 2,
                right: ED.left - SD,
                bottom: ID + yD / 2
              },
              Right: {
                left: ED.right + SD,
                top: ID - yD / 2,
                right: ED.right + SD + uD,
                bottom: ID + yD / 2
              }
            },
            FD = (0, XD.p)(DD, nD),
            jD = cD.filter((aD => {
              let {
                id: cD,
                box: mD
              } = aD;
              return cD !== DD && !(FD.includes(cD) && mE(mD, ED))
            }));
          return null !== (vD = cE.find((DD => {
            const ED = CD[DD];
            return ED.left >= 0 && ED.top >= 0 && ED.right <= kD.width && ED.bottom <= kD.height && !jD.some((DD => {
              let {
                box: aD
              } = DD;
              return (0, pD.p)(ED, aD, 0)
            }))
          }))) && void 0 !== vD ? vD : null
        }(TD, wE, ME, zD, JD, WD, AE, eD) : null,
        NE = TD ? (0, gD.i)(TD, zD, AD, eD) : [],
        GE = new Set((0, kE.u)(AD.hudElements, eD)),
        tE = NE.join(),
        QE = (0, mD.useRef)(DD.onReady);
      QE.current = DD.onReady, (0, mD.useEffect)((() => {
        var DD;
        null === (DD = QE.current) || void 0 === DD || DD.call(QE, vE)
      }), [vE]);
      const rE = (0, mD.useRef)(DD.onMeasured);
      (0, mD.useLayoutEffect)((() => {
        rE.current = DD.onMeasured
      }));
      const qE = (0, mD.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        BE = [ea(zD), WD.width, WD.height, fD.top, fD.right, fD.bottom, fD.left, hD, LD].join("|");
      (0, mD.useEffect)((() => {
        const DD = tE ? tE.split(",") : [],
          ED = () => {
            var ED;
            null === (ED = rE.current) || void 0 === ED || ED.call(rE, iD, DD, qE.current.caps)
          };
        let aD;
        const cD = () => {
          const DD = yE.current;
          if (!xD || DD === qE.current.layout && BE === qE.current.input) return !1;
          const mD = CE.current + Na - performance.now();
          return DD === qE.current.layout && (mD > 0 || oD()) ? (aD = setTimeout((() => {
            cD() && ED()
          }), Math.max(mD, Na / 4)), !1) : (qE.current = {
            layout: DD,
            input: BE,
            caps: {
              hotbar: UE(xD, GD.q),
              cluster: Wa(xD, (0, pD.P)(WD.width, WD.height, fD), GD.q)
            }
          }, !0)
        };
        return cD(), ED(), () => {
          clearTimeout(aD)
        }
      }), [iD, tE, xD, WD, fD, BE, oD]);
      const JE = DD => ({
        left: DD.left * JD,
        top: DD.top * JD,
        width: (DD.right - DD.left) * JD,
        height: (DD.bottom - DD.top) * JD
      });
      return (0, wD.jsx)("div", {
        ref: PD,
        className: "HudPreviewBox",
        style: {
          height: WD.height * JD
        },
        children: (0, wD.jsxs)("div", {
          ref: ND,
          className: "HudPreviewStage",
          style: {
            width: WD.width * JD,
            height: WD.height * JD
          },
          children: [(0, wD.jsx)("iframe", {
            ref: tD,
            className: "HudPreviewFrame",
            title: bD("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: WD.width,
              height: WD.height,
              transform: `scale(${JD})`
            }
          }), xD && (0, rD.createPortal)((0, wD.jsx)(KE, {
            presence: SD,
            portraitPhone: (0, HE.o)(WD.width, WD.height),
            hidden: WE,
            actionButtons: uD,
            joystickFixed: yD,
            keysAbove: lD,
            auraBar: MD,
            moved: GE,
            newHud: eD
          }), xD.body), (0, wD.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...VE.handlers,
            ...ya.e,
            children: [(0, wD.jsx)("div", {
              ref: QD,
              className: "HudPreviewSafeZone",
              style: {
                top: fD.top * JD,
                right: fD.right * JD,
                bottom: fD.bottom * JD,
                left: fD.left * JD
              }
            }), zD.map(((DD, ED) => {
              let {
                id: aD,
                box: cD
              } = DD;
              return (0, wD.jsx)("div", {
                className: "HudPreviewHandle",
                style: JE((0, pD.x)(cD, Ea / JD))
              }, `${aD}:${ED}`)
            })), AD.hudLocked.filter((DD => !(0, kE.q)(DD, eD))).map((DD => {
              const ED = iD[DD];
              return ED && (0, wD.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ED.right * JD,
                  top: ED.top * JD
                },
                children: (0, wD.jsx)(BD.e, {
                  name: "lock"
                })
              }, DD)
            })), (0, wD.jsx)("div", {
              ref: HD,
              className: "HudPreviewCentreLine",
              style: {
                left: WD.width / 2 * JD
              }
            }), TD && wE && (0, wD.jsx)("div", {
              ref: KD,
              className: nD()("HudPreviewRing", {
                Fixed: !ID(TD),
                Overlap: NE.length > 0
              }),
              style: JE(wE),
              children: PE && (0, wD.jsx)("span", {
                className: nD()("HudPreviewRingLabel", PE),
                children: ME
              })
            })]
          })]
        })
      })
    }
    var ta = aD(6395),
      Ka = aD(2007);
    const Ha = "hudFullScreen";

    function Qa(DD) {
      let {
        onClose: ED,
        onUndo: aD,
        undoSteps: kD,
        closePopup: TD,
        children: vD,
        ...sD
      } = DD;
      const {
        t: uD
      } = (0, cD.H)(), yD = (0, mD.useRef)(null);
      (0, hD.v)("popup", yD, ED),
      function(DD) {
        const ED = (0, mD.useRef)(DD);
        ED.current = DD, (0, mD.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Ha]: !0
          }, "");
          let DD = !1;
          const aD = () => {
            DD = !0, ED.current()
          };
          return window.addEventListener("popstate", aD), () => {
            var ED;
            window.removeEventListener("popstate", aD), !DD && null !== (ED = window.history.state) && void 0 !== ED && ED[Ha] && window.history.back()
          }
        }), [])
      }(ED), (0, mD.useEffect)((() => {
        function DD(DD) {
          if ("Escape" === DD.key) {
            if (DD.stopPropagation(), DD.repeat) return;
            (null !== TD && void 0 !== TD ? TD : ED)()
          }
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), [ED, TD]);
      const [SD, CD] = (0, mD.useState)(!1), {
        onReady: FD
      } = sD, jD = (0, mD.useCallback)((DD => {
        CD(DD), null === FD || void 0 === FD || FD(DD)
      }), [FD]), VD = (0, mD.useRef)(null), eD = (0, mD.useRef)(null);
      (0, ta.c)(VD, !SD), (0, ta.c)(eD, !SD);
      const bD = (0, mD.useRef)(null),
        WD = (0, UD.b)(bD).height;
      return (0, rD.createPortal)((0, wD.jsxs)("div", {
        ref: yD,
        className: nD()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === sD.orientation
        }),
        children: [(0, wD.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, wD.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, wD.jsx)("div", {
              ref: VD,
              children: (0, wD.jsx)(ID.Y, {
                className: "HudEditorUndo",
                disabled: 0 === kD,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: aD,
                children: uD("hudLayout:undo")
              })
            }), (0, wD.jsx)(ID.h, {
              className: "HudEditorDone",
              onClick: ED,
              padDefaultFocus: !0,
              children: uD("hudLayout:done")
            })]
          }), (0, wD.jsx)("div", {
            ref: eD,
            className: "HudEditorScroll",
            children: vD
          })]
        }), (0, wD.jsx)("div", {
          ref: bD,
          className: "HudEditorStage",
          children: WD > 0 && (0, wD.jsx)(Ga, {
            ...sD,
            maxHeight: WD,
            onReady: jD
          })
        })]
      }), (0, Ka.d)())
    }
    var ra = aD(13836);
    const qa = [{
        colour: aD(5053).b,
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
      Ba = 250;

    function Ja(DD) {
      let {
        colour: ED,
        previewApi: aD,
        flushRef: kD
      } = DD;
      const {
        t: TD
      } = (0, cD.H)(), [vD, nD] = (0, mD.useState)(null), sD = (0, mD.useRef)(null), ID = (0, mD.useRef)(), uD = (0, mD.useRef)(!1), yD = (0, mD.useCallback)((() => {
        clearTimeout(ID.current), null !== sD.current && ((0, GD.pb)(sD.current), sD.current = null)
      }), []);
      (0, mD.useEffect)((() => yD), [yD]);
      const SD = (0, mD.useCallback)((() => {
        yD(), nD(null)
      }), [yD]);
      return (0, mD.useImperativeHandle)(kD, (() => SD), [SD]), (0, wD.jsx)(ra.c, {
        label: TD("hudLayout:keyColour"),
        value: null !== vD && void 0 !== vD ? vD : ED,
        swatches: qa.map((DD => ({
          colour: DD.colour,
          label: TD(`hudLayout:keyColour_${DD.name}`)
        }))),
        customLabel: TD("hudLayout:keyColourCustom"),
        onChange: DD => {
          var ED;
          sD.current = DD, nD(DD), null === (ED = aD.current) || void 0 === ED || ED.setKeyStyle({
            hudKeyColour: DD
          }), clearTimeout(ID.current), ID.current = setTimeout(SD, Ba), uD.current || (uD.current = !0, (0, PD.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ra = ".HudEditorScroll",
      Xa = 150,
      oa = 1500;
    const La = DD => `${Math.round(100*DD)}%`;

    function xa(DD) {
      let {
        info: ED,
        tuple: aD,
        props: mD
      } = DD;
      const {
        t: kD
      } = (0, cD.H)();
      return (0, wD.jsx)(CD.i, {
        name: kD("hudLayout:size"),
        min: GD.n,
        max: GD.k,
        step: GD.q,
        initValue: aD[2],
        disabled: mD.locked.has(ED.id),
        selectableMax: mD.scaleCaps[ED.id],
        cappedNote: kD("hudLayout:sizeCapped"),
        format: La,
        onChange: DD => {
          mD.onScalePreview(ED.id, DD)
        },
        onChangeComplete: DD => {
          mD.onScale(ED.id, DD)
        }
      })
    }

    function ia(DD) {
      const {
        t: ED
      } = (0, cD.H)(), {
        present: aD,
        elements: kD,
        selected: TD,
        onSelect: vD,
        onHidden: sD,
        onReset: ID,
        note: uD,
        actionButtons: yD,
        keyNames: SD,
        locked: CD,
        lockable: FD,
        onLocked: jD
      } = DD, {
        rowIconsOpen: VD,
        onRowIconsOpen: eD,
        newHud: bD = !1
      } = DD, WD = (0, mD.useRef)(null), MD = null !== TD && (VD || !(0, GD.bb)(TD, bD));
      return (0, mD.useEffect)((() => {
        var DD;
        const ED = TD ? null === (DD = WD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-hud-row="${TD}"]`) : null;
        if (!ED) return;
        const aD = ED.closest(Ra),
          cD = performance.now();
        let mD = null;
        const kD = () => {
            clearInterval(nD), null === aD || void 0 === aD || aD.removeEventListener("scroll", vD)
          },
          vD = () => {
            va() || kD()
          },
          nD = setInterval((() => {
            const DD = performance.now();
            DD - cD > oa ? kD() : va() ? mD = null : null === mD ? mD = DD : DD - mD >= Xa && (kD(), function(DD) {
              const ED = DD.closest(Ra);
              if (!ED) return;
              const {
                top: aD,
                bottom: cD
              } = ED.getBoundingClientRect(), mD = aD + 8, kD = cD - 8, TD = DD.getBoundingClientRect();
              TD.top < mD ? ED.scrollBy({
                top: TD.top - mD,
                behavior: "smooth"
              }) : TD.bottom > kD && ED.scrollBy({
                top: Math.min(TD.bottom - kD, TD.top - mD),
                behavior: "smooth"
              })
            }(ED))
          }), 50);
        return null === aD || void 0 === aD || aD.addEventListener("scroll", vD, {
          passive: !0
        }), kD
      }), [TD, MD]), (0, wD.jsx)("div", {
        ref: WD,
        className: "SettingBoxGroup HudElementList",
        children: (0, XD.q)(bD).filter((DD => aD.has(DD.id) && (VD || !(0, GD.bb)(DD.id, bD)))).map((aD => {
          const cD = (0, GD.N)(kD, aD.id),
            mD = (0, GD.D)(kD, aD.id),
            WD = aD.id === TD,
            MD = uD(aD.id, WD);
          return (0, wD.jsxs)("div", {
            "data-hud-row": aD.id,
            className: nD()("SettingBox HudElementRow", {
              Open: WD,
              Hidden: mD,
              Child: void 0 !== aD.parent,
              Grandchild: (0, XD.p)(aD.id, bD).length > 1
            }),
            children: [(0, wD.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, wD.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": WD,
                onClick: () => {
                  vD(aD.id)
                },
                children: (0, wD.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, XD.v)(aD.id, yD, ED, SD), 1 !== cD[2] && !WD && (0, wD.jsxs)(wD.Fragment, {
                    children: [" ", (0, wD.jsx)("span", {
                      className: "HudElementRowSize",
                      children: La(cD[2])
                    })]
                  }), " ", (0, wD.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, wD.jsx)(iD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: aD.id,
                actionButtons: yD,
                keyNames: SD,
                locked: CD.has(aD.id),
                lockable: FD(aD.id),
                onLocked: jD
              }), (0, GD.cb)(aD.id) && (0, wD.jsx)(zD, {
                className: "HudElementRowIcon",
                open: VD,
                name: (0, XD.v)(aD.id, yD, ED, SD),
                onToggle: eD
              }), !(0, GD.cb)(aD.id) && (0, wD.jsx)(LD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: aD.id,
                elements: kD,
                actionButtons: yD,
                keyNames: SD,
                onHidden: sD
              }), (0, wD.jsx)(xD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: CD.has(aD.id),
                sizeOnly: (0, kE.q)(aD.id, bD),
                id: aD.id,
                elements: kD,
                actionButtons: yD,
                keyNames: SD,
                onReset: ID
              })]
            }), WD && (0, wD.jsx)(xa, {
              info: aD,
              tuple: cD,
              props: DD
            }), MD && (0, wD.jsx)("div", {
              className: "HudElementNote",
              children: MD
            })]
          }, aD.id)
        }))
      })
    }
    var za = aD(7620);
    const fa = 2,
      la = DD => {
        const ED = TE.r * ("sides" === DD ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(ED / fa) * fa)
      };

    function ha(DD, ED, aD) {
      const [cD, mD, kD, TD] = DD;
      return "sides" === ED ? [cD, aD, kD, aD] : [aD, mD, aD, TD]
    }
    const Ya = [null, null, null, null],
      Ua = DD => `${DD}px`;

    function pa(DD) {
      let {
        safe: ED,
        onPreview: aD,
        onCommit: kD
      } = DD;
      const {
        t: TD
      } = (0, cD.H)(), vD = (0, TE.w)(null !== ED && void 0 !== ED ? ED : Ya, window.innerWidth, window.innerHeight, hE(document).map(Math.round)), nD = (0, mD.useRef)(null !== ED && void 0 !== ED ? ED : Ya);
      nD.current = null !== ED && void 0 !== ED ? ED : Ya;
      const sD = DD => {
        const ED = Math.min(la(DD), "sides" === DD ? Math.max(vD[1], vD[3]) : Math.max(vD[0], vD[2]));
        return (0, wD.jsx)(CD.i, {
          name: TD("sides" === DD ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: la(DD),
          step: fa,
          initValue: ED,
          format: Ua,
          onChange: ED => {
            aD(ha(nD.current, DD, ED))
          },
          onChangeComplete: cD => {
            if (cD === ED) return void aD(nD.current);
            const mD = ha(nD.current, DD, cD);
            nD.current = mD, kD(mD), (0, PD.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: DD
            })
          }
        })
      };
      return (0, wD.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, wD.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, wD.jsx)("div", {
            children: TD("hudLayout:safeZone")
          }), (0, wD.jsx)(ID.Y, {
            active: null === ED,
            pressed: null === ED,
            onClick: () => {
              kD(null)
            },
            children: TD("hudLayout:safeZoneAuto")
          })]
        }), sD("sides"), sD("ends")]
      })
    }
    const ga = 50;
    const Za = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Oa(DD) {
      let {
        onClose: ED
      } = DD;
      const {
        t: aD
      } = (0, cD.H)(), kD = (0, GD.zb)(), {
        clientEscMenuOptions: TD
      } = (0, uD.n)(["clientEscMenuOptions"]), vD = (0, tD.d)(), nD = TD.experimentalNewHud, sD = kD.hudLayouts[vD], [yD, SD] = (0, mD.useState)(null), {
        rowIconsOpen: FD,
        onRowIconsOpen: jD,
        select: VD
      } = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [cD, kD] = (0, mD.useState)((() => (0, GD.kb)(aD).some((ED => void 0 !== DD.hudElements[ED] || DD.hudLocked.includes(ED))))), TD = (0, mD.useCallback)((DD => {
          ED(DD), (0, GD.bb)(DD, aD) && kD(!0)
        }), [ED, aD]);
        return {
          rowIconsOpen: cD,
          onRowIconsOpen: kD,
          select: TD
        }
      }(sD, SD, nD), [eD, bD] = (0, mD.useState)([]), [WD, MD] = (0, mD.useState)(null), [AD, ND] = function() {
        const [DD, ED] = (0, mD.useState)({}), aD = (0, mD.useCallback)((DD => {
          ED((ED => [...new Set([...Object.keys(ED), ...Object.keys(DD)])].every((aD => ED[aD] === DD[aD])) ? ED : DD))
        }), []);
        return [DD, aD]
      }(), KD = (0, mD.useCallback)(((DD, ED, aD) => {
        bD(ED), ND(aD);
        const cD = Object.keys(DD);
        MD((DD => (null === DD || void 0 === DD ? void 0 : DD.size) === cD.length && cD.every((ED => DD.has(ED))) ? DD : new Set(cD)))
      }), [ND]), {
        gameState: HD
      } = (0, uD.n)(["gameState"]), [QD] = (0, mD.useState)((() => "inGame" === HD ? (0, IE.t)(document) : IE.b)), rD = (0, mD.useRef)(null), qD = (0, za.r)(TD.joystickMode), JD = TD.touchActionButtons, RD = (0, mD.useMemo)((() => (0, IE.p)(QD, JD)), [QD, JD]), oD = (0, mD.useMemo)((() => new Set((0, IE.n)(QD, JD).map((DD => IE.f[DD])))), [QD, JD]);
      (0, mD.useEffect)((() => {
        (0, PD.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const LD = function(DD, ED) {
          const aD = (0, mD.useRef)([]),
            cD = (0, mD.useRef)(DD),
            [kD, TD] = (0, mD.useState)(0),
            vD = (0, mD.useCallback)((DD => {
              DD !== cD.current && (aD.current.push(cD.current), aD.current.length > ga && aD.current.shift(), cD.current = DD, TD(aD.current.length))
            }), []);
          (0, mD.useEffect)((() => {
            vD((0, GD.w)())
          }), [DD, vD]), (0, mD.useEffect)((() => {
            aD.current = [], TD(0)
          }), [ED]);
          const nD = (0, mD.useCallback)((DD => {
            vD((0, GD.w)()), DD() && (cD.current = (0, GD.w)())
          }), [vD]);
          return {
            steps: kD,
            onUndo: (0, mD.useCallback)((() => {
              vD((0, GD.w)());
              const DD = aD.current.pop();
              TD(aD.current.length), DD && nD((() => (0, GD.ub)(DD)))
            }), [vD, nD]),
            amend: nD
          }
        }(kD, vD),
        xD = (0, mD.useRef)(null),
        [iD, zD] = (0, mD.useState)(!1),
        fD = (0, mD.useCallback)((() => {
          zD(!1)
        }), []),
        hD = (0, mD.useMemo)((() => new Set(sD.hudLocked.filter((DD => !(0, kE.q)(DD, nD))))), [sD.hudLocked, nD]),
        YD = DD => {
          var ED, aD;
          const cD = (0, GD.w)(),
            mD = DD(cD);
          return (0, GD.ub)(null !== (ED = null === (aD = rD.current) || void 0 === aD ? void 0 : aD.keepLocks(cD, mD)) && void 0 !== ED ? ED : mD)
        },
        UD = (DD, ED) => YD((aD => (0, GD.Bb)(aD, vD, DD, ED))),
        pD = DD => ("joystick" !== DD || qD) && !(0, kE.v)(DD, sD.hudElements[DD], nD),
        gD = DD => ("joystick" !== DD || qD) && !hD.has(DD) && !(0, kE.q)(DD, nD),
        ZD = new Set((0, XD.q)(nD).map((DD => DD.id)).filter((DD => {
          const ED = GD.E[DD].hiddenByDefault && !(0, IE.m)(QD, DD);
          return null === WD || WD.has(DD) || (0, GD.D)(sD.hudElements, DD) && !ED
        }))),
        OD = {
          present: ZD,
          actionButtons: JD,
          keyNames: RD,
          scaleCaps: AD,
          elements: sD.hudElements,
          selected: yD,
          onSelect: VD,
          rowIconsOpen: FD,
          onRowIconsOpen: jD,
          newHud: nD,
          onScalePreview: (DD, ED) => {
            var aD;
            null === (aD = rD.current) || void 0 === aD || aD.setScale(DD, ED)
          },
          onScale: (DD, ED) => {
            UD(DD, {
              scale: ED
            }), (0, PD.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${DD}`
            })
          },
          onHidden: (DD, ED) => {
            UD(DD, {
              hidden: ED
            }), (0, PD.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${ED?"hide":"show"}:${DD}`
            })
          },
          onReset: DD => {
            UD(DD, (0, kE.q)(DD, nD) ? {
              scale: 1
            } : GD.e)
          },
          locked: hD,
          lockable: pD,
          onLocked: (DD, ED) => {
            YD((aD => (0, GD.Fb)(aD, vD, DD, ED)))
          },
          note: (DD, ED) => {
            const cD = ED && eD.length > 0 ? (0, wD.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, wD.jsx)(BD.e, {
                name: "triangle-exclamation"
              }), aD("hudLayout:overlapsNote", {
                names: (0, XD.u)(eD, JD, aD, RD)
              })]
            }) : null;
            if (ED && function(DD, ED) {
                return "joystick" === DD && !ED
              }(DD, qD)) return (0, wD.jsxs)(wD.Fragment, {
              children: [cD, (0, wD.jsx)("span", {
                children: aD("hudLayout:floatingJoystickNote")
              }), (0, wD.jsx)(lD, {})]
            });
            if (cD) return cD;
            const mD = ED && hD.has(DD) ? aD("hudLayout:lockedNote") : null,
              kD = ED && oD.has(DD) ? aD("hudLayout:contextSlotNote") : null;
            if (mD || kD) return (0, wD.jsxs)(wD.Fragment, {
              children: [mD && (0, wD.jsx)("span", {
                children: mD
              }), kD && (0, wD.jsx)("span", {
                children: kD
              })]
            });
            if (ED && (0, kE.v)(DD, sD.hudElements[DD], nD) && gD(DD)) return aD("hudLayout:rowIconNote");
            const TD = (0, kE.q)(DD, nD) ? "hudLayout:menuKeyNote" : Za[DD];
            return ED && TD ? aD(TD) : (0, XD.x)(DD) && (0, GD.D)(sD.hudElements, DD) ? aD("hudLayout:inventoryHiddenNote", {
              name: (0, XD.v)(DD, JD, aD, RD)
            }) : null
          }
        };
      return (0, wD.jsxs)(Qa, {
        layout: kD,
        orientation: vD,
        selected: yD,
        onSelect: VD,
        onMove: function(DD, ED, aD) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? LD.amend((() => UD(DD, {
            dx: ED,
            dy: aD
          }))) : (UD(DD, {
            dx: ED,
            dy: aD
          }), (0, PD.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${DD}`
          }))
        },
        canMove: gD,
        actionButtons: JD,
        joystickFixed: qD,
        presence: QD,
        keyNames: RD,
        apiRef: rD,
        onMeasured: KD,
        lockable: pD,
        newHud: nD,
        onClose: ED,
        onUndo: () => {
          var DD;
          null === (DD = xD.current) || void 0 === DD || DD.call(xD), LD.onUndo()
        },
        undoSteps: LD.steps,
        closePopup: iD ? fD : null,
        children: [(0, wD.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, wD.jsx)("div", {
            className: "HudLayoutHint",
            children: aD("hudLayout:editorHint")
          }), (0, wD.jsx)("div", {
            className: "HudLayoutOrientation",
            children: aD("landscape" === vD ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, wD.jsx)(ia, {
            ...OD
          }), (0, wD.jsx)("div", {
            className: "HudLayoutHeading",
            children: aD("hudLayout:lookHeading")
          }), (0, wD.jsx)(Ja, {
            colour: kD.hudKeyColour,
            flushRef: xD,
            previewApi: rD
          }), (0, wD.jsx)(CD.i, {
            name: aD("hudLayout:opacity"),
            min: GD.i,
            max: 1,
            step: .05,
            initValue: kD.hudKeyOpacity,
            format: DD => `${Math.round(100*DD)}%`,
            circleInfoText: aD("hudLayout:opacityInfo"),
            onChange: DD => {
              var ED;
              null === (ED = rD.current) || void 0 === ED || ED.setKeyStyle({
                hudKeyOpacity: DD
              })
            },
            onChangeComplete: DD => {
              (0, GD.rb)(DD), (0, PD.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, wD.jsx)(CD.g, {
            label: aD("hudLayout:shape"),
            options: GD.U.map((DD => ({
              value: DD,
              label: aD(`hudLayout:shape_${DD}`)
            }))),
            value: kD.hudShape,
            onChange: DD => {
              YD((ED => ({
                ...ED,
                hudShape: DD
              }))), (0, PD.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: DD
              })
            }
          }), (0, wD.jsx)("div", {
            className: "HudLayoutHeading",
            children: aD("hudLayout:layoutHeading")
          }), (0, wD.jsx)(pa, {
            safe: sD.hudSafe,
            onCommit: DD => {
              YD((ED => (0, GD.Gb)(ED, vD, DD)))
            },
            onPreview: DD => {
              var ED;
              null === (ED = rD.current) || void 0 === ED || ED.setSafe(DD)
            }
          }), (0, wD.jsx)(CD.d, {
            label: aD("hudLayout:snapCentre"),
            checked: kD.hudSnapCentre,
            onClick: DD => {
              (0, GD.tb)(DD)
            },
            circleInfoText: aD("hudLayout:snapCentreInfo")
          }), (0, wD.jsx)(ID.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              zD(!0)
            },
            children: aD("hudLayout:resetAll")
          })]
        }), iD && (0, wD.jsx)(da, {
          close: fD
        })]
      })
    }

    function da(DD) {
      let {
        close: ED
      } = DD;
      return (0, rD.createPortal)((0, wD.jsx)(JD.b, {
        close: ED,
        disableExitButton: !0,
        body: (0, wD.jsx)(JD.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              ED(), (0, GD.jb)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: ED
          }
        })
      }), (0, Ka.d)())
    }

    function Dc() {
      const {
        t: DD
      } = (0, cD.H)(), [ED, aD] = (0, mD.useState)(!1), kD = (0, mD.useCallback)((() => {
        aD(!1)
      }), []);
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(qD.b, {
          icon: "arrows-up-down-left-right",
          title: DD("hudLayout:title"),
          sub: DD("hudLayout:entrySub"),
          onClick: () => {
            aD(!0)
          }
        }), ED && (0, wD.jsx)(Oa, {
          onClose: kD
        })]
      })
    }

    function Ec() {
      return (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)(Dc, {}), (0, wD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, wD.jsx)(KD, {}), (0, wD.jsx)(AD, {}), (0, wD.jsx)(bD.d, {}), (0, wD.jsx)(QD, {})]
        })]
      })
    }
    var ac = aD(13678),
      cc = aD(13674),
      mc = aD(2361);

    function kc() {
      const {
        t: DD
      } = (0, cD.H)(), ED = (0, ac.k)(), aD = cc.d.filter((DD => void 0 !== ED[DD])).length;
      return (0, wD.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, wD.jsxs)(sc, {
          title: DD("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [cc.d.map(((DD, aD) => (0, wD.jsx)(Tc, {
            phraseKey: DD,
            number: aD + 1,
            custom: ED[DD]
          }, DD))), aD > 1 && (0, wD.jsx)(ID.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: ac.e,
            children: DD("quickChat:resetAll")
          })]
        })
      })
    }

    function Tc(DD) {
      let {
        phraseKey: ED,
        number: aD,
        custom: kD
      } = DD;
      const {
        t: TD
      } = (0, cD.H)(), vD = TD(ED), nD = null !== kD && void 0 !== kD ? kD : vD, uD = (0, mD.useRef)(null);
      return (0, mD.useEffect)((() => {
        const DD = uD.current;
        return () => {
          var aD;
          DD && (null !== (aD = (0, ac.c)()[ED]) && void 0 !== aD ? aD : vD) === nD && (0, ac.j)(ED, DD.value, vD)
        }
      }), [ED, vD, nD]), (0, wD.jsxs)(sD.c, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, wD.jsx)(mc.c, {
          domRef: uD,
          className: "QuickChatPhraseInput",
          defaultValue: nD,
          maxLength: nE.Hc,
          ariaLabel: TD("quickChat:phraseNumber", {
            number: aD
          }),
          onEnter: () => {
            var DD;
            null === (DD = uD.current) || void 0 === DD || DD.blur()
          },
          onBlur: () => {
            var DD;
            const aD = uD.current;
            aD && ((0, ac.j)(ED, aD.value, vD), aD.value = null !== (DD = (0, ac.c)()[ED]) && void 0 !== DD ? DD : vD)
          }
        }, nD), (0, wD.jsx)(ID.Y, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === kD,
          ariaLabel: TD("quickChat:resetPhrase", {
            number: aD
          }),
          onClick: () => {
            (0, ac.f)(ED)
          },
          children: (0, wD.jsx)(BD.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var vc = aD(7549);

    function nc() {
      const {
        t: DD
      } = (0, cD.H)(), {
        isTouchScreen: ED,
        clientEscMenuOptions: aD,
        gameState: TD
      } = (0, uD.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), vD = (0, FD.l)("ezBridging"), nD = (0, FD.l)("ezTowering"), sD = "inGame" !== TD || !0 === vD, jD = "inGame" !== TD || !0 === nD, [, VD] = (0, mD.useReducer)((DD => DD + 1), 0), bD = (0, eD.d)(), [WD, MD] = (0, mD.useState)(vc.h);
      return (0, wD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [bD && (0, wD.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, wD.jsx)("div", {
            children: DD("controller:settingsControlsNote")
          }), (0, wD.jsx)(ID.Y, {
            onClick: () => {
              uD.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: DD("controller:settingsOpenController")
          })]
        }), (0, yD.isTouchscreen)() && !(0, yD.isMobile)() && (0, wD.jsx)(CD.d, {
          label: DD("settingsMenu:useTouchControls"),
          checked: WD,
          onClick: DD => {
            (0, vc.d)(DD), MD(DD)
          }
        }), ED && (0, wD.jsx)(Ec, {}), "mouseOnly" !== (0, SD.d)() && (0, wD.jsx)(CD.i, {
          name: DD("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: aD.touchscreenSensitivity,
          onChange: DD => {
            uD.d.setClientEscMenuOptions({
              touchscreenSensitivity: DD
            })
          }
        }), !(0, yD.isMobile)() && (0, wD.jsx)(CD.i, {
          name: DD("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: aD.mouseSensitivity,
          onChange: DD => {
            uD.d.setClientEscMenuOptions({
              mouseSensitivity: DD
            })
          }
        }), (0, wD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [sD && (0, wD.jsx)(CD.d, {
            label: DD("settingsMenu:ezBridging"),
            checked: aD.ezBridging,
            onClick: DD => {
              uD.d.setClientEscMenuOptions({
                ezBridging: DD
              })
            },
            circleInfoText: DD("settingsMenu:ezBridgingInfo")
          }), jD && (0, wD.jsx)(CD.d, {
            label: DD("settingsMenu:ezTowering"),
            checked: aD.ezTowering,
            onClick: DD => {
              uD.d.setClientEscMenuOptions({
                ezTowering: DD
              })
            },
            circleInfoText: DD("settingsMenu:ezToweringInfo")
          }), (0, wD.jsx)(CD.d, {
            label: DD("settingsMenu:disableBunnyHopping"),
            checked: aD.disableBunnyHopping,
            onClick: DD => {
              uD.d.setClientEscMenuOptions({
                disableBunnyHopping: DD
              })
            }
          }), (0, wD.jsx)(CD.d, {
            label: DD("settingsMenu:crouchToggle"),
            checked: aD.crouchIsToggle,
            onClick: DD => {
              uD.d.setClientEscMenuOptions({
                crouchIsToggle: DD
              })
            },
            circleInfoText: DD("settingsMenu:crouchToggleInfo")
          }), (0, wD.jsx)(CD.d, {
            label: DD("settingsMenu:hideUiToggle"),
            checked: aD.hideUiIsToggle,
            onClick: DD => {
              uD.d.setClientEscMenuOptions({
                hideUiIsToggle: DD
              })
            },
            circleInfoText: DD("settingsMenu:hideUiToggleInfo")
          })]
        }), (ED || bD) && (0, wD.jsx)(kc, {}), !(0, yD.isMobile)() && (0, wD.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, wD.jsx)("div", {
            className: "SliderText",
            children: DD("settingsMenu:keyBindings")
          }), kD.i.map((ED => (0, wD.jsx)(sc, {
            title: DD(ED.name.translationKey, ED.name.params),
            defaultOpen: kD.m.has(ED.id),
            children: ED.actions.map((DD => (0, wD.jsx)(Ic, {
              noaAction: DD,
              forceUpdate: VD,
              clashesWith: ED.clashesWith,
              showPadGlyph: bD
            }, DD)))
          }, ED.name.translationKey))), (0, wD.jsx)(ID.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, kD.N)(), VD()
            },
            children: DD("controls:resetBindings")
          })]
        })]
      })
    }

    function sc(DD) {
      let {
        title: ED,
        defaultOpen: aD,
        children: cD
      } = DD;
      const [kD, TD] = (0, mD.useState)(aD);
      return (0, wD.jsxs)("div", {
        className: nD()("ControlsSection", {
          Collapsed: !kD
        }),
        children: [(0, wD.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            TD(!kD)
          },
          children: [(0, wD.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ED
          }), (0, wD.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), kD && (0, wD.jsx)("div", {
          className: "ControlsSectionRows",
          children: cD
        })]
      })
    }

    function Ic(DD) {
      let {
        noaAction: ED,
        forceUpdate: aD,
        clashesWith: vD,
        showPadGlyph: uD
      } = DD;
      const {
        t: yD
      } = (0, cD.H)(), SD = (0, VD.c)(ED), [CD, FD] = (0, mD.useState)(!1), [eD, bD] = (0, mD.useState)("controls:clickToEnterNewBinding"), [WD, MD] = (0, mD.useState)(null), [AD, PD] = (0, mD.useState)(null), ND = (0, mD.useRef)(null);
      (0, mD.useEffect)((() => {
        CD && ND.current && ND.current.focus()
      }), [CD]);
      const GD = kD.C[ED].filter((DD => TD.j[DD]));
      let tD = null;
      const KD = [],
        HD = vD.flatMap((DD => {
          var ED, aD;
          return null !== (ED = null === (aD = kD.i.find((ED => ED.id === DD))) || void 0 === aD ? void 0 : aD.actions) && void 0 !== ED ? ED : []
        }));
      for (const cD of HD) {
        if (cD === ED) continue;
        const DD = kD.C[cD];
        for (const ED of DD) GD.includes(ED) && KD.push(yD(kD.D[cD].translationKey, kD.D[cD].params))
      }
      KD.length > 0 && (tD = yD("controls:sharedBindingsWarning") + " ", tD += KD.join(", "));
      const QD = () => {
          FD(!1), MD(null), bD("controls:clickToEnterNewBinding"), PD(null)
        },
        rD = () => "BindingInput_" + ED;
      return (0, wD.jsxs)(sD.c, {
        level: 3,
        surface: "panel",
        className: nD()("ControlRow", {
          WarningBorder: null !== tD
        }),
        children: [(0, wD.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, wD.jsxs)("div", {
            className: "ControlName",
            children: [yD(kD.D[ED].translationKey, kD.D[ED].params), uD && SD && (0, wD.jsx)(jD.d, {
              glyph: SD,
              className: "ControlPadGlyph"
            })]
          }), (0, wD.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, wD.jsxs)("div", {
              className: "ControlBindingsList",
              children: [GD.map((DD => (0, wD.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, wD.jsx)("div", {
                  children: (0, kD.r)(DD)
                }), (0, wD.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const cD = (0, kD.G)(ED, DD);
                    cD.isError() ? PD(cD.asError().message) : PD(null), aD()
                  },
                  children: "\xd7"
                })]
              }, DD))), !CD && (0, wD.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  FD(!0), PD(null)
                },
                children: (0, wD.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), CD && (0, wD.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, wD.jsxs)("div", {
                className: "InputContainer",
                children: [(0, wD.jsx)("div", {
                  className: "InputOverlay",
                  children: WD ? (0, kD.r)(WD) : (0, wD.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: yD(eD)
                  })
                }), (0, wD.jsx)("input", {
                  ref: ND,
                  id: rD(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: DD => {
                    if ("Escape" === DD.code) return QD(), DD.preventDefault(), void DD.stopPropagation();
                    const ED = DD.code;
                    TD.e.includes(ED) ? (PD(null), MD(ED)) : (PD("controls:keyIsReserved"), MD(null)), DD.preventDefault(), DD.stopPropagation()
                  },
                  onMouseDown: DD => {
                    const ED = "Mouse" + (DD.button + 1);
                    document.activeElement && document.activeElement.id === rD() ? TD.e.includes(ED) ? (PD(null), MD(ED)) : (PD("controls:keyIsReserved"), MD(null)) : bD("controls:enterNewBinding"), DD.stopPropagation()
                  },
                  onBlur: () => {
                    bD("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, wD.jsx)(ID.h, {
                onPointerDown: DD => {
                  DD.preventDefault()
                },
                onClick: () => {
                  (0, kD.e)(ED, WD), aD(), QD()
                },
                className: "ControlBindingAddButton",
                disabled: null === WD,
                children: yD("general:add")
              }), (0, wD.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  QD()
                },
                children: "\xd7"
              })]
            }), AD && (0, wD.jsx)("div", {
              className: "ControlBindingError",
              children: yD(AD)
            })]
          })]
        }), tD && (0, wD.jsx)("div", {
          className: "ControlRowWarning",
          children: tD
        })]
      })
    }
  },
  13830: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(1911),
      kD = aD(1435);
    const TD = (0, cD.forwardRef)((function(DD, ED) {
      let {
        icon: aD,
        title: cD,
        sub: TD,
        expanded: vD,
        onClick: nD
      } = DD;
      return (0, kD.jsxs)("button", {
        ref: ED,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": vD,
        onClick: nD,
        children: [(0, kD.jsx)(mD.e, {
          name: aD,
          className: "FeaturedSettingsEntryIcon"
        }), (0, kD.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, kD.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: cD
          }), (0, kD.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: TD
          })]
        }), (0, kD.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13836: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1435);

    function TD(DD) {
      let {
        label: ED,
        value: aD,
        swatches: cD,
        customLabel: TD,
        onChange: vD
      } = DD;
      const nD = !cD.some((DD => DD.colour === aD));
      return (0, kD.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, kD.jsx)("div", {
          className: "SliderText",
          children: ED
        }), (0, kD.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ED,
          children: [cD.map((DD => (0, kD.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": DD.colour === aD,
            "aria-label": DD.label,
            "data-pad-focusable": !0,
            className: mD()("SettingsSwatch", {
              Selected: DD.colour === aD
            }),
            style: {
              background: DD.colour
            },
            onClick: () => {
              vD(DD.colour)
            }
          }, DD.colour))), (0, kD.jsx)("label", {
            className: mD()("SettingsSwatch SettingsSwatchCustom", {
              Selected: nD
            }),
            style: nD ? {
              background: aD
            } : void 0,
            title: TD,
            "data-pad-focusable": !0,
            children: (0, kD.jsx)("input", {
              type: "color",
              "aria-label": TD,
              value: aD,
              onChange: DD => {
                vD(DD.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11157: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => VD,
      g: () => AD,
      i: () => eD,
      k: () => MD
    });
    var cD = aD(70),
      mD = aD(11161),
      kD = aD(7544),
      TD = aD(1883),
      vD = aD(5867),
      nD = aD(1399),
      sD = aD.n(nD),
      ID = aD(25),
      uD = aD(2238),
      yD = aD(1870),
      SD = aD(2478),
      CD = aD(11154),
      FD = aD(11187),
      jD = aD(1435);

    function VD(DD) {
      let {
        label: ED,
        onClick: aD,
        checked: cD,
        circleInfoText: mD,
        className: vD,
        disabled: nD,
        note: ID
      } = DD;
      return (0, jD.jsxs)("div", {
        "aria-disabled": nD || void 0,
        "data-pad-focusable": !0,
        className: sD()("SettingBox CheckboxContainer", {
          [vD]: vD,
          SettingBoxDisabled: nD
        }),
        onClick: () => {
          nD || aD(!cD)
        },
        children: [(0, jD.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, jD.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, jD.jsx)(kD.d, {
              className: "SettingsCheckbox",
              checked: cD,
              disabled: nD,
              onChange: () => {}
            })
          }), (0, jD.jsxs)("div", {
            className: "CheckboxText",
            children: [ED, mD && (0, jD.jsx)("span", {
              onClick: DD => DD.stopPropagation(),
              children: (0, jD.jsx)(TD.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: mD
              })
            })]
          })]
        }), ID && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: ID
        })]
      })
    }

    function eD(DD) {
      let {
        name: ED,
        onChange: aD,
        min: mD,
        max: kD,
        step: vD,
        initValue: nD,
        circleInfoText: ID,
        format: uD,
        formatLabel: yD = uD,
        className: SD,
        padStep: CD,
        disabled: FD = !1,
        selectableMax: VD,
        cappedNote: eD,
        cappedNoteOnPush: bD = !1,
        note: WD,
        onChangeComplete: MD,
        labelAction: AD
      } = DD;
      const [PD, ND] = (0, cD.useState)(nD), GD = (0, cD.useRef)(nD), [tD, KD] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        nD !== GD.current && KD(!1), GD.current = nD, ND(nD)
      }), [nD]), (0, cD.useEffect)((() => {
        KD(!1)
      }), [VD]);
      const HD = void 0 !== VD && VD < kD,
        QD = HD ? {
          "--slider-selectable": (VD - mD) / (kD - mD)
        } : void 0,
        rD = HD && eD && (!bD || tD) ? eD : WD,
        qD = (0, jD.jsxs)("div", {
          className: "SliderText",
          children: [`${ED}: ${yD?yD(PD):PD}`, ID && (0, jD.jsx)(TD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ID
          })]
        });
      return (0, jD.jsxs)("div", {
        className: sD()("SettingBox SettingsSliderDiv", {
          [SD]: SD,
          SettingBoxDisabled: FD,
          SliderCapped: HD
        }),
        style: QD,
        children: [void 0 === AD && qD, void 0 !== AD && (0, jD.jsxs)("div", {
          className: "SliderHeader",
          children: [qD, AD]
        }), (0, jD.jsx)("div", {
          className: "SliderDiv",
          children: (0, jD.jsx)(wD, {
            value: PD,
            min: mD,
            max: kD,
            step: vD,
            onChange: DD => {
              if (HD && DD > VD && KD(!0), HD && DD >= VD && PD === VD) return;
              const ED = HD ? Math.min(DD, VD) : DD;
              HD && ED < VD && KD(!1), GD.current = ED, ND(ED), aD(ED)
            },
            onChangeComplete: MD && (() => {
              MD(GD.current)
            }),
            format: uD,
            padStep: CD,
            disabled: FD
          })
        }), rD && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: rD
        })]
      })
    }
    const bD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function WD(DD) {
      var ED;
      return (null !== (ED = String(DD).split(".")[1]) && void 0 !== ED ? ED : "").length
    }

    function wD(DD) {
      let {
        value: ED,
        min: aD,
        max: kD,
        step: TD,
        onChange: vD,
        orientation: nD,
        reverse: sD,
        setIsChanging: ID,
        tooltip: uD,
        labels: yD,
        handleLabel: SD,
        format: VD,
        onChangeStart: eD,
        onChangeComplete: wD,
        padStep: MD,
        disabled: AD = !1
      } = DD;
      const PD = (0, cD.useRef)(null),
        ND = (0, cD.useRef)(null);
      (0, cD.useLayoutEffect)((() => {
        var DD, ED, aD;
        const cD = null !== (DD = null === (ED = PD.current) || void 0 === ED ? void 0 : ED.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
        null === cD || void 0 === cD || cD.setAttribute("data-pad-slider", ""), null === cD || void 0 === cD || cD.setAttribute("data-pad-focusable", ""), null === cD || void 0 === cD || null === (aD = cD.querySelector(".rangeslider__handle")) || void 0 === aD || aD.setAttribute("data-pad-slider-handle", ""), ND.current = cD
      }), []), (0, cD.useLayoutEffect)((() => {
        var DD, ED;
        AD ? null === (DD = ND.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (ED = ND.current) || void 0 === ED || ED.removeAttribute("aria-disabled")
      }), [AD]);
      const GD = Math.max(WD(TD), WD(aD)),
        tD = DD => {
          if (DD >= kD) return kD;
          if (DD <= aD) return aD;
          const ED = Number((Math.round((DD - aD) / TD) * TD + aD).toFixed(GD));
          return Math.min(kD, Math.max(aD, ED))
        },
        KD = (0, cD.useRef)(wD);
      KD.current = wD, (0, cD.useEffect)((() => {
        const DD = PD.current;
        if (!DD) return;
        const ED = DD => {
          var ED;
          bD.has(DD.key) && (null === (ED = KD.current) || void 0 === ED || ED.call(KD))
        };
        return DD.addEventListener("keyup", ED), () => {
          DD.removeEventListener("keyup", ED)
        }
      }), []);
      const HD = (0, cD.useRef)(null),
        QD = (0, cD.useRef)((() => {}));
      QD.current = () => {
        null === ID || void 0 === ID || ID(!1), null === wD || void 0 === wD || wD()
      }, (0, cD.useLayoutEffect)((() => {
        const DD = HD.current,
          ED = PD.current;
        let aD = !1;
        const cD = () => {
            DD.state.active && DD.handleEnd()
          },
          mD = DD => {
            aD = Array.from(DD.touches).some((DD => DD.target instanceof Node && ED.contains(DD.target))), "touchcancel" !== DD.type || aD || cD()
          },
          kD = () => {
            aD || document.hasFocus() || cD()
          },
          TD = DD => {
            aD || DD.buttons !== 1 << [0, 2, 1][DD.button] || cD()
          };
        return ED.addEventListener("touchstart", mD, !0), ED.addEventListener("touchend", mD, !0), ED.addEventListener("touchcancel", mD, !0), window.addEventListener("blur", kD), document.addEventListener("mousedown", TD, !0), () => {
          ED.removeEventListener("touchstart", mD, !0), ED.removeEventListener("touchend", mD, !0), ED.removeEventListener("touchcancel", mD, !0), window.removeEventListener("blur", kD), document.removeEventListener("mousedown", TD, !0), document.removeEventListener("mousemove", DD.handleDrag), document.removeEventListener("mouseup", DD.handleEnd), DD.state.active && QD.current()
        }
      }), []);
      const rD = (0, cD.useRef)(!1);
      return (0, CD.i)(ND, {
        adjust: DD => {
          if (AD) return;
          const cD = null !== MD && void 0 !== MD ? MD : Math.max(TD, Math.round((kD - aD) / 20 / TD) * TD),
            mD = tD(ED + DD * cD * (sD ? -1 : 1));
          mD !== ED && (null === eD || void 0 === eD || eD(), vD(mD), null === wD || void 0 === wD || wD())
        },
        setFraction: DD => {
          if (AD) return;
          const cD = tD(aD + (sD ? 1 - DD : DD) * (kD - aD));
          cD !== ED && (rD.current || (rD.current = !0, null === eD || void 0 === eD || eD()), vD(cD))
        },
        endDrag: () => {
          rD.current && (rD.current = !1, null === wD || void 0 === wD || wD())
        }
      }), (0, jD.jsx)("div", {
        ref: PD,
        style: {
          display: "contents"
        },
        ...FD.e,
        children: (0, jD.jsx)(mD.e, {
          ref: HD,
          value: ED,
          min: aD,
          max: kD,
          step: TD,
          onChange: (DD, ED) => {
            if ("keydown" !== ED.type) {
              if ("mousemove" === ED.type && 0 === ED.buttons) return void HD.current.handleEnd();
              if (HD.current.state.limit <= 0) return
            }
            vD(tD(DD))
          },
          orientation: nD,
          reverse: sD,
          tooltip: uD,
          labels: yD,
          handleLabel: SD,
          format: VD,
          onChangeStart: () => {
            null === eD || void 0 === eD || eD(), null === ID || void 0 === ID || ID(!0)
          },
          onChangeComplete: () => {
            QD.current()
          }
        })
      })
    }
    async function MD() {
      const DD = yD.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== ID.d.get("gameState") || (0, uD.t)() ? "confirm" : "cancel"
      });
      !0 === await DD.getResult() && (0, SD.reloadBloxd)()
    }

    function AD(DD) {
      let {
        label: ED,
        options: aD,
        value: cD,
        onChange: mD,
        circleInfoText: kD,
        note: nD
      } = DD;
      return (0, jD.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, jD.jsxs)("div", {
          className: "SliderText",
          children: [ED, kD && (0, jD.jsx)(TD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kD
          })]
        }), (0, jD.jsx)(vD.c, {
          ariaLabel: ED,
          options: aD,
          value: cD,
          onChange: mD
        }), nD && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: nD
        })]
      })
    }
  },
  13579: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD,
      c: () => jD,
      e: () => ID,
      i: () => eD,
      l: () => bD,
      o: () => yD
    });
    var cD = aD(2345),
      mD = aD(1618);
    const kD = DD => DD >= 56320 && DD <= 57343,
      TD = DD => DD >= 55296 && DD <= 56319,
      vD = (DD, ED) => ED >= 2 && kD(DD.charCodeAt(ED - 1)) && TD(DD.charCodeAt(ED - 2)) ? ED - 2 : Math.max(0, ED - 1),
      nD = (DD, ED) => {
        let aD;
        var cD, mD;
        return aD = DD.start !== DD.end ? ED < 0 ? DD.start : DD.end : ED < 0 ? vD(DD.value, DD.start) : (cD = DD.value, (mD = DD.start) + 1 < cD.length && TD(cD.charCodeAt(mD)) && kD(cD.charCodeAt(mD + 1)) ? mD + 2 : Math.min(cD.length, mD + 1)), {
          value: DD.value,
          start: aD,
          end: aD
        }
      },
      sD = ["text", "search", "url", "email", "tel", "password", "number"],
      ID = DD => !(!(0, mD.e)(DD) || DD.isContentEditable || DD.hasAttribute("data-pad-no-osk")) && (DD instanceof HTMLTextAreaElement || DD instanceof HTMLInputElement && sD.includes(DD.type)),
      uD = DD => null !== DD.selectionStart,
      yD = DD => {
        var ED, aD;
        const {
          value: cD
        } = DD;
        return {
          value: cD,
          start: null !== (ED = DD.selectionStart) && void 0 !== ED ? ED : cD.length,
          end: null !== (aD = DD.selectionEnd) && void 0 !== aD ? aD : cD.length
        }
      },
      SD = (DD, ED, aD) => {
        if (DD.readOnly) return;
        const mD = DD instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(mD, "value").set.call(DD, ED.value), uD(DD) && DD.setSelectionRange(ED.start, ED.end), (0, cD.d)(DD, new InputEvent("input", {
          bubbles: !0,
          inputType: aD
        }))
      };
    let CD = !1;
    const FD = (DD, ED) => !!document.execCommand(DD, !1, ED) || (CD || (CD = !0, console.warn(`execCommand("${DD}") failed; the on-screen keyboard is setting the value directly`)), !1),
      jD = (DD, ED) => {
        FD("insertText", ED) || SD(DD, function(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const cD = DD.value.slice(0, DD.start),
            mD = DD.value.slice(DD.end);
          let kD = aD < 0 ? ED.length : Math.max(0, aD - cD.length - mD.length);
          kD > 0 && kD < ED.length && TD(ED.charCodeAt(kD - 1)) && kD--;
          const vD = ED.slice(0, kD),
            nD = cD.length + vD.length;
          return {
            value: cD + vD + mD,
            start: nD,
            end: nD
          }
        }(yD(DD), ED, DD.maxLength), "insertText")
      },
      VD = DD => {
        FD("delete") || SD(DD, (DD => {
          const ED = DD.start === DD.end ? vD(DD.value, DD.start) : DD.start;
          return {
            value: DD.value.slice(0, ED) + DD.value.slice(DD.end),
            start: ED,
            end: ED
          }
        })(yD(DD)), "deleteContentBackward")
      },
      eD = (DD, ED) => {
        if (!uD(DD)) return;
        const aD = nD(yD(DD), ED);
        DD.setSelectionRange(aD.start, aD.end)
      },
      bD = DD => {
        uD(DD) && 0 === DD.selectionStart && 0 === DD.selectionEnd && DD.setSelectionRange(DD.value.length, DD.value.length)
      }
  },
  13785: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      g: () => kD,
      h: () => TD,
      l: () => mD,
      o: () => vD
    });
    var cD = aD(2803);
    const mD = "controllerPadShopOpen",
      kD = DD => cD.t.includes(DD),
      TD = DD => Object.values(DD).some((DD => !1 !== DD.canBuy && !DD.isRewardedAd)),
      vD = (DD, ED, aD) => {
        var cD, mD, TD, vD;
        const nD = DD.filter((DD => !kD(DD))),
          sD = null !== ED && DD.includes(ED) ? ED : null;
        return null !== sD && !kD(sD) && aD(sD) ? sD : null !== (cD = null !== (mD = null !== (TD = null !== (vD = nD.find(aD)) && void 0 !== vD ? vD : nD[0]) && void 0 !== TD ? TD : sD) && void 0 !== mD ? mD : DD[0]) && void 0 !== cD ? cD : null
      },
      nD = DD => DD.userInput || DD.isRewardedAd || "boolean" === typeof DD.isSelected ? null : JSON.stringify([DD.image, DD.cost, DD.currency, DD.amount, DD.customTitle, DD.buyButtonText, DD.description, DD.canBuy])
  },
  13807: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      d: () => ID
    });
    var cD = aD(70),
      mD = aD(2e3),
      kD = aD(2765),
      TD = aD(1953),
      vD = aD(1975),
      nD = aD(1435);
    const sD = () => {
        const DD = (0, TD.o)();
        if ((0, cD.useEffect)((() => {
            (0, TD.h)()
          }), []), !DD) return null;
        const {
          ControllerCategory: ED
        } = DD;
        return (0, nD.jsx)(vD.d, {
          children: (0, nD.jsx)(ED, {})
        })
      },
      ID = () => {
        var DD;
        const ED = (0, TD.o)(),
          [, aD] = (0, cD.useReducer)((DD => DD + 1), 0);
        return (0, mD.e)(kD.d, aD), null !== (DD = null === ED || void 0 === ED ? void 0 : ED.hasActivePad()) && void 0 !== DD && DD
      }
  },
  13570: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => tD,
      C: () => AD,
      D: () => PD,
      H: () => VD,
      K: () => sD,
      O: () => uD,
      c: () => eD,
      f: () => GD,
      i: () => MD,
      l: () => wD,
      n: () => FD,
      p: () => jD,
      r: () => SD,
      u: () => CD,
      y: () => ND,
      z: () => ID
    });
    var cD = aD(28),
      mD = aD(2345),
      kD = aD(13573),
      TD = aD(13579),
      vD = aD(3333),
      nD = aD(2358);
    const sD = DD => (0, TD.e)(DD),
      ID = DD => {
        const ED = DD.getBoundingClientRect();
        return {
          x: ED.left + ED.width / 2,
          y: ED.top + ED.height / 2
        }
      },
      uD = (DD, ED, aD) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: DD.x,
        clientY: DD.y,
        screenX: DD.x,
        screenY: DD.y,
        button: ED,
        buttons: aD,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      yD = (DD, ED) => {
        (0, mD.d)(DD, ED)
      },
      SD = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const cD = 0 === aD ? 1 : 2;
        yD(DD, new PointerEvent("pointerdown", uD(ED, aD, cD))), yD(DD, new MouseEvent("mousedown", uD(ED, aD, cD)))
      },
      CD = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        yD(DD, new PointerEvent("pointerup", uD(ED, aD, 0))), yD(DD, new MouseEvent("mouseup", uD(ED, aD, 0)))
      },
      FD = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        SD(DD, ED, aD), CD(DD, ED, aD), yD(DD, 0 === aD ? new MouseEvent("click", uD(ED, 0, 0)) : new MouseEvent("contextmenu", uD(ED, 2, 0)))
      },
      jD = function(DD, ED, aD) {
        let {
          leaveBelow: cD = null,
          enterBelow: mD = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (DD !== ED) {
          if (null !== DD && void 0 !== DD && DD.isConnected) {
            const mD = {
              ...uD(aD, 0, 0),
              relatedTarget: ED
            };
            yD(DD, new PointerEvent("pointerout", mD)), yD(DD, new MouseEvent("mouseout", mD));
            const kD = DD => !!ED && DD.contains(ED) || !!cD && DD.contains(cD);
            for (let ED = DD; ED && !kD(ED); ED = ED.parentElement) yD(ED, new PointerEvent("pointerleave", {
              ...mD,
              bubbles: !1
            })), yD(ED, new MouseEvent("mouseleave", {
              ...mD,
              bubbles: !1
            }))
          }
          if (ED) {
            const cD = {
              ...uD(aD, 0, 0),
              relatedTarget: DD
            };
            yD(ED, new PointerEvent("pointerover", cD)), yD(ED, new MouseEvent("mouseover", cD));
            const kD = [],
              TD = ED => !(null === DD || void 0 === DD || !DD.isConnected) && ED.contains(DD) || !!mD && ED.contains(mD);
            for (let DD = ED; DD && !TD(DD); DD = DD.parentElement) kD.push(DD);
            for (const DD of kD.reverse()) yD(DD, new PointerEvent("pointerenter", {
              ...cD,
              bubbles: !1
            })), yD(DD, new MouseEvent("mouseenter", {
              ...cD,
              bubbles: !1
            }));
            yD(ED, new PointerEvent("pointermove", uD(aD, 0, 0))), yD(ED, new MouseEvent("mousemove", uD(aD, 0, 0)))
          }
        } else ED && (yD(ED, new PointerEvent("pointermove", uD(aD, 0, 0))), yD(ED, new MouseEvent("mousemove", uD(aD, 0, 0))))
      },
      VD = DD => {
        cD.l.Ou(kD.e, DD)
      },
      eD = DD => {
        if (sD(DD)) return void VD(DD);
        const ED = DD.hasAttribute("data-pad-focusable") ? DD.querySelector("a[href]") : null,
          aD = null !== ED && void 0 !== ED ? ED : DD;
        FD(aD, ID(aD))
      },
      bD = ".Dropdown-root.is-open",
      WD = DD => {
        const ED = DD.querySelector(".Dropdown-control");
        return (0, nD.h)((() => {
          eD(ED)
        })), ED
      },
      wD = DD => {
        var ED;
        const aD = null !== (ED = DD.closest(bD)) && void 0 !== ED ? ED : DD.querySelector(bD);
        return aD ? WD(aD) : null
      },
      MD = DD => {
        for (const ED of document.querySelectorAll(bD)) ED.contains(DD) || WD(ED)
      },
      AD = DD => null !== DD.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      PD = DD => {
        const ED = DD ? document.elementFromPoint(DD.x, DD.y) : null;
        return !(null === ED || void 0 === ED || !ED.closest("[data-pad-repeat]"))
      },
      ND = DD => {
        var ED;
        return null !== (ED = [...DD.querySelectorAll("[data-pad-back]")].find(vD.q)) && void 0 !== ED ? ED : null
      },
      GD = DD => {
        const ED = ND(DD);
        return !!ED && (eD(ED), !0)
      },
      tD = DD => {
        var ED, aD, cD, mD;
        return null !== (ED = null !== (aD = null !== (cD = DD.getAttribute("data-pad-key")) && void 0 !== cD ? cD : DD.getAttribute("href")) && void 0 !== aD ? aD : null === (mD = DD.querySelector("a[href]")) || void 0 === mD ? void 0 : mD.getAttribute("href")) && void 0 !== ED ? ED : null
      }
  },
  11154: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => TD
    });
    var cD = aD(70);
    const mD = new WeakMap,
      kD = DD => {
        var ED;
        const aD = DD.closest("[data-pad-slider]");
        return aD && null !== (ED = mD.get(aD)) && void 0 !== ED ? ED : null
      },
      TD = (DD, ED) => {
        const aD = (0, cD.useRef)(ED);
        aD.current = ED, (0, cD.useEffect)((() => {
          if (DD.current) return ((DD, ED) => (mD.set(DD, ED), () => {
            mD.get(DD) === ED && mD.delete(DD)
          }))(DD.current, {
            adjust: DD => {
              aD.current.adjust(DD)
            },
            setFraction: DD => {
              aD.current.setFraction(DD)
            },
            endDrag: () => {
              aD.current.endDrag()
            }
          })
        }), [DD])
      }
  },
  13744: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => mD
    });
    let cD = null;

    function mD() {
      cD = performance.now()
    }

    function kD() {
      return cD
    }
  },
  13813: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => TD,
      j: () => vD,
      m: () => nD
    });
    var cD = aD(28);
    const mD = "touchSprintChanged";
    let kD = !0;

    function TD() {
      return kD
    }

    function vD(DD) {
      DD !== kD && (kD = DD, cD.l.Ou(mD, DD))
    }

    function nD(DD, ED) {
      return null !== DD && null !== ED && DD > ED
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
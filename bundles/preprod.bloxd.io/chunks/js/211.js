export const id = 211;
export const ids = [211];
export const modules = {
  13532: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(20),
      sZ = QZ(1509),
      GZ = QZ(10927),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        note: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), {
        clientEscMenuOptions: yZ
      } = (0, aZ.p)(["clientEscMenuOptions"]);
      return (0, pZ.jsx)(GZ.b, {
        label: QZ("touchSettings:actionButtons"),
        checked: yZ.touchActionButtons,
        onClick: ZZ => {
          aZ.e.setClientEscMenuOptions({
            touchActionButtons: ZZ
          })
        },
        circleInfoText: QZ("touchSettings:actionButtonsInfo"),
        note: fZ
      })
    }
  },
  13524: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => Ia,
      g: () => ga
    });
    var aZ = QZ(1509),
      sZ = QZ(74),
      GZ = QZ(2611),
      pZ = QZ(2619),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(1581),
      gZ = QZ(1909),
      IZ = QZ(20),
      CZ = QZ(116),
      KZ = QZ(774),
      vZ = QZ(10927),
      uZ = QZ(4573),
      qZ = QZ(2623),
      zZ = QZ(2626),
      hZ = QZ(13528),
      oZ = QZ(13532),
      nZ = QZ(481),
      JZ = QZ(1395);
    const cZ = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function bZ() {
      const {
        t: ZZ
      } = (0, aZ.J)(), {
        joystickMode: fZ,
        touchSpeedCurve: QZ,
        autorun: sZ,
        jumpLock: GZ,
        touchEdgeGuard: pZ
      } = (0, IZ.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(vZ.f, {
          label: ZZ("settingsMenu:joystick"),
          options: nZ.Tb.map((fZ => ({
            value: fZ,
            label: ZZ(cZ[fZ])
          }))),
          value: fZ,
          onChange: ZZ => {
            IZ.e.setClientEscMenuOptions({
              joystickMode: ZZ
            })
          },
          circleInfoText: ZZ("settingsMenu:joystickInfo")
        }), (0, JZ.jsx)(vZ.b, {
          label: ZZ("settingsMenu:preciseWalking"),
          checked: QZ,
          onClick: ZZ => {
            IZ.e.setClientEscMenuOptions({
              touchSpeedCurve: ZZ
            })
          },
          circleInfoText: ZZ("settingsMenu:preciseWalkingInfo")
        }), (0, JZ.jsx)(vZ.b, {
          label: ZZ("settingsMenu:autoRun"),
          checked: sZ,
          onClick: ZZ => {
            IZ.e.setClientEscMenuOptions({
              autorun: ZZ
            })
          },
          circleInfoText: ZZ("settingsMenu:autoRunInfo")
        }), (0, JZ.jsx)(vZ.b, {
          label: ZZ("settingsMenu:jumpLock"),
          checked: GZ,
          onClick: ZZ => {
            IZ.e.setClientEscMenuOptions({
              jumpLock: ZZ
            })
          },
          circleInfoText: ZZ("settingsMenu:jumpLockInfo")
        }), (0, JZ.jsx)(vZ.b, {
          label: ZZ("touchSettings:stopAtEdges"),
          checked: pZ,
          onClick: ZZ => {
            IZ.e.setClientEscMenuOptions({
              touchEdgeGuard: ZZ
            })
          },
          circleInfoText: ZZ("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var AZ = QZ(1937),
      WZ = QZ(13539),
      SZ = QZ(4645),
      LZ = QZ(4713);

    function eZ() {
      const {
        t: ZZ
      } = (0, aZ.J)(), {
        gameState: fZ
      } = (0, IZ.p)(["gameState"]), QZ = (0, WZ.l)((0, uZ.i)("runningSpeed"), (0, uZ.i)("walkingSpeed")), sZ = !(0, SZ.y)((0, LZ.c)().hudElements, "sprint");
      return "inGame" !== fZ || QZ ? (0, JZ.jsx)(vZ.b, {
        label: ZZ("touchSettings:sprintKey"),
        checked: sZ,
        onClick: ZZ => {
          (0, SZ.fb)("sprint", !ZZ), (0, AZ.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ZZ ? "show" : "hide"
          })
        },
        circleInfoText: ZZ("touchSettings:sprintKeyInfo")
      }) : null
    }
    var MZ = QZ(13541);

    function XZ() {
      const {
        t: ZZ
      } = (0, aZ.J)(), {
        clientEscMenuOptions: fZ
      } = (0, IZ.p)(["clientEscMenuOptions"]);
      return (0, MZ.d)() ? (0, JZ.jsx)(vZ.b, {
        label: ZZ("settingsMenu:vibration"),
        checked: fZ.vibration,
        onClick: ZZ => {
          IZ.e.setClientEscMenuOptions({
            vibration: ZZ
          })
        },
        circleInfoText: ZZ("settingsMenu:vibrationInfo")
      }) : null
    }
    var dZ = QZ(92),
      EZ = QZ(13548),
      tZ = QZ(1829),
      iZ = QZ(1791),
      HZ = QZ(1857),
      PZ = QZ(8217);

    function UZ(ZZ) {
      let {
        className: fZ,
        keepPlace: QZ
      } = ZZ;
      return QZ ? (0, JZ.jsx)("div", {
        className: rZ()(fZ, "Placeholder")
      }) : null
    }

    function kZ(ZZ) {
      let {
        id: fZ,
        elements: QZ,
        actionButtons: sZ,
        keyNames: GZ,
        className: pZ,
        keepPlace: yZ,
        onHidden: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, aZ.J)();
      if (!PZ.m[fZ].hide) return (0, JZ.jsx)(UZ, {
        className: pZ,
        keepPlace: yZ
      });
      const IZ = (0, SZ.y)(QZ, fZ);
      return (0, JZ.jsx)(gZ.U, {
        className: pZ,
        ariaLabel: NZ(IZ ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, PZ.x)(fZ, sZ, NZ, GZ)
        }),
        pressed: !IZ,
        onClick: () => {
          rZ(fZ, !IZ)
        },
        children: (0, JZ.jsx)(tZ.d, {
          name: IZ ? "eye-slash" : "eye"
        })
      })
    }

    function VZ(ZZ) {
      var fZ, QZ;
      let {
        id: sZ,
        elements: GZ,
        actionButtons: pZ,
        keyNames: yZ,
        className: rZ,
        keepPlace: NZ,
        onlyWhenMoved: IZ,
        locked: CZ,
        sizeOnly: KZ = !1,
        onReset: vZ
      } = ZZ;
      const {
        t: uZ
      } = (0, aZ.J)(), qZ = KZ ? 1 === (null !== (fZ = null === (QZ = GZ[sZ]) || void 0 === QZ ? void 0 : QZ[2]) && void 0 !== fZ ? fZ : 1) : (0, SZ.N)(GZ[sZ]);
      return IZ && qZ ? (0, JZ.jsx)(UZ, {
        className: rZ,
        keepPlace: NZ
      }) : (0, JZ.jsx)(gZ.U, {
        className: rZ,
        disabled: qZ || CZ,
        ariaLabel: uZ("hudLayout:resetElement", {
          name: (0, PZ.x)(sZ, pZ, uZ, yZ)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: sZ
        },
        onClick: ZZ => {
          IZ && OZ(ZZ.currentTarget), vZ(sZ)
        },
        children: (0, JZ.jsx)(tZ.d, {
          name: "rotate-left"
        })
      })
    }

    function DZ(ZZ) {
      let {
        id: fZ,
        actionButtons: QZ,
        keyNames: sZ,
        className: GZ,
        keepPlace: pZ,
        locked: yZ,
        lockable: rZ,
        onLocked: NZ
      } = ZZ;
      const {
        t: IZ
      } = (0, aZ.J)();
      return rZ || yZ ? (0, JZ.jsx)(gZ.U, {
        className: GZ,
        ariaLabel: IZ(yZ ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, PZ.x)(fZ, QZ, IZ, sZ)
        }),
        pressed: yZ,
        active: yZ,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${yZ?"unlock":"lock"}:${fZ}`
        },
        onClick: () => {
          NZ(fZ, !yZ)
        },
        children: (0, JZ.jsx)(tZ.d, {
          name: yZ ? "lock" : "lock-open"
        })
      }) : (0, JZ.jsx)(UZ, {
        className: GZ,
        keepPlace: pZ
      })
    }

    function YZ(ZZ) {
      let {
        className: fZ,
        open: QZ,
        name: sZ,
        onToggle: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, aZ.J)();
      return (0, JZ.jsx)(gZ.U, {
        className: fZ,
        ariaLabel: pZ(QZ ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: sZ
        }),
        pressed: QZ,
        analyticsClick: {
          id: "hud_layout.children",
          value: QZ ? "close" : "open"
        },
        onClick: () => {
          GZ(!QZ)
        },
        children: (0, JZ.jsx)(tZ.d, {
          name: QZ ? "angle-up" : "angle-down"
        })
      })
    }

    function OZ(ZZ) {
      const fZ = ZZ.closest("[data-hud-row]"),
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.querySelector(".HudElementRowName");
      fZ && QZ && function(ZZ, fZ) {
        var QZ;
        ZZ.contains(document.activeElement) && fZ.focus({
          preventScroll: !0
        }), null === (QZ = (0, HZ.e)()) || void 0 === QZ || QZ.handOverPadFocus(ZZ, fZ)
      }(fZ, QZ)
    }

    function FZ() {
      const {
        t: ZZ
      } = (0, aZ.J)();
      return (0, JZ.jsx)(gZ.U, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ZZ => {
          OZ(ZZ.currentTarget), IZ.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ZZ("hudLayout:fixJoystick")
      })
    }
    var TZ = QZ(1590),
      RZ = QZ(5412),
      mZ = QZ(6141),
      lZ = QZ(8191),
      xZ = QZ(8208);
    const wZ = 1.65,
      jZ = .68,
      BZ = 1,
      Zf = 14,
      ff = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Qf = 5,
      af = ["Above", "Below", "Left", "Right"],
      sf = (ZZ, fZ) => ZZ.left <= fZ.left && ZZ.top <= fZ.top && ZZ.right >= fZ.right && ZZ.bottom >= fZ.bottom;
    var Gf = QZ(4707),
      pf = QZ(4719),
      yf = QZ(6557),
      rf = QZ(167),
      Nf = QZ(1923),
      gf = QZ(8204),
      If = QZ(4630);
    const Cf = ZZ => ({
      [PZ.i]: ZZ
    });

    function Kf(ZZ) {
      let {
        id: fZ,
        slot: QZ,
        icon: aZ,
        label: GZ,
        hidden: pZ,
        className: yZ,
        face: NZ
      } = ZZ;
      const gZ = (0, sZ.useRef)(null);
      return (0, sZ.useLayoutEffect)((() => {
        NZ && gZ.current && (0, gf.k)(gZ.current, NZ)
      }), [NZ]), (0, JZ.jsxs)("div", {
        className: rZ()("TouchKeyHit", `TouchSlot${QZ}`, yZ, {
          HudPreviewGhost: pZ.has(fZ)
        }),
        ...Cf(fZ),
        children: [NZ && (0, JZ.jsx)("div", {
          ref: gZ,
          className: rZ()("TouchKey", {
            Labelled: NZ.classList.contains("Labelled")
          })
        }), !NZ && (0, JZ.jsxs)("div", {
          className: rZ()("TouchKey", {
            Labelled: void 0 !== GZ
          }),
          children: [aZ && (0, JZ.jsx)(tZ.d, {
            name: aZ
          }), void 0 !== GZ && (0, JZ.jsx)("span", {
            className: "TouchKeyLabel",
            children: GZ
          })]
        })]
      })
    }

    function vf(ZZ) {
      let {
        item: fZ,
        selected: QZ
      } = ZZ;
      const aZ = (0, sZ.useRef)(null);
      return (0, sZ.useLayoutEffect)((() => {
        aZ.current && (0, gf.k)(aZ.current, fZ)
      }), [fZ]), (0, JZ.jsx)("div", {
        ref: aZ,
        className: rZ()("InvenItem", {
          Selected: QZ
        })
      })
    }
    const uf = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function qf(ZZ) {
      let {
        id: fZ,
        hidden: QZ,
        parked: aZ,
        unslotted: sZ
      } = ZZ;
      return (0, JZ.jsx)("div", {
        className: rZ()("TopRightIcon", pf.p[fZ], {
          HudPreviewGhost: QZ.has(fZ),
          [Gf.b]: void 0 !== aZ,
          [Gf.e]: sZ
        }),
        style: void 0 === aZ ? void 0 : {
          "--parked": aZ
        },
        children: (0, JZ.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Cf(fZ),
          children: (0, JZ.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, JZ.jsx)(tZ.d, {
              name: uf[fZ]
            })
          })
        })
      })
    }

    function zf(ZZ) {
      let {
        portraitPhone: fZ,
        hidden: QZ,
        moved: aZ
      } = ZZ;
      const sZ = [...SZ.L].reverse(),
        GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ))),
        pZ = (0, If.c)();
      return (0, JZ.jsx)("div", {
        className: rZ()("TopRightIcons TouchInGame", {
          Column: fZ
        }),
        children: sZ.map((ZZ => {
          const fZ = GZ.indexOf(ZZ);
          return [(0, JZ.jsx)(qf, {
            id: ZZ,
            hidden: QZ,
            parked: fZ < 0 ? void 0 : fZ,
            unslotted: QZ.has(ZZ) && aZ.has(ZZ)
          }, ZZ), "settings" === ZZ && pZ && (0, JZ.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, JZ.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, JZ.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, JZ.jsx)(tZ.d, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function hf(ZZ) {
      let {
        social: fZ,
        hidden: QZ,
        moved: aZ
      } = ZZ;
      const sZ = SZ.Z.filter((ZZ => fZ || "social" !== ZZ)),
        GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ)));
      return (0, JZ.jsx)("div", {
        className: "LeftMenuButtons",
        ...Cf("menuRow"),
        children: sZ.map((ZZ => {
          const fZ = GZ.indexOf(ZZ);
          return (0, JZ.jsxs)("div", {
            className: rZ()("SecondaryButton LeftMenuButton", pf.p[ZZ], {
              HudPreviewGhost: QZ.has(ZZ),
              [Gf.b]: fZ >= 0
            }),
            style: fZ < 0 ? void 0 : {
              "--parked": fZ
            },
            ...Cf(ZZ),
            children: ["settings" === ZZ && (0, JZ.jsx)(Nf.d, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== ZZ && (0, JZ.jsx)(tZ.d, {
              name: uf[ZZ]
            })]
          }, ZZ)
        }))
      })
    }

    function of() {
      return (0, JZ.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, JZ.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, JZ.jsx)("div", {
            className: "SocialBar",
            children: (0, JZ.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, JZ.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, JZ.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, JZ.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, JZ.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, JZ.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, JZ.jsx)(tZ.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, JZ.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, JZ.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, JZ.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, JZ.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, JZ.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, JZ.jsx)(tZ.d, {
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
    const nf = [{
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

    function Jf(ZZ) {
      let {
        ghost: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, aZ.J)();
      return (0, JZ.jsx)("div", {
        className: rZ()("EffectInfosWrapper", {
          HudPreviewGhost: fZ
        }),
        ...Cf("effects"),
        children: nf.map((ZZ => {
          let {
            icon: fZ,
            labelKey: aZ,
            level: sZ,
            leftMs: GZ
          } = ZZ;
          return (0, JZ.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, JZ.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, JZ.jsx)(tZ.d, {
                name: fZ
              })
            }), (0, JZ.jsxs)("div", {
              className: rZ()("EffectInfoRightSide", {
                Untimed: null === GZ
              }),
              children: [(0, JZ.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, JZ.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: QZ(aZ)
                }), sZ > 1 && (0, JZ.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, rf.E)(sZ)
                })]
              }), null !== GZ && (0, JZ.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, rf._)(GZ)
              })]
            })]
          }, aZ)
        }))
      })
    }
    var bf = QZ(7358),
      Af = QZ(7076);
    const Wf = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Sf = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Lf = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ef = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Mf(ZZ) {
      let {
        presence: fZ,
        portraitPhone: QZ,
        hidden: sZ,
        actionButtons: GZ,
        joystickFixed: pZ,
        keysAbove: yZ,
        auraBar: gZ,
        moved: IZ,
        newHud: KZ = !1
      } = ZZ;
      const {
        t: vZ
      } = (0, aZ.J)(), {
        faces: uZ,
        items: qZ
      } = fZ, zZ = ZZ => ({
        HudPreviewGhost: (0, PZ.F)(ZZ, KZ).some((ZZ => sZ.has(ZZ)))
      }), hZ = (0, JZ.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, JZ.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, JZ.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, JZ.jsx)("div", {
          className: "InGameHeaderGameName",
          children: vZ("hudLayout:previewGameName")
        })]
      });
      return (0, JZ.jsxs)("div", {
        className: rZ()("InGameUi HudPreviewInGameUi", {
          [bf.e]: KZ
        }),
        children: [KZ && (0, JZ.jsxs)("div", {
          className: Af.q,
          children: [hZ, (0, JZ.jsx)(hf, {
            social: CZ.featureFlags.useSocialFeatures,
            hidden: sZ,
            moved: IZ
          })]
        }), !KZ && (0, JZ.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: hZ
        }), (0, JZ.jsx)("div", {
          className: "TopLeftElements",
          children: (0, JZ.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, JZ.jsxs)("div", {
              className: rZ()("Chat", {
                MinTouchText: KZ
              }),
              children: [(0, JZ.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [vZ("hudLayout:previewChatLine"), vZ("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), vZ("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ZZ => (0, JZ.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, JZ.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, JZ.jsx)("div", {
                      className: "IndividualText",
                      children: ZZ
                    })
                  })
                }, ZZ)))
              }), !KZ && (0, JZ.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, JZ.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: rZ()("ChatIconWrapper SmallTextLight", zZ("chat")),
                  ...Cf("chat"),
                  children: (0, JZ.jsx)(tZ.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, JZ.jsx)("div", {
                  className: "QuickChat",
                  children: (0, JZ.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: rZ()("QuickChatIconWrapper SmallTextLight", zZ("quickChat")),
                    ...Cf("quickChat"),
                    children: (0, JZ.jsx)(tZ.d, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !KZ && (0, JZ.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, JZ.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, JZ.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, JZ.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Cf("menu"),
                children: (0, JZ.jsx)(zf, {
                  portraitPhone: QZ,
                  hidden: sZ,
                  moved: IZ
                })
              })
            }), CZ.featureFlags.useSocialFeatures && (0, JZ.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, JZ.jsx)(of, {})
            })]
          })
        }), (0, JZ.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, JZ.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, JZ.jsxs)("div", {
            className: "TouchInteractKey",
            ...Cf("interact"),
            children: [(0, JZ.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, JZ.jsx)(tZ.d, {
                name: "hand-back-point-up"
              })
            }), (0, JZ.jsx)("div", {
              children: vZ("hudLayout:previewInteract")
            })]
          })
        }), (0, JZ.jsx)("div", {
          className: "BottomCentre",
          children: (0, JZ.jsxs)("div", {
            className: "BottomElements",
            children: [(0, JZ.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, JZ.jsx)(Jf, {
                ghost: sZ.has("effects")
              })
            }), (0, JZ.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, JZ.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Cf("hotbar"),
                children: (0, JZ.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, JZ.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, JZ.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, JZ.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, JZ.jsx)(tZ.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), gZ && (0, JZ.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, JZ.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, JZ.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, yf.h)("glint"),
                    alt: ""
                  }), (0, JZ.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, JZ.jsx)(NZ.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, JZ.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, JZ.jsx)("div", {
                className: "HotBarRow",
                children: (0, JZ.jsx)("div", {
                  className: rZ()("HotBarContainer Touch", {
                    KeysAbove: yZ
                  }),
                  children: (0, JZ.jsxs)("div", {
                    className: "HotBar",
                    ...Cf("hotbar"),
                    children: [(0, JZ.jsxs)("div", {
                      className: rZ()("TouchInventoryKeys", {
                        NoAuraBar: !gZ
                      }),
                      children: [(0, JZ.jsx)("div", {
                        className: rZ()("TouchInventoryKey ShopKey", zZ("shop"), {
                          Hidden: !fZ.shop
                        }),
                        ...Cf("shop"),
                        children: (0, JZ.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, JZ.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, JZ.jsx)(tZ.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, JZ.jsx)("div", {
                        className: rZ()("TouchInventoryKey BagKey", zZ("bag"), {
                          Hidden: !fZ.bag
                        }),
                        ...Cf("bag"),
                        children: (0, JZ.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, JZ.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, JZ.jsx)(tZ.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, JZ.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== qZ && qZ.map(((ZZ, fZ) => (0, JZ.jsx)(vf, {
                        item: ZZ,
                        selected: ZZ.classList.contains("Selected")
                      }, fZ))), null === qZ && Lf.map((ZZ => {
                        const fZ = ef[ZZ];
                        return (0, JZ.jsx)("div", {
                          className: rZ()("InvenItem", {
                            Selected: 0 === ZZ
                          }),
                          children: fZ && (0, JZ.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, JZ.jsx)(tZ.d, {
                              name: fZ
                            })
                          })
                        }, ZZ)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, JZ.jsx)("div", {
              className: "BottomRightElements",
              children: (0, JZ.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== uZ && gf.i.map((ZZ => {
                  const fZ = uZ[ZZ];
                  return !fZ && "U" === ZZ && GZ && uZ.A ? (0, JZ.jsx)(Kf, {
                    id: "use",
                    slot: ZZ,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: sZ
                  }, ZZ) : fZ && (0, JZ.jsx)(Kf, {
                    id: gf.f[ZZ],
                    slot: ZZ,
                    face: fZ,
                    className: Wf[ZZ],
                    hidden: sZ
                  }, ZZ)
                })), (0, gf.m)(fZ, GZ).map((ZZ => (0, JZ.jsx)(Kf, {
                  id: gf.f[ZZ],
                  slot: ZZ,
                  icon: Sf[ZZ].icon,
                  label: vZ(Sf[ZZ].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: sZ
                }, ZZ))), null === uZ && (0, JZ.jsxs)(JZ.Fragment, {
                  children: [(0, JZ.jsx)(Kf, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: sZ
                  }), (0, JZ.jsx)(Kf, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: sZ
                  }), GZ && (0, JZ.jsxs)(JZ.Fragment, {
                    children: [(0, JZ.jsx)(Kf, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: sZ
                    }), (0, JZ.jsx)(Kf, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: sZ
                    })]
                  }), (0, gf.j)(GZ).map((ZZ => (0, JZ.jsx)(Kf, {
                    id: gf.f[ZZ],
                    slot: ZZ,
                    icon: Sf[ZZ].icon,
                    label: vZ(Sf[ZZ].labelKey),
                    hidden: sZ
                  }, ZZ))), (0, JZ.jsx)(Kf, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: sZ
                  }), (0, JZ.jsx)(Kf, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: sZ
                  }), (0, JZ.jsx)(Kf, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: sZ
                  })]
                })]
              })
            })]
          })
        }), (0, JZ.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, JZ.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, JZ.jsxs)("div", {
              className: rZ()("Joystick Resting HudPreviewJoystick", {
                Floating: !pZ
              }),
              ...Cf("joystick"),
              children: [(0, JZ.jsx)("div", {
                className: "JoystickBase"
              }), (0, JZ.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), fZ.sprint && (0, JZ.jsx)("div", {
            className: rZ()("TouchSprintHit", zZ("sprint"), {
              AtHome: !pZ
            }),
            ...Cf("sprint"),
            children: (0, JZ.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, JZ.jsx)(tZ.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var Xf = QZ(1415),
      df = QZ(7349),
      Ef = QZ(7362);
    const tf = "HudPreviewDoc",
      Hf = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Pf = new Set([tf, ...Object.values(Hf), ...Object.values(Ef.b)]),
      Uf = new Set(SZ.E.map(pf.D)),
      kf = new Set(pf.g),
      Vf = 'style, link[rel="stylesheet"]';

    function Df(ZZ, fZ, QZ, aZ) {
      const sZ = new Map,
        GZ = new Set,
        pZ = new URL(ZZ.baseURI).origin,
        yZ = fZ => {
          var QZ;
          if ("LINK" !== fZ.nodeName) return !0;
          const aZ = null === (QZ = fZ.getAttribute("href")) || void 0 === QZ ? void 0 : QZ.trim();
          if (!aZ) return !1;
          try {
            return new URL(aZ, ZZ.baseURI).origin === pZ
          } catch {
            return !1
          }
        };
      let rZ = null;
      const NZ = () => {
          rZ !== (0 === GZ.size) && (rZ = 0 === GZ.size, null === aZ || void 0 === aZ || aZ(rZ))
        },
        gZ = ZZ => {
          const fZ = ZZ.cloneNode(!0);
          if ("LINK" === fZ.tagName) {
            GZ.add(fZ);
            const ZZ = () => {
              GZ.delete(fZ), NZ()
            };
            fZ.addEventListener("load", ZZ), fZ.addEventListener("error", ZZ), QZ && fZ.addEventListener("load", QZ)
          }
          return fZ
        },
        IZ = () => {
          const aZ = function(ZZ) {
              const fZ = [...ZZ.body.children].filter((ZZ => ZZ.matches(Vf)));
              return [...ZZ.head.querySelectorAll(Vf), ...fZ]
            }(ZZ).filter(yZ),
            pZ = new Set(aZ);
          for (const [ZZ, fZ] of sZ) pZ.has(ZZ) || (fZ.remove(), sZ.delete(ZZ), GZ.delete(fZ));
          let rZ = null;
          for (let ZZ = aZ.length - 1; ZZ >= 0; ZZ--) {
            const GZ = aZ[ZZ];
            let pZ = sZ.get(GZ);
            pZ ? "STYLE" === GZ.tagName && pZ.textContent !== GZ.textContent && (pZ.textContent = GZ.textContent, null === QZ || void 0 === QZ || QZ()) : (pZ = gZ(GZ), sZ.set(GZ, pZ), fZ.head.insertBefore(pZ, rZ)), rZ = pZ
          }
          NZ()
        };
      IZ();
      const CZ = new MutationObserver(IZ);
      return CZ.observe(ZZ.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), CZ.observe(ZZ.body, {
        childList: !0
      }), () => {
        CZ.disconnect()
      }
    }

    function Yf(ZZ, fZ, QZ) {
      const aZ = [...ZZ.documentElement.classList].filter((ZZ => !Pf.has(ZZ) && !kf.has(ZZ))),
        sZ = [...fZ.documentElement.classList].filter((ZZ => kf.has(ZZ))),
        GZ = [tf, Hf.hotbar, Hf.hasShop, Hf.hasBag, ...Object.values(Ef.b)];
      "above" === QZ ? GZ.push(Hf.keysAbove) : "bagOnly" === QZ && GZ.push(Hf.bagOnly), fZ.documentElement.className = [...aZ, ...GZ, ...sZ].join(" ")
    }
    const Of = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      Ff = Object.values(Ef.d);

    function Tf(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const pZ = (0, SZ.G)(QZ, aZ, "joystick"),
        yZ = (0, pf.H)((0, pf.V)(QZ, aZ, sZ), aZ),
        rZ = yZ.classes.filter((ZZ => !Uf.has(ZZ))),
        NZ = fZ.documentElement,
        gZ = QZ.hudLayouts[aZ].hudSafe,
        IZ = (0, pf.L)(gZ, window.innerWidth, window.innerHeight, Rf(), gZ ? (0, pf.Z)(fZ) : 0);
      (0, pf.ab)({
        ...yZ,
        classes: rZ
      }, {
        vars: NZ,
        safe: NZ,
        classes: NZ
      }), NZ.style.setProperty("--preview-joystick-shift-left", `${IZ[3]}px`), NZ.style.setProperty("--preview-joystick-shift-bottom", `${IZ[2]}px`), NZ.style.setProperty("--preview-joystick-scale", String(pZ[2])), (0, df.e)(NZ, fZ, QZ, aZ, GZ);
      for (const CZ of Of) NZ.style.setProperty(CZ, ZZ.documentElement.style.getPropertyValue(CZ) || "0px");
      for (const CZ of Ff) NZ.style.setProperty(CZ, ZZ.documentElement.style.getPropertyValue(CZ))
    }

    function Rf() {
      return (0, pf.U)(IZ.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function mf(ZZ) {
      return (0, pf.y)(Rf(), (0, pf.Z)(ZZ))
    }

    function lf(ZZ, fZ, QZ) {
      const aZ = ZZ.documentElement.style,
        sZ = (0, pf.R)(fZ),
        GZ = aZ.getPropertyValue(sZ);
      try {
        return QZ((ZZ => {
          aZ.setProperty(sZ, String(ZZ))
        }))
      } finally {
        "" === GZ ? aZ.removeProperty(sZ) : aZ.setProperty(sZ, GZ)
      }
    }

    function xf(ZZ, fZ) {
      const [QZ, aZ] = lf(ZZ, "hotbar", (fZ => {
        const QZ = QZ => {
          var aZ, sZ;
          return fZ(QZ), null !== (aZ = null === (sZ = ZZ.querySelector(".HotBarGameItemsContainer")) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().width) && void 0 !== aZ ? aZ : 0
        };
        return [QZ(1), QZ(SZ.h)]
      }));
      return QZ <= 0 ? SZ.h : Math.min(SZ.h, Math.max(1, Math.floor(aZ / QZ / fZ + 1e-6) * fZ))
    }
    const wf = 3,
      jf = .5,
      Bf = ZZ => ZZ.right - ZZ.left;
    const ZQ = (ZZ, fZ) => Math.abs((0, lZ.b)(ZZ).x - (0, lZ.b)(fZ).x) + Math.abs((0, lZ.b)(ZZ).y - (0, lZ.b)(fZ).y) + Math.abs(Bf(ZZ) - Bf(fZ));

    function fQ(ZZ, fZ, QZ, aZ, sZ) {
      let {
        canKeep: GZ = () => !0,
        passes: pZ = wf,
        before: yZ
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const rZ = fZ.hudLayouts[QZ].hudLocked.filter(GZ);
      if (0 === rZ.length) return fZ;
      const NZ = [...PZ.e].filter((aZ => !rZ.includes(aZ) && (0, SZ.G)(ZZ, QZ, aZ).join() === (0, SZ.G)(fZ, QZ, aZ).join())),
        gZ = ZZ => {
          const fZ = (0, lZ.E)(NZ.flatMap((fZ => ZZ[fZ] ? [ZZ[fZ]] : [])));
          return {
            ...ZZ,
            cluster: null !== fZ && void 0 !== fZ ? fZ : void 0
          }
        };
      let IZ = null;
      const CZ = ZZ => {
          IZ = ZZ;
          const fZ = sZ(ZZ);
          return fZ && {
            ...fZ,
            boxes: gZ(fZ.boxes)
          }
        },
        KZ = yZ ? {
          ...yZ,
          boxes: gZ(yZ.boxes)
        } : CZ(ZZ),
        vZ = KZ && CZ(fZ);
      if (!KZ || !vZ) return fZ;
      const uZ = KZ.boxes;
      let qZ = vZ.boxes;
      const zZ = KZ.keysAbove !== vZ.keysAbove,
        hZ = zZ || Boolean(KZ.shopAlone) !== Boolean(vZ.shopAlone),
        oZ = new Set(rZ.filter((ZZ => !(0, PZ.y)(ZZ) || !("bag" === ZZ ? zZ : hZ))));
      let nZ = fZ;
      for (let bZ = 0; bZ < pZ && oZ.size > 0; bZ++) {
        var JZ, cZ;
        const ZZ = new Map;
        for (const fZ of oZ) {
          const sZ = uZ[fZ],
            GZ = qZ[fZ],
            pZ = sZ && GZ ? QQ((0, SZ.G)(nZ, QZ, fZ), sZ, GZ, aZ) : null;
          pZ ? ZZ.set(fZ, pZ) : oZ.delete(fZ)
        }
        if (0 === ZZ.size) break;
        let sZ = nZ;
        for (const [fZ, aZ] of ZZ) sZ = (0, SZ.ub)(sZ, QZ, fZ, aZ);
        const GZ = null === (JZ = CZ(sZ)) || void 0 === JZ ? void 0 : JZ.boxes;
        if (!GZ) return fZ;
        let pZ = nZ;
        for (const [fZ, aZ] of ZZ) {
          const ZZ = GZ[fZ];
          ZZ && ZQ(uZ[fZ], ZZ) < ZQ(uZ[fZ], qZ[fZ]) - jf ? pZ = (0, SZ.ub)(pZ, QZ, fZ, aZ) : oZ.delete(fZ)
        }
        if (pZ === nZ) break;
        const yZ = [...ZZ.keys()].every((ZZ => oZ.has(ZZ)));
        nZ = yZ ? sZ : pZ;
        const rZ = yZ ? GZ : null === (cZ = CZ(nZ)) || void 0 === cZ ? void 0 : cZ.boxes;
        if (!rZ) return fZ;
        qZ = rZ
      }
      return IZ !== nZ && sZ(nZ), nZ
    }

    function QQ(ZZ, fZ, QZ, aZ) {
      let [sZ, GZ, pZ] = ZZ;
      const yZ = {};
      Bf(QZ) > 0 && Math.abs(Bf(fZ) - Bf(QZ)) > jf && (yZ.scale = Math.max(SZ.j, Math.min(SZ.h, pZ * Bf(fZ) / Bf(QZ))));
      const rZ = (0, lZ.b)(fZ).x - (0, lZ.b)(QZ).x,
        NZ = (0, lZ.b)(fZ).y - (0, lZ.b)(QZ).y;
      return (Math.abs(rZ) > jf || Math.abs(NZ) > jf) && (yZ.dx = sZ + rZ / aZ.width, yZ.dy = GZ + NZ / aZ.height), void 0 === yZ.scale && void 0 === yZ.dx ? null : yZ
    }
    const aQ = 40,
      sQ = 5,
      GQ = 6,
      pQ = aQ / 2,
      yQ = 8;
    let rQ = 0;

    function NQ() {
      return rQ > 0
    }
    const gQ = ZZ => 0 === ZZ.dx && 0 === ZZ.dy,
      IQ = .001,
      CQ = ZZ => Math.abs(ZZ.dx) >= 5e-4 || Math.abs(ZZ.dy) >= 5e-4 ? ZZ : {
        dx: ZZ.dx,
        dy: ZZ.dy < 0 ? -.001 : IQ
      };

    function KQ(ZZ) {
      let {
        preview: fZ,
        stageRef: QZ,
        ringRef: aZ,
        centreLineRef: GZ,
        snapCentre: pZ,
        ready: yZ,
        measure: rZ,
        k: NZ,
        viewport: gZ,
        boxes: IZ,
        pieces: CZ,
        selected: KZ,
        insets: vZ,
        layout: uZ,
        canMove: qZ,
        onSelect: zZ,
        onMove: hZ,
        newHud: oZ = !1
      } = ZZ;
      const nZ = (0, sZ.useRef)(null),
        JZ = (0, sZ.useCallback)((() => null !== nZ.current), []),
        cZ = (ZZ, fZ) => {
          if (!fZ) return null;
          const QZ = (0, lZ.b)(ZZ.origin),
            aZ = (0, lZ.b)(fZ),
            sZ = (ZZ.to.dx - ZZ.from.dx) * gZ.width,
            GZ = (ZZ.to.dy - ZZ.from.dy) * gZ.height,
            pZ = fZ.right - fZ.left,
            yZ = fZ.bottom - fZ.top;
          return {
            skew: {
              x: aZ.x - QZ.x - sZ,
              y: aZ.y - QZ.y - GZ
            },
            box: {
              left: QZ.x - pZ / 2,
              top: QZ.y - yZ / 2,
              right: QZ.x + pZ / 2,
              bottom: QZ.y + yZ / 2
            }
          }
        },
        bZ = (ZZ, QZ) => {
          var sZ;
          const pZ = nZ.current;
          if (!pZ || pZ.pointerId !== ZZ.pointerId) return;
          nZ.current = null, null === (sZ = GZ.current) || void 0 === sZ || sZ.classList.remove("Shown", "Snapped");
          const yZ = aZ.current;
          if (yZ && null !== pZ.ringStyle && yZ.setAttribute("style", pZ.ringStyle), QZ && pZ.moved) {
            const ZZ = gQ(pZ.to) ? null : rZ(pZ.id),
              fZ = ZZ ? (0, lZ.D)(ZZ, (0, lZ.z)(gZ.width, gZ.height, vZ)) : {
                x: 0,
                y: 0
              },
              QZ = {
                dx: pZ.to.dx + fZ.x / gZ.width,
                dy: pZ.to.dy + fZ.y / gZ.height
              },
              aZ = gQ(pZ.to) ? QZ : CQ(QZ);
            hZ(pZ.id, aZ.dx, aZ.dy)
          } else fZ(pZ.id, null), QZ && pZ.tapPick && zZ(pZ.tapPick)
        };
      return {
        busy: JZ,
        handlers: {
          onPointerDown: ZZ => {
            var fZ;
            if (!yZ || nZ.current || !ZZ.target.closest(".HudPreviewHandle")) return;
            const aZ = QZ.current.getBoundingClientRect(),
              sZ = {
                x: (ZZ.clientX - aZ.left) / NZ,
                y: (ZZ.clientY - aZ.top) / NZ
              },
              GZ = (0, lZ.w)(sZ, CZ, aQ / NZ),
              pZ = null !== KZ ? PZ.r.get(KZ) : void 0,
              rZ = void 0 !== pZ && null !== (0, lZ.w)(sZ, CZ.filter((ZZ => {
                let {
                  id: fZ
                } = ZZ;
                return pZ.has(fZ)
              })), aQ / NZ),
              gZ = null !== KZ && (0, SZ.V)(KZ) ? IZ[KZ] : void 0,
              vZ = void 0 !== gZ && (0, lZ.e)(gZ, sZ) && (GZ === KZ || null !== GZ && (0, Gf.t)(GZ, uZ.hudElements[GZ], oZ)),
              hZ = rZ || vZ ? KZ : null,
              JZ = null !== hZ,
              cZ = null !== hZ && void 0 !== hZ ? hZ : GZ;
            if (!cZ) return;
            if (function(ZZ) {
                rQ++;
                const fZ = QZ => {
                  QZ.pointerId === ZZ && (rQ = Math.max(0, rQ - 1), window.removeEventListener("pointerup", fZ, !0), window.removeEventListener("pointercancel", fZ, !0))
                };
                window.addEventListener("pointerup", fZ, !0), window.addEventListener("pointercancel", fZ, !0)
              }(ZZ.pointerId), !qZ(cZ)) return void zZ(JZ && GZ ? GZ : cZ);
            zZ(cZ);
            const [bZ, AZ] = null !== (fZ = uZ.hudElements[cZ]) && void 0 !== fZ ? fZ : [0, 0], WZ = {
              dx: bZ,
              dy: AZ
            }, LZ = {
              skew: {
                x: 0,
                y: 0
              },
              box: IZ[cZ]
            };
            nZ.current = {
              id: cZ,
              pointerId: ZZ.pointerId,
              startX: ZZ.clientX,
              startY: ZZ.clientY,
              origin: IZ[cZ],
              from: WZ,
              to: WZ,
              moved: !1,
              home: gQ(WZ) ? {
                centre: (0, lZ.b)(IZ[cZ]),
                anchor: LZ
              } : null,
              away: gQ(WZ) ? null : LZ,
              anchor: LZ,
              ringStyle: null,
              tapPick: JZ ? GZ : null
            }, ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
          },
          onPointerMove: ZZ => {
            const QZ = nZ.current;
            if (!QZ || QZ.pointerId !== ZZ.pointerId) return;
            const sZ = ZZ.clientX - QZ.startX,
              yZ = ZZ.clientY - QZ.startY;
            if (!QZ.moved && Math.hypot(sZ, yZ) < sQ) return;
            const IZ = !QZ.moved;
            var CZ, KZ;
            (QZ.moved = !0, IZ) && (QZ.ringStyle = null !== (CZ = null === (KZ = aZ.current) || void 0 === KZ ? void 0 : KZ.getAttribute("style")) && void 0 !== CZ ? CZ : null);
            const uZ = (0, lZ.z)(gZ.width, gZ.height, vZ);
            if (!QZ.home) {
              var qZ;
              QZ.to = {
                dx: 0,
                dy: 0
              }, fZ(QZ.id, QZ.to);
              const ZZ = rZ(QZ.id),
                aZ = null !== (qZ = cZ(QZ, ZZ)) && void 0 !== qZ ? qZ : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: QZ.origin
                },
                sZ = (0, lZ.b)(QZ.origin);
              QZ.home = {
                centre: ZZ ? (0, lZ.b)(ZZ) : {
                  x: sZ.x - QZ.from.dx * gZ.width,
                  y: sZ.y - QZ.from.dy * gZ.height
                },
                anchor: aZ
              }
            }
            const zZ = QZ.home;
            let hZ = !1;
            const JZ = ZZ => {
                hZ = !1;
                let aZ = (0, lZ.n)(ZZ.box, sZ / NZ, yZ / NZ, uZ);
                const GZ = gZ.width / 2;
                if (pZ && Math.abs((0, lZ.b)(QZ.origin).x + aZ.x - GZ) <= yQ / NZ) {
                  const fZ = GZ - (0, lZ.b)(QZ.origin).x,
                    sZ = (0, lZ.n)(ZZ.box, fZ, aZ.y, uZ);
                  hZ = Math.abs(sZ.x - fZ) < .01, hZ && (aZ = sZ)
                }
                const rZ = (0, lZ.s)(QZ.from, aZ.x - ZZ.skew.x, aZ.y - ZZ.skew.y, gZ.width, gZ.height);
                QZ.to = CQ(rZ), QZ.anchor = ZZ, fZ(QZ.id, QZ.to)
              },
              bZ = (0, lZ.n)(zZ.anchor.box, sZ / NZ, yZ / NZ, uZ),
              AZ = GZ.current,
              WZ = (0, lZ.b)(QZ.origin),
              LZ = ((0, SZ.S)(QZ.id, oZ) ? pQ : GQ) / NZ;
            if (Math.abs(WZ.x + bZ.x - zZ.centre.x) <= LZ && Math.abs(WZ.y + bZ.y - zZ.centre.y) <= LZ) QZ.to = {
              dx: 0,
              dy: 0
            }, QZ.anchor = zZ.anchor, hZ = pZ && Math.abs(zZ.centre.x - gZ.width / 2) < 1, fZ(QZ.id, QZ.to);
            else if (QZ.away) JZ(QZ.away);
            else {
              var eZ;
              JZ(zZ.anchor), QZ.away = null !== (eZ = cZ(QZ, rZ(QZ.id))) && void 0 !== eZ ? eZ : zZ.anchor, JZ(QZ.away)
            }
            null === AZ || void 0 === AZ || AZ.classList.add("Shown"), null === AZ || void 0 === AZ || AZ.classList.toggle("Snapped", hZ), (ZZ => {
              const fZ = aZ.current;
              if (fZ) {
                const {
                  skew: QZ,
                  box: aZ
                } = ZZ.anchor;
                fZ.style.left = aZ.left * NZ + "px", fZ.style.top = aZ.top * NZ + "px", fZ.style.width = (aZ.right - aZ.left) * NZ + "px", fZ.style.height = (aZ.bottom - aZ.top) * NZ + "px", fZ.style.translate = `${((ZZ.to.dx-ZZ.from.dx)*gZ.width+QZ.x)*NZ}px ${((ZZ.to.dy-ZZ.from.dy)*gZ.height+QZ.y)*NZ}px`
              }
            })(QZ)
          },
          onPointerUp: ZZ => {
            bZ(ZZ, !0)
          },
          onPointerCancel: ZZ => {
            bZ(ZZ, !1)
          }
        }
      }
    }
    var vQ = QZ(10958),
      uQ = QZ(8238),
      qQ = QZ(8185),
      zQ = QZ(8247),
      hQ = QZ(8251);
    const oQ = "<!DOCTYPE html><html><head></head><body></body></html>";

    function nQ(ZZ) {
      return ZZ.map((ZZ => {
        let {
          id: fZ,
          box: QZ
        } = ZZ;
        return `${fZ}:${QZ.left},${QZ.top},${QZ.right},${QZ.bottom}`
      })).join(";")
    }

    function JQ(ZZ) {
      const fZ = [],
        QZ = fZ => (0, SZ.S)(fZ) && !ZZ.documentElement.classList.contains((0, pf.I)(fZ));
      for (const yZ of ZZ.querySelectorAll(`[${PZ.i}]`)) {
        if (yZ.matches(".TouchInventoryKey.Hidden")) continue;
        const ZZ = QZ(yZ.getAttribute(PZ.i)) ? yZ.querySelector(".ScaleOnHover") : null,
          aZ = (null !== ZZ && void 0 !== ZZ ? ZZ : yZ).getBoundingClientRect();
        (aZ.width > 0 || aZ.height > 0) && fZ.push({
          id: yZ.getAttribute(PZ.i),
          box: (0, lZ.h)(aZ)
        })
      }
      const aZ = ZZ => (0, lZ.E)(fZ.filter((fZ => {
          let {
            id: QZ
          } = fZ;
          return ZZ(QZ)
        })).map((ZZ => {
          let {
            box: fZ
          } = ZZ;
          return fZ
        }))),
        sZ = {};
      for (const yZ of new Set(fZ.map((ZZ => ZZ.id)))) sZ[yZ] = aZ((ZZ => ZZ === yZ));
      for (const [yZ, rZ] of PZ.r) {
        const ZZ = aZ((ZZ => rZ.has(ZZ)));
        ZZ && (sZ[yZ] = ZZ)
      }
      const GZ = ZZ.querySelector(".TouchInventoryKeys"),
        pZ = GZ ? (0, lZ.h)(GZ.getBoundingClientRect()) : null;
      return {
        boxes: sZ,
        pieces: fZ,
        pairHome: pZ
      }
    }

    function cQ(ZZ, fZ, QZ) {
      const aZ = fZ.right - fZ.left,
        sZ = fZ.bottom - fZ.top;
      return lf(ZZ, "cluster", (fZ => {
        const GZ = QZ => {
            fZ(QZ);
            const aZ = [...ZZ.querySelectorAll(`[${PZ.i}]:not(.HudPreviewGhost)`)].filter((ZZ => PZ.e.has(ZZ.getAttribute(PZ.i)))).map((ZZ => (0, lZ.h)(ZZ.getBoundingClientRect()))),
              sZ = (0, lZ.E)(aZ);
            return sZ ? {
              w: sZ.right - sZ.left,
              h: sZ.bottom - sZ.top
            } : null
          },
          pZ = ZZ => !ZZ || ZZ.w <= aZ && ZZ.h <= sZ,
          yZ = GZ(1),
          rZ = GZ(SZ.h);
        if (!yZ || pZ(rZ)) return SZ.h;
        const NZ = (ZZ, fZ, QZ) => fZ > ZZ ? 1 + (QZ - ZZ) * (SZ.h - 1) / (fZ - ZZ) : SZ.h;
        let gZ = Math.floor(Math.min(SZ.h, NZ(yZ.w, rZ.w, aZ), NZ(yZ.h, rZ.h, sZ)) / QZ + 1e-6) * QZ;
        for (; gZ > 1 && !pZ(GZ(gZ));) gZ = Math.round(100 * (gZ - QZ)) / 100;
        return Math.max(1, gZ)
      }))
    }

    function bQ(ZZ) {
      Yf(document, ZZ, "ends");
      const fZ = (0, hQ.j)(ZZ);
      return Yf(document, ZZ, fZ), (0, qQ.h)(ZZ, {
        inGame: !1
      }), fZ
    }

    function AQ(ZZ) {
      return "above" === bQ(ZZ)
    }

    function WQ(ZZ) {
      const fZ = ZZ.querySelector(".TouchInventoryKey.ShopKey");
      return null !== fZ && "1" === getComputedStyle(fZ).getPropertyValue("--touch-shop-above").trim()
    }

    function SQ(ZZ, fZ) {
      let {
        layout: QZ,
        orientation: aZ,
        viewport: GZ,
        replicaKey: pZ,
        joystickFixed: yZ,
        newHud: rZ = !1,
        busy: NZ
      } = fZ;
      const [gZ, IZ] = (0, sZ.useState)(null), [CZ, KZ] = (0, sZ.useState)({
        boxes: {},
        pieces: []
      }), [vZ, uZ] = (0, sZ.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [qZ, zZ] = (0, sZ.useState)("ends"), [hZ, oZ] = (0, sZ.useState)(!1), [nZ, JZ] = (0, sZ.useState)(!1), cZ = (0, sZ.useCallback)((ZZ => {
        oZ(ZZ), ZZ && JZ(!0)
      }), []), bZ = QZ.hudLayouts[aZ].hudSafe;
      (0, sZ.useLayoutEffect)((() => function(ZZ, fZ) {
        const QZ = ZZ.contentDocument;
        try {
          QZ.open(), QZ.write(oQ), QZ.close()
        } catch {
          const QZ = () => {
            const aZ = ZZ.contentDocument;
            "about:srcdoc" === (null === aZ || void 0 === aZ ? void 0 : aZ.URL) && "complete" === aZ.readyState && (ZZ.removeEventListener("load", QZ), fZ(aZ))
          };
          return ZZ.addEventListener("load", QZ), ZZ.srcdoc = oQ, () => {
            ZZ.removeEventListener("load", QZ)
          }
        }
        return fZ(QZ), () => {}
      }(ZZ.current, IZ)), [ZZ]);
      const AZ = (0, sZ.useCallback)((() => {
          gZ && ((0, Gf.x)(gZ), function(ZZ) {
            const fZ = ZZ.querySelector(`.${Af.q}`),
              QZ = fZ ? `${fZ.offsetHeight}px` : "",
              aZ = ZZ.documentElement.style;
            aZ.getPropertyValue(Af.j) !== QZ && aZ.setProperty(Af.j, QZ)
          }(gZ), KZ(JQ(gZ)), uZ(function(ZZ, fZ) {
            const QZ = mf(ZZ),
              [aZ, sZ, GZ, pZ] = fZ ? (0, pf.A)(fZ, window.innerWidth, window.innerHeight, QZ) : QZ;
            return {
              top: aZ,
              right: sZ,
              bottom: GZ,
              left: pZ
            }
          }(gZ, bZ)))
        }), [gZ, bZ]),
        WZ = (0, sZ.useCallback)((() => {
          gZ && zZ(bQ(gZ))
        }), [gZ]),
        SZ = (0, sZ.useRef)((() => {}));
      return SZ.current = () => {
        WZ(), NZ() || AZ()
      }, (0, sZ.useLayoutEffect)((() => {
        if (gZ) return Df(document, gZ, (() => {
          SZ.current()
        }), cZ)
      }), [gZ, cZ]), (0, sZ.useLayoutEffect)(WZ, [WZ, GZ]), (0, sZ.useLayoutEffect)((() => {
        gZ && (Yf(document, gZ, qZ), Tf(document, gZ, QZ, aZ, yZ, rZ), WZ(), AZ())
      }), [gZ, QZ, aZ, qZ, pZ, yZ, rZ, GZ, AZ, WZ]), (0, sZ.useEffect)((() => {
        var ZZ;
        if (!gZ) return;
        const fZ = new ResizeObserver((() => {
          NZ() || AZ()
        }));
        for (const QZ of gZ.querySelectorAll(`[${PZ.i}]`)) fZ.observe(QZ);
        return null === (ZZ = gZ.fonts) || void 0 === ZZ || ZZ.ready.then(AZ), () => {
          fZ.disconnect()
        }
      }), [gZ, AZ, NZ, pZ]), {
        doc: gZ,
        boxes: CZ.boxes,
        pieces: CZ.pieces,
        insets: vZ,
        keysAbove: "above" === qZ,
        ready: hZ,
        settled: nZ
      }
    }
    const LQ = 250;

    function eQ(ZZ) {
      var fZ;
      const {
        layout: QZ,
        orientation: GZ,
        selected: pZ,
        onSelect: yZ,
        onMove: NZ,
        canMove: gZ,
        actionButtons: IZ,
        joystickFixed: CZ,
        presence: KZ,
        keyNames: vZ,
        maxHeight: qZ,
        apiRef: zZ,
        newHud: hZ
      } = ZZ, {
        t: oZ
      } = (0, aZ.J)(), nZ = function() {
        const [ZZ, fZ] = (0, RZ.b)();
        return (0, sZ.useMemo)((() => ({
          width: ZZ,
          height: fZ
        })), [ZZ, fZ])
      }(), cZ = (null !== (fZ = (0, uZ.d)("maxAuraLevel")) && void 0 !== fZ ? fZ : 0) > 0, bZ = QZ.hudLayouts[GZ], AZ = (0, sZ.useRef)(null), WZ = (0, sZ.useRef)(null), LZ = (0, sZ.useRef)(null), eZ = (0, sZ.useRef)(null), MZ = (0, sZ.useRef)(null), XZ = (0, sZ.useRef)(null), EZ = (0, mZ.b)(AZ).width, iZ = EZ > 0 ? (0, lZ.x)(EZ, nZ.width, nZ.height, qZ) : 0, HZ = (0, sZ.useRef)((() => !1)), UZ = (0, sZ.useCallback)((() => HZ.current()), []), kZ = `${IZ}:${CZ}:${cZ}:${hZ}`, {
        doc: VZ,
        boxes: DZ,
        pieces: YZ,
        insets: OZ,
        keysAbove: FZ,
        ready: TZ,
        settled: yf
      } = SQ(LZ, {
        layout: QZ,
        orientation: GZ,
        viewport: nZ,
        replicaKey: kZ,
        joystickFixed: CZ,
        newHud: hZ,
        busy: UZ
      }), rf = (0, sZ.useCallback)((function(ZZ) {
        VZ && function(ZZ, fZ, QZ, aZ, sZ) {
          Tf(document, ZZ, fZ, QZ, aZ, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === sZ ? AQ(ZZ) : ("bag" !== sZ && "inventory" !== sZ && "hotbar" !== sZ || (0, uQ.e)(ZZ), (0, zQ.o)(ZZ))
        }(VZ, ZZ, GZ, CZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, hZ)
      }), [VZ, GZ, CZ, hZ]), Nf = (0, sZ.useCallback)((ZZ => {
        if (!VZ || !yf) return null;
        rf(ZZ);
        const fZ = AQ(VZ),
          QZ = function(ZZ, fZ) {
            let {
              boxes: QZ,
              pieces: aZ,
              pairHome: sZ
            } = ZZ;
            const GZ = aZ.find((ZZ => PZ.n.has(ZZ.id)));
            if (!GZ || !sZ) return QZ;
            const pZ = (0, lZ.b)(sZ),
              yZ = fZ(GZ.id),
              rZ = Bf(GZ.box) / yZ / 2,
              NZ = (GZ.box.bottom - GZ.box.top) / yZ / 2;
            return {
              ...QZ,
              inventory: {
                left: pZ.x - rZ,
                top: pZ.y - NZ,
                right: pZ.x + rZ,
                bottom: pZ.y + NZ
              }
            }
          }(JQ(VZ), (fZ => (0, SZ.G)(ZZ, GZ, fZ)[2]));
        return {
          boxes: QZ,
          keysAbove: fZ,
          shopAlone: WQ(VZ)
        }
      }), [VZ, yf, rf, GZ]), gf = (0, sZ.useRef)(null), If = (0, sZ.useRef)(null), Cf = (0, sZ.useRef)(QZ);
      Cf.current = QZ;
      const Kf = (0, sZ.useCallback)((() => {
        null !== gf.current && (cancelAnimationFrame(gf.current), gf.current = null)
      }), []);
      (0, sZ.useEffect)((() => Kf), [QZ, Kf]);
      const vf = (0, sZ.useRef)(-1 / 0),
        {
          lockable: uf
        } = ZZ,
        qf = (0, sZ.useCallback)((function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (rf(ZZ, fZ), vf.current = performance.now(), !yf || 0 === QZ.hudLayouts[GZ].hudLocked.length) return;
          const aZ = QZ;
          Kf(), gf.current = requestAnimationFrame((() => {
            var QZ;
            if (gf.current = null, Cf.current !== aZ) return;
            const sZ = (null === (QZ = If.current) || void 0 === QZ ? void 0 : QZ.from) === aZ ? If.current.measured : Nf(aZ);
            sZ && (If.current = {
              from: aZ,
              measured: sZ
            }), rf(sZ ? fQ(aZ, ZZ, GZ, nZ, Nf, {
              canKeep: uf,
              passes: 1,
              before: sZ
            }) : ZZ, fZ)
          }))
        }), [rf, yf, QZ, GZ, nZ, Nf, uf, Kf]),
        zf = KQ({
          preview: (ZZ, fZ) => {
            fZ ? qf((0, SZ.ub)(QZ, GZ, ZZ, fZ), ZZ) : (Kf(), rf(QZ, ZZ))
          },
          stageRef: WZ,
          ringRef: eZ,
          centreLineRef: MZ,
          snapCentre: QZ.hudSnapCentre,
          ready: yf,
          measure: ZZ => {
            const fZ = VZ && TZ ? JQ(VZ).boxes[ZZ] : void 0;
            return fZ && (0, lZ.j)(fZ, nZ.width, nZ.height) ? fZ : null
          },
          k: iZ,
          viewport: nZ,
          boxes: DZ,
          pieces: YZ,
          selected: pZ,
          insets: OZ,
          layout: bZ,
          canMove: gZ,
          onSelect: yZ,
          onMove: (ZZ, fZ, QZ) => {
            Kf(), NZ(ZZ, fZ, QZ)
          },
          newHud: hZ
        });
      (0, sZ.useLayoutEffect)((() => {
        HZ.current = zf.busy
      }), [zf.busy]);
      const hf = (0, sZ.useRef)([]),
        of = (0, sZ.useRef)(bZ.hudElements);
      (0, sZ.useEffect)((() => {
        for (const sZ of Object.keys(bZ.hudElements)) {
          var ZZ, fZ, QZ, aZ;
          (null !== (ZZ = null === (fZ = bZ.hudElements[sZ]) || void 0 === fZ ? void 0 : fZ[2]) && void 0 !== ZZ ? ZZ : 1) > (null !== (QZ = null === (aZ = of.current[sZ]) || void 0 === aZ ? void 0 : aZ[2]) && void 0 !== QZ ? QZ : 1) && gZ(sZ) && !(0, Gf.t)(sZ, bZ.hudElements[sZ], hZ) && hf.current.push(...(0, PZ.B)(sZ, FZ, gZ))
        }
        of.current = bZ.hudElements
      }), [bZ.hudElements, gZ, FZ, hZ]), (0, sZ.useEffect)((() => {
        if (!TZ) return;
        const ZZ = (0, lZ.z)(nZ.width, nZ.height, OZ);
        for (const QZ of (0, PZ.z)(hf.current.splice(0), DZ, ZZ, gZ)) {
          const aZ = DZ[QZ];
          if (!aZ || zf.busy() || !(0, lZ.j)(aZ, nZ.width, nZ.height)) continue;
          const sZ = (0, lZ.D)(aZ, ZZ);
          if (0 !== sZ.x || 0 !== sZ.y) {
            var fZ;
            const [ZZ, aZ] = null !== (fZ = bZ.hudElements[QZ]) && void 0 !== fZ ? fZ : [0, 0];
            NZ(QZ, ZZ + sZ.x / nZ.width, aZ + sZ.y / nZ.height, !0)
          }
        }
      }), [DZ, TZ]), (0, sZ.useImperativeHandle)(zZ, (() => ({
        setScale: (ZZ, fZ) => {
          qf((0, SZ.ub)(QZ, GZ, ZZ, {
            scale: fZ
          }))
        },
        setKeyStyle: ZZ => {
          rf({
            ...QZ,
            ...ZZ
          })
        },
        keepLocks: (ZZ, fZ) => (Kf(), fQ(ZZ, fZ, GZ, nZ, Nf, {
          canKeep: uf
        })),
        setSafe: ZZ => {
          const fZ = (0, pf.A)(ZZ, nZ.width, nZ.height, mf(null !== VZ && void 0 !== VZ ? VZ : document));
          qf((0, SZ.wb)(QZ, GZ, ZZ)), XZ.current && (XZ.current.style.inset = fZ.map((ZZ => ZZ * iZ + "px")).join(" "))
        }
      })), [rf, qf, Nf, Kf, uf, VZ, QZ, GZ, nZ, iZ]);
      const nf = (0, SZ.v)(bZ.hudElements),
        Jf = pZ ? DZ[pZ] : void 0,
        bf = pZ ? (0, PZ.x)(pZ, IZ, oZ, vZ) : "",
        Af = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        Wf = pZ && Jf ? function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
          var yZ;
          let rZ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const NZ = (fZ.left + fZ.right) / 2,
            gZ = (fZ.top + fZ.bottom) / 2,
            IZ = ([...QZ].reduce(((ZZ, fZ) => ZZ + (ff.test(fZ) ? BZ : jZ)), 0) * pZ + Zf) / sZ,
            CZ = wZ * pZ / sZ,
            KZ = Qf / sZ,
            vZ = {
              Above: {
                left: NZ - IZ / 2,
                top: fZ.top - KZ - CZ,
                right: NZ + IZ / 2,
                bottom: fZ.top - KZ
              },
              Below: {
                left: NZ - IZ / 2,
                top: fZ.bottom + KZ,
                right: NZ + IZ / 2,
                bottom: fZ.bottom + KZ + CZ
              },
              Left: {
                left: fZ.left - KZ - IZ,
                top: gZ - CZ / 2,
                right: fZ.left - KZ,
                bottom: gZ + CZ / 2
              },
              Right: {
                left: fZ.right + KZ,
                top: gZ - CZ / 2,
                right: fZ.right + KZ + IZ,
                bottom: gZ + CZ / 2
              }
            },
            uZ = (0, PZ.t)(ZZ, rZ),
            qZ = aZ.filter((QZ => {
              let {
                id: aZ,
                box: sZ
              } = QZ;
              return aZ !== ZZ && !(uZ.includes(aZ) && sf(sZ, fZ))
            }));
          return null !== (yZ = af.find((ZZ => {
            const fZ = vZ[ZZ];
            return fZ.left >= 0 && fZ.top >= 0 && fZ.right <= GZ.width && fZ.bottom <= GZ.height && !qZ.some((ZZ => {
              let {
                box: QZ
              } = ZZ;
              return (0, lZ.k)(fZ, QZ, 0)
            }))
          }))) && void 0 !== yZ ? yZ : null
        }(pZ, Jf, bf, YZ, iZ, nZ, Af, hZ) : null,
        Sf = pZ ? (0, xZ.h)(pZ, YZ, bZ, hZ) : [],
        Lf = new Set((0, Gf.s)(bZ.hudElements, hZ)),
        ef = Sf.join(),
        df = (0, sZ.useRef)(ZZ.onReady);
      df.current = ZZ.onReady, (0, sZ.useEffect)((() => {
        var ZZ;
        null === (ZZ = df.current) || void 0 === ZZ || ZZ.call(df, yf)
      }), [yf]);
      const Ef = (0, sZ.useRef)(ZZ.onMeasured);
      (0, sZ.useLayoutEffect)((() => {
        Ef.current = ZZ.onMeasured
      }));
      const tf = (0, sZ.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Hf = [nQ(YZ), nZ.width, nZ.height, OZ.top, OZ.right, OZ.bottom, OZ.left, TZ, kZ].join("|");
      (0, sZ.useEffect)((() => {
        const ZZ = ef ? ef.split(",") : [],
          fZ = () => {
            var fZ;
            null === (fZ = Ef.current) || void 0 === fZ || fZ.call(Ef, DZ, ZZ, tf.current.caps)
          };
        let QZ;
        const aZ = () => {
          const ZZ = Cf.current;
          if (!VZ || ZZ === tf.current.layout && Hf === tf.current.input) return !1;
          const sZ = vf.current + LQ - performance.now();
          return ZZ === tf.current.layout && (sZ > 0 || UZ()) ? (QZ = setTimeout((() => {
            aZ() && fZ()
          }), Math.max(sZ, LQ / 4)), !1) : (tf.current = {
            layout: ZZ,
            input: Hf,
            caps: {
              hotbar: xf(VZ, SZ.n),
              cluster: cQ(VZ, (0, lZ.z)(nZ.width, nZ.height, OZ), SZ.n)
            }
          }, !0)
        };
        return aZ(), fZ(), () => {
          clearTimeout(QZ)
        }
      }), [DZ, ef, VZ, nZ, OZ, Hf, UZ]);
      const Pf = ZZ => ({
        left: ZZ.left * iZ,
        top: ZZ.top * iZ,
        width: (ZZ.right - ZZ.left) * iZ,
        height: (ZZ.bottom - ZZ.top) * iZ
      });
      return (0, JZ.jsx)("div", {
        ref: AZ,
        className: "HudPreviewBox",
        style: {
          height: nZ.height * iZ
        },
        children: (0, JZ.jsxs)("div", {
          ref: WZ,
          className: "HudPreviewStage",
          style: {
            width: nZ.width * iZ,
            height: nZ.height * iZ
          },
          children: [(0, JZ.jsx)("iframe", {
            ref: LZ,
            className: "HudPreviewFrame",
            title: oZ("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: nZ.width,
              height: nZ.height,
              transform: `scale(${iZ})`
            }
          }), VZ && (0, dZ.createPortal)((0, JZ.jsx)(Mf, {
            presence: KZ,
            portraitPhone: (0, Xf.r)(nZ.width, nZ.height),
            hidden: nf,
            actionButtons: IZ,
            joystickFixed: CZ,
            keysAbove: FZ,
            auraBar: cZ,
            moved: Lf,
            newHud: hZ
          }), VZ.body), (0, JZ.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...zf.handlers,
            ...vQ.e,
            children: [(0, JZ.jsx)("div", {
              ref: XZ,
              className: "HudPreviewSafeZone",
              style: {
                top: OZ.top * iZ,
                right: OZ.right * iZ,
                bottom: OZ.bottom * iZ,
                left: OZ.left * iZ
              }
            }), YZ.map(((ZZ, fZ) => {
              let {
                id: QZ,
                box: aZ
              } = ZZ;
              return (0, JZ.jsx)("div", {
                className: "HudPreviewHandle",
                style: Pf((0, lZ.o)(aZ, aQ / iZ))
              }, `${QZ}:${fZ}`)
            })), bZ.hudLocked.filter((ZZ => !(0, Gf.o)(ZZ, hZ))).map((ZZ => {
              const fZ = DZ[ZZ];
              return fZ && (0, JZ.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: fZ.right * iZ,
                  top: fZ.top * iZ
                },
                children: (0, JZ.jsx)(tZ.d, {
                  name: "lock"
                })
              }, ZZ)
            })), (0, JZ.jsx)("div", {
              ref: MZ,
              className: "HudPreviewCentreLine",
              style: {
                left: nZ.width / 2 * iZ
              }
            }), pZ && Jf && (0, JZ.jsx)("div", {
              ref: eZ,
              className: rZ()("HudPreviewRing", {
                Fixed: !gZ(pZ),
                Overlap: Sf.length > 0
              }),
              style: Pf(Jf),
              children: Wf && (0, JZ.jsx)("span", {
                className: rZ()("HudPreviewRingLabel", Wf),
                children: bf
              })
            })]
          })]
        })
      })
    }
    var MQ = QZ(6143),
      XQ = QZ(1902);
    const dQ = "hudFullScreen";

    function EQ(ZZ) {
      let {
        onClose: fZ,
        onUndo: QZ,
        undoSteps: GZ,
        closePopup: pZ,
        children: yZ,
        ...NZ
      } = ZZ;
      const {
        t: IZ
      } = (0, aZ.J)(), CZ = (0, sZ.useRef)(null);
      (0, TZ.p)("popup", CZ, fZ),
      function(ZZ) {
        const fZ = (0, sZ.useRef)(ZZ);
        fZ.current = ZZ, (0, sZ.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [dQ]: !0
          }, "");
          let ZZ = !1;
          const QZ = () => {
            ZZ = !0, fZ.current()
          };
          return window.addEventListener("popstate", QZ), () => {
            var fZ;
            window.removeEventListener("popstate", QZ), !ZZ && null !== (fZ = window.history.state) && void 0 !== fZ && fZ[dQ] && window.history.back()
          }
        }), [])
      }(fZ), (0, sZ.useEffect)((() => {
        function ZZ(ZZ) {
          if ("Escape" === ZZ.key) {
            if (ZZ.stopPropagation(), ZZ.repeat) return;
            (null !== pZ && void 0 !== pZ ? pZ : fZ)()
          }
        }
        return window.addEventListener("keydown", ZZ, !0), () => {
          window.removeEventListener("keydown", ZZ, !0)
        }
      }), [fZ, pZ]);
      const [KZ, vZ] = (0, sZ.useState)(!1), {
        onReady: uZ
      } = NZ, qZ = (0, sZ.useCallback)((ZZ => {
        vZ(ZZ), null === uZ || void 0 === uZ || uZ(ZZ)
      }), [uZ]), zZ = (0, sZ.useRef)(null), hZ = (0, sZ.useRef)(null);
      (0, MQ.b)(zZ, !KZ), (0, MQ.b)(hZ, !KZ);
      const oZ = (0, sZ.useRef)(null),
        nZ = (0, mZ.b)(oZ).height;
      return (0, dZ.createPortal)((0, JZ.jsxs)("div", {
        ref: CZ,
        className: rZ()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === NZ.orientation
        }),
        children: [(0, JZ.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, JZ.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, JZ.jsx)("div", {
              ref: zZ,
              children: (0, JZ.jsx)(gZ.U, {
                className: "HudEditorUndo",
                disabled: 0 === GZ,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: QZ,
                children: IZ("hudLayout:undo")
              })
            }), (0, JZ.jsx)(gZ.d, {
              className: "HudEditorDone",
              onClick: fZ,
              padDefaultFocus: !0,
              children: IZ("hudLayout:done")
            })]
          }), (0, JZ.jsx)("div", {
            ref: hZ,
            className: "HudEditorScroll",
            children: yZ
          })]
        }), (0, JZ.jsx)("div", {
          ref: oZ,
          className: "HudEditorStage",
          children: nZ > 0 && (0, JZ.jsx)(eQ, {
            ...NZ,
            maxHeight: nZ,
            onReady: qZ
          })
        })]
      }), (0, XQ.f)())
    }
    var tQ = QZ(13556);
    const iQ = [{
        colour: QZ(4648).e,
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
      HQ = 250;

    function PQ(ZZ) {
      let {
        colour: fZ,
        previewApi: QZ,
        flushRef: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, aZ.J)(), [yZ, rZ] = (0, sZ.useState)(null), NZ = (0, sZ.useRef)(null), gZ = (0, sZ.useRef)(), IZ = (0, sZ.useRef)(!1), CZ = (0, sZ.useCallback)((() => {
        clearTimeout(gZ.current), null !== NZ.current && ((0, SZ.ib)(NZ.current), NZ.current = null)
      }), []);
      (0, sZ.useEffect)((() => CZ), [CZ]);
      const KZ = (0, sZ.useCallback)((() => {
        CZ(), rZ(null)
      }), [CZ]);
      return (0, sZ.useImperativeHandle)(GZ, (() => KZ), [KZ]), (0, JZ.jsx)(tQ.b, {
        label: pZ("hudLayout:keyColour"),
        value: null !== yZ && void 0 !== yZ ? yZ : fZ,
        swatches: iQ.map((ZZ => ({
          colour: ZZ.colour,
          label: pZ(`hudLayout:keyColour_${ZZ.name}`)
        }))),
        customLabel: pZ("hudLayout:keyColourCustom"),
        onChange: ZZ => {
          var fZ;
          NZ.current = ZZ, rZ(ZZ), null === (fZ = QZ.current) || void 0 === fZ || fZ.setKeyStyle({
            hudKeyColour: ZZ
          }), clearTimeout(gZ.current), gZ.current = setTimeout(KZ, HQ), IZ.current || (IZ.current = !0, (0, AZ.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const UQ = ".HudEditorScroll",
      kQ = 150,
      VQ = 1500;
    const DQ = ZZ => `${Math.round(100*ZZ)}%`;

    function YQ(ZZ) {
      let {
        info: fZ,
        tuple: QZ,
        props: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, aZ.J)();
      return (0, JZ.jsx)(vZ.g, {
        name: GZ("hudLayout:size"),
        min: SZ.j,
        max: SZ.h,
        step: SZ.n,
        initValue: QZ[2],
        disabled: sZ.locked.has(fZ.id),
        selectableMax: sZ.scaleCaps[fZ.id],
        cappedNote: GZ("hudLayout:sizeCapped"),
        format: DQ,
        onChange: ZZ => {
          sZ.onScalePreview(fZ.id, ZZ)
        },
        onChangeComplete: ZZ => {
          sZ.onScale(fZ.id, ZZ)
        }
      })
    }

    function OQ(ZZ) {
      const {
        t: fZ
      } = (0, aZ.J)(), {
        present: QZ,
        elements: GZ,
        selected: pZ,
        onSelect: yZ,
        onHidden: NZ,
        onReset: gZ,
        note: IZ,
        actionButtons: CZ,
        keyNames: KZ,
        locked: vZ,
        lockable: uZ,
        onLocked: qZ
      } = ZZ, {
        rowIconsOpen: zZ,
        onRowIconsOpen: hZ,
        newHud: oZ = !1
      } = ZZ, nZ = (0, sZ.useRef)(null), cZ = null !== pZ && (zZ || !(0, SZ.S)(pZ, oZ));
      return (0, sZ.useEffect)((() => {
        var ZZ;
        const fZ = pZ ? null === (ZZ = nZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(`[data-hud-row="${pZ}"]`) : null;
        if (!fZ) return;
        const QZ = fZ.closest(UQ),
          aZ = performance.now();
        let sZ = null;
        const GZ = () => {
            clearInterval(rZ), null === QZ || void 0 === QZ || QZ.removeEventListener("scroll", yZ)
          },
          yZ = () => {
            NQ() || GZ()
          },
          rZ = setInterval((() => {
            const ZZ = performance.now();
            ZZ - aZ > VQ ? GZ() : NQ() ? sZ = null : null === sZ ? sZ = ZZ : ZZ - sZ >= kQ && (GZ(), function(ZZ) {
              const fZ = ZZ.closest(UQ);
              if (!fZ) return;
              const {
                top: QZ,
                bottom: aZ
              } = fZ.getBoundingClientRect(), sZ = QZ + 8, GZ = aZ - 8, pZ = ZZ.getBoundingClientRect();
              pZ.top < sZ ? fZ.scrollBy({
                top: pZ.top - sZ,
                behavior: "smooth"
              }) : pZ.bottom > GZ && fZ.scrollBy({
                top: Math.min(pZ.bottom - GZ, pZ.top - sZ),
                behavior: "smooth"
              })
            }(fZ))
          }), 50);
        return null === QZ || void 0 === QZ || QZ.addEventListener("scroll", yZ, {
          passive: !0
        }), GZ
      }), [pZ, cZ]), (0, JZ.jsx)("div", {
        ref: nZ,
        className: "SettingBoxGroup HudElementList",
        children: (0, PZ.v)(oZ).filter((ZZ => QZ.has(ZZ.id) && (zZ || !(0, SZ.S)(ZZ.id, oZ)))).map((QZ => {
          const aZ = (0, SZ.H)(GZ, QZ.id),
            sZ = (0, SZ.y)(GZ, QZ.id),
            nZ = QZ.id === pZ,
            cZ = IZ(QZ.id, nZ);
          return (0, JZ.jsxs)("div", {
            "data-hud-row": QZ.id,
            className: rZ()("SettingBox HudElementRow", {
              Open: nZ,
              Hidden: sZ,
              Child: void 0 !== QZ.parent,
              Grandchild: (0, PZ.t)(QZ.id, oZ).length > 1
            }),
            children: [(0, JZ.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, JZ.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": nZ,
                onClick: () => {
                  yZ(QZ.id)
                },
                children: (0, JZ.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, PZ.x)(QZ.id, CZ, fZ, KZ), 1 !== aZ[2] && !nZ && (0, JZ.jsxs)(JZ.Fragment, {
                    children: [" ", (0, JZ.jsx)("span", {
                      className: "HudElementRowSize",
                      children: DQ(aZ[2])
                    })]
                  }), " ", (0, JZ.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, JZ.jsx)(DZ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: QZ.id,
                actionButtons: CZ,
                keyNames: KZ,
                locked: vZ.has(QZ.id),
                lockable: uZ(QZ.id),
                onLocked: qZ
              }), (0, SZ.V)(QZ.id) && (0, JZ.jsx)(YZ, {
                className: "HudElementRowIcon",
                open: zZ,
                name: (0, PZ.x)(QZ.id, CZ, fZ, KZ),
                onToggle: hZ
              }), !(0, SZ.V)(QZ.id) && (0, JZ.jsx)(kZ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: QZ.id,
                elements: GZ,
                actionButtons: CZ,
                keyNames: KZ,
                onHidden: NZ
              }), (0, JZ.jsx)(VZ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: vZ.has(QZ.id),
                sizeOnly: (0, Gf.o)(QZ.id, oZ),
                id: QZ.id,
                elements: GZ,
                actionButtons: CZ,
                keyNames: KZ,
                onReset: gZ
              })]
            }), nZ && (0, JZ.jsx)(YQ, {
              info: QZ,
              tuple: aZ,
              props: ZZ
            }), cZ && (0, JZ.jsx)("div", {
              className: "HudElementNote",
              children: cZ
            })]
          }, QZ.id)
        }))
      })
    }
    var FQ = QZ(7345);
    const TQ = 2,
      RQ = ZZ => {
        const fZ = pf.t * ("sides" === ZZ ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(fZ / TQ) * TQ)
      };

    function mQ(ZZ, fZ, QZ) {
      const [aZ, sZ, GZ, pZ] = ZZ;
      return "sides" === fZ ? [aZ, QZ, GZ, QZ] : [QZ, sZ, QZ, pZ]
    }
    const lQ = [null, null, null, null],
      xQ = ZZ => `${ZZ}px`;

    function wQ(ZZ) {
      let {
        safe: fZ,
        onPreview: QZ,
        onCommit: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, aZ.J)(), yZ = (0, pf.A)(null !== fZ && void 0 !== fZ ? fZ : lQ, window.innerWidth, window.innerHeight, mf(document).map(Math.round)), rZ = (0, sZ.useRef)(null !== fZ && void 0 !== fZ ? fZ : lQ);
      rZ.current = null !== fZ && void 0 !== fZ ? fZ : lQ;
      const NZ = ZZ => {
        const fZ = Math.min(RQ(ZZ), "sides" === ZZ ? Math.max(yZ[1], yZ[3]) : Math.max(yZ[0], yZ[2]));
        return (0, JZ.jsx)(vZ.g, {
          name: pZ("sides" === ZZ ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: RQ(ZZ),
          step: TQ,
          initValue: fZ,
          format: xQ,
          onChange: fZ => {
            QZ(mQ(rZ.current, ZZ, fZ))
          },
          onChangeComplete: aZ => {
            if (aZ === fZ) return void QZ(rZ.current);
            const sZ = mQ(rZ.current, ZZ, aZ);
            rZ.current = sZ, GZ(sZ), (0, AZ.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ZZ
            })
          }
        })
      };
      return (0, JZ.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, JZ.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, JZ.jsx)("div", {
            children: pZ("hudLayout:safeZone")
          }), (0, JZ.jsx)(gZ.U, {
            active: null === fZ,
            pressed: null === fZ,
            onClick: () => {
              GZ(null)
            },
            children: pZ("hudLayout:safeZoneAuto")
          })]
        }), NZ("sides"), NZ("ends")]
      })
    }
    const jQ = 50;
    const BQ = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Za(ZZ) {
      let {
        onClose: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, aZ.J)(), GZ = (0, SZ.tb)(), {
        clientEscMenuOptions: pZ
      } = (0, IZ.p)(["clientEscMenuOptions"]), yZ = (0, LZ.g)(), rZ = pZ.experimentalNewHud, NZ = GZ.hudLayouts[yZ], [CZ, KZ] = (0, sZ.useState)(null), {
        rowIconsOpen: uZ,
        onRowIconsOpen: qZ,
        select: zZ
      } = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [aZ, GZ] = (0, sZ.useState)((() => (0, SZ.cb)(QZ).some((fZ => void 0 !== ZZ.hudElements[fZ] || ZZ.hudLocked.includes(fZ))))), pZ = (0, sZ.useCallback)((ZZ => {
          fZ(ZZ), (0, SZ.S)(ZZ, QZ) && GZ(!0)
        }), [fZ, QZ]);
        return {
          rowIconsOpen: aZ,
          onRowIconsOpen: GZ,
          select: pZ
        }
      }(NZ, KZ, rZ), [hZ, oZ] = (0, sZ.useState)([]), [nZ, cZ] = (0, sZ.useState)(null), [bZ, WZ] = function() {
        const [ZZ, fZ] = (0, sZ.useState)({}), QZ = (0, sZ.useCallback)((ZZ => {
          fZ((fZ => [...new Set([...Object.keys(fZ), ...Object.keys(ZZ)])].every((QZ => fZ[QZ] === ZZ[QZ])) ? fZ : ZZ))
        }), []);
        return [ZZ, QZ]
      }(), eZ = (0, sZ.useCallback)(((ZZ, fZ, QZ) => {
        oZ(fZ), WZ(QZ);
        const aZ = Object.keys(ZZ);
        cZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.size) === aZ.length && aZ.every((fZ => ZZ.has(fZ))) ? ZZ : new Set(aZ)))
      }), [WZ]), {
        gameState: MZ
      } = (0, IZ.p)(["gameState"]), [XZ] = (0, sZ.useState)((() => "inGame" === MZ ? (0, gf.t)(document) : gf.d)), dZ = (0, sZ.useRef)(null), EZ = (0, FQ.w)(pZ.joystickMode), iZ = pZ.touchActionButtons, HZ = (0, sZ.useMemo)((() => (0, gf.p)(XZ, iZ)), [XZ, iZ]), UZ = (0, sZ.useMemo)((() => new Set((0, gf.m)(XZ, iZ).map((ZZ => gf.f[ZZ])))), [XZ, iZ]);
      (0, sZ.useEffect)((() => {
        (0, AZ.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const kZ = function(ZZ, fZ) {
          const QZ = (0, sZ.useRef)([]),
            aZ = (0, sZ.useRef)(ZZ),
            [GZ, pZ] = (0, sZ.useState)(0),
            yZ = (0, sZ.useCallback)((ZZ => {
              ZZ !== aZ.current && (QZ.current.push(aZ.current), QZ.current.length > jQ && QZ.current.shift(), aZ.current = ZZ, pZ(QZ.current.length))
            }), []);
          (0, sZ.useEffect)((() => {
            yZ((0, SZ.s)())
          }), [ZZ, yZ]), (0, sZ.useEffect)((() => {
            QZ.current = [], pZ(0)
          }), [fZ]);
          const rZ = (0, sZ.useCallback)((ZZ => {
            yZ((0, SZ.s)()), ZZ() && (aZ.current = (0, SZ.s)())
          }), [yZ]);
          return {
            steps: GZ,
            onUndo: (0, sZ.useCallback)((() => {
              yZ((0, SZ.s)());
              const ZZ = QZ.current.pop();
              pZ(QZ.current.length), ZZ && rZ((() => (0, SZ.ob)(ZZ)))
            }), [yZ, rZ]),
            amend: rZ
          }
        }(GZ, yZ),
        VZ = (0, sZ.useRef)(null),
        [DZ, YZ] = (0, sZ.useState)(!1),
        OZ = (0, sZ.useCallback)((() => {
          YZ(!1)
        }), []),
        TZ = (0, sZ.useMemo)((() => new Set(NZ.hudLocked.filter((ZZ => !(0, Gf.o)(ZZ, rZ))))), [NZ.hudLocked, rZ]),
        RZ = ZZ => {
          var fZ, QZ;
          const aZ = (0, SZ.s)(),
            sZ = ZZ(aZ);
          return (0, SZ.ob)(null !== (fZ = null === (QZ = dZ.current) || void 0 === QZ ? void 0 : QZ.keepLocks(aZ, sZ)) && void 0 !== fZ ? fZ : sZ)
        },
        mZ = (ZZ, fZ) => RZ((QZ => (0, SZ.ub)(QZ, yZ, ZZ, fZ))),
        lZ = ZZ => ("joystick" !== ZZ || EZ) && !(0, Gf.t)(ZZ, NZ.hudElements[ZZ], rZ),
        xZ = ZZ => ("joystick" !== ZZ || EZ) && !TZ.has(ZZ) && !(0, Gf.o)(ZZ, rZ),
        wZ = new Set((0, PZ.v)(rZ).map((ZZ => ZZ.id)).filter((ZZ => {
          const fZ = SZ.C[ZZ].hiddenByDefault && !(0, gf.l)(XZ, ZZ);
          return null === nZ || nZ.has(ZZ) || (0, SZ.y)(NZ.hudElements, ZZ) && !fZ
        }))),
        jZ = {
          present: wZ,
          actionButtons: iZ,
          keyNames: HZ,
          scaleCaps: bZ,
          elements: NZ.hudElements,
          selected: CZ,
          onSelect: zZ,
          rowIconsOpen: uZ,
          onRowIconsOpen: qZ,
          newHud: rZ,
          onScalePreview: (ZZ, fZ) => {
            var QZ;
            null === (QZ = dZ.current) || void 0 === QZ || QZ.setScale(ZZ, fZ)
          },
          onScale: (ZZ, fZ) => {
            mZ(ZZ, {
              scale: fZ
            }), (0, AZ.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${ZZ}`
            })
          },
          onHidden: (ZZ, fZ) => {
            mZ(ZZ, {
              hidden: fZ
            }), (0, AZ.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${fZ?"hide":"show"}:${ZZ}`
            })
          },
          onReset: ZZ => {
            mZ(ZZ, (0, Gf.o)(ZZ, rZ) ? {
              scale: 1
            } : SZ.d)
          },
          locked: TZ,
          lockable: lZ,
          onLocked: (ZZ, fZ) => {
            RZ((QZ => (0, SZ.vb)(QZ, yZ, ZZ, fZ)))
          },
          note: (ZZ, fZ) => {
            const aZ = fZ && hZ.length > 0 ? (0, JZ.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, JZ.jsx)(tZ.d, {
                name: "triangle-exclamation"
              }), QZ("hudLayout:overlapsNote", {
                names: (0, PZ.w)(hZ, iZ, QZ, HZ)
              })]
            }) : null;
            if (fZ && function(ZZ, fZ) {
                return "joystick" === ZZ && !fZ
              }(ZZ, EZ)) return (0, JZ.jsxs)(JZ.Fragment, {
              children: [aZ, (0, JZ.jsx)("span", {
                children: QZ("hudLayout:floatingJoystickNote")
              }), (0, JZ.jsx)(FZ, {})]
            });
            if (aZ) return aZ;
            const sZ = fZ && TZ.has(ZZ) ? QZ("hudLayout:lockedNote") : null,
              GZ = fZ && UZ.has(ZZ) ? QZ("hudLayout:contextSlotNote") : null;
            if (sZ || GZ) return (0, JZ.jsxs)(JZ.Fragment, {
              children: [sZ && (0, JZ.jsx)("span", {
                children: sZ
              }), GZ && (0, JZ.jsx)("span", {
                children: GZ
              })]
            });
            if (fZ && (0, Gf.t)(ZZ, NZ.hudElements[ZZ], rZ) && xZ(ZZ)) return QZ("hudLayout:rowIconNote");
            const pZ = (0, Gf.o)(ZZ, rZ) ? "hudLayout:menuKeyNote" : BQ[ZZ];
            return fZ && pZ ? QZ(pZ) : (0, PZ.y)(ZZ) && (0, SZ.y)(NZ.hudElements, ZZ) ? QZ("hudLayout:inventoryHiddenNote", {
              name: (0, PZ.x)(ZZ, iZ, QZ, HZ)
            }) : null
          }
        };
      return (0, JZ.jsxs)(EQ, {
        layout: GZ,
        orientation: yZ,
        selected: CZ,
        onSelect: zZ,
        onMove: function(ZZ, fZ, QZ) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? kZ.amend((() => mZ(ZZ, {
            dx: fZ,
            dy: QZ
          }))) : (mZ(ZZ, {
            dx: fZ,
            dy: QZ
          }), (0, AZ.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${ZZ}`
          }))
        },
        canMove: xZ,
        actionButtons: iZ,
        joystickFixed: EZ,
        presence: XZ,
        keyNames: HZ,
        apiRef: dZ,
        onMeasured: eZ,
        lockable: lZ,
        newHud: rZ,
        onClose: fZ,
        onUndo: () => {
          var ZZ;
          null === (ZZ = VZ.current) || void 0 === ZZ || ZZ.call(VZ), kZ.onUndo()
        },
        undoSteps: kZ.steps,
        closePopup: DZ ? OZ : null,
        children: [(0, JZ.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, JZ.jsx)("div", {
            className: "HudLayoutHint",
            children: QZ("hudLayout:editorHint")
          }), (0, JZ.jsx)("div", {
            className: "HudLayoutOrientation",
            children: QZ("landscape" === yZ ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, JZ.jsx)(OQ, {
            ...jZ
          }), (0, JZ.jsx)("div", {
            className: "HudLayoutHeading",
            children: QZ("hudLayout:lookHeading")
          }), (0, JZ.jsx)(PQ, {
            colour: GZ.hudKeyColour,
            flushRef: VZ,
            previewApi: dZ
          }), (0, JZ.jsx)(vZ.g, {
            name: QZ("hudLayout:opacity"),
            min: SZ.f,
            max: 1,
            step: .05,
            initValue: GZ.hudKeyOpacity,
            format: ZZ => `${Math.round(100*ZZ)}%`,
            circleInfoText: QZ("hudLayout:opacityInfo"),
            onChange: ZZ => {
              var fZ;
              null === (fZ = dZ.current) || void 0 === fZ || fZ.setKeyStyle({
                hudKeyOpacity: ZZ
              })
            },
            onChangeComplete: ZZ => {
              (0, SZ.kb)(ZZ), (0, AZ.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, JZ.jsx)(vZ.f, {
            label: QZ("hudLayout:shape"),
            options: SZ.M.map((ZZ => ({
              value: ZZ,
              label: QZ(`hudLayout:shape_${ZZ}`)
            }))),
            value: GZ.hudShape,
            onChange: ZZ => {
              RZ((fZ => ({
                ...fZ,
                hudShape: ZZ
              }))), (0, AZ.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ZZ
              })
            }
          }), (0, JZ.jsx)("div", {
            className: "HudLayoutHeading",
            children: QZ("hudLayout:layoutHeading")
          }), (0, JZ.jsx)(wQ, {
            safe: NZ.hudSafe,
            onCommit: ZZ => {
              RZ((fZ => (0, SZ.wb)(fZ, yZ, ZZ)))
            },
            onPreview: ZZ => {
              var fZ;
              null === (fZ = dZ.current) || void 0 === fZ || fZ.setSafe(ZZ)
            }
          }), (0, JZ.jsx)(vZ.b, {
            label: QZ("hudLayout:snapCentre"),
            checked: GZ.hudSnapCentre,
            onClick: ZZ => {
              (0, SZ.mb)(ZZ)
            },
            circleInfoText: QZ("hudLayout:snapCentreInfo")
          }), (0, JZ.jsx)(gZ.M, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              YZ(!0)
            },
            children: QZ("hudLayout:resetAll")
          })]
        }), DZ && (0, JZ.jsx)(fa, {
          close: OZ
        })]
      })
    }

    function fa(ZZ) {
      let {
        close: fZ
      } = ZZ;
      return (0, dZ.createPortal)((0, JZ.jsx)(iZ.b, {
        close: fZ,
        disableExitButton: !0,
        body: (0, JZ.jsx)(iZ.i, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              fZ(), (0, SZ.$)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: fZ
          }
        })
      }), (0, XQ.f)())
    }

    function Qa() {
      const {
        t: ZZ
      } = (0, aZ.J)(), [fZ, QZ] = (0, sZ.useState)(!1), GZ = (0, sZ.useCallback)((() => {
        QZ(!1)
      }), []);
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(EZ.e, {
          icon: "arrows-up-down-left-right",
          title: ZZ("hudLayout:title"),
          sub: ZZ("hudLayout:entrySub"),
          onClick: () => {
            QZ(!0)
          }
        }), fZ && (0, JZ.jsx)(Za, {
          onClose: GZ
        })]
      })
    }

    function aa() {
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)(Qa, {}), (0, JZ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, JZ.jsx)(eZ, {}), (0, JZ.jsx)(bZ, {}), (0, JZ.jsx)(oZ.b, {}), (0, JZ.jsx)(XZ, {})]
        })]
      })
    }
    var sa = QZ(13411),
      Ga = QZ(13408),
      pa = QZ(2253);

    function ya() {
      const {
        t: ZZ
      } = (0, aZ.J)(), fZ = (0, sa.n)(), QZ = Ga.g.filter((ZZ => void 0 !== fZ[ZZ])).length;
      return (0, JZ.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, JZ.jsxs)(Ia, {
          title: ZZ("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Ga.g.map(((ZZ, QZ) => (0, JZ.jsx)(ra, {
            phraseKey: ZZ,
            number: QZ + 1,
            custom: fZ[ZZ]
          }, ZZ))), QZ > 1 && (0, JZ.jsx)(gZ.M, {
            className: "QuickChatPhrasesResetAll",
            onClick: sa.f,
            children: ZZ("quickChat:resetAll")
          })]
        })
      })
    }

    function ra(ZZ) {
      let {
        phraseKey: fZ,
        number: QZ,
        custom: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, aZ.J)(), yZ = pZ(fZ), rZ = null !== GZ && void 0 !== GZ ? GZ : yZ, IZ = (0, sZ.useRef)(null);
      return (0, sZ.useEffect)((() => {
        const ZZ = IZ.current;
        return () => {
          var QZ;
          ZZ && (null !== (QZ = (0, sa.c)()[fZ]) && void 0 !== QZ ? QZ : yZ) === rZ && (0, sa.l)(fZ, ZZ.value, yZ)
        }
      }), [fZ, yZ, rZ]), (0, JZ.jsxs)(NZ.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, JZ.jsx)(pa.e, {
          domRef: IZ,
          className: "QuickChatPhraseInput",
          defaultValue: rZ,
          maxLength: rf.Jc,
          ariaLabel: pZ("quickChat:phraseNumber", {
            number: QZ
          }),
          onEnter: () => {
            var ZZ;
            null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.blur()
          },
          onBlur: () => {
            var ZZ;
            const QZ = IZ.current;
            QZ && ((0, sa.l)(fZ, QZ.value, yZ), QZ.value = null !== (ZZ = (0, sa.c)()[fZ]) && void 0 !== ZZ ? ZZ : yZ)
          }
        }, rZ), (0, JZ.jsx)(gZ.U, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === GZ,
          ariaLabel: pZ("quickChat:resetPhrase", {
            number: QZ
          }),
          onClick: () => {
            (0, sa.j)(fZ)
          },
          children: (0, JZ.jsx)(tZ.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Na = QZ(7248);

    function ga() {
      const {
        t: ZZ
      } = (0, aZ.J)(), {
        isTouchScreen: fZ,
        clientEscMenuOptions: QZ,
        gameState: pZ
      } = (0, IZ.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), yZ = (0, uZ.i)("ezBridging"), rZ = (0, uZ.i)("ezTowering"), NZ = "inGame" !== pZ || !0 === yZ, qZ = "inGame" !== pZ || !0 === rZ, [, zZ] = (0, sZ.useReducer)((ZZ => ZZ + 1), 0), oZ = (0, hZ.i)(), [nZ, cZ] = (0, sZ.useState)(Na.e);
      return (0, JZ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [oZ && (0, JZ.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, JZ.jsx)("div", {
            children: ZZ("controller:settingsControlsNote")
          }), (0, JZ.jsx)(gZ.U, {
            onClick: () => {
              IZ.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: ZZ("controller:settingsOpenController")
          })]
        }), (0, CZ.isTouchscreen)() && !(0, CZ.isMobile)() && (0, JZ.jsx)(vZ.b, {
          label: ZZ("settingsMenu:useTouchControls"),
          checked: nZ,
          onClick: ZZ => {
            (0, Na.b)(ZZ), cZ(ZZ)
          }
        }), fZ && (0, JZ.jsx)(aa, {}), "mouseOnly" !== (0, KZ.c)() && (0, JZ.jsx)(vZ.g, {
          name: ZZ("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: QZ.touchscreenSensitivity,
          onChange: ZZ => {
            IZ.e.setClientEscMenuOptions({
              touchscreenSensitivity: ZZ
            })
          }
        }), !(0, CZ.isMobile)() && (0, JZ.jsx)(vZ.g, {
          name: ZZ("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: QZ.mouseSensitivity,
          onChange: ZZ => {
            IZ.e.setClientEscMenuOptions({
              mouseSensitivity: ZZ
            })
          }
        }), (0, JZ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [NZ && (0, JZ.jsx)(vZ.b, {
            label: ZZ("settingsMenu:ezBridging"),
            checked: QZ.ezBridging,
            onClick: ZZ => {
              IZ.e.setClientEscMenuOptions({
                ezBridging: ZZ
              })
            },
            circleInfoText: ZZ("settingsMenu:ezBridgingInfo")
          }), qZ && (0, JZ.jsx)(vZ.b, {
            label: ZZ("settingsMenu:ezTowering"),
            checked: QZ.ezTowering,
            onClick: ZZ => {
              IZ.e.setClientEscMenuOptions({
                ezTowering: ZZ
              })
            },
            circleInfoText: ZZ("settingsMenu:ezToweringInfo")
          }), (0, JZ.jsx)(vZ.b, {
            label: ZZ("settingsMenu:disableBunnyHopping"),
            checked: QZ.disableBunnyHopping,
            onClick: ZZ => {
              IZ.e.setClientEscMenuOptions({
                disableBunnyHopping: ZZ
              })
            }
          }), (0, JZ.jsx)(vZ.b, {
            label: ZZ("settingsMenu:crouchToggle"),
            checked: QZ.crouchIsToggle,
            onClick: ZZ => {
              IZ.e.setClientEscMenuOptions({
                crouchIsToggle: ZZ
              })
            },
            circleInfoText: ZZ("settingsMenu:crouchToggleInfo")
          }), (0, JZ.jsx)(vZ.b, {
            label: ZZ("settingsMenu:hideUiToggle"),
            checked: QZ.hideUiIsToggle,
            onClick: ZZ => {
              IZ.e.setClientEscMenuOptions({
                hideUiIsToggle: ZZ
              })
            },
            circleInfoText: ZZ("settingsMenu:hideUiToggleInfo")
          })]
        }), (fZ || oZ) && (0, JZ.jsx)(ya, {}), !(0, CZ.isMobile)() && (0, JZ.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, JZ.jsx)("div", {
            className: "SliderText",
            children: ZZ("settingsMenu:keyBindings")
          }), GZ.f.map((fZ => (0, JZ.jsx)(Ia, {
            title: ZZ(fZ.name.translationKey, fZ.name.params),
            defaultOpen: GZ.i.has(fZ.id),
            children: fZ.actions.map((ZZ => (0, JZ.jsx)(Ca, {
              noaAction: ZZ,
              forceUpdate: zZ,
              clashesWith: fZ.clashesWith,
              showPadGlyph: oZ
            }, ZZ)))
          }, fZ.name.translationKey))), (0, JZ.jsx)(gZ.M, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, GZ.F)(), zZ()
            },
            children: ZZ("controls:resetBindings")
          })]
        })]
      })
    }

    function Ia(ZZ) {
      let {
        title: fZ,
        defaultOpen: QZ,
        children: aZ
      } = ZZ;
      const [GZ, pZ] = (0, sZ.useState)(QZ);
      return (0, JZ.jsxs)("div", {
        className: rZ()("ControlsSection", {
          Collapsed: !GZ
        }),
        children: [(0, JZ.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            pZ(!GZ)
          },
          children: [(0, JZ.jsx)("div", {
            className: "ControlsSectionTitle",
            children: fZ
          }), (0, JZ.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), GZ && (0, JZ.jsx)("div", {
          className: "ControlsSectionRows",
          children: aZ
        })]
      })
    }

    function Ca(ZZ) {
      let {
        noaAction: fZ,
        forceUpdate: QZ,
        clashesWith: yZ,
        showPadGlyph: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, aZ.J)(), KZ = (0, zZ.b)(fZ), [vZ, uZ] = (0, sZ.useState)(!1), [hZ, oZ] = (0, sZ.useState)("controls:clickToEnterNewBinding"), [nZ, cZ] = (0, sZ.useState)(null), [bZ, AZ] = (0, sZ.useState)(null), WZ = (0, sZ.useRef)(null);
      (0, sZ.useEffect)((() => {
        vZ && WZ.current && WZ.current.focus()
      }), [vZ]);
      const SZ = GZ.s[fZ].filter((ZZ => pZ.e[ZZ]));
      let LZ = null;
      const eZ = [],
        MZ = yZ.flatMap((ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = GZ.f.find((fZ => fZ.id === ZZ))) || void 0 === QZ ? void 0 : QZ.actions) && void 0 !== fZ ? fZ : []
        }));
      for (const aZ of MZ) {
        if (aZ === fZ) continue;
        const ZZ = GZ.s[aZ];
        for (const fZ of ZZ) SZ.includes(fZ) && eZ.push(CZ(GZ.u[aZ].translationKey, GZ.u[aZ].params))
      }
      eZ.length > 0 && (LZ = CZ("controls:sharedBindingsWarning") + " ", LZ += eZ.join(", "));
      const XZ = () => {
          uZ(!1), cZ(null), oZ("controls:clickToEnterNewBinding"), AZ(null)
        },
        dZ = () => "BindingInput_" + fZ;
      return (0, JZ.jsxs)(NZ.d, {
        level: 3,
        surface: "panel",
        className: rZ()("ControlRow", {
          WarningBorder: null !== LZ
        }),
        children: [(0, JZ.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, JZ.jsxs)("div", {
            className: "ControlName",
            children: [CZ(GZ.u[fZ].translationKey, GZ.u[fZ].params), IZ && KZ && (0, JZ.jsx)(qZ.e, {
              glyph: KZ,
              className: "ControlPadGlyph"
            })]
          }), (0, JZ.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, JZ.jsxs)("div", {
              className: "ControlBindingsList",
              children: [SZ.map((ZZ => (0, JZ.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, JZ.jsx)("div", {
                  children: (0, GZ.l)(ZZ)
                }), (0, JZ.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const aZ = (0, GZ.y)(fZ, ZZ);
                    aZ.isError() ? AZ(aZ.asError().message) : AZ(null), QZ()
                  },
                  children: "\xd7"
                })]
              }, ZZ))), !vZ && (0, JZ.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  uZ(!0), AZ(null)
                },
                children: (0, JZ.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), vZ && (0, JZ.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, JZ.jsxs)("div", {
                className: "InputContainer",
                children: [(0, JZ.jsx)("div", {
                  className: "InputOverlay",
                  children: nZ ? (0, GZ.l)(nZ) : (0, JZ.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: CZ(hZ)
                  })
                }), (0, JZ.jsx)("input", {
                  ref: WZ,
                  id: dZ(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ZZ => {
                    if ("Escape" === ZZ.code) return XZ(), ZZ.preventDefault(), void ZZ.stopPropagation();
                    const fZ = ZZ.code;
                    pZ.b.includes(fZ) ? (AZ(null), cZ(fZ)) : (AZ("controls:keyIsReserved"), cZ(null)), ZZ.preventDefault(), ZZ.stopPropagation()
                  },
                  onMouseDown: ZZ => {
                    const fZ = "Mouse" + (ZZ.button + 1);
                    document.activeElement && document.activeElement.id === dZ() ? pZ.b.includes(fZ) ? (AZ(null), cZ(fZ)) : (AZ("controls:keyIsReserved"), cZ(null)) : oZ("controls:enterNewBinding"), ZZ.stopPropagation()
                  },
                  onBlur: () => {
                    oZ("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, JZ.jsx)(gZ.d, {
                onPointerDown: ZZ => {
                  ZZ.preventDefault()
                },
                onClick: () => {
                  (0, GZ.e)(fZ, nZ), QZ(), XZ()
                },
                className: "ControlBindingAddButton",
                disabled: null === nZ,
                children: CZ("general:add")
              }), (0, JZ.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  XZ()
                },
                children: "\xd7"
              })]
            }), bZ && (0, JZ.jsx)("div", {
              className: "ControlBindingError",
              children: CZ(bZ)
            })]
          })]
        }), LZ && (0, JZ.jsx)("div", {
          className: "ControlRowWarning",
          children: LZ
        })]
      })
    }
  },
  13548: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(1829),
      GZ = QZ(1395);
    const pZ = (0, aZ.forwardRef)((function(ZZ, fZ) {
      let {
        icon: QZ,
        title: aZ,
        sub: pZ,
        expanded: yZ,
        onClick: rZ
      } = ZZ;
      return (0, GZ.jsxs)("button", {
        ref: fZ,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": yZ,
        onClick: rZ,
        children: [(0, GZ.jsx)(sZ.d, {
          name: QZ,
          className: "FeaturedSettingsEntryIcon"
        }), (0, GZ.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, GZ.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: aZ
          }), (0, GZ.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: pZ
          })]
        }), (0, GZ.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13556: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1395);

    function pZ(ZZ) {
      let {
        label: fZ,
        value: QZ,
        swatches: aZ,
        customLabel: pZ,
        onChange: yZ
      } = ZZ;
      const rZ = !aZ.some((ZZ => ZZ.colour === QZ));
      return (0, GZ.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, GZ.jsx)("div", {
          className: "SliderText",
          children: fZ
        }), (0, GZ.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": fZ,
          children: [aZ.map((ZZ => (0, GZ.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ZZ.colour === QZ,
            "aria-label": ZZ.label,
            "data-pad-focusable": !0,
            className: sZ()("SettingsSwatch", {
              Selected: ZZ.colour === QZ
            }),
            style: {
              background: ZZ.colour
            },
            onClick: () => {
              yZ(ZZ.colour)
            }
          }, ZZ.colour))), (0, GZ.jsx)("label", {
            className: sZ()("SettingsSwatch SettingsSwatchCustom", {
              Selected: rZ
            }),
            style: rZ ? {
              background: QZ
            } : void 0,
            title: pZ,
            "data-pad-focusable": !0,
            children: (0, GZ.jsx)("input", {
              type: "color",
              "aria-label": pZ,
              value: QZ,
              onChange: ZZ => {
                yZ(ZZ.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10927: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ,
      f: () => bZ,
      g: () => hZ,
      i: () => cZ
    });
    var aZ = QZ(74),
      sZ = QZ(10935),
      GZ = QZ(7242),
      pZ = QZ(1794),
      yZ = QZ(5467),
      rZ = QZ(1360),
      NZ = QZ.n(rZ),
      gZ = QZ(20),
      IZ = QZ(2126),
      CZ = QZ(1782),
      KZ = QZ(2333),
      vZ = QZ(10918),
      uZ = QZ(10958),
      qZ = QZ(1395);

    function zZ(ZZ) {
      let {
        label: fZ,
        onClick: QZ,
        checked: aZ,
        circleInfoText: sZ,
        className: yZ,
        disabled: rZ,
        note: gZ
      } = ZZ;
      return (0, qZ.jsxs)("div", {
        "aria-disabled": rZ || void 0,
        "data-pad-focusable": !0,
        className: NZ()("SettingBox CheckboxContainer", {
          [yZ]: yZ,
          SettingBoxDisabled: rZ
        }),
        onClick: () => {
          rZ || QZ(!aZ)
        },
        children: [(0, qZ.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qZ.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qZ.jsx)(GZ.c, {
              className: "SettingsCheckbox",
              checked: aZ,
              disabled: rZ,
              onChange: () => {}
            })
          }), (0, qZ.jsxs)("div", {
            className: "CheckboxText",
            children: [fZ, sZ && (0, qZ.jsx)("span", {
              onClick: ZZ => ZZ.stopPropagation(),
              children: (0, qZ.jsx)(pZ.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sZ
              })
            })]
          })]
        }), gZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: gZ
        })]
      })
    }

    function hZ(ZZ) {
      let {
        name: fZ,
        onChange: QZ,
        min: sZ,
        max: GZ,
        step: yZ,
        initValue: rZ,
        circleInfoText: gZ,
        format: IZ,
        formatLabel: CZ = IZ,
        className: KZ,
        padStep: vZ,
        disabled: uZ = !1,
        selectableMax: zZ,
        cappedNote: hZ,
        cappedNoteOnPush: oZ = !1,
        note: nZ,
        onChangeComplete: cZ,
        labelAction: bZ
      } = ZZ;
      const [AZ, WZ] = (0, aZ.useState)(rZ), SZ = (0, aZ.useRef)(rZ), [LZ, eZ] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        rZ !== SZ.current && eZ(!1), SZ.current = rZ, WZ(rZ)
      }), [rZ]), (0, aZ.useEffect)((() => {
        eZ(!1)
      }), [zZ]);
      const MZ = void 0 !== zZ && zZ < GZ,
        XZ = MZ ? {
          "--slider-selectable": (zZ - sZ) / (GZ - sZ)
        } : void 0,
        dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
        EZ = (0, qZ.jsxs)("div", {
          className: "SliderText",
          children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: gZ
          })]
        });
      return (0, qZ.jsxs)("div", {
        className: NZ()("SettingBox SettingsSliderDiv", {
          [KZ]: KZ,
          SettingBoxDisabled: uZ,
          SliderCapped: MZ
        }),
        style: XZ,
        children: [void 0 === bZ && EZ, void 0 !== bZ && (0, qZ.jsxs)("div", {
          className: "SliderHeader",
          children: [EZ, bZ]
        }), (0, qZ.jsx)("div", {
          className: "SliderDiv",
          children: (0, qZ.jsx)(JZ, {
            value: AZ,
            min: sZ,
            max: GZ,
            step: yZ,
            onChange: ZZ => {
              if (MZ && ZZ > zZ && eZ(!0), MZ && ZZ >= zZ && AZ === zZ) return;
              const fZ = MZ ? Math.min(ZZ, zZ) : ZZ;
              MZ && fZ < zZ && eZ(!1), SZ.current = fZ, WZ(fZ), QZ(fZ)
            },
            onChangeComplete: cZ && (() => {
              cZ(SZ.current)
            }),
            format: IZ,
            padStep: vZ,
            disabled: uZ
          })
        }), dZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: dZ
        })]
      })
    }
    const oZ = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function nZ(ZZ) {
      var fZ;
      return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
    }

    function JZ(ZZ) {
      let {
        value: fZ,
        min: QZ,
        max: GZ,
        step: pZ,
        onChange: yZ,
        orientation: rZ,
        reverse: NZ,
        setIsChanging: gZ,
        tooltip: IZ,
        labels: CZ,
        handleLabel: KZ,
        format: zZ,
        onChangeStart: hZ,
        onChangeComplete: JZ,
        padStep: cZ,
        disabled: bZ = !1
      } = ZZ;
      const AZ = (0, aZ.useRef)(null),
        WZ = (0, aZ.useRef)(null);
      (0, aZ.useLayoutEffect)((() => {
        var ZZ, fZ, QZ;
        const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
        null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-slider", ""), null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-focusable", ""), null === aZ || void 0 === aZ || null === (QZ = aZ.querySelector(".rangeslider__handle")) || void 0 === QZ || QZ.setAttribute("data-pad-slider-handle", ""), WZ.current = aZ
      }), []), (0, aZ.useLayoutEffect)((() => {
        var ZZ, fZ;
        bZ ? null === (ZZ = WZ.current) || void 0 === ZZ || ZZ.setAttribute("aria-disabled", "true") : null === (fZ = WZ.current) || void 0 === fZ || fZ.removeAttribute("aria-disabled")
      }), [bZ]);
      const SZ = Math.max(nZ(pZ), nZ(QZ)),
        LZ = ZZ => {
          if (ZZ >= GZ) return GZ;
          if (ZZ <= QZ) return QZ;
          const fZ = Number((Math.round((ZZ - QZ) / pZ) * pZ + QZ).toFixed(SZ));
          return Math.min(GZ, Math.max(QZ, fZ))
        },
        eZ = (0, aZ.useRef)(JZ);
      eZ.current = JZ, (0, aZ.useEffect)((() => {
        const ZZ = AZ.current;
        if (!ZZ) return;
        const fZ = ZZ => {
          var fZ;
          oZ.has(ZZ.key) && (null === (fZ = eZ.current) || void 0 === fZ || fZ.call(eZ))
        };
        return ZZ.addEventListener("keyup", fZ), () => {
          ZZ.removeEventListener("keyup", fZ)
        }
      }), []);
      const MZ = (0, aZ.useRef)(null),
        XZ = (0, aZ.useRef)((() => {}));
      XZ.current = () => {
        null === gZ || void 0 === gZ || gZ(!1), null === JZ || void 0 === JZ || JZ()
      }, (0, aZ.useLayoutEffect)((() => {
        const ZZ = MZ.current,
          fZ = AZ.current;
        let QZ = !1;
        const aZ = () => {
            ZZ.state.active && ZZ.handleEnd()
          },
          sZ = ZZ => {
            QZ = Array.from(ZZ.touches).some((ZZ => ZZ.target instanceof Node && fZ.contains(ZZ.target))), "touchcancel" !== ZZ.type || QZ || aZ()
          },
          GZ = () => {
            QZ || document.hasFocus() || aZ()
          },
          pZ = ZZ => {
            QZ || ZZ.buttons !== 1 << [0, 2, 1][ZZ.button] || aZ()
          };
        return fZ.addEventListener("touchstart", sZ, !0), fZ.addEventListener("touchend", sZ, !0), fZ.addEventListener("touchcancel", sZ, !0), window.addEventListener("blur", GZ), document.addEventListener("mousedown", pZ, !0), () => {
          fZ.removeEventListener("touchstart", sZ, !0), fZ.removeEventListener("touchend", sZ, !0), fZ.removeEventListener("touchcancel", sZ, !0), window.removeEventListener("blur", GZ), document.removeEventListener("mousedown", pZ, !0), document.removeEventListener("mousemove", ZZ.handleDrag), document.removeEventListener("mouseup", ZZ.handleEnd), ZZ.state.active && XZ.current()
        }
      }), []);
      const dZ = (0, aZ.useRef)(!1);
      return (0, vZ.i)(WZ, {
        adjust: ZZ => {
          if (bZ) return;
          const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
            sZ = LZ(fZ + ZZ * aZ * (NZ ? -1 : 1));
          sZ !== fZ && (null === hZ || void 0 === hZ || hZ(), yZ(sZ), null === JZ || void 0 === JZ || JZ())
        },
        setFraction: ZZ => {
          if (bZ) return;
          const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
          aZ !== fZ && (dZ.current || (dZ.current = !0, null === hZ || void 0 === hZ || hZ()), yZ(aZ))
        },
        endDrag: () => {
          dZ.current && (dZ.current = !1, null === JZ || void 0 === JZ || JZ())
        }
      }), (0, qZ.jsx)("div", {
        ref: AZ,
        style: {
          display: "contents"
        },
        ...uZ.e,
        children: (0, qZ.jsx)(sZ.d, {
          ref: MZ,
          value: fZ,
          min: QZ,
          max: GZ,
          step: pZ,
          onChange: (ZZ, fZ) => {
            if ("keydown" !== fZ.type) {
              if ("mousemove" === fZ.type && 0 === fZ.buttons) return void MZ.current.handleEnd();
              if (MZ.current.state.limit <= 0) return
            }
            yZ(LZ(ZZ))
          },
          orientation: rZ,
          reverse: NZ,
          tooltip: IZ,
          labels: CZ,
          handleLabel: KZ,
          format: zZ,
          onChangeStart: () => {
            null === hZ || void 0 === hZ || hZ(), null === gZ || void 0 === gZ || gZ(!0)
          },
          onChangeComplete: () => {
            XZ.current()
          }
        })
      })
    }
    async function cZ() {
      const ZZ = CZ.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== gZ.e.get("gameState") || (0, IZ.o)() ? "confirm" : "cancel"
      });
      !0 === await ZZ.getResult() && (0, KZ.reloadBloxd)()
    }

    function bZ(ZZ) {
      let {
        label: fZ,
        options: QZ,
        value: aZ,
        onChange: sZ,
        circleInfoText: GZ,
        note: rZ
      } = ZZ;
      return (0, qZ.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qZ.jsxs)("div", {
          className: "SliderText",
          children: [fZ, GZ && (0, qZ.jsx)(pZ.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: GZ
          })]
        }), (0, qZ.jsx)(yZ.d, {
          ariaLabel: fZ,
          options: QZ,
          value: aZ,
          onChange: sZ
        }), rZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: rZ
        })]
      })
    }
  },
  13279: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => zZ,
      g: () => qZ,
      i: () => gZ,
      k: () => hZ,
      o: () => oZ,
      s: () => CZ
    });
    var aZ = QZ(2237),
      sZ = QZ(7364);
    const GZ = ZZ => ZZ >= 56320 && ZZ <= 57343,
      pZ = ZZ => ZZ >= 55296 && ZZ <= 56319,
      yZ = (ZZ, fZ) => fZ >= 2 && GZ(ZZ.charCodeAt(fZ - 1)) && pZ(ZZ.charCodeAt(fZ - 2)) ? fZ - 2 : Math.max(0, fZ - 1),
      rZ = (ZZ, fZ) => {
        let QZ;
        var aZ, sZ;
        return QZ = ZZ.start !== ZZ.end ? fZ < 0 ? ZZ.start : ZZ.end : fZ < 0 ? yZ(ZZ.value, ZZ.start) : (aZ = ZZ.value, (sZ = ZZ.start) + 1 < aZ.length && pZ(aZ.charCodeAt(sZ)) && GZ(aZ.charCodeAt(sZ + 1)) ? sZ + 2 : Math.min(aZ.length, sZ + 1)), {
          value: ZZ.value,
          start: QZ,
          end: QZ
        }
      },
      NZ = ["text", "search", "url", "email", "tel", "password", "number"],
      gZ = ZZ => !(!(0, sZ.g)(ZZ) || ZZ.isContentEditable || ZZ.hasAttribute("data-pad-no-osk")) && (ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLInputElement && NZ.includes(ZZ.type)),
      IZ = ZZ => null !== ZZ.selectionStart,
      CZ = ZZ => {
        var fZ, QZ;
        const {
          value: aZ
        } = ZZ;
        return {
          value: aZ,
          start: null !== (fZ = ZZ.selectionStart) && void 0 !== fZ ? fZ : aZ.length,
          end: null !== (QZ = ZZ.selectionEnd) && void 0 !== QZ ? QZ : aZ.length
        }
      },
      KZ = (ZZ, fZ, QZ) => {
        if (ZZ.readOnly) return;
        const sZ = ZZ instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(sZ, "value").set.call(ZZ, fZ.value), IZ(ZZ) && ZZ.setSelectionRange(fZ.start, fZ.end), (0, aZ.f)(ZZ, new InputEvent("input", {
          bubbles: !0,
          inputType: QZ
        }))
      };
    let vZ = !1;
    const uZ = (ZZ, fZ) => !!document.execCommand(ZZ, !1, fZ) || (vZ || (vZ = !0, console.warn(`execCommand("${ZZ}") failed; the on-screen keyboard is setting the value directly`)), !1),
      qZ = (ZZ, fZ) => {
        uZ("insertText", fZ) || KZ(ZZ, function(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const aZ = ZZ.value.slice(0, ZZ.start),
            sZ = ZZ.value.slice(ZZ.end);
          let GZ = QZ < 0 ? fZ.length : Math.max(0, QZ - aZ.length - sZ.length);
          GZ > 0 && GZ < fZ.length && pZ(fZ.charCodeAt(GZ - 1)) && GZ--;
          const yZ = fZ.slice(0, GZ),
            rZ = aZ.length + yZ.length;
          return {
            value: aZ + yZ + sZ,
            start: rZ,
            end: rZ
          }
        }(CZ(ZZ), fZ, ZZ.maxLength), "insertText")
      },
      zZ = ZZ => {
        uZ("delete") || KZ(ZZ, (ZZ => {
          const fZ = ZZ.start === ZZ.end ? yZ(ZZ.value, ZZ.start) : ZZ.start;
          return {
            value: ZZ.value.slice(0, fZ) + ZZ.value.slice(ZZ.end),
            start: fZ,
            end: fZ
          }
        })(CZ(ZZ)), "deleteContentBackward")
      },
      hZ = (ZZ, fZ) => {
        if (!IZ(ZZ)) return;
        const QZ = rZ(CZ(ZZ), fZ);
        ZZ.setSelectionRange(QZ.start, QZ.end)
      },
      oZ = ZZ => {
        IZ(ZZ) && 0 === ZZ.selectionStart && 0 === ZZ.selectionEnd && ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length)
      }
  },
  13502: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      g: () => GZ,
      i: () => pZ,
      m: () => sZ,
      p: () => yZ
    });
    var aZ = QZ(2680);
    const sZ = "controllerPadShopOpen",
      GZ = ZZ => aZ.n.includes(ZZ),
      pZ = ZZ => Object.values(ZZ).some((ZZ => !1 !== ZZ.canBuy && !ZZ.isRewardedAd)),
      yZ = (ZZ, fZ, QZ) => {
        var aZ, sZ, pZ, yZ;
        const rZ = ZZ.filter((ZZ => !GZ(ZZ))),
          NZ = null !== fZ && ZZ.includes(fZ) ? fZ : null;
        return null !== NZ && !GZ(NZ) && QZ(NZ) ? NZ : null !== (aZ = null !== (sZ = null !== (pZ = null !== (yZ = rZ.find(QZ)) && void 0 !== yZ ? yZ : rZ[0]) && void 0 !== pZ ? pZ : NZ) && void 0 !== sZ ? sZ : ZZ[0]) && void 0 !== aZ ? aZ : null
      },
      rZ = ZZ => ZZ.userInput || ZZ.isRewardedAd || "boolean" === typeof ZZ.isSelected ? null : JSON.stringify([ZZ.image, ZZ.cost, ZZ.currency, ZZ.amount, ZZ.customTitle, ZZ.buyButtonText, ZZ.description, ZZ.canBuy])
  },
  13528: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      i: () => gZ
    });
    var aZ = QZ(74),
      sZ = QZ(1900),
      GZ = QZ(2631),
      pZ = QZ(1857),
      yZ = QZ(1878),
      rZ = QZ(1395);
    const NZ = () => {
        const ZZ = (0, pZ.s)();
        if ((0, aZ.useEffect)((() => {
            (0, pZ.k)()
          }), []), !ZZ) return null;
        const {
          ControllerCategory: fZ
        } = ZZ;
        return (0, rZ.jsx)(yZ.c, {
          children: (0, rZ.jsx)(fZ, {})
        })
      },
      gZ = () => {
        var ZZ;
        const fZ = (0, pZ.s)(),
          [, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
        return (0, sZ.i)(GZ.c, QZ), null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.hasActivePad()) && void 0 !== ZZ && ZZ
      }
  },
  13270: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => cZ,
      D: () => bZ,
      E: () => qZ,
      F: () => rZ,
      J: () => gZ,
      b: () => zZ,
      f: () => WZ,
      g: () => JZ,
      j: () => nZ,
      l: () => vZ,
      o: () => uZ,
      q: () => CZ,
      u: () => KZ,
      v: () => AZ,
      w: () => NZ,
      z: () => SZ
    });
    var aZ = QZ(23),
      sZ = QZ(2237),
      GZ = QZ(13274),
      pZ = QZ(13279),
      yZ = QZ(3227);
    const rZ = ZZ => (0, pZ.i)(ZZ),
      NZ = ZZ => {
        const fZ = ZZ.getBoundingClientRect();
        return {
          x: fZ.left + fZ.width / 2,
          y: fZ.top + fZ.height / 2
        }
      },
      gZ = (ZZ, fZ, QZ) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ZZ.x,
        clientY: ZZ.y,
        screenX: ZZ.x,
        screenY: ZZ.y,
        button: fZ,
        buttons: QZ,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      IZ = (ZZ, fZ) => {
        (0, sZ.f)(ZZ, fZ)
      },
      CZ = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const aZ = 0 === QZ ? 1 : 2;
        IZ(ZZ, new PointerEvent("pointerdown", gZ(fZ, QZ, aZ))), IZ(ZZ, new MouseEvent("mousedown", gZ(fZ, QZ, aZ)))
      },
      KZ = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        IZ(ZZ, new PointerEvent("pointerup", gZ(fZ, QZ, 0))), IZ(ZZ, new MouseEvent("mouseup", gZ(fZ, QZ, 0)))
      },
      vZ = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        CZ(ZZ, fZ, QZ), KZ(ZZ, fZ, QZ), IZ(ZZ, 0 === QZ ? new MouseEvent("click", gZ(fZ, 0, 0)) : new MouseEvent("contextmenu", gZ(fZ, 2, 0)))
      },
      uZ = function(ZZ, fZ, QZ) {
        let {
          leaveBelow: aZ = null,
          enterBelow: sZ = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ZZ !== fZ) {
          if (null !== ZZ && void 0 !== ZZ && ZZ.isConnected) {
            const sZ = {
              ...gZ(QZ, 0, 0),
              relatedTarget: fZ
            };
            IZ(ZZ, new PointerEvent("pointerout", sZ)), IZ(ZZ, new MouseEvent("mouseout", sZ));
            const GZ = ZZ => !!fZ && ZZ.contains(fZ) || !!aZ && ZZ.contains(aZ);
            for (let fZ = ZZ; fZ && !GZ(fZ); fZ = fZ.parentElement) IZ(fZ, new PointerEvent("pointerleave", {
              ...sZ,
              bubbles: !1
            })), IZ(fZ, new MouseEvent("mouseleave", {
              ...sZ,
              bubbles: !1
            }))
          }
          if (fZ) {
            const aZ = {
              ...gZ(QZ, 0, 0),
              relatedTarget: ZZ
            };
            IZ(fZ, new PointerEvent("pointerover", aZ)), IZ(fZ, new MouseEvent("mouseover", aZ));
            const GZ = [],
              pZ = fZ => !(null === ZZ || void 0 === ZZ || !ZZ.isConnected) && fZ.contains(ZZ) || !!sZ && fZ.contains(sZ);
            for (let ZZ = fZ; ZZ && !pZ(ZZ); ZZ = ZZ.parentElement) GZ.push(ZZ);
            for (const ZZ of GZ.reverse()) IZ(ZZ, new PointerEvent("pointerenter", {
              ...aZ,
              bubbles: !1
            })), IZ(ZZ, new MouseEvent("mouseenter", {
              ...aZ,
              bubbles: !1
            }));
            IZ(fZ, new PointerEvent("pointermove", gZ(QZ, 0, 0))), IZ(fZ, new MouseEvent("mousemove", gZ(QZ, 0, 0)))
          }
        } else fZ && (IZ(fZ, new PointerEvent("pointermove", gZ(QZ, 0, 0))), IZ(fZ, new MouseEvent("mousemove", gZ(QZ, 0, 0))))
      },
      qZ = ZZ => {
        aZ.l.jI(GZ.h, ZZ)
      },
      zZ = ZZ => {
        if (rZ(ZZ)) return void qZ(ZZ);
        const fZ = ZZ.hasAttribute("data-pad-focusable") ? ZZ.querySelector("a[href]") : null,
          QZ = null !== fZ && void 0 !== fZ ? fZ : ZZ;
        vZ(QZ, NZ(QZ))
      },
      hZ = ".Dropdown-root.is-open",
      oZ = ZZ => {
        const fZ = ZZ.querySelector(".Dropdown-control");
        return zZ(fZ), fZ
      },
      nZ = ZZ => {
        var fZ;
        const QZ = null !== (fZ = ZZ.closest(hZ)) && void 0 !== fZ ? fZ : ZZ.querySelector(hZ);
        return QZ ? oZ(QZ) : null
      },
      JZ = ZZ => {
        for (const fZ of document.querySelectorAll(hZ)) fZ.contains(ZZ) || oZ(fZ)
      },
      cZ = ZZ => null !== ZZ.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      bZ = ZZ => {
        const fZ = ZZ ? document.elementFromPoint(ZZ.x, ZZ.y) : null;
        return !(null === fZ || void 0 === fZ || !fZ.closest("[data-pad-repeat]"))
      },
      AZ = ZZ => {
        var fZ;
        return null !== (fZ = [...ZZ.querySelectorAll("[data-pad-back]")].find(yZ.q)) && void 0 !== fZ ? fZ : null
      },
      WZ = ZZ => {
        const fZ = AZ(ZZ);
        return !!fZ && (zZ(fZ), !0)
      },
      SZ = ZZ => {
        var fZ, QZ, aZ, sZ;
        return null !== (fZ = null !== (QZ = null !== (aZ = ZZ.getAttribute("data-pad-key")) && void 0 !== aZ ? aZ : ZZ.getAttribute("href")) && void 0 !== QZ ? QZ : null === (sZ = ZZ.querySelector("a[href]")) || void 0 === sZ ? void 0 : sZ.getAttribute("href")) && void 0 !== fZ ? fZ : null
      }
  },
  10918: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(74);
    const sZ = new WeakMap,
      GZ = ZZ => {
        var fZ;
        const QZ = ZZ.closest("[data-pad-slider]");
        return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
      },
      pZ = (ZZ, fZ) => {
        const QZ = (0, aZ.useRef)(fZ);
        QZ.current = fZ, (0, aZ.useEffect)((() => {
          if (ZZ.current) return ((ZZ, fZ) => (sZ.set(ZZ, fZ), () => {
            sZ.get(ZZ) === fZ && sZ.delete(ZZ)
          }))(ZZ.current, {
            adjust: ZZ => {
              QZ.current.adjust(ZZ)
            },
            setFraction: ZZ => {
              QZ.current.setFraction(ZZ)
            },
            endDrag: () => {
              QZ.current.endDrag()
            }
          })
        }), [ZZ])
      }
  },
  13466: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ
    });
    let aZ = null;

    function sZ() {
      aZ = performance.now()
    }

    function GZ() {
      return aZ
    }
  },
  13539: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => pZ,
      h: () => yZ,
      l: () => rZ
    });
    var aZ = QZ(23);
    const sZ = "touchSprintChanged";
    let GZ = !0;

    function pZ() {
      return GZ
    }

    function yZ(ZZ) {
      ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ, ZZ))
    }

    function rZ(ZZ, fZ) {
      return null !== ZZ && null !== fZ && ZZ > fZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
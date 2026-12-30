export const id = 331;
export const ids = [331];
export const modules = {
  44474: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      h: () => aK
    });
    const pK = "The world isn't loaded, so no blocks can be seen.",
      aK = "The world isn't loaded, so nothing in it can be seen."
  },
  43076: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => gK,
      d: () => qK
    });
    var pK = iK(4806),
      aK = iK(1966),
      AK = iK(59),
      XK = iK(43084),
      VK = iK(4745),
      rK = iK(1610),
      QK = iK(2742),
      WK = iK(2713),
      UK = iK(1974),
      vK = iK(1496),
      sK = iK(43087),
      jK = iK(1340),
      tK = iK.n(jK),
      RK = iK(1777),
      cK = iK(26),
      PK = iK(1884),
      uK = iK(1591),
      YK = iK(1368);
    const qK = "SleepingOverlay";

    function gK() {
      const {
        t: KK
      } = (0, vK.C)(), {
        hideAds: wK
      } = (0, cK.t)(["hideAds"]), [iK, jK] = (0, AK.useState)(!1), [gK, LK] = (0, AK.useState)(null), [HK, hK] = (0, AK.useState)(1), [NK, bK] = (0, AK.useState)(!1), [CK, DK] = (0, AK.useState)(!1), JK = CK || wK, MK = (0, AK.useRef)(0), OK = (0, AK.useRef)(!1), dK = (0, AK.useRef)(!1), fK = (0, AK.useRef)(), eK = (0, AK.useRef)(null);

      function oK() {
        const KK = CK ? "Rested Speed" : null;
        QK.gameBridge.send("wakeUp", JK ? null !== gK && void 0 !== gK ? gK : KK : null), eK.current = null, jK(!1), LK(null), hK(1), bK(!1), DK(!1)
      }

      function FK() {
        return !NK && (oK(), !0)
      }
      return (0, aK.f)("PlayerPhysicsTypeUpdate", (KK => {
        KK !== eK.current && (eK.current = KK, KK === XK.n.SLEEPING ? (dK.current || (MK.current = QK.gameBridge.lookup("cameraZoom", null), dK.current = !0), OK.current = !0, QK.gameBridge.send("setCameraZoom", 3), jK(!0), hK(function() {
          for (const KK of QK.gameBridge.lookup("blocksStandingOn", null)) {
            if (sK.d.leafBeds.includes(KK)) return console.log(`Found leaf bed: ${KK}`), 1;
            if (sK.d.woolBeds.includes(KK)) return console.log(`Found woold bed: ${KK}`), 2;
            if (sK.d.strongBeds.includes(KK)) return console.log(`Found strong bed ${KK}`), 3
          }
          return 1
        }())) : (dK.current = !1, jK(!1), LK(null), hK(1)))
      })), (0, AK.useEffect)((() => () => {
        (0, rK.s)(qK)
      }), []), (0, AK.useEffect)((() => {
        iK ? (0, rK.w)(qK) : ((0, rK.s)(qK), OK.current && (QK.gameBridge.send("setCameraZoom", MK.current), OK.current = !1))
      }), [iK]), (0, uK.m)("overlay", fK, FK, iK), (0, YK.jsx)(pK.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: iK,
        timeout: 300,
        nodeRef: fK,
        unmountOnExit: !0,
        children: (0, YK.jsx)("div", {
          ref: fK,
          "data-click-sound": "off",
          onClick: KK => {
            FK() && KK.stopPropagation()
          },
          children: (0, YK.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [wK && (0, YK.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: KK("classicGame:chooseARestedPerk")
            }), (0, YK.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: VK.i.map((iK => (0, YK.jsxs)(IK, {
                restedEffect: iK,
                bU: gK,
                setChosenRestedEffect: LK,
                canClear: wK,
                children: [(0, YK.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, YK.jsx)(WK.b, {
                    text: [{
                      icon: iK
                    }]
                  }), VK.f[iK].shortName]
                }), (0, YK.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: KK(VK.f[iK].description, {
                    time: VK.f[iK].effectLevelDurations[HK] / 6e4
                  })
                })]
              }, iK)))
            }), (0, YK.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, YK.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, YK.jsxs)(UK.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: KK => {
                  JK ? oK() : (bK(!0), (0, RK.hb)((() => {
                    bK(!1), DK(!0)
                  }), !0)), KK.stopPropagation()
                },
                loading: NK,
                children: [!JK && (0, YK.jsxs)(YK.Fragment, {
                  children: [(0, YK.jsx)(PK.b, {
                    name: "film"
                  }), " ", KK("classicGame:watchAdToGetRestedPerk")]
                }), JK && KK("classicGame:wakeUp")]
              }), (0, YK.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const IK = (0, AK.memo)((function(KK) {
      let {
        children: wK,
        restedEffect: iK,
        bU: pK,
        setChosenRestedEffect: aK,
        canClear: AK
      } = KK;
      return iK === pK ? (0, YK.jsx)(UK.k, {
        onClick: KK => {
          AK && aK(null), KK.stopPropagation()
        },
        children: wK
      }) : (0, YK.jsx)(UK.h, {
        onClick: KK => {
          aK(iK), KK.stopPropagation()
        },
        children: wK
      })
    }))
  },
  44397: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startWasmPadGameplay: () => Gw
    });
    var pK = iK(13892);
    var aK = iK(29),
      AK = iK(13799),
      XK = iK(13810),
      VK = iK(13205),
      rK = iK(13235),
      QK = iK(13217),
      WK = iK(13175);
    class UK {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(KK, wK, iK) {
        const pK = (0, WK.m)(KK, wK.lookDeadzone);
        if (Math.hypot(pK.x, pK.y) < .9 || Math.abs(pK.x) < Math.abs(pK.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = iK);
        const aK = (AK = wK.lookSensitivityX, Math.min(1, 100 / AK));
        var AK;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (iK - this.fullTiltSinceMs - 250 * aK) / (200 * aK)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const vK = (KK, wK, iK, pK, aK) => {
        let AK = 1;
        return "boost" === iK.lookCurve ? AK = KK.update(wK, iK, aK) : KK.reset(),
          function(KK, wK) {
            let {
              yawBoost: iK = 1,
              aiming: pK = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const aK = (0, WK.i)((0, WK.m)(KK, wK.lookDeadzone), wK.lookCurve),
              AK = 220 * Math.PI / 180,
              XK = pK ? wK.aimLookSensitivity / 100 : 1,
              VK = wK.lookSensitivityX / 100 * XK,
              rK = wK.lookSensitivityY / 100 * XK;
            return {
              yawRadPerSec: aK.x * AK * VK * iK * (wK.invertLookX ? -1 : 1),
              pitchRadPerSec: aK.y * AK * .7 * rK * (wK.invertLookY ? -1 : 1)
            }
          }(wK, iK, {
            yawBoost: AK,
            aiming: pK
          })
      },
      sK = (KK, wK) => wK ? {
        move: KK.rightStick,
        look: KK.leftStick
      } : {
        move: KK.leftStick,
        look: KK.rightStick
      };
    var jK = iK(1610),
      tK = iK(7251),
      RK = iK(43076),
      cK = iK(2440),
      PK = iK(1488),
      uK = iK(13243),
      YK = iK(13707),
      qK = iK(13822);
    const gK = {
        emoteWheel: AK.g,
        quickChatWheel: YK.d,
        actionWheel: qK.r
      },
      IK = Object.keys(gK),
      LK = "dead",
      HK = KK => (0, jK.q)().includes(KK),
      hK = [{
        isOpen: AK.j,
        openButton: () => (0, VK.e)("emoteWheel"),
        aim: KK => {
          aK.m.OU("emoteWheelPadAim", KK)
        },
        commit: KK => {
          aK.m.OU("requestEmoteWheelPadCommit", KK)
        },
        close: () => {
          aK.m.OU("requestEmoteWheelClose")
        }
      }, {
        isOpen: YK.d,
        openButton: () => (0, VK.e)("chat"),
        aim: KK => {
          aK.m.OU(YK.f, KK)
        },
        commit: KK => {
          aK.m.OU(YK.l, KK)
        },
        close: () => {
          aK.m.OU(YK.h)
        },
        keptOpenBy: [LK]
      }, {
        isOpen: qK.r,
        openButton: () => (0, VK.e)("actionButton"),
        aim: KK => {
          aK.m.OU(qK.d, KK)
        },
        commit: KK => {
          aK.m.OU(qK.i, KK)
        },
        close: () => {
          aK.m.OU(qK.e)
        }
      }],
      NK = () => {
        var KK;
        return null !== (KK = hK.find((KK => KK.isOpen()))) && void 0 !== KK ? KK : null
      },
      bK = KK => (0, VK.G)(KK.openButton()),
      CK = (KK, wK) => !(0, WK.M)(KK.frame.values, wK);
    var DK = iK(26),
      JK = iK(2190),
      MK = iK(7330),
      OK = iK(13697),
      dK = iK(13241),
      fK = iK(1904),
      eK = iK(2344),
      oK = iK(13661),
      FK = iK(13819),
      ZK = iK(2742),
      xK = iK(13743),
      yK = iK(13739),
      zK = iK(13704);
    class SK {
      constructor() {
        this.lostAtMs = null
      }
      update(KK, wK) {
        return KK ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= wK, wK - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class mK {
      constructor(KK, wK) {
        this.press = KK, this.release = wK, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(KK, wK, iK, pK) {
        if (KK && null === this.downAtMs) return this.downAtMs = iK, this.latched = pK, void(this.token = this.press(pK));
        null !== this.downAtMs && (this.latched ? KK && this.end() : !wK && iK - this.downAtMs >= 40 && this.end())
      }
      isLatched() {
        return null !== this.downAtMs && this.latched
      }
      unlatch() {
        this.latched = !1
      }
      cancel() {
        null !== this.downAtMs && this.end()
      }
      end() {
        const KK = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(KK)
      }
    }
    const TK = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      GK = KK => {
        let wK = null;
        const iK = new zK.d,
          pK = () => {
            wK && (((KK, wK, iK) => {
              switch (iK.kind) {
                case "reload":
                  return void wK.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void wK.specialActionUp(iK.action);
                case "customButton":
                  return void ZK.gameBridge.send("pressCustomButton", {
                    id: iK.id,
                    down: !1
                  });
                case "touchButton":
                  KK.pressTouchButton(!1)
              }
            })(KK, wK.bodies, wK.action), wK = null)
          },
          AK = (iK, aK, AK, XK) => {
            pK(), wK = {
              action: aK,
              bodies: iK,
              heldBy: AK,
              atMs: XK
            }, ((KK, wK, iK) => {
              switch (iK.kind) {
                case "reload":
                  return wK.reloadGun(), void wK.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void wK.specialActionDown(iK.action);
                case "customButton":
                  return void ZK.gameBridge.send("pressCustomButton", {
                    id: iK.id,
                    down: !0
                  });
                case "touchButton":
                  KK.pressTouchButton(!0)
              }
            })(KK, iK, aK)
          };
        return {
          update: (XK, QK, UK, vK) => {
            var sK;
            const jK = (0, xK.n)(KK.contextActionInputs()),
              tK = null !== (sK = jK[0]) && void 0 !== sK ? sK : TK;
            (0, yK.e)((0, xK.f)(tK) ? tK : null);
            const RK = (0, xK.b)(jK);
            (0, yK.f)(RK);
            const cK = (0, VK.e)("actionButton");
            if (RK) {
              const KK = iK.update(QK.wasPressed(cK), QK.isHeld(cK), UK, vK);
              "tap" === KK ? AK(XK, tK, [cK], UK) : "hold" === KK && (rK.b.consumeButton(cK), aK.m.OU(qK.m, jK))
            } else iK.release(), QK.wasPressed(cK) && AK(XK, tK, [cK], UK);
            wK && UK - wK.atMs >= 40 && !wK.heldBy.some((KK => (0, WK.M)(QK.frame.values, KK))) && pK()
          },
          pressPicked: (KK, wK) => {
            AK(KK, wK, [(0, VK.e)("menuConfirm"), (0, VK.e)("actionButton")], performance.now())
          },
          release: () => {
            iK.release(), pK(), (0, yK.e)(null), (0, yK.f)(!1)
          }
        }
      };
    var EK = iK(13168);
    var kK = iK(13753),
      lK = iK(438),
      nK = iK(5036),
      BK = iK(13232),
      Kw = iK(13890);
    class ww {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(KK, wK) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = wK, this.graceEndsMs = wK + 500);
        const iK = wK < this.graceEndsMs;
        return iK && (KK.sneakPressed || KK.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, wK + 300))), KK.sneakHeld ? iK && KK.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: KK.sneakHeld && !this.ignoringHeld,
          sneakPressed: KK.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: KK.sneakTogglePressed && !iK
        }
      }
    }
    var iw = iK(13870),
      pw = iK(13757),
      aw = iK(13759),
      Aw = iK(13768);
    class Xw {
      constructor(KK) {
        this.bodies = KK, this.gesture = new zK.d, this.zoomBodies = null
      }
      update(KK, wK, iK, pK, aK) {
        if (!aK) return this.release(), KK.wasPressed(wK);
        if (null !== this.zoomBodies) return KK.isHeld(wK) || this.endZoom(), !1;
        const AK = this.gesture.update(KK.wasPressed(wK), KK.isHeld(wK), iK, pK);
        return "hold" === AK && KK.isHeld(wK) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === AK
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var KK;
        null === (KK = this.zoomBodies) || void 0 === KK || KK.zoom(!1), this.zoomBodies = null
      }
    }
    var Vw = iK(13668),
      rw = iK(13721);
    const Qw = () => Vw.b[(0, QK.g)().tapHoldTime].wheelMs,
      Ww = () => ((0, OK.d)(), (0, rw.c)("controllerMenuKey")),
      Uw = (KK, wK, iK) => new mK((iK => {
        const pK = KK.bodies();
        return {
          bodies: pK,
          press: wK(pK, iK)
        }
      }), (KK => {
        let {
          bodies: wK,
          press: pK
        } = KK;
        iK(wK, pK)
      })),
      vw = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sw = KK => {
        const wK = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let iK = vw;
        const AK = new ww,
          XK = aK.m.subscribe("appManagerUpdated|activeInputDevice", (wK => {
            KK.deviceChanged(wK)
          }));
        let UK = null,
          vK = 0;
        const jK = () => {
          UK = null, (0, pw.e)(null)
        };
        let hK = !1;
        const NK = new SK,
          bK = KK.look,
          CK = new zK.d,
          OK = new zK.d,
          ZK = GK(KK),
          xK = aK.m.subscribe(qK.o, (wK => {
            ZK.pressPicked(KK.bodies(), wK)
          })),
          yK = Uw(KK, ((KK, wK) => KK.primaryFireDown(!wK)), ((KK, wK) => {
            KK.primaryFireUp(wK)
          })),
          mK = Uw(KK, (KK => KK.altFireDown()), ((KK, wK) => {
            KK.altFireUp(wK)
          }));
        let TK = !1,
          rw = -1 / 0,
          sw = !1,
          jw = !1;
        const tw = (0, oK.b)(WK.db),
          Rw = (0, oK.b)(WK.db),
          Pw = new zK.d;
        let uw = !1;
        const Yw = new Xw((() => KK.bodies())),
          qw = () => {
            tw.reset(), Rw.reset(), Pw.release(), Yw.release(), (0, Aw.f)(!1), bK.release(), yK.cancel(), (0, aw.c)(!1), mK.cancel(), ZK.release(), CK.release(), OK.release(), jK()
          },
          gw = function() {
            let pK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            qw(), sw = !1, pK || (TK = !1, iK = vw, Object.assign(wK, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), KK.stopMoving())
          };
        let Iw = !1;
        const Lw = function(pK, XK, rK) {
            let UK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, fK.l)()) return void(Iw || (Iw = !0, TK = !1, KK.stopMoving()));
            Iw = !1;
            const vK = (0, QK.g)(),
              sK = ((KK, wK) => {
                const iK = (0, WK.m)(KK, wK),
                  pK = Math.min(1, Math.hypot(iK.x, iK.y));
                return {
                  magnitude: pK,
                  speed: Math.min(1, pK / .8),
                  headingOffset: 0 === pK ? 0 : Math.atan2(iK.x, -iK.y),
                  x: iK.x,
                  y: iK.y
                }
              })(XK, vK.moveDeadzone),
              jK = (0, VK.e)("sprint");
            iK = ((KK, wK) => {
              let {
                sprintPressed: iK,
                magnitude: pK,
                autoSprint: aK,
                nowMs: AK
              } = wK;
              const XK = iK ? AK : KK.latchedAtMs,
                VK = (KK => {
                  let {
                    running: wK,
                    magnitude: iK,
                    sprintPressed: pK,
                    autoSprint: aK
                  } = KK;
                  return !(iK < .5) && (!!pK || !!(aK && iK >= .9) || wK)
                })({
                  running: KK.running,
                  magnitude: pK,
                  sprintPressed: AK - XK <= 1e3,
                  autoSprint: aK
                });
              return {
                running: VK,
                latchedAtMs: VK ? -1 / 0 : XK
              }
            })(iK, {
              sprintPressed: pK.wasPressed(jK),
              magnitude: sK.magnitude,
              autoSprint: vK.autoSprint,
              nowMs: rK
            }), wK.running = iK.running, wK.sprintHeld = pK.isHeld(jK), wK.x = sK.x, wK.y = sK.y, wK.magnitude = sK.speed, wK.headingOffset = sK.headingOffset, sK.magnitude > 0 && (!TK || rK - rw >= 1e3) && (rw = rK, aK.m.OU("stickMoved")), TK = sK.magnitude > 0;
            const tK = (0, VK.e)("jump");
            if (wK.jumpHeld = pK.isHeld(tK), wK.jumpPressed = pK.wasPressed(tK), wK.jumpPressed && KK.bodies().jumpDown(), UK) return void KK.move(wK, null);
            const RK = (0, VK.e)("sneak"),
              cK = AK.filter({
                sneakHeld: pK.isHeld(RK),
                sneakPressed: pK.wasPressed(RK),
                sneakTogglePressed: Yw.update(pK, (0, VK.e)("sneakToggle"), rK, Qw(), KK.zoomAllowed())
              }, rK);
            KK.move(wK, {
              ...cK,
              mode: vK.sneakMode
            })
          },
          Hw = (KK, wK) => {
            const iK = (0, VK.e)("chat");
            if ("off" === (0, QK.g)().quickChat) return void(KK.wasPressed(iK) && (rK.b.consumeButton(iK), aK.m.OU(kK.c)));
            const pK = CK.update(KK.wasPressed(iK), KK.isHeld(iK), wK, Qw());
            "tap" === pK || "hold" === pK && null === (0, eK.d)() ? aK.m.OU(kK.c) : "hold" === pK && (rK.b.consumeButton(iK), aK.m.OU(YK.m))
          },
          hw = (wK, iK) => {
            ((KK, wK) => {
              const iK = (0, FK.e)(),
                pK = (0, VK.e)("emoteWheel");
              if ("wheel" === (0, QK.g)().emoteButton) return KK.wasPressed(pK) && (rK.b.consumeButton(pK), aK.m.OU("requestEmoteWheelPadOpen", !0)), (0, FK.e)() !== iK;
              const AK = OK.update(KK.wasPressed(pK), KK.isHeld(pK), wK, Qw());
              return "tap" === AK ? aK.m.OU("requestEmoteRepeatLast") : "hold" === AK && (rK.b.consumeButton(pK), aK.m.OU("requestEmoteWheelPadOpen", !1)), (0, FK.e)() !== iK
            })(wK, iK) || Hw(wK, iK), wK.wasPressed((0, VK.e)("inventory")) && (rK.b.consumeButton((0, VK.e)("inventory")), (0, JK.O)(Ww(), "inventory", KK.hasFullInventory())), wK.wasPressed((0, VK.e)("pause")) && (rK.b.consumeButton((0, VK.e)("pause")), (0, MK.i)(Ww())), wK.wasPressed((0, VK.e)("leaderboard")) && !(0, tK.e)() && (rK.b.consumeButton((0, VK.e)("leaderboard")), ((KK, wK) => {
              if ("shop" === (0, BK.e)()) return aK.m.OU(Kw.n), void(0, JK.T)(KK, lK.q.SHOP, !0);
              (0, JK.U)(KK, wK, (0, nK.q)())
            })(Ww(), KK.hasLobbyTab()))
          },
          Nw = (wK, iK) => {
            const pK = KK.bodies();
            ((wK, iK) => {
              const pK = (0, VK.e)("attack"),
                aK = wK.wasPressed(pK);
              aK && !yK.isLatched() && (hK = KK.targetsBlock()), yK.update(aK, wK.isHeld(pK), iK, "toggle" === (0, QK.g)().attackMode), yK.isLatched() && hK ? NK.update(KK.targetsBlock(), iK) && yK.unlatch() : NK.reset(), (0, aw.c)(yK.isLatched())
            })(wK, iK), mK.update(wK.wasPressed((0, VK.e)("use")), wK.isHeld((0, VK.e)("use")), iK, !1), tw.update(wK.isHeld((0, VK.e)("hotbarPrevious")), iK) && KK.scrollHotbar(-1), Rw.update(wK.isHeld((0, VK.e)("hotbarNext")), iK) && KK.scrollHotbar(1), ((wK, iK, pK) => {
              const aK = (0, VK.e)("perspective"),
                AK = (0, VK.e)("pickBlock"),
                XK = KK.pickBlockAllowed();
              (0, Aw.f)(XK && !uw && KK.targetsBlock());
              const rK = () => {
                iK.pickBlock() && (uw = !0, (0, Aw.f)(!1))
              };
              if (!XK || AK !== aK) return Pw.release(), wK.wasPressed(aK) && iK.swapCameraZoom(), void(XK && wK.wasPressed(AK) && rK());
              const QK = Pw.update(wK.wasPressed(AK), wK.isHeld(AK), pK, Qw());
              "tap" === QK ? rK() : "hold" === QK && iK.swapCameraZoom()
            })(wK, pK, iK), ((wK, iK, pK) => {
              const aK = (0, VK.e)("drop");
              if (wK.wasPressed(aK)) {
                iK.dropItem(!1);
                const KK = (0, QK.g)();
                "off" !== KK.buttonRepeat && (UK = pK, vK = Vw.b[KK.tapHoldTime].dropStackMs, (0, pw.e)(vK))
              }
              null !== UK && (!wK.isHeld(aK) || KK.selectedSlotEmpty() ? jK() : pK - UK >= vK && (jK(), iK.dropItem(!0)))
            })(wK, pK, iK), ZK.update(pK, wK, iK, Qw()), hw(wK, iK)
          },
          bw = rK.b.register({
            name: "gameplay",
            isActive: () => {
              const wK = TK && "keyboardMouse" === DK.e.get("activeInputDevice") && !(0, dK.D)(),
                iK = (0, dK.l)() ? [LK] : [];
              return ((0, dK.l)() || wK) && (0, uK.f)(iK) && KK.hasPlayer()
            },
            onFrame: KK => {
              const wK = performance.now(),
                iK = (0, QK.g)(),
                aK = ((KK, wK) => wK ? {
                  ...KK,
                  isHeld: iK => iK !== wK && KK.isHeld(iK),
                  wasPressed: iK => iK !== wK && KK.wasPressed(iK),
                  wasReleased: iK => iK !== wK && KK.wasReleased(iK),
                  value: iK => iK === wK ? 0 : KK.value(iK)
                } : KK)(KK, ((KK, wK, iK) => iK && KK.gyroAiming && "button" === KK.gyroActivation && KK.gyroButton !== wK ? KK.gyroButton : null)(iK, (0, VK.e)("pause"), (0, pK.c)().isSupported())),
                XK = sK(aK, iK.swapSticks);
              return (0, dK.l)() ? (sw = !1, (0, uK.f)() ? (jw = !1, bK.update(XK.look, iK, aK.isHeld((0, VK.e)("use"))), Lw(aK, XK.move, wK), void Nw(aK, wK)) : (jw || (jw = !0, AK.lostToPadScreen(), gw()), void Hw(aK, wK))) : (sw || (qw(), sw = !0), void Lw(aK, XK.move, wK))
            },
            onDeactivate: KK => {
              (0, dK.l)() && AK.lostToPadScreen(), gw(KK)
            },
            onPeekFrame: wK => {
              (0, dK.l)() && (0, uK.f)(IK) && KK.hasPlayer() ? Lw(wK, sK(wK, (0, QK.g)().swapSticks).move, performance.now(), !0) : gw()
            }
          }),
          Cw = (KK => {
            const wK = [(0, uK.k)(LK, (() => KK.hasPlayer() && KK.isPlayerDead())), (0, uK.k)("sleeping", (() => HK(RK.d))), (0, uK.k)("turnstile", (() => HK(PK.i))), (0, uK.k)("videoAd", cK.f), (0, uK.k)("replay", (() => (0, tK.e)() || KK.isReplayMode())), (0, uK.k)("freeCamera", (() => KK.isFreeCameraOn())), ...Object.entries(gK).map((KK => {
              let [wK, iK] = KK;
              return (0, uK.k)(wK, iK)
            }))];
            return () => {
              for (const KK of wK) KK()
            }
          })(KK),
          Dw = (() => {
            const KK = aK.m.subscribe(EK.c, (KK => {
              !KK && (0, dK.l)() && "inGame" === DK.e.get("gameState") && aK.m.OU("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              aK.m.unsubscribe(KK)
            }
          })();
        return () => {
          gw(), KK.uninstall(), (0, iw.h)(!1), (0, Aw.f)(!1), aK.m.unsubscribe(XK), aK.m.unsubscribe(xK), bw(), Cw(), Dw(), bK.uninstall()
        }
      };
    var jw = iK(44490),
      tw = iK(2765),
      Rw = iK(44404),
      Pw = iK(8645),
      uw = iK(8627),
      Yw = iK(44410),
      qw = iK(42387),
      gw = iK(8660),
      Iw = iK(44488),
      Lw = iK(4969),
      Hw = iK(5063);
    const hw = KK => {
        const wK = gw.e.indexOf(KK);
        if (wK < 0) throw new Error(`No core action "${KK}"`);
        return wK
      },
      Nw = hw("primary-fire"),
      bw = hw("alt-fire"),
      Cw = hw("mid-fire"),
      Dw = hw("jump"),
      Jw = hw("ReloadGun"),
      Mw = hw("SwapCameraZoom"),
      Ow = hw("Zoom"),
      dw = hw("TouchAction1"),
      fw = {
        SpecialAction1: hw("SpecialAction1"),
        SpecialAction2: hw("SpecialAction2")
      },
      ew = (KK, wK) => {
        (0, Lw.r)(Pw.nb.PadAction, KK, 0, 0, (0, Lw.p)(wK, performance.now()))
      },
      ow = KK => {
        ew(KK, Rw.hd.Down)
      },
      Fw = KK => {
        ew(KK, 0)
      },
      Zw = KK => {
        ow(KK), Fw(KK)
      },
      xw = () => {
        const KK = (0, qw.j)();
        return null !== KK && void 0 !== KK && KK.isCoreRunning ? KK : null
      },
      yw = KK => Rw.r.playerFlags(KK.api.apiView, 0),
      zw = KK => null !== KK && Rw.r.targetBlockId(KK.api.apiView, 0) !== Rw.Qc,
      Sw = () => {
        const KK = (0, pK.c)(),
          wK = new UK;
        let iK = !1;
        const aK = (KK, wK) => {
            (0, Lw.r)(Pw.nb.PadLook, Rw.md.Rate, KK, wK, 0)
          },
          AK = () => {
            iK = !1, wK.reset(), aK(0, 0)
          };
        return {
          update: (pK, AK, XK) => {
            iK || (KK.discardPending(), iK = !0);
            const VK = vK(wK, pK, AK, XK, performance.now());
            aK(VK.yawRadPerSec, VK.pitchRadPerSec);
            const rK = KK.drainLookDelta();
            0 === rK.HJ && 0 === rK.bJ || (0, Lw.r)(Pw.nb.PadLook, Rw.md.Gyro, rK.HJ, rK.bJ, 0)
          },
          release: AK,
          uninstall: AK
        }
      },
      mw = () => {
        const KK = xw();
        return null !== KK && 0 !== (yw(KK) & Rw.rd.PadSneakToggled)
      },
      Tw = () => {
        const KK = (KK => {
          const wK = KK => function() {
            return (0, Iw.d)(), KK(...arguments)
          };
          return {
            primaryFireDown: wK((KK => (ew(Nw, Rw.hd.Down | (KK ? Rw.hd.Repeat : 0)), 0))),
            primaryFireUp: wK((() => {
              Fw(Nw)
            })),
            altFireDown: wK((() => (ow(bw), 0))),
            altFireUp: wK((() => {
              Fw(bw)
            })),
            jumpDown: wK((() => {
              Zw(Dw)
            })),
            specialActionDown: wK((KK => {
              ow(fw[KK])
            })),
            specialActionUp: wK((KK => {
              Fw(fw[KK])
            })),
            reloadGun: wK((() => {
              Zw(Jw)
            })),
            dropItem: wK((KK => {
              ew(Rw.id.Drop, Rw.hd.Down | (KK ? Rw.hd.Stack : 0))
            })),
            swapCameraZoom: wK((() => {
              Zw(Mw)
            })),
            zoom: wK((KK => {
              KK ? ow(Ow) : Fw(Ow)
            })),
            pickBlock: wK((() => (Zw(Cw), zw(KK()))))
          }
        })(xw);
        let wK = !1,
          iK = null;
        const pK = () => {
          var KK;
          null === (KK = iK) || void 0 === KK || KK(), iK = null
        };
        return {
          bodies: () => KK,
          look: Sw(),
          move: (KK, iK) => {
            var aK;
            pK();
            const {
              bits: AK,
              flips: XK
            } = (KK => {
              if (null === KK) return {
                bits: Rw.ld.Peek,
                flips: 0
              };
              const wK = KK.sneakHeld ? Rw.ld.SneakHeld : 0;
              return "hold" === KK.mode ? {
                bits: wK | Rw.ld.SneakHoldMode,
                flips: KK.sneakTogglePressed ? 1 : 0
              } : {
                bits: wK,
                flips: KK.sneakPressed || KK.sneakTogglePressed ? 1 : 0
              }
            })(iK);
            null !== (aK = xw()) && void 0 !== aK && aK.padMove(KK.x, KK.y, KK.magnitude, KK.headingOffset, (KK => Rw.ld.Active | (KK.jumpHeld ? Rw.ld.JumpHeld : 0) | (KK.jumpPressed ? Rw.ld.JumpPressed : 0) | (KK.running ? Rw.ld.Running : 0) | (KK.sprintHeld ? Rw.ld.SprintHeld : 0))(KK) | AK, XK) && (wK = !0), (0, iw.h)(mw())
          },
          stopMoving: () => {
            var KK;
            wK && (wK = !(null !== (KK = xw()) && void 0 !== KK && KK.padMove(0, 0, 0, 0, 0, 0)), pK(), iK = (0, uw.r)((() => {
              pK(), (0, iw.h)(mw())
            })))
          },
          uninstall: pK,
          deviceChanged: KK => {
            var iK;
            "touch" === KK ? ((0, iw.h)(!1), null !== (iK = xw()) && void 0 !== iK && iK.padMove(0, 0, 0, 0, Rw.ld.EndToggle, 0) && (wK = !1)) : "gamepad" === KK && (0, iw.h)(mw())
          },
          hasPlayer: () => null !== xw(),
          isPlayerDead: () => {
            var KK;
            return !1 === (null === (KK = xw()) || void 0 === KK ? void 0 : KK.localPlayerAlive())
          },
          isReplayMode: () => {
            const KK = xw();
            return null !== KK && 0 !== (yw(KK) & Rw.rd.Replay)
          },
          isFreeCameraOn: () => {
            const KK = xw();
            return null !== KK && 0 !== (yw(KK) & Rw.rd.FreeCam)
          },
          targetsBlock: () => zw(xw()),
          selectedSlotEmpty: () => {
            var KK;
            return !(null !== (KK = xw()) && void 0 !== KK && KK.items.held())
          },
          pickBlockAllowed: () => (0, jw.h)((KK => tw.e.get(KK))) && !!tw.e.get("canPickBlocks"),
          zoomAllowed: () => !!tw.e.get("canUseZoomKey"),
          scrollHotbar: KK => {
            ew(Rw.id.Hotbar, Rw.hd.Down | (KK > 0 ? Rw.hd.Next : 0))
          },
          hasFullInventory: Yw.l,
          hasLobbyTab: () => (0, Hw.d)({
            lobbyLeaderboardInfo: tw.e.get("lobbyLeaderboardInfo"),
            lobbyManage: tw.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var KK, wK, iK, pK;
            const aK = xw();
            return {
              holdingGun: !1 !== (null === aK || void 0 === aK ? void 0 : aK.localPlayerAlive()) && "Gun" === (null === aK || void 0 === aK || null === (KK = aK.items.held()) || void 0 === KK || null === (wK = KK.typeObj) || void 0 === wK ? void 0 : wK.type),
              customButtons: null !== (iK = tw.e.get("customButtons")) && void 0 !== iK ? iK : null,
              touchscreenActionButton: null !== (pK = tw.e.get("touchscreenActionButton")) && void 0 !== pK ? pK : null
            }
          },
          pressTouchButton: KK => {
            KK ? ow(dw) : Fw(dw)
          }
        }
      },
      Gw = () => {
        const KK = sw(Tw()),
          wK = (() => {
            let KK = null,
              wK = !1,
              iK = !1;
            return rK.b.register({
              name: "wheel",
              isActive: () => null !== NK(),
              peek: () => {
                const KK = NK();
                return KK && bK(KK) ? null : {
                  over: "gameplay",
                  stick: (0, QK.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: pK => {
                var aK;
                const AK = NK();
                if (!AK) return;
                if (null !== (0, uK.e)([...IK, ...null !== (aK = AK.keptOpenBy) && void 0 !== aK ? aK : []])) return void AK.close();
                const WK = AK.openButton(),
                  UK = sK(pK.frame, (0, QK.g)().swapSticks),
                  vK = bK(AK) ? UK.move : UK.look;
                KK !== AK ? (KK = AK, wK = !CK(pK, WK) || Math.hypot(vK.x, vK.y) >= XK.G, iK = !1) : iK && (iK = !1, CK(pK, WK) && (wK = !1)), AK.aim(vK);
                const jK = (0, VK.e)("menuConfirm"),
                  tK = (0, VK.e)("menuBack");
                return pK.wasPressed(tK) ? (rK.b.consumeButton(tK), void AK.close()) : pK.wasPressed(jK) || pK.wasPressed(WK) ? (rK.b.consumeButton(jK), rK.b.consumeButton(WK), void AK.commit(!1)) : void(wK && CK(pK, WK) && (wK = !1, AK.commit(!0)))
              },
              onDeactivate: () => {
                iK = null !== KK && NK() === KK, iK || (KK = null, wK = !1)
              }
            })
          })(),
          iK = null;
        return () => {
          KK(), wK(), null === iK || void 0 === iK || iK()
        }
      }
  },
  44467: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK
    });
    var pK = iK(44474),
      aK = iK(42909);

    function AK(KK) {
      return {
        current: () => KK,
        watch: () => () => {}
      }
    }

    function XK() {}
    const VK = Object.freeze([0, 0, 0]),
      rK = {
        states: {
          health: AK({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: AK({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: AK({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: AK({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: AK({}),
          creativeVisibility: AK({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: AK(null),
          heldItemAim: AK({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: AK(!1),
          gliderBoostFuel: AK(0),
          flight: AK({
            canFly: !1,
            flying: !1
          }),
          crafting: AK({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: AK({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: AK({}),
          fullInventory: AK(!1),
          crosshairTarget: AK({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: AK(!0),
          freeCamera: AK({
            allowed: !1,
            movesFly: !1
          }),
          replay: AK(null),
          replayEdits: AK(null),
          replayRecorder: AK(aK.b),
          replayVideoExporting: AK(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: XK,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: XK,
          setInventoryOpen: XK,
          changeIronChestPasskey: XK,
          dragReplayCamera: XK,
          applyTemporaryThirdPerson: XK,
          holdEmoteWheel: XK,
          recordFlyingMiddleText: XK,
          focusCrafting: XK,
          craftRecipe: () => ({
            br: 0,
            cr: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: XK,
          setShopOpen: XK,
          buyShopItem: XK,
          saveBedwarsQuickBuy: XK,
          setLobbyPromoShown: XK,
          lobbyManage: XK,
          sendChatMessage: () => !1,
          ignorePlayer: XK,
          reportPlayer: XK,
          reportWorldCodeChat: XK,
          requestDiscordReportKey: XK,
          reportLobbyOrGame: XK,
          playEmote: XK,
          updateMyCosmetic: XK,
          writeOnBoard: XK,
          writeBook: XK,
          writeNameTag: XK,
          setCustomLobbyBlock: XK,
          openIronChest: XK,
          sendCodeCollab: XK,
          clickCodeBlock: XK,
          bindCustomButtonKeys: XK,
          pressCustomButton: XK,
          moveReplayFreecam: XK,
          holdReplayFreecamVertical: XK,
          respawn: XK,
          wakeUp: XK,
          requestLeaderboard: XK,
          completeTask: XK,
          setServerCookie: XK,
          achievementRequest: XK,
          answerUiRequest: XK,
          chooseRewardedAd: XK,
          answerCreatorPurchase: XK,
          setCameraZoom: XK,
          setFreeCameraMovesFly: XK,
          setBlockHighlight: XK,
          setCrosshairInteractPrompt: XK,
          setLookSensitivity: XK,
          replayAction: XK,
          setReplayPlaying: XK,
          seekReplay: XK,
          setReplayCameraMode: XK,
          syncReplayCameraMode: XK,
          setReplayCameraKeyframe: XK,
          moveReplayCameraKeyframe: XK,
          deleteReplayCameraKeyframes: XK,
          setReplayPlaybackMark: XK,
          playReplayFromStart: XK,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: XK,
          exportReplayVideo: XK,
          toggleRecording: XK,
          saveClip: XK,
          setRecorderPrefs: XK,
          setReplayViewerOpen: XK
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pK.d,
          worldCodeAiGameState: () => pK.h
        },
        lookups: {
          localPos: () => VK,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  44488: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => AK,
      g: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK) {
      pK === KK && (pK = null)
    }

    function XK() {
      var KK;
      null === (KK = pK) || void 0 === KK || KK()
    }
  },
  44417: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => LK,
      D: () => dK,
      E: () => NK,
      F: () => HK,
      G: () => IK,
      J: () => CK,
      L: () => YK,
      N: () => qK,
      O: () => RK,
      Q: () => hK,
      R: () => JK,
      T: () => jK,
      X: () => eK,
      _: () => PK,
      c: () => aK,
      cb: () => cK,
      fb: () => uK,
      g: () => OK,
      gb: () => gK,
      j: () => MK,
      m: () => DK,
      o: () => sK,
      q: () => tK,
      u: () => bK,
      y: () => fK
    });
    var pK = iK(4701);
    const aK = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function AK(KK, wK) {
      return !ArrayBuffer.isView(KK) || KK instanceof DataView ? Array.isArray(KK) ? KK.map((KK => wK(KK))) : KK : Array.from(KK, (KK => wK(KK)))
    }

    function XK(KK) {
      if ("string" !== typeof KK) return KK;
      for (let wK = 0; wK < KK.length; wK++) {
        const iK = KK.charCodeAt(wK);
        if (iK >= 55296 && iK <= 57343) return rK.decode(VK.encode(KK))
      }
      return KK
    }
    const VK = new TextEncoder,
      rK = new TextDecoder;

    function QK(KK) {
      return KK
    }
    let WK;

    function UK(KK) {
      return null === KK || "object" !== typeof KK ? KK : [XK(KK.policy), XK(KK.vr)]
    }

    function vK(KK) {
      return null === KK || "object" !== typeof KK ? KK : [AK(KK.eA, QK), AK(KK.Vr, QK)]
    }

    function sK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.EX), XK(wK.kX)];
      var wK
    }

    function jK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.id, wK.accepted];
      var wK
    }

    function tK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.Vp, XK(wK.rp), wK.Qp, XK(wK.vp), wK.Rp, wK.cp, wK.cQ, XK(wK.uQ), XK(wK.YQ)];
      var wK
    }

    function RK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.sr, QK), wK.jr];
      var wK
    }

    function cK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.nX, (KK => XK(KK))), XK(wK.BX), wK.KV];
      var wK
    }

    function PK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.Mr, QK), XK(wK.dr), XK(wK.er), wK.Fr];
      var wK
    }

    function uK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.wa), XK(wK.ia)];
      var wK
    }

    function YK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.Tr)];
      var wK
    }

    function qK(KK) {
      return XK(KK)
    }

    function gK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.Pr), XK(wK.ur), XK(wK.policy), XK(wK.vr), AK(wK.Yr, (KK => XK(KK)))];
      var wK
    }

    function IK(KK) {
      return UK(KK)
    }

    function LK(KK) {
      return UK(KK)
    }

    function HK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.lX)];
      var wK
    }

    function hK(KK) {
      return KK
    }

    function NK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.qr), XK(wK.gr)];
      var wK
    }

    function bK(KK) {
      return XK(KK)
    }

    function CK(KK) {
      return vK(KK)
    }

    function DK(KK) {
      return vK(KK)
    }

    function JK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.bU)];
      var wK
    }

    function MK(KK) {
      return (WK ??= (0, pK.g)().map((KK => KK.name)), WK).map((wK => {
        return "string" === typeof(iK = KK[wK]) ? XK(iK) : AK(iK, QK);
        var iK
      }))
    }

    function OK(KK) {
      return XK(KK)
    }

    function dK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.wV), XK(wK.iV)];
      var wK
    }

    function fK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.gV), wK.accepted, wK.IV];
      var wK
    }

    function eK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.pV, wK.aV, wK.AV];
      var wK
    }
  },
  44490: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      h: () => aK
    });
    const pK = ["creative", "useCreativeInventory"];

    function aK(KK) {
      return Boolean(KK("creative")) || Boolean(KK("useCreativeInventory"))
    }
  },
  43092: (KK, wK, iK) => {
    function pK(KK) {
      return KK.includes("Leaf Bed")
    }

    function aK(KK) {
      return / Bed(?: Head)?(?:\||$)/.test(KK) && !pK(KK)
    }

    function AK(KK) {
      return KK.includes(" Strongbed")
    }

    function XK(KK) {
      return pK(KK) || aK(KK) || AK(KK)
    }
    iK.d(wK, {
      d: () => XK,
      f: () => pK,
      h: () => AK,
      i: () => aK
    })
  },
  43087: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    var pK = iK(43092),
      aK = iK(10591);
    let AK = null;

    function XK() {
      if (null !== AK) return AK;
      const KK = [],
        wK = [],
        iK = [],
        XK = [];
      for (const AK of Object.keys(aK.o))(0, pK.f)(AK) ? KK.push(AK) : (0, pK.i)(AK) && wK.push(AK), (0, pK.h)(AK) && iK.push(AK), (AK.includes(" Bed Head") || AK.includes(" Strongbed Head")) && XK.push(AK);
      return AK = {
        leafBeds: KK,
        woolBeds: wK,
        strongBeds: iK,
        beds: [...KK, ...wK, ...iK],
        bedHeads: XK
      }, AK
    }
    const VK = {
      get leafBeds() {
        return XK().leafBeds
      },
      get woolBeds() {
        return XK().woolBeds
      },
      get strongBeds() {
        return XK().strongBeds
      },
      get beds() {
        return XK().beds
      },
      get bedHeads() {
        return XK().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43084: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => aK,
      j: () => rK,
      k: () => AK,
      m: () => QK,
      n: () => pK,
      r: () => VK
    });
    let pK = function(KK) {
        return KK[KK.DEFAULT = 0] = "DEFAULT", KK[KK.BOAT = 1] = "BOAT", KK[KK.GLIDER = 2] = "GLIDER", KK[KK.BALLOON = 3] = "BALLOON", KK[KK.SLEEPING = 4] = "SLEEPING", KK[KK.RIDING_MOB = 5] = "RIDING_MOB", KK[KK.CAR = 6] = "CAR", KK[KK.HOVERCRAFT = 7] = "HOVERCRAFT", KK
      }({}),
      aK = function(KK) {
        return KK[KK.WOOD = 0] = "WOOD", KK[KK.OBSIDIAN = 1] = "OBSIDIAN", KK[KK.SPEED = 2] = "SPEED", KK
      }({}),
      AK = function(KK) {
        return KK[KK.WOOD = 0] = "WOOD", KK[KK.IRON = 1] = "IRON", KK[KK.GOLD = 2] = "GOLD", KK[KK.DIAMOND = 3] = "DIAMOND", KK
      }({}),
      XK = function(KK) {
        return KK[KK.YELLOW = 0] = "YELLOW", KK[KK.WHITE = 1] = "WHITE", KK[KK.RED = 2] = "RED", KK[KK.PURPLE = 3] = "PURPLE", KK[KK.PINK = 4] = "PINK", KK[KK.ORANGE = 5] = "ORANGE", KK[KK.MAGENTA = 6] = "MAGENTA", KK[KK.LIME = 7] = "LIME", KK[KK.LIGHT_GRAY = 8] = "LIGHT_GRAY", KK[KK.LIGHT_BLUE = 9] = "LIGHT_BLUE", KK[KK.GREEN = 10] = "GREEN", KK[KK.GRAY = 11] = "GRAY", KK[KK.CYAN = 12] = "CYAN", KK[KK.BROWN = 13] = "BROWN", KK[KK.BLUE = 14] = "BLUE", KK[KK.BLACK = 15] = "BLACK", KK
      }({}),
      VK = function(KK) {
        return KK[KK.ROTATION_1 = 0] = "ROTATION_1", KK[KK.ROTATION_2 = 1] = "ROTATION_2", KK[KK.ROTATION_3 = 2] = "ROTATION_3", KK[KK.ROTATION_4 = 3] = "ROTATION_4", KK
      }({}),
      rK = function(KK) {
        return KK[KK.KART = 0] = "KART", KK[KK.OFF_ROADER = 1] = "OFF_ROADER", KK[KK.CAR = 2] = "CAR", KK[KK.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", KK[KK.ARMORED_CAR = 4] = "ARMORED_CAR", KK[KK.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", KK[KK.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", KK[KK.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", KK
      }({});
    pK.DEFAULT, pK.BOAT, aK.SPEED, pK.GLIDER, AK.DIAMOND, pK.BALLOON, XK.BLACK, pK.SLEEPING, VK.ROTATION_4, pK.RIDING_MOB, pK.CAR, rK.MOONSTONE_MINING_DRILL, pK.HOVERCRAFT;
    let QK = function(KK) {
      return KK[KK.NORMAL = 0] = "NORMAL", KK[KK.GLIDING = 1] = "GLIDING", KK[KK.FLOATING = 2] = "FLOATING", KK
    }({})
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
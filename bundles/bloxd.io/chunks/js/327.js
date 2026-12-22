export const id = 327;
export const ids = [327];
export const modules = {
  42629: (II, LI, eI) => {
    eI.d(LI, {
      b: () => dI,
      d: () => zI
    });
    var AI = eI(3867),
      XI = eI(1840),
      aI = eI(73),
      KI = eI(42634),
      SI = eI(3834),
      fI = eI(1565),
      GI = eI(2532),
      uI = eI(2492),
      yI = eI(1853),
      TI = eI(1438),
      HI = eI(42643),
      vI = eI(1309),
      cI = eI.n(vI),
      JI = eI(1702),
      BI = eI(1771),
      hI = eI(1543),
      pI = eI(1336);
    const zI = "SleepingOverlay";

    function dI() {
      const {
        t: II
      } = (0, TI.C)(), [LI, eI] = (0, aI.useState)(!1), [vI, dI] = (0, aI.useState)(null), [wI, mI] = (0, aI.useState)(1), [UI, sI] = (0, aI.useState)(!1), [WI, FI] = (0, aI.useState)(!1), lI = (0, aI.useRef)(0), nI = (0, aI.useRef)(!1), DI = (0, aI.useRef)(!1), OI = (0, aI.useRef)(), MI = (0, aI.useRef)(null);

      function NI() {
        const II = null !== vI && void 0 !== vI ? vI : "Rested Speed";
        GI.gameBridge.send("wakeUp", WI ? II : null), MI.current = null, eI(!1), dI(null), mI(1), sI(!1), FI(!1)
      }

      function ZI() {
        return !UI && (NI(), !0)
      }
      return (0, XI.i)("PlayerPhysicsTypeUpdate", (II => {
        II !== MI.current && (MI.current = II, II === KI.m.SLEEPING ? (DI.current || (lI.current = GI.gameBridge.lookup("cameraZoom", null), DI.current = !0), nI.current = !0, GI.gameBridge.send("setCameraZoom", 3), eI(!0), mI(function() {
          for (const II of GI.gameBridge.lookup("blocksStandingOn", null)) {
            if (HI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
            if (HI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
            if (HI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
          }
          return 1
        }())) : (DI.current = !1, eI(!1), dI(null), mI(1)))
      })), (0, aI.useEffect)((() => () => {
        (0, fI.v)(zI)
      }), []), (0, aI.useEffect)((() => {
        LI ? (0, fI.x)(zI) : ((0, fI.v)(zI), nI.current && (GI.gameBridge.send("setCameraZoom", lI.current), nI.current = !1))
      }), [LI]), (0, hI.p)("overlay", OI, ZI, LI), (0, pI.jsx)(AI.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: LI,
        timeout: 300,
        nodeRef: OI,
        unmountOnExit: !0,
        children: (0, pI.jsx)("div", {
          ref: OI,
          onClick: II => {
            ZI() && II.stopPropagation()
          },
          children: (0, pI.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pI.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: SI.f.map((LI => (0, pI.jsxs)(CI, {
                restedEffect: LI,
                oS: vI,
                setChosenRestedEffect: dI,
                children: [(0, pI.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pI.jsx)(uI.b, {
                    text: [{
                      icon: LI
                    }]
                  }), SI.d[LI].shortName]
                }), (0, pI.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: II(SI.d[LI].description, {
                    time: SI.d[LI].effectLevelDurations[wI] / 6e4
                  })
                })]
              }, LI)))
            }), (0, pI.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pI.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pI.jsxs)(yI.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: II => {
                  WI ? NI() : (sI(!0), (0, JI.pb)((() => {
                    sI(!1), FI(!0)
                  }), !0)), II.stopPropagation()
                },
                loading: UI,
                children: [!WI && (0, pI.jsxs)(pI.Fragment, {
                  children: [(0, pI.jsx)(BI.d, {
                    name: "film"
                  }), " ", II("classicGame:watchAdToGetRestedPerk")]
                }), WI && II("classicGame:wakeUp")]
              }), (0, pI.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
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
    const CI = (0, aI.memo)((function(II) {
      let {
        children: LI,
        restedEffect: eI,
        oS: AI,
        setChosenRestedEffect: XI
      } = II;
      return eI === AI ? (0, pI.jsx)(yI.k, {
        onClick: II => {
          II.stopPropagation()
        },
        children: LI
      }) : (0, pI.jsx)(yI.g, {
        onClick: II => {
          XI(eI), II.stopPropagation()
        },
        children: LI
      })
    }))
  },
  43882: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startWasmPadGameplay: () => RL
    });
    var AI = eI(12792);
    var XI = eI(29),
      aI = eI(12677),
      KI = eI(12686),
      SI = eI(12047),
      fI = eI(12086),
      GI = eI(12063),
      uI = eI(12013);
    class yI {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(II, LI, eI) {
        const AI = (0, uI.l)(II, LI.lookDeadzone);
        if (Math.hypot(AI.x, AI.y) < .9 || Math.abs(AI.x) < Math.abs(AI.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = eI);
        const XI = (aI = LI.lookSensitivityX, Math.min(1, 100 / aI));
        var aI;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (eI - this.fullTiltSinceMs - 250 * XI) / (200 * XI)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const TI = (II, LI, eI, AI, XI) => {
        let aI = 1;
        return "boost" === eI.lookCurve ? aI = II.update(LI, eI, XI) : II.reset(),
          function(II, LI) {
            let {
              yawBoost: eI = 1,
              aiming: AI = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const XI = (0, uI.h)((0, uI.l)(II, LI.lookDeadzone), LI.lookCurve),
              aI = 220 * Math.PI / 180,
              KI = AI ? LI.aimLookSensitivity / 100 : 1,
              SI = LI.lookSensitivityX / 100 * KI,
              fI = LI.lookSensitivityY / 100 * KI;
            return {
              yawRadPerSec: XI.x * aI * SI * eI * (LI.invertLookX ? -1 : 1),
              pitchRadPerSec: XI.y * aI * .7 * fI * (LI.invertLookY ? -1 : 1)
            }
          }(LI, eI, {
            yawBoost: aI,
            aiming: AI
          })
      },
      HI = (II, LI) => LI ? {
        move: II.rightStick,
        look: II.leftStick
      } : {
        move: II.leftStick,
        look: II.rightStick
      };
    var vI = eI(1565),
      cI = eI(6448),
      JI = eI(42629),
      BI = eI(2265),
      hI = eI(1433),
      pI = eI(12100),
      zI = eI(12577),
      dI = eI(12700);
    const CI = {
        emoteWheel: aI.g,
        quickChatWheel: zI.b,
        actionWheel: dI.r
      },
      wI = Object.keys(CI),
      mI = "dead",
      UI = II => (0, vI.s)().includes(II),
      sI = [{
        isOpen: aI.j,
        openButton: () => (0, SI.k)("emoteWheel"),
        aim: II => {
          XI.i.zy("emoteWheelPadAim", II)
        },
        commit: II => {
          XI.i.zy("requestEmoteWheelPadCommit", II)
        },
        close: () => {
          XI.i.zy("requestEmoteWheelClose")
        }
      }, {
        isOpen: zI.b,
        openButton: () => (0, SI.k)("chat"),
        aim: II => {
          XI.i.zy(zI.c, II)
        },
        commit: II => {
          XI.i.zy(zI.h, II)
        },
        close: () => {
          XI.i.zy(zI.g)
        },
        keptOpenBy: [mI]
      }, {
        isOpen: dI.r,
        openButton: () => (0, SI.k)("actionButton"),
        aim: II => {
          XI.i.zy(dI.d, II)
        },
        commit: II => {
          XI.i.zy(dI.i, II)
        },
        close: () => {
          XI.i.zy(dI.g)
        }
      }],
      WI = () => {
        var II;
        return null !== (II = sI.find((II => II.isOpen()))) && void 0 !== II ? II : null
      },
      FI = II => (0, SI.O)(II.openButton()),
      lI = (II, LI) => !(0, uI.F)(II.frame.values, LI);
    var nI = eI(26),
      DI = eI(2089),
      OI = eI(6461),
      MI = eI(12561),
      NI = eI(12092),
      ZI = eI(1784),
      jI = eI(2211),
      QI = eI(12521),
      iI = eI(12698),
      VI = eI(2532),
      EI = eI(12617),
      xI = eI(12610),
      YI = eI(12568);
    class rI {
      constructor() {
        this.lostAtMs = null
      }
      update(II, LI) {
        return II ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= LI, LI - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class RI {
      constructor(II, LI) {
        this.press = II, this.release = LI, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(II, LI, eI, AI) {
        if (II && null === this.downAtMs) return this.downAtMs = eI, this.latched = AI, void(this.token = this.press(AI));
        null !== this.downAtMs && (this.latched ? II && this.end() : !LI && eI - this.downAtMs >= 40 && this.end())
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
        const II = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(II)
      }
    }
    const qI = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      tI = II => {
        let LI = null;
        const eI = new YI.b,
          AI = () => {
            LI && (((II, LI, eI) => {
              switch (eI.kind) {
                case "reload":
                  return void LI.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void LI.specialActionUp(eI.action);
                case "customButton":
                  return void VI.gameBridge.send("pressCustomButton", {
                    id: eI.id,
                    down: !1
                  });
                case "touchButton":
                  II.pressTouchButton(!1)
              }
            })(II, LI.bodies, LI.action), LI = null)
          },
          aI = (eI, XI, aI, KI) => {
            AI(), LI = {
              action: XI,
              bodies: eI,
              heldBy: aI,
              atMs: KI
            }, ((II, LI, eI) => {
              switch (eI.kind) {
                case "reload":
                  return LI.reloadGun(), void LI.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void LI.specialActionDown(eI.action);
                case "customButton":
                  return void VI.gameBridge.send("pressCustomButton", {
                    id: eI.id,
                    down: !0
                  });
                case "touchButton":
                  II.pressTouchButton(!0)
              }
            })(II, eI, XI)
          };
        return {
          update: (KI, GI, yI, TI) => {
            var HI;
            const vI = (0, EI.o)(II.contextActionInputs()),
              cI = null !== (HI = vI[0]) && void 0 !== HI ? HI : qI;
            (0, xI.d)((0, EI.i)(cI) ? cI : null);
            const JI = (0, EI.e)(vI);
            (0, xI.e)(JI);
            const BI = (0, SI.k)("actionButton");
            if (JI) {
              const II = eI.update(GI.wasPressed(BI), GI.isHeld(BI), yI, TI);
              "tap" === II ? aI(KI, cI, [BI], yI) : "hold" === II && (fI.c.consumeButton(BI), XI.i.zy(dI.l, vI))
            } else eI.release(), GI.wasPressed(BI) && aI(KI, cI, [BI], yI);
            LI && yI - LI.atMs >= 40 && !LI.heldBy.some((II => (0, uI.F)(GI.frame.values, II))) && AI()
          },
          pressPicked: (II, LI) => {
            aI(II, LI, [(0, SI.k)("menuConfirm"), (0, SI.k)("actionButton")], performance.now())
          },
          release: () => {
            eI.release(), AI(), (0, xI.d)(null), (0, xI.e)(!1)
          }
        }
      };
    var gI = eI(12008);
    var PI = eI(12633),
      bI = eI(435),
      kI = eI(4155),
      oI = eI(12083),
      IL = eI(12783);
    class LL {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(II, LI) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = LI, this.graceEndsMs = LI + 500);
        const eI = LI < this.graceEndsMs;
        return eI && (II.sneakPressed || II.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, LI + 300))), II.sneakHeld ? eI && II.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: II.sneakHeld && !this.ignoringHeld,
          sneakPressed: II.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: II.sneakTogglePressed && !eI
        }
      }
    }
    var eL = eI(12766),
      AL = eI(12639),
      XL = eI(12641),
      aL = eI(12650);
    class KL {
      constructor(II) {
        this.bodies = II, this.gesture = new YI.b, this.zoomBodies = null
      }
      update(II, LI, eI, AI, XI) {
        if (!XI) return this.release(), II.wasPressed(LI);
        if (null !== this.zoomBodies) return II.isHeld(LI) || this.endZoom(), !1;
        const aI = this.gesture.update(II.wasPressed(LI), II.isHeld(LI), eI, AI);
        return "hold" === aI && II.isHeld(LI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === aI
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var II;
        null === (II = this.zoomBodies) || void 0 === II || II.zoom(!1), this.zoomBodies = null
      }
    }
    var SL = eI(12524),
      fL = eI(12587);
    const GL = () => SL.e[(0, GI.h)().tapHoldTime].wheelMs,
      uL = () => ((0, MI.d)(), (0, fL.b)("controllerMenuKey")),
      yL = (II, LI, eI) => new RI((eI => {
        const AI = II.bodies();
        return {
          bodies: AI,
          press: LI(AI, eI)
        }
      }), (II => {
        let {
          bodies: LI,
          press: AI
        } = II;
        eI(LI, AI)
      })),
      TL = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      HL = II => {
        const LI = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let eI = TL;
        const aI = new LL,
          KI = XI.i.subscribe("appManagerUpdated|activeInputDevice", (LI => {
            II.deviceChanged(LI)
          }));
        let yI = null,
          TI = 0;
        const vI = () => {
          yI = null, (0, AL.f)(null)
        };
        let sI = !1;
        const WI = new rI,
          FI = II.look,
          lI = new YI.b,
          MI = new YI.b,
          VI = tI(II),
          EI = XI.i.subscribe(dI.n, (LI => {
            VI.pressPicked(II.bodies(), LI)
          })),
          xI = yL(II, ((II, LI) => II.primaryFireDown(!LI)), ((II, LI) => {
            II.primaryFireUp(LI)
          })),
          RI = yL(II, (II => II.altFireDown()), ((II, LI) => {
            II.altFireUp(LI)
          }));
        let qI = !1,
          fL = -1 / 0,
          HL = !1,
          vL = !1;
        const cL = (0, QI.d)(uI.X),
          JL = (0, QI.d)(uI.X),
          BL = new YI.b;
        let hL = !1;
        const pL = new KL((() => II.bodies())),
          zL = () => {
            cL.reset(), JL.reset(), BL.release(), pL.release(), (0, aL.g)(!1), FI.release(), xI.cancel(), (0, XL.g)(!1), RI.cancel(), VI.release(), lI.release(), MI.release(), vI()
          },
          dL = function() {
            let AI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            zL(), HL = !1, AI || (qI = !1, eI = TL, Object.assign(LI, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), II.stopMoving())
          };
        let CL = !1;
        const wL = function(AI, KI, fI) {
            let yI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, ZI.g)()) return void(CL || (CL = !0, qI = !1, II.stopMoving()));
            CL = !1;
            const TI = (0, GI.h)(),
              HI = ((II, LI) => {
                const eI = (0, uI.l)(II, LI),
                  AI = Math.min(1, Math.hypot(eI.x, eI.y));
                return {
                  magnitude: AI,
                  speed: Math.min(1, AI / .8),
                  headingOffset: 0 === AI ? 0 : Math.atan2(eI.x, -eI.y),
                  x: eI.x,
                  y: eI.y
                }
              })(KI, TI.moveDeadzone),
              vI = (0, SI.k)("sprint");
            eI = ((II, LI) => {
              let {
                sprintPressed: eI,
                magnitude: AI,
                autoSprint: XI,
                nowMs: aI
              } = LI;
              const KI = eI ? aI : II.latchedAtMs,
                SI = (II => {
                  let {
                    running: LI,
                    magnitude: eI,
                    sprintPressed: AI,
                    autoSprint: XI
                  } = II;
                  return !(eI < .5) && (!!AI || !!(XI && eI >= .9) || LI)
                })({
                  running: II.running,
                  magnitude: AI,
                  sprintPressed: aI - KI <= 1e3,
                  autoSprint: XI
                });
              return {
                running: SI,
                latchedAtMs: SI ? -1 / 0 : KI
              }
            })(eI, {
              sprintPressed: AI.wasPressed(vI),
              magnitude: HI.magnitude,
              autoSprint: TI.autoSprint,
              nowMs: fI
            }), LI.running = eI.running, LI.sprintHeld = AI.isHeld(vI), LI.x = HI.x, LI.y = HI.y, LI.magnitude = HI.speed, LI.headingOffset = HI.headingOffset, HI.magnitude > 0 && (!qI || fI - fL >= 1e3) && (fL = fI, XI.i.zy("stickMoved")), qI = HI.magnitude > 0;
            const cI = (0, SI.k)("jump");
            if (LI.jumpHeld = AI.isHeld(cI), LI.jumpPressed = AI.wasPressed(cI), LI.jumpPressed && II.bodies().jumpDown(), yI) return void II.move(LI, null);
            const JI = (0, SI.k)("sneak"),
              BI = aI.filter({
                sneakHeld: AI.isHeld(JI),
                sneakPressed: AI.wasPressed(JI),
                sneakTogglePressed: pL.update(AI, (0, SI.k)("sneakToggle"), fI, GL(), II.zoomAllowed())
              }, fI);
            II.move(LI, {
              ...BI,
              mode: TI.sneakMode
            })
          },
          mL = (II, LI) => {
            const eI = (0, SI.k)("chat");
            if ("off" === (0, GI.h)().quickChat) return void(II.wasPressed(eI) && (fI.c.consumeButton(eI), XI.i.zy(PI.d)));
            const AI = lI.update(II.wasPressed(eI), II.isHeld(eI), LI, GL());
            "tap" === AI || "hold" === AI && null === (0, jI.d)() ? XI.i.zy(PI.d) : "hold" === AI && (fI.c.consumeButton(eI), XI.i.zy(zI.j))
          },
          UL = (LI, eI) => {
            ((II, LI) => {
              const eI = (0, iI.c)(),
                AI = (0, SI.k)("emoteWheel");
              if ("wheel" === (0, GI.h)().emoteButton) return II.wasPressed(AI) && (fI.c.consumeButton(AI), XI.i.zy("requestEmoteWheelPadOpen", !0)), (0, iI.c)() !== eI;
              const aI = MI.update(II.wasPressed(AI), II.isHeld(AI), LI, GL());
              return "tap" === aI ? XI.i.zy("requestEmoteRepeatLast") : "hold" === aI && (fI.c.consumeButton(AI), XI.i.zy("requestEmoteWheelPadOpen", !1)), (0, iI.c)() !== eI
            })(LI, eI) || mL(LI, eI), LI.wasPressed((0, SI.k)("inventory")) && (fI.c.consumeButton((0, SI.k)("inventory")), (0, DI.T)(uL(), "inventory", II.hasFullInventory())), LI.wasPressed((0, SI.k)("pause")) && (fI.c.consumeButton((0, SI.k)("pause")), (0, OI.d)(uL())), LI.wasPressed((0, SI.k)("leaderboard")) && !(0, cI.e)() && (fI.c.consumeButton((0, SI.k)("leaderboard")), ((II, LI) => {
              if ("shop" === (0, oI.c)()) return XI.i.zy(IL.h), void(0, DI.Z)(II, bI.r.SHOP, !0);
              (0, DI.bb)(II, LI, (0, kI.t)())
            })(uL(), II.hasLobbyTab()))
          },
          sL = (LI, eI) => {
            const AI = II.bodies();
            ((LI, eI) => {
              const AI = (0, SI.k)("attack"),
                XI = LI.wasPressed(AI);
              XI && !xI.isLatched() && (sI = II.targetsBlock()), xI.update(XI, LI.isHeld(AI), eI, "toggle" === (0, GI.h)().attackMode), xI.isLatched() && sI ? WI.update(II.targetsBlock(), eI) && xI.unlatch() : WI.reset(), (0, XL.g)(xI.isLatched())
            })(LI, eI), RI.update(LI.wasPressed((0, SI.k)("use")), LI.isHeld((0, SI.k)("use")), eI, !1), cL.update(LI.isHeld((0, SI.k)("hotbarPrevious")), eI) && II.scrollHotbar(-1), JL.update(LI.isHeld((0, SI.k)("hotbarNext")), eI) && II.scrollHotbar(1), ((LI, eI, AI) => {
              const XI = (0, SI.k)("perspective"),
                aI = (0, SI.k)("pickBlock"),
                KI = II.pickBlockAllowed();
              (0, aL.g)(KI && !hL && II.targetsBlock());
              const fI = () => {
                eI.pickBlock() && (hL = !0, (0, aL.g)(!1))
              };
              if (!KI || aI !== XI) return BL.release(), LI.wasPressed(XI) && eI.swapCameraZoom(), void(KI && LI.wasPressed(aI) && fI());
              const GI = BL.update(LI.wasPressed(aI), LI.isHeld(aI), AI, GL());
              "tap" === GI ? fI() : "hold" === GI && eI.swapCameraZoom()
            })(LI, AI, eI), ((LI, eI, AI) => {
              const XI = (0, SI.k)("drop");
              if (LI.wasPressed(XI)) {
                eI.dropItem(!1);
                const II = (0, GI.h)();
                "off" !== II.buttonRepeat && (yI = AI, TI = SL.e[II.tapHoldTime].dropStackMs, (0, AL.f)(TI))
              }
              null !== yI && (!LI.isHeld(XI) || II.selectedSlotEmpty() ? vI() : AI - yI >= TI && (vI(), eI.dropItem(!0)))
            })(LI, AI, eI), VI.update(AI, LI, eI, GL()), UL(LI, eI)
          },
          WL = fI.c.register({
            name: "gameplay",
            isActive: () => {
              const LI = qI && "keyboardMouse" === nI.e.get("activeInputDevice") && !(0, NI.I)(),
                eI = (0, NI.l)() ? [mI] : [];
              return ((0, NI.l)() || LI) && (0, pI.f)(eI) && II.hasPlayer()
            },
            onFrame: II => {
              const LI = performance.now(),
                eI = (0, GI.h)(),
                XI = ((II, LI) => LI ? {
                  ...II,
                  isHeld: eI => eI !== LI && II.isHeld(eI),
                  wasPressed: eI => eI !== LI && II.wasPressed(eI),
                  wasReleased: eI => eI !== LI && II.wasReleased(eI),
                  value: eI => eI === LI ? 0 : II.value(eI)
                } : II)(II, ((II, LI, eI) => eI && II.gyroAiming && "button" === II.gyroActivation && II.gyroButton !== LI ? II.gyroButton : null)(eI, (0, SI.k)("pause"), (0, AI.e)().isSupported())),
                KI = HI(XI, eI.swapSticks);
              return (0, NI.l)() ? (HL = !1, (0, pI.f)() ? (vL = !1, FI.update(KI.look, eI, XI.isHeld((0, SI.k)("use"))), wL(XI, KI.move, LI), void sL(XI, LI)) : (vL || (vL = !0, aI.lostToPadScreen(), dL()), void mL(XI, LI))) : (HL || (zL(), HL = !0), void wL(XI, KI.move, LI))
            },
            onDeactivate: II => {
              (0, NI.l)() && aI.lostToPadScreen(), dL(II)
            },
            onPeekFrame: LI => {
              (0, NI.l)() && (0, pI.f)(wI) && II.hasPlayer() ? wL(LI, HI(LI, (0, GI.h)().swapSticks).move, performance.now(), !0) : dL()
            }
          }),
          FL = (II => {
            const LI = [(0, pI.l)(mI, (() => II.hasPlayer() && II.isPlayerDead())), (0, pI.l)("sleeping", (() => UI(JI.d))), (0, pI.l)("turnstile", (() => UI(hI.i))), (0, pI.l)("videoAd", BI.d), (0, pI.l)("replay", (() => (0, cI.e)() || II.isReplayMode())), (0, pI.l)("freeCamera", (() => II.isFreeCameraOn())), ...Object.entries(CI).map((II => {
              let [LI, eI] = II;
              return (0, pI.l)(LI, eI)
            }))];
            return () => {
              for (const II of LI) II()
            }
          })(II),
          lL = (() => {
            const II = XI.i.subscribe(gI.c, (II => {
              !II && (0, NI.l)() && "inGame" === nI.e.get("gameState") && XI.i.zy("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              XI.i.unsubscribe(II)
            }
          })();
        return () => {
          dL(), II.uninstall(), (0, eL.g)(!1), (0, aL.g)(!1), XI.i.unsubscribe(KI), XI.i.unsubscribe(EI), WL(), FL(), lL(), FI.uninstall()
        }
      };
    var vL = eI(2562),
      cL = eI(43890),
      JL = eI(7679),
      BL = eI(7662),
      hL = eI(43894),
      pL = eI(41814),
      zL = eI(7688),
      dL = eI(43984),
      CL = eI(4102),
      wL = eI(4183);
    const mL = II => {
        const LI = zL.e.indexOf(II);
        if (LI < 0) throw new Error(`No core action "${II}"`);
        return LI
      },
      UL = mL("primary-fire"),
      sL = mL("alt-fire"),
      WL = mL("mid-fire"),
      FL = mL("jump"),
      lL = mL("ReloadGun"),
      nL = mL("SwapCameraZoom"),
      DL = mL("Zoom"),
      OL = mL("TouchAction1"),
      ML = {
        SpecialAction1: mL("SpecialAction1"),
        SpecialAction2: mL("SpecialAction2")
      },
      NL = (II, LI) => {
        (0, CL.h)(JL.S.PadAction, II, 0, 0, (0, CL.g)(LI, performance.now()))
      },
      ZL = II => {
        NL(II, cL.Dd.Down)
      },
      jL = II => {
        NL(II, 0)
      },
      QL = II => {
        ZL(II), jL(II)
      },
      iL = () => {
        const II = (0, pL.l)();
        return null !== II && void 0 !== II && II.isCoreRunning ? II : null
      },
      VL = II => cL.u.playerFlags(II.api.apiView, 0),
      EL = II => null !== II && cL.u.targetBlockId(II.api.apiView, 0) !== cL.md,
      xL = () => {
        const II = (0, AI.e)(),
          LI = new yI;
        let eI = !1;
        const XI = (II, LI) => {
            (0, CL.h)(JL.S.PadLook, cL.Ld.Rate, II, LI, 0)
          },
          aI = () => {
            eI = !1, LI.reset(), XI(0, 0)
          };
        return {
          update: (AI, aI, KI) => {
            eI || (II.discardPending(), eI = !0);
            const SI = TI(LI, AI, aI, KI, performance.now());
            XI(SI.yawRadPerSec, SI.pitchRadPerSec);
            const fI = II.drainLookDelta();
            0 === fI.yN && 0 === fI.JN || (0, CL.h)(JL.S.PadLook, cL.Ld.Gyro, fI.yN, fI.JN, 0)
          },
          release: aI,
          uninstall: aI
        }
      },
      YL = () => {
        const II = iL();
        return null !== II && 0 !== (VL(II) & cL.Td.PadSneakToggled)
      },
      rL = () => {
        const II = (II => {
          const LI = II => function() {
            return (0, dL.c)(), II(...arguments)
          };
          return {
            primaryFireDown: LI((II => (NL(UL, cL.Dd.Down | (II ? cL.Dd.Repeat : 0)), 0))),
            primaryFireUp: LI((() => {
              jL(UL)
            })),
            altFireDown: LI((() => (ZL(sL), 0))),
            altFireUp: LI((() => {
              jL(sL)
            })),
            jumpDown: LI((() => {
              QL(FL)
            })),
            specialActionDown: LI((II => {
              ZL(ML[II])
            })),
            specialActionUp: LI((II => {
              jL(ML[II])
            })),
            reloadGun: LI((() => {
              QL(lL)
            })),
            dropItem: LI((II => {
              NL(cL.Fd.Drop, cL.Dd.Down | (II ? cL.Dd.Stack : 0))
            })),
            swapCameraZoom: LI((() => {
              QL(nL)
            })),
            zoom: LI((II => {
              II ? ZL(DL) : jL(DL)
            })),
            pickBlock: LI((() => (QL(WL), EL(II()))))
          }
        })(iL);
        let LI = !1,
          eI = null;
        const AI = () => {
          var II;
          null === (II = eI) || void 0 === II || II(), eI = null
        };
        return {
          bodies: () => II,
          look: xL(),
          move: (II, eI) => {
            var XI;
            AI();
            const {
              bits: aI,
              flips: KI
            } = (II => {
              if (null === II) return {
                bits: cL.Hd.Peek,
                flips: 0
              };
              const LI = II.sneakHeld ? cL.Hd.SneakHeld : 0;
              return "hold" === II.mode ? {
                bits: LI | cL.Hd.SneakHoldMode,
                flips: II.sneakTogglePressed ? 1 : 0
              } : {
                bits: LI,
                flips: II.sneakPressed || II.sneakTogglePressed ? 1 : 0
              }
            })(eI);
            null !== (XI = iL()) && void 0 !== XI && XI.padMove(II.x, II.y, II.magnitude, II.headingOffset, (II => cL.Hd.Active | (II.jumpHeld ? cL.Hd.JumpHeld : 0) | (II.jumpPressed ? cL.Hd.JumpPressed : 0) | (II.running ? cL.Hd.Running : 0) | (II.sprintHeld ? cL.Hd.SprintHeld : 0))(II) | aI, KI) && (LI = !0), (0, eL.g)(YL())
          },
          stopMoving: () => {
            var II;
            LI && (LI = !(null !== (II = iL()) && void 0 !== II && II.padMove(0, 0, 0, 0, 0, 0)), AI(), eI = (0, BL.B)((() => {
              AI(), (0, eL.g)(YL())
            })))
          },
          uninstall: AI,
          deviceChanged: II => {
            var eI;
            "touch" === II ? ((0, eL.g)(!1), null !== (eI = iL()) && void 0 !== eI && eI.padMove(0, 0, 0, 0, cL.Hd.EndToggle, 0) && (LI = !1)) : "gamepad" === II && (0, eL.g)(YL())
          },
          hasPlayer: () => null !== iL(),
          isPlayerDead: () => {
            var II;
            return !1 === (null === (II = iL()) || void 0 === II ? void 0 : II.localPlayerAlive())
          },
          isReplayMode: () => {
            const II = iL();
            return null !== II && 0 !== (VL(II) & cL.Td.Replay)
          },
          isFreeCameraOn: () => {
            const II = iL();
            return null !== II && 0 !== (VL(II) & cL.Td.FreeCam)
          },
          targetsBlock: () => EL(iL()),
          selectedSlotEmpty: () => {
            var II;
            return !(null !== (II = iL()) && void 0 !== II && II.items.held())
          },
          pickBlockAllowed: () => !!vL.c.get("creative") && !!vL.c.get("canPickBlocks"),
          zoomAllowed: () => !!vL.c.get("canUseZoomKey"),
          scrollHotbar: II => {
            NL(cL.Fd.Hotbar, cL.Dd.Down | (II > 0 ? cL.Dd.Next : 0))
          },
          hasFullInventory: hL.j,
          hasLobbyTab: () => (0, wL.d)({
            lobbyLeaderboardInfo: vL.c.get("lobbyLeaderboardInfo"),
            lobbyManage: vL.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var II, LI, eI, AI;
            const XI = iL();
            return {
              holdingGun: !1 !== (null === XI || void 0 === XI ? void 0 : XI.localPlayerAlive()) && "Gun" === (null === XI || void 0 === XI || null === (II = XI.items.held()) || void 0 === II || null === (LI = II.typeObj) || void 0 === LI ? void 0 : LI.type),
              customButtons: null !== (eI = vL.c.get("customButtons")) && void 0 !== eI ? eI : null,
              touchscreenActionButton: null !== (AI = vL.c.get("touchscreenActionButton")) && void 0 !== AI ? AI : null
            }
          },
          pressTouchButton: II => {
            II ? ZL(OL) : jL(OL)
          }
        }
      },
      RL = () => {
        const II = HL(rL()),
          LI = (() => {
            let II = null,
              LI = !1,
              eI = !1;
            return fI.c.register({
              name: "wheel",
              isActive: () => null !== WI(),
              peek: () => {
                const II = WI();
                return II && FI(II) ? null : {
                  over: "gameplay",
                  stick: (0, GI.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: AI => {
                var XI;
                const aI = WI();
                if (!aI) return;
                if (null !== (0, pI.e)([...wI, ...null !== (XI = aI.keptOpenBy) && void 0 !== XI ? XI : []])) return void aI.close();
                const uI = aI.openButton(),
                  yI = HI(AI.frame, (0, GI.h)().swapSticks),
                  TI = FI(aI) ? yI.move : yI.look;
                II !== aI ? (II = aI, LI = !lI(AI, uI) || Math.hypot(TI.x, TI.y) >= KI.A, eI = !1) : eI && (eI = !1, lI(AI, uI) && (LI = !1)), aI.aim(TI);
                const vI = (0, SI.k)("menuConfirm"),
                  cI = (0, SI.k)("menuBack");
                return AI.wasPressed(cI) ? (fI.c.consumeButton(cI), void aI.close()) : AI.wasPressed(vI) || AI.wasPressed(uI) ? (fI.c.consumeButton(vI), fI.c.consumeButton(uI), void aI.commit(!1)) : void(LI && lI(AI, uI) && (LI = !1, aI.commit(!0)))
              },
              onDeactivate: () => {
                eI = null !== II && WI() === II, eI || (II = null, LI = !1)
              }
            })
          })(),
          eI = null;
        return () => {
          II(), LI(), null === eI || void 0 === eI || eI()
        }
      }
  },
  43984: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      f: () => aI,
      h: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI(II) {
      AI === II && (AI = null)
    }

    function KI() {
      var II;
      null === (II = AI) || void 0 === II || II()
    }
  },
  43901: (II, LI, eI) => {
    eI.d(LI, {
      $: () => vI,
      A: () => mI,
      E: () => NI,
      F: () => WI,
      I: () => UI,
      L: () => wI,
      N: () => lI,
      Q: () => zI,
      S: () => dI,
      T: () => JI,
      W: () => sI,
      Z: () => DI,
      bb: () => jI,
      e: () => XI,
      eb: () => hI,
      fb: () => BI,
      i: () => MI,
      ib: () => pI,
      j: () => OI,
      l: () => nI,
      mb: () => CI,
      p: () => HI,
      t: () => cI,
      v: () => FI,
      y: () => ZI
    });
    var AI = eI(3805);
    const XI = {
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

    function aI(II, LI) {
      return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => LI(II))) : II : Array.from(II, (II => LI(II)))
    }

    function KI(II) {
      if ("string" !== typeof II) return II;
      for (let LI = 0; LI < II.length; LI++) {
        const eI = II.charCodeAt(LI);
        if (eI >= 55296 && eI <= 57343) return fI.decode(SI.encode(II))
      }
      return II
    }
    const SI = new TextEncoder,
      fI = new TextDecoder;

    function GI(II) {
      return II
    }
    let uI;

    function yI(II) {
      return null === II || "object" !== typeof II ? II : [KI(II.policy), KI(II.MS)]
    }

    function TI(II) {
      return null === II || "object" !== typeof II ? II : [aI(II.nL, GI), aI(II.fS, GI)]
    }

    function HI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.Xy), KI(LI.Ky)];
      var LI
    }

    function vI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.id, LI.accepted];
      var LI
    }

    function cI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.rL, KI(LI.RL), LI.qL, KI(LI.PL), LI.Ie, LI.Le, LI.uy, KI(LI.yy), KI(LI.Ty)];
      var LI
    }

    function JI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.GS, GI), LI.uS];
      var LI
    }

    function BI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.Iy, (II => KI(II))), KI(LI.Ly), LI.ey];
      var LI
    }

    function hI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.zf, GI), KI(LI.df), KI(LI.Cf), LI.wf];
      var LI
    }

    function pI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rI), KI(LI.RI)];
      var LI
    }

    function zI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.py)];
      var LI
    }

    function dI(II) {
      return KI(II)
    }

    function CI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.NS), KI(LI.ZS), KI(LI.policy), KI(LI.MS), aI(LI.jS, (II => KI(II)))];
      var LI
    }

    function wI(II) {
      return yI(II)
    }

    function mI(II) {
      return yI(II)
    }

    function UI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.zK)];
      var LI
    }

    function sI(II) {
      return II
    }

    function WI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rK), KI(LI.RK)];
      var LI
    }

    function FI(II) {
      return KI(II)
    }

    function lI(II) {
      return TI(II)
    }

    function nI(II) {
      return TI(II)
    }

    function DI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.oS)];
      var LI
    }

    function OI(II) {
      return (uI ??= (0, AI.e)().map((II => II.name)), uI).map((LI => {
        return "string" === typeof(eI = II[LI]) ? KI(eI) : aI(eI, GI);
        var eI
      }))
    }

    function MI(II) {
      return KI(II)
    }

    function NI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.mf), KI(LI.Uf)];
      var LI
    }

    function ZI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.FS), LI.accepted, LI.lS];
      var LI
    }

    function jI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.aS, LI.KS, LI.SS];
      var LI
    }
  },
  42647: (II, LI, eI) => {
    function AI(II) {
      return II.includes("Leaf Bed")
    }

    function XI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !AI(II)
    }

    function aI(II) {
      return II.includes(" Strongbed")
    }

    function KI(II) {
      return AI(II) || XI(II) || aI(II)
    }
    eI.d(LI, {
      e: () => KI,
      h: () => AI,
      l: () => aI,
      m: () => XI
    })
  },
  42643: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(42647),
      XI = eI(9539);
    let aI = null;

    function KI() {
      if (null !== aI) return aI;
      const II = [],
        LI = [],
        eI = [],
        KI = [];
      for (const aI of Object.keys(XI.m))(0, AI.h)(aI) ? II.push(aI) : (0, AI.m)(aI) && LI.push(aI), (0, AI.l)(aI) && eI.push(aI), (aI.includes(" Bed Head") || aI.includes(" Strongbed Head")) && KI.push(aI);
      return aI = {
        leafBeds: II,
        woolBeds: LI,
        strongBeds: eI,
        beds: [...II, ...LI, ...eI],
        bedHeads: KI
      }, aI
    }
    const SI = {
      get leafBeds() {
        return KI().leafBeds
      },
      get woolBeds() {
        return KI().woolBeds
      },
      get strongBeds() {
        return KI().strongBeds
      },
      get beds() {
        return KI().beds
      },
      get bedHeads() {
        return KI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42634: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      f: () => XI,
      g: () => fI,
      h: () => aI,
      j: () => GI,
      m: () => AI,
      q: () => SI
    });
    let AI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      XI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      aI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      KI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      SI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      fI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    AI.DEFAULT, AI.BOAT, XI.SPEED, AI.GLIDER, aI.DIAMOND, AI.BALLOON, KI.BLACK, AI.SLEEPING, SI.ROTATION_4, AI.RIDING_MOB, AI.CAR, fI.MOONSTONE_MINING_DRILL, AI.HOVERCRAFT;
    let GI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
export const id = 327;
export const ids = [327];
export const modules = {
  42736: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => wF,
      g: () => MF
    });
    var EF = yF(3918),
      VF = yF(1920),
      UF = yF(70),
      ZF = yF(42738),
      pF = yF(3891),
      uF = yF(1591),
      HF = yF(2639),
      NF = yF(2597),
      rF = yF(1936),
      AF = yF(1469),
      CF = yF(42747),
      JF = yF(1302),
      GF = yF.n(JF),
      eF = yF(1750),
      bF = yF(1824),
      vF = yF(1563),
      QF = yF(1343);
    const MF = "SleepingOverlay";

    function wF() {
      const {
        t: FF
      } = (0, AF.H)(), [LF, yF] = (0, UF.useState)(!1), [JF, wF] = (0, UF.useState)(null), [RF, qF] = (0, UF.useState)(1), [gF, fF] = (0, UF.useState)(!1), [tF, XF] = (0, UF.useState)(!1), kF = (0, UF.useRef)(0), PF = (0, UF.useRef)(!1), nF = (0, UF.useRef)(!1), IF = (0, UF.useRef)(), DF = (0, UF.useRef)(null);

      function WF() {
        const FF = null !== JF && void 0 !== JF ? JF : "Rested Speed";
        HF.gameBridge.send("wakeUp", tF ? FF : null), DF.current = null, yF(!1), wF(null), qF(1), fF(!1), XF(!1)
      }

      function KF() {
        return !gF && (WF(), !0)
      }
      return (0, VF.f)("PlayerPhysicsTypeUpdate", (FF => {
        FF !== DF.current && (DF.current = FF, FF === ZF.n.SLEEPING ? (nF.current || (kF.current = HF.gameBridge.lookup("cameraZoom", null), nF.current = !0), PF.current = !0, HF.gameBridge.send("setCameraZoom", 3), yF(!0), qF(function() {
          for (const FF of HF.gameBridge.lookup("blocksStandingOn", null)) {
            if (CF.e.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
            if (CF.e.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
            if (CF.e.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
          }
          return 1
        }())) : (nF.current = !1, yF(!1), wF(null), qF(1)))
      })), (0, UF.useEffect)((() => () => {
        (0, uF.v)(MF)
      }), []), (0, UF.useEffect)((() => {
        LF ? (0, uF.x)(MF) : ((0, uF.v)(MF), PF.current && (HF.gameBridge.send("setCameraZoom", kF.current), PF.current = !1))
      }), [LF]), (0, vF.p)("overlay", IF, KF, LF), (0, QF.jsx)(EF.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: LF,
        timeout: 300,
        nodeRef: IF,
        unmountOnExit: !0,
        children: (0, QF.jsx)("div", {
          ref: IF,
          onClick: FF => {
            KF() && FF.stopPropagation()
          },
          children: (0, QF.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, QF.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: pF.g.map((LF => (0, QF.jsxs)(aF, {
                restedEffect: LF,
                jp: JF,
                setChosenRestedEffect: wF,
                children: [(0, QF.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, QF.jsx)(NF.b, {
                    text: [{
                      icon: LF
                    }]
                  }), pF.d[LF].shortName]
                }), (0, QF.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: FF(pF.d[LF].description, {
                    time: pF.d[LF].effectLevelDurations[RF] / 6e4
                  })
                })]
              }, LF)))
            }), (0, QF.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, QF.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, QF.jsxs)(rF.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: FF => {
                  tF ? WF() : (fF(!0), (0, eF.kb)((() => {
                    fF(!1), XF(!0)
                  }), !0)), FF.stopPropagation()
                },
                loading: gF,
                children: [!tF && (0, QF.jsxs)(QF.Fragment, {
                  children: [(0, QF.jsx)(bF.b, {
                    name: "film"
                  }), " ", FF("classicGame:watchAdToGetRestedPerk")]
                }), tF && FF("classicGame:wakeUp")]
              }), (0, QF.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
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
    const aF = (0, UF.memo)((function(FF) {
      let {
        children: LF,
        restedEffect: yF,
        jp: EF,
        setChosenRestedEffect: VF
      } = FF;
      return yF === EF ? (0, QF.jsx)(rF.i, {
        onClick: FF => {
          FF.stopPropagation()
        },
        children: LF
      }) : (0, QF.jsx)(rF.e, {
        onClick: FF => {
          VF(yF), FF.stopPropagation()
        },
        children: LF
      })
    }))
  },
  44044: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startWasmPadGameplay: () => lL
    });
    var EF = yF(12939);
    var VF = yF(22),
      UF = yF(12839),
      ZF = yF(12853),
      pF = yF(12222),
      uF = yF(12256),
      HF = yF(12233),
      NF = yF(12195);
    class rF {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(FF, LF, yF) {
        const EF = (0, NF.l)(FF, LF.lookDeadzone);
        if (Math.hypot(EF.x, EF.y) < .9 || Math.abs(EF.x) < Math.abs(EF.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = yF);
        const VF = (UF = LF.lookSensitivityX, Math.min(1, 100 / UF));
        var UF;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (yF - this.fullTiltSinceMs - 250 * VF) / (200 * VF)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const AF = (FF, LF, yF, EF, VF) => {
        let UF = 1;
        return "boost" === yF.lookCurve ? UF = FF.update(LF, yF, VF) : FF.reset(),
          function(FF, LF) {
            let {
              yawBoost: yF = 1,
              aiming: EF = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const VF = (0, NF.k)((0, NF.l)(FF, LF.lookDeadzone), LF.lookCurve),
              UF = 220 * Math.PI / 180,
              ZF = EF ? LF.aimLookSensitivity / 100 : 1,
              pF = LF.lookSensitivityX / 100 * ZF,
              uF = LF.lookSensitivityY / 100 * ZF;
            return {
              yawRadPerSec: VF.x * UF * pF * yF * (LF.invertLookX ? -1 : 1),
              pitchRadPerSec: VF.y * UF * .7 * uF * (LF.invertLookY ? -1 : 1)
            }
          }(LF, yF, {
            yawBoost: UF,
            aiming: EF
          })
      },
      CF = (FF, LF) => LF ? {
        move: FF.rightStick,
        look: FF.leftStick
      } : {
        move: FF.leftStick,
        look: FF.rightStick
      };
    var JF = yF(1591),
      GF = yF(6571),
      eF = yF(42736),
      bF = yF(2349),
      vF = yF(1461),
      QF = yF(12267),
      MF = yF(12740),
      wF = yF(12865);
    const aF = {
        emoteWheel: UF.h,
        quickChatWheel: MF.b,
        actionWheel: wF.t
      },
      RF = Object.keys(aF),
      qF = "dead",
      gF = FF => (0, JF.r)().includes(FF),
      fF = [{
        isOpen: UF.k,
        openButton: () => (0, pF.e)("emoteWheel"),
        aim: FF => {
          VF.j.Hr("emoteWheelPadAim", FF)
        },
        commit: FF => {
          VF.j.Hr("requestEmoteWheelPadCommit", FF)
        },
        close: () => {
          VF.j.Hr("requestEmoteWheelClose")
        }
      }, {
        isOpen: MF.b,
        openButton: () => (0, pF.e)("chat"),
        aim: FF => {
          VF.j.Hr(MF.e, FF)
        },
        commit: FF => {
          VF.j.Hr(MF.j, FF)
        },
        close: () => {
          VF.j.Hr(MF.h)
        },
        keptOpenBy: [qF]
      }, {
        isOpen: wF.t,
        openButton: () => (0, pF.e)("actionButton"),
        aim: FF => {
          VF.j.Hr(wF.e, FF)
        },
        commit: FF => {
          VF.j.Hr(wF.l, FF)
        },
        close: () => {
          VF.j.Hr(wF.i)
        }
      }],
      tF = () => {
        var FF;
        return null !== (FF = fF.find((FF => FF.isOpen()))) && void 0 !== FF ? FF : null
      },
      XF = FF => (0, pF.N)(FF.openButton()),
      kF = (FF, LF) => !(0, NF.J)(FF.frame.values, LF);
    var PF = yF(15),
      nF = yF(2172),
      IF = yF(6586),
      DF = yF(12735),
      WF = yF(12265),
      KF = yF(1842),
      cF = yF(2298),
      mF = yF(12690),
      hF = yF(12863),
      zF = yF(2639),
      BF = yF(12781),
      oF = yF(12772),
      sF = yF(12737);
    class SF {
      constructor() {
        this.lostAtMs = null
      }
      update(FF, LF) {
        return FF ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= LF, LF - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class lF {
      constructor(FF, LF) {
        this.press = FF, this.release = LF, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(FF, LF, yF, EF) {
        if (FF && null === this.downAtMs) return this.downAtMs = yF, this.latched = EF, void(this.token = this.press(EF));
        null !== this.downAtMs && (this.latched ? FF && this.end() : !LF && yF - this.downAtMs >= 40 && this.end())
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
        const FF = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(FF)
      }
    }
    const OF = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      jF = FF => {
        let LF = null;
        const yF = new sF.b,
          EF = () => {
            LF && (((FF, LF, yF) => {
              switch (yF.kind) {
                case "reload":
                  return void LF.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void LF.specialActionUp(yF.action);
                case "customButton":
                  return void zF.gameBridge.send("pressCustomButton", {
                    id: yF.id,
                    down: !1
                  });
                case "touchButton":
                  FF.pressTouchButton(!1)
              }
            })(FF, LF.bodies, LF.action), LF = null)
          },
          UF = (yF, VF, UF, ZF) => {
            EF(), LF = {
              action: VF,
              bodies: yF,
              heldBy: UF,
              atMs: ZF
            }, ((FF, LF, yF) => {
              switch (yF.kind) {
                case "reload":
                  return LF.reloadGun(), void LF.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void LF.specialActionDown(yF.action);
                case "customButton":
                  return void zF.gameBridge.send("pressCustomButton", {
                    id: yF.id,
                    down: !0
                  });
                case "touchButton":
                  FF.pressTouchButton(!0)
              }
            })(FF, yF, VF)
          };
        return {
          update: (ZF, HF, rF, AF) => {
            var CF;
            const JF = (0, BF.l)(FF.contextActionInputs()),
              GF = null !== (CF = JF[0]) && void 0 !== CF ? CF : OF;
            (0, oF.d)((0, BF.d)(GF) ? GF : null);
            const eF = (0, BF.c)(JF);
            (0, oF.e)(eF);
            const bF = (0, pF.e)("actionButton");
            if (eF) {
              const FF = yF.update(HF.wasPressed(bF), HF.isHeld(bF), rF, AF);
              "tap" === FF ? UF(ZF, GF, [bF], rF) : "hold" === FF && (uF.d.consumeButton(bF), VF.j.Hr(wF.n, JF))
            } else yF.release(), HF.wasPressed(bF) && UF(ZF, GF, [bF], rF);
            LF && rF - LF.atMs >= 40 && !LF.heldBy.some((FF => (0, NF.J)(HF.frame.values, FF))) && EF()
          },
          pressPicked: (FF, LF) => {
            UF(FF, LF, [(0, pF.e)("menuConfirm"), (0, pF.e)("actionButton")], performance.now())
          },
          release: () => {
            yF.release(), EF(), (0, oF.d)(null), (0, oF.e)(!1)
          }
        }
      };
    var YF = yF(12192);
    var xF = yF(12793),
      TF = yF(430),
      iF = yF(4263),
      dF = yF(12253),
      FL = yF(12931);
    class LL {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(FF, LF) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = LF, this.graceEndsMs = LF + 500);
        const yF = LF < this.graceEndsMs;
        return yF && (FF.sneakPressed || FF.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, LF + 300))), FF.sneakHeld ? yF && FF.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: FF.sneakHeld && !this.ignoringHeld,
          sneakPressed: FF.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: FF.sneakTogglePressed && !yF
        }
      }
    }
    var yL = yF(12918),
      EL = yF(12800),
      VL = yF(12802),
      UL = yF(12806);
    class ZL {
      constructor(FF) {
        this.bodies = FF, this.gesture = new sF.b, this.zoomBodies = null
      }
      update(FF, LF, yF, EF, VF) {
        if (!VF) return this.release(), FF.wasPressed(LF);
        if (null !== this.zoomBodies) return FF.isHeld(LF) || this.endZoom(), !1;
        const UF = this.gesture.update(FF.wasPressed(LF), FF.isHeld(LF), yF, EF);
        return "hold" === UF && FF.isHeld(LF) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === UF
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var FF;
        null === (FF = this.zoomBodies) || void 0 === FF || FF.zoom(!1), this.zoomBodies = null
      }
    }
    var pL = yF(12698),
      uL = yF(12751);
    const HL = () => pL.c[(0, HF.h)().tapHoldTime].wheelMs,
      NL = () => ((0, DF.e)(), (0, uL.d)("controllerMenuKey")),
      rL = (FF, LF, yF) => new lF((yF => {
        const EF = FF.bodies();
        return {
          bodies: EF,
          press: LF(EF, yF)
        }
      }), (FF => {
        let {
          bodies: LF,
          press: EF
        } = FF;
        yF(LF, EF)
      })),
      AL = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      CL = FF => {
        const LF = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let yF = AL;
        const UF = new LL,
          ZF = VF.j.subscribe("appManagerUpdated|activeInputDevice", (LF => {
            FF.deviceChanged(LF)
          }));
        let rF = null,
          AF = 0;
        const JF = () => {
          rF = null, (0, EL.e)(null)
        };
        let fF = !1;
        const tF = new SF,
          XF = FF.look,
          kF = new sF.b,
          DF = new sF.b,
          zF = jF(FF),
          BF = VF.j.subscribe(wF.r, (LF => {
            zF.pressPicked(FF.bodies(), LF)
          })),
          oF = rL(FF, ((FF, LF) => FF.primaryFireDown(!LF)), ((FF, LF) => {
            FF.primaryFireUp(LF)
          })),
          lF = rL(FF, (FF => FF.altFireDown()), ((FF, LF) => {
            FF.altFireUp(LF)
          }));
        let OF = !1,
          uL = -1 / 0,
          CL = !1,
          JL = !1;
        const GL = (0, mF.c)(NF.Y),
          eL = (0, mF.c)(NF.Y),
          bL = new sF.b;
        let vL = !1;
        const QL = new ZL((() => FF.bodies())),
          ML = () => {
            GL.reset(), eL.reset(), bL.release(), QL.release(), (0, UL.f)(!1), XF.release(), oF.cancel(), (0, VL.h)(!1), lF.cancel(), zF.release(), kF.release(), DF.release(), JF()
          },
          wL = function() {
            let EF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ML(), CL = !1, EF || (OF = !1, yF = AL, Object.assign(LF, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), FF.stopMoving())
          };
        let aL = !1;
        const RL = function(EF, ZF, uF) {
            let rF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, KF.i)()) return void(aL || (aL = !0, OF = !1, FF.stopMoving()));
            aL = !1;
            const AF = (0, HF.h)(),
              CF = ((FF, LF) => {
                const yF = (0, NF.l)(FF, LF),
                  EF = Math.min(1, Math.hypot(yF.x, yF.y));
                return {
                  magnitude: EF,
                  speed: Math.min(1, EF / .8),
                  headingOffset: 0 === EF ? 0 : Math.atan2(yF.x, -yF.y),
                  x: yF.x,
                  y: yF.y
                }
              })(ZF, AF.moveDeadzone),
              JF = (0, pF.e)("sprint");
            yF = ((FF, LF) => {
              let {
                sprintPressed: yF,
                magnitude: EF,
                autoSprint: VF,
                nowMs: UF
              } = LF;
              const ZF = yF ? UF : FF.latchedAtMs,
                pF = (FF => {
                  let {
                    running: LF,
                    magnitude: yF,
                    sprintPressed: EF,
                    autoSprint: VF
                  } = FF;
                  return !(yF < .5) && (!!EF || !!(VF && yF >= .9) || LF)
                })({
                  running: FF.running,
                  magnitude: EF,
                  sprintPressed: UF - ZF <= 1e3,
                  autoSprint: VF
                });
              return {
                running: pF,
                latchedAtMs: pF ? -1 / 0 : ZF
              }
            })(yF, {
              sprintPressed: EF.wasPressed(JF),
              magnitude: CF.magnitude,
              autoSprint: AF.autoSprint,
              nowMs: uF
            }), LF.running = yF.running, LF.sprintHeld = EF.isHeld(JF), LF.x = CF.x, LF.y = CF.y, LF.magnitude = CF.speed, LF.headingOffset = CF.headingOffset, CF.magnitude > 0 && (!OF || uF - uL >= 1e3) && (uL = uF, VF.j.Hr("stickMoved")), OF = CF.magnitude > 0;
            const GF = (0, pF.e)("jump");
            if (LF.jumpHeld = EF.isHeld(GF), LF.jumpPressed = EF.wasPressed(GF), LF.jumpPressed && FF.bodies().jumpDown(), rF) return void FF.move(LF, null);
            const eF = (0, pF.e)("sneak"),
              bF = UF.filter({
                sneakHeld: EF.isHeld(eF),
                sneakPressed: EF.wasPressed(eF),
                sneakTogglePressed: QL.update(EF, (0, pF.e)("sneakToggle"), uF, HL(), FF.zoomAllowed())
              }, uF);
            FF.move(LF, {
              ...bF,
              mode: AF.sneakMode
            })
          },
          qL = (FF, LF) => {
            const yF = (0, pF.e)("chat");
            if ("off" === (0, HF.h)().quickChat) return void(FF.wasPressed(yF) && (uF.d.consumeButton(yF), VF.j.Hr(xF.d)));
            const EF = kF.update(FF.wasPressed(yF), FF.isHeld(yF), LF, HL());
            "tap" === EF || "hold" === EF && null === (0, cF.d)() ? VF.j.Hr(xF.d) : "hold" === EF && (uF.d.consumeButton(yF), VF.j.Hr(MF.m))
          },
          gL = (LF, yF) => {
            ((FF, LF) => {
              const yF = (0, hF.d)(),
                EF = (0, pF.e)("emoteWheel");
              if ("wheel" === (0, HF.h)().emoteButton) return FF.wasPressed(EF) && (uF.d.consumeButton(EF), VF.j.Hr("requestEmoteWheelPadOpen", !0)), (0, hF.d)() !== yF;
              const UF = DF.update(FF.wasPressed(EF), FF.isHeld(EF), LF, HL());
              return "tap" === UF ? VF.j.Hr("requestEmoteRepeatLast") : "hold" === UF && (uF.d.consumeButton(EF), VF.j.Hr("requestEmoteWheelPadOpen", !1)), (0, hF.d)() !== yF
            })(LF, yF) || qL(LF, yF), LF.wasPressed((0, pF.e)("inventory")) && (uF.d.consumeButton((0, pF.e)("inventory")), (0, nF.I)(NL(), "inventory", FF.hasFullInventory())), LF.wasPressed((0, pF.e)("pause")) && (uF.d.consumeButton((0, pF.e)("pause")), (0, IF.g)(NL())), LF.wasPressed((0, pF.e)("leaderboard")) && !(0, GF.f)() && (uF.d.consumeButton((0, pF.e)("leaderboard")), ((FF, LF) => {
              if ("shop" === (0, dF.b)()) return VF.j.Hr(FL.h), void(0, nF.N)(FF, TF.m.SHOP, !0);
              (0, nF.R)(FF, LF, (0, iF.r)())
            })(NL(), FF.hasLobbyTab()))
          },
          fL = (LF, yF) => {
            const EF = FF.bodies();
            ((LF, yF) => {
              const EF = (0, pF.e)("attack"),
                VF = LF.wasPressed(EF);
              VF && !oF.isLatched() && (fF = FF.targetsBlock()), oF.update(VF, LF.isHeld(EF), yF, "toggle" === (0, HF.h)().attackMode), oF.isLatched() && fF ? tF.update(FF.targetsBlock(), yF) && oF.unlatch() : tF.reset(), (0, VL.h)(oF.isLatched())
            })(LF, yF), lF.update(LF.wasPressed((0, pF.e)("use")), LF.isHeld((0, pF.e)("use")), yF, !1), GL.update(LF.isHeld((0, pF.e)("hotbarPrevious")), yF) && FF.scrollHotbar(-1), eL.update(LF.isHeld((0, pF.e)("hotbarNext")), yF) && FF.scrollHotbar(1), ((LF, yF, EF) => {
              const VF = (0, pF.e)("perspective"),
                UF = (0, pF.e)("pickBlock"),
                ZF = FF.pickBlockAllowed();
              (0, UL.f)(ZF && !vL && FF.targetsBlock());
              const uF = () => {
                yF.pickBlock() && (vL = !0, (0, UL.f)(!1))
              };
              if (!ZF || UF !== VF) return bL.release(), LF.wasPressed(VF) && yF.swapCameraZoom(), void(ZF && LF.wasPressed(UF) && uF());
              const HF = bL.update(LF.wasPressed(UF), LF.isHeld(UF), EF, HL());
              "tap" === HF ? uF() : "hold" === HF && yF.swapCameraZoom()
            })(LF, EF, yF), ((LF, yF, EF) => {
              const VF = (0, pF.e)("drop");
              if (LF.wasPressed(VF)) {
                yF.dropItem(!1);
                const FF = (0, HF.h)();
                "off" !== FF.buttonRepeat && (rF = EF, AF = pL.c[FF.tapHoldTime].dropStackMs, (0, EL.e)(AF))
              }
              null !== rF && (!LF.isHeld(VF) || FF.selectedSlotEmpty() ? JF() : EF - rF >= AF && (JF(), yF.dropItem(!0)))
            })(LF, EF, yF), zF.update(EF, LF, yF, HL()), gL(LF, yF)
          },
          tL = uF.d.register({
            name: "gameplay",
            isActive: () => {
              const LF = OF && "keyboardMouse" === PF.b.get("activeInputDevice") && !(0, WF.G)(),
                yF = (0, WF.j)() ? [qF] : [];
              return ((0, WF.j)() || LF) && (0, QF.f)(yF) && FF.hasPlayer()
            },
            onFrame: FF => {
              const LF = performance.now(),
                yF = (0, HF.h)(),
                VF = ((FF, LF) => LF ? {
                  ...FF,
                  isHeld: yF => yF !== LF && FF.isHeld(yF),
                  wasPressed: yF => yF !== LF && FF.wasPressed(yF),
                  wasReleased: yF => yF !== LF && FF.wasReleased(yF),
                  value: yF => yF === LF ? 0 : FF.value(yF)
                } : FF)(FF, ((FF, LF, yF) => yF && FF.gyroAiming && "button" === FF.gyroActivation && FF.gyroButton !== LF ? FF.gyroButton : null)(yF, (0, pF.e)("pause"), (0, EF.e)().isSupported())),
                ZF = CF(VF, yF.swapSticks);
              return (0, WF.j)() ? (CL = !1, (0, QF.f)() ? (JL = !1, XF.update(ZF.look, yF, VF.isHeld((0, pF.e)("use"))), RL(VF, ZF.move, LF), void fL(VF, LF)) : (JL || (JL = !0, UF.lostToPadScreen(), wL()), void qL(VF, LF))) : (CL || (ML(), CL = !0), void RL(VF, ZF.move, LF))
            },
            onDeactivate: FF => {
              (0, WF.j)() && UF.lostToPadScreen(), wL(FF)
            },
            onPeekFrame: LF => {
              (0, WF.j)() && (0, QF.f)(RF) && FF.hasPlayer() ? RL(LF, CF(LF, (0, HF.h)().swapSticks).move, performance.now(), !0) : wL()
            }
          }),
          XL = (FF => {
            const LF = [(0, QF.n)(qF, (() => FF.hasPlayer() && FF.isPlayerDead())), (0, QF.n)("sleeping", (() => gF(eF.g))), (0, QF.n)("turnstile", (() => gF(vF.j))), (0, QF.n)("videoAd", bF.g), (0, QF.n)("replay", (() => (0, GF.f)() || FF.isReplayMode())), (0, QF.n)("freeCamera", (() => FF.isFreeCameraOn())), ...Object.entries(aF).map((FF => {
              let [LF, yF] = FF;
              return (0, QF.n)(LF, yF)
            }))];
            return () => {
              for (const FF of LF) FF()
            }
          })(FF),
          kL = (() => {
            const FF = VF.j.subscribe(YF.b, (FF => {
              !FF && (0, WF.j)() && "inGame" === PF.b.get("gameState") && VF.j.Hr("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              VF.j.unsubscribe(FF)
            }
          })();
        return () => {
          wL(), FF.uninstall(), (0, yL.f)(!1), (0, UL.f)(!1), VF.j.unsubscribe(ZF), VF.j.unsubscribe(BF), tL(), XL(), kL(), XF.uninstall()
        }
      };
    var JL = yF(2669),
      GL = yF(44048),
      eL = yF(7760),
      bL = yF(7739),
      vL = yF(44053),
      QL = yF(41917),
      ML = yF(7774),
      wL = yF(44124),
      aL = yF(4200),
      RL = yF(4293);
    const qL = FF => {
        const LF = ML.c.indexOf(FF);
        if (LF < 0) throw new Error(`No core action "${FF}"`);
        return LF
      },
      gL = qL("primary-fire"),
      fL = qL("alt-fire"),
      tL = qL("mid-fire"),
      XL = qL("jump"),
      kL = qL("ReloadGun"),
      PL = qL("SwapCameraZoom"),
      nL = qL("Zoom"),
      IL = qL("TouchAction1"),
      DL = {
        SpecialAction1: qL("SpecialAction1"),
        SpecialAction2: qL("SpecialAction2")
      },
      WL = (FF, LF) => {
        (0, aL.n)(eL.N.PadAction, FF, 0, 0, (0, aL.l)(LF, performance.now()))
      },
      KL = FF => {
        WL(FF, GL.kd.Down)
      },
      cL = FF => {
        WL(FF, 0)
      },
      mL = FF => {
        KL(FF), cL(FF)
      },
      hL = () => {
        const FF = (0, QL.h)();
        return null !== FF && void 0 !== FF && FF.isCoreRunning ? FF : null
      },
      zL = FF => GL.v.playerFlags(FF.api.apiView, 0),
      BL = FF => null !== FF && GL.v.targetBlockId(FF.api.apiView, 0) !== GL.Xc,
      oL = () => {
        const FF = (0, EF.e)(),
          LF = new rF;
        let yF = !1;
        const VF = (FF, LF) => {
            (0, aL.n)(eL.N.PadLook, GL.qd.Rate, FF, LF, 0)
          },
          UF = () => {
            yF = !1, LF.reset(), VF(0, 0)
          };
        return {
          update: (EF, UF, ZF) => {
            yF || (FF.discardPending(), yF = !0);
            const pF = AF(LF, EF, UF, ZF, performance.now());
            VF(pF.yawRadPerSec, pF.pitchRadPerSec);
            const uF = FF.drainLookDelta();
            0 === uF.rK && 0 === uF.GK || (0, aL.n)(eL.N.PadLook, GL.qd.Gyro, uF.rK, uF.GK, 0)
          },
          release: UF,
          uninstall: UF
        }
      },
      sL = () => {
        const FF = hL();
        return null !== FF && 0 !== (zL(FF) & GL.xd.PadSneakToggled)
      },
      SL = () => {
        const FF = (FF => {
          const LF = FF => function() {
            return (0, wL.c)(), FF(...arguments)
          };
          return {
            primaryFireDown: LF((FF => (WL(gL, GL.kd.Down | (FF ? GL.kd.Repeat : 0)), 0))),
            primaryFireUp: LF((() => {
              cL(gL)
            })),
            altFireDown: LF((() => (KL(fL), 0))),
            altFireUp: LF((() => {
              cL(fL)
            })),
            jumpDown: LF((() => {
              mL(XL)
            })),
            specialActionDown: LF((FF => {
              KL(DL[FF])
            })),
            specialActionUp: LF((FF => {
              cL(DL[FF])
            })),
            reloadGun: LF((() => {
              mL(kL)
            })),
            dropItem: LF((FF => {
              WL(GL.ld.Drop, GL.kd.Down | (FF ? GL.kd.Stack : 0))
            })),
            swapCameraZoom: LF((() => {
              mL(PL)
            })),
            zoom: LF((FF => {
              FF ? KL(nL) : cL(nL)
            })),
            pickBlock: LF((() => (mL(tL), BL(FF()))))
          }
        })(hL);
        let LF = !1,
          yF = null;
        const EF = () => {
          var FF;
          null === (FF = yF) || void 0 === FF || FF(), yF = null
        };
        return {
          bodies: () => FF,
          look: oL(),
          move: (FF, yF) => {
            var VF;
            EF();
            const {
              bits: UF,
              flips: ZF
            } = (FF => {
              if (null === FF) return {
                bits: GL.md.Peek,
                flips: 0
              };
              const LF = FF.sneakHeld ? GL.md.SneakHeld : 0;
              return "hold" === FF.mode ? {
                bits: LF | GL.md.SneakHoldMode,
                flips: FF.sneakTogglePressed ? 1 : 0
              } : {
                bits: LF,
                flips: FF.sneakPressed || FF.sneakTogglePressed ? 1 : 0
              }
            })(yF);
            null !== (VF = hL()) && void 0 !== VF && VF.padMove(FF.x, FF.y, FF.magnitude, FF.headingOffset, (FF => GL.md.Active | (FF.jumpHeld ? GL.md.JumpHeld : 0) | (FF.jumpPressed ? GL.md.JumpPressed : 0) | (FF.running ? GL.md.Running : 0) | (FF.sprintHeld ? GL.md.SprintHeld : 0))(FF) | UF, ZF) && (LF = !0), (0, yL.f)(sL())
          },
          stopMoving: () => {
            var FF;
            LF && (LF = !(null !== (FF = hL()) && void 0 !== FF && FF.padMove(0, 0, 0, 0, 0, 0)), EF(), yF = (0, bL.C)((() => {
              EF(), (0, yL.f)(sL())
            })))
          },
          uninstall: EF,
          deviceChanged: FF => {
            var yF;
            "touch" === FF ? ((0, yL.f)(!1), null !== (yF = hL()) && void 0 !== yF && yF.padMove(0, 0, 0, 0, GL.md.EndToggle, 0) && (LF = !1)) : "gamepad" === FF && (0, yL.f)(sL())
          },
          hasPlayer: () => null !== hL(),
          isPlayerDead: () => {
            var FF;
            return !1 === (null === (FF = hL()) || void 0 === FF ? void 0 : FF.localPlayerAlive())
          },
          isReplayMode: () => {
            const FF = hL();
            return null !== FF && 0 !== (zL(FF) & GL.xd.Replay)
          },
          isFreeCameraOn: () => {
            const FF = hL();
            return null !== FF && 0 !== (zL(FF) & GL.xd.FreeCam)
          },
          targetsBlock: () => BL(hL()),
          selectedSlotEmpty: () => {
            var FF;
            return !(null !== (FF = hL()) && void 0 !== FF && FF.items.held())
          },
          pickBlockAllowed: () => !!JL.c.get("creative") && !!JL.c.get("canPickBlocks"),
          zoomAllowed: () => !!JL.c.get("canUseZoomKey"),
          scrollHotbar: FF => {
            WL(GL.ld.Hotbar, GL.kd.Down | (FF > 0 ? GL.kd.Next : 0))
          },
          hasFullInventory: vL.k,
          hasLobbyTab: () => (0, RL.e)({
            lobbyLeaderboardInfo: JL.c.get("lobbyLeaderboardInfo"),
            lobbyManage: JL.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var FF, LF, yF, EF;
            const VF = hL();
            return {
              holdingGun: !1 !== (null === VF || void 0 === VF ? void 0 : VF.localPlayerAlive()) && "Gun" === (null === VF || void 0 === VF || null === (FF = VF.items.held()) || void 0 === FF || null === (LF = FF.typeObj) || void 0 === LF ? void 0 : LF.type),
              customButtons: null !== (yF = JL.c.get("customButtons")) && void 0 !== yF ? yF : null,
              touchscreenActionButton: null !== (EF = JL.c.get("touchscreenActionButton")) && void 0 !== EF ? EF : null
            }
          },
          pressTouchButton: FF => {
            FF ? KL(IL) : cL(IL)
          }
        }
      },
      lL = () => {
        const FF = CL(SL()),
          LF = (() => {
            let FF = null,
              LF = !1,
              yF = !1;
            return uF.d.register({
              name: "wheel",
              isActive: () => null !== tF(),
              peek: () => {
                const FF = tF();
                return FF && XF(FF) ? null : {
                  over: "gameplay",
                  stick: (0, HF.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: EF => {
                var VF;
                const UF = tF();
                if (!UF) return;
                if (null !== (0, QF.d)([...RF, ...null !== (VF = UF.keptOpenBy) && void 0 !== VF ? VF : []])) return void UF.close();
                const NF = UF.openButton(),
                  rF = CF(EF.frame, (0, HF.h)().swapSticks),
                  AF = XF(UF) ? rF.move : rF.look;
                FF !== UF ? (FF = UF, LF = !kF(EF, NF) || Math.hypot(AF.x, AF.y) >= ZF.D, yF = !1) : yF && (yF = !1, kF(EF, NF) && (LF = !1)), UF.aim(AF);
                const JF = (0, pF.e)("menuConfirm"),
                  GF = (0, pF.e)("menuBack");
                return EF.wasPressed(GF) ? (uF.d.consumeButton(GF), void UF.close()) : EF.wasPressed(JF) || EF.wasPressed(NF) ? (uF.d.consumeButton(JF), uF.d.consumeButton(NF), void UF.commit(!1)) : void(LF && kF(EF, NF) && (LF = !1, UF.commit(!0)))
              },
              onDeactivate: () => {
                yF = null !== FF && tF() === FF, yF || (FF = null, LF = !1)
              }
            })
          })(),
          yF = null;
        return () => {
          FF(), LF(), null === yF || void 0 === yF || yF()
        }
      }
  },
  44124: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      e: () => UF,
      i: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF) {
      EF === FF && (EF = null)
    }

    function ZF() {
      var FF;
      null === (FF = EF) || void 0 === FF || FF()
    }
  },
  44061: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => WF,
      E: () => tF,
      G: () => gF,
      I: () => RF,
      L: () => kF,
      N: () => MF,
      O: () => wF,
      S: () => eF,
      V: () => fF,
      X: () => nF,
      Y: () => JF,
      Z: () => cF,
      _: () => vF,
      ab: () => bF,
      cb: () => QF,
      d: () => VF,
      db: () => aF,
      f: () => DF,
      i: () => IF,
      m: () => PF,
      q: () => CF,
      r: () => GF,
      u: () => XF,
      x: () => KF,
      z: () => qF
    });
    var EF = yF(3860);
    const VF = {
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

    function UF(FF, LF) {
      return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => LF(FF))) : FF : Array.from(FF, (FF => LF(FF)))
    }

    function ZF(FF) {
      if ("string" !== typeof FF) return FF;
      for (let LF = 0; LF < FF.length; LF++) {
        const yF = FF.charCodeAt(LF);
        if (yF >= 55296 && yF <= 57343) return uF.decode(pF.encode(FF))
      }
      return FF
    }
    const pF = new TextEncoder,
      uF = new TextDecoder;

    function HF(FF) {
      return FF
    }
    let NF;

    function rF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [ZF(FF.policy), ZF(FF.kp)]
    }

    function AF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [UF(FF.kL, HF), UF(FF.Zp, HF)]
    }

    function CF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.xN), ZF(LF.TN)];
      var LF
    }

    function JF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.id, LF.accepted];
      var LF
    }

    function GF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.sL, ZF(LF.lL), LF.OL, ZF(LF.xL), LF.Fy, LF.Ly, LF.Fr, ZF(LF.Lr), ZF(LF.yr)];
      var LF
    }

    function eF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.pp, HF), LF.Hp];
      var LF
    }

    function bF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.lN, (FF => ZF(FF))), ZF(LF.ON), LF.jN];
      var LF
    }

    function vF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.Gu, HF), ZF(LF.eu), ZF(LF.bu), LF.vu];
      var LF
    }

    function QF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.SF), ZF(LF.lF)];
      var LF
    }

    function MF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.ur)];
      var LF
    }

    function wF(FF) {
      return ZF(FF)
    }

    function aF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.Pp), ZF(LF.np), ZF(LF.policy), ZF(LF.kp), UF(LF.Ip, (FF => ZF(FF)))];
      var LF
    }

    function RF(FF) {
      return rF(FF)
    }

    function qF(FF) {
      return rF(FF)
    }

    function gF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.wZ)];
      var LF
    }

    function fF(FF) {
      return FF
    }

    function tF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.SZ), ZF(LF.lZ)];
      var LF
    }

    function XF(FF) {
      return ZF(FF)
    }

    function kF(FF) {
      return AF(FF)
    }

    function PF(FF) {
      return AF(FF)
    }

    function nF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.jp)];
      var LF
    }

    function IF(FF) {
      return (NF ??= (0, EF.f)().map((FF => FF.name)), NF).map((LF => {
        return "string" === typeof(yF = FF[LF]) ? ZF(yF) : UF(yF, HF);
        var yF
      }))
    }

    function DF(FF) {
      return ZF(FF)
    }

    function WF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.Qu), ZF(LF.Mu)];
      var LF
    }

    function KF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.qp), LF.accepted, LF.gp];
      var LF
    }

    function cF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.Ep, LF.Vp, LF.Up];
      var LF
    }
  },
  42751: (FF, LF, yF) => {
    function EF(FF) {
      return FF.includes("Leaf Bed")
    }

    function VF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !EF(FF)
    }

    function UF(FF) {
      return FF.includes(" Strongbed")
    }

    function ZF(FF) {
      return EF(FF) || VF(FF) || UF(FF)
    }
    yF.d(LF, {
      d: () => ZF,
      e: () => EF,
      h: () => UF,
      l: () => VF
    })
  },
  42747: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(42751),
      VF = yF(9693);
    let UF = null;

    function ZF() {
      if (null !== UF) return UF;
      const FF = [],
        LF = [],
        yF = [],
        ZF = [];
      for (const UF of Object.keys(VF.m))(0, EF.e)(UF) ? FF.push(UF) : (0, EF.l)(UF) && LF.push(UF), (0, EF.h)(UF) && yF.push(UF), (UF.includes(" Bed Head") || UF.includes(" Strongbed Head")) && ZF.push(UF);
      return UF = {
        leafBeds: FF,
        woolBeds: LF,
        strongBeds: yF,
        beds: [...FF, ...LF, ...yF],
        bedHeads: ZF
      }, UF
    }
    const pF = {
      get leafBeds() {
        return ZF().leafBeds
      },
      get woolBeds() {
        return ZF().woolBeds
      },
      get strongBeds() {
        return ZF().strongBeds
      },
      get beds() {
        return ZF().beds
      },
      get bedHeads() {
        return ZF().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42738: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      g: () => VF,
      h: () => uF,
      i: () => UF,
      k: () => HF,
      n: () => EF,
      p: () => pF
    });
    let EF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      VF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      UF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      ZF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      pF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      uF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    EF.DEFAULT, EF.BOAT, VF.SPEED, EF.GLIDER, UF.DIAMOND, EF.BALLOON, ZF.BLACK, EF.SLEEPING, pF.ROTATION_4, EF.RIDING_MOB, EF.CAR, uF.MOONSTONE_MINING_DRILL, EF.HOVERCRAFT;
    let HF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
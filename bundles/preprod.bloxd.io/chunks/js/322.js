export const id = 322;
export const ids = [322];
export const modules = {
  42227: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => yE,
      e: () => TE
    });
    var uE = XE(3969),
      OE = XE(1979),
      pE = XE(86),
      lE = XE(42235),
      UE = XE(3933),
      DE = XE(1649),
      qE = XE(2630),
      CE = XE(2599),
      IE = XE(1991),
      cE = XE(1530),
      LE = XE(42244),
      ME = XE(1392),
      eE = XE.n(ME),
      AE = XE(1806),
      PE = XE(1897),
      oE = XE(1623),
      JE = XE(1412);
    const TE = "SleepingOverlay";

    function yE() {
      const {
        t: EE
      } = (0, cE.F)(), [mE, XE] = (0, pE.useState)(!1), [ME, yE] = (0, pE.useState)(null), [HE, hE] = (0, pE.useState)(1), [jE, zE] = (0, pE.useState)(!1), [QE, SE] = (0, pE.useState)(!1), iE = (0, pE.useRef)(0), sE = (0, pE.useRef)(!1), RE = (0, pE.useRef)(!1), BE = (0, pE.useRef)(), fE = (0, pE.useRef)(null);

      function KE() {
        const EE = null !== ME && void 0 !== ME ? ME : "Rested Speed";
        qE.gameBridge.send("wakeUp", QE ? EE : null), fE.current = null, XE(!1), yE(null), hE(1), zE(!1), SE(!1)
      }

      function gE() {
        return !jE && (KE(), !0)
      }
      return (0, OE.c)("PlayerPhysicsTypeUpdate", (EE => {
        EE !== fE.current && (fE.current = EE, EE === lE.q.SLEEPING ? (RE.current || (iE.current = qE.gameBridge.lookup("cameraZoom", null), RE.current = !0), sE.current = !0, qE.gameBridge.send("setCameraZoom", 3), XE(!0), hE(function() {
          for (const EE of qE.gameBridge.lookup("blocksStandingOn", null)) {
            if (LE.b.leafBeds.includes(EE)) return console.log(`Found leaf bed: ${EE}`), 1;
            if (LE.b.woolBeds.includes(EE)) return console.log(`Found woold bed: ${EE}`), 2;
            if (LE.b.strongBeds.includes(EE)) return console.log(`Found strong bed ${EE}`), 3
          }
          return 1
        }())) : (RE.current = !1, XE(!1), yE(null), hE(1)))
      })), (0, pE.useEffect)((() => () => {
        (0, DE.p)(TE)
      }), []), (0, pE.useEffect)((() => {
        mE ? (0, DE.t)(TE) : ((0, DE.p)(TE), sE.current && (qE.gameBridge.send("setCameraZoom", iE.current), sE.current = !1))
      }), [mE]), (0, oE.q)("overlay", BE, gE, mE), (0, JE.jsx)(uE.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: mE,
        timeout: 300,
        nodeRef: BE,
        unmountOnExit: !0,
        children: (0, JE.jsx)("div", {
          ref: BE,
          onClick: EE => {
            gE() && EE.stopPropagation()
          },
          children: (0, JE.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, JE.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: UE.k.map((mE => (0, JE.jsxs)(bE, {
                restedEffect: mE,
                YC: ME,
                setChosenRestedEffect: yE,
                children: [(0, JE.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, JE.jsx)(CE.c, {
                    text: [{
                      icon: mE
                    }]
                  }), UE.i[mE].shortName]
                }), (0, JE.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: EE(UE.i[mE].description, {
                    time: UE.i[mE].effectLevelDurations[HE] / 6e4
                  })
                })]
              }, mE)))
            }), (0, JE.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, JE.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, JE.jsxs)(IE.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: EE => {
                  QE ? KE() : (zE(!0), (0, AE.hb)((() => {
                    zE(!1), SE(!0)
                  }), !0)), EE.stopPropagation()
                },
                loading: jE,
                children: [!QE && (0, JE.jsxs)(JE.Fragment, {
                  children: [(0, JE.jsx)(PE.d, {
                    name: "film"
                  }), " ", EE("classicGame:watchAdToGetRestedPerk")]
                }), QE && EE("classicGame:wakeUp")]
              }), (0, JE.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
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
    const bE = (0, pE.memo)((function(EE) {
      let {
        children: mE,
        restedEffect: XE,
        YC: uE,
        setChosenRestedEffect: OE
      } = EE;
      return XE === uE ? (0, JE.jsx)(IE.o, {
        onClick: EE => {
          EE.stopPropagation()
        },
        children: mE
      }) : (0, JE.jsx)(IE.j, {
        onClick: EE => {
          OE(XE), EE.stopPropagation()
        },
        children: mE
      })
    }))
  },
  43520: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startWasmPadGameplay: () => Ym
    });
    var uE = XE(12746);
    var OE = XE(33),
      pE = XE(12636),
      lE = XE(12642),
      UE = XE(11997),
      DE = XE(12033),
      qE = XE(12011),
      CE = XE(11971);
    class IE {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(EE, mE, XE) {
        const uE = (0, CE.g)(EE, mE.lookDeadzone);
        if (Math.hypot(uE.x, uE.y) < .9 || Math.abs(uE.x) < Math.abs(uE.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = XE);
        const OE = (pE = mE.lookSensitivityX, Math.min(1, 100 / pE));
        var pE;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (XE - this.fullTiltSinceMs - 250 * OE) / (200 * OE)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const cE = (EE, mE, XE, uE, OE) => {
        let pE = 1;
        return "boost" === XE.lookCurve ? pE = EE.update(mE, XE, OE) : EE.reset(),
          function(EE, mE) {
            let {
              yawBoost: XE = 1,
              aiming: uE = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const OE = (0, CE.f)((0, CE.g)(EE, mE.lookDeadzone), mE.lookCurve),
              pE = 220 * Math.PI / 180,
              lE = uE ? mE.aimLookSensitivity / 100 : 1,
              UE = mE.lookSensitivityX / 100 * lE,
              DE = mE.lookSensitivityY / 100 * lE;
            return {
              yawRadPerSec: OE.x * pE * UE * XE * (mE.invertLookX ? -1 : 1),
              pitchRadPerSec: OE.y * pE * .7 * DE * (mE.invertLookY ? -1 : 1)
            }
          }(mE, XE, {
            yawBoost: pE,
            aiming: uE
          })
      },
      LE = (EE, mE) => mE ? {
        move: EE.rightStick,
        look: EE.leftStick
      } : {
        move: EE.leftStick,
        look: EE.rightStick
      };
    var ME = XE(1649),
      eE = XE(6635),
      AE = XE(42227),
      PE = XE(2361),
      oE = XE(1524),
      JE = XE(12044),
      TE = XE(12525),
      yE = XE(12667);
    const bE = {
        emoteWheel: pE.e,
        quickChatWheel: TE.d,
        actionWheel: yE.s
      },
      HE = Object.keys(bE),
      hE = "dead",
      jE = EE => (0, ME.o)().includes(EE),
      zE = [{
        isOpen: pE.i,
        openButton: () => (0, UE.g)("emoteWheel"),
        aim: EE => {
          OE.n.DI("emoteWheelPadAim", EE)
        },
        commit: EE => {
          OE.n.DI("requestEmoteWheelPadCommit", EE)
        },
        close: () => {
          OE.n.DI("requestEmoteWheelClose")
        }
      }, {
        isOpen: TE.d,
        openButton: () => (0, UE.g)("chat"),
        aim: EE => {
          OE.n.DI(TE.f, EE)
        },
        commit: EE => {
          OE.n.DI(TE.l, EE)
        },
        close: () => {
          OE.n.DI(TE.i)
        },
        keptOpenBy: [hE]
      }, {
        isOpen: yE.s,
        openButton: () => (0, UE.g)("actionButton"),
        aim: EE => {
          OE.n.DI(yE.e, EE)
        },
        commit: EE => {
          OE.n.DI(yE.i, EE)
        },
        close: () => {
          OE.n.DI(yE.g)
        }
      }],
      QE = () => {
        var EE;
        return null !== (EE = zE.find((EE => EE.isOpen()))) && void 0 !== EE ? EE : null
      },
      SE = EE => (0, UE.E)(EE.openButton()),
      iE = (EE, mE) => !(0, CE.D)(EE.frame.values, mE);
    var sE = XE(25),
      RE = XE(2200),
      BE = XE(6655),
      fE = XE(12513),
      KE = XE(12041),
      gE = XE(1912),
      WE = XE(2312),
      xE = XE(12468),
      NE = XE(12658),
      FE = XE(2630),
      wE = XE(12564),
      GE = XE(12562),
      vE = XE(12517);
    class nE {
      constructor() {
        this.lostAtMs = null
      }
      update(EE, mE) {
        return EE ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= mE, mE - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class VE {
      constructor(EE, mE) {
        this.press = EE, this.release = mE, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(EE, mE, XE, uE) {
        if (EE && null === this.downAtMs) return this.downAtMs = XE, this.latched = uE, void(this.token = this.press(uE));
        null !== this.downAtMs && (this.latched ? EE && this.end() : !mE && XE - this.downAtMs >= 40 && this.end())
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
        const EE = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(EE)
      }
    }
    const YE = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      kE = EE => {
        let mE = null;
        const XE = new vE.b,
          uE = () => {
            mE && (((EE, mE, XE) => {
              switch (XE.kind) {
                case "reload":
                  return void mE.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void mE.specialActionUp(XE.action);
                case "customButton":
                  return void FE.gameBridge.send("pressCustomButton", {
                    id: XE.id,
                    down: !1
                  });
                case "touchButton":
                  EE.pressTouchButton(!1)
              }
            })(EE, mE.bodies, mE.action), mE = null)
          },
          pE = (XE, OE, pE, lE) => {
            uE(), mE = {
              action: OE,
              bodies: XE,
              heldBy: pE,
              atMs: lE
            }, ((EE, mE, XE) => {
              switch (XE.kind) {
                case "reload":
                  return mE.reloadGun(), void mE.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void mE.specialActionDown(XE.action);
                case "customButton":
                  return void FE.gameBridge.send("pressCustomButton", {
                    id: XE.id,
                    down: !0
                  });
                case "touchButton":
                  EE.pressTouchButton(!0)
              }
            })(EE, XE, OE)
          };
        return {
          update: (lE, qE, IE, cE) => {
            var LE;
            const ME = (0, wE.m)(EE.contextActionInputs()),
              eE = null !== (LE = ME[0]) && void 0 !== LE ? LE : YE;
            (0, GE.c)((0, wE.f)(eE) ? eE : null);
            const AE = (0, wE.d)(ME);
            (0, GE.e)(AE);
            const PE = (0, UE.g)("actionButton");
            if (AE) {
              const EE = XE.update(qE.wasPressed(PE), qE.isHeld(PE), IE, cE);
              "tap" === EE ? pE(lE, eE, [PE], IE) : "hold" === EE && (DE.e.consumeButton(PE), OE.n.DI(yE.m, ME))
            } else XE.release(), qE.wasPressed(PE) && pE(lE, eE, [PE], IE);
            mE && IE - mE.atMs >= 40 && !mE.heldBy.some((EE => (0, CE.D)(qE.frame.values, EE))) && uE()
          },
          pressPicked: (EE, mE) => {
            pE(EE, mE, [(0, UE.g)("menuConfirm"), (0, UE.g)("actionButton")], performance.now())
          },
          release: () => {
            XE.release(), uE(), (0, GE.c)(null), (0, GE.e)(!1)
          }
        }
      };
    var rE = XE(11968);
    var ZE = XE(12580),
      dE = XE(452),
      aE = XE(4274),
      tE = XE(12028),
      Em = XE(12742);
    class mm {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(EE, mE) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = mE, this.graceEndsMs = mE + 500);
        const XE = mE < this.graceEndsMs;
        return XE && (EE.sneakPressed || EE.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, mE + 300))), EE.sneakHeld ? XE && EE.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: EE.sneakHeld && !this.ignoringHeld,
          sneakPressed: EE.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: EE.sneakTogglePressed && !XE
        }
      }
    }
    var Xm = XE(12720),
      um = XE(12583),
      Om = XE(12592),
      pm = XE(12597);
    class lm {
      constructor(EE) {
        this.bodies = EE, this.gesture = new vE.b, this.zoomBodies = null
      }
      update(EE, mE, XE, uE, OE) {
        if (!OE) return this.release(), EE.wasPressed(mE);
        if (null !== this.zoomBodies) return EE.isHeld(mE) || this.endZoom(), !1;
        const pE = this.gesture.update(EE.wasPressed(mE), EE.isHeld(mE), XE, uE);
        return "hold" === pE && EE.isHeld(mE) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === pE
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var EE;
        null === (EE = this.zoomBodies) || void 0 === EE || EE.zoom(!1), this.zoomBodies = null
      }
    }
    var Um = XE(12477),
      Dm = XE(12535);
    const qm = () => Um.b[(0, qE.i)().tapHoldTime].wheelMs,
      Cm = () => ((0, fE.c)(), (0, Dm.c)("controllerMenuKey")),
      Im = (EE, mE, XE) => new VE((XE => {
        const uE = EE.bodies();
        return {
          bodies: uE,
          press: mE(uE, XE)
        }
      }), (EE => {
        let {
          bodies: mE,
          press: uE
        } = EE;
        XE(mE, uE)
      })),
      cm = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Lm = EE => {
        const mE = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let XE = cm;
        const pE = new mm,
          lE = OE.n.subscribe("appManagerUpdated|activeInputDevice", (mE => {
            EE.deviceChanged(mE)
          }));
        let IE = null,
          cE = 0;
        const ME = () => {
          IE = null, (0, um.c)(null)
        };
        let zE = !1;
        const QE = new nE,
          SE = EE.look,
          iE = new vE.b,
          fE = new vE.b,
          FE = kE(EE),
          wE = OE.n.subscribe(yE.p, (mE => {
            FE.pressPicked(EE.bodies(), mE)
          })),
          GE = Im(EE, ((EE, mE) => EE.primaryFireDown(!mE)), ((EE, mE) => {
            EE.primaryFireUp(mE)
          })),
          VE = Im(EE, (EE => EE.altFireDown()), ((EE, mE) => {
            EE.altFireUp(mE)
          }));
        let YE = !1,
          Dm = -1 / 0,
          Lm = !1,
          Mm = !1;
        const em = (0, xE.d)(CE.V),
          Am = (0, xE.d)(CE.V),
          Pm = new vE.b;
        let om = !1;
        const Jm = new lm((() => EE.bodies())),
          Tm = () => {
            em.reset(), Am.reset(), Pm.release(), Jm.release(), (0, pm.e)(!1), SE.release(), GE.cancel(), (0, Om.h)(!1), VE.cancel(), FE.release(), iE.release(), fE.release(), ME()
          },
          ym = function() {
            let uE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Tm(), Lm = !1, uE || (YE = !1, XE = cm, Object.assign(mE, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), EE.stopMoving())
          };
        let bm = !1;
        const Hm = function(uE, lE, DE) {
            let IE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, gE.h)()) return void(bm || (bm = !0, YE = !1, EE.stopMoving()));
            bm = !1;
            const cE = (0, qE.i)(),
              LE = ((EE, mE) => {
                const XE = (0, CE.g)(EE, mE),
                  uE = Math.min(1, Math.hypot(XE.x, XE.y));
                return {
                  magnitude: uE,
                  speed: Math.min(1, uE / .8),
                  headingOffset: 0 === uE ? 0 : Math.atan2(XE.x, -XE.y),
                  x: XE.x,
                  y: XE.y
                }
              })(lE, cE.moveDeadzone),
              ME = (0, UE.g)("sprint");
            XE = ((EE, mE) => {
              let {
                sprintPressed: XE,
                magnitude: uE,
                autoSprint: OE,
                nowMs: pE
              } = mE;
              const lE = XE ? pE : EE.latchedAtMs,
                UE = (EE => {
                  let {
                    running: mE,
                    magnitude: XE,
                    sprintPressed: uE,
                    autoSprint: OE
                  } = EE;
                  return !(XE < .5) && (!!uE || !!(OE && XE >= .9) || mE)
                })({
                  running: EE.running,
                  magnitude: uE,
                  sprintPressed: pE - lE <= 1e3,
                  autoSprint: OE
                });
              return {
                running: UE,
                latchedAtMs: UE ? -1 / 0 : lE
              }
            })(XE, {
              sprintPressed: uE.wasPressed(ME),
              magnitude: LE.magnitude,
              autoSprint: cE.autoSprint,
              nowMs: DE
            }), mE.running = XE.running, mE.sprintHeld = uE.isHeld(ME), mE.x = LE.x, mE.y = LE.y, mE.magnitude = LE.speed, mE.headingOffset = LE.headingOffset, LE.magnitude > 0 && (!YE || DE - Dm >= 1e3) && (Dm = DE, OE.n.DI("stickMoved")), YE = LE.magnitude > 0;
            const eE = (0, UE.g)("jump");
            if (mE.jumpHeld = uE.isHeld(eE), mE.jumpPressed = uE.wasPressed(eE), mE.jumpPressed && EE.bodies().jumpDown(), IE) return void EE.move(mE, null);
            const AE = (0, UE.g)("sneak"),
              PE = pE.filter({
                sneakHeld: uE.isHeld(AE),
                sneakPressed: uE.wasPressed(AE),
                sneakTogglePressed: Jm.update(uE, (0, UE.g)("sneakToggle"), DE, qm(), EE.zoomAllowed())
              }, DE);
            EE.move(mE, {
              ...PE,
              mode: cE.sneakMode
            })
          },
          hm = (EE, mE) => {
            const XE = (0, UE.g)("chat");
            if ("off" === (0, qE.i)().quickChat) return void(EE.wasPressed(XE) && (DE.e.consumeButton(XE), OE.n.DI(ZE.b)));
            const uE = iE.update(EE.wasPressed(XE), EE.isHeld(XE), mE, qm());
            "tap" === uE || "hold" === uE && null === (0, WE.c)() ? OE.n.DI(ZE.b) : "hold" === uE && (DE.e.consumeButton(XE), OE.n.DI(TE.o))
          },
          jm = (mE, XE) => {
            ((EE, mE) => {
              const XE = (0, NE.c)(),
                uE = (0, UE.g)("emoteWheel");
              if ("wheel" === (0, qE.i)().emoteButton) return EE.wasPressed(uE) && (DE.e.consumeButton(uE), OE.n.DI("requestEmoteWheelPadOpen", !0)), (0, NE.c)() !== XE;
              const pE = fE.update(EE.wasPressed(uE), EE.isHeld(uE), mE, qm());
              return "tap" === pE ? OE.n.DI("requestEmoteRepeatLast") : "hold" === pE && (DE.e.consumeButton(uE), OE.n.DI("requestEmoteWheelPadOpen", !1)), (0, NE.c)() !== XE
            })(mE, XE) || hm(mE, XE), mE.wasPressed((0, UE.g)("inventory")) && (DE.e.consumeButton((0, UE.g)("inventory")), (0, RE.O)(Cm(), "inventory", EE.hasFullInventory())), mE.wasPressed((0, UE.g)("pause")) && (DE.e.consumeButton((0, UE.g)("pause")), (0, BE.g)(Cm())), mE.wasPressed((0, UE.g)("leaderboard")) && !(0, eE.d)() && (DE.e.consumeButton((0, UE.g)("leaderboard")), ((EE, mE) => {
              if ("shop" === (0, tE.d)()) return OE.n.DI(Em.p), void(0, RE.T)(EE, dE.o.SHOP, !0);
              (0, RE.W)(EE, mE, (0, aE.w)())
            })(Cm(), EE.hasLobbyTab()))
          },
          zm = (mE, XE) => {
            const uE = EE.bodies();
            ((mE, XE) => {
              const uE = (0, UE.g)("attack"),
                OE = mE.wasPressed(uE);
              OE && !GE.isLatched() && (zE = EE.targetsBlock()), GE.update(OE, mE.isHeld(uE), XE, "toggle" === (0, qE.i)().attackMode), GE.isLatched() && zE ? QE.update(EE.targetsBlock(), XE) && GE.unlatch() : QE.reset(), (0, Om.h)(GE.isLatched())
            })(mE, XE), VE.update(mE.wasPressed((0, UE.g)("use")), mE.isHeld((0, UE.g)("use")), XE, !1), em.update(mE.isHeld((0, UE.g)("hotbarPrevious")), XE) && EE.scrollHotbar(-1), Am.update(mE.isHeld((0, UE.g)("hotbarNext")), XE) && EE.scrollHotbar(1), ((mE, XE, uE) => {
              const OE = (0, UE.g)("perspective"),
                pE = (0, UE.g)("pickBlock"),
                lE = EE.pickBlockAllowed();
              (0, pm.e)(lE && !om && EE.targetsBlock());
              const DE = () => {
                XE.pickBlock() && (om = !0, (0, pm.e)(!1))
              };
              if (!lE || pE !== OE) return Pm.release(), mE.wasPressed(OE) && XE.swapCameraZoom(), void(lE && mE.wasPressed(pE) && DE());
              const qE = Pm.update(mE.wasPressed(pE), mE.isHeld(pE), uE, qm());
              "tap" === qE ? DE() : "hold" === qE && XE.swapCameraZoom()
            })(mE, uE, XE), ((mE, XE, uE) => {
              const OE = (0, UE.g)("drop");
              if (mE.wasPressed(OE)) {
                XE.dropItem(!1);
                const EE = (0, qE.i)();
                "off" !== EE.buttonRepeat && (IE = uE, cE = Um.b[EE.tapHoldTime].dropStackMs, (0, um.c)(cE))
              }
              null !== IE && (!mE.isHeld(OE) || EE.selectedSlotEmpty() ? ME() : uE - IE >= cE && (ME(), XE.dropItem(!0)))
            })(mE, uE, XE), FE.update(uE, mE, XE, qm()), jm(mE, XE)
          },
          Qm = DE.e.register({
            name: "gameplay",
            isActive: () => {
              const mE = YE && "keyboardMouse" === sE.e.get("activeInputDevice") && !(0, KE.H)(),
                XE = (0, KE.m)() ? [hE] : [];
              return ((0, KE.m)() || mE) && (0, JE.d)(XE) && EE.hasPlayer()
            },
            onFrame: EE => {
              const mE = performance.now(),
                XE = (0, qE.i)(),
                OE = ((EE, mE) => mE ? {
                  ...EE,
                  isHeld: XE => XE !== mE && EE.isHeld(XE),
                  wasPressed: XE => XE !== mE && EE.wasPressed(XE),
                  wasReleased: XE => XE !== mE && EE.wasReleased(XE),
                  value: XE => XE === mE ? 0 : EE.value(XE)
                } : EE)(EE, ((EE, mE, XE) => XE && EE.gyroAiming && "button" === EE.gyroActivation && EE.gyroButton !== mE ? EE.gyroButton : null)(XE, (0, UE.g)("pause"), (0, uE.e)().isSupported())),
                lE = LE(OE, XE.swapSticks);
              return (0, KE.m)() ? (Lm = !1, (0, JE.d)() ? (Mm = !1, SE.update(lE.look, XE, OE.isHeld((0, UE.g)("use"))), Hm(OE, lE.move, mE), void zm(OE, mE)) : (Mm || (Mm = !0, pE.lostToPadScreen(), ym()), void hm(OE, mE))) : (Lm || (Tm(), Lm = !0), void Hm(OE, lE.move, mE))
            },
            onDeactivate: EE => {
              (0, KE.m)() && pE.lostToPadScreen(), ym(EE)
            },
            onPeekFrame: mE => {
              (0, KE.m)() && (0, JE.d)(HE) && EE.hasPlayer() ? Hm(mE, LE(mE, (0, qE.i)().swapSticks).move, performance.now(), !0) : ym()
            }
          }),
          Sm = (EE => {
            const mE = [(0, JE.j)(hE, (() => EE.hasPlayer() && EE.isPlayerDead())), (0, JE.j)("sleeping", (() => jE(AE.e))), (0, JE.j)("turnstile", (() => jE(oE.l))), (0, JE.j)("videoAd", PE.d), (0, JE.j)("replay", (() => (0, eE.d)() || EE.isReplayMode())), (0, JE.j)("freeCamera", (() => EE.isFreeCameraOn())), ...Object.entries(bE).map((EE => {
              let [mE, XE] = EE;
              return (0, JE.j)(mE, XE)
            }))];
            return () => {
              for (const EE of mE) EE()
            }
          })(EE),
          im = (() => {
            const EE = OE.n.subscribe(rE.c, (EE => {
              !EE && (0, KE.m)() && "inGame" === sE.e.get("gameState") && OE.n.DI("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              OE.n.unsubscribe(EE)
            }
          })();
        return () => {
          ym(), EE.uninstall(), (0, Xm.c)(!1), (0, pm.e)(!1), OE.n.unsubscribe(lE), OE.n.unsubscribe(wE), Qm(), Sm(), im(), SE.uninstall()
        }
      };
    var Mm = XE(2656),
      em = XE(43524),
      Am = XE(7849),
      Pm = XE(7832),
      om = XE(43531),
      Jm = XE(41428),
      Tm = XE(7861),
      ym = XE(43601),
      bm = XE(4221),
      Hm = XE(4300);
    const hm = EE => {
        const mE = Tm.d.indexOf(EE);
        if (mE < 0) throw new Error(`No core action "${EE}"`);
        return mE
      },
      jm = hm("primary-fire"),
      zm = hm("alt-fire"),
      Qm = hm("mid-fire"),
      Sm = hm("jump"),
      im = hm("ReloadGun"),
      sm = hm("SwapCameraZoom"),
      Rm = hm("Zoom"),
      Bm = hm("TouchAction1"),
      fm = {
        SpecialAction1: hm("SpecialAction1"),
        SpecialAction2: hm("SpecialAction2")
      },
      Km = (EE, mE) => {
        (0, bm.m)(Am.Z.PadAction, EE, 0, 0, (0, bm.j)(mE, performance.now()))
      },
      gm = EE => {
        Km(EE, em.Fd.Down)
      },
      Wm = EE => {
        Km(EE, 0)
      },
      xm = EE => {
        gm(EE), Wm(EE)
      },
      Nm = () => {
        const EE = (0, Jm.f)();
        return null !== EE && void 0 !== EE && EE.isCoreRunning ? EE : null
      },
      Fm = EE => em.s.playerFlags(EE.api.apiView, 0),
      wm = EE => null !== EE && em.s.targetBlockId(EE.api.apiView, 0) !== em.jd,
      Gm = () => {
        const EE = (0, uE.e)(),
          mE = new IE;
        let XE = !1;
        const OE = (EE, mE) => {
            (0, bm.m)(Am.Z.PadLook, em.Md.Rate, EE, mE, 0)
          },
          pE = () => {
            XE = !1, mE.reset(), OE(0, 0)
          };
        return {
          update: (uE, pE, lE) => {
            XE || (EE.discardPending(), XE = !0);
            const UE = cE(mE, uE, pE, lE, performance.now());
            OE(UE.yawRadPerSec, UE.pitchRadPerSec);
            const DE = EE.drainLookDelta();
            0 === DE.Gw && 0 === DE.mG || (0, bm.m)(Am.Z.PadLook, em.Md.Gyro, DE.Gw, DE.mG, 0)
          },
          release: pE,
          uninstall: pE
        }
      },
      nm = () => {
        const EE = Nm();
        return null !== EE && 0 !== (Fm(EE) & em.Qd.PadSneakToggled)
      },
      Vm = () => {
        const EE = (EE => {
          const mE = EE => function() {
            return (0, ym.e)(), EE(...arguments)
          };
          return {
            primaryFireDown: mE((EE => (Km(jm, em.Fd.Down | (EE ? em.Fd.Repeat : 0)), 0))),
            primaryFireUp: mE((() => {
              Wm(jm)
            })),
            altFireDown: mE((() => (gm(zm), 0))),
            altFireUp: mE((() => {
              Wm(zm)
            })),
            jumpDown: mE((() => {
              xm(Sm)
            })),
            specialActionDown: mE((EE => {
              gm(fm[EE])
            })),
            specialActionUp: mE((EE => {
              Wm(fm[EE])
            })),
            reloadGun: mE((() => {
              xm(im)
            })),
            dropItem: mE((EE => {
              Km(em.Hd.Drop, em.Fd.Down | (EE ? em.Fd.Stack : 0))
            })),
            swapCameraZoom: mE((() => {
              xm(sm)
            })),
            zoom: mE((EE => {
              EE ? gm(Rm) : Wm(Rm)
            })),
            pickBlock: mE((() => (xm(Qm), wm(EE()))))
          }
        })(Nm);
        let mE = !1,
          XE = null;
        const uE = () => {
          var EE;
          null === (EE = XE) || void 0 === EE || EE(), XE = null
        };
        return {
          bodies: () => EE,
          look: Gm(),
          move: (EE, XE) => {
            var OE;
            uE();
            const {
              bits: pE,
              flips: lE
            } = (EE => {
              if (null === EE) return {
                bits: em.Ld.Peek,
                flips: 0
              };
              const mE = EE.sneakHeld ? em.Ld.SneakHeld : 0;
              return "hold" === EE.mode ? {
                bits: mE | em.Ld.SneakHoldMode,
                flips: EE.sneakTogglePressed ? 1 : 0
              } : {
                bits: mE,
                flips: EE.sneakPressed || EE.sneakTogglePressed ? 1 : 0
              }
            })(XE);
            null !== (OE = Nm()) && void 0 !== OE && OE.padMove(EE.x, EE.y, EE.magnitude, EE.headingOffset, (EE => em.Ld.Active | (EE.jumpHeld ? em.Ld.JumpHeld : 0) | (EE.jumpPressed ? em.Ld.JumpPressed : 0) | (EE.running ? em.Ld.Running : 0) | (EE.sprintHeld ? em.Ld.SprintHeld : 0))(EE) | pE, lE) && (mE = !0), (0, Xm.c)(nm())
          },
          stopMoving: () => {
            var EE;
            mE && (mE = !(null !== (EE = Nm()) && void 0 !== EE && EE.padMove(0, 0, 0, 0, 0, 0)), uE(), XE = (0, Pm.x)((() => {
              uE(), (0, Xm.c)(nm())
            })))
          },
          uninstall: uE,
          deviceChanged: EE => {
            var XE;
            "touch" === EE ? ((0, Xm.c)(!1), null !== (XE = Nm()) && void 0 !== XE && XE.padMove(0, 0, 0, 0, em.Ld.EndToggle, 0) && (mE = !1)) : "gamepad" === EE && (0, Xm.c)(nm())
          },
          hasPlayer: () => null !== Nm(),
          isPlayerDead: () => {
            var EE;
            return !1 === (null === (EE = Nm()) || void 0 === EE ? void 0 : EE.localPlayerAlive())
          },
          isReplayMode: () => {
            const EE = Nm();
            return null !== EE && 0 !== (Fm(EE) & em.Qd.Replay)
          },
          isFreeCameraOn: () => {
            const EE = Nm();
            return null !== EE && 0 !== (Fm(EE) & em.Qd.FreeCam)
          },
          targetsBlock: () => wm(Nm()),
          selectedSlotEmpty: () => {
            var EE;
            return !(null !== (EE = Nm()) && void 0 !== EE && EE.items.held())
          },
          pickBlockAllowed: () => !!Mm.d.get("creative") && !!Mm.d.get("canPickBlocks"),
          zoomAllowed: () => !!Mm.d.get("canUseZoomKey"),
          scrollHotbar: EE => {
            Km(em.Hd.Hotbar, em.Fd.Down | (EE > 0 ? em.Fd.Next : 0))
          },
          hasFullInventory: om.l,
          hasLobbyTab: () => (0, Hm.c)({
            lobbyLeaderboardInfo: Mm.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Mm.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var EE, mE, XE, uE;
            const OE = Nm();
            return {
              holdingGun: !1 !== (null === OE || void 0 === OE ? void 0 : OE.localPlayerAlive()) && "Gun" === (null === OE || void 0 === OE || null === (EE = OE.items.held()) || void 0 === EE || null === (mE = EE.typeObj) || void 0 === mE ? void 0 : mE.type),
              customButtons: null !== (XE = Mm.d.get("customButtons")) && void 0 !== XE ? XE : null,
              touchscreenActionButton: null !== (uE = Mm.d.get("touchscreenActionButton")) && void 0 !== uE ? uE : null
            }
          },
          pressTouchButton: EE => {
            EE ? gm(Bm) : Wm(Bm)
          }
        }
      },
      Ym = () => {
        const EE = Lm(Vm()),
          mE = (() => {
            let EE = null,
              mE = !1,
              XE = !1;
            return DE.e.register({
              name: "wheel",
              isActive: () => null !== QE(),
              peek: () => {
                const EE = QE();
                return EE && SE(EE) ? null : {
                  over: "gameplay",
                  stick: (0, qE.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: uE => {
                var OE;
                const pE = QE();
                if (!pE) return;
                if (null !== (0, JE.b)([...HE, ...null !== (OE = pE.keptOpenBy) && void 0 !== OE ? OE : []])) return void pE.close();
                const CE = pE.openButton(),
                  IE = LE(uE.frame, (0, qE.i)().swapSticks),
                  cE = SE(pE) ? IE.move : IE.look;
                EE !== pE ? (EE = pE, mE = !iE(uE, CE) || Math.hypot(cE.x, cE.y) >= lE.B, XE = !1) : XE && (XE = !1, iE(uE, CE) && (mE = !1)), pE.aim(cE);
                const ME = (0, UE.g)("menuConfirm"),
                  eE = (0, UE.g)("menuBack");
                return uE.wasPressed(eE) ? (DE.e.consumeButton(eE), void pE.close()) : uE.wasPressed(ME) || uE.wasPressed(CE) ? (DE.e.consumeButton(ME), DE.e.consumeButton(CE), void pE.commit(!1)) : void(mE && iE(uE, CE) && (mE = !1, pE.commit(!0)))
              },
              onDeactivate: () => {
                XE = null !== EE && QE() === EE, XE || (EE = null, mE = !1)
              }
            })
          })(),
          XE = null;
        return () => {
          EE(), mE(), null === XE || void 0 === XE || XE()
        }
      }
  },
  43601: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => pE,
      i: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE) {
      uE === EE && (uE = null)
    }

    function lE() {
      var EE;
      null === (EE = uE) || void 0 === EE || EE()
    }
  },
  43536: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => RE,
      B: () => KE,
      E: () => QE,
      I: () => jE,
      M: () => HE,
      N: () => iE,
      R: () => TE,
      U: () => yE,
      X: () => AE,
      _: () => zE,
      d: () => OE,
      db: () => ME,
      g: () => fE,
      h: () => BE,
      hb: () => WE,
      k: () => sE,
      lb: () => oE,
      nb: () => PE,
      o: () => LE,
      p: () => eE,
      rb: () => JE,
      t: () => SE,
      tb: () => bE,
      w: () => gE,
      x: () => hE
    });
    var uE = XE(3893);
    const OE = {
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

    function pE(EE, mE) {
      return !ArrayBuffer.isView(EE) || EE instanceof DataView ? Array.isArray(EE) ? EE.map((EE => mE(EE))) : EE : Array.from(EE, (EE => mE(EE)))
    }

    function lE(EE) {
      if ("string" !== typeof EE) return EE;
      for (let mE = 0; mE < EE.length; mE++) {
        const XE = EE.charCodeAt(mE);
        if (XE >= 55296 && XE <= 57343) return DE.decode(UE.encode(EE))
      }
      return EE
    }
    const UE = new TextEncoder,
      DE = new TextDecoder;

    function qE(EE) {
      return EE
    }
    let CE;

    function IE(EE) {
      return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
    }

    function cE(EE) {
      return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
    }

    function LE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.iD), lE(mE.sD)];
      var mE
    }

    function ME(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.id, mE.accepted];
      var mE
    }

    function eE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.qE, lE(mE.CE), mE.IE, lE(mE.ME), mE.oE, mE.JE, mE.jC, lE(mE.zC), lE(mE.QC)];
      var mE
    }

    function AE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.JD, qE), mE.TD];
      var mE
    }

    function PE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.AD, (EE => lE(EE))), lE(mE.PD), mE.oD];
      var mE
    }

    function oE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.aC, qE), lE(mE.tC), lE(mE.EI), mE.mI];
      var mE
    }

    function JE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Vm), lE(mE.Ym)];
      var mE
    }

    function TE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.WC)];
      var mE
    }

    function yE(EE) {
      return lE(EE)
    }

    function bE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.rD), lE(mE.ZD), lE(mE.policy), lE(mE.dD), pE(mE.aD, (EE => lE(EE)))];
      var mE
    }

    function HE(EE) {
      return IE(EE)
    }

    function hE(EE) {
      return IE(EE)
    }

    function jE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.bC)];
      var mE
    }

    function zE(EE) {
      return EE
    }

    function QE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Cl), lE(mE.Il)];
      var mE
    }

    function SE(EE) {
      return lE(EE)
    }

    function iE(EE) {
      return cE(EE)
    }

    function sE(EE) {
      return cE(EE)
    }

    function RE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.YC)];
      var mE
    }

    function BE(EE) {
      return (CE ??= (0, uE.f)().map((EE => EE.name)), CE).map((mE => {
        return "string" === typeof(XE = EE[mE]) ? lE(XE) : pE(XE, qE);
        var XE
      }))
    }

    function fE(EE) {
      return lE(EE)
    }

    function KE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.mq), lE(mE.Xq)];
      var mE
    }

    function gE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.mC), mE.accepted, mE.XC];
      var mE
    }

    function WE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.fC, mE.KC, mE.gC];
      var mE
    }
  },
  42247: (EE, mE, XE) => {
    function uE(EE) {
      return EE.includes("Leaf Bed")
    }

    function OE(EE) {
      return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
    }

    function pE(EE) {
      return EE.includes(" Strongbed")
    }

    function lE(EE) {
      return uE(EE) || OE(EE) || pE(EE)
    }
    XE.d(mE, {
      d: () => lE,
      e: () => uE,
      g: () => pE,
      j: () => OE
    })
  },
  42244: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(42247),
      OE = XE(9704);
    let pE = null;

    function lE() {
      if (null !== pE) return pE;
      const EE = [],
        mE = [],
        XE = [],
        lE = [];
      for (const pE of Object.keys(OE.l))(0, uE.e)(pE) ? EE.push(pE) : (0, uE.j)(pE) && mE.push(pE), (0, uE.g)(pE) && XE.push(pE), (pE.includes(" Bed Head") || pE.includes(" Strongbed Head")) && lE.push(pE);
      return pE = {
        leafBeds: EE,
        woolBeds: mE,
        strongBeds: XE,
        beds: [...EE, ...mE, ...XE],
        bedHeads: lE
      }, pE
    }
    const UE = {
      get leafBeds() {
        return lE().leafBeds
      },
      get woolBeds() {
        return lE().woolBeds
      },
      get strongBeds() {
        return lE().strongBeds
      },
      get beds() {
        return lE().beds
      },
      get bedHeads() {
        return lE().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42235: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      f: () => OE,
      h: () => DE,
      l: () => pE,
      m: () => qE,
      q: () => uE,
      r: () => UE
    });
    let uE = function(EE) {
        return EE[EE.DEFAULT = 0] = "DEFAULT", EE[EE.BOAT = 1] = "BOAT", EE[EE.GLIDER = 2] = "GLIDER", EE[EE.BALLOON = 3] = "BALLOON", EE[EE.SLEEPING = 4] = "SLEEPING", EE[EE.RIDING_MOB = 5] = "RIDING_MOB", EE[EE.CAR = 6] = "CAR", EE[EE.HOVERCRAFT = 7] = "HOVERCRAFT", EE
      }({}),
      OE = function(EE) {
        return EE[EE.WOOD = 0] = "WOOD", EE[EE.OBSIDIAN = 1] = "OBSIDIAN", EE[EE.SPEED = 2] = "SPEED", EE
      }({}),
      pE = function(EE) {
        return EE[EE.WOOD = 0] = "WOOD", EE[EE.IRON = 1] = "IRON", EE[EE.GOLD = 2] = "GOLD", EE[EE.DIAMOND = 3] = "DIAMOND", EE
      }({}),
      lE = function(EE) {
        return EE[EE.YELLOW = 0] = "YELLOW", EE[EE.WHITE = 1] = "WHITE", EE[EE.RED = 2] = "RED", EE[EE.PURPLE = 3] = "PURPLE", EE[EE.PINK = 4] = "PINK", EE[EE.ORANGE = 5] = "ORANGE", EE[EE.MAGENTA = 6] = "MAGENTA", EE[EE.LIME = 7] = "LIME", EE[EE.LIGHT_GRAY = 8] = "LIGHT_GRAY", EE[EE.LIGHT_BLUE = 9] = "LIGHT_BLUE", EE[EE.GREEN = 10] = "GREEN", EE[EE.GRAY = 11] = "GRAY", EE[EE.CYAN = 12] = "CYAN", EE[EE.BROWN = 13] = "BROWN", EE[EE.BLUE = 14] = "BLUE", EE[EE.BLACK = 15] = "BLACK", EE
      }({}),
      UE = function(EE) {
        return EE[EE.ROTATION_1 = 0] = "ROTATION_1", EE[EE.ROTATION_2 = 1] = "ROTATION_2", EE[EE.ROTATION_3 = 2] = "ROTATION_3", EE[EE.ROTATION_4 = 3] = "ROTATION_4", EE
      }({}),
      DE = function(EE) {
        return EE[EE.KART = 0] = "KART", EE[EE.OFF_ROADER = 1] = "OFF_ROADER", EE[EE.CAR = 2] = "CAR", EE[EE.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", EE[EE.ARMORED_CAR = 4] = "ARMORED_CAR", EE[EE.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", EE[EE.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", EE[EE.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", EE
      }({});
    uE.DEFAULT, uE.BOAT, OE.SPEED, uE.GLIDER, pE.DIAMOND, uE.BALLOON, lE.BLACK, uE.SLEEPING, UE.ROTATION_4, uE.RIDING_MOB, uE.CAR, DE.MOONSTONE_MINING_DRILL, uE.HOVERCRAFT;
    let qE = function(EE) {
      return EE[EE.NORMAL = 0] = "NORMAL", EE[EE.GLIDING = 1] = "GLIDING", EE[EE.FLOATING = 2] = "FLOATING", EE
    }({})
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
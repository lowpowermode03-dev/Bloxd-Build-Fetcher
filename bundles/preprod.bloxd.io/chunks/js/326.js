export const id = 326;
export const ids = [326];
export const modules = {
  42626: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => OV,
      g: () => oV
    });
    var kV = FV(4008),
      iV = FV(1966),
      lV = FV(76),
      fV = FV(42628),
      KV = FV(3981),
      yV = FV(1690),
      IV = FV(2645),
      dV = FV(2605),
      XV = FV(1979),
      MV = FV(1565),
      LV = FV(42632),
      jV = FV(1414),
      RV = FV.n(jV),
      eV = FV(1832),
      gV = FV(1897),
      YV = FV(1664),
      wV = FV(1444);
    const oV = "SleepingOverlay";

    function OV() {
      const {
        t: VV
      } = (0, MV.D)(), [GV, FV] = (0, lV.useState)(!1), [jV, OV] = (0, lV.useState)(null), [qV, AV] = (0, lV.useState)(1), [TV, cV] = (0, lV.useState)(!1), [pV, aV] = (0, lV.useState)(!1), BV = (0, lV.useRef)(0), mV = (0, lV.useRef)(!1), DV = (0, lV.useRef)(!1), CV = (0, lV.useRef)(), UV = (0, lV.useRef)(null);

      function JV() {
        const VV = null !== jV && void 0 !== jV ? jV : "Rested Speed";
        IV.gameBridge.send("wakeUp", pV ? VV : null), UV.current = null, FV(!1), OV(null), AV(1), cV(!1), aV(!1)
      }

      function EV() {
        return !TV && (JV(), !0)
      }
      return (0, iV.d)("PlayerPhysicsTypeUpdate", (VV => {
        VV !== UV.current && (UV.current = VV, VV === fV.s.SLEEPING ? (DV.current || (BV.current = IV.gameBridge.lookup("cameraZoom", null), DV.current = !0), mV.current = !0, IV.gameBridge.send("setCameraZoom", 3), FV(!0), AV(function() {
          for (const VV of IV.gameBridge.lookup("blocksStandingOn", null)) {
            if (LV.b.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
            if (LV.b.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
            if (LV.b.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
          }
          return 1
        }())) : (DV.current = !1, FV(!1), OV(null), AV(1)))
      })), (0, lV.useEffect)((() => () => {
        (0, yV.u)(oV)
      }), []), (0, lV.useEffect)((() => {
        GV ? (0, yV.w)(oV) : ((0, yV.u)(oV), mV.current && (IV.gameBridge.send("setCameraZoom", BV.current), mV.current = !1))
      }), [GV]), (0, YV.v)("overlay", CV, EV, GV), (0, wV.jsx)(kV.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: GV,
        timeout: 300,
        nodeRef: CV,
        unmountOnExit: !0,
        children: (0, wV.jsx)("div", {
          ref: CV,
          onClick: VV => {
            EV() && VV.stopPropagation()
          },
          children: (0, wV.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, wV.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KV.g.map((GV => (0, wV.jsxs)(tV, {
                restedEffect: GV,
                Mf: jV,
                setChosenRestedEffect: OV,
                children: [(0, wV.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wV.jsx)(dV.c, {
                    text: [{
                      icon: GV
                    }]
                  }), KV.d[GV].shortName]
                }), (0, wV.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: VV(KV.d[GV].description, {
                    time: KV.d[GV].effectLevelDurations[qV] / 6e4
                  })
                })]
              }, GV)))
            }), (0, wV.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wV.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wV.jsxs)(XV.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: VV => {
                  pV ? JV() : (cV(!0), (0, eV.rb)((() => {
                    cV(!1), aV(!0)
                  }), !0)), VV.stopPropagation()
                },
                loading: TV,
                children: [!pV && (0, wV.jsxs)(wV.Fragment, {
                  children: [(0, wV.jsx)(gV.e, {
                    name: "film"
                  }), " ", VV("classicGame:watchAdToGetRestedPerk")]
                }), pV && VV("classicGame:wakeUp")]
              }), (0, wV.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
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
    const tV = (0, lV.memo)((function(VV) {
      let {
        children: GV,
        restedEffect: FV,
        Mf: kV,
        setChosenRestedEffect: iV
      } = VV;
      return FV === kV ? (0, wV.jsx)(XV.h, {
        onClick: VV => {
          VV.stopPropagation()
        },
        children: GV
      }) : (0, wV.jsx)(XV.e, {
        onClick: VV => {
          iV(FV), VV.stopPropagation()
        },
        children: GV
      })
    }))
  },
  43941: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startWasmPadGameplay: () => xG
    });
    var kV = FV(12999);
    var iV = FV(27),
      lV = FV(12894),
      fV = FV(12907),
      KV = FV(12250),
      yV = FV(12288),
      IV = FV(12265),
      dV = FV(12225);
    class XV {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(VV, GV, FV) {
        const kV = (0, dV.h)(VV, GV.lookDeadzone);
        if (Math.hypot(kV.x, kV.y) < .9 || Math.abs(kV.x) < Math.abs(kV.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FV);
        const iV = (lV = GV.lookSensitivityX, Math.min(1, 100 / lV));
        var lV;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (FV - this.fullTiltSinceMs - 250 * iV) / (200 * iV)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const MV = (VV, GV, FV, kV, iV) => {
        let lV = 1;
        return "boost" === FV.lookCurve ? lV = VV.update(GV, FV, iV) : VV.reset(),
          function(VV, GV) {
            let {
              yawBoost: FV = 1,
              aiming: kV = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const iV = (0, dV.d)((0, dV.h)(VV, GV.lookDeadzone), GV.lookCurve),
              lV = 220 * Math.PI / 180,
              fV = kV ? GV.aimLookSensitivity / 100 : 1,
              KV = GV.lookSensitivityX / 100 * fV,
              yV = GV.lookSensitivityY / 100 * fV;
            return {
              yawRadPerSec: iV.x * lV * KV * FV * (GV.invertLookX ? -1 : 1),
              pitchRadPerSec: iV.y * lV * .7 * yV * (GV.invertLookY ? -1 : 1)
            }
          }(GV, FV, {
            yawBoost: lV,
            aiming: kV
          })
      },
      LV = (VV, GV) => GV ? {
        move: VV.rightStick,
        look: VV.leftStick
      } : {
        move: VV.leftStick,
        look: VV.rightStick
      };
    var jV = FV(1690),
      RV = FV(6640),
      eV = FV(42626),
      gV = FV(2399),
      YV = FV(1558),
      wV = FV(12301),
      oV = FV(12805),
      OV = FV(12922);
    const tV = {
        emoteWheel: lV.c,
        quickChatWheel: oV.c,
        actionWheel: OV.l
      },
      qV = Object.keys(tV),
      AV = "dead",
      TV = VV => (0, jV.q)().includes(VV),
      cV = [{
        isOpen: lV.d,
        openButton: () => (0, KV.i)("emoteWheel"),
        aim: VV => {
          iV.i.wX("emoteWheelPadAim", VV)
        },
        commit: VV => {
          iV.i.wX("requestEmoteWheelPadCommit", VV)
        },
        close: () => {
          iV.i.wX("requestEmoteWheelClose")
        }
      }, {
        isOpen: oV.c,
        openButton: () => (0, KV.i)("chat"),
        aim: VV => {
          iV.i.wX(oV.g, VV)
        },
        commit: VV => {
          iV.i.wX(oV.m, VV)
        },
        close: () => {
          iV.i.wX(oV.k)
        },
        keptOpenBy: [AV]
      }, {
        isOpen: OV.l,
        openButton: () => (0, KV.i)("actionButton"),
        aim: VV => {
          iV.i.wX(OV.b, VV)
        },
        commit: VV => {
          iV.i.wX(OV.f, VV)
        },
        close: () => {
          iV.i.wX(OV.c)
        }
      }],
      pV = () => {
        var VV;
        return null !== (VV = cV.find((VV => VV.isOpen()))) && void 0 !== VV ? VV : null
      },
      aV = VV => (0, KV.K)(VV.openButton()),
      BV = (VV, GV) => !(0, dV.K)(VV.frame.values, GV);
    var mV = FV(21),
      DV = FV(2208),
      CV = FV(6659),
      UV = FV(12794),
      JV = FV(12293),
      EV = FV(1909),
      uV = FV(2359),
      rV = FV(12758),
      ZV = FV(12917),
      WV = FV(2645),
      vV = FV(12838),
      SV = FV(12835),
      PV = FV(12796);
    class HV {
      constructor() {
        this.lostAtMs = null
      }
      update(VV, GV) {
        return VV ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= GV, GV - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class nV {
      constructor(VV, GV) {
        this.press = VV, this.release = GV, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(VV, GV, FV, kV) {
        if (VV && null === this.downAtMs) return this.downAtMs = FV, this.latched = kV, void(this.token = this.press(kV));
        null !== this.downAtMs && (this.latched ? VV && this.end() : !GV && FV - this.downAtMs >= 40 && this.end())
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
        const VV = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(VV)
      }
    }
    const xV = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      sV = VV => {
        let GV = null;
        const FV = new PV.e,
          kV = () => {
            GV && (((VV, GV, FV) => {
              switch (FV.kind) {
                case "reload":
                  return void GV.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void GV.specialActionUp(FV.action);
                case "customButton":
                  return void WV.gameBridge.send("pressCustomButton", {
                    id: FV.id,
                    down: !1
                  });
                case "touchButton":
                  VV.pressTouchButton(!1)
              }
            })(VV, GV.bodies, GV.action), GV = null)
          },
          lV = (FV, iV, lV, fV) => {
            kV(), GV = {
              action: iV,
              bodies: FV,
              heldBy: lV,
              atMs: fV
            }, ((VV, GV, FV) => {
              switch (FV.kind) {
                case "reload":
                  return GV.reloadGun(), void GV.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void GV.specialActionDown(FV.action);
                case "customButton":
                  return void WV.gameBridge.send("pressCustomButton", {
                    id: FV.id,
                    down: !0
                  });
                case "touchButton":
                  VV.pressTouchButton(!0)
              }
            })(VV, FV, iV)
          };
        return {
          update: (fV, IV, XV, MV) => {
            var LV;
            const jV = (0, vV.j)(VV.contextActionInputs()),
              RV = null !== (LV = jV[0]) && void 0 !== LV ? LV : xV;
            (0, SV.e)((0, vV.f)(RV) ? RV : null);
            const eV = (0, vV.b)(jV);
            (0, SV.g)(eV);
            const gV = (0, KV.i)("actionButton");
            if (eV) {
              const VV = FV.update(IV.wasPressed(gV), IV.isHeld(gV), XV, MV);
              "tap" === VV ? lV(fV, RV, [gV], XV) : "hold" === VV && (yV.d.consumeButton(gV), iV.i.wX(OV.i, jV))
            } else FV.release(), IV.wasPressed(gV) && lV(fV, RV, [gV], XV);
            GV && XV - GV.atMs >= 40 && !GV.heldBy.some((VV => (0, dV.K)(IV.frame.values, VV))) && kV()
          },
          pressPicked: (VV, GV) => {
            lV(VV, GV, [(0, KV.i)("menuConfirm"), (0, KV.i)("actionButton")], performance.now())
          },
          release: () => {
            FV.release(), kV(), (0, SV.e)(null), (0, SV.g)(!1)
          }
        }
      };
    var NV = FV(12218);
    var zV = FV(12854),
      bV = FV(481),
      hV = FV(4327),
      QV = FV(12281),
      VG = FV(12993);
    class GG {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(VV, GV) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = GV, this.graceEndsMs = GV + 500);
        const FV = GV < this.graceEndsMs;
        return FV && (VV.sneakPressed || VV.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, GV + 300))), VV.sneakHeld ? FV && VV.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: VV.sneakHeld && !this.ignoringHeld,
          sneakPressed: VV.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: VV.sneakTogglePressed && !FV
        }
      }
    }
    var FG = FV(12973),
      kG = FV(12856),
      iG = FV(12863),
      lG = FV(12868);
    class fG {
      constructor(VV) {
        this.bodies = VV, this.gesture = new PV.e, this.zoomBodies = null
      }
      update(VV, GV, FV, kV, iV) {
        if (!iV) return this.release(), VV.wasPressed(GV);
        if (null !== this.zoomBodies) return VV.isHeld(GV) || this.endZoom(), !1;
        const lV = this.gesture.update(VV.wasPressed(GV), VV.isHeld(GV), FV, kV);
        return "hold" === lV && VV.isHeld(GV) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === lV
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var VV;
        null === (VV = this.zoomBodies) || void 0 === VV || VV.zoom(!1), this.zoomBodies = null
      }
    }
    var KG = FV(12764),
      yG = FV(12816);
    const IG = () => KG.c[(0, IV.i)().tapHoldTime].wheelMs,
      dG = () => ((0, UV.d)(), (0, yG.e)("controllerMenuKey")),
      XG = (VV, GV, FV) => new nV((FV => {
        const kV = VV.bodies();
        return {
          bodies: kV,
          press: GV(kV, FV)
        }
      }), (VV => {
        let {
          bodies: GV,
          press: kV
        } = VV;
        FV(GV, kV)
      })),
      MG = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      LG = VV => {
        const GV = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let FV = MG;
        const lV = new GG,
          fV = iV.i.subscribe("appManagerUpdated|activeInputDevice", (GV => {
            VV.deviceChanged(GV)
          }));
        let XV = null,
          MV = 0;
        const jV = () => {
          XV = null, (0, kG.c)(null)
        };
        let cV = !1;
        const pV = new HV,
          aV = VV.look,
          BV = new PV.e,
          UV = new PV.e,
          WV = sV(VV),
          vV = iV.i.subscribe(OV.j, (GV => {
            WV.pressPicked(VV.bodies(), GV)
          })),
          SV = XG(VV, ((VV, GV) => VV.primaryFireDown(!GV)), ((VV, GV) => {
            VV.primaryFireUp(GV)
          })),
          nV = XG(VV, (VV => VV.altFireDown()), ((VV, GV) => {
            VV.altFireUp(GV)
          }));
        let xV = !1,
          yG = -1 / 0,
          LG = !1,
          jG = !1;
        const RG = (0, rV.b)(dV.Y),
          eG = (0, rV.b)(dV.Y),
          gG = new PV.e;
        let YG = !1;
        const wG = new fG((() => VV.bodies())),
          oG = () => {
            RG.reset(), eG.reset(), gG.release(), wG.release(), (0, lG.f)(!1), aV.release(), SV.cancel(), (0, iG.g)(!1), nV.cancel(), WV.release(), BV.release(), UV.release(), jV()
          },
          OG = function() {
            let kV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            oG(), LG = !1, kV || (xV = !1, FV = MG, Object.assign(GV, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), VV.stopMoving())
          };
        let tG = !1;
        const qG = function(kV, fV, yV) {
            let XV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, EV.h)()) return void(tG || (tG = !0, xV = !1, VV.stopMoving()));
            tG = !1;
            const MV = (0, IV.i)(),
              LV = ((VV, GV) => {
                const FV = (0, dV.h)(VV, GV),
                  kV = Math.min(1, Math.hypot(FV.x, FV.y));
                return {
                  magnitude: kV,
                  speed: Math.min(1, kV / .8),
                  headingOffset: 0 === kV ? 0 : Math.atan2(FV.x, -FV.y),
                  x: FV.x,
                  y: FV.y
                }
              })(fV, MV.moveDeadzone),
              jV = (0, KV.i)("sprint");
            FV = ((VV, GV) => {
              let {
                sprintPressed: FV,
                magnitude: kV,
                autoSprint: iV,
                nowMs: lV
              } = GV;
              const fV = FV ? lV : VV.latchedAtMs,
                KV = (VV => {
                  let {
                    running: GV,
                    magnitude: FV,
                    sprintPressed: kV,
                    autoSprint: iV
                  } = VV;
                  return !(FV < .5) && (!!kV || !!(iV && FV >= .9) || GV)
                })({
                  running: VV.running,
                  magnitude: kV,
                  sprintPressed: lV - fV <= 1e3,
                  autoSprint: iV
                });
              return {
                running: KV,
                latchedAtMs: KV ? -1 / 0 : fV
              }
            })(FV, {
              sprintPressed: kV.wasPressed(jV),
              magnitude: LV.magnitude,
              autoSprint: MV.autoSprint,
              nowMs: yV
            }), GV.running = FV.running, GV.sprintHeld = kV.isHeld(jV), GV.x = LV.x, GV.y = LV.y, GV.magnitude = LV.speed, GV.headingOffset = LV.headingOffset, LV.magnitude > 0 && (!xV || yV - yG >= 1e3) && (yG = yV, iV.i.wX("stickMoved")), xV = LV.magnitude > 0;
            const RV = (0, KV.i)("jump");
            if (GV.jumpHeld = kV.isHeld(RV), GV.jumpPressed = kV.wasPressed(RV), GV.jumpPressed && VV.bodies().jumpDown(), XV) return void VV.move(GV, null);
            const eV = (0, KV.i)("sneak"),
              gV = lV.filter({
                sneakHeld: kV.isHeld(eV),
                sneakPressed: kV.wasPressed(eV),
                sneakTogglePressed: wG.update(kV, (0, KV.i)("sneakToggle"), yV, IG(), VV.zoomAllowed())
              }, yV);
            VV.move(GV, {
              ...gV,
              mode: MV.sneakMode
            })
          },
          AG = (VV, GV) => {
            const FV = (0, KV.i)("chat");
            if ("off" === (0, IV.i)().quickChat) return void(VV.wasPressed(FV) && (yV.d.consumeButton(FV), iV.i.wX(zV.b)));
            const kV = BV.update(VV.wasPressed(FV), VV.isHeld(FV), GV, IG());
            "tap" === kV || "hold" === kV && null === (0, uV.d)() ? iV.i.wX(zV.b) : "hold" === kV && (yV.d.consumeButton(FV), iV.i.wX(oV.p))
          },
          TG = (GV, FV) => {
            ((VV, GV) => {
              const FV = (0, ZV.d)(),
                kV = (0, KV.i)("emoteWheel");
              if ("wheel" === (0, IV.i)().emoteButton) return VV.wasPressed(kV) && (yV.d.consumeButton(kV), iV.i.wX("requestEmoteWheelPadOpen", !0)), (0, ZV.d)() !== FV;
              const lV = UV.update(VV.wasPressed(kV), VV.isHeld(kV), GV, IG());
              return "tap" === lV ? iV.i.wX("requestEmoteRepeatLast") : "hold" === lV && (yV.d.consumeButton(kV), iV.i.wX("requestEmoteWheelPadOpen", !1)), (0, ZV.d)() !== FV
            })(GV, FV) || AG(GV, FV), GV.wasPressed((0, KV.i)("inventory")) && (yV.d.consumeButton((0, KV.i)("inventory")), (0, DV.K)(dG(), "inventory", VV.hasFullInventory())), GV.wasPressed((0, KV.i)("pause")) && (yV.d.consumeButton((0, KV.i)("pause")), (0, CV.g)(dG())), GV.wasPressed((0, KV.i)("leaderboard")) && !(0, RV.g)() && (yV.d.consumeButton((0, KV.i)("leaderboard")), ((VV, GV) => {
              if ("shop" === (0, QV.e)()) return iV.i.wX(VG.k), void(0, DV.N)(VV, bV.j.SHOP, !0);
              (0, DV.Q)(VV, GV, (0, hV.t)())
            })(dG(), VV.hasLobbyTab()))
          },
          cG = (GV, FV) => {
            const kV = VV.bodies();
            ((GV, FV) => {
              const kV = (0, KV.i)("attack"),
                iV = GV.wasPressed(kV);
              iV && !SV.isLatched() && (cV = VV.targetsBlock()), SV.update(iV, GV.isHeld(kV), FV, "toggle" === (0, IV.i)().attackMode), SV.isLatched() && cV ? pV.update(VV.targetsBlock(), FV) && SV.unlatch() : pV.reset(), (0, iG.g)(SV.isLatched())
            })(GV, FV), nV.update(GV.wasPressed((0, KV.i)("use")), GV.isHeld((0, KV.i)("use")), FV, !1), RG.update(GV.isHeld((0, KV.i)("hotbarPrevious")), FV) && VV.scrollHotbar(-1), eG.update(GV.isHeld((0, KV.i)("hotbarNext")), FV) && VV.scrollHotbar(1), ((GV, FV, kV) => {
              const iV = (0, KV.i)("perspective"),
                lV = (0, KV.i)("pickBlock"),
                fV = VV.pickBlockAllowed();
              (0, lG.f)(fV && !YG && VV.targetsBlock());
              const yV = () => {
                FV.pickBlock() && (YG = !0, (0, lG.f)(!1))
              };
              if (!fV || lV !== iV) return gG.release(), GV.wasPressed(iV) && FV.swapCameraZoom(), void(fV && GV.wasPressed(lV) && yV());
              const IV = gG.update(GV.wasPressed(lV), GV.isHeld(lV), kV, IG());
              "tap" === IV ? yV() : "hold" === IV && FV.swapCameraZoom()
            })(GV, kV, FV), ((GV, FV, kV) => {
              const iV = (0, KV.i)("drop");
              if (GV.wasPressed(iV)) {
                FV.dropItem(!1);
                const VV = (0, IV.i)();
                "off" !== VV.buttonRepeat && (XV = kV, MV = KG.c[VV.tapHoldTime].dropStackMs, (0, kG.c)(MV))
              }
              null !== XV && (!GV.isHeld(iV) || VV.selectedSlotEmpty() ? jV() : kV - XV >= MV && (jV(), FV.dropItem(!0)))
            })(GV, kV, FV), WV.update(kV, GV, FV, IG()), TG(GV, FV)
          },
          pG = yV.d.register({
            name: "gameplay",
            isActive: () => {
              const GV = xV && "keyboardMouse" === mV.e.get("activeInputDevice") && !(0, JV.F)(),
                FV = (0, JV.j)() ? [AV] : [];
              return ((0, JV.j)() || GV) && (0, wV.g)(FV) && VV.hasPlayer()
            },
            onFrame: VV => {
              const GV = performance.now(),
                FV = (0, IV.i)(),
                iV = ((VV, GV) => GV ? {
                  ...VV,
                  isHeld: FV => FV !== GV && VV.isHeld(FV),
                  wasPressed: FV => FV !== GV && VV.wasPressed(FV),
                  wasReleased: FV => FV !== GV && VV.wasReleased(FV),
                  value: FV => FV === GV ? 0 : VV.value(FV)
                } : VV)(VV, ((VV, GV, FV) => FV && VV.gyroAiming && "button" === VV.gyroActivation && VV.gyroButton !== GV ? VV.gyroButton : null)(FV, (0, KV.i)("pause"), (0, kV.d)().isSupported())),
                fV = LV(iV, FV.swapSticks);
              return (0, JV.j)() ? (LG = !1, (0, wV.g)() ? (jG = !1, aV.update(fV.look, FV, iV.isHeld((0, KV.i)("use"))), qG(iV, fV.move, GV), void cG(iV, GV)) : (jG || (jG = !0, lV.lostToPadScreen(), OG()), void AG(iV, GV))) : (LG || (oG(), LG = !0), void qG(iV, fV.move, GV))
            },
            onDeactivate: VV => {
              (0, JV.j)() && lV.lostToPadScreen(), OG(VV)
            },
            onPeekFrame: GV => {
              (0, JV.j)() && (0, wV.g)(qV) && VV.hasPlayer() ? qG(GV, LV(GV, (0, IV.i)().swapSticks).move, performance.now(), !0) : OG()
            }
          }),
          aG = (VV => {
            const GV = [(0, wV.o)(AV, (() => VV.hasPlayer() && VV.isPlayerDead())), (0, wV.o)("sleeping", (() => TV(eV.g))), (0, wV.o)("turnstile", (() => TV(YV.g))), (0, wV.o)("videoAd", gV.e), (0, wV.o)("replay", (() => (0, RV.g)() || VV.isReplayMode())), (0, wV.o)("freeCamera", (() => VV.isFreeCameraOn())), ...Object.entries(tV).map((VV => {
              let [GV, FV] = VV;
              return (0, wV.o)(GV, FV)
            }))];
            return () => {
              for (const VV of GV) VV()
            }
          })(VV),
          BG = (() => {
            const VV = iV.i.subscribe(NV.d, (VV => {
              !VV && (0, JV.j)() && "inGame" === mV.e.get("gameState") && iV.i.wX("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              iV.i.unsubscribe(VV)
            }
          })();
        return () => {
          OG(), VV.uninstall(), (0, FG.d)(!1), (0, lG.f)(!1), iV.i.unsubscribe(fV), iV.i.unsubscribe(vV), pG(), aG(), BG(), aV.uninstall()
        }
      };
    var jG = FV(44028),
      RG = FV(2674),
      eG = FV(43945),
      gG = FV(7867),
      YG = FV(7847),
      wG = FV(43949),
      oG = FV(41823),
      OG = FV(7885),
      tG = FV(44019),
      qG = FV(4277),
      AG = FV(4360);
    const TG = VV => {
        const GV = OG.e.indexOf(VV);
        if (GV < 0) throw new Error(`No core action "${VV}"`);
        return GV
      },
      cG = TG("primary-fire"),
      pG = TG("alt-fire"),
      aG = TG("mid-fire"),
      BG = TG("jump"),
      mG = TG("ReloadGun"),
      DG = TG("SwapCameraZoom"),
      CG = TG("Zoom"),
      UG = TG("TouchAction1"),
      JG = {
        SpecialAction1: TG("SpecialAction1"),
        SpecialAction2: TG("SpecialAction2")
      },
      EG = (VV, GV) => {
        (0, qG.u)(gG.T.PadAction, VV, 0, 0, (0, qG.r)(GV, performance.now()))
      },
      uG = VV => {
        EG(VV, eG.id.Down)
      },
      rG = VV => {
        EG(VV, 0)
      },
      ZG = VV => {
        uG(VV), rG(VV)
      },
      WG = () => {
        const VV = (0, oG.g)();
        return null !== VV && void 0 !== VV && VV.isCoreRunning ? VV : null
      },
      vG = VV => eG.w.playerFlags(VV.api.apiView, 0),
      SG = VV => null !== VV && eG.w.targetBlockId(VV.api.apiView, 0) !== eG.Vc,
      PG = () => {
        const VV = (0, kV.d)(),
          GV = new XV;
        let FV = !1;
        const iV = (VV, GV) => {
            (0, qG.u)(gG.T.PadLook, eG.md.Rate, VV, GV, 0)
          },
          lV = () => {
            FV = !1, GV.reset(), iV(0, 0)
          };
        return {
          update: (kV, lV, fV) => {
            FV || (VV.discardPending(), FV = !0);
            const KV = MV(GV, kV, lV, fV, performance.now());
            iV(KV.yawRadPerSec, KV.pitchRadPerSec);
            const yV = VV.drainLookDelta();
            0 === yV.WU && 0 === yV.PU || (0, qG.u)(gG.T.PadLook, eG.md.Gyro, yV.WU, yV.PU, 0)
          },
          release: lV,
          uninstall: lV
        }
      },
      HG = () => {
        const VV = WG();
        return null !== VV && 0 !== (vG(VV) & eG.ud.PadSneakToggled)
      },
      nG = () => {
        const VV = (VV => {
          const GV = VV => function() {
            return (0, tG.c)(), VV(...arguments)
          };
          return {
            primaryFireDown: GV((VV => (EG(cG, eG.id.Down | (VV ? eG.id.Repeat : 0)), 0))),
            primaryFireUp: GV((() => {
              rG(cG)
            })),
            altFireDown: GV((() => (uG(pG), 0))),
            altFireUp: GV((() => {
              rG(pG)
            })),
            jumpDown: GV((() => {
              ZG(BG)
            })),
            specialActionDown: GV((VV => {
              uG(JG[VV])
            })),
            specialActionUp: GV((VV => {
              rG(JG[VV])
            })),
            reloadGun: GV((() => {
              ZG(mG)
            })),
            dropItem: GV((VV => {
              EG(eG.kd.Drop, eG.id.Down | (VV ? eG.id.Stack : 0))
            })),
            swapCameraZoom: GV((() => {
              ZG(DG)
            })),
            zoom: GV((VV => {
              VV ? uG(CG) : rG(CG)
            })),
            pickBlock: GV((() => (ZG(aG), SG(VV()))))
          }
        })(WG);
        let GV = !1,
          FV = null;
        const kV = () => {
          var VV;
          null === (VV = FV) || void 0 === VV || VV(), FV = null
        };
        return {
          bodies: () => VV,
          look: PG(),
          move: (VV, FV) => {
            var iV;
            kV();
            const {
              bits: lV,
              flips: fV
            } = (VV => {
              if (null === VV) return {
                bits: eG.ld.Peek,
                flips: 0
              };
              const GV = VV.sneakHeld ? eG.ld.SneakHeld : 0;
              return "hold" === VV.mode ? {
                bits: GV | eG.ld.SneakHoldMode,
                flips: VV.sneakTogglePressed ? 1 : 0
              } : {
                bits: GV,
                flips: VV.sneakPressed || VV.sneakTogglePressed ? 1 : 0
              }
            })(FV);
            null !== (iV = WG()) && void 0 !== iV && iV.padMove(VV.x, VV.y, VV.magnitude, VV.headingOffset, (VV => eG.ld.Active | (VV.jumpHeld ? eG.ld.JumpHeld : 0) | (VV.jumpPressed ? eG.ld.JumpPressed : 0) | (VV.running ? eG.ld.Running : 0) | (VV.sprintHeld ? eG.ld.SprintHeld : 0))(VV) | lV, fV) && (GV = !0), (0, FG.d)(HG())
          },
          stopMoving: () => {
            var VV;
            GV && (GV = !(null !== (VV = WG()) && void 0 !== VV && VV.padMove(0, 0, 0, 0, 0, 0)), kV(), FV = (0, YG.t)((() => {
              kV(), (0, FG.d)(HG())
            })))
          },
          uninstall: kV,
          deviceChanged: VV => {
            var FV;
            "touch" === VV ? ((0, FG.d)(!1), null !== (FV = WG()) && void 0 !== FV && FV.padMove(0, 0, 0, 0, eG.ld.EndToggle, 0) && (GV = !1)) : "gamepad" === VV && (0, FG.d)(HG())
          },
          hasPlayer: () => null !== WG(),
          isPlayerDead: () => {
            var VV;
            return !1 === (null === (VV = WG()) || void 0 === VV ? void 0 : VV.localPlayerAlive())
          },
          isReplayMode: () => {
            const VV = WG();
            return null !== VV && 0 !== (vG(VV) & eG.ud.Replay)
          },
          isFreeCameraOn: () => {
            const VV = WG();
            return null !== VV && 0 !== (vG(VV) & eG.ud.FreeCam)
          },
          targetsBlock: () => SG(WG()),
          selectedSlotEmpty: () => {
            var VV;
            return !(null !== (VV = WG()) && void 0 !== VV && VV.items.held())
          },
          pickBlockAllowed: () => (0, jG.h)((VV => RG.b.get(VV))) && !!RG.b.get("canPickBlocks"),
          zoomAllowed: () => !!RG.b.get("canUseZoomKey"),
          scrollHotbar: VV => {
            EG(eG.kd.Hotbar, eG.id.Down | (VV > 0 ? eG.id.Next : 0))
          },
          hasFullInventory: wG.s,
          hasLobbyTab: () => (0, AG.b)({
            lobbyLeaderboardInfo: RG.b.get("lobbyLeaderboardInfo"),
            lobbyManage: RG.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var VV, GV, FV, kV;
            const iV = WG();
            return {
              holdingGun: !1 !== (null === iV || void 0 === iV ? void 0 : iV.localPlayerAlive()) && "Gun" === (null === iV || void 0 === iV || null === (VV = iV.items.held()) || void 0 === VV || null === (GV = VV.typeObj) || void 0 === GV ? void 0 : GV.type),
              customButtons: null !== (FV = RG.b.get("customButtons")) && void 0 !== FV ? FV : null,
              touchscreenActionButton: null !== (kV = RG.b.get("touchscreenActionButton")) && void 0 !== kV ? kV : null
            }
          },
          pressTouchButton: VV => {
            VV ? uG(UG) : rG(UG)
          }
        }
      },
      xG = () => {
        const VV = LG(nG()),
          GV = (() => {
            let VV = null,
              GV = !1,
              FV = !1;
            return yV.d.register({
              name: "wheel",
              isActive: () => null !== pV(),
              peek: () => {
                const VV = pV();
                return VV && aV(VV) ? null : {
                  over: "gameplay",
                  stick: (0, IV.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: kV => {
                var iV;
                const lV = pV();
                if (!lV) return;
                if (null !== (0, wV.c)([...qV, ...null !== (iV = lV.keptOpenBy) && void 0 !== iV ? iV : []])) return void lV.close();
                const dV = lV.openButton(),
                  XV = LV(kV.frame, (0, IV.i)().swapSticks),
                  MV = aV(lV) ? XV.move : XV.look;
                VV !== lV ? (VV = lV, GV = !BV(kV, dV) || Math.hypot(MV.x, MV.y) >= fV.z, FV = !1) : FV && (FV = !1, BV(kV, dV) && (GV = !1)), lV.aim(MV);
                const jV = (0, KV.i)("menuConfirm"),
                  RV = (0, KV.i)("menuBack");
                return kV.wasPressed(RV) ? (yV.d.consumeButton(RV), void lV.close()) : kV.wasPressed(jV) || kV.wasPressed(dV) ? (yV.d.consumeButton(jV), yV.d.consumeButton(dV), void lV.commit(!1)) : void(GV && BV(kV, dV) && (GV = !1, lV.commit(!0)))
              },
              onDeactivate: () => {
                FV = null !== VV && pV() === VV, FV || (VV = null, GV = !1)
              }
            })
          })(),
          FV = null;
        return () => {
          VV(), GV(), null === FV || void 0 === FV || FV()
        }
      }
  },
  44019: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      e: () => lV,
      h: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV) {
      kV === VV && (kV = null)
    }

    function fV() {
      var VV;
      null === (VV = kV) || void 0 === VV || VV()
    }
  },
  43954: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => TV,
      D: () => qV,
      H: () => BV,
      L: () => oV,
      M: () => OV,
      P: () => eV,
      R: () => cV,
      V: () => DV,
      W: () => jV,
      _: () => uV,
      ab: () => YV,
      bb: () => gV,
      db: () => wV,
      e: () => iV,
      g: () => UV,
      hb: () => tV,
      i: () => CV,
      l: () => mV,
      m: () => LV,
      n: () => RV,
      p: () => aV,
      s: () => EV,
      v: () => AV,
      y: () => JV,
      z: () => pV
    });
    var kV = FV(3940);
    const iV = {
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

    function lV(VV, GV) {
      return !ArrayBuffer.isView(VV) || VV instanceof DataView ? Array.isArray(VV) ? VV.map((VV => GV(VV))) : VV : Array.from(VV, (VV => GV(VV)))
    }

    function fV(VV) {
      if ("string" !== typeof VV) return VV;
      for (let GV = 0; GV < VV.length; GV++) {
        const FV = VV.charCodeAt(GV);
        if (FV >= 55296 && FV <= 57343) return yV.decode(KV.encode(VV))
      }
      return VV
    }
    const KV = new TextEncoder,
      yV = new TextDecoder;

    function IV(VV) {
      return VV
    }
    let dV;

    function XV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [fV(VV.policy), fV(VV.Bf)]
    }

    function MV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [lV(VV.PG, IV), lV(VV.WK, IV)]
    }

    function LV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Nd), fV(GV.zd)];
      var GV
    }

    function jV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.id, GV.accepted];
      var GV
    }

    function RV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.Cl, fV(GV.Ul), GV.Jl, fV(GV.rl), GV.Sl, GV.Pl, GV.kX, fV(GV.iX), fV(GV.lX)];
      var GV
    }

    function eV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.qf, IV), GV.Af];
      var GV
    }

    function gV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Pf, (VV => fV(VV))), fV(GV.Hf), GV.nf];
      var GV
    }

    function YV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Lf, IV), fV(GV.jf), fV(GV.Rf), GV.ef];
      var GV
    }

    function wV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ii), fV(GV.di)];
      var GV
    }

    function oV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Qd)];
      var GV
    }

    function OV(VV) {
      return fV(VV)
    }

    function tV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.GK), fV(GV.FK), fV(GV.policy), fV(GV.Bf), lV(GV.kK, (VV => fV(VV)))];
      var GV
    }

    function qV(VV) {
      return XV(VV)
    }

    function AV(VV) {
      return XV(VV)
    }

    function TV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ff)];
      var GV
    }

    function cV(VV) {
      return VV
    }

    function pV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.wy), fV(GV.oy)];
      var GV
    }

    function aV(VV) {
      return fV(VV)
    }

    function BV(VV) {
      return MV(VV)
    }

    function mV(VV) {
      return MV(VV)
    }

    function DV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Mf)];
      var GV
    }

    function CV(VV) {
      return (dV ??= (0, kV.d)().map((VV => VV.name)), dV).map((GV => {
        return "string" === typeof(FV = VV[GV]) ? fV(FV) : lV(FV, IV);
        var FV
      }))
    }

    function UV(VV) {
      return fV(VV)
    }

    function JV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.RX), fV(GV.eX)];
      var GV
    }

    function EV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.xK), GV.accepted, GV.sK];
      var GV
    }

    function uV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.sf, GV.Nf, GV.zf];
      var GV
    }
  },
  44028: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = ["creative", "useCreativeInventory"];

    function iV(VV) {
      return Boolean(VV("creative")) || Boolean(VV("useCreativeInventory"))
    }
  },
  42640: (VV, GV, FV) => {
    function kV(VV) {
      return VV.includes("Leaf Bed")
    }

    function iV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
    }

    function lV(VV) {
      return VV.includes(" Strongbed")
    }

    function fV(VV) {
      return kV(VV) || iV(VV) || lV(VV)
    }
    FV.d(GV, {
      b: () => fV,
      f: () => kV,
      h: () => lV,
      k: () => iV
    })
  },
  42632: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(42640),
      iV = FV(9799);
    let lV = null;

    function fV() {
      if (null !== lV) return lV;
      const VV = [],
        GV = [],
        FV = [],
        fV = [];
      for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
      return lV = {
        leafBeds: VV,
        woolBeds: GV,
        strongBeds: FV,
        beds: [...VV, ...GV, ...FV],
        bedHeads: fV
      }, lV
    }
    const KV = {
      get leafBeds() {
        return fV().leafBeds
      },
      get woolBeds() {
        return fV().woolBeds
      },
      get strongBeds() {
        return fV().strongBeds
      },
      get beds() {
        return fV().beds
      },
      get bedHeads() {
        return fV().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42628: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      f: () => iV,
      i: () => yV,
      m: () => lV,
      o: () => IV,
      s: () => kV,
      t: () => KV
    });
    let kV = function(VV) {
        return VV[VV.DEFAULT = 0] = "DEFAULT", VV[VV.BOAT = 1] = "BOAT", VV[VV.GLIDER = 2] = "GLIDER", VV[VV.BALLOON = 3] = "BALLOON", VV[VV.SLEEPING = 4] = "SLEEPING", VV[VV.RIDING_MOB = 5] = "RIDING_MOB", VV[VV.CAR = 6] = "CAR", VV[VV.HOVERCRAFT = 7] = "HOVERCRAFT", VV
      }({}),
      iV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.OBSIDIAN = 1] = "OBSIDIAN", VV[VV.SPEED = 2] = "SPEED", VV
      }({}),
      lV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.IRON = 1] = "IRON", VV[VV.GOLD = 2] = "GOLD", VV[VV.DIAMOND = 3] = "DIAMOND", VV
      }({}),
      fV = function(VV) {
        return VV[VV.YELLOW = 0] = "YELLOW", VV[VV.WHITE = 1] = "WHITE", VV[VV.RED = 2] = "RED", VV[VV.PURPLE = 3] = "PURPLE", VV[VV.PINK = 4] = "PINK", VV[VV.ORANGE = 5] = "ORANGE", VV[VV.MAGENTA = 6] = "MAGENTA", VV[VV.LIME = 7] = "LIME", VV[VV.LIGHT_GRAY = 8] = "LIGHT_GRAY", VV[VV.LIGHT_BLUE = 9] = "LIGHT_BLUE", VV[VV.GREEN = 10] = "GREEN", VV[VV.GRAY = 11] = "GRAY", VV[VV.CYAN = 12] = "CYAN", VV[VV.BROWN = 13] = "BROWN", VV[VV.BLUE = 14] = "BLUE", VV[VV.BLACK = 15] = "BLACK", VV
      }({}),
      KV = function(VV) {
        return VV[VV.ROTATION_1 = 0] = "ROTATION_1", VV[VV.ROTATION_2 = 1] = "ROTATION_2", VV[VV.ROTATION_3 = 2] = "ROTATION_3", VV[VV.ROTATION_4 = 3] = "ROTATION_4", VV
      }({}),
      yV = function(VV) {
        return VV[VV.KART = 0] = "KART", VV[VV.OFF_ROADER = 1] = "OFF_ROADER", VV[VV.CAR = 2] = "CAR", VV[VV.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", VV[VV.ARMORED_CAR = 4] = "ARMORED_CAR", VV[VV.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", VV[VV.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", VV[VV.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", VV
      }({});
    kV.DEFAULT, kV.BOAT, iV.SPEED, kV.GLIDER, lV.DIAMOND, kV.BALLOON, fV.BLACK, kV.SLEEPING, KV.ROTATION_4, kV.RIDING_MOB, kV.CAR, yV.MOONSTONE_MINING_DRILL, kV.HOVERCRAFT;
    let IV = function(VV) {
      return VV[VV.NORMAL = 0] = "NORMAL", VV[VV.GLIDING = 1] = "GLIDING", VV[VV.FLOATING = 2] = "FLOATING", VV
    }({})
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
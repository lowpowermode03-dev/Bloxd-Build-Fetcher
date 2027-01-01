export const id = 335;
export const ids = [335];
export const modules = {
  44744: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      g: () => wC
    });
    const IC = "The world isn't loaded, so no blocks can be seen.",
      wC = "The world isn't loaded, so nothing in it can be seen."
  },
  43374: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => WC,
      g: () => PC
    });
    var IC = zC(4897),
      wC = zC(1981),
      cC = zC(81),
      gC = zC(43381),
      yC = zC(4835),
      kC = zC(1694),
      GC = zC(2744),
      vC = zC(2715),
      pC = zC(1992),
      nC = zC(1598),
      MC = zC(43387),
      NC = zC(1420),
      iC = zC.n(NC),
      tC = zC(1812),
      JC = zC(29),
      fC = zC(1918),
      UC = zC(1654),
      SC = zC(1449);
    const PC = "SleepingOverlay";

    function WC() {
      const {
        t: CC
      } = (0, nC.D)(), {
        hideAds: FC
      } = (0, JC.q)(["hideAds"]), [zC, NC] = (0, cC.useState)(!1), [WC, aC] = (0, cC.useState)(null), [HC, RC] = (0, cC.useState)(1), [OC, bC] = (0, cC.useState)(!1), [xC, ZC] = (0, cC.useState)(!1), EC = xC || FC, QC = (0, cC.useRef)(0), DC = (0, cC.useRef)(!1), uC = (0, cC.useRef)(!1), qC = (0, cC.useRef)(), dC = (0, cC.useRef)(null);

      function hC() {
        for (const CC of GC.gameBridge.lookup("blocksStandingOn", null)) {
          if (MC.c.leafBeds.includes(CC)) return console.log(`Found leaf bed: ${CC}`), 1;
          if (MC.c.woolBeds.includes(CC)) return console.log(`Found woold bed: ${CC}`), 2;
          if (MC.c.strongBeds.includes(CC)) return console.log(`Found strong bed ${CC}`), 3
        }
        return 1
      }

      function TC() {
        const CC = xC ? "Rested Speed" : null;
        GC.gameBridge.send("wakeUp", EC ? null !== WC && void 0 !== WC ? WC : CC : null), dC.current = null, NC(!1), aC(null), RC(1), bC(!1), ZC(!1)
      }

      function BC() {
        return !OC && (TC(), !0)
      }
      return (0, wC.d)("PlayerPhysicsTypeUpdate", (CC => {
        CC !== dC.current && (dC.current = CC, CC === gC.k.SLEEPING ? (uC.current || (QC.current = GC.gameBridge.lookup("cameraZoom", null), uC.current = !0), DC.current = !0, GC.gameBridge.send("setCameraZoom", 3), NC(!0), RC(hC())) : (uC.current = !1, NC(!1), aC(null), RC(1)))
      })), (0, cC.useEffect)((() => () => {
        (0, kC.t)(PC)
      }), []), (0, cC.useEffect)((() => {
        zC ? (0, kC.v)(PC) : ((0, kC.t)(PC), DC.current && (GC.gameBridge.send("setCameraZoom", QC.current), DC.current = !1))
      }), [zC]), (0, UC.j)("overlay", qC, BC, zC), (0, SC.jsx)(IC.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: zC,
        timeout: 300,
        nodeRef: qC,
        unmountOnExit: !0,
        children: (0, SC.jsx)("div", {
          ref: qC,
          "data-click-sound": "off",
          onClick: CC => {
            BC() && CC.stopPropagation()
          },
          children: (0, SC.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [FC && (0, SC.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: CC("classicGame:chooseARestedPerk")
            }), (0, SC.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: yC.h.map((zC => (0, SC.jsxs)(VC, {
                restedEffect: zC,
                Og: WC,
                setChosenRestedEffect: aC,
                canClear: FC,
                children: [(0, SC.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, SC.jsx)(vC.d, {
                    text: [{
                      icon: zC
                    }]
                  }), yC.d[zC].shortName]
                }), (0, SC.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: CC(yC.d[zC].description, {
                    time: yC.d[zC].effectLevelDurations[HC] / 6e4
                  })
                })]
              }, zC)))
            }), (0, SC.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, SC.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, SC.jsxs)(pC.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: CC => {
                  EC ? TC() : (bC(!0), (0, tC.hb)((() => {
                    bC(!1), ZC(!0)
                  }), !0)), CC.stopPropagation()
                },
                loading: OC,
                children: [!EC && (0, SC.jsxs)(SC.Fragment, {
                  children: [(0, SC.jsx)(fC.d, {
                    name: "film"
                  }), " ", CC("classicGame:watchAdToGetRestedPerk")]
                }), EC && CC("classicGame:wakeUp")]
              }), (0, SC.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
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
    const VC = (0, cC.memo)((function(CC) {
      let {
        children: FC,
        restedEffect: zC,
        Og: IC,
        setChosenRestedEffect: wC,
        canClear: cC
      } = CC;
      return zC === IC ? (0, SC.jsx)(pC.q, {
        onClick: CC => {
          cC && wC(null), CC.stopPropagation()
        },
        children: FC
      }) : (0, SC.jsx)(pC.k, {
        onClick: CC => {
          wC(zC), CC.stopPropagation()
        },
        children: FC
      })
    }))
  },
  44667: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startWasmPadGameplay: () => kz
    });
    var IC = zC(13972);
    var wC = zC(37),
      cC = zC(13870),
      gC = zC(13882),
      yC = zC(13253),
      kC = zC(13285),
      GC = zC(13263),
      vC = zC(13229);
    const pC = function(CC, FC) {
      let {
        yawBoost: zC = 1,
        aiming: IC = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const wC = (0, vC.g)((0, vC.h)(CC, FC.lookDeadzone), FC.lookCurve),
        cC = 220 * Math.PI / 180,
        gC = IC ? FC.aimLookSensitivity / 100 : 1,
        yC = FC.lookSensitivityX / 100 * gC,
        kC = FC.lookSensitivityY / 100 * gC;
      return {
        yawRadPerSec: wC.x * cC * yC * zC * (FC.invertLookX ? -1 : 1),
        pitchRadPerSec: wC.y * cC * .7 * kC * (FC.invertLookY ? -1 : 1)
      }
    };
    class nC {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(CC, FC, zC) {
        const IC = (0, vC.h)(CC, FC.lookDeadzone);
        if (Math.hypot(IC.x, IC.y) < .9 || Math.abs(IC.x) < Math.abs(IC.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = zC);
        const wC = (cC = FC.lookSensitivityX, Math.min(1, 100 / cC));
        var cC;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (zC - this.fullTiltSinceMs - 250 * wC) / (200 * wC)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const MC = (CC, FC, zC, IC, wC) => {
        let cC = 1;
        return "boost" === zC.lookCurve ? cC = CC.update(FC, zC, wC) : CC.reset(), pC(FC, zC, {
          yawBoost: cC,
          aiming: IC
        })
      },
      NC = (CC, FC) => FC ? {
        move: CC.rightStick,
        look: CC.leftStick
      } : {
        move: CC.leftStick,
        look: CC.rightStick
      },
      iC = (CC, FC) => {
        const zC = (0, vC.h)(CC, FC),
          IC = Math.min(1, Math.hypot(zC.x, zC.y));
        return {
          magnitude: IC,
          speed: Math.min(1, IC / .8),
          headingOffset: 0 === IC ? 0 : Math.atan2(zC.x, -zC.y),
          x: zC.x,
          y: zC.y
        }
      },
      tC = CC => {
        let {
          running: FC,
          magnitude: zC,
          sprintPressed: IC,
          autoSprint: wC
        } = CC;
        return !(zC < .5) && (!!IC || (!!(wC && zC >= .9) || FC))
      },
      JC = (CC, FC) => {
        let {
          sprintPressed: zC,
          magnitude: IC,
          autoSprint: wC,
          nowMs: cC
        } = FC;
        const gC = zC ? cC : CC.latchedAtMs,
          yC = tC({
            running: CC.running,
            magnitude: IC,
            sprintPressed: cC - gC <= 1e3,
            autoSprint: wC
          });
        return {
          running: yC,
          latchedAtMs: yC ? -1 / 0 : gC
        }
      },
      fC = (CC, FC, zC) => zC && CC.gyroAiming && "button" === CC.gyroActivation && CC.gyroButton !== FC ? CC.gyroButton : null,
      UC = (CC, FC) => FC ? {
        ...CC,
        isHeld: zC => zC !== FC && CC.isHeld(zC),
        wasPressed: zC => zC !== FC && CC.wasPressed(zC),
        wasReleased: zC => zC !== FC && CC.wasReleased(zC),
        value: zC => zC === FC ? 0 : CC.value(zC)
      } : CC;
    var SC = zC(1694),
      PC = zC(7404),
      WC = zC(43374),
      VC = zC(2425),
      aC = zC(1593),
      HC = zC(13298),
      RC = zC(13786),
      OC = zC(13899);
    const bC = {
        emoteWheel: cC.h,
        quickChatWheel: RC.c,
        actionWheel: OC.q
      },
      xC = Object.keys(bC),
      ZC = "dead",
      EC = CC => (0, SC.s)().includes(CC),
      QC = CC => {
        const FC = [(0, HC.h)(ZC, (() => CC.hasPlayer() && CC.isPlayerDead())), (0, HC.h)("sleeping", (() => EC(WC.g))), (0, HC.h)("turnstile", (() => EC(aC.h))), (0, HC.h)("videoAd", VC.d), (0, HC.h)("replay", (() => (0, PC.h)() || CC.isReplayMode())), (0, HC.h)("freeCamera", (() => CC.isFreeCameraOn())), ...Object.entries(bC).map((CC => {
          let [FC, zC] = CC;
          return (0, HC.h)(FC, zC)
        }))];
        return () => {
          for (const CC of FC) CC()
        }
      },
      DC = [{
        isOpen: cC.i,
        openButton: () => (0, yC.h)("emoteWheel"),
        aim: CC => {
          wC.k.sp("emoteWheelPadAim", CC)
        },
        commit: CC => {
          wC.k.sp("requestEmoteWheelPadCommit", CC)
        },
        close: () => {
          wC.k.sp("requestEmoteWheelClose")
        }
      }, {
        isOpen: RC.c,
        openButton: () => (0, yC.h)("chat"),
        aim: CC => {
          wC.k.sp(RC.e, CC)
        },
        commit: CC => {
          wC.k.sp(RC.l, CC)
        },
        close: () => {
          wC.k.sp(RC.i)
        },
        keptOpenBy: [ZC]
      }, {
        isOpen: OC.q,
        openButton: () => (0, yC.h)("actionButton"),
        aim: CC => {
          wC.k.sp(OC.d, CC)
        },
        commit: CC => {
          wC.k.sp(OC.k, CC)
        },
        close: () => {
          wC.k.sp(OC.h)
        }
      }],
      uC = () => {
        var CC;
        return null !== (CC = DC.find((CC => CC.isOpen()))) && void 0 !== CC ? CC : null
      },
      qC = CC => (0, yC.K)(CC.openButton()),
      dC = (CC, FC) => !(0, vC.G)(CC.frame.values, FC),
      hC = () => {
        let CC = null,
          FC = !1,
          zC = !1;
        return kC.c.register({
          name: "wheel",
          isActive: () => null !== uC(),
          peek: () => {
            const CC = uC();
            return CC && qC(CC) ? null : {
              over: "gameplay",
              stick: (0, GC.k)().swapSticks ? "right" : "left"
            }
          },
          onFrame: IC => {
            var wC;
            const cC = uC();
            if (!cC) return;
            if (null !== (0, HC.b)([...xC, ...null !== (wC = cC.keptOpenBy) && void 0 !== wC ? wC : []])) return void cC.close();
            const vC = cC.openButton(),
              pC = NC(IC.frame, (0, GC.k)().swapSticks),
              nC = qC(cC) ? pC.move : pC.look;
            CC !== cC ? (CC = cC, FC = !dC(IC, vC) || Math.hypot(nC.x, nC.y) >= gC.B, zC = !1) : zC && (zC = !1, dC(IC, vC) && (FC = !1)), cC.aim(nC);
            const MC = (0, yC.h)("menuConfirm"),
              iC = (0, yC.h)("menuBack");
            return IC.wasPressed(iC) ? (kC.c.consumeButton(iC), void cC.close()) : IC.wasPressed(MC) || IC.wasPressed(vC) ? (kC.c.consumeButton(MC), kC.c.consumeButton(vC), void cC.commit(!1)) : void(FC && dC(IC, vC) && (FC = !1, cC.commit(!0)))
          },
          onDeactivate: () => {
            zC = null !== CC && uC() === CC, zC || (CC = null, FC = !1)
          }
        })
      };
    var TC = zC(29),
      BC = zC(2229),
      XC = zC(7462),
      mC = zC(13780),
      LC = zC(13294),
      lC = zC(1930),
      eC = zC(2354),
      sC = zC(13737),
      jC = zC(13891),
      KC = zC(2744),
      YC = zC(13817),
      rC = zC(13813),
      AC = zC(13784);
    class oC {
      constructor() {
        this.lostAtMs = null
      }
      update(CC, FC) {
        return CC ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= FC, FC - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class CF {
      constructor(CC, FC) {
        this.press = CC, this.release = FC, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(CC, FC, zC, IC) {
        if (CC && null === this.downAtMs) return this.downAtMs = zC, this.latched = IC, void(this.token = this.press(IC));
        null !== this.downAtMs && (this.latched ? CC && this.end() : !FC && zC - this.downAtMs >= 40 && this.end())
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
        const CC = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(CC)
      }
    }
    const FF = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      zF = (CC, FC, zC) => {
        switch (zC.kind) {
          case "reload":
            return FC.reloadGun(), void FC.specialActionDown("SpecialAction1");
          case "specialAction":
            return void FC.specialActionDown(zC.action);
          case "customButton":
            return void KC.gameBridge.send("pressCustomButton", {
              id: zC.id,
              down: !0
            });
          case "touchButton":
            return void CC.pressTouchButton(!0)
        }
      },
      IF = (CC, FC, zC) => {
        switch (zC.kind) {
          case "reload":
            return void FC.specialActionUp("SpecialAction1");
          case "specialAction":
            return void FC.specialActionUp(zC.action);
          case "customButton":
            return void KC.gameBridge.send("pressCustomButton", {
              id: zC.id,
              down: !1
            });
          case "touchButton":
            return void CC.pressTouchButton(!1)
        }
      },
      wF = CC => {
        let FC = null;
        const zC = new AC.d,
          IC = () => {
            FC && (IF(CC, FC.bodies, FC.action), FC = null)
          },
          cC = (zC, wC, cC, gC) => {
            IC(), FC = {
              action: wC,
              bodies: zC,
              heldBy: cC,
              atMs: gC
            }, zF(CC, zC, wC)
          };
        return {
          update: (gC, GC, pC, nC) => {
            var MC;
            const NC = (0, YC.n)(CC.contextActionInputs()),
              iC = null !== (MC = NC[0]) && void 0 !== MC ? MC : FF;
            (0, rC.b)((0, YC.i)(iC) ? iC : null);
            const tC = (0, YC.e)(NC);
            (0, rC.d)(tC);
            const JC = (0, yC.h)("actionButton");
            if (tC) {
              const CC = zC.update(GC.wasPressed(JC), GC.isHeld(JC), pC, nC);
              "tap" === CC ? cC(gC, iC, [JC], pC) : "hold" === CC && (kC.c.consumeButton(JC), wC.k.sp(OC.n, NC))
            } else zC.release(), GC.wasPressed(JC) && cC(gC, iC, [JC], pC);
            FC && pC - FC.atMs >= 40 && !FC.heldBy.some((CC => (0, vC.G)(GC.frame.values, CC))) && IC()
          },
          pressPicked: (CC, FC) => {
            cC(CC, FC, [(0, yC.h)("menuConfirm"), (0, yC.h)("actionButton")], performance.now())
          },
          release: () => {
            zC.release(), IC(), (0, rC.b)(null), (0, rC.d)(!1)
          }
        }
      };
    var cF = zC(13224);
    const gF = () => {
      const CC = wC.k.subscribe(cF.e, (CC => {
        !CC && (0, LC.j)() && "inGame" === TC.b.get("gameState") && wC.k.sp("showBottomMessage", {
          message: [{
            translationKey: "controller:disconnected"
          }],
          timeoutLength: 3e3,
          type: "Warning"
        })
      }));
      return () => {
        wC.k.unsubscribe(CC)
      }
    };
    var yF = zC(13828),
      kF = zC(481),
      GF = zC(5129),
      vF = zC(13277),
      pF = zC(13964);
    const nF = (CC, FC) => {
      if ("shop" === (0, vF.c)()) return wC.k.sp(pF.m), void(0, BC.M)(CC, kF.v.SHOP, !0);
      (0, BC.O)(CC, FC, (0, GF.t)())
    };
    class MF {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(CC, FC) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = FC, this.graceEndsMs = FC + 500);
        const zC = FC < this.graceEndsMs;
        return zC && (CC.sneakPressed || CC.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, FC + 300))), CC.sneakHeld ? zC && CC.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: CC.sneakHeld && !this.ignoringHeld,
          sneakPressed: CC.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: CC.sneakTogglePressed && !zC
        }
      }
    }
    var NF = zC(13946),
      iF = zC(13831),
      tF = zC(13835),
      JF = zC(13837);
    class fF {
      constructor(CC) {
        this.bodies = CC, this.gesture = new AC.d, this.zoomBodies = null
      }
      update(CC, FC, zC, IC, wC) {
        if (!wC) return this.release(), CC.wasPressed(FC);
        if (null !== this.zoomBodies) return CC.isHeld(FC) || this.endZoom(), !1;
        const cC = this.gesture.update(CC.wasPressed(FC), CC.isHeld(FC), zC, IC);
        return "hold" === cC && CC.isHeld(FC) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === cC
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var CC;
        null === (CC = this.zoomBodies) || void 0 === CC || CC.zoom(!1), this.zoomBodies = null
      }
    }
    var UF = zC(13740),
      SF = zC(13794);
    const PF = () => UF.e[(0, GC.k)().tapHoldTime].wheelMs,
      WF = () => ((0, mC.b)(), (0, SF.d)("controllerMenuKey")),
      VF = (CC, FC, zC) => new CF((zC => {
        const IC = CC.bodies();
        return {
          bodies: IC,
          press: FC(IC, zC)
        }
      }), (CC => {
        let {
          bodies: FC,
          press: IC
        } = CC;
        zC(FC, IC)
      })),
      aF = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      HF = CC => {
        const FC = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let zC = aF;
        const cC = new MF,
          gC = wC.k.subscribe("appManagerUpdated|activeInputDevice", (FC => {
            CC.deviceChanged(FC)
          }));
        let pC = null,
          nC = 0;
        const MC = () => {
          pC = null, (0, iF.g)(null)
        };
        let tC = !1;
        const SC = new oC,
          WC = CC.look,
          VC = new AC.d,
          aC = new AC.d,
          bC = wF(CC),
          EC = wC.k.subscribe(OC.p, (FC => {
            bC.pressPicked(CC.bodies(), FC)
          })),
          DC = VF(CC, ((CC, FC) => CC.primaryFireDown(!FC)), ((CC, FC) => {
            CC.primaryFireUp(FC)
          })),
          uC = VF(CC, (CC => CC.altFireDown()), ((CC, FC) => {
            CC.altFireUp(FC)
          }));
        let qC = !1,
          dC = -1 / 0,
          hC = !1,
          mC = !1;
        const KC = (0, sC.c)(vC.V),
          YC = (0, sC.c)(vC.V),
          rC = new AC.d;
        let CF = !1;
        const FF = new fF((() => CC.bodies())),
          zF = () => {
            KC.reset(), YC.reset(), rC.release(), FF.release(), (0, JF.e)(!1), WC.release(), DC.cancel(), (0, tF.g)(!1), uC.cancel(), bC.release(), VC.release(), aC.release(), MC()
          },
          IF = function() {
            let IC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            zF(), hC = !1, IC || (qC = !1, zC = aF, Object.assign(FC, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), CC.stopMoving())
          };
        let cF = !1;
        const kF = function(IC, gC, kC) {
            let vC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, lC.m)()) return void(cF || (cF = !0, qC = !1, CC.stopMoving()));
            cF = !1;
            const pC = (0, GC.k)(),
              nC = iC(gC, pC.moveDeadzone),
              MC = (0, yC.h)("sprint");
            zC = JC(zC, {
              sprintPressed: IC.wasPressed(MC),
              magnitude: nC.magnitude,
              autoSprint: pC.autoSprint,
              nowMs: kC
            }), FC.running = zC.running, FC.sprintHeld = IC.isHeld(MC), FC.x = nC.x, FC.y = nC.y, FC.magnitude = nC.speed, FC.headingOffset = nC.headingOffset, nC.magnitude > 0 && (!qC || kC - dC >= 1e3) && (dC = kC, wC.k.sp("stickMoved")), qC = nC.magnitude > 0;
            const NC = (0, yC.h)("jump");
            if (FC.jumpHeld = IC.isHeld(NC), FC.jumpPressed = IC.wasPressed(NC), FC.jumpPressed && CC.bodies().jumpDown(), vC) return void CC.move(FC, null);
            const tC = (0, yC.h)("sneak"),
              fC = cC.filter({
                sneakHeld: IC.isHeld(tC),
                sneakPressed: IC.wasPressed(tC),
                sneakTogglePressed: FF.update(IC, (0, yC.h)("sneakToggle"), kC, PF(), CC.zoomAllowed())
              }, kC);
            CC.move(FC, {
              ...fC,
              mode: pC.sneakMode
            })
          },
          GF = (FC, zC, IC) => {
            const wC = (0, yC.h)("drop");
            if (FC.wasPressed(wC)) {
              zC.dropItem(!1);
              const CC = (0, GC.k)();
              "off" !== CC.buttonRepeat && (pC = IC, nC = UF.e[CC.tapHoldTime].dropStackMs, (0, iF.g)(nC))
            }
            null !== pC && (!FC.isHeld(wC) || CC.selectedSlotEmpty() ? MC() : IC - pC >= nC && (MC(), zC.dropItem(!0)))
          },
          vF = (FC, zC, IC) => {
            const wC = (0, yC.h)("perspective"),
              cC = (0, yC.h)("pickBlock"),
              gC = CC.pickBlockAllowed();
            (0, JF.e)(gC && !CF && CC.targetsBlock());
            const kC = () => {
              zC.pickBlock() && (CF = !0, (0, JF.e)(!1))
            };
            if (!gC || cC !== wC) return rC.release(), FC.wasPressed(wC) && zC.swapCameraZoom(), void(gC && FC.wasPressed(cC) && kC());
            const GC = rC.update(FC.wasPressed(cC), FC.isHeld(cC), IC, PF());
            "tap" === GC ? kC() : "hold" === GC && zC.swapCameraZoom()
          },
          pF = (CC, FC) => {
            const zC = (0, yC.h)("chat");
            if ("off" === (0, GC.k)().quickChat) return void(CC.wasPressed(zC) && (kC.c.consumeButton(zC), wC.k.sp(yF.d)));
            const IC = VC.update(CC.wasPressed(zC), CC.isHeld(zC), FC, PF());
            "tap" === IC || "hold" === IC && null === (0, eC.e)() ? wC.k.sp(yF.d) : "hold" === IC && (kC.c.consumeButton(zC), wC.k.sp(RC.n))
          },
          SF = (CC, FC) => {
            const zC = (0, jC.c)(),
              IC = (0, yC.h)("emoteWheel");
            if ("wheel" === (0, GC.k)().emoteButton) return CC.wasPressed(IC) && (kC.c.consumeButton(IC), wC.k.sp("requestEmoteWheelPadOpen", !0)), (0, jC.c)() !== zC;
            const cC = aC.update(CC.wasPressed(IC), CC.isHeld(IC), FC, PF());
            return "tap" === cC ? wC.k.sp("requestEmoteRepeatLast") : "hold" === cC && (kC.c.consumeButton(IC), wC.k.sp("requestEmoteWheelPadOpen", !1)), (0, jC.c)() !== zC
          },
          HF = (FC, zC) => {
            SF(FC, zC) || pF(FC, zC), FC.wasPressed((0, yC.h)("inventory")) && (kC.c.consumeButton((0, yC.h)("inventory")), (0, BC.H)(WF(), "inventory", CC.hasFullInventory())), FC.wasPressed((0, yC.h)("pause")) && (kC.c.consumeButton((0, yC.h)("pause")), (0, XC.g)(WF())), FC.wasPressed((0, yC.h)("leaderboard")) && !(0, PC.h)() && (kC.c.consumeButton((0, yC.h)("leaderboard")), nF(WF(), CC.hasLobbyTab()))
          },
          RF = (FC, zC) => {
            const IC = (0, yC.h)("attack"),
              wC = FC.wasPressed(IC);
            wC && !DC.isLatched() && (tC = CC.targetsBlock()), DC.update(wC, FC.isHeld(IC), zC, "toggle" === (0, GC.k)().attackMode), DC.isLatched() && tC ? SC.update(CC.targetsBlock(), zC) && DC.unlatch() : SC.reset(), (0, tF.g)(DC.isLatched())
          },
          OF = (FC, zC) => {
            const IC = CC.bodies();
            RF(FC, zC), uC.update(FC.wasPressed((0, yC.h)("use")), FC.isHeld((0, yC.h)("use")), zC, !1), KC.update(FC.isHeld((0, yC.h)("hotbarPrevious")), zC) && CC.scrollHotbar(-1), YC.update(FC.isHeld((0, yC.h)("hotbarNext")), zC) && CC.scrollHotbar(1), vF(FC, IC, zC), GF(FC, IC, zC), bC.update(IC, FC, zC, PF()), HF(FC, zC)
          },
          bF = kC.c.register({
            name: "gameplay",
            isActive: () => {
              const FC = qC && "keyboardMouse" === TC.b.get("activeInputDevice") && !(0, LC.D)(),
                zC = (0, LC.j)() ? [ZC] : [];
              return ((0, LC.j)() || FC) && (0, HC.c)(zC) && CC.hasPlayer()
            },
            onFrame: CC => {
              const FC = performance.now(),
                zC = (0, GC.k)(),
                wC = UC(CC, fC(zC, (0, yC.h)("pause"), (0, IC.d)().isSupported())),
                gC = NC(wC, zC.swapSticks);
              return (0, LC.j)() ? (hC = !1, (0, HC.c)() ? (mC = !1, WC.update(gC.look, zC, wC.isHeld((0, yC.h)("use"))), kF(wC, gC.move, FC), void OF(wC, FC)) : (mC || (mC = !0, cC.lostToPadScreen(), IF()), void pF(wC, FC))) : (hC || (zF(), hC = !0), void kF(wC, gC.move, FC))
            },
            onDeactivate: CC => {
              (0, LC.j)() && cC.lostToPadScreen(), IF(CC)
            },
            onPeekFrame: FC => {
              (0, LC.j)() && (0, HC.c)(xC) && CC.hasPlayer() ? kF(FC, NC(FC, (0, GC.k)().swapSticks).move, performance.now(), !0) : IF()
            }
          }),
          xF = QC(CC),
          ZF = gF();
        return () => {
          IF(), CC.uninstall(), (0, NF.e)(!1), (0, JF.e)(!1), wC.k.unsubscribe(gC), wC.k.unsubscribe(EC), bF(), xF(), ZF(), WC.uninstall()
        }
      };
    var RF = zC(44763),
      OF = zC(2778),
      bF = zC(44675),
      xF = zC(8710),
      ZF = zC(8695),
      EF = zC(44679),
      QF = zC(42653),
      DF = zC(8724),
      uF = zC(44755),
      qF = zC(5074),
      dF = zC(5171);
    const hF = CC => {
        const FC = DF.c.indexOf(CC);
        if (FC < 0) throw new Error(`No core action "${CC}"`);
        return FC
      },
      TF = hF("primary-fire"),
      BF = hF("alt-fire"),
      XF = hF("mid-fire"),
      mF = hF("jump"),
      LF = hF("ReloadGun"),
      lF = hF("SwapCameraZoom"),
      eF = hF("Zoom"),
      sF = hF("TouchAction1"),
      jF = {
        SpecialAction1: hF("SpecialAction1"),
        SpecialAction2: hF("SpecialAction2")
      },
      KF = (CC, FC) => {
        (0, qF.s)(xF.eb.PadAction, CC, 0, 0, (0, qF.q)(FC, performance.now()))
      },
      YF = CC => {
        KF(CC, bF.Pd.Down)
      },
      rF = CC => {
        KF(CC, 0)
      },
      AF = CC => {
        YF(CC), rF(CC)
      },
      oF = () => {
        const CC = (0, QF.h)();
        return null !== CC && void 0 !== CC && CC.isCoreRunning ? CC : null
      },
      Cz = CC => bF.B.playerFlags(CC.api.apiView, 0),
      Fz = CC => null !== CC && bF.B.targetBlockId(CC.api.apiView, 0) !== bF.rd,
      zz = CC => {
        const FC = CC => function() {
          return (0, uF.c)(), CC(...arguments)
        };
        return {
          primaryFireDown: FC((CC => (KF(TF, bF.Pd.Down | (CC ? bF.Pd.Repeat : 0)), 0))),
          primaryFireUp: FC((() => {
            rF(TF)
          })),
          altFireDown: FC((() => (YF(BF), 0))),
          altFireUp: FC((() => {
            rF(BF)
          })),
          jumpDown: FC((() => {
            AF(mF)
          })),
          specialActionDown: FC((CC => {
            YF(jF[CC])
          })),
          specialActionUp: FC((CC => {
            rF(jF[CC])
          })),
          reloadGun: FC((() => {
            AF(LF)
          })),
          dropItem: FC((CC => {
            KF(bF.Rd.Drop, bF.Pd.Down | (CC ? bF.Pd.Stack : 0))
          })),
          swapCameraZoom: FC((() => {
            AF(lF)
          })),
          zoom: FC((CC => {
            CC ? YF(eF) : rF(eF)
          })),
          pickBlock: FC((() => (AF(XF), Fz(CC()))))
        }
      },
      Iz = () => {
        const CC = (0, IC.d)(),
          FC = new nC;
        let zC = !1;
        const wC = (CC, FC) => {
            (0, qF.s)(xF.eb.PadLook, bF.Vd.Rate, CC, FC, 0)
          },
          cC = () => {
            zC = !1, FC.reset(), wC(0, 0)
          };
        return {
          update: (IC, cC, gC) => {
            zC || (CC.discardPending(), zC = !0);
            const yC = MC(FC, IC, cC, gC, performance.now());
            wC(yC.yawRadPerSec, yC.pitchRadPerSec);
            const kC = CC.drainLookDelta();
            0 === kC.OE && 0 === kC.uE || (0, qF.s)(xF.eb.PadLook, bF.Vd.Gyro, kC.OE, kC.uE, 0)
          },
          release: cC,
          uninstall: cC
        }
      },
      wz = CC => {
        if (null === CC) return {
          bits: bF.Sd.Peek,
          flips: 0
        };
        const FC = CC.sneakHeld ? bF.Sd.SneakHeld : 0;
        return "hold" === CC.mode ? {
          bits: FC | bF.Sd.SneakHoldMode,
          flips: CC.sneakTogglePressed ? 1 : 0
        } : {
          bits: FC,
          flips: CC.sneakPressed || CC.sneakTogglePressed ? 1 : 0
        }
      },
      cz = CC => bF.Sd.Active | (CC.jumpHeld ? bF.Sd.JumpHeld : 0) | (CC.jumpPressed ? bF.Sd.JumpPressed : 0) | (CC.running ? bF.Sd.Running : 0) | (CC.sprintHeld ? bF.Sd.SprintHeld : 0),
      gz = () => {
        const CC = oF();
        return null !== CC && 0 !== (Cz(CC) & bF._d.PadSneakToggled)
      },
      yz = () => {
        const CC = zz(oF);
        let FC = !1,
          zC = null;
        const IC = () => {
          var CC;
          null === (CC = zC) || void 0 === CC || CC(), zC = null
        };
        return {
          bodies: () => CC,
          look: Iz(),
          move: (CC, zC) => {
            var wC;
            IC();
            const {
              bits: cC,
              flips: gC
            } = wz(zC);
            null !== (wC = oF()) && void 0 !== wC && wC.padMove(CC.x, CC.y, CC.magnitude, CC.headingOffset, cz(CC) | cC, gC) && (FC = !0), (0, NF.e)(gz())
          },
          stopMoving: () => {
            var CC;
            FC && (FC = !(null !== (CC = oF()) && void 0 !== CC && CC.padMove(0, 0, 0, 0, 0, 0)), IC(), zC = (0, ZF.w)((() => {
              IC(), (0, NF.e)(gz())
            })))
          },
          uninstall: IC,
          deviceChanged: CC => {
            var zC;
            "touch" === CC ? ((0, NF.e)(!1), null !== (zC = oF()) && void 0 !== zC && zC.padMove(0, 0, 0, 0, bF.Sd.EndToggle, 0) && (FC = !1)) : "gamepad" === CC && (0, NF.e)(gz())
          },
          hasPlayer: () => null !== oF(),
          isPlayerDead: () => {
            var CC;
            return !1 === (null === (CC = oF()) || void 0 === CC ? void 0 : CC.localPlayerAlive())
          },
          isReplayMode: () => {
            const CC = oF();
            return null !== CC && 0 !== (Cz(CC) & bF._d.Replay)
          },
          isFreeCameraOn: () => {
            const CC = oF();
            return null !== CC && 0 !== (Cz(CC) & bF._d.FreeCam)
          },
          targetsBlock: () => Fz(oF()),
          selectedSlotEmpty: () => {
            var CC;
            return !(null !== (CC = oF()) && void 0 !== CC && CC.items.held())
          },
          pickBlockAllowed: () => (0, RF.f)((CC => OF.d.get(CC))) && !!OF.d.get("canPickBlocks"),
          zoomAllowed: () => !!OF.d.get("canUseZoomKey"),
          scrollHotbar: CC => {
            KF(bF.Rd.Hotbar, bF.Pd.Down | (CC > 0 ? bF.Pd.Next : 0))
          },
          hasFullInventory: EF.n,
          hasLobbyTab: () => (0, dF.d)({
            lobbyLeaderboardInfo: OF.d.get("lobbyLeaderboardInfo"),
            lobbyManage: OF.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var CC, FC, zC, IC;
            const wC = oF();
            return {
              holdingGun: !1 !== (null === wC || void 0 === wC ? void 0 : wC.localPlayerAlive()) && "Gun" === (null === wC || void 0 === wC || null === (CC = wC.items.held()) || void 0 === CC || null === (FC = CC.typeObj) || void 0 === FC ? void 0 : FC.type),
              customButtons: null !== (zC = OF.d.get("customButtons")) && void 0 !== zC ? zC : null,
              touchscreenActionButton: null !== (IC = OF.d.get("touchscreenActionButton")) && void 0 !== IC ? IC : null
            }
          },
          pressTouchButton: CC => {
            CC ? YF(sF) : rF(sF)
          }
        }
      },
      kz = () => {
        const CC = HF(yz()),
          FC = hC(),
          zC = null;
        return () => {
          CC(), FC(), null === zC || void 0 === zC || zC()
        }
      }
  },
  44737: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC
    });
    var IC = zC(44744),
      wC = zC(43204);

    function cC(CC) {
      return {
        current: () => CC,
        watch: () => () => {}
      }
    }

    function gC() {}
    const yC = Object.freeze([0, 0, 0]),
      kC = {
        states: {
          health: cC({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: cC({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: cC({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: cC({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: cC({}),
          creativeVisibility: cC({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: cC(null),
          heldItemAim: cC({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: cC(!1),
          gliderBoostFuel: cC(0),
          flight: cC({
            canFly: !1,
            flying: !1
          }),
          crafting: cC({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: cC({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: cC({}),
          fullInventory: cC(!1),
          crosshairTarget: cC({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: cC(!0),
          freeCamera: cC({
            allowed: !1,
            movesFly: !1
          }),
          replay: cC(null),
          replayEdits: cC(null),
          replayRecorder: cC(wC.d),
          replayVideoExporting: cC(!1)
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
          selectHotbarSlot: gC,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: gC,
          setInventoryOpen: gC,
          changeIronChestPasskey: gC,
          dragReplayCamera: gC,
          applyTemporaryThirdPerson: gC,
          holdEmoteWheel: gC,
          recordFlyingMiddleText: gC,
          focusCrafting: gC,
          craftRecipe: () => ({
            kk: 0,
            Zg: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: gC,
          setShopOpen: gC,
          buyShopItem: gC,
          saveBedwarsQuickBuy: gC,
          setLobbyPromoShown: gC,
          lobbyManage: gC,
          sendChatMessage: () => !1,
          ignorePlayer: gC,
          reportPlayer: gC,
          reportWorldCodeChat: gC,
          requestDiscordReportKey: gC,
          reportLobbyOrGame: gC,
          playEmote: gC,
          updateMyCosmetic: gC,
          writeOnBoard: gC,
          writeBook: gC,
          writeNameTag: gC,
          setCustomLobbyBlock: gC,
          openIronChest: gC,
          sendCodeCollab: gC,
          clickCodeBlock: gC,
          bindCustomButtonKeys: gC,
          pressCustomButton: gC,
          moveReplayFreecam: gC,
          holdReplayFreecamVertical: gC,
          respawn: gC,
          wakeUp: gC,
          requestLeaderboard: gC,
          completeTask: gC,
          setServerCookie: gC,
          achievementRequest: gC,
          answerUiRequest: gC,
          chooseRewardedAd: gC,
          answerCreatorPurchase: gC,
          setCameraZoom: gC,
          setFreeCameraMovesFly: gC,
          setBlockHighlight: gC,
          setCrosshairInteractPrompt: gC,
          setLookSensitivity: gC,
          replayAction: gC,
          setReplayPlaying: gC,
          seekReplay: gC,
          setReplayCameraMode: gC,
          syncReplayCameraMode: gC,
          setReplayCameraKeyframe: gC,
          moveReplayCameraKeyframe: gC,
          deleteReplayCameraKeyframes: gC,
          setReplayPlaybackMark: gC,
          playReplayFromStart: gC,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: gC,
          exportReplayVideo: gC,
          toggleRecording: gC,
          saveClip: gC,
          setReplayViewerOpen: gC
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => IC.c,
          worldCodeAiGameState: () => IC.g
        },
        lookups: {
          localPos: () => yC,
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
  44755: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      f: () => cC,
      g: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC) {
      IC === CC && (IC = null)
    }

    function gC() {
      var CC;
      null === (CC = IC) || void 0 === CC || CC()
    }
  },
  44684: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => uC,
      D: () => OC,
      F: () => HC,
      I: () => VC,
      J: () => xC,
      L: () => SC,
      O: () => PC,
      P: () => tC,
      T: () => RC,
      X: () => EC,
      Z: () => NC,
      _: () => dC,
      cb: () => fC,
      d: () => wC,
      eb: () => JC,
      fb: () => UC,
      g: () => DC,
      gb: () => WC,
      j: () => QC,
      m: () => ZC,
      q: () => MC,
      t: () => iC,
      w: () => bC,
      x: () => qC,
      z: () => aC
    });
    var IC = zC(4793);
    const wC = {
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

    function cC(CC, FC) {
      return !ArrayBuffer.isView(CC) || CC instanceof DataView ? Array.isArray(CC) ? CC.map((CC => FC(CC))) : CC : Array.from(CC, (CC => FC(CC)))
    }

    function gC(CC) {
      if ("string" !== typeof CC) return CC;
      for (let FC = 0; FC < CC.length; FC++) {
        const zC = CC.charCodeAt(FC);
        if (zC >= 55296 && zC <= 57343) return kC.decode(yC.encode(CC))
      }
      return CC
    }
    const yC = new TextEncoder,
      kC = new TextDecoder;

    function GC(CC) {
      return CC
    }
    let vC;

    function pC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [gC(CC.policy), gC(CC.Hy)]
    }

    function nC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [cC(CC.Jg, GC), cC(CC.zy, GC)]
    }

    function MC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.ty), gC(FC.Jy)];
      var FC
    }

    function NC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.id, FC.accepted];
      var FC
    }

    function iC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.QF, gC(FC.DF), FC.uF, gC(FC.hF), FC.mF, FC.LF, FC.Lp, gC(FC.lp), gC(FC.ep)];
      var FC
    }

    function tC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.Wy, GC), FC.Vy];
      var FC
    }

    function JC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.py, (CC => gC(CC))), gC(FC.ny), FC.My];
      var FC
    }

    function fC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.yG, GC), gC(FC.kG), gC(FC.GG), FC.vG];
      var FC
    }

    function UC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Pc), gC(FC.Wc)];
      var FC
    }

    function SC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Wk)];
      var FC
    }

    function PC(CC) {
      return gC(CC)
    }

    function WC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Ry), gC(FC.Oy), gC(FC.policy), gC(FC.Hy), cC(FC.xy, (CC => gC(CC)))];
      var FC
    }

    function VC(CC) {
      return pC(CC)
    }

    function aC(CC) {
      return pC(CC)
    }

    function HC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Gk)];
      var FC
    }

    function RC(CC) {
      return CC
    }

    function OC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Tg), gC(FC.Bg)];
      var FC
    }

    function bC(CC) {
      return gC(CC)
    }

    function xC(CC) {
      return nC(CC)
    }

    function ZC(CC) {
      return nC(CC)
    }

    function EC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Og)];
      var FC
    }

    function QC(CC) {
      return (vC ??= (0, IC.f)().map((CC => CC.name)), vC).map((FC => {
        return "string" === typeof(zC = CC[FC]) ? gC(zC) : cC(zC, GC);
        var zC
      }))
    }

    function DC(CC) {
      return gC(CC)
    }

    function uC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Dy), gC(FC.uy)];
      var FC
    }

    function qC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.By), FC.accepted, FC.Xy];
      var FC
    }

    function dC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.og, FC.Cy, FC.Fy];
      var FC
    }
  },
  44763: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      f: () => wC
    });
    const IC = ["creative", "useCreativeInventory"];

    function wC(CC) {
      return Boolean(CC("creative")) || Boolean(CC("useCreativeInventory"))
    }
  },
  43390: (CC, FC, zC) => {
    function IC(CC) {
      return CC.includes("Leaf Bed")
    }

    function wC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !IC(CC)
    }

    function cC(CC) {
      return CC.includes(" Strongbed")
    }

    function gC(CC) {
      return IC(CC) || wC(CC) || cC(CC)
    }
    zC.d(FC, {
      e: () => gC,
      g: () => IC,
      j: () => cC,
      l: () => wC
    })
  },
  43387: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(43390),
      wC = zC(10683);
    let cC = null;

    function gC() {
      if (null !== cC) return cC;
      const CC = [],
        FC = [],
        zC = [],
        gC = [];
      for (const cC of Object.keys(wC.l))(0, IC.g)(cC) ? CC.push(cC) : (0, IC.l)(cC) && FC.push(cC), (0, IC.j)(cC) && zC.push(cC), (cC.includes(" Bed Head") || cC.includes(" Strongbed Head")) && gC.push(cC);
      return cC = {
        leafBeds: CC,
        woolBeds: FC,
        strongBeds: zC,
        beds: [...CC, ...FC, ...zC],
        bedHeads: gC
      }, cC
    }
    const yC = {
      get leafBeds() {
        return gC().leafBeds
      },
      get woolBeds() {
        return gC().woolBeds
      },
      get strongBeds() {
        return gC().strongBeds
      },
      get beds() {
        return gC().beds
      },
      get bedHeads() {
        return gC().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43381: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => wC,
      h: () => kC,
      i: () => cC,
      j: () => GC,
      k: () => IC,
      o: () => yC
    });
    let IC = function(CC) {
        return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
      }({}),
      wC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.OBSIDIAN = 1] = "OBSIDIAN", CC[CC.SPEED = 2] = "SPEED", CC
      }({}),
      cC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.IRON = 1] = "IRON", CC[CC.GOLD = 2] = "GOLD", CC[CC.DIAMOND = 3] = "DIAMOND", CC
      }({}),
      gC = function(CC) {
        return CC[CC.YELLOW = 0] = "YELLOW", CC[CC.WHITE = 1] = "WHITE", CC[CC.RED = 2] = "RED", CC[CC.PURPLE = 3] = "PURPLE", CC[CC.PINK = 4] = "PINK", CC[CC.ORANGE = 5] = "ORANGE", CC[CC.MAGENTA = 6] = "MAGENTA", CC[CC.LIME = 7] = "LIME", CC[CC.LIGHT_GRAY = 8] = "LIGHT_GRAY", CC[CC.LIGHT_BLUE = 9] = "LIGHT_BLUE", CC[CC.GREEN = 10] = "GREEN", CC[CC.GRAY = 11] = "GRAY", CC[CC.CYAN = 12] = "CYAN", CC[CC.BROWN = 13] = "BROWN", CC[CC.BLUE = 14] = "BLUE", CC[CC.BLACK = 15] = "BLACK", CC
      }({}),
      yC = function(CC) {
        return CC[CC.ROTATION_1 = 0] = "ROTATION_1", CC[CC.ROTATION_2 = 1] = "ROTATION_2", CC[CC.ROTATION_3 = 2] = "ROTATION_3", CC[CC.ROTATION_4 = 3] = "ROTATION_4", CC
      }({}),
      kC = function(CC) {
        return CC[CC.KART = 0] = "KART", CC[CC.OFF_ROADER = 1] = "OFF_ROADER", CC[CC.CAR = 2] = "CAR", CC[CC.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", CC[CC.ARMORED_CAR = 4] = "ARMORED_CAR", CC[CC.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", CC[CC.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", CC[CC.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", CC
      }({});
    IC.DEFAULT, IC.BOAT, wC.SPEED, IC.GLIDER, cC.DIAMOND, IC.BALLOON, gC.BLACK, IC.SLEEPING, yC.ROTATION_4, IC.RIDING_MOB, IC.CAR, kC.MOONSTONE_MINING_DRILL, IC.HOVERCRAFT;
    let GC = function(CC) {
      return CC[CC.NORMAL = 0] = "NORMAL", CC[CC.GLIDING = 1] = "GLIDING", CC[CC.FLOATING = 2] = "FLOATING", CC
    }({})
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
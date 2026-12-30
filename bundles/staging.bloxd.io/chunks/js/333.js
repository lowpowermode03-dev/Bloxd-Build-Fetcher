export const id = 333;
export const ids = [333];
export const modules = {
  44826: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      f: () => mD
    });
    const cD = "The world isn't loaded, so no blocks can be seen.",
      mD = "The world isn't loaded, so nothing in it can be seen."
  },
  43398: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => MD,
      f: () => wD
    });
    var cD = aD(4753),
      mD = aD(2e3),
      kD = aD(70),
      TD = aD(43402),
      vD = aD(4705),
      nD = aD(1645),
      sD = aD(2772),
      ID = aD(2729),
      uD = aD(2012),
      yD = aD(1522),
      SD = aD(43408),
      CD = aD(1399),
      FD = aD.n(CD),
      jD = aD(1803),
      VD = aD(25),
      eD = aD(1911),
      bD = aD(1606),
      WD = aD(1435);
    const wD = "SleepingOverlay";

    function MD() {
      const {
        t: DD
      } = (0, yD.H)(), {
        hideAds: ED
      } = (0, VD.n)(["hideAds"]), [aD, CD] = (0, kD.useState)(!1), [MD, PD] = (0, kD.useState)(null), [ND, GD] = (0, kD.useState)(1), [tD, KD] = (0, kD.useState)(!1), [HD, QD] = (0, kD.useState)(!1), rD = HD || ED, qD = (0, kD.useRef)(0), BD = (0, kD.useRef)(!1), JD = (0, kD.useRef)(!1), RD = (0, kD.useRef)(), XD = (0, kD.useRef)(null);

      function oD() {
        const DD = HD ? "Rested Speed" : null;
        sD.gameBridge.send("wakeUp", rD ? null !== MD && void 0 !== MD ? MD : DD : null), XD.current = null, CD(!1), PD(null), GD(1), KD(!1), QD(!1)
      }

      function LD() {
        return !tD && (oD(), !0)
      }
      return (0, mD.e)("PlayerPhysicsTypeUpdate", (DD => {
        DD !== XD.current && (XD.current = DD, DD === TD.p.SLEEPING ? (JD.current || (qD.current = sD.gameBridge.lookup("cameraZoom", null), JD.current = !0), BD.current = !0, sD.gameBridge.send("setCameraZoom", 3), CD(!0), GD(function() {
          for (const DD of sD.gameBridge.lookup("blocksStandingOn", null)) {
            if (SD.d.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
            if (SD.d.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
            if (SD.d.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
          }
          return 1
        }())) : (JD.current = !1, CD(!1), PD(null), GD(1)))
      })), (0, kD.useEffect)((() => () => {
        (0, nD.s)(wD)
      }), []), (0, kD.useEffect)((() => {
        aD ? (0, nD.v)(wD) : ((0, nD.s)(wD), BD.current && (sD.gameBridge.send("setCameraZoom", qD.current), BD.current = !1))
      }), [aD]), (0, bD.v)("overlay", RD, LD, aD), (0, WD.jsx)(cD.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: aD,
        timeout: 300,
        nodeRef: RD,
        unmountOnExit: !0,
        children: (0, WD.jsx)("div", {
          ref: RD,
          "data-click-sound": "off",
          onClick: DD => {
            LD() && DD.stopPropagation()
          },
          children: (0, WD.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [ED && (0, WD.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: DD("classicGame:chooseARestedPerk")
            }), (0, WD.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: vD.g.map((aD => (0, WD.jsxs)(AD, {
                restedEffect: aD,
                Sv: MD,
                setChosenRestedEffect: PD,
                canClear: ED,
                children: [(0, WD.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, WD.jsx)(ID.c, {
                    text: [{
                      icon: aD
                    }]
                  }), vD.d[aD].shortName]
                }), (0, WD.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: DD(vD.d[aD].description, {
                    time: vD.d[aD].effectLevelDurations[ND] / 6e4
                  })
                })]
              }, aD)))
            }), (0, WD.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, WD.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, WD.jsxs)(uD.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: DD => {
                  rD ? oD() : (KD(!0), (0, jD.cb)((() => {
                    KD(!1), QD(!0)
                  }), !0)), DD.stopPropagation()
                },
                loading: tD,
                children: [!rD && (0, WD.jsxs)(WD.Fragment, {
                  children: [(0, WD.jsx)(eD.e, {
                    name: "film"
                  }), " ", DD("classicGame:watchAdToGetRestedPerk")]
                }), rD && DD("classicGame:wakeUp")]
              }), (0, WD.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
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
    const AD = (0, kD.memo)((function(DD) {
      let {
        children: ED,
        restedEffect: aD,
        Sv: cD,
        setChosenRestedEffect: mD,
        canClear: kD
      } = DD;
      return aD === cD ? (0, WD.jsx)(uD.m, {
        onClick: DD => {
          kD && mD(null), DD.stopPropagation()
        },
        children: ED
      }) : (0, WD.jsx)(uD.i, {
        onClick: DD => {
          mD(aD), DD.stopPropagation()
        },
        children: ED
      })
    }))
  },
  44737: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startWasmPadGameplay: () => YE
    });
    var cD = aD(13790);
    var mD = aD(28),
      kD = aD(13687),
      TD = aD(13697),
      vD = aD(13099),
      nD = aD(13125),
      sD = aD(13107),
      ID = aD(13060);
    class uD {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(DD, ED, aD) {
        const cD = (0, ID.m)(DD, ED.lookDeadzone);
        if (Math.hypot(cD.x, cD.y) < .9 || Math.abs(cD.x) < Math.abs(cD.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = aD);
        const mD = (kD = ED.lookSensitivityX, Math.min(1, 100 / kD));
        var kD;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (aD - this.fullTiltSinceMs - 250 * mD) / (200 * mD)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const yD = (DD, ED, aD, cD, mD) => {
        let kD = 1;
        return "boost" === aD.lookCurve ? kD = DD.update(ED, aD, mD) : DD.reset(),
          function(DD, ED) {
            let {
              yawBoost: aD = 1,
              aiming: cD = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const mD = (0, ID.i)((0, ID.m)(DD, ED.lookDeadzone), ED.lookCurve),
              kD = 220 * Math.PI / 180,
              TD = cD ? ED.aimLookSensitivity / 100 : 1,
              vD = ED.lookSensitivityX / 100 * TD,
              nD = ED.lookSensitivityY / 100 * TD;
            return {
              yawRadPerSec: mD.x * kD * vD * aD * (ED.invertLookX ? -1 : 1),
              pitchRadPerSec: mD.y * kD * .7 * nD * (ED.invertLookY ? -1 : 1)
            }
          }(ED, aD, {
            yawBoost: kD,
            aiming: cD
          })
      },
      SD = (DD, ED) => ED ? {
        move: DD.rightStick,
        look: DD.leftStick
      } : {
        move: DD.leftStick,
        look: DD.rightStick
      };
    var CD = aD(1645),
      FD = aD(7316),
      jD = aD(43398),
      VD = aD(2441),
      eD = aD(1518),
      bD = aD(13132),
      WD = aD(13600),
      wD = aD(13721);
    const MD = {
        emoteWheel: kD.e,
        quickChatWheel: WD.c,
        actionWheel: wD.m
      },
      AD = Object.keys(MD),
      PD = "dead",
      ND = DD => (0, CD.q)().includes(DD),
      GD = [{
        isOpen: kD.f,
        openButton: () => (0, vD.g)("emoteWheel"),
        aim: DD => {
          mD.l.Ou("emoteWheelPadAim", DD)
        },
        commit: DD => {
          mD.l.Ou("requestEmoteWheelPadCommit", DD)
        },
        close: () => {
          mD.l.Ou("requestEmoteWheelClose")
        }
      }, {
        isOpen: WD.c,
        openButton: () => (0, vD.g)("chat"),
        aim: DD => {
          mD.l.Ou(WD.g, DD)
        },
        commit: DD => {
          mD.l.Ou(WD.n, DD)
        },
        close: () => {
          mD.l.Ou(WD.j)
        },
        keptOpenBy: [PD]
      }, {
        isOpen: wD.m,
        openButton: () => (0, vD.g)("actionButton"),
        aim: DD => {
          mD.l.Ou(wD.c, DD)
        },
        commit: DD => {
          mD.l.Ou(wD.i, DD)
        },
        close: () => {
          mD.l.Ou(wD.g)
        }
      }],
      tD = () => {
        var DD;
        return null !== (DD = GD.find((DD => DD.isOpen()))) && void 0 !== DD ? DD : null
      },
      KD = DD => (0, vD.M)(DD.openButton()),
      HD = (DD, ED) => !(0, ID.I)(DD.frame.values, ED);
    var QD = aD(25),
      rD = aD(2238),
      qD = aD(7386),
      BD = aD(13588),
      JD = aD(13127),
      RD = aD(1934),
      XD = aD(2364),
      oD = aD(13562),
      LD = aD(13713),
      xD = aD(2772),
      iD = aD(13635),
      zD = aD(13631),
      fD = aD(13597);
    class lD {
      constructor() {
        this.lostAtMs = null
      }
      update(DD, ED) {
        return DD ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ED, ED - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class hD {
      constructor(DD, ED) {
        this.press = DD, this.release = ED, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(DD, ED, aD, cD) {
        if (DD && null === this.downAtMs) return this.downAtMs = aD, this.latched = cD, void(this.token = this.press(cD));
        null !== this.downAtMs && (this.latched ? DD && this.end() : !ED && aD - this.downAtMs >= 40 && this.end())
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
        const DD = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(DD)
      }
    }
    const YD = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      UD = DD => {
        let ED = null;
        const aD = new fD.c,
          cD = () => {
            ED && (((DD, ED, aD) => {
              switch (aD.kind) {
                case "reload":
                  return void ED.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ED.specialActionUp(aD.action);
                case "customButton":
                  return void xD.gameBridge.send("pressCustomButton", {
                    id: aD.id,
                    down: !1
                  });
                case "touchButton":
                  DD.pressTouchButton(!1)
              }
            })(DD, ED.bodies, ED.action), ED = null)
          },
          kD = (aD, mD, kD, TD) => {
            cD(), ED = {
              action: mD,
              bodies: aD,
              heldBy: kD,
              atMs: TD
            }, ((DD, ED, aD) => {
              switch (aD.kind) {
                case "reload":
                  return ED.reloadGun(), void ED.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ED.specialActionDown(aD.action);
                case "customButton":
                  return void xD.gameBridge.send("pressCustomButton", {
                    id: aD.id,
                    down: !0
                  });
                case "touchButton":
                  DD.pressTouchButton(!0)
              }
            })(DD, aD, mD)
          };
        return {
          update: (TD, sD, uD, yD) => {
            var SD;
            const CD = (0, iD.n)(DD.contextActionInputs()),
              FD = null !== (SD = CD[0]) && void 0 !== SD ? SD : YD;
            (0, zD.e)((0, iD.i)(FD) ? FD : null);
            const jD = (0, iD.e)(CD);
            (0, zD.i)(jD);
            const VD = (0, vD.g)("actionButton");
            if (jD) {
              const DD = aD.update(sD.wasPressed(VD), sD.isHeld(VD), uD, yD);
              "tap" === DD ? kD(TD, FD, [VD], uD) : "hold" === DD && (nD.e.consumeButton(VD), mD.l.Ou(wD.j, CD))
            } else aD.release(), sD.wasPressed(VD) && kD(TD, FD, [VD], uD);
            ED && uD - ED.atMs >= 40 && !ED.heldBy.some((DD => (0, ID.I)(sD.frame.values, DD))) && cD()
          },
          pressPicked: (DD, ED) => {
            kD(DD, ED, [(0, vD.g)("menuConfirm"), (0, vD.g)("actionButton")], performance.now())
          },
          release: () => {
            aD.release(), cD(), (0, zD.e)(null), (0, zD.i)(!1)
          }
        }
      };
    var pD = aD(13055);
    var gD = aD(13640),
      ZD = aD(442),
      OD = aD(4997),
      dD = aD(13122),
      DE = aD(13785);
    class EE {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(DD, ED) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ED, this.graceEndsMs = ED + 500);
        const aD = ED < this.graceEndsMs;
        return aD && (DD.sneakPressed || DD.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ED + 300))), DD.sneakHeld ? aD && DD.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: DD.sneakHeld && !this.ignoringHeld,
          sneakPressed: DD.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: DD.sneakTogglePressed && !aD
        }
      }
    }
    var aE = aD(13766),
      cE = aD(13649),
      mE = aD(13658),
      kE = aD(13661);
    class TE {
      constructor(DD) {
        this.bodies = DD, this.gesture = new fD.c, this.zoomBodies = null
      }
      update(DD, ED, aD, cD, mD) {
        if (!mD) return this.release(), DD.wasPressed(ED);
        if (null !== this.zoomBodies) return DD.isHeld(ED) || this.endZoom(), !1;
        const kD = this.gesture.update(DD.wasPressed(ED), DD.isHeld(ED), aD, cD);
        return "hold" === kD && DD.isHeld(ED) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === kD
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var DD;
        null === (DD = this.zoomBodies) || void 0 === DD || DD.zoom(!1), this.zoomBodies = null
      }
    }
    var vE = aD(13566),
      nE = aD(13609);
    const sE = () => vE.d[(0, sD.h)().tapHoldTime].wheelMs,
      IE = () => ((0, BD.c)(), (0, nE.d)("controllerMenuKey")),
      uE = (DD, ED, aD) => new hD((aD => {
        const cD = DD.bodies();
        return {
          bodies: cD,
          press: ED(cD, aD)
        }
      }), (DD => {
        let {
          bodies: ED,
          press: cD
        } = DD;
        aD(ED, cD)
      })),
      yE = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      SE = DD => {
        const ED = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let aD = yE;
        const kD = new EE,
          TD = mD.l.subscribe("appManagerUpdated|activeInputDevice", (ED => {
            DD.deviceChanged(ED)
          }));
        let uD = null,
          yD = 0;
        const CD = () => {
          uD = null, (0, cE.h)(null)
        };
        let GD = !1;
        const tD = new lD,
          KD = DD.look,
          HD = new fD.c,
          BD = new fD.c,
          xD = UD(DD),
          iD = mD.l.subscribe(wD.l, (ED => {
            xD.pressPicked(DD.bodies(), ED)
          })),
          zD = uE(DD, ((DD, ED) => DD.primaryFireDown(!ED)), ((DD, ED) => {
            DD.primaryFireUp(ED)
          })),
          hD = uE(DD, (DD => DD.altFireDown()), ((DD, ED) => {
            DD.altFireUp(ED)
          }));
        let YD = !1,
          nE = -1 / 0,
          SE = !1,
          CE = !1;
        const FE = (0, oD.b)(ID.eb),
          jE = (0, oD.b)(ID.eb),
          VE = new fD.c;
        let eE = !1;
        const bE = new TE((() => DD.bodies())),
          WE = () => {
            FE.reset(), jE.reset(), VE.release(), bE.release(), (0, kE.f)(!1), KD.release(), zD.cancel(), (0, mE.e)(!1), hD.cancel(), xD.release(), HD.release(), BD.release(), CD()
          },
          wE = function() {
            let cD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            WE(), SE = !1, cD || (YD = !1, aD = yE, Object.assign(ED, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), DD.stopMoving())
          };
        let ME = !1;
        const AE = function(cD, TD, nD) {
            let uD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, RD.g)()) return void(ME || (ME = !0, YD = !1, DD.stopMoving()));
            ME = !1;
            const yD = (0, sD.h)(),
              SD = ((DD, ED) => {
                const aD = (0, ID.m)(DD, ED),
                  cD = Math.min(1, Math.hypot(aD.x, aD.y));
                return {
                  magnitude: cD,
                  speed: Math.min(1, cD / .8),
                  headingOffset: 0 === cD ? 0 : Math.atan2(aD.x, -aD.y),
                  x: aD.x,
                  y: aD.y
                }
              })(TD, yD.moveDeadzone),
              CD = (0, vD.g)("sprint");
            aD = ((DD, ED) => {
              let {
                sprintPressed: aD,
                magnitude: cD,
                autoSprint: mD,
                nowMs: kD
              } = ED;
              const TD = aD ? kD : DD.latchedAtMs,
                vD = (DD => {
                  let {
                    running: ED,
                    magnitude: aD,
                    sprintPressed: cD,
                    autoSprint: mD
                  } = DD;
                  return !(aD < .5) && (!!cD || !!(mD && aD >= .9) || ED)
                })({
                  running: DD.running,
                  magnitude: cD,
                  sprintPressed: kD - TD <= 1e3,
                  autoSprint: mD
                });
              return {
                running: vD,
                latchedAtMs: vD ? -1 / 0 : TD
              }
            })(aD, {
              sprintPressed: cD.wasPressed(CD),
              magnitude: SD.magnitude,
              autoSprint: yD.autoSprint,
              nowMs: nD
            }), ED.running = aD.running, ED.sprintHeld = cD.isHeld(CD), ED.x = SD.x, ED.y = SD.y, ED.magnitude = SD.speed, ED.headingOffset = SD.headingOffset, SD.magnitude > 0 && (!YD || nD - nE >= 1e3) && (nE = nD, mD.l.Ou("stickMoved")), YD = SD.magnitude > 0;
            const FD = (0, vD.g)("jump");
            if (ED.jumpHeld = cD.isHeld(FD), ED.jumpPressed = cD.wasPressed(FD), ED.jumpPressed && DD.bodies().jumpDown(), uD) return void DD.move(ED, null);
            const jD = (0, vD.g)("sneak"),
              VD = kD.filter({
                sneakHeld: cD.isHeld(jD),
                sneakPressed: cD.wasPressed(jD),
                sneakTogglePressed: bE.update(cD, (0, vD.g)("sneakToggle"), nD, sE(), DD.zoomAllowed())
              }, nD);
            DD.move(ED, {
              ...VD,
              mode: yD.sneakMode
            })
          },
          PE = (DD, ED) => {
            const aD = (0, vD.g)("chat");
            if ("off" === (0, sD.h)().quickChat) return void(DD.wasPressed(aD) && (nD.e.consumeButton(aD), mD.l.Ou(gD.b)));
            const cD = HD.update(DD.wasPressed(aD), DD.isHeld(aD), ED, sE());
            "tap" === cD || "hold" === cD && null === (0, XD.e)() ? mD.l.Ou(gD.b) : "hold" === cD && (nD.e.consumeButton(aD), mD.l.Ou(WD.r))
          },
          NE = (ED, aD) => {
            ((DD, ED) => {
              const aD = (0, LD.b)(),
                cD = (0, vD.g)("emoteWheel");
              if ("wheel" === (0, sD.h)().emoteButton) return DD.wasPressed(cD) && (nD.e.consumeButton(cD), mD.l.Ou("requestEmoteWheelPadOpen", !0)), (0, LD.b)() !== aD;
              const kD = BD.update(DD.wasPressed(cD), DD.isHeld(cD), ED, sE());
              return "tap" === kD ? mD.l.Ou("requestEmoteRepeatLast") : "hold" === kD && (nD.e.consumeButton(cD), mD.l.Ou("requestEmoteWheelPadOpen", !1)), (0, LD.b)() !== aD
            })(ED, aD) || PE(ED, aD), ED.wasPressed((0, vD.g)("inventory")) && (nD.e.consumeButton((0, vD.g)("inventory")), (0, rD.P)(IE(), "inventory", DD.hasFullInventory())), ED.wasPressed((0, vD.g)("pause")) && (nD.e.consumeButton((0, vD.g)("pause")), (0, qD.e)(IE())), ED.wasPressed((0, vD.g)("leaderboard")) && !(0, FD.g)() && (nD.e.consumeButton((0, vD.g)("leaderboard")), ((DD, ED) => {
              if ("shop" === (0, dD.d)()) return mD.l.Ou(DE.l), void(0, rD.S)(DD, ZD.p.SHOP, !0);
              (0, rD.V)(DD, ED, (0, OD.x)())
            })(IE(), DD.hasLobbyTab()))
          },
          GE = (ED, aD) => {
            const cD = DD.bodies();
            ((ED, aD) => {
              const cD = (0, vD.g)("attack"),
                mD = ED.wasPressed(cD);
              mD && !zD.isLatched() && (GD = DD.targetsBlock()), zD.update(mD, ED.isHeld(cD), aD, "toggle" === (0, sD.h)().attackMode), zD.isLatched() && GD ? tD.update(DD.targetsBlock(), aD) && zD.unlatch() : tD.reset(), (0, mE.e)(zD.isLatched())
            })(ED, aD), hD.update(ED.wasPressed((0, vD.g)("use")), ED.isHeld((0, vD.g)("use")), aD, !1), FE.update(ED.isHeld((0, vD.g)("hotbarPrevious")), aD) && DD.scrollHotbar(-1), jE.update(ED.isHeld((0, vD.g)("hotbarNext")), aD) && DD.scrollHotbar(1), ((ED, aD, cD) => {
              const mD = (0, vD.g)("perspective"),
                kD = (0, vD.g)("pickBlock"),
                TD = DD.pickBlockAllowed();
              (0, kE.f)(TD && !eE && DD.targetsBlock());
              const nD = () => {
                aD.pickBlock() && (eE = !0, (0, kE.f)(!1))
              };
              if (!TD || kD !== mD) return VE.release(), ED.wasPressed(mD) && aD.swapCameraZoom(), void(TD && ED.wasPressed(kD) && nD());
              const sD = VE.update(ED.wasPressed(kD), ED.isHeld(kD), cD, sE());
              "tap" === sD ? nD() : "hold" === sD && aD.swapCameraZoom()
            })(ED, cD, aD), ((ED, aD, cD) => {
              const mD = (0, vD.g)("drop");
              if (ED.wasPressed(mD)) {
                aD.dropItem(!1);
                const DD = (0, sD.h)();
                "off" !== DD.buttonRepeat && (uD = cD, yD = vE.d[DD.tapHoldTime].dropStackMs, (0, cE.h)(yD))
              }
              null !== uD && (!ED.isHeld(mD) || DD.selectedSlotEmpty() ? CD() : cD - uD >= yD && (CD(), aD.dropItem(!0)))
            })(ED, cD, aD), xD.update(cD, ED, aD, sE()), NE(ED, aD)
          },
          tE = nD.e.register({
            name: "gameplay",
            isActive: () => {
              const ED = YD && "keyboardMouse" === QD.d.get("activeInputDevice") && !(0, JD.F)(),
                aD = (0, JD.l)() ? [PD] : [];
              return ((0, JD.l)() || ED) && (0, bD.f)(aD) && DD.hasPlayer()
            },
            onFrame: DD => {
              const ED = performance.now(),
                aD = (0, sD.h)(),
                mD = ((DD, ED) => ED ? {
                  ...DD,
                  isHeld: aD => aD !== ED && DD.isHeld(aD),
                  wasPressed: aD => aD !== ED && DD.wasPressed(aD),
                  wasReleased: aD => aD !== ED && DD.wasReleased(aD),
                  value: aD => aD === ED ? 0 : DD.value(aD)
                } : DD)(DD, ((DD, ED, aD) => aD && DD.gyroAiming && "button" === DD.gyroActivation && DD.gyroButton !== ED ? DD.gyroButton : null)(aD, (0, vD.g)("pause"), (0, cD.e)().isSupported())),
                TD = SD(mD, aD.swapSticks);
              return (0, JD.l)() ? (SE = !1, (0, bD.f)() ? (CE = !1, KD.update(TD.look, aD, mD.isHeld((0, vD.g)("use"))), AE(mD, TD.move, ED), void GE(mD, ED)) : (CE || (CE = !0, kD.lostToPadScreen(), wE()), void PE(mD, ED))) : (SE || (WE(), SE = !0), void AE(mD, TD.move, ED))
            },
            onDeactivate: DD => {
              (0, JD.l)() && kD.lostToPadScreen(), wE(DD)
            },
            onPeekFrame: ED => {
              (0, JD.l)() && (0, bD.f)(AD) && DD.hasPlayer() ? AE(ED, SD(ED, (0, sD.h)().swapSticks).move, performance.now(), !0) : wE()
            }
          }),
          KE = (DD => {
            const ED = [(0, bD.i)(PD, (() => DD.hasPlayer() && DD.isPlayerDead())), (0, bD.i)("sleeping", (() => ND(jD.f))), (0, bD.i)("turnstile", (() => ND(eD.h))), (0, bD.i)("videoAd", VD.f), (0, bD.i)("replay", (() => (0, FD.g)() || DD.isReplayMode())), (0, bD.i)("freeCamera", (() => DD.isFreeCameraOn())), ...Object.entries(MD).map((DD => {
              let [ED, aD] = DD;
              return (0, bD.i)(ED, aD)
            }))];
            return () => {
              for (const DD of ED) DD()
            }
          })(DD),
          HE = (() => {
            const DD = mD.l.subscribe(pD.e, (DD => {
              !DD && (0, JD.l)() && "inGame" === QD.d.get("gameState") && mD.l.Ou("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              mD.l.unsubscribe(DD)
            }
          })();
        return () => {
          wE(), DD.uninstall(), (0, aE.e)(!1), (0, kE.f)(!1), mD.l.unsubscribe(TD), mD.l.unsubscribe(iD), tE(), KE(), HE(), KD.uninstall()
        }
      };
    var CE = aD(44850),
      FE = aD(2797),
      jE = aD(44745),
      VE = aD(8578),
      eE = aD(8559),
      bE = aD(44750),
      WE = aD(42683),
      wE = aD(8590),
      ME = aD(44841),
      AE = aD(4945),
      PE = aD(5037);
    const NE = DD => {
        const ED = wE.c.indexOf(DD);
        if (ED < 0) throw new Error(`No core action "${DD}"`);
        return ED
      },
      GE = NE("primary-fire"),
      tE = NE("alt-fire"),
      KE = NE("mid-fire"),
      HE = NE("jump"),
      QE = NE("ReloadGun"),
      rE = NE("SwapCameraZoom"),
      qE = NE("Zoom"),
      BE = NE("TouchAction1"),
      JE = {
        SpecialAction1: NE("SpecialAction1"),
        SpecialAction2: NE("SpecialAction2")
      },
      RE = (DD, ED) => {
        (0, AE.q)(VE.pb.PadAction, DD, 0, 0, (0, AE.o)(ED, performance.now()))
      },
      XE = DD => {
        RE(DD, jE.pd.Down)
      },
      oE = DD => {
        RE(DD, 0)
      },
      LE = DD => {
        XE(DD), oE(DD)
      },
      xE = () => {
        const DD = (0, WE.e)();
        return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
      },
      iE = DD => jE.r.playerFlags(DD.api.apiView, 0),
      zE = DD => null !== DD && jE.r.targetBlockId(DD.api.apiView, 0) !== jE.Sc,
      fE = () => {
        const DD = (0, cD.e)(),
          ED = new uD;
        let aD = !1;
        const mD = (DD, ED) => {
            (0, AE.q)(VE.pb.PadLook, jE.wd.Rate, DD, ED, 0)
          },
          kD = () => {
            aD = !1, ED.reset(), mD(0, 0)
          };
        return {
          update: (cD, kD, TD) => {
            aD || (DD.discardPending(), aD = !0);
            const vD = yD(ED, cD, kD, TD, performance.now());
            mD(vD.yawRadPerSec, vD.pitchRadPerSec);
            const nD = DD.drainLookDelta();
            0 === nD.FQ && 0 === nD.JQ || (0, AE.q)(VE.pb.PadLook, jE.wd.Gyro, nD.FQ, nD.JQ, 0)
          },
          release: kD,
          uninstall: kD
        }
      },
      lE = () => {
        const DD = xE();
        return null !== DD && 0 !== (iE(DD) & jE.Bd.PadSneakToggled)
      },
      hE = () => {
        const DD = (DD => {
          const ED = DD => function() {
            return (0, ME.c)(), DD(...arguments)
          };
          return {
            primaryFireDown: ED((DD => (RE(GE, jE.pd.Down | (DD ? jE.pd.Repeat : 0)), 0))),
            primaryFireUp: ED((() => {
              oE(GE)
            })),
            altFireDown: ED((() => (XE(tE), 0))),
            altFireUp: ED((() => {
              oE(tE)
            })),
            jumpDown: ED((() => {
              LE(HE)
            })),
            specialActionDown: ED((DD => {
              XE(JE[DD])
            })),
            specialActionUp: ED((DD => {
              oE(JE[DD])
            })),
            reloadGun: ED((() => {
              LE(QE)
            })),
            dropItem: ED((DD => {
              RE(jE.td.Drop, jE.pd.Down | (DD ? jE.pd.Stack : 0))
            })),
            swapCameraZoom: ED((() => {
              LE(rE)
            })),
            zoom: ED((DD => {
              DD ? XE(qE) : oE(qE)
            })),
            pickBlock: ED((() => (LE(KE), zE(DD()))))
          }
        })(xE);
        let ED = !1,
          aD = null;
        const cD = () => {
          var DD;
          null === (DD = aD) || void 0 === DD || DD(), aD = null
        };
        return {
          bodies: () => DD,
          look: fE(),
          move: (DD, aD) => {
            var mD;
            cD();
            const {
              bits: kD,
              flips: TD
            } = (DD => {
              if (null === DD) return {
                bits: jE.vd.Peek,
                flips: 0
              };
              const ED = DD.sneakHeld ? jE.vd.SneakHeld : 0;
              return "hold" === DD.mode ? {
                bits: ED | jE.vd.SneakHoldMode,
                flips: DD.sneakTogglePressed ? 1 : 0
              } : {
                bits: ED,
                flips: DD.sneakPressed || DD.sneakTogglePressed ? 1 : 0
              }
            })(aD);
            null !== (mD = xE()) && void 0 !== mD && mD.padMove(DD.x, DD.y, DD.magnitude, DD.headingOffset, (DD => jE.vd.Active | (DD.jumpHeld ? jE.vd.JumpHeld : 0) | (DD.jumpPressed ? jE.vd.JumpPressed : 0) | (DD.running ? jE.vd.Running : 0) | (DD.sprintHeld ? jE.vd.SprintHeld : 0))(DD) | kD, TD) && (ED = !0), (0, aE.e)(lE())
          },
          stopMoving: () => {
            var DD;
            ED && (ED = !(null !== (DD = xE()) && void 0 !== DD && DD.padMove(0, 0, 0, 0, 0, 0)), cD(), aD = (0, eE.A)((() => {
              cD(), (0, aE.e)(lE())
            })))
          },
          uninstall: cD,
          deviceChanged: DD => {
            var aD;
            "touch" === DD ? ((0, aE.e)(!1), null !== (aD = xE()) && void 0 !== aD && aD.padMove(0, 0, 0, 0, jE.vd.EndToggle, 0) && (ED = !1)) : "gamepad" === DD && (0, aE.e)(lE())
          },
          hasPlayer: () => null !== xE(),
          isPlayerDead: () => {
            var DD;
            return !1 === (null === (DD = xE()) || void 0 === DD ? void 0 : DD.localPlayerAlive())
          },
          isReplayMode: () => {
            const DD = xE();
            return null !== DD && 0 !== (iE(DD) & jE.Bd.Replay)
          },
          isFreeCameraOn: () => {
            const DD = xE();
            return null !== DD && 0 !== (iE(DD) & jE.Bd.FreeCam)
          },
          targetsBlock: () => zE(xE()),
          selectedSlotEmpty: () => {
            var DD;
            return !(null !== (DD = xE()) && void 0 !== DD && DD.items.held())
          },
          pickBlockAllowed: () => (0, CE.g)((DD => FE.e.get(DD))) && !!FE.e.get("canPickBlocks"),
          zoomAllowed: () => !!FE.e.get("canUseZoomKey"),
          scrollHotbar: DD => {
            RE(jE.td.Hotbar, jE.pd.Down | (DD > 0 ? jE.pd.Next : 0))
          },
          hasFullInventory: bE.m,
          hasLobbyTab: () => (0, PE.c)({
            lobbyLeaderboardInfo: FE.e.get("lobbyLeaderboardInfo"),
            lobbyManage: FE.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var DD, ED, aD, cD;
            const mD = xE();
            return {
              holdingGun: !1 !== (null === mD || void 0 === mD ? void 0 : mD.localPlayerAlive()) && "Gun" === (null === mD || void 0 === mD || null === (DD = mD.items.held()) || void 0 === DD || null === (ED = DD.typeObj) || void 0 === ED ? void 0 : ED.type),
              customButtons: null !== (aD = FE.e.get("customButtons")) && void 0 !== aD ? aD : null,
              touchscreenActionButton: null !== (cD = FE.e.get("touchscreenActionButton")) && void 0 !== cD ? cD : null
            }
          },
          pressTouchButton: DD => {
            DD ? XE(BE) : oE(BE)
          }
        }
      },
      YE = () => {
        const DD = SE(hE()),
          ED = (() => {
            let DD = null,
              ED = !1,
              aD = !1;
            return nD.e.register({
              name: "wheel",
              isActive: () => null !== tD(),
              peek: () => {
                const DD = tD();
                return DD && KD(DD) ? null : {
                  over: "gameplay",
                  stick: (0, sD.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: cD => {
                var mD;
                const kD = tD();
                if (!kD) return;
                if (null !== (0, bD.b)([...AD, ...null !== (mD = kD.keptOpenBy) && void 0 !== mD ? mD : []])) return void kD.close();
                const ID = kD.openButton(),
                  uD = SD(cD.frame, (0, sD.h)().swapSticks),
                  yD = KD(kD) ? uD.move : uD.look;
                DD !== kD ? (DD = kD, ED = !HD(cD, ID) || Math.hypot(yD.x, yD.y) >= TD.M, aD = !1) : aD && (aD = !1, HD(cD, ID) && (ED = !1)), kD.aim(yD);
                const CD = (0, vD.g)("menuConfirm"),
                  FD = (0, vD.g)("menuBack");
                return cD.wasPressed(FD) ? (nD.e.consumeButton(FD), void kD.close()) : cD.wasPressed(CD) || cD.wasPressed(ID) ? (nD.e.consumeButton(CD), nD.e.consumeButton(ID), void kD.commit(!1)) : void(ED && HD(cD, ID) && (ED = !1, kD.commit(!0)))
              },
              onDeactivate: () => {
                aD = null !== DD && tD() === DD, aD || (DD = null, ED = !1)
              }
            })
          })(),
          aD = null;
        return () => {
          DD(), ED(), null === aD || void 0 === aD || aD()
        }
      }
  },
  44817: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD
    });
    var cD = aD(44826),
      mD = aD(43216);

    function kD(DD) {
      return {
        current: () => DD,
        watch: () => () => {}
      }
    }

    function TD() {}
    const vD = Object.freeze([0, 0, 0]),
      nD = {
        states: {
          health: kD({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: kD({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: kD({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: kD({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: kD({}),
          creativeVisibility: kD({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: kD(null),
          heldItemAim: kD({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: kD(!1),
          gliderBoostFuel: kD(0),
          flight: kD({
            canFly: !1,
            flying: !1
          }),
          crafting: kD({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: kD({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: kD({}),
          fullInventory: kD(!1),
          crosshairTarget: kD({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: kD(!0),
          freeCamera: kD({
            allowed: !1,
            movesFly: !1
          }),
          replay: kD(null),
          replayEdits: kD(null),
          replayRecorder: kD(mD.e),
          replayVideoExporting: kD(!1)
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
          selectHotbarSlot: TD,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: TD,
          setInventoryOpen: TD,
          changeIronChestPasskey: TD,
          dragReplayCamera: TD,
          applyTemporaryThirdPerson: TD,
          holdEmoteWheel: TD,
          recordFlyingMiddleText: TD,
          focusCrafting: TD,
          craftRecipe: () => ({
            pv: 0,
            yn: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: TD,
          setShopOpen: TD,
          buyShopItem: TD,
          saveBedwarsQuickBuy: TD,
          setLobbyPromoShown: TD,
          lobbyManage: TD,
          sendChatMessage: () => !1,
          ignorePlayer: TD,
          reportPlayer: TD,
          reportWorldCodeChat: TD,
          requestDiscordReportKey: TD,
          reportLobbyOrGame: TD,
          playEmote: TD,
          updateMyCosmetic: TD,
          writeOnBoard: TD,
          writeBook: TD,
          writeNameTag: TD,
          setCustomLobbyBlock: TD,
          openIronChest: TD,
          sendCodeCollab: TD,
          clickCodeBlock: TD,
          bindCustomButtonKeys: TD,
          pressCustomButton: TD,
          moveReplayFreecam: TD,
          holdReplayFreecamVertical: TD,
          respawn: TD,
          wakeUp: TD,
          requestLeaderboard: TD,
          completeTask: TD,
          setServerCookie: TD,
          achievementRequest: TD,
          answerUiRequest: TD,
          chooseRewardedAd: TD,
          answerCreatorPurchase: TD,
          setCameraZoom: TD,
          setFreeCameraMovesFly: TD,
          setBlockHighlight: TD,
          setCrosshairInteractPrompt: TD,
          setLookSensitivity: TD,
          replayAction: TD,
          setReplayPlaying: TD,
          seekReplay: TD,
          setReplayCameraMode: TD,
          syncReplayCameraMode: TD,
          setReplayCameraKeyframe: TD,
          moveReplayCameraKeyframe: TD,
          deleteReplayCameraKeyframes: TD,
          setReplayPlaybackMark: TD,
          playReplayFromStart: TD,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: TD,
          exportReplayVideo: TD,
          toggleRecording: TD,
          saveClip: TD,
          setRecorderPrefs: TD,
          setReplayViewerOpen: TD
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => cD.e,
          worldCodeAiGameState: () => cD.f
        },
        lookups: {
          localPos: () => vD,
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
  44841: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD,
      e: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD) {
      cD === DD && (cD = null)
    }

    function TD() {
      var DD;
      null === (DD = cD) || void 0 === DD || DD()
    }
  },
  44758: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => VD,
      A: () => ND,
      D: () => AD,
      E: () => HD,
      I: () => WD,
      L: () => wD,
      P: () => jD,
      T: () => GD,
      U: () => rD,
      W: () => CD,
      X: () => XD,
      Z: () => eD,
      b: () => mD,
      c: () => BD,
      db: () => bD,
      e: () => qD,
      gb: () => MD,
      h: () => QD,
      k: () => SD,
      o: () => FD,
      p: () => KD,
      r: () => RD,
      u: () => PD,
      y: () => JD,
      z: () => tD
    });
    var cD = aD(4669);
    const mD = {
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

    function kD(DD, ED) {
      return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => ED(DD))) : DD : Array.from(DD, (DD => ED(DD)))
    }

    function TD(DD) {
      if ("string" !== typeof DD) return DD;
      for (let ED = 0; ED < DD.length; ED++) {
        const aD = DD.charCodeAt(ED);
        if (aD >= 55296 && aD <= 57343) return nD.decode(vD.encode(DD))
      }
      return DD
    }
    const vD = new TextEncoder,
      nD = new TextDecoder;

    function sD(DD) {
      return DD
    }
    let ID;

    function uD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [TD(DD.policy), TD(DD.Vv)]
    }

    function yD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [kD(DD.ba, sD), kD(DD.Rv, sD)]
    }

    function SD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.eu), TD(ED.bu)];
      var ED
    }

    function CD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.id, ED.accepted];
      var ED
    }

    function FD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.ST, TD(ED.CT), ED.FT, TD(ED.eT), ED.MT, ED.AT, ED.Pu, TD(ED.Gu), TD(ED.tu)];
      var ED
    }

    function jD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.Xn, sD), ED.Ln];
      var ED
    }

    function VD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.iu, (DD => TD(DD))), TD(ED.zu), ED.fu];
      var ED
    }

    function eD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.qT, sD), TD(ED.JT), TD(ED.RT), ED.XT];
      var ED
    }

    function bD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.La), TD(ED.xa)];
      var ED
    }

    function WD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.nn)];
      var ED
    }

    function wD(DD) {
      return TD(DD)
    }

    function MD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.ku), TD(ED.Tu), TD(ED.policy), TD(ED.Vv), kD(ED.vu, (DD => TD(DD)))];
      var ED
    }

    function AD(DD) {
      return uD(DD)
    }

    function PD(DD) {
      return uD(DD)
    }

    function ND(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.Au)];
      var ED
    }

    function GD(DD) {
      return DD
    }

    function tD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.gv), TD(ED.Zv)];
      var ED
    }

    function KD(DD) {
      return TD(DD)
    }

    function HD(DD) {
      return yD(DD)
    }

    function QD(DD) {
      return yD(DD)
    }

    function rD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.Sv)];
      var ED
    }

    function qD(DD) {
      return (ID ??= (0, cD.h)().map((DD => DD.name)), ID).map((ED => {
        return "string" === typeof(aD = DD[ED]) ? TD(aD) : kD(aD, sD);
        var aD
      }))
    }

    function BD(DD) {
      return TD(DD)
    }

    function JD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.bn), TD(ED.Wn)];
      var ED
    }

    function RD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.lv), ED.accepted, ED.hv];
      var ED
    }

    function XD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.Wu, ED.wu, ED.Mu];
      var ED
    }
  },
  44850: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      g: () => mD
    });
    const cD = ["creative", "useCreativeInventory"];

    function mD(DD) {
      return Boolean(DD("creative")) || Boolean(DD("useCreativeInventory"))
    }
  },
  43416: (DD, ED, aD) => {
    function cD(DD) {
      return DD.includes("Leaf Bed")
    }

    function mD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !cD(DD)
    }

    function kD(DD) {
      return DD.includes(" Strongbed")
    }

    function TD(DD) {
      return cD(DD) || mD(DD) || kD(DD)
    }
    aD.d(ED, {
      c: () => TD,
      g: () => cD,
      k: () => kD,
      o: () => mD
    })
  },
  43408: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(43416),
      mD = aD(10504);
    let kD = null;

    function TD() {
      if (null !== kD) return kD;
      const DD = [],
        ED = [],
        aD = [],
        TD = [];
      for (const kD of Object.keys(mD.r))(0, cD.g)(kD) ? DD.push(kD) : (0, cD.o)(kD) && ED.push(kD), (0, cD.k)(kD) && aD.push(kD), (kD.includes(" Bed Head") || kD.includes(" Strongbed Head")) && TD.push(kD);
      return kD = {
        leafBeds: DD,
        woolBeds: ED,
        strongBeds: aD,
        beds: [...DD, ...ED, ...aD],
        bedHeads: TD
      }, kD
    }
    const vD = {
      get leafBeds() {
        return TD().leafBeds
      },
      get woolBeds() {
        return TD().woolBeds
      },
      get strongBeds() {
        return TD().strongBeds
      },
      get beds() {
        return TD().beds
      },
      get bedHeads() {
        return TD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43402: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => mD,
      j: () => nD,
      m: () => kD,
      o: () => sD,
      p: () => cD,
      s: () => vD
    });
    let cD = function(DD) {
        return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
      }({}),
      mD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
      }({}),
      kD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
      }({}),
      TD = function(DD) {
        return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", DD[DD.LIGHT_BLUE = 9] = "LIGHT_BLUE", DD[DD.GREEN = 10] = "GREEN", DD[DD.GRAY = 11] = "GRAY", DD[DD.CYAN = 12] = "CYAN", DD[DD.BROWN = 13] = "BROWN", DD[DD.BLUE = 14] = "BLUE", DD[DD.BLACK = 15] = "BLACK", DD
      }({}),
      vD = function(DD) {
        return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
      }({}),
      nD = function(DD) {
        return DD[DD.KART = 0] = "KART", DD[DD.OFF_ROADER = 1] = "OFF_ROADER", DD[DD.CAR = 2] = "CAR", DD[DD.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", DD[DD.ARMORED_CAR = 4] = "ARMORED_CAR", DD[DD.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", DD[DD.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", DD[DD.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", DD
      }({});
    cD.DEFAULT, cD.BOAT, mD.SPEED, cD.GLIDER, kD.DIAMOND, cD.BALLOON, TD.BLACK, cD.SLEEPING, vD.ROTATION_4, cD.RIDING_MOB, cD.CAR, nD.MOONSTONE_MINING_DRILL, cD.HOVERCRAFT;
    let sD = function(DD) {
      return DD[DD.NORMAL = 0] = "NORMAL", DD[DD.GLIDING = 1] = "GLIDING", DD[DD.FLOATING = 2] = "FLOATING", DD
    }({})
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
export const id = 328;
export const ids = [328];
export const modules = {
  44519: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      g: () => sZ
    });
    const aZ = "The world isn't loaded, so no blocks can be seen.",
      sZ = "The world isn't loaded, so nothing in it can be seen."
  },
  43167: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => cZ,
      g: () => JZ
    });
    var aZ = QZ(4022),
      sZ = QZ(1900),
      GZ = QZ(74),
      pZ = QZ(43174),
      yZ = QZ(3993),
      rZ = QZ(1608),
      NZ = QZ(2637),
      gZ = QZ(2593),
      IZ = QZ(1909),
      CZ = QZ(1509),
      KZ = QZ(43182),
      vZ = QZ(1360),
      uZ = QZ.n(vZ),
      qZ = QZ(1743),
      zZ = QZ(20),
      hZ = QZ(1829),
      oZ = QZ(1590),
      nZ = QZ(1395);
    const JZ = "SleepingOverlay";

    function cZ() {
      const {
        t: ZZ
      } = (0, CZ.J)(), {
        hideAds: fZ
      } = (0, zZ.p)(["hideAds"]), [QZ, vZ] = (0, GZ.useState)(!1), [cZ, AZ] = (0, GZ.useState)(null), [WZ, SZ] = (0, GZ.useState)(1), [LZ, eZ] = (0, GZ.useState)(!1), [MZ, XZ] = (0, GZ.useState)(!1), dZ = MZ || fZ, EZ = (0, GZ.useRef)(0), tZ = (0, GZ.useRef)(!1), iZ = (0, GZ.useRef)(!1), HZ = (0, GZ.useRef)(), PZ = (0, GZ.useRef)(null);

      function UZ() {
        const ZZ = MZ ? "Rested Speed" : null;
        NZ.gameBridge.send("wakeUp", dZ ? null !== cZ && void 0 !== cZ ? cZ : ZZ : null), PZ.current = null, vZ(!1), AZ(null), SZ(1), eZ(!1), XZ(!1)
      }

      function kZ() {
        return !LZ && (UZ(), !0)
      }
      return (0, sZ.i)("PlayerPhysicsTypeUpdate", (ZZ => {
        ZZ !== PZ.current && (PZ.current = ZZ, ZZ === pZ.q.SLEEPING ? (iZ.current || (EZ.current = NZ.gameBridge.lookup("cameraZoom", null), iZ.current = !0), tZ.current = !0, NZ.gameBridge.send("setCameraZoom", 3), vZ(!0), SZ(function() {
          for (const ZZ of NZ.gameBridge.lookup("blocksStandingOn", null)) {
            if (KZ.e.leafBeds.includes(ZZ)) return console.log(`Found leaf bed: ${ZZ}`), 1;
            if (KZ.e.woolBeds.includes(ZZ)) return console.log(`Found woold bed: ${ZZ}`), 2;
            if (KZ.e.strongBeds.includes(ZZ)) return console.log(`Found strong bed ${ZZ}`), 3
          }
          return 1
        }())) : (iZ.current = !1, vZ(!1), AZ(null), SZ(1)))
      })), (0, GZ.useEffect)((() => () => {
        (0, rZ.r)(JZ)
      }), []), (0, GZ.useEffect)((() => {
        QZ ? (0, rZ.u)(JZ) : ((0, rZ.r)(JZ), tZ.current && (NZ.gameBridge.send("setCameraZoom", EZ.current), tZ.current = !1))
      }), [QZ]), (0, oZ.p)("overlay", HZ, kZ, QZ), (0, nZ.jsx)(aZ.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: QZ,
        timeout: 300,
        nodeRef: HZ,
        unmountOnExit: !0,
        children: (0, nZ.jsx)("div", {
          ref: HZ,
          onClick: ZZ => {
            kZ() && ZZ.stopPropagation()
          },
          children: (0, nZ.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [fZ && (0, nZ.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: ZZ("classicGame:chooseARestedPerk")
            }), (0, nZ.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: yZ.j.map((QZ => (0, nZ.jsxs)(bZ, {
                restedEffect: QZ,
                Hy: cZ,
                setChosenRestedEffect: AZ,
                canClear: fZ,
                children: [(0, nZ.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: QZ
                    }]
                  }), yZ.g[QZ].shortName]
                }), (0, nZ.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ZZ(yZ.g[QZ].description, {
                    time: yZ.g[QZ].effectLevelDurations[WZ] / 6e4
                  })
                })]
              }, QZ)))
            }), (0, nZ.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, nZ.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, nZ.jsxs)(IZ.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ZZ => {
                  dZ ? UZ() : (eZ(!0), (0, qZ.ab)((() => {
                    eZ(!1), XZ(!0)
                  }), !0)), ZZ.stopPropagation()
                },
                loading: LZ,
                children: [!dZ && (0, nZ.jsxs)(nZ.Fragment, {
                  children: [(0, nZ.jsx)(hZ.d, {
                    name: "film"
                  }), " ", ZZ("classicGame:watchAdToGetRestedPerk")]
                }), dZ && ZZ("classicGame:wakeUp")]
              }), (0, nZ.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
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
    const bZ = (0, GZ.memo)((function(ZZ) {
      let {
        children: fZ,
        restedEffect: QZ,
        Hy: aZ,
        setChosenRestedEffect: sZ,
        canClear: GZ
      } = ZZ;
      return QZ === aZ ? (0, nZ.jsx)(IZ.k, {
        onClick: ZZ => {
          GZ && sZ(null), ZZ.stopPropagation()
        },
        children: fZ
      }) : (0, nZ.jsx)(IZ.g, {
        onClick: ZZ => {
          sZ(QZ), ZZ.stopPropagation()
        },
        children: fZ
      })
    }))
  },
  44451: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startWasmPadGameplay: () => lf
    });
    var aZ = QZ(13510);
    var sZ = QZ(23),
      GZ = QZ(13416),
      pZ = QZ(13428),
      yZ = QZ(12800),
      rZ = QZ(12829),
      NZ = QZ(12812),
      gZ = QZ(12772);
    class IZ {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ZZ, fZ, QZ) {
        const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
        if (Math.hypot(aZ.x, aZ.y) < .9 || Math.abs(aZ.x) < Math.abs(aZ.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = QZ);
        const sZ = (GZ = fZ.lookSensitivityX, Math.min(1, 100 / GZ));
        var GZ;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (QZ - this.fullTiltSinceMs - 250 * sZ) / (200 * sZ)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const CZ = (ZZ, fZ, QZ, aZ, sZ) => {
        let GZ = 1;
        return "boost" === QZ.lookCurve ? GZ = ZZ.update(fZ, QZ, sZ) : ZZ.reset(),
          function(ZZ, fZ) {
            let {
              yawBoost: QZ = 1,
              aiming: aZ = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const sZ = (0, gZ.g)((0, gZ.j)(ZZ, fZ.lookDeadzone), fZ.lookCurve),
              GZ = 220 * Math.PI / 180,
              pZ = aZ ? fZ.aimLookSensitivity / 100 : 1,
              yZ = fZ.lookSensitivityX / 100 * pZ,
              rZ = fZ.lookSensitivityY / 100 * pZ;
            return {
              yawRadPerSec: sZ.x * GZ * yZ * QZ * (fZ.invertLookX ? -1 : 1),
              pitchRadPerSec: sZ.y * GZ * .7 * rZ * (fZ.invertLookY ? -1 : 1)
            }
          }(fZ, QZ, {
            yawBoost: GZ,
            aiming: aZ
          })
      },
      KZ = (ZZ, fZ) => fZ ? {
        move: ZZ.rightStick,
        look: ZZ.leftStick
      } : {
        move: ZZ.leftStick,
        look: ZZ.rightStick
      };
    var vZ = QZ(1608),
      uZ = QZ(7055),
      qZ = QZ(43167),
      zZ = QZ(2319),
      hZ = QZ(1506),
      oZ = QZ(12845),
      nZ = QZ(13322),
      JZ = QZ(13441);
    const cZ = {
        emoteWheel: GZ.g,
        quickChatWheel: nZ.d,
        actionWheel: JZ.o
      },
      bZ = Object.keys(cZ),
      AZ = "dead",
      WZ = ZZ => (0, vZ.p)().includes(ZZ),
      SZ = [{
        isOpen: GZ.j,
        openButton: () => (0, yZ.h)("emoteWheel"),
        aim: ZZ => {
          sZ.l.jI("emoteWheelPadAim", ZZ)
        },
        commit: ZZ => {
          sZ.l.jI("requestEmoteWheelPadCommit", ZZ)
        },
        close: () => {
          sZ.l.jI("requestEmoteWheelClose")
        }
      }, {
        isOpen: nZ.d,
        openButton: () => (0, yZ.h)("chat"),
        aim: ZZ => {
          sZ.l.jI(nZ.h, ZZ)
        },
        commit: ZZ => {
          sZ.l.jI(nZ.n, ZZ)
        },
        close: () => {
          sZ.l.jI(nZ.l)
        },
        keptOpenBy: [AZ]
      }, {
        isOpen: JZ.o,
        openButton: () => (0, yZ.h)("actionButton"),
        aim: ZZ => {
          sZ.l.jI(JZ.b, ZZ)
        },
        commit: ZZ => {
          sZ.l.jI(JZ.e, ZZ)
        },
        close: () => {
          sZ.l.jI(JZ.c)
        }
      }],
      LZ = () => {
        var ZZ;
        return null !== (ZZ = SZ.find((ZZ => ZZ.isOpen()))) && void 0 !== ZZ ? ZZ : null
      },
      eZ = ZZ => (0, yZ.J)(ZZ.openButton()),
      MZ = (ZZ, fZ) => !(0, gZ.J)(ZZ.frame.values, fZ);
    var XZ = QZ(20),
      dZ = QZ(2126),
      EZ = QZ(7067),
      tZ = QZ(13306),
      iZ = QZ(12838),
      HZ = QZ(1845),
      PZ = QZ(2259),
      UZ = QZ(13256),
      kZ = QZ(13437),
      VZ = QZ(2637),
      DZ = QZ(13366),
      YZ = QZ(13360),
      OZ = QZ(13313);
    class FZ {
      constructor() {
        this.lostAtMs = null
      }
      update(ZZ, fZ) {
        return ZZ ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= fZ, fZ - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class TZ {
      constructor(ZZ, fZ) {
        this.press = ZZ, this.release = fZ, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ZZ, fZ, QZ, aZ) {
        if (ZZ && null === this.downAtMs) return this.downAtMs = QZ, this.latched = aZ, void(this.token = this.press(aZ));
        null !== this.downAtMs && (this.latched ? ZZ && this.end() : !fZ && QZ - this.downAtMs >= 40 && this.end())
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
        const ZZ = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ZZ)
      }
    }
    const RZ = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      mZ = ZZ => {
        let fZ = null;
        const QZ = new OZ.d,
          aZ = () => {
            fZ && (((ZZ, fZ, QZ) => {
              switch (QZ.kind) {
                case "reload":
                  return void fZ.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void fZ.specialActionUp(QZ.action);
                case "customButton":
                  return void VZ.gameBridge.send("pressCustomButton", {
                    id: QZ.id,
                    down: !1
                  });
                case "touchButton":
                  ZZ.pressTouchButton(!1)
              }
            })(ZZ, fZ.bodies, fZ.action), fZ = null)
          },
          GZ = (QZ, sZ, GZ, pZ) => {
            aZ(), fZ = {
              action: sZ,
              bodies: QZ,
              heldBy: GZ,
              atMs: pZ
            }, ((ZZ, fZ, QZ) => {
              switch (QZ.kind) {
                case "reload":
                  return fZ.reloadGun(), void fZ.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void fZ.specialActionDown(QZ.action);
                case "customButton":
                  return void VZ.gameBridge.send("pressCustomButton", {
                    id: QZ.id,
                    down: !0
                  });
                case "touchButton":
                  ZZ.pressTouchButton(!0)
              }
            })(ZZ, QZ, sZ)
          };
        return {
          update: (pZ, NZ, IZ, CZ) => {
            var KZ;
            const vZ = (0, DZ.l)(ZZ.contextActionInputs()),
              uZ = null !== (KZ = vZ[0]) && void 0 !== KZ ? KZ : RZ;
            (0, YZ.b)((0, DZ.f)(uZ) ? uZ : null);
            const qZ = (0, DZ.e)(vZ);
            (0, YZ.e)(qZ);
            const zZ = (0, yZ.h)("actionButton");
            if (qZ) {
              const ZZ = QZ.update(NZ.wasPressed(zZ), NZ.isHeld(zZ), IZ, CZ);
              "tap" === ZZ ? GZ(pZ, uZ, [zZ], IZ) : "hold" === ZZ && (rZ.c.consumeButton(zZ), sZ.l.jI(JZ.h, vZ))
            } else QZ.release(), NZ.wasPressed(zZ) && GZ(pZ, uZ, [zZ], IZ);
            fZ && IZ - fZ.atMs >= 40 && !fZ.heldBy.some((ZZ => (0, gZ.J)(NZ.frame.values, ZZ))) && aZ()
          },
          pressPicked: (ZZ, fZ) => {
            GZ(ZZ, fZ, [(0, yZ.h)("menuConfirm"), (0, yZ.h)("actionButton")], performance.now())
          },
          release: () => {
            QZ.release(), aZ(), (0, YZ.b)(null), (0, YZ.e)(!1)
          }
        }
      };
    var lZ = QZ(12766);
    var xZ = QZ(13375),
      wZ = QZ(481),
      jZ = QZ(4607),
      BZ = QZ(12820),
      Zf = QZ(13502);
    class ff {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ZZ, fZ) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = fZ, this.graceEndsMs = fZ + 500);
        const QZ = fZ < this.graceEndsMs;
        return QZ && (ZZ.sneakPressed || ZZ.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, fZ + 300))), ZZ.sneakHeld ? QZ && ZZ.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ZZ.sneakHeld && !this.ignoringHeld,
          sneakPressed: ZZ.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ZZ.sneakTogglePressed && !QZ
        }
      }
    }
    var Qf = QZ(13485),
      af = QZ(13382),
      sf = QZ(13384),
      Gf = QZ(13392);
    class pf {
      constructor(ZZ) {
        this.bodies = ZZ, this.gesture = new OZ.d, this.zoomBodies = null
      }
      update(ZZ, fZ, QZ, aZ, sZ) {
        if (!sZ) return this.release(), ZZ.wasPressed(fZ);
        if (null !== this.zoomBodies) return ZZ.isHeld(fZ) || this.endZoom(), !1;
        const GZ = this.gesture.update(ZZ.wasPressed(fZ), ZZ.isHeld(fZ), QZ, aZ);
        return "hold" === GZ && ZZ.isHeld(fZ) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === GZ
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ZZ;
        null === (ZZ = this.zoomBodies) || void 0 === ZZ || ZZ.zoom(!1), this.zoomBodies = null
      }
    }
    var yf = QZ(13264),
      rf = QZ(13329);
    const Nf = () => yf.c[(0, NZ.g)().tapHoldTime].wheelMs,
      gf = () => ((0, tZ.c)(), (0, rf.e)("controllerMenuKey")),
      If = (ZZ, fZ, QZ) => new TZ((QZ => {
        const aZ = ZZ.bodies();
        return {
          bodies: aZ,
          press: fZ(aZ, QZ)
        }
      }), (ZZ => {
        let {
          bodies: fZ,
          press: aZ
        } = ZZ;
        QZ(fZ, aZ)
      })),
      Cf = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Kf = ZZ => {
        const fZ = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let QZ = Cf;
        const GZ = new ff,
          pZ = sZ.l.subscribe("appManagerUpdated|activeInputDevice", (fZ => {
            ZZ.deviceChanged(fZ)
          }));
        let IZ = null,
          CZ = 0;
        const vZ = () => {
          IZ = null, (0, af.f)(null)
        };
        let SZ = !1;
        const LZ = new FZ,
          eZ = ZZ.look,
          MZ = new OZ.d,
          tZ = new OZ.d,
          VZ = mZ(ZZ),
          DZ = sZ.l.subscribe(JZ.k, (fZ => {
            VZ.pressPicked(ZZ.bodies(), fZ)
          })),
          YZ = If(ZZ, ((ZZ, fZ) => ZZ.primaryFireDown(!fZ)), ((ZZ, fZ) => {
            ZZ.primaryFireUp(fZ)
          })),
          TZ = If(ZZ, (ZZ => ZZ.altFireDown()), ((ZZ, fZ) => {
            ZZ.altFireUp(fZ)
          }));
        let RZ = !1,
          rf = -1 / 0,
          Kf = !1,
          vf = !1;
        const uf = (0, UZ.e)(gZ.Z),
          qf = (0, UZ.e)(gZ.Z),
          zf = new OZ.d;
        let hf = !1;
        const of = new pf((() => ZZ.bodies())), nf = () => {
          uf.reset(), qf.reset(), zf.release(), of.release(), (0, Gf.h)(!1), eZ.release(), YZ.cancel(), (0, sf.f)(!1), TZ.cancel(), VZ.release(), MZ.release(), tZ.release(), vZ()
        }, Jf = function() {
          let aZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          nf(), Kf = !1, aZ || (RZ = !1, QZ = Cf, Object.assign(fZ, {
            x: 0,
            y: 0,
            magnitude: 0,
            headingOffset: 0,
            jumpHeld: !1,
            jumpPressed: !1,
            running: !1,
            sprintHeld: !1
          }), ZZ.stopMoving())
        };
        let bf = !1;
        const Af = function(aZ, pZ, rZ) {
            let IZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, HZ.h)()) return void(bf || (bf = !0, RZ = !1, ZZ.stopMoving()));
            bf = !1;
            const CZ = (0, NZ.g)(),
              KZ = ((ZZ, fZ) => {
                const QZ = (0, gZ.j)(ZZ, fZ),
                  aZ = Math.min(1, Math.hypot(QZ.x, QZ.y));
                return {
                  magnitude: aZ,
                  speed: Math.min(1, aZ / .8),
                  headingOffset: 0 === aZ ? 0 : Math.atan2(QZ.x, -QZ.y),
                  x: QZ.x,
                  y: QZ.y
                }
              })(pZ, CZ.moveDeadzone),
              vZ = (0, yZ.h)("sprint");
            QZ = ((ZZ, fZ) => {
              let {
                sprintPressed: QZ,
                magnitude: aZ,
                autoSprint: sZ,
                nowMs: GZ
              } = fZ;
              const pZ = QZ ? GZ : ZZ.latchedAtMs,
                yZ = (ZZ => {
                  let {
                    running: fZ,
                    magnitude: QZ,
                    sprintPressed: aZ,
                    autoSprint: sZ
                  } = ZZ;
                  return !(QZ < .5) && (!!aZ || !!(sZ && QZ >= .9) || fZ)
                })({
                  running: ZZ.running,
                  magnitude: aZ,
                  sprintPressed: GZ - pZ <= 1e3,
                  autoSprint: sZ
                });
              return {
                running: yZ,
                latchedAtMs: yZ ? -1 / 0 : pZ
              }
            })(QZ, {
              sprintPressed: aZ.wasPressed(vZ),
              magnitude: KZ.magnitude,
              autoSprint: CZ.autoSprint,
              nowMs: rZ
            }), fZ.running = QZ.running, fZ.sprintHeld = aZ.isHeld(vZ), fZ.x = KZ.x, fZ.y = KZ.y, fZ.magnitude = KZ.speed, fZ.headingOffset = KZ.headingOffset, KZ.magnitude > 0 && (!RZ || rZ - rf >= 1e3) && (rf = rZ, sZ.l.jI("stickMoved")), RZ = KZ.magnitude > 0;
            const uZ = (0, yZ.h)("jump");
            if (fZ.jumpHeld = aZ.isHeld(uZ), fZ.jumpPressed = aZ.wasPressed(uZ), fZ.jumpPressed && ZZ.bodies().jumpDown(), IZ) return void ZZ.move(fZ, null);
            const qZ = (0, yZ.h)("sneak"),
              zZ = GZ.filter({
                sneakHeld: aZ.isHeld(qZ),
                sneakPressed: aZ.wasPressed(qZ),
                sneakTogglePressed: of.update(aZ, (0, yZ.h)("sneakToggle"), rZ, Nf(), ZZ.zoomAllowed())
              }, rZ);
            ZZ.move(fZ, {
              ...zZ,
              mode: CZ.sneakMode
            })
          },
          Wf = (ZZ, fZ) => {
            const QZ = (0, yZ.h)("chat");
            if ("off" === (0, NZ.g)().quickChat) return void(ZZ.wasPressed(QZ) && (rZ.c.consumeButton(QZ), sZ.l.jI(xZ.b)));
            const aZ = MZ.update(ZZ.wasPressed(QZ), ZZ.isHeld(QZ), fZ, Nf());
            "tap" === aZ || "hold" === aZ && null === (0, PZ.e)() ? sZ.l.jI(xZ.b) : "hold" === aZ && (rZ.c.consumeButton(QZ), sZ.l.jI(nZ.p))
          },
          Sf = (fZ, QZ) => {
            ((ZZ, fZ) => {
              const QZ = (0, kZ.e)(),
                aZ = (0, yZ.h)("emoteWheel");
              if ("wheel" === (0, NZ.g)().emoteButton) return ZZ.wasPressed(aZ) && (rZ.c.consumeButton(aZ), sZ.l.jI("requestEmoteWheelPadOpen", !0)), (0, kZ.e)() !== QZ;
              const GZ = tZ.update(ZZ.wasPressed(aZ), ZZ.isHeld(aZ), fZ, Nf());
              return "tap" === GZ ? sZ.l.jI("requestEmoteRepeatLast") : "hold" === GZ && (rZ.c.consumeButton(aZ), sZ.l.jI("requestEmoteWheelPadOpen", !1)), (0, kZ.e)() !== QZ
            })(fZ, QZ) || Wf(fZ, QZ), fZ.wasPressed((0, yZ.h)("inventory")) && (rZ.c.consumeButton((0, yZ.h)("inventory")), (0, dZ.C)(gf(), "inventory", ZZ.hasFullInventory())), fZ.wasPressed((0, yZ.h)("pause")) && (rZ.c.consumeButton((0, yZ.h)("pause")), (0, EZ.f)(gf())), fZ.wasPressed((0, yZ.h)("leaderboard")) && !(0, uZ.f)() && (rZ.c.consumeButton((0, yZ.h)("leaderboard")), ((ZZ, fZ) => {
              if ("shop" === (0, BZ.d)()) return sZ.l.jI(Zf.m), void(0, dZ.H)(ZZ, wZ.s.SHOP, !0);
              (0, dZ.K)(ZZ, fZ, (0, jZ.p)())
            })(gf(), ZZ.hasLobbyTab()))
          },
          Lf = (fZ, QZ) => {
            const aZ = ZZ.bodies();
            ((fZ, QZ) => {
              const aZ = (0, yZ.h)("attack"),
                sZ = fZ.wasPressed(aZ);
              sZ && !YZ.isLatched() && (SZ = ZZ.targetsBlock()), YZ.update(sZ, fZ.isHeld(aZ), QZ, "toggle" === (0, NZ.g)().attackMode), YZ.isLatched() && SZ ? LZ.update(ZZ.targetsBlock(), QZ) && YZ.unlatch() : LZ.reset(), (0, sf.f)(YZ.isLatched())
            })(fZ, QZ), TZ.update(fZ.wasPressed((0, yZ.h)("use")), fZ.isHeld((0, yZ.h)("use")), QZ, !1), uf.update(fZ.isHeld((0, yZ.h)("hotbarPrevious")), QZ) && ZZ.scrollHotbar(-1), qf.update(fZ.isHeld((0, yZ.h)("hotbarNext")), QZ) && ZZ.scrollHotbar(1), ((fZ, QZ, aZ) => {
              const sZ = (0, yZ.h)("perspective"),
                GZ = (0, yZ.h)("pickBlock"),
                pZ = ZZ.pickBlockAllowed();
              (0, Gf.h)(pZ && !hf && ZZ.targetsBlock());
              const rZ = () => {
                QZ.pickBlock() && (hf = !0, (0, Gf.h)(!1))
              };
              if (!pZ || GZ !== sZ) return zf.release(), fZ.wasPressed(sZ) && QZ.swapCameraZoom(), void(pZ && fZ.wasPressed(GZ) && rZ());
              const NZ = zf.update(fZ.wasPressed(GZ), fZ.isHeld(GZ), aZ, Nf());
              "tap" === NZ ? rZ() : "hold" === NZ && QZ.swapCameraZoom()
            })(fZ, aZ, QZ), ((fZ, QZ, aZ) => {
              const sZ = (0, yZ.h)("drop");
              if (fZ.wasPressed(sZ)) {
                QZ.dropItem(!1);
                const ZZ = (0, NZ.g)();
                "off" !== ZZ.buttonRepeat && (IZ = aZ, CZ = yf.c[ZZ.tapHoldTime].dropStackMs, (0, af.f)(CZ))
              }
              null !== IZ && (!fZ.isHeld(sZ) || ZZ.selectedSlotEmpty() ? vZ() : aZ - IZ >= CZ && (vZ(), QZ.dropItem(!0)))
            })(fZ, aZ, QZ), VZ.update(aZ, fZ, QZ, Nf()), Sf(fZ, QZ)
          },
          ef = rZ.c.register({
            name: "gameplay",
            isActive: () => {
              const fZ = RZ && "keyboardMouse" === XZ.e.get("activeInputDevice") && !(0, iZ.z)(),
                QZ = (0, iZ.h)() ? [AZ] : [];
              return ((0, iZ.h)() || fZ) && (0, oZ.f)(QZ) && ZZ.hasPlayer()
            },
            onFrame: ZZ => {
              const fZ = performance.now(),
                QZ = (0, NZ.g)(),
                sZ = ((ZZ, fZ) => fZ ? {
                  ...ZZ,
                  isHeld: QZ => QZ !== fZ && ZZ.isHeld(QZ),
                  wasPressed: QZ => QZ !== fZ && ZZ.wasPressed(QZ),
                  wasReleased: QZ => QZ !== fZ && ZZ.wasReleased(QZ),
                  value: QZ => QZ === fZ ? 0 : ZZ.value(QZ)
                } : ZZ)(ZZ, ((ZZ, fZ, QZ) => QZ && ZZ.gyroAiming && "button" === ZZ.gyroActivation && ZZ.gyroButton !== fZ ? ZZ.gyroButton : null)(QZ, (0, yZ.h)("pause"), (0, aZ.e)().isSupported())),
                pZ = KZ(sZ, QZ.swapSticks);
              return (0, iZ.h)() ? (Kf = !1, (0, oZ.f)() ? (vf = !1, eZ.update(pZ.look, QZ, sZ.isHeld((0, yZ.h)("use"))), Af(sZ, pZ.move, fZ), void Lf(sZ, fZ)) : (vf || (vf = !0, GZ.lostToPadScreen(), Jf()), void Wf(sZ, fZ))) : (Kf || (nf(), Kf = !0), void Af(sZ, pZ.move, fZ))
            },
            onDeactivate: ZZ => {
              (0, iZ.h)() && GZ.lostToPadScreen(), Jf(ZZ)
            },
            onPeekFrame: fZ => {
              (0, iZ.h)() && (0, oZ.f)(bZ) && ZZ.hasPlayer() ? Af(fZ, KZ(fZ, (0, NZ.g)().swapSticks).move, performance.now(), !0) : Jf()
            }
          }),
          Mf = (ZZ => {
            const fZ = [(0, oZ.l)(AZ, (() => ZZ.hasPlayer() && ZZ.isPlayerDead())), (0, oZ.l)("sleeping", (() => WZ(qZ.g))), (0, oZ.l)("turnstile", (() => WZ(hZ.f))), (0, oZ.l)("videoAd", zZ.f), (0, oZ.l)("replay", (() => (0, uZ.f)() || ZZ.isReplayMode())), (0, oZ.l)("freeCamera", (() => ZZ.isFreeCameraOn())), ...Object.entries(cZ).map((ZZ => {
              let [fZ, QZ] = ZZ;
              return (0, oZ.l)(fZ, QZ)
            }))];
            return () => {
              for (const ZZ of fZ) ZZ()
            }
          })(ZZ),
          Xf = (() => {
            const ZZ = sZ.l.subscribe(lZ.c, (ZZ => {
              !ZZ && (0, iZ.h)() && "inGame" === XZ.e.get("gameState") && sZ.l.jI("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              sZ.l.unsubscribe(ZZ)
            }
          })();
        return () => {
          Jf(), ZZ.uninstall(), (0, Qf.d)(!1), (0, Gf.h)(!1), sZ.l.unsubscribe(pZ), sZ.l.unsubscribe(DZ), ef(), Mf(), Xf(), eZ.uninstall()
        }
      };
    var vf = QZ(44542),
      uf = QZ(2671),
      qf = QZ(44456),
      zf = QZ(8385),
      hf = QZ(8367),
      of = QZ(44460),
      nf = QZ(42445),
      Jf = QZ(8393),
      bf = QZ(44534),
      Af = QZ(4548),
      Wf = QZ(4636);
    const Sf = ZZ => {
        const fZ = Jf.d.indexOf(ZZ);
        if (fZ < 0) throw new Error(`No core action "${ZZ}"`);
        return fZ
      },
      Lf = Sf("primary-fire"),
      ef = Sf("alt-fire"),
      Mf = Sf("mid-fire"),
      Xf = Sf("jump"),
      df = Sf("ReloadGun"),
      Ef = Sf("SwapCameraZoom"),
      tf = Sf("Zoom"),
      Hf = Sf("TouchAction1"),
      Pf = {
        SpecialAction1: Sf("SpecialAction1"),
        SpecialAction2: Sf("SpecialAction2")
      },
      Uf = (ZZ, fZ) => {
        (0, Af.q)(zf.hb.PadAction, ZZ, 0, 0, (0, Af.o)(fZ, performance.now()))
      },
      kf = ZZ => {
        Uf(ZZ, qf.od.Down)
      },
      Vf = ZZ => {
        Uf(ZZ, 0)
      },
      Df = ZZ => {
        kf(ZZ), Vf(ZZ)
      },
      Yf = () => {
        const ZZ = (0, nf.h)();
        return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
      },
      Of = ZZ => qf.t.playerFlags(ZZ.api.apiView, 0),
      Ff = ZZ => null !== ZZ && qf.t.targetBlockId(ZZ.api.apiView, 0) !== qf.Xc,
      Tf = () => {
        const ZZ = (0, aZ.e)(),
          fZ = new IZ;
        let QZ = !1;
        const sZ = (ZZ, fZ) => {
            (0, Af.q)(zf.hb.PadLook, qf.ud.Rate, ZZ, fZ, 0)
          },
          GZ = () => {
            QZ = !1, fZ.reset(), sZ(0, 0)
          };
        return {
          update: (aZ, GZ, pZ) => {
            QZ || (ZZ.discardPending(), QZ = !0);
            const yZ = CZ(fZ, aZ, GZ, pZ, performance.now());
            sZ(yZ.yawRadPerSec, yZ.pitchRadPerSec);
            const rZ = ZZ.drainLookDelta();
            0 === rZ.Xk && 0 === rZ.Vk || (0, Af.q)(zf.hb.PadLook, qf.ud.Gyro, rZ.Xk, rZ.Vk, 0)
          },
          release: GZ,
          uninstall: GZ
        }
      },
      Rf = () => {
        const ZZ = Yf();
        return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.PadSneakToggled)
      },
      mf = () => {
        const ZZ = (ZZ => {
          const fZ = ZZ => function() {
            return (0, bf.e)(), ZZ(...arguments)
          };
          return {
            primaryFireDown: fZ((ZZ => (Uf(Lf, qf.od.Down | (ZZ ? qf.od.Repeat : 0)), 0))),
            primaryFireUp: fZ((() => {
              Vf(Lf)
            })),
            altFireDown: fZ((() => (kf(ef), 0))),
            altFireUp: fZ((() => {
              Vf(ef)
            })),
            jumpDown: fZ((() => {
              Df(Xf)
            })),
            specialActionDown: fZ((ZZ => {
              kf(Pf[ZZ])
            })),
            specialActionUp: fZ((ZZ => {
              Vf(Pf[ZZ])
            })),
            reloadGun: fZ((() => {
              Df(df)
            })),
            dropItem: fZ((ZZ => {
              Uf(qf.pd.Drop, qf.od.Down | (ZZ ? qf.od.Stack : 0))
            })),
            swapCameraZoom: fZ((() => {
              Df(Ef)
            })),
            zoom: fZ((ZZ => {
              ZZ ? kf(tf) : Vf(tf)
            })),
            pickBlock: fZ((() => (Df(Mf), Ff(ZZ()))))
          }
        })(Yf);
        let fZ = !1,
          QZ = null;
        const aZ = () => {
          var ZZ;
          null === (ZZ = QZ) || void 0 === ZZ || ZZ(), QZ = null
        };
        return {
          bodies: () => ZZ,
          look: Tf(),
          move: (ZZ, QZ) => {
            var sZ;
            aZ();
            const {
              bits: GZ,
              flips: pZ
            } = (ZZ => {
              if (null === ZZ) return {
                bits: qf.qd.Peek,
                flips: 0
              };
              const fZ = ZZ.sneakHeld ? qf.qd.SneakHeld : 0;
              return "hold" === ZZ.mode ? {
                bits: fZ | qf.qd.SneakHoldMode,
                flips: ZZ.sneakTogglePressed ? 1 : 0
              } : {
                bits: fZ,
                flips: ZZ.sneakPressed || ZZ.sneakTogglePressed ? 1 : 0
              }
            })(QZ);
            null !== (sZ = Yf()) && void 0 !== sZ && sZ.padMove(ZZ.x, ZZ.y, ZZ.magnitude, ZZ.headingOffset, (ZZ => qf.qd.Active | (ZZ.jumpHeld ? qf.qd.JumpHeld : 0) | (ZZ.jumpPressed ? qf.qd.JumpPressed : 0) | (ZZ.running ? qf.qd.Running : 0) | (ZZ.sprintHeld ? qf.qd.SprintHeld : 0))(ZZ) | GZ, pZ) && (fZ = !0), (0, Qf.d)(Rf())
          },
          stopMoving: () => {
            var ZZ;
            fZ && (fZ = !(null !== (ZZ = Yf()) && void 0 !== ZZ && ZZ.padMove(0, 0, 0, 0, 0, 0)), aZ(), QZ = (0, hf.x)((() => {
              aZ(), (0, Qf.d)(Rf())
            })))
          },
          uninstall: aZ,
          deviceChanged: ZZ => {
            var QZ;
            "touch" === ZZ ? ((0, Qf.d)(!1), null !== (QZ = Yf()) && void 0 !== QZ && QZ.padMove(0, 0, 0, 0, qf.qd.EndToggle, 0) && (fZ = !1)) : "gamepad" === ZZ && (0, Qf.d)(Rf())
          },
          hasPlayer: () => null !== Yf(),
          isPlayerDead: () => {
            var ZZ;
            return !1 === (null === (ZZ = Yf()) || void 0 === ZZ ? void 0 : ZZ.localPlayerAlive())
          },
          isReplayMode: () => {
            const ZZ = Yf();
            return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.Replay)
          },
          isFreeCameraOn: () => {
            const ZZ = Yf();
            return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.FreeCam)
          },
          targetsBlock: () => Ff(Yf()),
          selectedSlotEmpty: () => {
            var ZZ;
            return !(null !== (ZZ = Yf()) && void 0 !== ZZ && ZZ.items.held())
          },
          pickBlockAllowed: () => (0, vf.f)((ZZ => uf.c.get(ZZ))) && !!uf.c.get("canPickBlocks"),
          zoomAllowed: () => !!uf.c.get("canUseZoomKey"),
          scrollHotbar: ZZ => {
            Uf(qf.pd.Hotbar, qf.od.Down | (ZZ > 0 ? qf.od.Next : 0))
          },
          hasFullInventory: of.k,
          hasLobbyTab: () => (0, Wf.b)({
            lobbyLeaderboardInfo: uf.c.get("lobbyLeaderboardInfo"),
            lobbyManage: uf.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ZZ, fZ, QZ, aZ;
            const sZ = Yf();
            return {
              holdingGun: !1 !== (null === sZ || void 0 === sZ ? void 0 : sZ.localPlayerAlive()) && "Gun" === (null === sZ || void 0 === sZ || null === (ZZ = sZ.items.held()) || void 0 === ZZ || null === (fZ = ZZ.typeObj) || void 0 === fZ ? void 0 : fZ.type),
              customButtons: null !== (QZ = uf.c.get("customButtons")) && void 0 !== QZ ? QZ : null,
              touchscreenActionButton: null !== (aZ = uf.c.get("touchscreenActionButton")) && void 0 !== aZ ? aZ : null
            }
          },
          pressTouchButton: ZZ => {
            ZZ ? kf(Hf) : Vf(Hf)
          }
        }
      },
      lf = () => {
        const ZZ = Kf(mf()),
          fZ = (() => {
            let ZZ = null,
              fZ = !1,
              QZ = !1;
            return rZ.c.register({
              name: "wheel",
              isActive: () => null !== LZ(),
              peek: () => {
                const ZZ = LZ();
                return ZZ && eZ(ZZ) ? null : {
                  over: "gameplay",
                  stick: (0, NZ.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: aZ => {
                var sZ;
                const GZ = LZ();
                if (!GZ) return;
                if (null !== (0, oZ.b)([...bZ, ...null !== (sZ = GZ.keptOpenBy) && void 0 !== sZ ? sZ : []])) return void GZ.close();
                const gZ = GZ.openButton(),
                  IZ = KZ(aZ.frame, (0, NZ.g)().swapSticks),
                  CZ = eZ(GZ) ? IZ.move : IZ.look;
                ZZ !== GZ ? (ZZ = GZ, fZ = !MZ(aZ, gZ) || Math.hypot(CZ.x, CZ.y) >= pZ.w, QZ = !1) : QZ && (QZ = !1, MZ(aZ, gZ) && (fZ = !1)), GZ.aim(CZ);
                const vZ = (0, yZ.h)("menuConfirm"),
                  uZ = (0, yZ.h)("menuBack");
                return aZ.wasPressed(uZ) ? (rZ.c.consumeButton(uZ), void GZ.close()) : aZ.wasPressed(vZ) || aZ.wasPressed(gZ) ? (rZ.c.consumeButton(vZ), rZ.c.consumeButton(gZ), void GZ.commit(!1)) : void(fZ && MZ(aZ, gZ) && (fZ = !1, GZ.commit(!0)))
              },
              onDeactivate: () => {
                QZ = null !== ZZ && LZ() === ZZ, QZ || (ZZ = null, fZ = !1)
              }
            })
          })(),
          QZ = null;
        return () => {
          ZZ(), fZ(), null === QZ || void 0 === QZ || QZ()
        }
      }
  },
  44516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(44519),
      sZ = QZ(42990);

    function GZ(ZZ) {
      return {
        current: () => ZZ,
        watch: () => () => {}
      }
    }

    function pZ() {}
    const yZ = Object.freeze([0, 0, 0]),
      rZ = {
        states: {
          health: GZ({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: GZ({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: GZ({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: GZ({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: GZ({}),
          creativeVisibility: GZ({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: GZ(null),
          heldItemAim: GZ({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: GZ(!1),
          gliderBoostFuel: GZ(0),
          flight: GZ({
            canFly: !1,
            flying: !1
          }),
          crafting: GZ({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: GZ({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: GZ({}),
          fullInventory: GZ(!1),
          crosshairTarget: GZ({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: GZ(!0),
          freeCamera: GZ({
            allowed: !1,
            movesFly: !1
          }),
          replay: GZ(null),
          replayEdits: GZ(null),
          replayRecorder: GZ(sZ.c),
          replayVideoExporting: GZ(!1)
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
          selectHotbarSlot: pZ,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: pZ,
          setInventoryOpen: pZ,
          changeIronChestPasskey: pZ,
          dragReplayCamera: pZ,
          applyTemporaryThirdPerson: pZ,
          holdEmoteWheel: pZ,
          recordFlyingMiddleText: pZ,
          focusCrafting: pZ,
          craftRecipe: () => ({
            pI: 0,
            jN: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pZ,
          setShopOpen: pZ,
          buyShopItem: pZ,
          saveBedwarsQuickBuy: pZ,
          setLobbyPromoShown: pZ,
          lobbyManage: pZ,
          sendChatMessage: () => !1,
          ignorePlayer: pZ,
          reportPlayer: pZ,
          reportWorldCodeChat: pZ,
          requestDiscordReportKey: pZ,
          reportLobbyOrGame: pZ,
          playEmote: pZ,
          updateMyCosmetic: pZ,
          writeOnBoard: pZ,
          writeBook: pZ,
          writeNameTag: pZ,
          setCustomLobbyBlock: pZ,
          openIronChest: pZ,
          sendCodeCollab: pZ,
          clickCodeBlock: pZ,
          bindCustomButtonKeys: pZ,
          pressCustomButton: pZ,
          moveReplayFreecam: pZ,
          holdReplayFreecamVertical: pZ,
          respawn: pZ,
          wakeUp: pZ,
          requestLeaderboard: pZ,
          completeTask: pZ,
          setServerCookie: pZ,
          achievementRequest: pZ,
          answerUiRequest: pZ,
          chooseRewardedAd: pZ,
          answerCreatorPurchase: pZ,
          setCameraZoom: pZ,
          setFreeCameraMovesFly: pZ,
          setBlockHighlight: pZ,
          setCrosshairInteractPrompt: pZ,
          setLookSensitivity: pZ,
          replayAction: pZ,
          setReplayPlaying: pZ,
          seekReplay: pZ,
          setReplayCameraMode: pZ,
          syncReplayCameraMode: pZ,
          setReplayCameraKeyframe: pZ,
          moveReplayCameraKeyframe: pZ,
          deleteReplayCameraKeyframes: pZ,
          setReplayPlaybackMark: pZ,
          playReplayFromStart: pZ,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: pZ,
          exportReplayVideo: pZ,
          toggleRecording: pZ,
          saveClip: pZ,
          setRecorderPrefs: pZ,
          setReplayViewerOpen: pZ
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => aZ.e,
          worldCodeAiGameState: () => aZ.g
        },
        lookups: {
          localPos: () => yZ,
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
  44534: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => GZ,
      k: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ) {
      aZ === ZZ && (aZ = null)
    }

    function pZ() {
      var ZZ;
      null === (ZZ = aZ) || void 0 === ZZ || ZZ()
    }
  },
  44466: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => oZ,
      C: () => LZ,
      D: () => WZ,
      H: () => bZ,
      J: () => MZ,
      K: () => nZ,
      L: () => JZ,
      N: () => qZ,
      R: () => SZ,
      U: () => dZ,
      V: () => vZ,
      X: () => PZ,
      Y: () => hZ,
      _: () => zZ,
      b: () => sZ,
      bb: () => cZ,
      c: () => tZ,
      g: () => EZ,
      j: () => XZ,
      m: () => KZ,
      n: () => uZ,
      r: () => eZ,
      t: () => HZ,
      w: () => AZ,
      z: () => iZ
    });
    var aZ = QZ(3957);
    const sZ = {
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

    function GZ(ZZ, fZ) {
      return !ArrayBuffer.isView(ZZ) || ZZ instanceof DataView ? Array.isArray(ZZ) ? ZZ.map((ZZ => fZ(ZZ))) : ZZ : Array.from(ZZ, (ZZ => fZ(ZZ)))
    }

    function pZ(ZZ) {
      if ("string" !== typeof ZZ) return ZZ;
      for (let fZ = 0; fZ < ZZ.length; fZ++) {
        const QZ = ZZ.charCodeAt(fZ);
        if (QZ >= 55296 && QZ <= 57343) return rZ.decode(yZ.encode(ZZ))
      }
      return ZZ
    }
    const yZ = new TextEncoder,
      rZ = new TextDecoder;

    function NZ(ZZ) {
      return ZZ
    }
    let gZ;

    function IZ(ZZ) {
      return null === ZZ || "object" !== typeof ZZ ? ZZ : [pZ(ZZ.policy), pZ(ZZ.Fp)]
    }

    function CZ(ZZ) {
      return null === ZZ || "object" !== typeof ZZ ? ZZ : [GZ(ZZ.Ds, NZ), GZ(ZZ.ty, NZ)]
    }

    function KZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.hg), pZ(fZ.og)];
      var fZ
    }

    function vZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.id, fZ.accepted];
      var fZ
    }

    function uZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.kf, pZ(fZ.Vf), fZ.Df, pZ(fZ.Ff), fZ.lf, fZ.wf, fZ.Mg, pZ(fZ.Xg), pZ(fZ.dg)];
      var fZ
    }

    function qZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.Bg, NZ), fZ.ZI];
      var fZ
    }

    function zZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.ag, (ZZ => pZ(ZZ))), pZ(fZ.sg), fZ.Gg];
      var fZ
    }

    function hZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.Sy, NZ), pZ(fZ.Ly), pZ(fZ.ey), fZ.My];
      var fZ
    }

    function oZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.JZ), pZ(fZ.cZ)];
      var fZ
    }

    function nZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Xy)];
      var fZ
    }

    function JZ(ZZ) {
      return pZ(ZZ)
    }

    function cZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.jp), pZ(fZ.Bp), pZ(fZ.policy), pZ(fZ.Fp), GZ(fZ.Zy, (ZZ => pZ(ZZ)))];
      var fZ
    }

    function bZ(ZZ) {
      return IZ(ZZ)
    }

    function AZ(ZZ) {
      return IZ(ZZ)
    }

    function WZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.wI)];
      var fZ
    }

    function SZ(ZZ) {
      return ZZ
    }

    function LZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.YI), pZ(fZ.OI)];
      var fZ
    }

    function eZ(ZZ) {
      return pZ(ZZ)
    }

    function MZ(ZZ) {
      return CZ(ZZ)
    }

    function XZ(ZZ) {
      return CZ(ZZ)
    }

    function dZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Hy)];
      var fZ
    }

    function EZ(ZZ) {
      return (gZ ??= (0, aZ.g)().map((ZZ => ZZ.name)), gZ).map((fZ => {
        return "string" === typeof(QZ = ZZ[fZ]) ? pZ(QZ) : GZ(QZ, NZ);
        var QZ
      }))
    }

    function tZ(ZZ) {
      return pZ(ZZ)
    }

    function iZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
      var fZ
    }

    function HZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
      var fZ
    }

    function PZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.fI, fZ.QI, fZ.aI];
      var fZ
    }
  },
  44542: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ
    });
    const aZ = ["creative", "useCreativeInventory"];

    function sZ(ZZ) {
      return Boolean(ZZ("creative")) || Boolean(ZZ("useCreativeInventory"))
    }
  },
  43187: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return ZZ.includes("Leaf Bed")
    }

    function sZ(ZZ) {
      return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
    }

    function GZ(ZZ) {
      return ZZ.includes(" Strongbed")
    }

    function pZ(ZZ) {
      return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
    }
    QZ.d(fZ, {
      d: () => pZ,
      h: () => aZ,
      l: () => GZ,
      p: () => sZ
    })
  },
  43182: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(43187),
      sZ = QZ(10264);
    let GZ = null;

    function pZ() {
      if (null !== GZ) return GZ;
      const ZZ = [],
        fZ = [],
        QZ = [],
        pZ = [];
      for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
      return GZ = {
        leafBeds: ZZ,
        woolBeds: fZ,
        strongBeds: QZ,
        beds: [...ZZ, ...fZ, ...QZ],
        bedHeads: pZ
      }, GZ
    }
    const yZ = {
      get leafBeds() {
        return pZ().leafBeds
      },
      get woolBeds() {
        return pZ().woolBeds
      },
      get strongBeds() {
        return pZ().strongBeds
      },
      get beds() {
        return pZ().beds
      },
      get bedHeads() {
        return pZ().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43174: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => sZ,
      i: () => rZ,
      m: () => GZ,
      n: () => NZ,
      q: () => aZ,
      r: () => yZ
    });
    let aZ = function(ZZ) {
        return ZZ[ZZ.DEFAULT = 0] = "DEFAULT", ZZ[ZZ.BOAT = 1] = "BOAT", ZZ[ZZ.GLIDER = 2] = "GLIDER", ZZ[ZZ.BALLOON = 3] = "BALLOON", ZZ[ZZ.SLEEPING = 4] = "SLEEPING", ZZ[ZZ.RIDING_MOB = 5] = "RIDING_MOB", ZZ[ZZ.CAR = 6] = "CAR", ZZ[ZZ.HOVERCRAFT = 7] = "HOVERCRAFT", ZZ
      }({}),
      sZ = function(ZZ) {
        return ZZ[ZZ.WOOD = 0] = "WOOD", ZZ[ZZ.OBSIDIAN = 1] = "OBSIDIAN", ZZ[ZZ.SPEED = 2] = "SPEED", ZZ
      }({}),
      GZ = function(ZZ) {
        return ZZ[ZZ.WOOD = 0] = "WOOD", ZZ[ZZ.IRON = 1] = "IRON", ZZ[ZZ.GOLD = 2] = "GOLD", ZZ[ZZ.DIAMOND = 3] = "DIAMOND", ZZ
      }({}),
      pZ = function(ZZ) {
        return ZZ[ZZ.YELLOW = 0] = "YELLOW", ZZ[ZZ.WHITE = 1] = "WHITE", ZZ[ZZ.RED = 2] = "RED", ZZ[ZZ.PURPLE = 3] = "PURPLE", ZZ[ZZ.PINK = 4] = "PINK", ZZ[ZZ.ORANGE = 5] = "ORANGE", ZZ[ZZ.MAGENTA = 6] = "MAGENTA", ZZ[ZZ.LIME = 7] = "LIME", ZZ[ZZ.LIGHT_GRAY = 8] = "LIGHT_GRAY", ZZ[ZZ.LIGHT_BLUE = 9] = "LIGHT_BLUE", ZZ[ZZ.GREEN = 10] = "GREEN", ZZ[ZZ.GRAY = 11] = "GRAY", ZZ[ZZ.CYAN = 12] = "CYAN", ZZ[ZZ.BROWN = 13] = "BROWN", ZZ[ZZ.BLUE = 14] = "BLUE", ZZ[ZZ.BLACK = 15] = "BLACK", ZZ
      }({}),
      yZ = function(ZZ) {
        return ZZ[ZZ.ROTATION_1 = 0] = "ROTATION_1", ZZ[ZZ.ROTATION_2 = 1] = "ROTATION_2", ZZ[ZZ.ROTATION_3 = 2] = "ROTATION_3", ZZ[ZZ.ROTATION_4 = 3] = "ROTATION_4", ZZ
      }({}),
      rZ = function(ZZ) {
        return ZZ[ZZ.KART = 0] = "KART", ZZ[ZZ.OFF_ROADER = 1] = "OFF_ROADER", ZZ[ZZ.CAR = 2] = "CAR", ZZ[ZZ.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ZZ[ZZ.ARMORED_CAR = 4] = "ARMORED_CAR", ZZ[ZZ.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ZZ[ZZ.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ZZ[ZZ.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ZZ
      }({});
    aZ.DEFAULT, aZ.BOAT, sZ.SPEED, aZ.GLIDER, GZ.DIAMOND, aZ.BALLOON, pZ.BLACK, aZ.SLEEPING, yZ.ROTATION_4, aZ.RIDING_MOB, aZ.CAR, rZ.MOONSTONE_MINING_DRILL, aZ.HOVERCRAFT;
    let NZ = function(ZZ) {
      return ZZ[ZZ.NORMAL = 0] = "NORMAL", ZZ[ZZ.GLIDING = 1] = "GLIDING", ZZ[ZZ.FLOATING = 2] = "FLOATING", ZZ
    }({})
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
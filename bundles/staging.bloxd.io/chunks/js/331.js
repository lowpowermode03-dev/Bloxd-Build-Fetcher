export const id = 331;
export const ids = [331];
export const modules = {
  44512: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw
    });
    const sw = "The world isn't loaded, so no blocks can be seen.",
      Kw = "The world isn't loaded, so nothing in it can be seen."
  },
  43124: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Pw,
      g: () => Nw
    });
    var sw = xw(4808),
      Kw = xw(2038),
      ow = xw(66),
      vw = xw(43126),
      Ow = xw(4775),
      Ww = xw(1688),
      Sw = xw(2826),
      Cw = xw(2797),
      Hw = xw(2053),
      bw = xw(1567),
      mw = xw(43135),
      Dw = xw(1412),
      Yw = xw.n(Dw),
      tw = xw(1838),
      Mw = xw(14),
      nw = xw(1943),
      Vw = xw(1664),
      Iw = xw(1446);
    const Nw = "SleepingOverlay";

    function Pw() {
      const {
        t: ww
      } = (0, bw.I)(), {
        hideAds: dw
      } = (0, Mw.o)(["hideAds"]), [xw, Dw] = (0, ow.useState)(!1), [Pw, Ew] = (0, ow.useState)(null), [fw, Jw] = (0, ow.useState)(1), [pw, Tw] = (0, ow.useState)(!1), [Uw, iw] = (0, ow.useState)(!1), aw = Uw || dw, Aw = (0, ow.useRef)(0), jw = (0, ow.useRef)(!1), hw = (0, ow.useRef)(!1), qw = (0, ow.useRef)(), uw = (0, ow.useRef)(null);

      function rw() {
        const ww = Uw ? "Rested Speed" : null;
        Sw.gameBridge.send("wakeUp", aw ? null !== Pw && void 0 !== Pw ? Pw : ww : null), uw.current = null, Dw(!1), Ew(null), Jw(1), Tw(!1), iw(!1)
      }

      function lw() {
        return !pw && (rw(), !0)
      }
      return (0, Kw.h)("PlayerPhysicsTypeUpdate", (ww => {
        ww !== uw.current && (uw.current = ww, ww === vw.p.SLEEPING ? (hw.current || (Aw.current = Sw.gameBridge.lookup("cameraZoom", null), hw.current = !0), jw.current = !0, Sw.gameBridge.send("setCameraZoom", 3), Dw(!0), Jw(function() {
          for (const ww of Sw.gameBridge.lookup("blocksStandingOn", null)) {
            if (mw.c.leafBeds.includes(ww)) return console.log(`Found leaf bed: ${ww}`), 1;
            if (mw.c.woolBeds.includes(ww)) return console.log(`Found woold bed: ${ww}`), 2;
            if (mw.c.strongBeds.includes(ww)) return console.log(`Found strong bed ${ww}`), 3
          }
          return 1
        }())) : (hw.current = !1, Dw(!1), Ew(null), Jw(1)))
      })), (0, ow.useEffect)((() => () => {
        (0, Ww.z)(Nw)
      }), []), (0, ow.useEffect)((() => {
        xw ? (0, Ww.B)(Nw) : ((0, Ww.z)(Nw), jw.current && (Sw.gameBridge.send("setCameraZoom", Aw.current), jw.current = !1))
      }), [xw]), (0, Vw.s)("overlay", qw, lw, xw), (0, Iw.jsx)(sw.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: xw,
        timeout: 300,
        nodeRef: qw,
        unmountOnExit: !0,
        children: (0, Iw.jsx)("div", {
          ref: qw,
          "data-click-sound": "off",
          onClick: ww => {
            lw() && ww.stopPropagation()
          },
          children: (0, Iw.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [dw && (0, Iw.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: ww("classicGame:chooseARestedPerk")
            }), (0, Iw.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Ow.f.map((xw => (0, Iw.jsxs)(yw, {
                restedEffect: xw,
                mb: Pw,
                setChosenRestedEffect: Ew,
                canClear: dw,
                children: [(0, Iw.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: xw
                    }]
                  }), Ow.d[xw].shortName]
                }), (0, Iw.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ww(Ow.d[xw].description, {
                    time: Ow.d[xw].effectLevelDurations[fw] / 6e4
                  })
                })]
              }, xw)))
            }), (0, Iw.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Iw.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Iw.jsxs)(Hw.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ww => {
                  aw ? rw() : (Tw(!0), (0, tw.lb)((() => {
                    Tw(!1), iw(!0)
                  }), !0)), ww.stopPropagation()
                },
                loading: pw,
                children: [!aw && (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(nw.b, {
                    name: "film"
                  }), " ", ww("classicGame:watchAdToGetRestedPerk")]
                }), aw && ww("classicGame:wakeUp")]
              }), (0, Iw.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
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
    const yw = (0, ow.memo)((function(ww) {
      let {
        children: dw,
        restedEffect: xw,
        mb: sw,
        setChosenRestedEffect: Kw,
        canClear: ow
      } = ww;
      return xw === sw ? (0, Iw.jsx)(Hw.m, {
        onClick: ww => {
          ow && Kw(null), ww.stopPropagation()
        },
        children: dw
      }) : (0, Iw.jsx)(Hw.h, {
        onClick: ww => {
          Kw(xw), ww.stopPropagation()
        },
        children: dw
      })
    }))
  },
  44428: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startWasmPadGameplay: () => Xd
    });
    var sw = xw(13650);
    var Kw = xw(17),
      ow = xw(13545),
      vw = xw(13558),
      Ow = xw(12941),
      Ww = xw(12970),
      Sw = xw(12950),
      Cw = xw(12904);
    class Hw {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ww, dw, xw) {
        const sw = (0, Cw.j)(ww, dw.lookDeadzone);
        if (Math.hypot(sw.x, sw.y) < .9 || Math.abs(sw.x) < Math.abs(sw.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = xw);
        const Kw = (ow = dw.lookSensitivityX, Math.min(1, 100 / ow));
        var ow;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (xw - this.fullTiltSinceMs - 250 * Kw) / (200 * Kw)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const bw = (ww, dw, xw, sw, Kw) => {
        let ow = 1;
        return "boost" === xw.lookCurve ? ow = ww.update(dw, xw, Kw) : ww.reset(),
          function(ww, dw) {
            let {
              yawBoost: xw = 1,
              aiming: sw = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Kw = (0, Cw.i)((0, Cw.j)(ww, dw.lookDeadzone), dw.lookCurve),
              ow = 220 * Math.PI / 180,
              vw = sw ? dw.aimLookSensitivity / 100 : 1,
              Ow = dw.lookSensitivityX / 100 * vw,
              Ww = dw.lookSensitivityY / 100 * vw;
            return {
              yawRadPerSec: Kw.x * ow * Ow * xw * (dw.invertLookX ? -1 : 1),
              pitchRadPerSec: Kw.y * ow * .7 * Ww * (dw.invertLookY ? -1 : 1)
            }
          }(dw, xw, {
            yawBoost: ow,
            aiming: sw
          })
      },
      mw = (ww, dw) => dw ? {
        move: ww.rightStick,
        look: ww.leftStick
      } : {
        move: ww.leftStick,
        look: ww.rightStick
      };
    var Dw = xw(1688),
      Yw = xw(7196),
      tw = xw(43124),
      Mw = xw(2543),
      nw = xw(1561),
      Vw = xw(12979),
      Iw = xw(13457),
      Nw = xw(13580);
    const Pw = {
        emoteWheel: ow.f,
        quickChatWheel: Iw.e,
        actionWheel: Nw.t
      },
      yw = Object.keys(Pw),
      Ew = "dead",
      fw = ww => (0, Dw.y)().includes(ww),
      Jw = [{
        isOpen: ow.i,
        openButton: () => (0, Ow.g)("emoteWheel"),
        aim: ww => {
          Kw.m.Mb("emoteWheelPadAim", ww)
        },
        commit: ww => {
          Kw.m.Mb("requestEmoteWheelPadCommit", ww)
        },
        close: () => {
          Kw.m.Mb("requestEmoteWheelClose")
        }
      }, {
        isOpen: Iw.e,
        openButton: () => (0, Ow.g)("chat"),
        aim: ww => {
          Kw.m.Mb(Iw.h, ww)
        },
        commit: ww => {
          Kw.m.Mb(Iw.n, ww)
        },
        close: () => {
          Kw.m.Mb(Iw.j)
        },
        keptOpenBy: [Ew]
      }, {
        isOpen: Nw.t,
        openButton: () => (0, Ow.g)("actionButton"),
        aim: ww => {
          Kw.m.Mb(Nw.d, ww)
        },
        commit: ww => {
          Kw.m.Mb(Nw.i, ww)
        },
        close: () => {
          Kw.m.Mb(Nw.g)
        }
      }],
      pw = () => {
        var ww;
        return null !== (ww = Jw.find((ww => ww.isOpen()))) && void 0 !== ww ? ww : null
      },
      Tw = ww => (0, Ow.K)(ww.openButton()),
      Uw = (ww, dw) => !(0, Cw.L)(ww.frame.values, dw);
    var iw = xw(14),
      aw = xw(2303),
      Aw = xw(7255),
      jw = xw(13451),
      hw = xw(12972),
      qw = xw(1963),
      uw = xw(2465),
      rw = xw(13404),
      lw = xw(13573),
      kw = xw(2826),
      Qw = xw(13504),
      Rw = xw(13499),
      zw = xw(13454);
    class ew {
      constructor() {
        this.lostAtMs = null
      }
      update(ww, dw) {
        return ww ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= dw, dw - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Gw {
      constructor(ww, dw) {
        this.press = ww, this.release = dw, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ww, dw, xw, sw) {
        if (ww && null === this.downAtMs) return this.downAtMs = xw, this.latched = sw, void(this.token = this.press(sw));
        null !== this.downAtMs && (this.latched ? ww && this.end() : !dw && xw - this.downAtMs >= 40 && this.end())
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
        const ww = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ww)
      }
    }
    const Fw = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Zw = ww => {
        let dw = null;
        const xw = new zw.b,
          sw = () => {
            dw && (((ww, dw, xw) => {
              switch (xw.kind) {
                case "reload":
                  return void dw.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void dw.specialActionUp(xw.action);
                case "customButton":
                  return void kw.gameBridge.send("pressCustomButton", {
                    id: xw.id,
                    down: !1
                  });
                case "touchButton":
                  ww.pressTouchButton(!1)
              }
            })(ww, dw.bodies, dw.action), dw = null)
          },
          ow = (xw, Kw, ow, vw) => {
            sw(), dw = {
              action: Kw,
              bodies: xw,
              heldBy: ow,
              atMs: vw
            }, ((ww, dw, xw) => {
              switch (xw.kind) {
                case "reload":
                  return dw.reloadGun(), void dw.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void dw.specialActionDown(xw.action);
                case "customButton":
                  return void kw.gameBridge.send("pressCustomButton", {
                    id: xw.id,
                    down: !0
                  });
                case "touchButton":
                  ww.pressTouchButton(!0)
              }
            })(ww, xw, Kw)
          };
        return {
          update: (vw, Sw, Hw, bw) => {
            var mw;
            const Dw = (0, Qw.i)(ww.contextActionInputs()),
              Yw = null !== (mw = Dw[0]) && void 0 !== mw ? mw : Fw;
            (0, Rw.c)((0, Qw.g)(Yw) ? Yw : null);
            const tw = (0, Qw.c)(Dw);
            (0, Rw.g)(tw);
            const Mw = (0, Ow.g)("actionButton");
            if (tw) {
              const ww = xw.update(Sw.wasPressed(Mw), Sw.isHeld(Mw), Hw, bw);
              "tap" === ww ? ow(vw, Yw, [Mw], Hw) : "hold" === ww && (Ww.e.consumeButton(Mw), Kw.m.Mb(Nw.m, Dw))
            } else xw.release(), Sw.wasPressed(Mw) && ow(vw, Yw, [Mw], Hw);
            dw && Hw - dw.atMs >= 40 && !dw.heldBy.some((ww => (0, Cw.L)(Sw.frame.values, ww))) && sw()
          },
          pressPicked: (ww, dw) => {
            ow(ww, dw, [(0, Ow.g)("menuConfirm"), (0, Ow.g)("actionButton")], performance.now())
          },
          release: () => {
            xw.release(), sw(), (0, Rw.c)(null), (0, Rw.g)(!1)
          }
        }
      };
    var Xw = xw(12895);
    var Bw = xw(13512),
      Lw = xw(486),
      gw = xw(5027),
      wd = xw(12963),
      dd = xw(13647);
    class xd {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ww, dw) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = dw, this.graceEndsMs = dw + 500);
        const xw = dw < this.graceEndsMs;
        return xw && (ww.sneakPressed || ww.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, dw + 300))), ww.sneakHeld ? xw && ww.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ww.sneakHeld && !this.ignoringHeld,
          sneakPressed: ww.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ww.sneakTogglePressed && !xw
        }
      }
    }
    var sd = xw(13631),
      Kd = xw(13517),
      od = xw(13522),
      vd = xw(13525);
    class Od {
      constructor(ww) {
        this.bodies = ww, this.gesture = new zw.b, this.zoomBodies = null
      }
      update(ww, dw, xw, sw, Kw) {
        if (!Kw) return this.release(), ww.wasPressed(dw);
        if (null !== this.zoomBodies) return ww.isHeld(dw) || this.endZoom(), !1;
        const ow = this.gesture.update(ww.wasPressed(dw), ww.isHeld(dw), xw, sw);
        return "hold" === ow && ww.isHeld(dw) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === ow
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ww;
        null === (ww = this.zoomBodies) || void 0 === ww || ww.zoom(!1), this.zoomBodies = null
      }
    }
    var Wd = xw(13412),
      Sd = xw(13472);
    const Cd = () => Wd.b[(0, Sw.h)().tapHoldTime].wheelMs,
      Hd = () => ((0, jw.b)(), (0, Sd.e)("controllerMenuKey")),
      bd = (ww, dw, xw) => new Gw((xw => {
        const sw = ww.bodies();
        return {
          bodies: sw,
          press: dw(sw, xw)
        }
      }), (ww => {
        let {
          bodies: dw,
          press: sw
        } = ww;
        xw(dw, sw)
      })),
      md = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Dd = ww => {
        const dw = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let xw = md;
        const ow = new xd,
          vw = Kw.m.subscribe("appManagerUpdated|activeInputDevice", (dw => {
            ww.deviceChanged(dw)
          }));
        let Hw = null,
          bw = 0;
        const Dw = () => {
          Hw = null, (0, Kd.f)(null)
        };
        let Jw = !1;
        const pw = new ew,
          Tw = ww.look,
          Uw = new zw.b,
          jw = new zw.b,
          kw = Zw(ww),
          Qw = Kw.m.subscribe(Nw.p, (dw => {
            kw.pressPicked(ww.bodies(), dw)
          })),
          Rw = bd(ww, ((ww, dw) => ww.primaryFireDown(!dw)), ((ww, dw) => {
            ww.primaryFireUp(dw)
          })),
          Gw = bd(ww, (ww => ww.altFireDown()), ((ww, dw) => {
            ww.altFireUp(dw)
          }));
        let Fw = !1,
          Sd = -1 / 0,
          Dd = !1,
          Yd = !1;
        const td = (0, rw.c)(Cw.db),
          cd = (0, rw.c)(Cw.db),
          Md = new zw.b;
        let nd = !1;
        const Vd = new Od((() => ww.bodies())),
          Id = () => {
            td.reset(), cd.reset(), Md.release(), Vd.release(), (0, vd.d)(!1), Tw.release(), Rw.cancel(), (0, od.d)(!1), Gw.cancel(), kw.release(), Uw.release(), jw.release(), Dw()
          },
          Nd = function() {
            let sw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Id(), Dd = !1, sw || (Fw = !1, xw = md, Object.assign(dw, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ww.stopMoving())
          };
        let Pd = !1;
        const yd = function(sw, vw, Ww) {
            let Hw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, qw.h)()) return void(Pd || (Pd = !0, Fw = !1, ww.stopMoving()));
            Pd = !1;
            const bw = (0, Sw.h)(),
              mw = ((ww, dw) => {
                const xw = (0, Cw.j)(ww, dw),
                  sw = Math.min(1, Math.hypot(xw.x, xw.y));
                return {
                  magnitude: sw,
                  speed: Math.min(1, sw / .8),
                  headingOffset: 0 === sw ? 0 : Math.atan2(xw.x, -xw.y),
                  x: xw.x,
                  y: xw.y
                }
              })(vw, bw.moveDeadzone),
              Dw = (0, Ow.g)("sprint");
            xw = ((ww, dw) => {
              let {
                sprintPressed: xw,
                magnitude: sw,
                autoSprint: Kw,
                nowMs: ow
              } = dw;
              const vw = xw ? ow : ww.latchedAtMs,
                Ow = (ww => {
                  let {
                    running: dw,
                    magnitude: xw,
                    sprintPressed: sw,
                    autoSprint: Kw
                  } = ww;
                  return !(xw < .5) && (!!sw || !!(Kw && xw >= .9) || dw)
                })({
                  running: ww.running,
                  magnitude: sw,
                  sprintPressed: ow - vw <= 1e3,
                  autoSprint: Kw
                });
              return {
                running: Ow,
                latchedAtMs: Ow ? -1 / 0 : vw
              }
            })(xw, {
              sprintPressed: sw.wasPressed(Dw),
              magnitude: mw.magnitude,
              autoSprint: bw.autoSprint,
              nowMs: Ww
            }), dw.running = xw.running, dw.sprintHeld = sw.isHeld(Dw), dw.x = mw.x, dw.y = mw.y, dw.magnitude = mw.speed, dw.headingOffset = mw.headingOffset, mw.magnitude > 0 && (!Fw || Ww - Sd >= 1e3) && (Sd = Ww, Kw.m.Mb("stickMoved")), Fw = mw.magnitude > 0;
            const Yw = (0, Ow.g)("jump");
            if (dw.jumpHeld = sw.isHeld(Yw), dw.jumpPressed = sw.wasPressed(Yw), dw.jumpPressed && ww.bodies().jumpDown(), Hw) return void ww.move(dw, null);
            const tw = (0, Ow.g)("sneak"),
              Mw = ow.filter({
                sneakHeld: sw.isHeld(tw),
                sneakPressed: sw.wasPressed(tw),
                sneakTogglePressed: Vd.update(sw, (0, Ow.g)("sneakToggle"), Ww, Cd(), ww.zoomAllowed())
              }, Ww);
            ww.move(dw, {
              ...Mw,
              mode: bw.sneakMode
            })
          },
          Ed = (ww, dw) => {
            const xw = (0, Ow.g)("chat");
            if ("off" === (0, Sw.h)().quickChat) return void(ww.wasPressed(xw) && (Ww.e.consumeButton(xw), Kw.m.Mb(Bw.d)));
            const sw = Uw.update(ww.wasPressed(xw), ww.isHeld(xw), dw, Cd());
            "tap" === sw || "hold" === sw && null === (0, uw.e)() ? Kw.m.Mb(Bw.d) : "hold" === sw && (Ww.e.consumeButton(xw), Kw.m.Mb(Iw.p))
          },
          fd = (dw, xw) => {
            ((ww, dw) => {
              const xw = (0, lw.d)(),
                sw = (0, Ow.g)("emoteWheel");
              if ("wheel" === (0, Sw.h)().emoteButton) return ww.wasPressed(sw) && (Ww.e.consumeButton(sw), Kw.m.Mb("requestEmoteWheelPadOpen", !0)), (0, lw.d)() !== xw;
              const ow = jw.update(ww.wasPressed(sw), ww.isHeld(sw), dw, Cd());
              return "tap" === ow ? Kw.m.Mb("requestEmoteRepeatLast") : "hold" === ow && (Ww.e.consumeButton(sw), Kw.m.Mb("requestEmoteWheelPadOpen", !1)), (0, lw.d)() !== xw
            })(dw, xw) || Ed(dw, xw), dw.wasPressed((0, Ow.g)("inventory")) && (Ww.e.consumeButton((0, Ow.g)("inventory")), (0, aw.H)(Hd(), "inventory", ww.hasFullInventory())), dw.wasPressed((0, Ow.g)("pause")) && (Ww.e.consumeButton((0, Ow.g)("pause")), (0, Aw.f)(Hd())), dw.wasPressed((0, Ow.g)("leaderboard")) && !(0, Yw.g)() && (Ww.e.consumeButton((0, Ow.g)("leaderboard")), ((ww, dw) => {
              if ("shop" === (0, wd.b)()) return Kw.m.Mb(dd.n), void(0, aw.M)(ww, Lw.r.SHOP, !0);
              (0, aw.Q)(ww, dw, (0, gw.r)())
            })(Hd(), ww.hasLobbyTab()))
          },
          Jd = (dw, xw) => {
            const sw = ww.bodies();
            ((dw, xw) => {
              const sw = (0, Ow.g)("attack"),
                Kw = dw.wasPressed(sw);
              Kw && !Rw.isLatched() && (Jw = ww.targetsBlock()), Rw.update(Kw, dw.isHeld(sw), xw, "toggle" === (0, Sw.h)().attackMode), Rw.isLatched() && Jw ? pw.update(ww.targetsBlock(), xw) && Rw.unlatch() : pw.reset(), (0, od.d)(Rw.isLatched())
            })(dw, xw), Gw.update(dw.wasPressed((0, Ow.g)("use")), dw.isHeld((0, Ow.g)("use")), xw, !1), td.update(dw.isHeld((0, Ow.g)("hotbarPrevious")), xw) && ww.scrollHotbar(-1), cd.update(dw.isHeld((0, Ow.g)("hotbarNext")), xw) && ww.scrollHotbar(1), ((dw, xw, sw) => {
              const Kw = (0, Ow.g)("perspective"),
                ow = (0, Ow.g)("pickBlock"),
                vw = ww.pickBlockAllowed();
              (0, vd.d)(vw && !nd && ww.targetsBlock());
              const Ww = () => {
                xw.pickBlock() && (nd = !0, (0, vd.d)(!1))
              };
              if (!vw || ow !== Kw) return Md.release(), dw.wasPressed(Kw) && xw.swapCameraZoom(), void(vw && dw.wasPressed(ow) && Ww());
              const Sw = Md.update(dw.wasPressed(ow), dw.isHeld(ow), sw, Cd());
              "tap" === Sw ? Ww() : "hold" === Sw && xw.swapCameraZoom()
            })(dw, sw, xw), ((dw, xw, sw) => {
              const Kw = (0, Ow.g)("drop");
              if (dw.wasPressed(Kw)) {
                xw.dropItem(!1);
                const ww = (0, Sw.h)();
                "off" !== ww.buttonRepeat && (Hw = sw, bw = Wd.b[ww.tapHoldTime].dropStackMs, (0, Kd.f)(bw))
              }
              null !== Hw && (!dw.isHeld(Kw) || ww.selectedSlotEmpty() ? Dw() : sw - Hw >= bw && (Dw(), xw.dropItem(!0)))
            })(dw, sw, xw), kw.update(sw, dw, xw, Cd()), fd(dw, xw)
          },
          pd = Ww.e.register({
            name: "gameplay",
            isActive: () => {
              const dw = Fw && "keyboardMouse" === iw.c.get("activeInputDevice") && !(0, hw.E)(),
                xw = (0, hw.k)() ? [Ew] : [];
              return ((0, hw.k)() || dw) && (0, Vw.e)(xw) && ww.hasPlayer()
            },
            onFrame: ww => {
              const dw = performance.now(),
                xw = (0, Sw.h)(),
                Kw = ((ww, dw) => dw ? {
                  ...ww,
                  isHeld: xw => xw !== dw && ww.isHeld(xw),
                  wasPressed: xw => xw !== dw && ww.wasPressed(xw),
                  wasReleased: xw => xw !== dw && ww.wasReleased(xw),
                  value: xw => xw === dw ? 0 : ww.value(xw)
                } : ww)(ww, ((ww, dw, xw) => xw && ww.gyroAiming && "button" === ww.gyroActivation && ww.gyroButton !== dw ? ww.gyroButton : null)(xw, (0, Ow.g)("pause"), (0, sw.c)().isSupported())),
                vw = mw(Kw, xw.swapSticks);
              return (0, hw.k)() ? (Dd = !1, (0, Vw.e)() ? (Yd = !1, Tw.update(vw.look, xw, Kw.isHeld((0, Ow.g)("use"))), yd(Kw, vw.move, dw), void Jd(Kw, dw)) : (Yd || (Yd = !0, ow.lostToPadScreen(), Nd()), void Ed(Kw, dw))) : (Dd || (Id(), Dd = !0), void yd(Kw, vw.move, dw))
            },
            onDeactivate: ww => {
              (0, hw.k)() && ow.lostToPadScreen(), Nd(ww)
            },
            onPeekFrame: dw => {
              (0, hw.k)() && (0, Vw.e)(yw) && ww.hasPlayer() ? yd(dw, mw(dw, (0, Sw.h)().swapSticks).move, performance.now(), !0) : Nd()
            }
          }),
          Td = (ww => {
            const dw = [(0, Vw.k)(Ew, (() => ww.hasPlayer() && ww.isPlayerDead())), (0, Vw.k)("sleeping", (() => fw(tw.g))), (0, Vw.k)("turnstile", (() => fw(nw.i))), (0, Vw.k)("videoAd", Mw.f), (0, Vw.k)("replay", (() => (0, Yw.g)() || ww.isReplayMode())), (0, Vw.k)("freeCamera", (() => ww.isFreeCameraOn())), ...Object.entries(Pw).map((ww => {
              let [dw, xw] = ww;
              return (0, Vw.k)(dw, xw)
            }))];
            return () => {
              for (const ww of dw) ww()
            }
          })(ww),
          Ud = (() => {
            const ww = Kw.m.subscribe(Xw.d, (ww => {
              !ww && (0, hw.k)() && "inGame" === iw.c.get("gameState") && Kw.m.Mb("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Kw.m.unsubscribe(ww)
            }
          })();
        return () => {
          Nd(), ww.uninstall(), (0, sd.h)(!1), (0, vd.d)(!1), Kw.m.unsubscribe(vw), Kw.m.unsubscribe(Qw), pd(), Td(), Ud(), Tw.uninstall()
        }
      };
    var Yd = xw(44532),
      td = xw(2849),
      cd = xw(44435),
      Md = xw(8527),
      nd = xw(8507),
      Vd = xw(44441),
      Id = xw(42468),
      Nd = xw(8535),
      Pd = xw(44528),
      yd = xw(4968),
      Ed = xw(5056);
    const fd = ww => {
        const dw = Nd.d.indexOf(ww);
        if (dw < 0) throw new Error(`No core action "${ww}"`);
        return dw
      },
      Jd = fd("primary-fire"),
      pd = fd("alt-fire"),
      Td = fd("mid-fire"),
      Ud = fd("jump"),
      Ad = fd("ReloadGun"),
      jd = fd("SwapCameraZoom"),
      hd = fd("Zoom"),
      qd = fd("TouchAction1"),
      ud = {
        SpecialAction1: fd("SpecialAction1"),
        SpecialAction2: fd("SpecialAction2")
      },
      rd = (ww, dw) => {
        (0, yd.q)(Md.mb.PadAction, ww, 0, 0, (0, yd.o)(dw, performance.now()))
      },
      ld = ww => {
        rd(ww, cd.Id.Down)
      },
      kd = ww => {
        rd(ww, 0)
      },
      Qd = ww => {
        ld(ww), kd(ww)
      },
      Rd = () => {
        const ww = (0, Id.i)();
        return null !== ww && void 0 !== ww && ww.isCoreRunning ? ww : null
      },
      zd = ww => cd.u.playerFlags(ww.api.apiView, 0),
      ed = ww => null !== ww && cd.u.targetBlockId(ww.api.apiView, 0) !== cd.qd,
      Gd = () => {
        const ww = (0, sw.c)(),
          dw = new Hw;
        let xw = !1;
        const Kw = (ww, dw) => {
            (0, yd.q)(Md.mb.PadLook, cd.Rd.Rate, ww, dw, 0)
          },
          ow = () => {
            xw = !1, dw.reset(), Kw(0, 0)
          };
        return {
          update: (sw, ow, vw) => {
            xw || (ww.discardPending(), xw = !0);
            const Ow = bw(dw, sw, ow, vw, performance.now());
            Kw(Ow.yawRadPerSec, Ow.pitchRadPerSec);
            const Ww = ww.drainLookDelta();
            0 === Ww.jU && 0 === Ww.hU || (0, yd.q)(Md.mb.PadLook, cd.Rd.Gyro, Ww.jU, Ww.hU, 0)
          },
          release: ow,
          uninstall: ow
        }
      },
      Fd = () => {
        const ww = Rd();
        return null !== ww && 0 !== (zd(ww) & cd.Td.PadSneakToggled)
      },
      Zd = () => {
        const ww = (ww => {
          const dw = ww => function() {
            return (0, Pd.b)(), ww(...arguments)
          };
          return {
            primaryFireDown: dw((ww => (rd(Jd, cd.Id.Down | (ww ? cd.Id.Repeat : 0)), 0))),
            primaryFireUp: dw((() => {
              kd(Jd)
            })),
            altFireDown: dw((() => (ld(pd), 0))),
            altFireUp: dw((() => {
              kd(pd)
            })),
            jumpDown: dw((() => {
              Qd(Ud)
            })),
            specialActionDown: dw((ww => {
              ld(ud[ww])
            })),
            specialActionUp: dw((ww => {
              kd(ud[ww])
            })),
            reloadGun: dw((() => {
              Qd(Ad)
            })),
            dropItem: dw((ww => {
              rd(cd.Md.Drop, cd.Id.Down | (ww ? cd.Id.Stack : 0))
            })),
            swapCameraZoom: dw((() => {
              Qd(jd)
            })),
            zoom: dw((ww => {
              ww ? ld(hd) : kd(hd)
            })),
            pickBlock: dw((() => (Qd(Td), ed(ww()))))
          }
        })(Rd);
        let dw = !1,
          xw = null;
        const sw = () => {
          var ww;
          null === (ww = xw) || void 0 === ww || ww(), xw = null
        };
        return {
          bodies: () => ww,
          look: Gd(),
          move: (ww, xw) => {
            var Kw;
            sw();
            const {
              bits: ow,
              flips: vw
            } = (ww => {
              if (null === ww) return {
                bits: cd.Od.Peek,
                flips: 0
              };
              const dw = ww.sneakHeld ? cd.Od.SneakHeld : 0;
              return "hold" === ww.mode ? {
                bits: dw | cd.Od.SneakHoldMode,
                flips: ww.sneakTogglePressed ? 1 : 0
              } : {
                bits: dw,
                flips: ww.sneakPressed || ww.sneakTogglePressed ? 1 : 0
              }
            })(xw);
            null !== (Kw = Rd()) && void 0 !== Kw && Kw.padMove(ww.x, ww.y, ww.magnitude, ww.headingOffset, (ww => cd.Od.Active | (ww.jumpHeld ? cd.Od.JumpHeld : 0) | (ww.jumpPressed ? cd.Od.JumpPressed : 0) | (ww.running ? cd.Od.Running : 0) | (ww.sprintHeld ? cd.Od.SprintHeld : 0))(ww) | ow, vw) && (dw = !0), (0, sd.h)(Fd())
          },
          stopMoving: () => {
            var ww;
            dw && (dw = !(null !== (ww = Rd()) && void 0 !== ww && ww.padMove(0, 0, 0, 0, 0, 0)), sw(), xw = (0, nd.z)((() => {
              sw(), (0, sd.h)(Fd())
            })))
          },
          uninstall: sw,
          deviceChanged: ww => {
            var xw;
            "touch" === ww ? ((0, sd.h)(!1), null !== (xw = Rd()) && void 0 !== xw && xw.padMove(0, 0, 0, 0, cd.Od.EndToggle, 0) && (dw = !1)) : "gamepad" === ww && (0, sd.h)(Fd())
          },
          hasPlayer: () => null !== Rd(),
          isPlayerDead: () => {
            var ww;
            return !1 === (null === (ww = Rd()) || void 0 === ww ? void 0 : ww.localPlayerAlive())
          },
          isReplayMode: () => {
            const ww = Rd();
            return null !== ww && 0 !== (zd(ww) & cd.Td.Replay)
          },
          isFreeCameraOn: () => {
            const ww = Rd();
            return null !== ww && 0 !== (zd(ww) & cd.Td.FreeCam)
          },
          targetsBlock: () => ed(Rd()),
          selectedSlotEmpty: () => {
            var ww;
            return !(null !== (ww = Rd()) && void 0 !== ww && ww.items.held())
          },
          pickBlockAllowed: () => (0, Yd.g)((ww => td.c.get(ww))) && !!td.c.get("canPickBlocks"),
          zoomAllowed: () => !!td.c.get("canUseZoomKey"),
          scrollHotbar: ww => {
            rd(cd.Md.Hotbar, cd.Id.Down | (ww > 0 ? cd.Id.Next : 0))
          },
          hasFullInventory: Vd.m,
          hasLobbyTab: () => (0, Ed.e)({
            lobbyLeaderboardInfo: td.c.get("lobbyLeaderboardInfo"),
            lobbyManage: td.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ww, dw, xw, sw;
            const Kw = Rd();
            return {
              holdingGun: !1 !== (null === Kw || void 0 === Kw ? void 0 : Kw.localPlayerAlive()) && "Gun" === (null === Kw || void 0 === Kw || null === (ww = Kw.items.held()) || void 0 === ww || null === (dw = ww.typeObj) || void 0 === dw ? void 0 : dw.type),
              customButtons: null !== (xw = td.c.get("customButtons")) && void 0 !== xw ? xw : null,
              touchscreenActionButton: null !== (sw = td.c.get("touchscreenActionButton")) && void 0 !== sw ? sw : null
            }
          },
          pressTouchButton: ww => {
            ww ? ld(qd) : kd(qd)
          }
        }
      },
      Xd = () => {
        const ww = Dd(Zd()),
          dw = (() => {
            let ww = null,
              dw = !1,
              xw = !1;
            return Ww.e.register({
              name: "wheel",
              isActive: () => null !== pw(),
              peek: () => {
                const ww = pw();
                return ww && Tw(ww) ? null : {
                  over: "gameplay",
                  stick: (0, Sw.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: sw => {
                var Kw;
                const ow = pw();
                if (!ow) return;
                if (null !== (0, Vw.b)([...yw, ...null !== (Kw = ow.keptOpenBy) && void 0 !== Kw ? Kw : []])) return void ow.close();
                const Cw = ow.openButton(),
                  Hw = mw(sw.frame, (0, Sw.h)().swapSticks),
                  bw = Tw(ow) ? Hw.move : Hw.look;
                ww !== ow ? (ww = ow, dw = !Uw(sw, Cw) || Math.hypot(bw.x, bw.y) >= vw.B, xw = !1) : xw && (xw = !1, Uw(sw, Cw) && (dw = !1)), ow.aim(bw);
                const Dw = (0, Ow.g)("menuConfirm"),
                  Yw = (0, Ow.g)("menuBack");
                return sw.wasPressed(Yw) ? (Ww.e.consumeButton(Yw), void ow.close()) : sw.wasPressed(Dw) || sw.wasPressed(Cw) ? (Ww.e.consumeButton(Dw), Ww.e.consumeButton(Cw), void ow.commit(!1)) : void(dw && Uw(sw, Cw) && (dw = !1, ow.commit(!0)))
              },
              onDeactivate: () => {
                xw = null !== ww && pw() === ww, xw || (ww = null, dw = !1)
              }
            })
          })(),
          xw = null;
        return () => {
          ww(), dw(), null === xw || void 0 === xw || xw()
        }
      }
  },
  44507: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww
    });
    var sw = xw(44512),
      Kw = xw(42973);

    function ow(ww) {
      return {
        current: () => ww,
        watch: () => () => {}
      }
    }

    function vw() {}
    const Ow = Object.freeze([0, 0, 0]),
      Ww = {
        states: {
          health: ow({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ow({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ow({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ow({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ow({}),
          creativeVisibility: ow({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ow(null),
          heldItemAim: ow({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ow(!1),
          gliderBoostFuel: ow(0),
          flight: ow({
            canFly: !1,
            flying: !1
          }),
          crafting: ow({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ow({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ow({}),
          fullInventory: ow(!1),
          crosshairTarget: ow({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ow(!0),
          freeCamera: ow({
            allowed: !1,
            movesFly: !1
          }),
          replay: ow(null),
          replayEdits: ow(null),
          replayRecorder: ow(Kw.e),
          replayVideoExporting: ow(!1)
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
          selectHotbarSlot: vw,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: vw,
          setInventoryOpen: vw,
          changeIronChestPasskey: vw,
          dragReplayCamera: vw,
          applyTemporaryThirdPerson: vw,
          holdEmoteWheel: vw,
          recordFlyingMiddleText: vw,
          focusCrafting: vw,
          craftRecipe: () => ({
            vS: 0,
            ZW: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: vw,
          setShopOpen: vw,
          buyShopItem: vw,
          saveBedwarsQuickBuy: vw,
          setLobbyPromoShown: vw,
          lobbyManage: vw,
          sendChatMessage: () => !1,
          ignorePlayer: vw,
          reportPlayer: vw,
          reportWorldCodeChat: vw,
          requestDiscordReportKey: vw,
          reportLobbyOrGame: vw,
          playEmote: vw,
          updateMyCosmetic: vw,
          writeOnBoard: vw,
          writeBook: vw,
          writeNameTag: vw,
          setCustomLobbyBlock: vw,
          openIronChest: vw,
          sendCodeCollab: vw,
          clickCodeBlock: vw,
          bindCustomButtonKeys: vw,
          pressCustomButton: vw,
          moveReplayFreecam: vw,
          holdReplayFreecamVertical: vw,
          respawn: vw,
          wakeUp: vw,
          requestLeaderboard: vw,
          completeTask: vw,
          setServerCookie: vw,
          achievementRequest: vw,
          answerUiRequest: vw,
          chooseRewardedAd: vw,
          answerCreatorPurchase: vw,
          setCameraZoom: vw,
          setFreeCameraMovesFly: vw,
          setBlockHighlight: vw,
          setCrosshairInteractPrompt: vw,
          setLookSensitivity: vw,
          replayAction: vw,
          setReplayPlaying: vw,
          seekReplay: vw,
          setReplayCameraMode: vw,
          syncReplayCameraMode: vw,
          setReplayCameraKeyframe: vw,
          moveReplayCameraKeyframe: vw,
          deleteReplayCameraKeyframes: vw,
          setReplayPlaybackMark: vw,
          playReplayFromStart: vw,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: vw,
          exportReplayVideo: vw,
          toggleRecording: vw,
          saveClip: vw,
          setRecorderPrefs: vw,
          setReplayViewerOpen: vw
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => sw.b,
          worldCodeAiGameState: () => sw.e
        },
        lookups: {
          localPos: () => Ow,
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
  44528: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => ow,
      g: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww) {
      sw === ww && (sw = null)
    }

    function vw() {
      var ww;
      null === (ww = sw) || void 0 === ww || ww()
    }
  },
  44449: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => pw,
      D: () => fw,
      H: () => yw,
      I: () => Uw,
      J: () => Iw,
      M: () => Nw,
      Q: () => tw,
      U: () => Jw,
      Y: () => aw,
      ab: () => Dw,
      e: () => Kw,
      eb: () => uw,
      f: () => jw,
      h: () => Aw,
      hb: () => nw,
      j: () => iw,
      l: () => mw,
      lb: () => Mw,
      ob: () => Vw,
      p: () => Yw,
      pb: () => Pw,
      q: () => Tw,
      s: () => qw,
      w: () => Ew,
      y: () => hw
    });
    var sw = xw(4727);
    const Kw = {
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

    function ow(ww, dw) {
      return !ArrayBuffer.isView(ww) || ww instanceof DataView ? Array.isArray(ww) ? ww.map((ww => dw(ww))) : ww : Array.from(ww, (ww => dw(ww)))
    }

    function vw(ww) {
      if ("string" !== typeof ww) return ww;
      for (let dw = 0; dw < ww.length; dw++) {
        const xw = ww.charCodeAt(dw);
        if (xw >= 55296 && xw <= 57343) return Ww.decode(Ow.encode(ww))
      }
      return ww
    }
    const Ow = new TextEncoder,
      Ww = new TextDecoder;

    function Sw(ww) {
      return ww
    }
    let Cw;

    function Hw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [vw(ww.policy), vw(ww.RW)]
    }

    function bw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [ow(ww.bv, Sw), ow(ww.uW, Sw)]
    }

    function mw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.yO), vw(dw.EO)];
      var dw
    }

    function Dw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.id, dw.accepted];
      var dw
    }

    function Yw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.Ms, vw(dw.Vs), dw.Is, vw(dw.ys), dw.Us, dw.hs, dw.BS, vw(dw.LS), vw(dw.gS)];
      var dw
    }

    function tw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.zW, Sw), dw.eW];
      var dw
    }

    function Mw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.JO, (ww => vw(ww))), vw(dw.pO), dw.UO];
      var dw
    }

    function nw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.CS, Sw), vw(dw.HS), vw(dw.bS), dw.mS];
      var dw
    }

    function Vw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.nK), vw(dw.VK)];
      var dw
    }

    function Iw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.nS)];
      var dw
    }

    function Nw(ww) {
      return vw(ww)
    }

    function Pw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.XW), vw(dw.BW), vw(dw.policy), vw(dw.RW), ow(dw.LW, (ww => vw(ww)))];
      var dw
    }

    function yw(ww) {
      return Hw(ww)
    }

    function Ew(ww) {
      return Hw(ww)
    }

    function fw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.fO)];
      var dw
    }

    function Jw(ww) {
      return ww
    }

    function pw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.gW), vw(dw.wS)];
      var dw
    }

    function Tw(ww) {
      return vw(ww)
    }

    function Uw(ww) {
      return bw(ww)
    }

    function iw(ww) {
      return bw(ww)
    }

    function aw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.mb)];
      var dw
    }

    function Aw(ww) {
      return (Cw ??= (0, sw.d)().map((ww => ww.name)), Cw).map((dw => {
        return "string" === typeof(xw = ww[dw]) ? vw(xw) : ow(xw, Sw);
        var xw
      }))
    }

    function jw(ww) {
      return vw(ww)
    }

    function hw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.iO), vw(dw.aO)];
      var dw
    }

    function qw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.gO), dw.accepted, dw.wW];
      var dw
    }

    function uw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.AO, dw.jO, dw.hO];
      var dw
    }
  },
  44532: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      g: () => Kw
    });
    const sw = ["creative", "useCreativeInventory"];

    function Kw(ww) {
      return Boolean(ww("creative")) || Boolean(ww("useCreativeInventory"))
    }
  },
  43141: (ww, dw, xw) => {
    function sw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Kw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !sw(ww)
    }

    function ow(ww) {
      return ww.includes(" Strongbed")
    }

    function vw(ww) {
      return sw(ww) || Kw(ww) || ow(ww)
    }
    xw.d(dw, {
      c: () => vw,
      d: () => sw,
      h: () => ow,
      i: () => Kw
    })
  },
  43135: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(43141),
      Kw = xw(10389);
    let ow = null;

    function vw() {
      if (null !== ow) return ow;
      const ww = [],
        dw = [],
        xw = [],
        vw = [];
      for (const ow of Object.keys(Kw.q))(0, sw.d)(ow) ? ww.push(ow) : (0, sw.i)(ow) && dw.push(ow), (0, sw.h)(ow) && xw.push(ow), (ow.includes(" Bed Head") || ow.includes(" Strongbed Head")) && vw.push(ow);
      return ow = {
        leafBeds: ww,
        woolBeds: dw,
        strongBeds: xw,
        beds: [...ww, ...dw, ...xw],
        bedHeads: vw
      }, ow
    }
    const Ow = {
      get leafBeds() {
        return vw().leafBeds
      },
      get woolBeds() {
        return vw().woolBeds
      },
      get strongBeds() {
        return vw().strongBeds
      },
      get beds() {
        return vw().beds
      },
      get bedHeads() {
        return vw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43126: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => Kw,
      g: () => Ww,
      i: () => ow,
      l: () => Sw,
      p: () => sw,
      t: () => Ow
    });
    let sw = function(ww) {
        return ww[ww.DEFAULT = 0] = "DEFAULT", ww[ww.BOAT = 1] = "BOAT", ww[ww.GLIDER = 2] = "GLIDER", ww[ww.BALLOON = 3] = "BALLOON", ww[ww.SLEEPING = 4] = "SLEEPING", ww[ww.RIDING_MOB = 5] = "RIDING_MOB", ww[ww.CAR = 6] = "CAR", ww[ww.HOVERCRAFT = 7] = "HOVERCRAFT", ww
      }({}),
      Kw = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.OBSIDIAN = 1] = "OBSIDIAN", ww[ww.SPEED = 2] = "SPEED", ww
      }({}),
      ow = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.IRON = 1] = "IRON", ww[ww.GOLD = 2] = "GOLD", ww[ww.DIAMOND = 3] = "DIAMOND", ww
      }({}),
      vw = function(ww) {
        return ww[ww.YELLOW = 0] = "YELLOW", ww[ww.WHITE = 1] = "WHITE", ww[ww.RED = 2] = "RED", ww[ww.PURPLE = 3] = "PURPLE", ww[ww.PINK = 4] = "PINK", ww[ww.ORANGE = 5] = "ORANGE", ww[ww.MAGENTA = 6] = "MAGENTA", ww[ww.LIME = 7] = "LIME", ww[ww.LIGHT_GRAY = 8] = "LIGHT_GRAY", ww[ww.LIGHT_BLUE = 9] = "LIGHT_BLUE", ww[ww.GREEN = 10] = "GREEN", ww[ww.GRAY = 11] = "GRAY", ww[ww.CYAN = 12] = "CYAN", ww[ww.BROWN = 13] = "BROWN", ww[ww.BLUE = 14] = "BLUE", ww[ww.BLACK = 15] = "BLACK", ww
      }({}),
      Ow = function(ww) {
        return ww[ww.ROTATION_1 = 0] = "ROTATION_1", ww[ww.ROTATION_2 = 1] = "ROTATION_2", ww[ww.ROTATION_3 = 2] = "ROTATION_3", ww[ww.ROTATION_4 = 3] = "ROTATION_4", ww
      }({}),
      Ww = function(ww) {
        return ww[ww.KART = 0] = "KART", ww[ww.OFF_ROADER = 1] = "OFF_ROADER", ww[ww.CAR = 2] = "CAR", ww[ww.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ww[ww.ARMORED_CAR = 4] = "ARMORED_CAR", ww[ww.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ww[ww.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ww[ww.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ww
      }({});
    sw.DEFAULT, sw.BOAT, Kw.SPEED, sw.GLIDER, ow.DIAMOND, sw.BALLOON, vw.BLACK, sw.SLEEPING, Ow.ROTATION_4, sw.RIDING_MOB, sw.CAR, Ww.MOONSTONE_MINING_DRILL, sw.HOVERCRAFT;
    let Sw = function(ww) {
      return ww[ww.NORMAL = 0] = "NORMAL", ww[ww.GLIDING = 1] = "GLIDING", ww[ww.FLOATING = 2] = "FLOATING", ww
    }({})
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
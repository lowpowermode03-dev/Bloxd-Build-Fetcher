export const id = 331;
export const ids = [331];
export const modules = {
  44446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => Vh
    });
    const xh = "The world isn't loaded, so no blocks can be seen.",
      Vh = "The world isn't loaded, so nothing in it can be seen."
  },
  43084: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      h: () => lh
    });
    var xh = Bh(4668),
      Vh = Bh(1910),
      kh = Bh(52),
      Oh = Bh(43086),
      vh = Bh(4615),
      Zh = Bh(1578),
      Rh = Bh(2639),
      nh = Bh(2601),
      oh = Bh(1924),
      Wh = Bh(1467),
      Th = Bh(43091),
      Hh = Bh(1326),
      th = Bh.n(Hh),
      fh = Bh(1738),
      Xh = Bh(19),
      Kh = Bh(1835),
      mh = Bh(1559),
      wh = Bh(1364);
    const lh = "SleepingOverlay";

    function Ch() {
      const {
        t: hh
      } = (0, Wh.D)(), {
        hideAds: bh
      } = (0, Xh.m)(["hideAds"]), [Bh, Hh] = (0, kh.useState)(!1), [Ch, Yh] = (0, kh.useState)(null), [Qh, Lh] = (0, kh.useState)(1), [ph, dh] = (0, kh.useState)(!1), [Ih, Jh] = (0, kh.useState)(!1), Sh = Ih || bh, ah = (0, kh.useRef)(0), Nh = (0, kh.useRef)(!1), gh = (0, kh.useRef)(!1), Fh = (0, kh.useRef)(), sh = (0, kh.useRef)(null);

      function qh() {
        const hh = Ih ? "Rested Speed" : null;
        Rh.gameBridge.send("wakeUp", Sh ? null !== Ch && void 0 !== Ch ? Ch : hh : null), sh.current = null, Hh(!1), Yh(null), Lh(1), dh(!1), Jh(!1)
      }

      function zh() {
        return !ph && (qh(), !0)
      }
      return (0, Vh.h)("PlayerPhysicsTypeUpdate", (hh => {
        hh !== sh.current && (sh.current = hh, hh === Oh.r.SLEEPING ? (gh.current || (ah.current = Rh.gameBridge.lookup("cameraZoom", null), gh.current = !0), Nh.current = !0, Rh.gameBridge.send("setCameraZoom", 3), Hh(!0), Lh(function() {
          for (const hh of Rh.gameBridge.lookup("blocksStandingOn", null)) {
            if (Th.d.leafBeds.includes(hh)) return console.log(`Found leaf bed: ${hh}`), 1;
            if (Th.d.woolBeds.includes(hh)) return console.log(`Found woold bed: ${hh}`), 2;
            if (Th.d.strongBeds.includes(hh)) return console.log(`Found strong bed ${hh}`), 3
          }
          return 1
        }())) : (gh.current = !1, Hh(!1), Yh(null), Lh(1)))
      })), (0, kh.useEffect)((() => () => {
        (0, Zh.y)(lh)
      }), []), (0, kh.useEffect)((() => {
        Bh ? (0, Zh.C)(lh) : ((0, Zh.y)(lh), Nh.current && (Rh.gameBridge.send("setCameraZoom", ah.current), Nh.current = !1))
      }), [Bh]), (0, mh.t)("overlay", Fh, zh, Bh), (0, wh.jsx)(xh.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Bh,
        timeout: 300,
        nodeRef: Fh,
        unmountOnExit: !0,
        children: (0, wh.jsx)("div", {
          ref: Fh,
          "data-click-sound": "off",
          onClick: hh => {
            zh() && hh.stopPropagation()
          },
          children: (0, wh.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [bh && (0, wh.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: hh("classicGame:chooseARestedPerk")
            }), (0, wh.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: vh.f.map((Bh => (0, wh.jsxs)(ih, {
                restedEffect: Bh,
                bW: Ch,
                setChosenRestedEffect: Yh,
                canClear: bh,
                children: [(0, wh.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wh.jsx)(nh.c, {
                    text: [{
                      icon: Bh
                    }]
                  }), vh.e[Bh].shortName]
                }), (0, wh.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: hh(vh.e[Bh].description, {
                    time: vh.e[Bh].effectLevelDurations[Qh] / 6e4
                  })
                })]
              }, Bh)))
            }), (0, wh.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wh.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wh.jsxs)(oh.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: hh => {
                  Sh ? qh() : (dh(!0), (0, fh.$)((() => {
                    dh(!1), Jh(!0)
                  }), !0)), hh.stopPropagation()
                },
                loading: ph,
                children: [!Sh && (0, wh.jsxs)(wh.Fragment, {
                  children: [(0, wh.jsx)(Kh.b, {
                    name: "film"
                  }), " ", hh("classicGame:watchAdToGetRestedPerk")]
                }), Sh && hh("classicGame:wakeUp")]
              }), (0, wh.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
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
    const ih = (0, kh.memo)((function(hh) {
      let {
        children: bh,
        restedEffect: Bh,
        bW: xh,
        setChosenRestedEffect: Vh,
        canClear: kh
      } = hh;
      return Bh === xh ? (0, wh.jsx)(oh.l, {
        onClick: hh => {
          kh && Vh(null), hh.stopPropagation()
        },
        children: bh
      }) : (0, wh.jsx)(oh.f, {
        onClick: hh => {
          Vh(Bh), hh.stopPropagation()
        },
        children: bh
      })
    }))
  },
  44379: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startWasmPadGameplay: () => Pb
    });
    var xh = Bh(13629);
    var Vh = Bh(23),
      kh = Bh(13525),
      Oh = Bh(13536),
      vh = Bh(12890),
      Zh = Bh(12915),
      Rh = Bh(12900),
      nh = Bh(12860);
    class oh {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(hh, bh, Bh) {
        const xh = (0, nh.h)(hh, bh.lookDeadzone);
        if (Math.hypot(xh.x, xh.y) < .9 || Math.abs(xh.x) < Math.abs(xh.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Bh);
        const Vh = (kh = bh.lookSensitivityX, Math.min(1, 100 / kh));
        var kh;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Bh - this.fullTiltSinceMs - 250 * Vh) / (200 * Vh)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Wh = (hh, bh, Bh, xh, Vh) => {
        let kh = 1;
        return "boost" === Bh.lookCurve ? kh = hh.update(bh, Bh, Vh) : hh.reset(),
          function(hh, bh) {
            let {
              yawBoost: Bh = 1,
              aiming: xh = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Vh = (0, nh.f)((0, nh.h)(hh, bh.lookDeadzone), bh.lookCurve),
              kh = 220 * Math.PI / 180,
              Oh = xh ? bh.aimLookSensitivity / 100 : 1,
              vh = bh.lookSensitivityX / 100 * Oh,
              Zh = bh.lookSensitivityY / 100 * Oh;
            return {
              yawRadPerSec: Vh.x * kh * vh * Bh * (bh.invertLookX ? -1 : 1),
              pitchRadPerSec: Vh.y * kh * .7 * Zh * (bh.invertLookY ? -1 : 1)
            }
          }(bh, Bh, {
            yawBoost: kh,
            aiming: xh
          })
      },
      Th = (hh, bh) => bh ? {
        move: hh.rightStick,
        look: hh.leftStick
      } : {
        move: hh.leftStick,
        look: hh.rightStick
      };
    var Hh = Bh(1578),
      th = Bh(7089),
      fh = Bh(43084),
      Xh = Bh(2333),
      Kh = Bh(1461),
      mh = Bh(12927),
      wh = Bh(13438),
      lh = Bh(13553);
    const Ch = {
        emoteWheel: kh.g,
        quickChatWheel: wh.b,
        actionWheel: lh.p
      },
      ih = Object.keys(Ch),
      Yh = "dead",
      Qh = hh => (0, Hh.u)().includes(hh),
      Lh = [{
        isOpen: kh.k,
        openButton: () => (0, vh.j)("emoteWheel"),
        aim: hh => {
          Vh.i.OW("emoteWheelPadAim", hh)
        },
        commit: hh => {
          Vh.i.OW("requestEmoteWheelPadCommit", hh)
        },
        close: () => {
          Vh.i.OW("requestEmoteWheelClose")
        }
      }, {
        isOpen: wh.b,
        openButton: () => (0, vh.j)("chat"),
        aim: hh => {
          Vh.i.OW(wh.c, hh)
        },
        commit: hh => {
          Vh.i.OW(wh.e, hh)
        },
        close: () => {
          Vh.i.OW(wh.d)
        },
        keptOpenBy: [Yh]
      }, {
        isOpen: lh.p,
        openButton: () => (0, vh.j)("actionButton"),
        aim: hh => {
          Vh.i.OW(lh.e, hh)
        },
        commit: hh => {
          Vh.i.OW(lh.i, hh)
        },
        close: () => {
          Vh.i.OW(lh.h)
        }
      }],
      ph = () => {
        var hh;
        return null !== (hh = Lh.find((hh => hh.isOpen()))) && void 0 !== hh ? hh : null
      },
      dh = hh => (0, vh.P)(hh.openButton()),
      Ih = (hh, bh) => !(0, nh.C)(hh.frame.values, bh);
    var Jh = Bh(19),
      Sh = Bh(2129),
      ah = Bh(7139),
      Nh = Bh(13429),
      gh = Bh(12918),
      Fh = Bh(1851),
      sh = Bh(2249),
      qh = Bh(13389),
      zh = Bh(13544),
      ch = Bh(2639),
      Dh = Bh(13480),
      jh = Bh(13476),
      eh = Bh(13432);
    class Gh {
      constructor() {
        this.lostAtMs = null
      }
      update(hh, bh) {
        return hh ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= bh, bh - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class yh {
      constructor(hh, bh) {
        this.press = hh, this.release = bh, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(hh, bh, Bh, xh) {
        if (hh && null === this.downAtMs) return this.downAtMs = Bh, this.latched = xh, void(this.token = this.press(xh));
        null !== this.downAtMs && (this.latched ? hh && this.end() : !bh && Bh - this.downAtMs >= 40 && this.end())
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
        const hh = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(hh)
      }
    }
    const Ph = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      rh = hh => {
        let bh = null;
        const Bh = new eh.e,
          xh = () => {
            bh && (((hh, bh, Bh) => {
              switch (Bh.kind) {
                case "reload":
                  return void bh.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void bh.specialActionUp(Bh.action);
                case "customButton":
                  return void ch.gameBridge.send("pressCustomButton", {
                    id: Bh.id,
                    down: !1
                  });
                case "touchButton":
                  hh.pressTouchButton(!1)
              }
            })(hh, bh.bodies, bh.action), bh = null)
          },
          kh = (Bh, Vh, kh, Oh) => {
            xh(), bh = {
              action: Vh,
              bodies: Bh,
              heldBy: kh,
              atMs: Oh
            }, ((hh, bh, Bh) => {
              switch (Bh.kind) {
                case "reload":
                  return bh.reloadGun(), void bh.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void bh.specialActionDown(Bh.action);
                case "customButton":
                  return void ch.gameBridge.send("pressCustomButton", {
                    id: Bh.id,
                    down: !0
                  });
                case "touchButton":
                  hh.pressTouchButton(!0)
              }
            })(hh, Bh, Vh)
          };
        return {
          update: (Oh, Rh, oh, Wh) => {
            var Th;
            const Hh = (0, Dh.j)(hh.contextActionInputs()),
              th = null !== (Th = Hh[0]) && void 0 !== Th ? Th : Ph;
            (0, jh.e)((0, Dh.d)(th) ? th : null);
            const fh = (0, Dh.b)(Hh);
            (0, jh.g)(fh);
            const Xh = (0, vh.j)("actionButton");
            if (fh) {
              const hh = Bh.update(Rh.wasPressed(Xh), Rh.isHeld(Xh), oh, Wh);
              "tap" === hh ? kh(Oh, th, [Xh], oh) : "hold" === hh && (Zh.b.consumeButton(Xh), Vh.i.OW(lh.l, Hh))
            } else Bh.release(), Rh.wasPressed(Xh) && kh(Oh, th, [Xh], oh);
            bh && oh - bh.atMs >= 40 && !bh.heldBy.some((hh => (0, nh.C)(Rh.frame.values, hh))) && xh()
          },
          pressPicked: (hh, bh) => {
            kh(hh, bh, [(0, vh.j)("menuConfirm"), (0, vh.j)("actionButton")], performance.now())
          },
          release: () => {
            Bh.release(), xh(), (0, jh.e)(null), (0, jh.g)(!1)
          }
        }
      };
    var Uh = Bh(12855);
    var Ah = Bh(13487),
      Mh = Bh(429),
      Eh = Bh(4905),
      uh = Bh(12909),
      hb = Bh(13621);
    class bb {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(hh, bh) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = bh, this.graceEndsMs = bh + 500);
        const Bh = bh < this.graceEndsMs;
        return Bh && (hh.sneakPressed || hh.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, bh + 300))), hh.sneakHeld ? Bh && hh.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: hh.sneakHeld && !this.ignoringHeld,
          sneakPressed: hh.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: hh.sneakTogglePressed && !Bh
        }
      }
    }
    var Bb = Bh(13602),
      xb = Bh(13490),
      Vb = Bh(13492),
      kb = Bh(13496);
    class Ob {
      constructor(hh) {
        this.bodies = hh, this.gesture = new eh.e, this.zoomBodies = null
      }
      update(hh, bh, Bh, xh, Vh) {
        if (!Vh) return this.release(), hh.wasPressed(bh);
        if (null !== this.zoomBodies) return hh.isHeld(bh) || this.endZoom(), !1;
        const kh = this.gesture.update(hh.wasPressed(bh), hh.isHeld(bh), Bh, xh);
        return "hold" === kh && hh.isHeld(bh) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === kh
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var hh;
        null === (hh = this.zoomBodies) || void 0 === hh || hh.zoom(!1), this.zoomBodies = null
      }
    }
    var vb = Bh(13393),
      Zb = Bh(13452);
    const Rb = () => vb.e[(0, Rh.g)().tapHoldTime].wheelMs,
      nb = () => ((0, Nh.c)(), (0, Zb.c)("controllerMenuKey")),
      ob = (hh, bh, Bh) => new yh((Bh => {
        const xh = hh.bodies();
        return {
          bodies: xh,
          press: bh(xh, Bh)
        }
      }), (hh => {
        let {
          bodies: bh,
          press: xh
        } = hh;
        Bh(bh, xh)
      })),
      Wb = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Tb = hh => {
        const bh = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Bh = Wb;
        const kh = new bb,
          Oh = Vh.i.subscribe("appManagerUpdated|activeInputDevice", (bh => {
            hh.deviceChanged(bh)
          }));
        let oh = null,
          Wh = 0;
        const Hh = () => {
          oh = null, (0, xb.c)(null)
        };
        let Lh = !1;
        const ph = new Gh,
          dh = hh.look,
          Ih = new eh.e,
          Nh = new eh.e,
          ch = rh(hh),
          Dh = Vh.i.subscribe(lh.n, (bh => {
            ch.pressPicked(hh.bodies(), bh)
          })),
          jh = ob(hh, ((hh, bh) => hh.primaryFireDown(!bh)), ((hh, bh) => {
            hh.primaryFireUp(bh)
          })),
          yh = ob(hh, (hh => hh.altFireDown()), ((hh, bh) => {
            hh.altFireUp(bh)
          }));
        let Ph = !1,
          Zb = -1 / 0,
          Tb = !1,
          Hb = !1;
        const tb = (0, qh.e)(nh.Y),
          fb = (0, qh.e)(nh.Y),
          Xb = new eh.e;
        let Kb = !1;
        const mb = new Ob((() => hh.bodies())),
          wb = () => {
            tb.reset(), fb.reset(), Xb.release(), mb.release(), (0, kb.i)(!1), dh.release(), jh.cancel(), (0, Vb.h)(!1), yh.cancel(), ch.release(), Ih.release(), Nh.release(), Hh()
          },
          lb = function() {
            let xh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            wb(), Tb = !1, xh || (Ph = !1, Bh = Wb, Object.assign(bh, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), hh.stopMoving())
          };
        let Cb = !1;
        const ib = function(xh, Oh, Zh) {
            let oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Fh.f)()) return void(Cb || (Cb = !0, Ph = !1, hh.stopMoving()));
            Cb = !1;
            const Wh = (0, Rh.g)(),
              Th = ((hh, bh) => {
                const Bh = (0, nh.h)(hh, bh),
                  xh = Math.min(1, Math.hypot(Bh.x, Bh.y));
                return {
                  magnitude: xh,
                  speed: Math.min(1, xh / .8),
                  headingOffset: 0 === xh ? 0 : Math.atan2(Bh.x, -Bh.y),
                  x: Bh.x,
                  y: Bh.y
                }
              })(Oh, Wh.moveDeadzone),
              Hh = (0, vh.j)("sprint");
            Bh = ((hh, bh) => {
              let {
                sprintPressed: Bh,
                magnitude: xh,
                autoSprint: Vh,
                nowMs: kh
              } = bh;
              const Oh = Bh ? kh : hh.latchedAtMs,
                vh = (hh => {
                  let {
                    running: bh,
                    magnitude: Bh,
                    sprintPressed: xh,
                    autoSprint: Vh
                  } = hh;
                  return !(Bh < .5) && (!!xh || !!(Vh && Bh >= .9) || bh)
                })({
                  running: hh.running,
                  magnitude: xh,
                  sprintPressed: kh - Oh <= 1e3,
                  autoSprint: Vh
                });
              return {
                running: vh,
                latchedAtMs: vh ? -1 / 0 : Oh
              }
            })(Bh, {
              sprintPressed: xh.wasPressed(Hh),
              magnitude: Th.magnitude,
              autoSprint: Wh.autoSprint,
              nowMs: Zh
            }), bh.running = Bh.running, bh.sprintHeld = xh.isHeld(Hh), bh.x = Th.x, bh.y = Th.y, bh.magnitude = Th.speed, bh.headingOffset = Th.headingOffset, Th.magnitude > 0 && (!Ph || Zh - Zb >= 1e3) && (Zb = Zh, Vh.i.OW("stickMoved")), Ph = Th.magnitude > 0;
            const th = (0, vh.j)("jump");
            if (bh.jumpHeld = xh.isHeld(th), bh.jumpPressed = xh.wasPressed(th), bh.jumpPressed && hh.bodies().jumpDown(), oh) return void hh.move(bh, null);
            const fh = (0, vh.j)("sneak"),
              Xh = kh.filter({
                sneakHeld: xh.isHeld(fh),
                sneakPressed: xh.wasPressed(fh),
                sneakTogglePressed: mb.update(xh, (0, vh.j)("sneakToggle"), Zh, Rb(), hh.zoomAllowed())
              }, Zh);
            hh.move(bh, {
              ...Xh,
              mode: Wh.sneakMode
            })
          },
          Yb = (hh, bh) => {
            const Bh = (0, vh.j)("chat");
            if ("off" === (0, Rh.g)().quickChat) return void(hh.wasPressed(Bh) && (Zh.b.consumeButton(Bh), Vh.i.OW(Ah.e)));
            const xh = Ih.update(hh.wasPressed(Bh), hh.isHeld(Bh), bh, Rb());
            "tap" === xh || "hold" === xh && null === (0, sh.e)() ? Vh.i.OW(Ah.e) : "hold" === xh && (Zh.b.consumeButton(Bh), Vh.i.OW(wh.g))
          },
          Qb = (bh, Bh) => {
            ((hh, bh) => {
              const Bh = (0, zh.d)(),
                xh = (0, vh.j)("emoteWheel");
              if ("wheel" === (0, Rh.g)().emoteButton) return hh.wasPressed(xh) && (Zh.b.consumeButton(xh), Vh.i.OW("requestEmoteWheelPadOpen", !0)), (0, zh.d)() !== Bh;
              const kh = Nh.update(hh.wasPressed(xh), hh.isHeld(xh), bh, Rb());
              return "tap" === kh ? Vh.i.OW("requestEmoteRepeatLast") : "hold" === kh && (Zh.b.consumeButton(xh), Vh.i.OW("requestEmoteWheelPadOpen", !1)), (0, zh.d)() !== Bh
            })(bh, Bh) || Yb(bh, Bh), bh.wasPressed((0, vh.j)("inventory")) && (Zh.b.consumeButton((0, vh.j)("inventory")), (0, Sh.M)(nb(), "inventory", hh.hasFullInventory())), bh.wasPressed((0, vh.j)("pause")) && (Zh.b.consumeButton((0, vh.j)("pause")), (0, ah.c)(nb())), bh.wasPressed((0, vh.j)("leaderboard")) && !(0, th.d)() && (Zh.b.consumeButton((0, vh.j)("leaderboard")), ((hh, bh) => {
              if ("shop" === (0, uh.b)()) return Vh.i.OW(hb.l), void(0, Sh.R)(hh, Mh.o.SHOP, !0);
              (0, Sh.S)(hh, bh, (0, Eh.x)())
            })(nb(), hh.hasLobbyTab()))
          },
          Lb = (bh, Bh) => {
            const xh = hh.bodies();
            ((bh, Bh) => {
              const xh = (0, vh.j)("attack"),
                Vh = bh.wasPressed(xh);
              Vh && !jh.isLatched() && (Lh = hh.targetsBlock()), jh.update(Vh, bh.isHeld(xh), Bh, "toggle" === (0, Rh.g)().attackMode), jh.isLatched() && Lh ? ph.update(hh.targetsBlock(), Bh) && jh.unlatch() : ph.reset(), (0, Vb.h)(jh.isLatched())
            })(bh, Bh), yh.update(bh.wasPressed((0, vh.j)("use")), bh.isHeld((0, vh.j)("use")), Bh, !1), tb.update(bh.isHeld((0, vh.j)("hotbarPrevious")), Bh) && hh.scrollHotbar(-1), fb.update(bh.isHeld((0, vh.j)("hotbarNext")), Bh) && hh.scrollHotbar(1), ((bh, Bh, xh) => {
              const Vh = (0, vh.j)("perspective"),
                kh = (0, vh.j)("pickBlock"),
                Oh = hh.pickBlockAllowed();
              (0, kb.i)(Oh && !Kb && hh.targetsBlock());
              const Zh = () => {
                Bh.pickBlock() && (Kb = !0, (0, kb.i)(!1))
              };
              if (!Oh || kh !== Vh) return Xb.release(), bh.wasPressed(Vh) && Bh.swapCameraZoom(), void(Oh && bh.wasPressed(kh) && Zh());
              const Rh = Xb.update(bh.wasPressed(kh), bh.isHeld(kh), xh, Rb());
              "tap" === Rh ? Zh() : "hold" === Rh && Bh.swapCameraZoom()
            })(bh, xh, Bh), ((bh, Bh, xh) => {
              const Vh = (0, vh.j)("drop");
              if (bh.wasPressed(Vh)) {
                Bh.dropItem(!1);
                const hh = (0, Rh.g)();
                "off" !== hh.buttonRepeat && (oh = xh, Wh = vb.e[hh.tapHoldTime].dropStackMs, (0, xb.c)(Wh))
              }
              null !== oh && (!bh.isHeld(Vh) || hh.selectedSlotEmpty() ? Hh() : xh - oh >= Wh && (Hh(), Bh.dropItem(!0)))
            })(bh, xh, Bh), ch.update(xh, bh, Bh, Rb()), Qb(bh, Bh)
          },
          pb = Zh.b.register({
            name: "gameplay",
            isActive: () => {
              const bh = Ph && "keyboardMouse" === Jh.d.get("activeInputDevice") && !(0, gh.D)(),
                Bh = (0, gh.h)() ? [Yh] : [];
              return ((0, gh.h)() || bh) && (0, mh.d)(Bh) && hh.hasPlayer()
            },
            onFrame: hh => {
              const bh = performance.now(),
                Bh = (0, Rh.g)(),
                Vh = ((hh, bh) => bh ? {
                  ...hh,
                  isHeld: Bh => Bh !== bh && hh.isHeld(Bh),
                  wasPressed: Bh => Bh !== bh && hh.wasPressed(Bh),
                  wasReleased: Bh => Bh !== bh && hh.wasReleased(Bh),
                  value: Bh => Bh === bh ? 0 : hh.value(Bh)
                } : hh)(hh, ((hh, bh, Bh) => Bh && hh.gyroAiming && "button" === hh.gyroActivation && hh.gyroButton !== bh ? hh.gyroButton : null)(Bh, (0, vh.j)("pause"), (0, xh.c)().isSupported())),
                Oh = Th(Vh, Bh.swapSticks);
              return (0, gh.h)() ? (Tb = !1, (0, mh.d)() ? (Hb = !1, dh.update(Oh.look, Bh, Vh.isHeld((0, vh.j)("use"))), ib(Vh, Oh.move, bh), void Lb(Vh, bh)) : (Hb || (Hb = !0, kh.lostToPadScreen(), lb()), void Yb(Vh, bh))) : (Tb || (wb(), Tb = !0), void ib(Vh, Oh.move, bh))
            },
            onDeactivate: hh => {
              (0, gh.h)() && kh.lostToPadScreen(), lb(hh)
            },
            onPeekFrame: bh => {
              (0, gh.h)() && (0, mh.d)(ih) && hh.hasPlayer() ? ib(bh, Th(bh, (0, Rh.g)().swapSticks).move, performance.now(), !0) : lb()
            }
          }),
          db = (hh => {
            const bh = [(0, mh.i)(Yh, (() => hh.hasPlayer() && hh.isPlayerDead())), (0, mh.i)("sleeping", (() => Qh(fh.h))), (0, mh.i)("turnstile", (() => Qh(Kh.k))), (0, mh.i)("videoAd", Xh.f), (0, mh.i)("replay", (() => (0, th.d)() || hh.isReplayMode())), (0, mh.i)("freeCamera", (() => hh.isFreeCameraOn())), ...Object.entries(Ch).map((hh => {
              let [bh, Bh] = hh;
              return (0, mh.i)(bh, Bh)
            }))];
            return () => {
              for (const hh of bh) hh()
            }
          })(hh),
          Ib = (() => {
            const hh = Vh.i.subscribe(Uh.c, (hh => {
              !hh && (0, gh.h)() && "inGame" === Jh.d.get("gameState") && Vh.i.OW("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Vh.i.unsubscribe(hh)
            }
          })();
        return () => {
          lb(), hh.uninstall(), (0, Bb.f)(!1), (0, kb.i)(!1), Vh.i.unsubscribe(Oh), Vh.i.unsubscribe(Dh), pb(), db(), Ib(), dh.uninstall()
        }
      };
    var Hb = Bh(44466),
      tb = Bh(2678),
      fb = Bh(44382),
      Xb = Bh(8393),
      Kb = Bh(8378),
      mb = Bh(44385),
      wb = Bh(42390),
      lb = Bh(8408),
      Cb = Bh(44458),
      ib = Bh(4843),
      Yb = Bh(4922);
    const Qb = hh => {
        const bh = lb.b.indexOf(hh);
        if (bh < 0) throw new Error(`No core action "${hh}"`);
        return bh
      },
      Lb = Qb("primary-fire"),
      pb = Qb("alt-fire"),
      db = Qb("mid-fire"),
      Ib = Qb("jump"),
      Jb = Qb("ReloadGun"),
      Sb = Qb("SwapCameraZoom"),
      ab = Qb("Zoom"),
      Nb = Qb("TouchAction1"),
      gb = {
        SpecialAction1: Qb("SpecialAction1"),
        SpecialAction2: Qb("SpecialAction2")
      },
      Fb = (hh, bh) => {
        (0, ib.s)(Xb._.PadAction, hh, 0, 0, (0, ib.o)(bh, performance.now()))
      },
      sb = hh => {
        Fb(hh, fb.ud.Down)
      },
      qb = hh => {
        Fb(hh, 0)
      },
      zb = hh => {
        sb(hh), qb(hh)
      },
      cb = () => {
        const hh = (0, wb.h)();
        return null !== hh && void 0 !== hh && hh.isCoreRunning ? hh : null
      },
      Db = hh => fb.r.playerFlags(hh.api.apiView, 0),
      jb = hh => null !== hh && fb.r.targetBlockId(hh.api.apiView, 0) !== fb.ed,
      eb = () => {
        const hh = (0, xh.c)(),
          bh = new oh;
        let Bh = !1;
        const Vh = (hh, bh) => {
            (0, ib.s)(Xb._.PadLook, fb.Ed.Rate, hh, bh, 0)
          },
          kh = () => {
            Bh = !1, bh.reset(), Vh(0, 0)
          };
        return {
          update: (xh, kh, Oh) => {
            Bh || (hh.discardPending(), Bh = !0);
            const vh = Wh(bh, xh, kh, Oh, performance.now());
            Vh(vh.yawRadPerSec, vh.pitchRadPerSec);
            const Zh = hh.drainLookDelta();
            0 === Zh.YF && 0 === Zh.SF || (0, ib.s)(Xb._.PadLook, fb.Ed.Gyro, Zh.YF, Zh.SF, 0)
          },
          release: kh,
          uninstall: kh
        }
      },
      Gb = () => {
        const hh = cb();
        return null !== hh && 0 !== (Db(hh) & fb.Ld.PadSneakToggled)
      },
      yb = () => {
        const hh = (hh => {
          const bh = hh => function() {
            return (0, Cb.c)(), hh(...arguments)
          };
          return {
            primaryFireDown: bh((hh => (Fb(Lb, fb.ud.Down | (hh ? fb.ud.Repeat : 0)), 0))),
            primaryFireUp: bh((() => {
              qb(Lb)
            })),
            altFireDown: bh((() => (sb(pb), 0))),
            altFireUp: bh((() => {
              qb(pb)
            })),
            jumpDown: bh((() => {
              zb(Ib)
            })),
            specialActionDown: bh((hh => {
              sb(gb[hh])
            })),
            specialActionUp: bh((hh => {
              qb(gb[hh])
            })),
            reloadGun: bh((() => {
              zb(Jb)
            })),
            dropItem: bh((hh => {
              Fb(fb.yd.Drop, fb.ud.Down | (hh ? fb.ud.Stack : 0))
            })),
            swapCameraZoom: bh((() => {
              zb(Sb)
            })),
            zoom: bh((hh => {
              hh ? sb(ab) : qb(ab)
            })),
            pickBlock: bh((() => (zb(db), jb(hh()))))
          }
        })(cb);
        let bh = !1,
          Bh = null;
        const xh = () => {
          var hh;
          null === (hh = Bh) || void 0 === hh || hh(), Bh = null
        };
        return {
          bodies: () => hh,
          look: eb(),
          move: (hh, Bh) => {
            var Vh;
            xh();
            const {
              bits: kh,
              flips: Oh
            } = (hh => {
              if (null === hh) return {
                bits: fb.Ad.Peek,
                flips: 0
              };
              const bh = hh.sneakHeld ? fb.Ad.SneakHeld : 0;
              return "hold" === hh.mode ? {
                bits: bh | fb.Ad.SneakHoldMode,
                flips: hh.sneakTogglePressed ? 1 : 0
              } : {
                bits: bh,
                flips: hh.sneakPressed || hh.sneakTogglePressed ? 1 : 0
              }
            })(Bh);
            null !== (Vh = cb()) && void 0 !== Vh && Vh.padMove(hh.x, hh.y, hh.magnitude, hh.headingOffset, (hh => fb.Ad.Active | (hh.jumpHeld ? fb.Ad.JumpHeld : 0) | (hh.jumpPressed ? fb.Ad.JumpPressed : 0) | (hh.running ? fb.Ad.Running : 0) | (hh.sprintHeld ? fb.Ad.SprintHeld : 0))(hh) | kh, Oh) && (bh = !0), (0, Bb.f)(Gb())
          },
          stopMoving: () => {
            var hh;
            bh && (bh = !(null !== (hh = cb()) && void 0 !== hh && hh.padMove(0, 0, 0, 0, 0, 0)), xh(), Bh = (0, Kb.r)((() => {
              xh(), (0, Bb.f)(Gb())
            })))
          },
          uninstall: xh,
          deviceChanged: hh => {
            var Bh;
            "touch" === hh ? ((0, Bb.f)(!1), null !== (Bh = cb()) && void 0 !== Bh && Bh.padMove(0, 0, 0, 0, fb.Ad.EndToggle, 0) && (bh = !1)) : "gamepad" === hh && (0, Bb.f)(Gb())
          },
          hasPlayer: () => null !== cb(),
          isPlayerDead: () => {
            var hh;
            return !1 === (null === (hh = cb()) || void 0 === hh ? void 0 : hh.localPlayerAlive())
          },
          isReplayMode: () => {
            const hh = cb();
            return null !== hh && 0 !== (Db(hh) & fb.Ld.Replay)
          },
          isFreeCameraOn: () => {
            const hh = cb();
            return null !== hh && 0 !== (Db(hh) & fb.Ld.FreeCam)
          },
          targetsBlock: () => jb(cb()),
          selectedSlotEmpty: () => {
            var hh;
            return !(null !== (hh = cb()) && void 0 !== hh && hh.items.held())
          },
          pickBlockAllowed: () => (0, Hb.d)((hh => tb.c.get(hh))) && !!tb.c.get("canPickBlocks"),
          zoomAllowed: () => !!tb.c.get("canUseZoomKey"),
          scrollHotbar: hh => {
            Fb(fb.yd.Hotbar, fb.ud.Down | (hh > 0 ? fb.ud.Next : 0))
          },
          hasFullInventory: mb.l,
          hasLobbyTab: () => (0, Yb.c)({
            lobbyLeaderboardInfo: tb.c.get("lobbyLeaderboardInfo"),
            lobbyManage: tb.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var hh, bh, Bh, xh;
            const Vh = cb();
            return {
              holdingGun: !1 !== (null === Vh || void 0 === Vh ? void 0 : Vh.localPlayerAlive()) && "Gun" === (null === Vh || void 0 === Vh || null === (hh = Vh.items.held()) || void 0 === hh || null === (bh = hh.typeObj) || void 0 === bh ? void 0 : bh.type),
              customButtons: null !== (Bh = tb.c.get("customButtons")) && void 0 !== Bh ? Bh : null,
              touchscreenActionButton: null !== (xh = tb.c.get("touchscreenActionButton")) && void 0 !== xh ? xh : null
            }
          },
          pressTouchButton: hh => {
            hh ? sb(Nb) : qb(Nb)
          }
        }
      },
      Pb = () => {
        const hh = Tb(yb()),
          bh = (() => {
            let hh = null,
              bh = !1,
              Bh = !1;
            return Zh.b.register({
              name: "wheel",
              isActive: () => null !== ph(),
              peek: () => {
                const hh = ph();
                return hh && dh(hh) ? null : {
                  over: "gameplay",
                  stick: (0, Rh.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: xh => {
                var Vh;
                const kh = ph();
                if (!kh) return;
                if (null !== (0, mh.b)([...ih, ...null !== (Vh = kh.keptOpenBy) && void 0 !== Vh ? Vh : []])) return void kh.close();
                const nh = kh.openButton(),
                  oh = Th(xh.frame, (0, Rh.g)().swapSticks),
                  Wh = dh(kh) ? oh.move : oh.look;
                hh !== kh ? (hh = kh, bh = !Ih(xh, nh) || Math.hypot(Wh.x, Wh.y) >= Oh.J, Bh = !1) : Bh && (Bh = !1, Ih(xh, nh) && (bh = !1)), kh.aim(Wh);
                const Hh = (0, vh.j)("menuConfirm"),
                  th = (0, vh.j)("menuBack");
                return xh.wasPressed(th) ? (Zh.b.consumeButton(th), void kh.close()) : xh.wasPressed(Hh) || xh.wasPressed(nh) ? (Zh.b.consumeButton(Hh), Zh.b.consumeButton(nh), void kh.commit(!1)) : void(bh && Ih(xh, nh) && (bh = !1, kh.commit(!0)))
              },
              onDeactivate: () => {
                Bh = null !== hh && ph() === hh, Bh || (hh = null, bh = !1)
              }
            })
          })(),
          Bh = null;
        return () => {
          hh(), bh(), null === Bh || void 0 === Bh || Bh()
        }
      }
  },
  44440: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(44446),
      Vh = Bh(42923);

    function kh(hh) {
      return {
        current: () => hh,
        watch: () => () => {}
      }
    }

    function Oh() {}
    const vh = Object.freeze([0, 0, 0]),
      Zh = {
        states: {
          health: kh({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: kh({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: kh({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: kh({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: kh({}),
          creativeVisibility: kh({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: kh(null),
          heldItemAim: kh({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: kh(!1),
          gliderBoostFuel: kh(0),
          flight: kh({
            canFly: !1,
            flying: !1
          }),
          crafting: kh({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: kh({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: kh({}),
          fullInventory: kh(!1),
          crosshairTarget: kh({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: kh(!0),
          freeCamera: kh({
            allowed: !1,
            movesFly: !1
          }),
          replay: kh(null),
          replayEdits: kh(null),
          replayRecorder: kh(Vh.e),
          replayVideoExporting: kh(!1)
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
          selectHotbarSlot: Oh,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Oh,
          setInventoryOpen: Oh,
          changeIronChestPasskey: Oh,
          dragReplayCamera: Oh,
          applyTemporaryThirdPerson: Oh,
          holdEmoteWheel: Oh,
          recordFlyingMiddleText: Oh,
          focusCrafting: Oh,
          craftRecipe: () => ({
            qZ: 0,
            LZ: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Oh,
          setShopOpen: Oh,
          buyShopItem: Oh,
          saveBedwarsQuickBuy: Oh,
          setLobbyPromoShown: Oh,
          lobbyManage: Oh,
          sendChatMessage: () => !1,
          ignorePlayer: Oh,
          reportPlayer: Oh,
          reportWorldCodeChat: Oh,
          requestDiscordReportKey: Oh,
          reportLobbyOrGame: Oh,
          playEmote: Oh,
          updateMyCosmetic: Oh,
          writeOnBoard: Oh,
          writeBook: Oh,
          writeNameTag: Oh,
          setCustomLobbyBlock: Oh,
          openIronChest: Oh,
          sendCodeCollab: Oh,
          clickCodeBlock: Oh,
          bindCustomButtonKeys: Oh,
          pressCustomButton: Oh,
          moveReplayFreecam: Oh,
          holdReplayFreecamVertical: Oh,
          respawn: Oh,
          wakeUp: Oh,
          requestLeaderboard: Oh,
          completeTask: Oh,
          setServerCookie: Oh,
          achievementRequest: Oh,
          answerUiRequest: Oh,
          chooseRewardedAd: Oh,
          answerCreatorPurchase: Oh,
          setCameraZoom: Oh,
          setFreeCameraMovesFly: Oh,
          setBlockHighlight: Oh,
          setCrosshairInteractPrompt: Oh,
          setLookSensitivity: Oh,
          replayAction: Oh,
          setReplayPlaying: Oh,
          seekReplay: Oh,
          setReplayCameraMode: Oh,
          syncReplayCameraMode: Oh,
          setReplayCameraKeyframe: Oh,
          moveReplayCameraKeyframe: Oh,
          deleteReplayCameraKeyframes: Oh,
          setReplayPlaybackMark: Oh,
          playReplayFromStart: Oh,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Oh,
          exportReplayVideo: Oh,
          toggleRecording: Oh,
          saveClip: Oh,
          setRecorderPrefs: Oh,
          setReplayViewerOpen: Oh
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => xh.e,
          worldCodeAiGameState: () => xh.i
        },
        lookups: {
          localPos: () => vh,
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
  44458: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      d: () => kh,
      f: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh) {
      xh === hh && (xh = null)
    }

    function Oh() {
      var hh;
      null === (hh = xh) || void 0 === hh || hh()
    }
  },
  44393: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Qh,
      E: () => ih,
      I: () => Ih,
      J: () => wh,
      N: () => lh,
      Q: () => fh,
      R: () => Lh,
      T: () => Sh,
      W: () => Hh,
      _: () => sh,
      c: () => Vh,
      cb: () => Kh,
      d: () => Nh,
      g: () => ah,
      gb: () => Xh,
      j: () => Jh,
      jb: () => mh,
      k: () => Th,
      nb: () => Ch,
      o: () => th,
      q: () => dh,
      s: () => Fh,
      v: () => Yh,
      x: () => gh,
      z: () => ph
    });
    var xh = Bh(4579);
    const Vh = {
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

    function kh(hh, bh) {
      return !ArrayBuffer.isView(hh) || hh instanceof DataView ? Array.isArray(hh) ? hh.map((hh => bh(hh))) : hh : Array.from(hh, (hh => bh(hh)))
    }

    function Oh(hh) {
      if ("string" !== typeof hh) return hh;
      for (let bh = 0; bh < hh.length; bh++) {
        const Bh = hh.charCodeAt(bh);
        if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
      }
      return hh
    }
    const vh = new TextEncoder,
      Zh = new TextDecoder;

    function Rh(hh) {
      return hh
    }
    let nh;

    function oh(hh) {
      return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
    }

    function Wh(hh) {
      return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
    }

    function Th(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
      var bh
    }

    function Hh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
      var bh
    }

    function th(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
      var bh
    }

    function fh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
      var bh
    }

    function Xh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
      var bh
    }

    function Kh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.jZ, Rh), Oh(bh.eZ), Oh(bh.GZ), bh.yZ];
      var bh
    }

    function mh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.RV), Oh(bh.nV)];
      var bh
    }

    function wh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.EZ)];
      var bh
    }

    function lh(hh) {
      return Oh(hh)
    }

    function Ch(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.pZ), Oh(bh.dZ), Oh(bh.policy), Oh(bh.lZ), kh(bh.IZ, (hh => Oh(hh)))];
      var bh
    }

    function ih(hh) {
      return oh(hh)
    }

    function Yh(hh) {
      return oh(hh)
    }

    function Qh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.vv)];
      var bh
    }

    function Lh(hh) {
      return hh
    }

    function ph(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.JZ), Oh(bh.SZ)];
      var bh
    }

    function dh(hh) {
      return Oh(hh)
    }

    function Ih(hh) {
      return Wh(hh)
    }

    function Jh(hh) {
      return Wh(hh)
    }

    function Sh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.bW)];
      var bh
    }

    function ah(hh) {
      return (nh ??= (0, xh.e)().map((hh => hh.name)), nh).map((bh => {
        return "string" === typeof(Bh = hh[bh]) ? Oh(Bh) : kh(Bh, Rh);
        var Bh
      }))
    }

    function Nh(hh) {
      return Oh(hh)
    }

    function gh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.ov), Oh(bh.Wv)];
      var bh
    }

    function Fh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.Sv), bh.accepted, bh.av];
      var bh
    }

    function sh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Tv, bh.Hv, bh.tv];
      var bh
    }
  },
  44466: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      d: () => Vh
    });
    const xh = ["creative", "useCreativeInventory"];

    function Vh(hh) {
      return Boolean(hh("creative")) || Boolean(hh("useCreativeInventory"))
    }
  },
  43093: (hh, bh, Bh) => {
    function xh(hh) {
      return hh.includes("Leaf Bed")
    }

    function Vh(hh) {
      return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
    }

    function kh(hh) {
      return hh.includes(" Strongbed")
    }

    function Oh(hh) {
      return xh(hh) || Vh(hh) || kh(hh)
    }
    Bh.d(bh, {
      c: () => Oh,
      g: () => xh,
      k: () => kh,
      n: () => Vh
    })
  },
  43091: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(43093),
      Vh = Bh(10287);
    let kh = null;

    function Oh() {
      if (null !== kh) return kh;
      const hh = [],
        bh = [],
        Bh = [],
        Oh = [];
      for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
      return kh = {
        leafBeds: hh,
        woolBeds: bh,
        strongBeds: Bh,
        beds: [...hh, ...bh, ...Bh],
        bedHeads: Oh
      }, kh
    }
    const vh = {
      get leafBeds() {
        return Oh().leafBeds
      },
      get woolBeds() {
        return Oh().woolBeds
      },
      get strongBeds() {
        return Oh().strongBeds
      },
      get beds() {
        return Oh().beds
      },
      get bedHeads() {
        return Oh().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43086: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => Vh,
      g: () => Zh,
      k: () => kh,
      o: () => Rh,
      r: () => xh,
      t: () => vh
    });
    let xh = function(hh) {
        return hh[hh.DEFAULT = 0] = "DEFAULT", hh[hh.BOAT = 1] = "BOAT", hh[hh.GLIDER = 2] = "GLIDER", hh[hh.BALLOON = 3] = "BALLOON", hh[hh.SLEEPING = 4] = "SLEEPING", hh[hh.RIDING_MOB = 5] = "RIDING_MOB", hh[hh.CAR = 6] = "CAR", hh[hh.HOVERCRAFT = 7] = "HOVERCRAFT", hh
      }({}),
      Vh = function(hh) {
        return hh[hh.WOOD = 0] = "WOOD", hh[hh.OBSIDIAN = 1] = "OBSIDIAN", hh[hh.SPEED = 2] = "SPEED", hh
      }({}),
      kh = function(hh) {
        return hh[hh.WOOD = 0] = "WOOD", hh[hh.IRON = 1] = "IRON", hh[hh.GOLD = 2] = "GOLD", hh[hh.DIAMOND = 3] = "DIAMOND", hh
      }({}),
      Oh = function(hh) {
        return hh[hh.YELLOW = 0] = "YELLOW", hh[hh.WHITE = 1] = "WHITE", hh[hh.RED = 2] = "RED", hh[hh.PURPLE = 3] = "PURPLE", hh[hh.PINK = 4] = "PINK", hh[hh.ORANGE = 5] = "ORANGE", hh[hh.MAGENTA = 6] = "MAGENTA", hh[hh.LIME = 7] = "LIME", hh[hh.LIGHT_GRAY = 8] = "LIGHT_GRAY", hh[hh.LIGHT_BLUE = 9] = "LIGHT_BLUE", hh[hh.GREEN = 10] = "GREEN", hh[hh.GRAY = 11] = "GRAY", hh[hh.CYAN = 12] = "CYAN", hh[hh.BROWN = 13] = "BROWN", hh[hh.BLUE = 14] = "BLUE", hh[hh.BLACK = 15] = "BLACK", hh
      }({}),
      vh = function(hh) {
        return hh[hh.ROTATION_1 = 0] = "ROTATION_1", hh[hh.ROTATION_2 = 1] = "ROTATION_2", hh[hh.ROTATION_3 = 2] = "ROTATION_3", hh[hh.ROTATION_4 = 3] = "ROTATION_4", hh
      }({}),
      Zh = function(hh) {
        return hh[hh.KART = 0] = "KART", hh[hh.OFF_ROADER = 1] = "OFF_ROADER", hh[hh.CAR = 2] = "CAR", hh[hh.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", hh[hh.ARMORED_CAR = 4] = "ARMORED_CAR", hh[hh.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", hh[hh.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", hh[hh.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", hh
      }({});
    xh.DEFAULT, xh.BOAT, Vh.SPEED, xh.GLIDER, kh.DIAMOND, xh.BALLOON, Oh.BLACK, xh.SLEEPING, vh.ROTATION_4, xh.RIDING_MOB, xh.CAR, Zh.MOONSTONE_MINING_DRILL, xh.HOVERCRAFT;
    let Rh = function(hh) {
      return hh[hh.NORMAL = 0] = "NORMAL", hh[hh.GLIDING = 1] = "GLIDING", hh[hh.FLOATING = 2] = "FLOATING", hh
    }({})
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
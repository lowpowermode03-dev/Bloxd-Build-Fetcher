export const id = 333;
export const ids = [333];
export const modules = {
  44448: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      f: () => Xm
    });
    const am = "The world isn't loaded, so no blocks can be seen.",
      Xm = "The world isn't loaded, so nothing in it can be seen."
  },
  43033: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Zm,
      e: () => Am
    });
    var am = Qm(4856),
      Xm = Qm(1920),
      Om = Qm(54),
      nm = Qm(43041),
      gm = Qm(4804),
      Ym = Qm(1582),
      cm = Qm(2695),
      Km = Qm(2653),
      ym = Qm(1934),
      em = Qm(1469),
      Fm = Qm(43046),
      bm = Qm(1349),
      Vm = Qm.n(bm),
      Dm = Qm(1733),
      um = Qm(16),
      Pm = Qm(1835),
      tm = Qm(1541),
      Jm = Qm(1375);
    const Am = "SleepingOverlay";

    function Zm() {
      const {
        t: mm
      } = (0, em.A)(), {
        hideAds: xm
      } = (0, um.s)(["hideAds"]), [Qm, bm] = (0, Om.useState)(!1), [Zm, om] = (0, Om.useState)(null), [Sm, Tm] = (0, Om.useState)(1), [rm, dm] = (0, Om.useState)(!1), [sm, Gm] = (0, Om.useState)(!1), fm = sm || xm, hm = (0, Om.useRef)(0), Um = (0, Om.useRef)(!1), Nm = (0, Om.useRef)(!1), wm = (0, Om.useRef)(), Im = (0, Om.useRef)(null);

      function Em() {
        const mm = sm ? "Rested Speed" : null;
        cm.gameBridge.send("wakeUp", fm ? null !== Zm && void 0 !== Zm ? Zm : mm : null), Im.current = null, bm(!1), om(null), Tm(1), dm(!1), Gm(!1)
      }

      function Bm() {
        return !rm && (Em(), !0)
      }
      return (0, Xm.d)("PlayerPhysicsTypeUpdate", (mm => {
        mm !== Im.current && (Im.current = mm, mm === nm.p.SLEEPING ? (Nm.current || (hm.current = cm.gameBridge.lookup("cameraZoom", null), Nm.current = !0), Um.current = !0, cm.gameBridge.send("setCameraZoom", 3), bm(!0), Tm(function() {
          for (const mm of cm.gameBridge.lookup("blocksStandingOn", null)) {
            if (Fm.b.leafBeds.includes(mm)) return console.log(`Found leaf bed: ${mm}`), 1;
            if (Fm.b.woolBeds.includes(mm)) return console.log(`Found woold bed: ${mm}`), 2;
            if (Fm.b.strongBeds.includes(mm)) return console.log(`Found strong bed ${mm}`), 3
          }
          return 1
        }())) : (Nm.current = !1, bm(!1), om(null), Tm(1)))
      })), (0, Om.useEffect)((() => () => {
        (0, Ym.B)(Am)
      }), []), (0, Om.useEffect)((() => {
        Qm ? (0, Ym.D)(Am) : ((0, Ym.B)(Am), Um.current && (cm.gameBridge.send("setCameraZoom", hm.current), Um.current = !1))
      }), [Qm]), (0, tm.w)("overlay", wm, Bm, Qm), (0, Jm.jsx)(am.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Qm,
        timeout: 300,
        nodeRef: wm,
        unmountOnExit: !0,
        children: (0, Jm.jsx)("div", {
          ref: wm,
          "data-click-sound": "off",
          onClick: mm => {
            Bm() && mm.stopPropagation()
          },
          children: (0, Jm.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [xm && (0, Jm.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: mm("classicGame:chooseARestedPerk")
            }), (0, Jm.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gm.h.map((Qm => (0, Jm.jsxs)(km, {
                restedEffect: Qm,
                og: Zm,
                setChosenRestedEffect: om,
                canClear: xm,
                children: [(0, Jm.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: Qm
                    }]
                  }), gm.f[Qm].shortName]
                }), (0, Jm.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: mm(gm.f[Qm].description, {
                    time: gm.f[Qm].effectLevelDurations[Sm] / 6e4
                  })
                })]
              }, Qm)))
            }), (0, Jm.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Jm.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Jm.jsxs)(ym.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: mm => {
                  fm ? Em() : (dm(!0), (0, Dm.ib)((() => {
                    dm(!1), Gm(!0)
                  }), !0)), mm.stopPropagation()
                },
                loading: rm,
                children: [!fm && (0, Jm.jsxs)(Jm.Fragment, {
                  children: [(0, Jm.jsx)(Pm.d, {
                    name: "film"
                  }), " ", mm("classicGame:watchAdToGetRestedPerk")]
                }), fm && mm("classicGame:wakeUp")]
              }), (0, Jm.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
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
    const km = (0, Om.memo)((function(mm) {
      let {
        children: xm,
        restedEffect: Qm,
        og: am,
        setChosenRestedEffect: Xm,
        canClear: Om
      } = mm;
      return Qm === am ? (0, Jm.jsx)(ym.l, {
        onClick: mm => {
          Om && Xm(null), mm.stopPropagation()
        },
        children: xm
      }) : (0, Jm.jsx)(ym.g, {
        onClick: mm => {
          Xm(Qm), mm.stopPropagation()
        },
        children: xm
      })
    }))
  },
  44373: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startWasmPadGameplay: () => qx
    });
    var am = Qm(13665);
    var Xm = Qm(23),
      Om = Qm(13570),
      nm = Qm(13581),
      gm = Qm(12932),
      Ym = Qm(12960),
      cm = Qm(12940),
      Km = Qm(12912);
    class ym {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(mm, xm, Qm) {
        const am = (0, Km.l)(mm, xm.lookDeadzone);
        if (Math.hypot(am.x, am.y) < .9 || Math.abs(am.x) < Math.abs(am.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Qm);
        const Xm = (Om = xm.lookSensitivityX, Math.min(1, 100 / Om));
        var Om;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Qm - this.fullTiltSinceMs - 250 * Xm) / (200 * Xm)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const em = (mm, xm, Qm, am, Xm) => {
        let Om = 1;
        return "boost" === Qm.lookCurve ? Om = mm.update(xm, Qm, Xm) : mm.reset(),
          function(mm, xm) {
            let {
              yawBoost: Qm = 1,
              aiming: am = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Xm = (0, Km.h)((0, Km.l)(mm, xm.lookDeadzone), xm.lookCurve),
              Om = 220 * Math.PI / 180,
              nm = am ? xm.aimLookSensitivity / 100 : 1,
              gm = xm.lookSensitivityX / 100 * nm,
              Ym = xm.lookSensitivityY / 100 * nm;
            return {
              yawRadPerSec: Xm.x * Om * gm * Qm * (xm.invertLookX ? -1 : 1),
              pitchRadPerSec: Xm.y * Om * .7 * Ym * (xm.invertLookY ? -1 : 1)
            }
          }(xm, Qm, {
            yawBoost: Om,
            aiming: am
          })
      },
      Fm = (mm, xm) => xm ? {
        move: mm.rightStick,
        look: mm.leftStick
      } : {
        move: mm.leftStick,
        look: mm.rightStick
      };
    var bm = Qm(1582),
      Vm = Qm(7234),
      Dm = Qm(43033),
      um = Qm(2369),
      Pm = Qm(1460),
      tm = Qm(12964),
      Jm = Qm(13477),
      Am = Qm(13593);
    const Zm = {
        emoteWheel: Om.d,
        quickChatWheel: Jm.c,
        actionWheel: Am.t
      },
      km = Object.keys(Zm),
      om = "dead",
      Sm = mm => (0, bm.x)().includes(mm),
      Tm = [{
        isOpen: Om.f,
        openButton: () => (0, gm.k)("emoteWheel"),
        aim: mm => {
          Xm.k.LK("emoteWheelPadAim", mm)
        },
        commit: mm => {
          Xm.k.LK("requestEmoteWheelPadCommit", mm)
        },
        close: () => {
          Xm.k.LK("requestEmoteWheelClose")
        }
      }, {
        isOpen: Jm.c,
        openButton: () => (0, gm.k)("chat"),
        aim: mm => {
          Xm.k.LK(Jm.f, mm)
        },
        commit: mm => {
          Xm.k.LK(Jm.h, mm)
        },
        close: () => {
          Xm.k.LK(Jm.g)
        },
        keptOpenBy: [om]
      }, {
        isOpen: Am.t,
        openButton: () => (0, gm.k)("actionButton"),
        aim: mm => {
          Xm.k.LK(Am.d, mm)
        },
        commit: mm => {
          Xm.k.LK(Am.k, mm)
        },
        close: () => {
          Xm.k.LK(Am.h)
        }
      }],
      rm = () => {
        var mm;
        return null !== (mm = Tm.find((mm => mm.isOpen()))) && void 0 !== mm ? mm : null
      },
      dm = mm => (0, gm.O)(mm.openButton()),
      sm = (mm, xm) => !(0, Km.N)(mm.frame.values, xm);
    var Gm = Qm(16),
      fm = Qm(2162),
      hm = Qm(7305),
      Um = Qm(13460),
      Nm = Qm(12962),
      wm = Qm(1851),
      Im = Qm(2314),
      Em = Qm(13409),
      Bm = Qm(13587),
      pm = Qm(2695),
      lm = Qm(13514),
      Mm = Qm(13507),
      im = Qm(13469);
    class Wm {
      constructor() {
        this.lostAtMs = null
      }
      update(mm, xm) {
        return mm ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= xm, xm - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class jm {
      constructor(mm, xm) {
        this.press = mm, this.release = xm, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(mm, xm, Qm, am) {
        if (mm && null === this.downAtMs) return this.downAtMs = Qm, this.latched = am, void(this.token = this.press(am));
        null !== this.downAtMs && (this.latched ? mm && this.end() : !xm && Qm - this.downAtMs >= 40 && this.end())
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
        const mm = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(mm)
      }
    }
    const qm = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      zm = mm => {
        let xm = null;
        const Qm = new im.d,
          am = () => {
            xm && (((mm, xm, Qm) => {
              switch (Qm.kind) {
                case "reload":
                  return void xm.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void xm.specialActionUp(Qm.action);
                case "customButton":
                  return void pm.gameBridge.send("pressCustomButton", {
                    id: Qm.id,
                    down: !1
                  });
                case "touchButton":
                  mm.pressTouchButton(!1)
              }
            })(mm, xm.bodies, xm.action), xm = null)
          },
          Om = (Qm, Xm, Om, nm) => {
            am(), xm = {
              action: Xm,
              bodies: Qm,
              heldBy: Om,
              atMs: nm
            }, ((mm, xm, Qm) => {
              switch (Qm.kind) {
                case "reload":
                  return xm.reloadGun(), void xm.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void xm.specialActionDown(Qm.action);
                case "customButton":
                  return void pm.gameBridge.send("pressCustomButton", {
                    id: Qm.id,
                    down: !0
                  });
                case "touchButton":
                  mm.pressTouchButton(!0)
              }
            })(mm, Qm, Xm)
          };
        return {
          update: (nm, cm, ym, em) => {
            var Fm;
            const bm = (0, lm.m)(mm.contextActionInputs()),
              Vm = null !== (Fm = bm[0]) && void 0 !== Fm ? Fm : qm;
            (0, Mm.c)((0, lm.i)(Vm) ? Vm : null);
            const Dm = (0, lm.e)(bm);
            (0, Mm.f)(Dm);
            const um = (0, gm.k)("actionButton");
            if (Dm) {
              const mm = Qm.update(cm.wasPressed(um), cm.isHeld(um), ym, em);
              "tap" === mm ? Om(nm, Vm, [um], ym) : "hold" === mm && (Ym.e.consumeButton(um), Xm.k.LK(Am.m, bm))
            } else Qm.release(), cm.wasPressed(um) && Om(nm, Vm, [um], ym);
            xm && ym - xm.atMs >= 40 && !xm.heldBy.some((mm => (0, Km.N)(cm.frame.values, mm))) && am()
          },
          pressPicked: (mm, xm) => {
            Om(mm, xm, [(0, gm.k)("menuConfirm"), (0, gm.k)("actionButton")], performance.now())
          },
          release: () => {
            Qm.release(), am(), (0, Mm.c)(null), (0, Mm.f)(!1)
          }
        }
      };
    var Lm = Qm(12910);
    var Cm = Qm(13523),
      Rm = Qm(454),
      Hm = Qm(5094),
      mx = Qm(12956),
      xx = Qm(13660);
    class Qx {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(mm, xm) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = xm, this.graceEndsMs = xm + 500);
        const Qm = xm < this.graceEndsMs;
        return Qm && (mm.sneakPressed || mm.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, xm + 300))), mm.sneakHeld ? Qm && mm.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: mm.sneakHeld && !this.ignoringHeld,
          sneakPressed: mm.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: mm.sneakTogglePressed && !Qm
        }
      }
    }
    var ax = Qm(13645),
      Xx = Qm(13528),
      Ox = Qm(13531),
      nx = Qm(13539);
    class gx {
      constructor(mm) {
        this.bodies = mm, this.gesture = new im.d, this.zoomBodies = null
      }
      update(mm, xm, Qm, am, Xm) {
        if (!Xm) return this.release(), mm.wasPressed(xm);
        if (null !== this.zoomBodies) return mm.isHeld(xm) || this.endZoom(), !1;
        const Om = this.gesture.update(mm.wasPressed(xm), mm.isHeld(xm), Qm, am);
        return "hold" === Om && mm.isHeld(xm) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Om
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var mm;
        null === (mm = this.zoomBodies) || void 0 === mm || mm.zoom(!1), this.zoomBodies = null
      }
    }
    var Yx = Qm(13414),
      vx = Qm(13486);
    const cx = () => Yx.e[(0, cm.g)().tapHoldTime].wheelMs,
      Kx = () => ((0, Um.e)(), (0, vx.b)("controllerMenuKey")),
      yx = (mm, xm, Qm) => new jm((Qm => {
        const am = mm.bodies();
        return {
          bodies: am,
          press: xm(am, Qm)
        }
      }), (mm => {
        let {
          bodies: xm,
          press: am
        } = mm;
        Qm(xm, am)
      })),
      ex = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Fx = mm => {
        const xm = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Qm = ex;
        const Om = new Qx,
          nm = Xm.k.subscribe("appManagerUpdated|activeInputDevice", (xm => {
            mm.deviceChanged(xm)
          }));
        let ym = null,
          em = 0;
        const bm = () => {
          ym = null, (0, Xx.f)(null)
        };
        let Tm = !1;
        const rm = new Wm,
          dm = mm.look,
          sm = new im.d,
          Um = new im.d,
          pm = zm(mm),
          lm = Xm.k.subscribe(Am.q, (xm => {
            pm.pressPicked(mm.bodies(), xm)
          })),
          Mm = yx(mm, ((mm, xm) => mm.primaryFireDown(!xm)), ((mm, xm) => {
            mm.primaryFireUp(xm)
          })),
          jm = yx(mm, (mm => mm.altFireDown()), ((mm, xm) => {
            mm.altFireUp(xm)
          }));
        let qm = !1,
          vx = -1 / 0,
          Fx = !1,
          bx = !1;
        const Vx = (0, Em.d)(Km.eb),
          Dx = (0, Em.d)(Km.eb),
          ux = new im.d;
        let Px = !1;
        const tx = new gx((() => mm.bodies())),
          Jx = () => {
            Vx.reset(), Dx.reset(), ux.release(), tx.release(), (0, nx.g)(!1), dm.release(), Mm.cancel(), (0, Ox.f)(!1), jm.cancel(), pm.release(), sm.release(), Um.release(), bm()
          },
          Ax = function() {
            let am = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Jx(), Fx = !1, am || (qm = !1, Qm = ex, Object.assign(xm, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), mm.stopMoving())
          };
        let Zx = !1;
        const kx = function(am, nm, Ym) {
            let ym = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, wm.g)()) return void(Zx || (Zx = !0, qm = !1, mm.stopMoving()));
            Zx = !1;
            const em = (0, cm.g)(),
              Fm = ((mm, xm) => {
                const Qm = (0, Km.l)(mm, xm),
                  am = Math.min(1, Math.hypot(Qm.x, Qm.y));
                return {
                  magnitude: am,
                  speed: Math.min(1, am / .8),
                  headingOffset: 0 === am ? 0 : Math.atan2(Qm.x, -Qm.y),
                  x: Qm.x,
                  y: Qm.y
                }
              })(nm, em.moveDeadzone),
              bm = (0, gm.k)("sprint");
            Qm = ((mm, xm) => {
              let {
                sprintPressed: Qm,
                magnitude: am,
                autoSprint: Xm,
                nowMs: Om
              } = xm;
              const nm = Qm ? Om : mm.latchedAtMs,
                gm = (mm => {
                  let {
                    running: xm,
                    magnitude: Qm,
                    sprintPressed: am,
                    autoSprint: Xm
                  } = mm;
                  return !(Qm < .5) && (!!am || !!(Xm && Qm >= .9) || xm)
                })({
                  running: mm.running,
                  magnitude: am,
                  sprintPressed: Om - nm <= 1e3,
                  autoSprint: Xm
                });
              return {
                running: gm,
                latchedAtMs: gm ? -1 / 0 : nm
              }
            })(Qm, {
              sprintPressed: am.wasPressed(bm),
              magnitude: Fm.magnitude,
              autoSprint: em.autoSprint,
              nowMs: Ym
            }), xm.running = Qm.running, xm.sprintHeld = am.isHeld(bm), xm.x = Fm.x, xm.y = Fm.y, xm.magnitude = Fm.speed, xm.headingOffset = Fm.headingOffset, Fm.magnitude > 0 && (!qm || Ym - vx >= 1e3) && (vx = Ym, Xm.k.LK("stickMoved")), qm = Fm.magnitude > 0;
            const Vm = (0, gm.k)("jump");
            if (xm.jumpHeld = am.isHeld(Vm), xm.jumpPressed = am.wasPressed(Vm), xm.jumpPressed && mm.bodies().jumpDown(), ym) return void mm.move(xm, null);
            const Dm = (0, gm.k)("sneak"),
              um = Om.filter({
                sneakHeld: am.isHeld(Dm),
                sneakPressed: am.wasPressed(Dm),
                sneakTogglePressed: tx.update(am, (0, gm.k)("sneakToggle"), Ym, cx(), mm.zoomAllowed())
              }, Ym);
            mm.move(xm, {
              ...um,
              mode: em.sneakMode
            })
          },
          ox = (mm, xm) => {
            const Qm = (0, gm.k)("chat");
            if ("off" === (0, cm.g)().quickChat) return void(mm.wasPressed(Qm) && (Ym.e.consumeButton(Qm), Xm.k.LK(Cm.d)));
            const am = sm.update(mm.wasPressed(Qm), mm.isHeld(Qm), xm, cx());
            "tap" === am || "hold" === am && null === (0, Im.b)() ? Xm.k.LK(Cm.d) : "hold" === am && (Ym.e.consumeButton(Qm), Xm.k.LK(Jm.l))
          },
          Sx = (xm, Qm) => {
            ((mm, xm) => {
              const Qm = (0, Bm.e)(),
                am = (0, gm.k)("emoteWheel");
              if ("wheel" === (0, cm.g)().emoteButton) return mm.wasPressed(am) && (Ym.e.consumeButton(am), Xm.k.LK("requestEmoteWheelPadOpen", !0)), (0, Bm.e)() !== Qm;
              const Om = Um.update(mm.wasPressed(am), mm.isHeld(am), xm, cx());
              return "tap" === Om ? Xm.k.LK("requestEmoteRepeatLast") : "hold" === Om && (Ym.e.consumeButton(am), Xm.k.LK("requestEmoteWheelPadOpen", !1)), (0, Bm.e)() !== Qm
            })(xm, Qm) || ox(xm, Qm), xm.wasPressed((0, gm.k)("inventory")) && (Ym.e.consumeButton((0, gm.k)("inventory")), (0, fm.J)(Kx(), "inventory", mm.hasFullInventory())), xm.wasPressed((0, gm.k)("pause")) && (Ym.e.consumeButton((0, gm.k)("pause")), (0, hm.d)(Kx())), xm.wasPressed((0, gm.k)("leaderboard")) && !(0, Vm.e)() && (Ym.e.consumeButton((0, gm.k)("leaderboard")), ((mm, xm) => {
              if ("shop" === (0, mx.b)()) return Xm.k.LK(xx.g), void(0, fm.M)(mm, Rm.r.SHOP, !0);
              (0, fm.O)(mm, xm, (0, Hm.u)())
            })(Kx(), mm.hasLobbyTab()))
          },
          Tx = (xm, Qm) => {
            const am = mm.bodies();
            ((xm, Qm) => {
              const am = (0, gm.k)("attack"),
                Xm = xm.wasPressed(am);
              Xm && !Mm.isLatched() && (Tm = mm.targetsBlock()), Mm.update(Xm, xm.isHeld(am), Qm, "toggle" === (0, cm.g)().attackMode), Mm.isLatched() && Tm ? rm.update(mm.targetsBlock(), Qm) && Mm.unlatch() : rm.reset(), (0, Ox.f)(Mm.isLatched())
            })(xm, Qm), jm.update(xm.wasPressed((0, gm.k)("use")), xm.isHeld((0, gm.k)("use")), Qm, !1), Vx.update(xm.isHeld((0, gm.k)("hotbarPrevious")), Qm) && mm.scrollHotbar(-1), Dx.update(xm.isHeld((0, gm.k)("hotbarNext")), Qm) && mm.scrollHotbar(1), ((xm, Qm, am) => {
              const Xm = (0, gm.k)("perspective"),
                Om = (0, gm.k)("pickBlock"),
                nm = mm.pickBlockAllowed();
              (0, nx.g)(nm && !Px && mm.targetsBlock());
              const Ym = () => {
                Qm.pickBlock() && (Px = !0, (0, nx.g)(!1))
              };
              if (!nm || Om !== Xm) return ux.release(), xm.wasPressed(Xm) && Qm.swapCameraZoom(), void(nm && xm.wasPressed(Om) && Ym());
              const cm = ux.update(xm.wasPressed(Om), xm.isHeld(Om), am, cx());
              "tap" === cm ? Ym() : "hold" === cm && Qm.swapCameraZoom()
            })(xm, am, Qm), ((xm, Qm, am) => {
              const Xm = (0, gm.k)("drop");
              if (xm.wasPressed(Xm)) {
                Qm.dropItem(!1);
                const mm = (0, cm.g)();
                "off" !== mm.buttonRepeat && (ym = am, em = Yx.e[mm.tapHoldTime].dropStackMs, (0, Xx.f)(em))
              }
              null !== ym && (!xm.isHeld(Xm) || mm.selectedSlotEmpty() ? bm() : am - ym >= em && (bm(), Qm.dropItem(!0)))
            })(xm, am, Qm), pm.update(am, xm, Qm, cx()), Sx(xm, Qm)
          },
          rx = Ym.e.register({
            name: "gameplay",
            isActive: () => {
              const xm = qm && "keyboardMouse" === Gm.e.get("activeInputDevice") && !(0, Nm.H)(),
                Qm = (0, Nm.h)() ? [om] : [];
              return ((0, Nm.h)() || xm) && (0, tm.h)(Qm) && mm.hasPlayer()
            },
            onFrame: mm => {
              const xm = performance.now(),
                Qm = (0, cm.g)(),
                Xm = ((mm, xm) => xm ? {
                  ...mm,
                  isHeld: Qm => Qm !== xm && mm.isHeld(Qm),
                  wasPressed: Qm => Qm !== xm && mm.wasPressed(Qm),
                  wasReleased: Qm => Qm !== xm && mm.wasReleased(Qm),
                  value: Qm => Qm === xm ? 0 : mm.value(Qm)
                } : mm)(mm, ((mm, xm, Qm) => Qm && mm.gyroAiming && "button" === mm.gyroActivation && mm.gyroButton !== xm ? mm.gyroButton : null)(Qm, (0, gm.k)("pause"), (0, am.d)().isSupported())),
                nm = Fm(Xm, Qm.swapSticks);
              return (0, Nm.h)() ? (Fx = !1, (0, tm.h)() ? (bx = !1, dm.update(nm.look, Qm, Xm.isHeld((0, gm.k)("use"))), kx(Xm, nm.move, xm), void Tx(Xm, xm)) : (bx || (bx = !0, Om.lostToPadScreen(), Ax()), void ox(Xm, xm))) : (Fx || (Jx(), Fx = !0), void kx(Xm, nm.move, xm))
            },
            onDeactivate: mm => {
              (0, Nm.h)() && Om.lostToPadScreen(), Ax(mm)
            },
            onPeekFrame: xm => {
              (0, Nm.h)() && (0, tm.h)(km) && mm.hasPlayer() ? kx(xm, Fm(xm, (0, cm.g)().swapSticks).move, performance.now(), !0) : Ax()
            }
          }),
          dx = (mm => {
            const xm = [(0, tm.l)(om, (() => mm.hasPlayer() && mm.isPlayerDead())), (0, tm.l)("sleeping", (() => Sm(Dm.e))), (0, tm.l)("turnstile", (() => Sm(Pm.i))), (0, tm.l)("videoAd", um.g), (0, tm.l)("replay", (() => (0, Vm.e)() || mm.isReplayMode())), (0, tm.l)("freeCamera", (() => mm.isFreeCameraOn())), ...Object.entries(Zm).map((mm => {
              let [xm, Qm] = mm;
              return (0, tm.l)(xm, Qm)
            }))];
            return () => {
              for (const mm of xm) mm()
            }
          })(mm),
          sx = (() => {
            const mm = Xm.k.subscribe(Lm.e, (mm => {
              !mm && (0, Nm.h)() && "inGame" === Gm.e.get("gameState") && Xm.k.LK("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Xm.k.unsubscribe(mm)
            }
          })();
        return () => {
          Ax(), mm.uninstall(), (0, ax.e)(!1), (0, nx.g)(!1), Xm.k.unsubscribe(nm), Xm.k.unsubscribe(lm), rx(), dx(), sx(), dm.uninstall()
        }
      };
    var bx = Qm(44467),
      Vx = Qm(2724),
      Dx = Qm(44376),
      ux = Qm(8532),
      Px = Qm(8514),
      tx = Qm(44379),
      Jx = Qm(42310),
      Ax = Qm(8546),
      Zx = Qm(44459),
      kx = Qm(5038),
      ox = Qm(5140);
    const Sx = mm => {
        const xm = Ax.e.indexOf(mm);
        if (xm < 0) throw new Error(`No core action "${mm}"`);
        return xm
      },
      Tx = Sx("primary-fire"),
      rx = Sx("alt-fire"),
      dx = Sx("mid-fire"),
      sx = Sx("jump"),
      Gx = Sx("ReloadGun"),
      fx = Sx("SwapCameraZoom"),
      hx = Sx("Zoom"),
      Ux = Sx("TouchAction1"),
      Nx = {
        SpecialAction1: Sx("SpecialAction1"),
        SpecialAction2: Sx("SpecialAction2")
      },
      wx = (mm, xm) => {
        (0, kx.o)(ux.kb.PadAction, mm, 0, 0, (0, kx.l)(xm, performance.now()))
      },
      Ix = mm => {
        wx(mm, Dx.zd.Down)
      },
      Ex = mm => {
        wx(mm, 0)
      },
      Bx = mm => {
        Ix(mm), Ex(mm)
      },
      px = () => {
        const mm = (0, Jx.g)();
        return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
      },
      lx = mm => Dx.u.playerFlags(mm.api.apiView, 0),
      Mx = mm => null !== mm && Dx.u.targetBlockId(mm.api.apiView, 0) !== Dx.hd,
      ix = () => {
        const mm = (0, am.d)(),
          xm = new ym;
        let Qm = !1;
        const Xm = (mm, xm) => {
            (0, kx.o)(ux.kb.PadLook, Dx.Jd.Rate, mm, xm, 0)
          },
          Om = () => {
            Qm = !1, xm.reset(), Xm(0, 0)
          };
        return {
          update: (am, Om, nm) => {
            Qm || (mm.discardPending(), Qm = !0);
            const gm = em(xm, am, Om, nm, performance.now());
            Xm(gm.yawRadPerSec, gm.pitchRadPerSec);
            const Ym = mm.drainLookDelta();
            0 === Ym.jU && 0 === Ym.mN || (0, kx.o)(ux.kb.PadLook, Dx.Jd.Gyro, Ym.jU, Ym.mN, 0)
          },
          release: Om,
          uninstall: Om
        }
      },
      Wx = () => {
        const mm = px();
        return null !== mm && 0 !== (lx(mm) & Dx.Nd.PadSneakToggled)
      },
      jx = () => {
        const mm = (mm => {
          const xm = mm => function() {
            return (0, Zx.e)(), mm(...arguments)
          };
          return {
            primaryFireDown: xm((mm => (wx(Tx, Dx.zd.Down | (mm ? Dx.zd.Repeat : 0)), 0))),
            primaryFireUp: xm((() => {
              Ex(Tx)
            })),
            altFireDown: xm((() => (Ix(rx), 0))),
            altFireUp: xm((() => {
              Ex(rx)
            })),
            jumpDown: xm((() => {
              Bx(sx)
            })),
            specialActionDown: xm((mm => {
              Ix(Nx[mm])
            })),
            specialActionUp: xm((mm => {
              Ex(Nx[mm])
            })),
            reloadGun: xm((() => {
              Bx(Gx)
            })),
            dropItem: xm((mm => {
              wx(Dx.Dd.Drop, Dx.zd.Down | (mm ? Dx.zd.Stack : 0))
            })),
            swapCameraZoom: xm((() => {
              Bx(fx)
            })),
            zoom: xm((mm => {
              mm ? Ix(hx) : Ex(hx)
            })),
            pickBlock: xm((() => (Bx(dx), Mx(mm()))))
          }
        })(px);
        let xm = !1,
          Qm = null;
        const am = () => {
          var mm;
          null === (mm = Qm) || void 0 === mm || mm(), Qm = null
        };
        return {
          bodies: () => mm,
          look: ix(),
          move: (mm, Qm) => {
            var Xm;
            am();
            const {
              bits: Om,
              flips: nm
            } = (mm => {
              if (null === mm) return {
                bits: Dx.Gd.Peek,
                flips: 0
              };
              const xm = mm.sneakHeld ? Dx.Gd.SneakHeld : 0;
              return "hold" === mm.mode ? {
                bits: xm | Dx.Gd.SneakHoldMode,
                flips: mm.sneakTogglePressed ? 1 : 0
              } : {
                bits: xm,
                flips: mm.sneakPressed || mm.sneakTogglePressed ? 1 : 0
              }
            })(Qm);
            null !== (Xm = px()) && void 0 !== Xm && Xm.padMove(mm.x, mm.y, mm.magnitude, mm.headingOffset, (mm => Dx.Gd.Active | (mm.jumpHeld ? Dx.Gd.JumpHeld : 0) | (mm.jumpPressed ? Dx.Gd.JumpPressed : 0) | (mm.running ? Dx.Gd.Running : 0) | (mm.sprintHeld ? Dx.Gd.SprintHeld : 0))(mm) | Om, nm) && (xm = !0), (0, ax.e)(Wx())
          },
          stopMoving: () => {
            var mm;
            xm && (xm = !(null !== (mm = px()) && void 0 !== mm && mm.padMove(0, 0, 0, 0, 0, 0)), am(), Qm = (0, Px.q)((() => {
              am(), (0, ax.e)(Wx())
            })))
          },
          uninstall: am,
          deviceChanged: mm => {
            var Qm;
            "touch" === mm ? ((0, ax.e)(!1), null !== (Qm = px()) && void 0 !== Qm && Qm.padMove(0, 0, 0, 0, Dx.Gd.EndToggle, 0) && (xm = !1)) : "gamepad" === mm && (0, ax.e)(Wx())
          },
          hasPlayer: () => null !== px(),
          isPlayerDead: () => {
            var mm;
            return !1 === (null === (mm = px()) || void 0 === mm ? void 0 : mm.localPlayerAlive())
          },
          isReplayMode: () => {
            const mm = px();
            return null !== mm && 0 !== (lx(mm) & Dx.Nd.Replay)
          },
          isFreeCameraOn: () => {
            const mm = px();
            return null !== mm && 0 !== (lx(mm) & Dx.Nd.FreeCam)
          },
          targetsBlock: () => Mx(px()),
          selectedSlotEmpty: () => {
            var mm;
            return !(null !== (mm = px()) && void 0 !== mm && mm.items.held())
          },
          pickBlockAllowed: () => (0, bx.c)((mm => Vx.d.get(mm))) && !!Vx.d.get("canPickBlocks"),
          zoomAllowed: () => !!Vx.d.get("canUseZoomKey"),
          scrollHotbar: mm => {
            wx(Dx.Dd.Hotbar, Dx.zd.Down | (mm > 0 ? Dx.zd.Next : 0))
          },
          hasFullInventory: tx.q,
          hasLobbyTab: () => (0, ox.d)({
            lobbyLeaderboardInfo: Vx.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Vx.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var mm, xm, Qm, am;
            const Xm = px();
            return {
              holdingGun: !1 !== (null === Xm || void 0 === Xm ? void 0 : Xm.localPlayerAlive()) && "Gun" === (null === Xm || void 0 === Xm || null === (mm = Xm.items.held()) || void 0 === mm || null === (xm = mm.typeObj) || void 0 === xm ? void 0 : xm.type),
              customButtons: null !== (Qm = Vx.d.get("customButtons")) && void 0 !== Qm ? Qm : null,
              touchscreenActionButton: null !== (am = Vx.d.get("touchscreenActionButton")) && void 0 !== am ? am : null
            }
          },
          pressTouchButton: mm => {
            mm ? Ix(Ux) : Ex(Ux)
          }
        }
      },
      qx = () => {
        const mm = Fx(jx()),
          xm = (() => {
            let mm = null,
              xm = !1,
              Qm = !1;
            return Ym.e.register({
              name: "wheel",
              isActive: () => null !== rm(),
              peek: () => {
                const mm = rm();
                return mm && dm(mm) ? null : {
                  over: "gameplay",
                  stick: (0, cm.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: am => {
                var Xm;
                const Om = rm();
                if (!Om) return;
                if (null !== (0, tm.d)([...km, ...null !== (Xm = Om.keptOpenBy) && void 0 !== Xm ? Xm : []])) return void Om.close();
                const Km = Om.openButton(),
                  ym = Fm(am.frame, (0, cm.g)().swapSticks),
                  em = dm(Om) ? ym.move : ym.look;
                mm !== Om ? (mm = Om, xm = !sm(am, Km) || Math.hypot(em.x, em.y) >= nm.E, Qm = !1) : Qm && (Qm = !1, sm(am, Km) && (xm = !1)), Om.aim(em);
                const bm = (0, gm.k)("menuConfirm"),
                  Vm = (0, gm.k)("menuBack");
                return am.wasPressed(Vm) ? (Ym.e.consumeButton(Vm), void Om.close()) : am.wasPressed(bm) || am.wasPressed(Km) ? (Ym.e.consumeButton(bm), Ym.e.consumeButton(Km), void Om.commit(!1)) : void(xm && sm(am, Km) && (xm = !1, Om.commit(!0)))
              },
              onDeactivate: () => {
                Qm = null !== mm && rm() === mm, Qm || (mm = null, xm = !1)
              }
            })
          })(),
          Qm = null;
        return () => {
          mm(), xm(), null === Qm || void 0 === Qm || Qm()
        }
      }
  },
  44439: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym
    });
    var am = Qm(44448),
      Xm = Qm(42873);

    function Om(mm) {
      return {
        current: () => mm,
        watch: () => () => {}
      }
    }

    function nm() {}
    const gm = Object.freeze([0, 0, 0]),
      Ym = {
        states: {
          health: Om({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Om({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Om({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Om({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Om({}),
          creativeVisibility: Om({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Om(null),
          heldItemAim: Om({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Om(!1),
          gliderBoostFuel: Om(0),
          flight: Om({
            canFly: !1,
            flying: !1
          }),
          crafting: Om({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Om({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Om({}),
          fullInventory: Om(!1),
          crosshairTarget: Om({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Om(!0),
          freeCamera: Om({
            allowed: !1,
            movesFly: !1
          }),
          replay: Om(null),
          replayEdits: Om(null),
          replayRecorder: Om(Xm.b),
          replayVideoExporting: Om(!1)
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
          selectHotbarSlot: nm,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nm,
          setInventoryOpen: nm,
          changeIronChestPasskey: nm,
          dragReplayCamera: nm,
          applyTemporaryThirdPerson: nm,
          holdEmoteWheel: nm,
          recordFlyingMiddleText: nm,
          focusCrafting: nm,
          craftRecipe: () => ({
            YY: 0,
            ZY: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nm,
          setShopOpen: nm,
          buyShopItem: nm,
          saveBedwarsQuickBuy: nm,
          setLobbyPromoShown: nm,
          lobbyManage: nm,
          sendChatMessage: () => !1,
          ignorePlayer: nm,
          reportPlayer: nm,
          reportWorldCodeChat: nm,
          requestDiscordReportKey: nm,
          reportLobbyOrGame: nm,
          playEmote: nm,
          updateMyCosmetic: nm,
          writeOnBoard: nm,
          writeBook: nm,
          writeNameTag: nm,
          setCustomLobbyBlock: nm,
          openIronChest: nm,
          sendCodeCollab: nm,
          clickCodeBlock: nm,
          bindCustomButtonKeys: nm,
          pressCustomButton: nm,
          moveReplayFreecam: nm,
          holdReplayFreecamVertical: nm,
          respawn: nm,
          wakeUp: nm,
          requestLeaderboard: nm,
          completeTask: nm,
          setServerCookie: nm,
          achievementRequest: nm,
          answerUiRequest: nm,
          chooseRewardedAd: nm,
          answerCreatorPurchase: nm,
          setCameraZoom: nm,
          setFreeCameraMovesFly: nm,
          setBlockHighlight: nm,
          setCrosshairInteractPrompt: nm,
          setLookSensitivity: nm,
          replayAction: nm,
          setReplayPlaying: nm,
          seekReplay: nm,
          setReplayCameraMode: nm,
          syncReplayCameraMode: nm,
          setReplayCameraKeyframe: nm,
          moveReplayCameraKeyframe: nm,
          deleteReplayCameraKeyframes: nm,
          setReplayPlaybackMark: nm,
          playReplayFromStart: nm,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nm,
          exportReplayVideo: nm,
          toggleRecording: nm,
          saveClip: nm,
          setRecorderPrefs: nm,
          setReplayViewerOpen: nm
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => am.c,
          worldCodeAiGameState: () => am.f
        },
        lookups: {
          localPos: () => gm,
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
  44459: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      j: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om(mm) {
      am === mm && (am = null)
    }

    function nm() {
      var mm;
      null === (mm = am) || void 0 === mm || mm()
    }
  },
  44387: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Nm,
      F: () => rm,
      J: () => Sm,
      N: () => km,
      R: () => sm,
      S: () => Jm,
      V: () => Am,
      X: () => Dm,
      Z: () => Tm,
      bb: () => fm,
      e: () => Xm,
      eb: () => bm,
      f: () => Um,
      i: () => hm,
      ib: () => Im,
      l: () => Gm,
      lb: () => Pm,
      m: () => Fm,
      pb: () => um,
      q: () => Vm,
      s: () => dm,
      tb: () => tm,
      w: () => wm,
      xb: () => Zm,
      y: () => om
    });
    var am = Qm(4765);
    const Xm = {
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

    function Om(mm, xm) {
      return !ArrayBuffer.isView(mm) || mm instanceof DataView ? Array.isArray(mm) ? mm.map((mm => xm(mm))) : mm : Array.from(mm, (mm => xm(mm)))
    }

    function nm(mm) {
      if ("string" !== typeof mm) return mm;
      for (let xm = 0; xm < mm.length; xm++) {
        const Qm = mm.charCodeAt(xm);
        if (Qm >= 55296 && Qm <= 57343) return Ym.decode(gm.encode(mm))
      }
      return mm
    }
    const gm = new TextEncoder,
      Ym = new TextDecoder;

    function cm(mm) {
      return mm
    }
    let Km;

    function ym(mm) {
      return null === mm || "object" !== typeof mm ? mm : [nm(mm.policy), nm(mm.dg)]
    }

    function em(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Om(mm.sQ, cm), Om(mm.Lg, cm)]
    }

    function Fm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.DK), nm(xm.uK)];
      var xm
    }

    function bm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.id, xm.accepted];
      var xm
    }

    function Vm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.tn, nm(xm.Jn), xm.Zn, nm(xm.Tn), xm.Gn, xm.hn, xm.ZK, nm(xm.kK), nm(xm.oK)];
      var xm
    }

    function Dm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jY, cm), xm.qY];
      var xm
    }

    function um(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.EK, (mm => nm(mm))), nm(xm.BK), xm.pK];
      var xm
    }

    function Pm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jn, cm), nm(xm.qn), nm(xm.zn), xm.Ln];
      var xm
    }

    function tm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.CQ), nm(xm.RQ)];
      var xm
    }

    function Jm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.tY)];
      var xm
    }

    function Am(mm) {
      return nm(mm)
    }

    function Zm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.aK), nm(xm.XK), nm(xm.policy), nm(xm.dg), Om(xm.nK, (mm => nm(mm)))];
      var xm
    }

    function km(mm) {
      return ym(mm)
    }

    function om(mm) {
      return ym(mm)
    }

    function Sm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.AK)];
      var xm
    }

    function Tm(mm) {
      return mm
    }

    function rm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.vY), nm(xm.cY)];
      var xm
    }

    function dm(mm) {
      return nm(mm)
    }

    function sm(mm) {
      return em(mm)
    }

    function Gm(mm) {
      return em(mm)
    }

    function fm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.og)];
      var xm
    }

    function hm(mm) {
      return (Km ??= (0, am.f)().map((mm => mm.name)), Km).map((xm => {
        return "string" === typeof(Qm = mm[xm]) ? nm(Qm) : Om(Qm, cm);
        var Qm
      }))
    }

    function Um(mm) {
      return nm(mm)
    }

    function Nm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.dY), nm(xm.sY)];
      var xm
    }

    function wm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.XY), xm.accepted, xm.OY];
      var xm
    }

    function Im(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.PK, xm.tK, xm.JK];
      var xm
    }
  },
  44467: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Xm
    });
    const am = ["creative", "useCreativeInventory"];

    function Xm(mm) {
      return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
    }
  },
  43048: (mm, xm, Qm) => {
    function am(mm) {
      return mm.includes("Leaf Bed")
    }

    function Xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
    }

    function Om(mm) {
      return mm.includes(" Strongbed")
    }

    function nm(mm) {
      return am(mm) || Xm(mm) || Om(mm)
    }
    Qm.d(xm, {
      d: () => nm,
      f: () => am,
      j: () => Om,
      k: () => Xm
    })
  },
  43046: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(43048),
      Xm = Qm(10442);
    let Om = null;

    function nm() {
      if (null !== Om) return Om;
      const mm = [],
        xm = [],
        Qm = [],
        nm = [];
      for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
      return Om = {
        leafBeds: mm,
        woolBeds: xm,
        strongBeds: Qm,
        beds: [...mm, ...xm, ...Qm],
        bedHeads: nm
      }, Om
    }
    const gm = {
      get leafBeds() {
        return nm().leafBeds
      },
      get woolBeds() {
        return nm().woolBeds
      },
      get strongBeds() {
        return nm().strongBeds
      },
      get beds() {
        return nm().beds
      },
      get bedHeads() {
        return nm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43041: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      g: () => Xm,
      h: () => Ym,
      k: () => Om,
      o: () => cm,
      p: () => am,
      q: () => gm
    });
    let am = function(mm) {
        return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
      }({}),
      Xm = function(mm) {
        return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
      }({}),
      Om = function(mm) {
        return mm[mm.WOOD = 0] = "WOOD", mm[mm.IRON = 1] = "IRON", mm[mm.GOLD = 2] = "GOLD", mm[mm.DIAMOND = 3] = "DIAMOND", mm
      }({}),
      nm = function(mm) {
        return mm[mm.YELLOW = 0] = "YELLOW", mm[mm.WHITE = 1] = "WHITE", mm[mm.RED = 2] = "RED", mm[mm.PURPLE = 3] = "PURPLE", mm[mm.PINK = 4] = "PINK", mm[mm.ORANGE = 5] = "ORANGE", mm[mm.MAGENTA = 6] = "MAGENTA", mm[mm.LIME = 7] = "LIME", mm[mm.LIGHT_GRAY = 8] = "LIGHT_GRAY", mm[mm.LIGHT_BLUE = 9] = "LIGHT_BLUE", mm[mm.GREEN = 10] = "GREEN", mm[mm.GRAY = 11] = "GRAY", mm[mm.CYAN = 12] = "CYAN", mm[mm.BROWN = 13] = "BROWN", mm[mm.BLUE = 14] = "BLUE", mm[mm.BLACK = 15] = "BLACK", mm
      }({}),
      gm = function(mm) {
        return mm[mm.ROTATION_1 = 0] = "ROTATION_1", mm[mm.ROTATION_2 = 1] = "ROTATION_2", mm[mm.ROTATION_3 = 2] = "ROTATION_3", mm[mm.ROTATION_4 = 3] = "ROTATION_4", mm
      }({}),
      Ym = function(mm) {
        return mm[mm.KART = 0] = "KART", mm[mm.OFF_ROADER = 1] = "OFF_ROADER", mm[mm.CAR = 2] = "CAR", mm[mm.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", mm[mm.ARMORED_CAR = 4] = "ARMORED_CAR", mm[mm.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", mm[mm.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", mm[mm.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", mm
      }({});
    am.DEFAULT, am.BOAT, Xm.SPEED, am.GLIDER, Om.DIAMOND, am.BALLOON, nm.BLACK, am.SLEEPING, gm.ROTATION_4, am.RIDING_MOB, am.CAR, Ym.MOONSTONE_MINING_DRILL, am.HOVERCRAFT;
    let cm = function(mm) {
      return mm[mm.NORMAL = 0] = "NORMAL", mm[mm.GLIDING = 1] = "GLIDING", mm[mm.FLOATING = 2] = "FLOATING", mm
    }({})
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
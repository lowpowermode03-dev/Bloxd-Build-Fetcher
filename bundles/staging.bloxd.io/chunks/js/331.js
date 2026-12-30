export const id = 331;
export const ids = [331];
export const modules = {
  44798: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm,
      d: () => xm
    });
    const dm = "The world isn't loaded, so no blocks can be seen.",
      xm = "The world isn't loaded, so nothing in it can be seen."
  },
  43411: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Km,
      f: () => Mm
    });
    var dm = Um(4781),
      xm = Um(1934),
      Am = Um(50),
      Dm = Um(43418),
      Bm = Um(4723),
      Pm = Um(1592),
      Lm = Um(2704),
      Fm = Um(2660),
      hm = Um(1946),
      bm = Um(1471),
      am = Um(43426),
      km = Um(1319),
      Rm = Um.n(km),
      lm = Um(1748),
      Im = Um(14),
      Nm = Um(1844),
      sm = Um(1559),
      pm = Um(1361);
    const Mm = "SleepingOverlay";

    function Km() {
      const {
        t: mm
      } = (0, bm.I)(), {
        hideAds: Hm
      } = (0, Im.l)(["hideAds"]), [Um, km] = (0, Am.useState)(!1), [Km, qm] = (0, Am.useState)(null), [cm, Xm] = (0, Am.useState)(1), [tm, jm] = (0, Am.useState)(!1), [Zm, Cm] = (0, Am.useState)(!1), nm = Zm || Hm, om = (0, Am.useRef)(0), zm = (0, Am.useRef)(!1), Jm = (0, Am.useRef)(!1), um = (0, Am.useRef)(), Tm = (0, Am.useRef)(null);

      function em() {
        const mm = Zm ? "Rested Speed" : null;
        Lm.gameBridge.send("wakeUp", nm ? null !== Km && void 0 !== Km ? Km : mm : null), Tm.current = null, km(!1), qm(null), Xm(1), jm(!1), Cm(!1)
      }

      function Sm() {
        return !tm && (em(), !0)
      }
      return (0, xm.e)("PlayerPhysicsTypeUpdate", (mm => {
        mm !== Tm.current && (Tm.current = mm, mm === Dm.r.SLEEPING ? (Jm.current || (om.current = Lm.gameBridge.lookup("cameraZoom", null), Jm.current = !0), zm.current = !0, Lm.gameBridge.send("setCameraZoom", 3), km(!0), Xm(function() {
          for (const mm of Lm.gameBridge.lookup("blocksStandingOn", null)) {
            if (am.c.leafBeds.includes(mm)) return console.log(`Found leaf bed: ${mm}`), 1;
            if (am.c.woolBeds.includes(mm)) return console.log(`Found woold bed: ${mm}`), 2;
            if (am.c.strongBeds.includes(mm)) return console.log(`Found strong bed ${mm}`), 3
          }
          return 1
        }())) : (Jm.current = !1, km(!1), qm(null), Xm(1)))
      })), (0, Am.useEffect)((() => () => {
        (0, Pm.u)(Mm)
      }), []), (0, Am.useEffect)((() => {
        Um ? (0, Pm.x)(Mm) : ((0, Pm.u)(Mm), zm.current && (Lm.gameBridge.send("setCameraZoom", om.current), zm.current = !1))
      }), [Um]), (0, sm.v)("overlay", um, Sm, Um), (0, pm.jsx)(dm.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Um,
        timeout: 300,
        nodeRef: um,
        unmountOnExit: !0,
        children: (0, pm.jsx)("div", {
          ref: um,
          "data-click-sound": "off",
          onClick: mm => {
            Sm() && mm.stopPropagation()
          },
          children: (0, pm.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [Hm && (0, pm.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: mm("classicGame:chooseARestedPerk")
            }), (0, pm.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Bm.f.map((Um => (0, pm.jsxs)(Qm, {
                restedEffect: Um,
                gh: Km,
                setChosenRestedEffect: qm,
                canClear: Hm,
                children: [(0, pm.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: Um
                    }]
                  }), Bm.e[Um].shortName]
                }), (0, pm.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: mm(Bm.e[Um].description, {
                    time: Bm.e[Um].effectLevelDurations[cm] / 6e4
                  })
                })]
              }, Um)))
            }), (0, pm.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pm.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pm.jsxs)(hm.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: mm => {
                  nm ? em() : (jm(!0), (0, lm.mb)((() => {
                    jm(!1), Cm(!0)
                  }), !0)), mm.stopPropagation()
                },
                loading: tm,
                children: [!nm && (0, pm.jsxs)(pm.Fragment, {
                  children: [(0, pm.jsx)(Nm.d, {
                    name: "film"
                  }), " ", mm("classicGame:watchAdToGetRestedPerk")]
                }), nm && mm("classicGame:wakeUp")]
              }), (0, pm.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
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
    const Qm = (0, Am.memo)((function(mm) {
      let {
        children: Hm,
        restedEffect: Um,
        gh: dm,
        setChosenRestedEffect: xm,
        canClear: Am
      } = mm;
      return Um === dm ? (0, pm.jsx)(hm.h, {
        onClick: mm => {
          Am && xm(null), mm.stopPropagation()
        },
        children: Hm
      }) : (0, pm.jsx)(hm.e, {
        onClick: mm => {
          xm(Um), mm.stopPropagation()
        },
        children: Hm
      })
    }))
  },
  44725: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startWasmPadGameplay: () => OH
    });
    var dm = Um(13764);
    var xm = Um(17),
      Am = Um(13655),
      Dm = Um(13666),
      Bm = Um(13023),
      Pm = Um(13063),
      Lm = Um(13035),
      Fm = Um(12994);
    class hm {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(mm, Hm, Um) {
        const dm = (0, Fm.i)(mm, Hm.lookDeadzone);
        if (Math.hypot(dm.x, dm.y) < .9 || Math.abs(dm.x) < Math.abs(dm.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Um);
        const xm = (Am = Hm.lookSensitivityX, Math.min(1, 100 / Am));
        var Am;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Um - this.fullTiltSinceMs - 250 * xm) / (200 * xm)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const bm = (mm, Hm, Um, dm, xm) => {
        let Am = 1;
        return "boost" === Um.lookCurve ? Am = mm.update(Hm, Um, xm) : mm.reset(),
          function(mm, Hm) {
            let {
              yawBoost: Um = 1,
              aiming: dm = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const xm = (0, Fm.g)((0, Fm.i)(mm, Hm.lookDeadzone), Hm.lookCurve),
              Am = 220 * Math.PI / 180,
              Dm = dm ? Hm.aimLookSensitivity / 100 : 1,
              Bm = Hm.lookSensitivityX / 100 * Dm,
              Pm = Hm.lookSensitivityY / 100 * Dm;
            return {
              yawRadPerSec: xm.x * Am * Bm * Um * (Hm.invertLookX ? -1 : 1),
              pitchRadPerSec: xm.y * Am * .7 * Pm * (Hm.invertLookY ? -1 : 1)
            }
          }(Hm, Um, {
            yawBoost: Am,
            aiming: dm
          })
      },
      am = (mm, Hm) => Hm ? {
        move: mm.rightStick,
        look: mm.leftStick
      } : {
        move: mm.leftStick,
        look: mm.rightStick
      };
    var km = Um(1592),
      Rm = Um(7214),
      lm = Um(43411),
      Im = Um(2404),
      Nm = Um(1464),
      sm = Um(13077),
      pm = Um(13582),
      Mm = Um(13686);
    const Km = {
        emoteWheel: Am.e,
        quickChatWheel: pm.b,
        actionWheel: Mm.p
      },
      Qm = Object.keys(Km),
      qm = "dead",
      cm = mm => (0, km.t)().includes(mm),
      Xm = [{
        isOpen: Am.g,
        openButton: () => (0, Bm.g)("emoteWheel"),
        aim: mm => {
          xm.l.Oh("emoteWheelPadAim", mm)
        },
        commit: mm => {
          xm.l.Oh("requestEmoteWheelPadCommit", mm)
        },
        close: () => {
          xm.l.Oh("requestEmoteWheelClose")
        }
      }, {
        isOpen: pm.b,
        openButton: () => (0, Bm.g)("chat"),
        aim: mm => {
          xm.l.Oh(pm.c, mm)
        },
        commit: mm => {
          xm.l.Oh(pm.i, mm)
        },
        close: () => {
          xm.l.Oh(pm.e)
        },
        keptOpenBy: [qm]
      }, {
        isOpen: Mm.p,
        openButton: () => (0, Bm.g)("actionButton"),
        aim: mm => {
          xm.l.Oh(Mm.e, mm)
        },
        commit: mm => {
          xm.l.Oh(Mm.k, mm)
        },
        close: () => {
          xm.l.Oh(Mm.i)
        }
      }],
      tm = () => {
        var mm;
        return null !== (mm = Xm.find((mm => mm.isOpen()))) && void 0 !== mm ? mm : null
      },
      jm = mm => (0, Bm.H)(mm.openButton()),
      Zm = (mm, Hm) => !(0, Fm.B)(mm.frame.values, Hm);
    var Cm = Um(14),
      nm = Um(2179),
      om = Um(7272),
      zm = Um(13564),
      Jm = Um(13071),
      um = Um(1867),
      Tm = Um(2321),
      em = Um(13519),
      Sm = Um(13677),
      rm = Um(2704),
      gm = Um(13610),
      ym = Um(13606),
      Em = Um(13573);
    class Vm {
      constructor() {
        this.lostAtMs = null
      }
      update(mm, Hm) {
        return mm ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Hm, Hm - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Wm {
      constructor(mm, Hm) {
        this.press = mm, this.release = Hm, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(mm, Hm, Um, dm) {
        if (mm && null === this.downAtMs) return this.downAtMs = Um, this.latched = dm, void(this.token = this.press(dm));
        null !== this.downAtMs && (this.latched ? mm && this.end() : !Hm && Um - this.downAtMs >= 40 && this.end())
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
    const Om = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      fm = mm => {
        let Hm = null;
        const Um = new Em.e,
          dm = () => {
            Hm && (((mm, Hm, Um) => {
              switch (Um.kind) {
                case "reload":
                  return void Hm.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Hm.specialActionUp(Um.action);
                case "customButton":
                  return void rm.gameBridge.send("pressCustomButton", {
                    id: Um.id,
                    down: !1
                  });
                case "touchButton":
                  mm.pressTouchButton(!1)
              }
            })(mm, Hm.bodies, Hm.action), Hm = null)
          },
          Am = (Um, xm, Am, Dm) => {
            dm(), Hm = {
              action: xm,
              bodies: Um,
              heldBy: Am,
              atMs: Dm
            }, ((mm, Hm, Um) => {
              switch (Um.kind) {
                case "reload":
                  return Hm.reloadGun(), void Hm.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Hm.specialActionDown(Um.action);
                case "customButton":
                  return void rm.gameBridge.send("pressCustomButton", {
                    id: Um.id,
                    down: !0
                  });
                case "touchButton":
                  mm.pressTouchButton(!0)
              }
            })(mm, Um, xm)
          };
        return {
          update: (Dm, Lm, hm, bm) => {
            var am;
            const km = (0, gm.m)(mm.contextActionInputs()),
              Rm = null !== (am = km[0]) && void 0 !== am ? am : Om;
            (0, ym.d)((0, gm.f)(Rm) ? Rm : null);
            const lm = (0, gm.b)(km);
            (0, ym.e)(lm);
            const Im = (0, Bm.g)("actionButton");
            if (lm) {
              const mm = Um.update(Lm.wasPressed(Im), Lm.isHeld(Im), hm, bm);
              "tap" === mm ? Am(Dm, Rm, [Im], hm) : "hold" === mm && (Pm.c.consumeButton(Im), xm.l.Oh(Mm.m, km))
            } else Um.release(), Lm.wasPressed(Im) && Am(Dm, Rm, [Im], hm);
            Hm && hm - Hm.atMs >= 40 && !Hm.heldBy.some((mm => (0, Fm.B)(Lm.frame.values, mm))) && dm()
          },
          pressPicked: (mm, Hm) => {
            Am(mm, Hm, [(0, Bm.g)("menuConfirm"), (0, Bm.g)("actionButton")], performance.now())
          },
          release: () => {
            Um.release(), dm(), (0, ym.d)(null), (0, ym.e)(!1)
          }
        }
      };
    var Gm = Um(12992);
    var wm = Um(13615),
      Ym = Um(483),
      im = Um(5e3),
      mH = Um(13055),
      HH = Um(13760);
    class UH {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(mm, Hm) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Hm, this.graceEndsMs = Hm + 500);
        const Um = Hm < this.graceEndsMs;
        return Um && (mm.sneakPressed || mm.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Hm + 300))), mm.sneakHeld ? Um && mm.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: mm.sneakHeld && !this.ignoringHeld,
          sneakPressed: mm.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: mm.sneakTogglePressed && !Um
        }
      }
    }
    var dH = Um(13737),
      xH = Um(13623),
      AH = Um(13627),
      DH = Um(13635);
    class BH {
      constructor(mm) {
        this.bodies = mm, this.gesture = new Em.e, this.zoomBodies = null
      }
      update(mm, Hm, Um, dm, xm) {
        if (!xm) return this.release(), mm.wasPressed(Hm);
        if (null !== this.zoomBodies) return mm.isHeld(Hm) || this.endZoom(), !1;
        const Am = this.gesture.update(mm.wasPressed(Hm), mm.isHeld(Hm), Um, dm);
        return "hold" === Am && mm.isHeld(Hm) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Am
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var mm;
        null === (mm = this.zoomBodies) || void 0 === mm || mm.zoom(!1), this.zoomBodies = null
      }
    }
    var PH = Um(13524),
      LH = Um(13592);
    const FH = () => PH.d[(0, Lm.h)().tapHoldTime].wheelMs,
      hH = () => ((0, zm.e)(), (0, LH.c)("controllerMenuKey")),
      bH = (mm, Hm, Um) => new Wm((Um => {
        const dm = mm.bodies();
        return {
          bodies: dm,
          press: Hm(dm, Um)
        }
      }), (mm => {
        let {
          bodies: Hm,
          press: dm
        } = mm;
        Um(Hm, dm)
      })),
      aH = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      kH = mm => {
        const Hm = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Um = aH;
        const Am = new UH,
          Dm = xm.l.subscribe("appManagerUpdated|activeInputDevice", (Hm => {
            mm.deviceChanged(Hm)
          }));
        let hm = null,
          bm = 0;
        const km = () => {
          hm = null, (0, xH.f)(null)
        };
        let Xm = !1;
        const tm = new Vm,
          jm = mm.look,
          Zm = new Em.e,
          zm = new Em.e,
          rm = fm(mm),
          gm = xm.l.subscribe(Mm.n, (Hm => {
            rm.pressPicked(mm.bodies(), Hm)
          })),
          ym = bH(mm, ((mm, Hm) => mm.primaryFireDown(!Hm)), ((mm, Hm) => {
            mm.primaryFireUp(Hm)
          })),
          Wm = bH(mm, (mm => mm.altFireDown()), ((mm, Hm) => {
            mm.altFireUp(Hm)
          }));
        let Om = !1,
          LH = -1 / 0,
          kH = !1,
          RH = !1;
        const lH = (0, em.e)(Fm.V),
          IH = (0, em.e)(Fm.V),
          NH = new Em.e;
        let sH = !1;
        const pH = new BH((() => mm.bodies())),
          MH = () => {
            lH.reset(), IH.reset(), NH.release(), pH.release(), (0, DH.f)(!1), jm.release(), ym.cancel(), (0, AH.f)(!1), Wm.cancel(), rm.release(), Zm.release(), zm.release(), km()
          },
          KH = function() {
            let dm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            MH(), kH = !1, dm || (Om = !1, Um = aH, Object.assign(Hm, {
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
        let QH = !1;
        const qH = function(dm, Dm, Pm) {
            let hm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, um.j)()) return void(QH || (QH = !0, Om = !1, mm.stopMoving()));
            QH = !1;
            const bm = (0, Lm.h)(),
              am = ((mm, Hm) => {
                const Um = (0, Fm.i)(mm, Hm),
                  dm = Math.min(1, Math.hypot(Um.x, Um.y));
                return {
                  magnitude: dm,
                  speed: Math.min(1, dm / .8),
                  headingOffset: 0 === dm ? 0 : Math.atan2(Um.x, -Um.y),
                  x: Um.x,
                  y: Um.y
                }
              })(Dm, bm.moveDeadzone),
              km = (0, Bm.g)("sprint");
            Um = ((mm, Hm) => {
              let {
                sprintPressed: Um,
                magnitude: dm,
                autoSprint: xm,
                nowMs: Am
              } = Hm;
              const Dm = Um ? Am : mm.latchedAtMs,
                Bm = (mm => {
                  let {
                    running: Hm,
                    magnitude: Um,
                    sprintPressed: dm,
                    autoSprint: xm
                  } = mm;
                  return !(Um < .5) && (!!dm || !!(xm && Um >= .9) || Hm)
                })({
                  running: mm.running,
                  magnitude: dm,
                  sprintPressed: Am - Dm <= 1e3,
                  autoSprint: xm
                });
              return {
                running: Bm,
                latchedAtMs: Bm ? -1 / 0 : Dm
              }
            })(Um, {
              sprintPressed: dm.wasPressed(km),
              magnitude: am.magnitude,
              autoSprint: bm.autoSprint,
              nowMs: Pm
            }), Hm.running = Um.running, Hm.sprintHeld = dm.isHeld(km), Hm.x = am.x, Hm.y = am.y, Hm.magnitude = am.speed, Hm.headingOffset = am.headingOffset, am.magnitude > 0 && (!Om || Pm - LH >= 1e3) && (LH = Pm, xm.l.Oh("stickMoved")), Om = am.magnitude > 0;
            const Rm = (0, Bm.g)("jump");
            if (Hm.jumpHeld = dm.isHeld(Rm), Hm.jumpPressed = dm.wasPressed(Rm), Hm.jumpPressed && mm.bodies().jumpDown(), hm) return void mm.move(Hm, null);
            const lm = (0, Bm.g)("sneak"),
              Im = Am.filter({
                sneakHeld: dm.isHeld(lm),
                sneakPressed: dm.wasPressed(lm),
                sneakTogglePressed: pH.update(dm, (0, Bm.g)("sneakToggle"), Pm, FH(), mm.zoomAllowed())
              }, Pm);
            mm.move(Hm, {
              ...Im,
              mode: bm.sneakMode
            })
          },
          cH = (mm, Hm) => {
            const Um = (0, Bm.g)("chat");
            if ("off" === (0, Lm.h)().quickChat) return void(mm.wasPressed(Um) && (Pm.c.consumeButton(Um), xm.l.Oh(wm.b)));
            const dm = Zm.update(mm.wasPressed(Um), mm.isHeld(Um), Hm, FH());
            "tap" === dm || "hold" === dm && null === (0, Tm.b)() ? xm.l.Oh(wm.b) : "hold" === dm && (Pm.c.consumeButton(Um), xm.l.Oh(pm.j))
          },
          vH = (Hm, Um) => {
            ((mm, Hm) => {
              const Um = (0, Sm.e)(),
                dm = (0, Bm.g)("emoteWheel");
              if ("wheel" === (0, Lm.h)().emoteButton) return mm.wasPressed(dm) && (Pm.c.consumeButton(dm), xm.l.Oh("requestEmoteWheelPadOpen", !0)), (0, Sm.e)() !== Um;
              const Am = zm.update(mm.wasPressed(dm), mm.isHeld(dm), Hm, FH());
              return "tap" === Am ? xm.l.Oh("requestEmoteRepeatLast") : "hold" === Am && (Pm.c.consumeButton(dm), xm.l.Oh("requestEmoteWheelPadOpen", !1)), (0, Sm.e)() !== Um
            })(Hm, Um) || cH(Hm, Um), Hm.wasPressed((0, Bm.g)("inventory")) && (Pm.c.consumeButton((0, Bm.g)("inventory")), (0, nm.K)(hH(), "inventory", mm.hasFullInventory())), Hm.wasPressed((0, Bm.g)("pause")) && (Pm.c.consumeButton((0, Bm.g)("pause")), (0, om.g)(hH())), Hm.wasPressed((0, Bm.g)("leaderboard")) && !(0, Rm.f)() && (Pm.c.consumeButton((0, Bm.g)("leaderboard")), ((mm, Hm) => {
              if ("shop" === (0, mH.b)()) return xm.l.Oh(HH.l), void(0, nm.R)(mm, Ym.q.SHOP, !0);
              (0, nm.T)(mm, Hm, (0, im.w)())
            })(hH(), mm.hasLobbyTab()))
          },
          XH = (Hm, Um) => {
            const dm = mm.bodies();
            ((Hm, Um) => {
              const dm = (0, Bm.g)("attack"),
                xm = Hm.wasPressed(dm);
              xm && !ym.isLatched() && (Xm = mm.targetsBlock()), ym.update(xm, Hm.isHeld(dm), Um, "toggle" === (0, Lm.h)().attackMode), ym.isLatched() && Xm ? tm.update(mm.targetsBlock(), Um) && ym.unlatch() : tm.reset(), (0, AH.f)(ym.isLatched())
            })(Hm, Um), Wm.update(Hm.wasPressed((0, Bm.g)("use")), Hm.isHeld((0, Bm.g)("use")), Um, !1), lH.update(Hm.isHeld((0, Bm.g)("hotbarPrevious")), Um) && mm.scrollHotbar(-1), IH.update(Hm.isHeld((0, Bm.g)("hotbarNext")), Um) && mm.scrollHotbar(1), ((Hm, Um, dm) => {
              const xm = (0, Bm.g)("perspective"),
                Am = (0, Bm.g)("pickBlock"),
                Dm = mm.pickBlockAllowed();
              (0, DH.f)(Dm && !sH && mm.targetsBlock());
              const Pm = () => {
                Um.pickBlock() && (sH = !0, (0, DH.f)(!1))
              };
              if (!Dm || Am !== xm) return NH.release(), Hm.wasPressed(xm) && Um.swapCameraZoom(), void(Dm && Hm.wasPressed(Am) && Pm());
              const Lm = NH.update(Hm.wasPressed(Am), Hm.isHeld(Am), dm, FH());
              "tap" === Lm ? Pm() : "hold" === Lm && Um.swapCameraZoom()
            })(Hm, dm, Um), ((Hm, Um, dm) => {
              const xm = (0, Bm.g)("drop");
              if (Hm.wasPressed(xm)) {
                Um.dropItem(!1);
                const mm = (0, Lm.h)();
                "off" !== mm.buttonRepeat && (hm = dm, bm = PH.d[mm.tapHoldTime].dropStackMs, (0, xH.f)(bm))
              }
              null !== hm && (!Hm.isHeld(xm) || mm.selectedSlotEmpty() ? km() : dm - hm >= bm && (km(), Um.dropItem(!0)))
            })(Hm, dm, Um), rm.update(dm, Hm, Um, FH()), vH(Hm, Um)
          },
          tH = Pm.c.register({
            name: "gameplay",
            isActive: () => {
              const Hm = Om && "keyboardMouse" === Cm.d.get("activeInputDevice") && !(0, Jm.F)(),
                Um = (0, Jm.j)() ? [qm] : [];
              return ((0, Jm.j)() || Hm) && (0, sm.f)(Um) && mm.hasPlayer()
            },
            onFrame: mm => {
              const Hm = performance.now(),
                Um = (0, Lm.h)(),
                xm = ((mm, Hm) => Hm ? {
                  ...mm,
                  isHeld: Um => Um !== Hm && mm.isHeld(Um),
                  wasPressed: Um => Um !== Hm && mm.wasPressed(Um),
                  wasReleased: Um => Um !== Hm && mm.wasReleased(Um),
                  value: Um => Um === Hm ? 0 : mm.value(Um)
                } : mm)(mm, ((mm, Hm, Um) => Um && mm.gyroAiming && "button" === mm.gyroActivation && mm.gyroButton !== Hm ? mm.gyroButton : null)(Um, (0, Bm.g)("pause"), (0, dm.d)().isSupported())),
                Dm = am(xm, Um.swapSticks);
              return (0, Jm.j)() ? (kH = !1, (0, sm.f)() ? (RH = !1, jm.update(Dm.look, Um, xm.isHeld((0, Bm.g)("use"))), qH(xm, Dm.move, Hm), void XH(xm, Hm)) : (RH || (RH = !0, Am.lostToPadScreen(), KH()), void cH(xm, Hm))) : (kH || (MH(), kH = !0), void qH(xm, Dm.move, Hm))
            },
            onDeactivate: mm => {
              (0, Jm.j)() && Am.lostToPadScreen(), KH(mm)
            },
            onPeekFrame: Hm => {
              (0, Jm.j)() && (0, sm.f)(Qm) && mm.hasPlayer() ? qH(Hm, am(Hm, (0, Lm.h)().swapSticks).move, performance.now(), !0) : KH()
            }
          }),
          jH = (mm => {
            const Hm = [(0, sm.k)(qm, (() => mm.hasPlayer() && mm.isPlayerDead())), (0, sm.k)("sleeping", (() => cm(lm.f))), (0, sm.k)("turnstile", (() => cm(Nm.h))), (0, sm.k)("videoAd", Im.e), (0, sm.k)("replay", (() => (0, Rm.f)() || mm.isReplayMode())), (0, sm.k)("freeCamera", (() => mm.isFreeCameraOn())), ...Object.entries(Km).map((mm => {
              let [Hm, Um] = mm;
              return (0, sm.k)(Hm, Um)
            }))];
            return () => {
              for (const mm of Hm) mm()
            }
          })(mm),
          ZH = (() => {
            const mm = xm.l.subscribe(Gm.b, (mm => {
              !mm && (0, Jm.j)() && "inGame" === Cm.d.get("gameState") && xm.l.Oh("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              xm.l.unsubscribe(mm)
            }
          })();
        return () => {
          KH(), mm.uninstall(), (0, dH.i)(!1), (0, DH.f)(!1), xm.l.unsubscribe(Dm), xm.l.unsubscribe(gm), tH(), jH(), ZH(), jm.uninstall()
        }
      };
    var RH = Um(44815),
      lH = Um(2727),
      IH = Um(44727),
      NH = Um(8576),
      sH = Um(8555),
      pH = Um(44729),
      MH = Um(42722),
      KH = Um(8588),
      QH = Um(44808),
      qH = Um(4943),
      cH = Um(5021);
    const vH = mm => {
        const Hm = KH.e.indexOf(mm);
        if (Hm < 0) throw new Error(`No core action "${mm}"`);
        return Hm
      },
      XH = vH("primary-fire"),
      tH = vH("alt-fire"),
      jH = vH("mid-fire"),
      ZH = vH("jump"),
      CH = vH("ReloadGun"),
      nH = vH("SwapCameraZoom"),
      oH = vH("Zoom"),
      zH = vH("TouchAction1"),
      JH = {
        SpecialAction1: vH("SpecialAction1"),
        SpecialAction2: vH("SpecialAction2")
      },
      uH = (mm, Hm) => {
        (0, qH.k)(NH.ib.PadAction, mm, 0, 0, (0, qH.j)(Hm, performance.now()))
      },
      TH = mm => {
        uH(mm, IH.id.Down)
      },
      eH = mm => {
        uH(mm, 0)
      },
      SH = mm => {
        TH(mm), eH(mm)
      },
      rH = () => {
        const mm = (0, MH.h)();
        return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
      },
      gH = mm => IH.x.playerFlags(mm.api.apiView, 0),
      yH = mm => null !== mm && IH.x.targetBlockId(mm.api.apiView, 0) !== IH.Sc,
      EH = () => {
        const mm = (0, dm.d)(),
          Hm = new hm;
        let Um = !1;
        const xm = (mm, Hm) => {
            (0, qH.k)(NH.ib.PadLook, IH.nd.Rate, mm, Hm, 0)
          },
          Am = () => {
            Um = !1, Hm.reset(), xm(0, 0)
          };
        return {
          update: (dm, Am, Dm) => {
            Um || (mm.discardPending(), Um = !0);
            const Bm = bm(Hm, dm, Am, Dm, performance.now());
            xm(Bm.yawRadPerSec, Bm.pitchRadPerSec);
            const Pm = mm.drainLookDelta();
            0 === Pm.RJ && 0 === Pm.QJ || (0, qH.k)(NH.ib.PadLook, IH.nd.Gyro, Pm.RJ, Pm.QJ, 0)
          },
          release: Am,
          uninstall: Am
        }
      },
      VH = () => {
        const mm = rH();
        return null !== mm && 0 !== (gH(mm) & IH.sd.PadSneakToggled)
      },
      WH = () => {
        const mm = (mm => {
          const Hm = mm => function() {
            return (0, QH.e)(), mm(...arguments)
          };
          return {
            primaryFireDown: Hm((mm => (uH(XH, IH.id.Down | (mm ? IH.id.Repeat : 0)), 0))),
            primaryFireUp: Hm((() => {
              eH(XH)
            })),
            altFireDown: Hm((() => (TH(tH), 0))),
            altFireUp: Hm((() => {
              eH(tH)
            })),
            jumpDown: Hm((() => {
              SH(ZH)
            })),
            specialActionDown: Hm((mm => {
              TH(JH[mm])
            })),
            specialActionUp: Hm((mm => {
              eH(JH[mm])
            })),
            reloadGun: Hm((() => {
              SH(CH)
            })),
            dropItem: Hm((mm => {
              uH(IH.kd.Drop, IH.id.Down | (mm ? IH.id.Stack : 0))
            })),
            swapCameraZoom: Hm((() => {
              SH(nH)
            })),
            zoom: Hm((mm => {
              mm ? TH(oH) : eH(oH)
            })),
            pickBlock: Hm((() => (SH(jH), yH(mm()))))
          }
        })(rH);
        let Hm = !1,
          Um = null;
        const dm = () => {
          var mm;
          null === (mm = Um) || void 0 === mm || mm(), Um = null
        };
        return {
          bodies: () => mm,
          look: EH(),
          move: (mm, Um) => {
            var xm;
            dm();
            const {
              bits: Am,
              flips: Dm
            } = (mm => {
              if (null === mm) return {
                bits: IH.md.Peek,
                flips: 0
              };
              const Hm = mm.sneakHeld ? IH.md.SneakHeld : 0;
              return "hold" === mm.mode ? {
                bits: Hm | IH.md.SneakHoldMode,
                flips: mm.sneakTogglePressed ? 1 : 0
              } : {
                bits: Hm,
                flips: mm.sneakPressed || mm.sneakTogglePressed ? 1 : 0
              }
            })(Um);
            null !== (xm = rH()) && void 0 !== xm && xm.padMove(mm.x, mm.y, mm.magnitude, mm.headingOffset, (mm => IH.md.Active | (mm.jumpHeld ? IH.md.JumpHeld : 0) | (mm.jumpPressed ? IH.md.JumpPressed : 0) | (mm.running ? IH.md.Running : 0) | (mm.sprintHeld ? IH.md.SprintHeld : 0))(mm) | Am, Dm) && (Hm = !0), (0, dH.i)(VH())
          },
          stopMoving: () => {
            var mm;
            Hm && (Hm = !(null !== (mm = rH()) && void 0 !== mm && mm.padMove(0, 0, 0, 0, 0, 0)), dm(), Um = (0, sH.z)((() => {
              dm(), (0, dH.i)(VH())
            })))
          },
          uninstall: dm,
          deviceChanged: mm => {
            var Um;
            "touch" === mm ? ((0, dH.i)(!1), null !== (Um = rH()) && void 0 !== Um && Um.padMove(0, 0, 0, 0, IH.md.EndToggle, 0) && (Hm = !1)) : "gamepad" === mm && (0, dH.i)(VH())
          },
          hasPlayer: () => null !== rH(),
          isPlayerDead: () => {
            var mm;
            return !1 === (null === (mm = rH()) || void 0 === mm ? void 0 : mm.localPlayerAlive())
          },
          isReplayMode: () => {
            const mm = rH();
            return null !== mm && 0 !== (gH(mm) & IH.sd.Replay)
          },
          isFreeCameraOn: () => {
            const mm = rH();
            return null !== mm && 0 !== (gH(mm) & IH.sd.FreeCam)
          },
          targetsBlock: () => yH(rH()),
          selectedSlotEmpty: () => {
            var mm;
            return !(null !== (mm = rH()) && void 0 !== mm && mm.items.held())
          },
          pickBlockAllowed: () => (0, RH.f)((mm => lH.c.get(mm))) && !!lH.c.get("canPickBlocks"),
          zoomAllowed: () => !!lH.c.get("canUseZoomKey"),
          scrollHotbar: mm => {
            uH(IH.kd.Hotbar, IH.id.Down | (mm > 0 ? IH.id.Next : 0))
          },
          hasFullInventory: pH.i,
          hasLobbyTab: () => (0, cH.b)({
            lobbyLeaderboardInfo: lH.c.get("lobbyLeaderboardInfo"),
            lobbyManage: lH.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var mm, Hm, Um, dm;
            const xm = rH();
            return {
              holdingGun: !1 !== (null === xm || void 0 === xm ? void 0 : xm.localPlayerAlive()) && "Gun" === (null === xm || void 0 === xm || null === (mm = xm.items.held()) || void 0 === mm || null === (Hm = mm.typeObj) || void 0 === Hm ? void 0 : Hm.type),
              customButtons: null !== (Um = lH.c.get("customButtons")) && void 0 !== Um ? Um : null,
              touchscreenActionButton: null !== (dm = lH.c.get("touchscreenActionButton")) && void 0 !== dm ? dm : null
            }
          },
          pressTouchButton: mm => {
            mm ? TH(zH) : eH(zH)
          }
        }
      },
      OH = () => {
        const mm = kH(WH()),
          Hm = (() => {
            let mm = null,
              Hm = !1,
              Um = !1;
            return Pm.c.register({
              name: "wheel",
              isActive: () => null !== tm(),
              peek: () => {
                const mm = tm();
                return mm && jm(mm) ? null : {
                  over: "gameplay",
                  stick: (0, Lm.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: dm => {
                var xm;
                const Am = tm();
                if (!Am) return;
                if (null !== (0, sm.b)([...Qm, ...null !== (xm = Am.keptOpenBy) && void 0 !== xm ? xm : []])) return void Am.close();
                const Fm = Am.openButton(),
                  hm = am(dm.frame, (0, Lm.h)().swapSticks),
                  bm = jm(Am) ? hm.move : hm.look;
                mm !== Am ? (mm = Am, Hm = !Zm(dm, Fm) || Math.hypot(bm.x, bm.y) >= Dm.G, Um = !1) : Um && (Um = !1, Zm(dm, Fm) && (Hm = !1)), Am.aim(bm);
                const km = (0, Bm.g)("menuConfirm"),
                  Rm = (0, Bm.g)("menuBack");
                return dm.wasPressed(Rm) ? (Pm.c.consumeButton(Rm), void Am.close()) : dm.wasPressed(km) || dm.wasPressed(Fm) ? (Pm.c.consumeButton(km), Pm.c.consumeButton(Fm), void Am.commit(!1)) : void(Hm && Zm(dm, Fm) && (Hm = !1, Am.commit(!0)))
              },
              onDeactivate: () => {
                Um = null !== mm && tm() === mm, Um || (mm = null, Hm = !1)
              }
            })
          })(),
          Um = null;
        return () => {
          mm(), Hm(), null === Um || void 0 === Um || Um()
        }
      }
  },
  44792: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(44798),
      xm = Um(43242);

    function Am(mm) {
      return {
        current: () => mm,
        watch: () => () => {}
      }
    }

    function Dm() {}
    const Bm = Object.freeze([0, 0, 0]),
      Pm = {
        states: {
          health: Am({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Am({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Am({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Am({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Am({}),
          creativeVisibility: Am({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Am(null),
          heldItemAim: Am({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Am(!1),
          gliderBoostFuel: Am(0),
          flight: Am({
            canFly: !1,
            flying: !1
          }),
          crafting: Am({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Am({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Am({}),
          fullInventory: Am(!1),
          crosshairTarget: Am({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Am(!0),
          freeCamera: Am({
            allowed: !1,
            movesFly: !1
          }),
          replay: Am(null),
          replayEdits: Am(null),
          replayRecorder: Am(xm.e),
          replayVideoExporting: Am(!1)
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
          selectHotbarSlot: Dm,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Dm,
          setInventoryOpen: Dm,
          changeIronChestPasskey: Dm,
          dragReplayCamera: Dm,
          applyTemporaryThirdPerson: Dm,
          holdEmoteWheel: Dm,
          recordFlyingMiddleText: Dm,
          focusCrafting: Dm,
          craftRecipe: () => ({
            gP: 0,
            ZP: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Dm,
          setShopOpen: Dm,
          buyShopItem: Dm,
          saveBedwarsQuickBuy: Dm,
          setLobbyPromoShown: Dm,
          lobbyManage: Dm,
          sendChatMessage: () => !1,
          ignorePlayer: Dm,
          reportPlayer: Dm,
          reportWorldCodeChat: Dm,
          requestDiscordReportKey: Dm,
          reportLobbyOrGame: Dm,
          playEmote: Dm,
          updateMyCosmetic: Dm,
          writeOnBoard: Dm,
          writeBook: Dm,
          writeNameTag: Dm,
          setCustomLobbyBlock: Dm,
          openIronChest: Dm,
          sendCodeCollab: Dm,
          clickCodeBlock: Dm,
          bindCustomButtonKeys: Dm,
          pressCustomButton: Dm,
          moveReplayFreecam: Dm,
          holdReplayFreecamVertical: Dm,
          respawn: Dm,
          wakeUp: Dm,
          requestLeaderboard: Dm,
          completeTask: Dm,
          setServerCookie: Dm,
          achievementRequest: Dm,
          answerUiRequest: Dm,
          chooseRewardedAd: Dm,
          answerCreatorPurchase: Dm,
          setCameraZoom: Dm,
          setFreeCameraMovesFly: Dm,
          setBlockHighlight: Dm,
          setCrosshairInteractPrompt: Dm,
          setLookSensitivity: Dm,
          replayAction: Dm,
          setReplayPlaying: Dm,
          seekReplay: Dm,
          setReplayCameraMode: Dm,
          syncReplayCameraMode: Dm,
          setReplayCameraKeyframe: Dm,
          moveReplayCameraKeyframe: Dm,
          deleteReplayCameraKeyframes: Dm,
          setReplayPlaybackMark: Dm,
          playReplayFromStart: Dm,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Dm,
          exportReplayVideo: Dm,
          toggleRecording: Dm,
          saveClip: Dm,
          setRecorderPrefs: Dm,
          setReplayViewerOpen: Dm
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dm.c,
          worldCodeAiGameState: () => dm.d
        },
        lookups: {
          localPos: () => Bm,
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
  44808: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      f: () => Am,
      j: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm) {
      dm === mm && (dm = null)
    }

    function Dm() {
      var mm;
      null === (mm = dm) || void 0 === mm || mm()
    }
  },
  44736: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => km,
      B: () => tm,
      D: () => cm,
      G: () => Qm,
      J: () => Zm,
      M: () => pm,
      N: () => Mm,
      R: () => lm,
      T: () => Xm,
      X: () => nm,
      bb: () => Tm,
      c: () => xm,
      cb: () => Nm,
      eb: () => Im,
      f: () => zm,
      g: () => om,
      hb: () => sm,
      j: () => Cm,
      kb: () => Km,
      l: () => am,
      n: () => Rm,
      p: () => jm,
      q: () => um,
      u: () => qm,
      y: () => Jm
    });
    var dm = Um(4680);
    const xm = {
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

    function Am(mm, Hm) {
      return !ArrayBuffer.isView(mm) || mm instanceof DataView ? Array.isArray(mm) ? mm.map((mm => Hm(mm))) : mm : Array.from(mm, (mm => Hm(mm)))
    }

    function Dm(mm) {
      if ("string" !== typeof mm) return mm;
      for (let Hm = 0; Hm < mm.length; Hm++) {
        const Um = mm.charCodeAt(Hm);
        if (Um >= 55296 && Um <= 57343) return Pm.decode(Bm.encode(mm))
      }
      return mm
    }
    const Bm = new TextEncoder,
      Pm = new TextDecoder;

    function Lm(mm) {
      return mm
    }
    let Fm;

    function hm(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Dm(mm.policy), Dm(mm.cP)]
    }

    function bm(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Am(mm.VA, Lm), Am(mm.pP, Lm)]
    }

    function am(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.BB), Dm(Hm.PB)];
      var Hm
    }

    function km(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.id, Hm.accepted];
      var Hm
    }

    function Rm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.Ad, Dm(Hm.Dd), Hm.Bd, Dm(Hm.Fd), Hm.Rd, Hm.ld, Hm.vL, Dm(Hm.XL), Dm(Hm.tL)];
      var Hm
    }

    function lm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.vP, Lm), Hm.XP];
      var Hm
    }

    function Im(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.FB, (mm => Dm(mm))), Dm(Hm.hB), Hm.bB];
      var Hm
    }

    function Nm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.OP, Lm), Dm(Hm.fP), Dm(Hm.GP), Hm.wP];
      var Hm
    }

    function sm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.Hx), Dm(Hm.Ux)];
      var Hm
    }

    function pm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.dL)];
      var Hm
    }

    function Mm(mm) {
      return Dm(mm)
    }

    function Km(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.CP), Dm(Hm.nP), Dm(Hm.policy), Dm(Hm.cP), Am(Hm.oP, (mm => Dm(mm)))];
      var Hm
    }

    function Qm(mm) {
      return hm(mm)
    }

    function qm(mm) {
      return hm(mm)
    }

    function cm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.LB)];
      var Hm
    }

    function Xm(mm) {
      return mm
    }

    function tm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.zP), Dm(Hm.JP)];
      var Hm
    }

    function jm(mm) {
      return Dm(mm)
    }

    function Zm(mm) {
      return bm(mm)
    }

    function Cm(mm) {
      return bm(mm)
    }

    function nm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.gh)];
      var Hm
    }

    function om(mm) {
      return (Fm ??= (0, dm.d)().map((mm => mm.name)), Fm).map((Hm => {
        return "string" === typeof(Um = mm[Hm]) ? Dm(Um) : Am(Um, Lm);
        var Um
      }))
    }

    function zm(mm) {
      return Dm(mm)
    }

    function Jm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.aB), Dm(Hm.kB)];
      var Hm
    }

    function um(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.JB), Hm.accepted, Hm.uB];
      var Hm
    }

    function Tm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.RB, Hm.lB, Hm.IB];
      var Hm
    }
  },
  44815: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      f: () => xm
    });
    const dm = ["creative", "useCreativeInventory"];

    function xm(mm) {
      return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
    }
  },
  43430: (mm, Hm, Um) => {
    function dm(mm) {
      return mm.includes("Leaf Bed")
    }

    function xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !dm(mm)
    }

    function Am(mm) {
      return mm.includes(" Strongbed")
    }

    function Dm(mm) {
      return dm(mm) || xm(mm) || Am(mm)
    }
    Um.d(Hm, {
      c: () => Dm,
      g: () => dm,
      k: () => Am,
      m: () => xm
    })
  },
  43426: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm
    });
    var dm = Um(43430),
      xm = Um(10466);
    let Am = null;

    function Dm() {
      if (null !== Am) return Am;
      const mm = [],
        Hm = [],
        Um = [],
        Dm = [];
      for (const Am of Object.keys(xm.q))(0, dm.g)(Am) ? mm.push(Am) : (0, dm.m)(Am) && Hm.push(Am), (0, dm.k)(Am) && Um.push(Am), (Am.includes(" Bed Head") || Am.includes(" Strongbed Head")) && Dm.push(Am);
      return Am = {
        leafBeds: mm,
        woolBeds: Hm,
        strongBeds: Um,
        beds: [...mm, ...Hm, ...Um],
        bedHeads: Dm
      }, Am
    }
    const Bm = {
      get leafBeds() {
        return Dm().leafBeds
      },
      get woolBeds() {
        return Dm().woolBeds
      },
      get strongBeds() {
        return Dm().strongBeds
      },
      get beds() {
        return Dm().beds
      },
      get bedHeads() {
        return Dm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43418: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => xm,
      h: () => Pm,
      j: () => Am,
      n: () => Lm,
      r: () => dm,
      u: () => Bm
    });
    let dm = function(mm) {
        return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
      }({}),
      xm = function(mm) {
        return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
      }({}),
      Am = function(mm) {
        return mm[mm.WOOD = 0] = "WOOD", mm[mm.IRON = 1] = "IRON", mm[mm.GOLD = 2] = "GOLD", mm[mm.DIAMOND = 3] = "DIAMOND", mm
      }({}),
      Dm = function(mm) {
        return mm[mm.YELLOW = 0] = "YELLOW", mm[mm.WHITE = 1] = "WHITE", mm[mm.RED = 2] = "RED", mm[mm.PURPLE = 3] = "PURPLE", mm[mm.PINK = 4] = "PINK", mm[mm.ORANGE = 5] = "ORANGE", mm[mm.MAGENTA = 6] = "MAGENTA", mm[mm.LIME = 7] = "LIME", mm[mm.LIGHT_GRAY = 8] = "LIGHT_GRAY", mm[mm.LIGHT_BLUE = 9] = "LIGHT_BLUE", mm[mm.GREEN = 10] = "GREEN", mm[mm.GRAY = 11] = "GRAY", mm[mm.CYAN = 12] = "CYAN", mm[mm.BROWN = 13] = "BROWN", mm[mm.BLUE = 14] = "BLUE", mm[mm.BLACK = 15] = "BLACK", mm
      }({}),
      Bm = function(mm) {
        return mm[mm.ROTATION_1 = 0] = "ROTATION_1", mm[mm.ROTATION_2 = 1] = "ROTATION_2", mm[mm.ROTATION_3 = 2] = "ROTATION_3", mm[mm.ROTATION_4 = 3] = "ROTATION_4", mm
      }({}),
      Pm = function(mm) {
        return mm[mm.KART = 0] = "KART", mm[mm.OFF_ROADER = 1] = "OFF_ROADER", mm[mm.CAR = 2] = "CAR", mm[mm.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", mm[mm.ARMORED_CAR = 4] = "ARMORED_CAR", mm[mm.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", mm[mm.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", mm[mm.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", mm
      }({});
    dm.DEFAULT, dm.BOAT, xm.SPEED, dm.GLIDER, Am.DIAMOND, dm.BALLOON, Dm.BLACK, dm.SLEEPING, Bm.ROTATION_4, dm.RIDING_MOB, dm.CAR, Pm.MOONSTONE_MINING_DRILL, dm.HOVERCRAFT;
    let Lm = function(mm) {
      return mm[mm.NORMAL = 0] = "NORMAL", mm[mm.GLIDING = 1] = "GLIDING", mm[mm.FLOATING = 2] = "FLOATING", mm
    }({})
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
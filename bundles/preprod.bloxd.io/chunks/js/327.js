export const id = 327;
export const ids = [327];
export const modules = {
  42641: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Ck,
      g: () => qk
    });
    var Qk = Gk(3951),
      hk = Gk(1905),
      ck = Gk(68),
      xk = Gk(42649),
      Hk = Gk(3929),
      Jk = Gk(1542),
      dk = Gk(2579),
      Zk = Gk(2548),
      jk = Gk(1913),
      Mk = Gk(1424),
      nk = Gk(42658),
      ek = Gk(1291),
      Xk = Gk.n(ek),
      Uk = Gk(1707),
      gk = Gk(1807),
      lk = Gk(1513),
      pk = Gk(1322);
    const qk = "SleepingOverlay";

    function Ck() {
      const {
        t: kk
      } = (0, Mk.F)(), [mk, Gk] = (0, ck.useState)(!1), [ek, Ck] = (0, ck.useState)(null), [Pk, Lk] = (0, ck.useState)(1), [ik, Ik] = (0, ck.useState)(!1), [Tk, vk] = (0, ck.useState)(!1), Sk = (0, ck.useRef)(0), uk = (0, ck.useRef)(!1), Dk = (0, ck.useRef)(!1), ak = (0, ck.useRef)(), wk = (0, ck.useRef)(null);

      function Ek() {
        const kk = null !== ek && void 0 !== ek ? ek : "Rested Speed";
        dk.gameBridge.send("wakeUp", Tk ? kk : null), wk.current = null, Gk(!1), Ck(null), Lk(1), Ik(!1), vk(!1)
      }

      function Yk() {
        return !ik && (Ek(), !0)
      }
      return (0, hk.h)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== wk.current && (wk.current = kk, kk === xk.o.SLEEPING ? (Dk.current || (Sk.current = dk.gameBridge.lookup("cameraZoom", null), Dk.current = !0), uk.current = !0, dk.gameBridge.send("setCameraZoom", 3), Gk(!0), Lk(function() {
          for (const kk of dk.gameBridge.lookup("blocksStandingOn", null)) {
            if (nk.d.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (nk.d.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (nk.d.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Dk.current = !1, Gk(!1), Ck(null), Lk(1)))
      })), (0, ck.useEffect)((() => () => {
        (0, Jk.y)(qk)
      }), []), (0, ck.useEffect)((() => {
        mk ? (0, Jk.C)(qk) : ((0, Jk.y)(qk), uk.current && (dk.gameBridge.send("setCameraZoom", Sk.current), uk.current = !1))
      }), [mk]), (0, lk.w)("overlay", ak, Yk, mk), (0, pk.jsx)(Qk.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: mk,
        timeout: 300,
        nodeRef: ak,
        unmountOnExit: !0,
        children: (0, pk.jsx)("div", {
          ref: ak,
          onClick: kk => {
            Yk() && kk.stopPropagation()
          },
          children: (0, pk.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pk.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Hk.h.map((mk => (0, pk.jsxs)(Rk, {
                restedEffect: mk,
                nJ: ek,
                setChosenRestedEffect: Ck,
                children: [(0, pk.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: mk
                    }]
                  }), Hk.f[mk].shortName]
                }), (0, pk.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(Hk.f[mk].description, {
                    time: Hk.f[mk].effectLevelDurations[Pk] / 6e4
                  })
                })]
              }, mk)))
            }), (0, pk.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pk.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pk.jsxs)(jk.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  Tk ? Ek() : (Ik(!0), (0, Uk.rb)((() => {
                    Ik(!1), vk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: ik,
                children: [!Tk && (0, pk.jsxs)(pk.Fragment, {
                  children: [(0, pk.jsx)(gk.c, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), Tk && kk("classicGame:wakeUp")]
              }), (0, pk.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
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
    const Rk = (0, ck.memo)((function(kk) {
      let {
        children: mk,
        restedEffect: Gk,
        nJ: Qk,
        setChosenRestedEffect: hk
      } = kk;
      return Gk === Qk ? (0, pk.jsx)(jk.k, {
        onClick: kk => {
          kk.stopPropagation()
        },
        children: mk
      }) : (0, pk.jsx)(jk.f, {
        onClick: kk => {
          hk(Gk), kk.stopPropagation()
        },
        children: mk
      })
    }))
  },
  43965: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startWasmPadGameplay: () => Am
    });
    var Qk = Gk(12970);
    var hk = Gk(27),
      ck = Gk(12857),
      xk = Gk(12867),
      Hk = Gk(12215),
      Jk = Gk(12247),
      dk = Gk(12231),
      Zk = Gk(12190);
    class jk {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(kk, mk, Gk) {
        const Qk = (0, Zk.m)(kk, mk.lookDeadzone);
        if (Math.hypot(Qk.x, Qk.y) < .9 || Math.abs(Qk.x) < Math.abs(Qk.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Gk);
        const hk = (ck = mk.lookSensitivityX, Math.min(1, 100 / ck));
        var ck;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Gk - this.fullTiltSinceMs - 250 * hk) / (200 * hk)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Mk = (kk, mk, Gk, Qk, hk) => {
        let ck = 1;
        return "boost" === Gk.lookCurve ? ck = kk.update(mk, Gk, hk) : kk.reset(),
          function(kk, mk) {
            let {
              yawBoost: Gk = 1,
              aiming: Qk = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const hk = (0, Zk.j)((0, Zk.m)(kk, mk.lookDeadzone), mk.lookCurve),
              ck = 220 * Math.PI / 180,
              xk = Qk ? mk.aimLookSensitivity / 100 : 1,
              Hk = mk.lookSensitivityX / 100 * xk,
              Jk = mk.lookSensitivityY / 100 * xk;
            return {
              yawRadPerSec: hk.x * ck * Hk * Gk * (mk.invertLookX ? -1 : 1),
              pitchRadPerSec: hk.y * ck * .7 * Jk * (mk.invertLookY ? -1 : 1)
            }
          }(mk, Gk, {
            yawBoost: ck,
            aiming: Qk
          })
      },
      nk = (kk, mk) => mk ? {
        move: kk.rightStick,
        look: kk.leftStick
      } : {
        move: kk.leftStick,
        look: kk.rightStick
      };
    var ek = Gk(1542),
      Xk = Gk(6585),
      Uk = Gk(42641),
      gk = Gk(2272),
      lk = Gk(1421),
      pk = Gk(12256),
      qk = Gk(12764),
      Ck = Gk(12884);
    const Rk = {
        emoteWheel: ck.f,
        quickChatWheel: qk.e,
        actionWheel: Ck.q
      },
      Pk = Object.keys(Rk),
      Lk = "dead",
      ik = kk => (0, ek.v)().includes(kk),
      Ik = [{
        isOpen: ck.h,
        openButton: () => (0, Hk.h)("emoteWheel"),
        aim: kk => {
          hk.l.Ij("emoteWheelPadAim", kk)
        },
        commit: kk => {
          hk.l.Ij("requestEmoteWheelPadCommit", kk)
        },
        close: () => {
          hk.l.Ij("requestEmoteWheelClose")
        }
      }, {
        isOpen: qk.e,
        openButton: () => (0, Hk.h)("chat"),
        aim: kk => {
          hk.l.Ij(qk.h, kk)
        },
        commit: kk => {
          hk.l.Ij(qk.m, kk)
        },
        close: () => {
          hk.l.Ij(qk.i)
        },
        keptOpenBy: [Lk]
      }, {
        isOpen: Ck.q,
        openButton: () => (0, Hk.h)("actionButton"),
        aim: kk => {
          hk.l.Ij(Ck.d, kk)
        },
        commit: kk => {
          hk.l.Ij(Ck.k, kk)
        },
        close: () => {
          hk.l.Ij(Ck.h)
        }
      }],
      Tk = () => {
        var kk;
        return null !== (kk = Ik.find((kk => kk.isOpen()))) && void 0 !== kk ? kk : null
      },
      vk = kk => (0, Hk.K)(kk.openButton()),
      Sk = (kk, mk) => !(0, Zk.G)(kk.frame.values, mk);
    var uk = Gk(19),
      Dk = Gk(2113),
      ak = Gk(6600),
      wk = Gk(12754),
      Ek = Gk(12254),
      Yk = Gk(1830),
      Ok = Gk(2216),
      Kk = Gk(12705),
      bk = Gk(12880),
      tk = Gk(2579),
      Bk = Gk(12805),
      Nk = Gk(12798),
      Wk = Gk(12760);
    class Vk {
      constructor() {
        this.lostAtMs = null
      }
      update(kk, mk) {
        return kk ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= mk, mk - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class zk {
      constructor(kk, mk) {
        this.press = kk, this.release = mk, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(kk, mk, Gk, Qk) {
        if (kk && null === this.downAtMs) return this.downAtMs = Gk, this.latched = Qk, void(this.token = this.press(Qk));
        null !== this.downAtMs && (this.latched ? kk && this.end() : !mk && Gk - this.downAtMs >= 40 && this.end())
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
        const kk = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(kk)
      }
    }
    const Ak = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      yk = kk => {
        let mk = null;
        const Gk = new Wk.b,
          Qk = () => {
            mk && (((kk, mk, Gk) => {
              switch (Gk.kind) {
                case "reload":
                  return void mk.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void mk.specialActionUp(Gk.action);
                case "customButton":
                  return void tk.gameBridge.send("pressCustomButton", {
                    id: Gk.id,
                    down: !1
                  });
                case "touchButton":
                  kk.pressTouchButton(!1)
              }
            })(kk, mk.bodies, mk.action), mk = null)
          },
          ck = (Gk, hk, ck, xk) => {
            Qk(), mk = {
              action: hk,
              bodies: Gk,
              heldBy: ck,
              atMs: xk
            }, ((kk, mk, Gk) => {
              switch (Gk.kind) {
                case "reload":
                  return mk.reloadGun(), void mk.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void mk.specialActionDown(Gk.action);
                case "customButton":
                  return void tk.gameBridge.send("pressCustomButton", {
                    id: Gk.id,
                    down: !0
                  });
                case "touchButton":
                  kk.pressTouchButton(!0)
              }
            })(kk, Gk, hk)
          };
        return {
          update: (xk, dk, jk, Mk) => {
            var nk;
            const ek = (0, Bk.i)(kk.contextActionInputs()),
              Xk = null !== (nk = ek[0]) && void 0 !== nk ? nk : Ak;
            (0, Nk.c)((0, Bk.d)(Xk) ? Xk : null);
            const Uk = (0, Bk.b)(ek);
            (0, Nk.f)(Uk);
            const gk = (0, Hk.h)("actionButton");
            if (Uk) {
              const kk = Gk.update(dk.wasPressed(gk), dk.isHeld(gk), jk, Mk);
              "tap" === kk ? ck(xk, Xk, [gk], jk) : "hold" === kk && (Jk.d.consumeButton(gk), hk.l.Ij(Ck.n, ek))
            } else Gk.release(), dk.wasPressed(gk) && ck(xk, Xk, [gk], jk);
            mk && jk - mk.atMs >= 40 && !mk.heldBy.some((kk => (0, Zk.G)(dk.frame.values, kk))) && Qk()
          },
          pressPicked: (kk, mk) => {
            ck(kk, mk, [(0, Hk.h)("menuConfirm"), (0, Hk.h)("actionButton")], performance.now())
          },
          release: () => {
            Gk.release(), Qk(), (0, Nk.c)(null), (0, Nk.f)(!1)
          }
        }
      };
    var Fk = Gk(12186);
    var fk = Gk(12812),
      rk = Gk(439),
      sk = Gk(4287),
      km = Gk(12240),
      mm = Gk(12966);
    class Gm {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(kk, mk) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = mk, this.graceEndsMs = mk + 500);
        const Gk = mk < this.graceEndsMs;
        return Gk && (kk.sneakPressed || kk.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, mk + 300))), kk.sneakHeld ? Gk && kk.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: kk.sneakHeld && !this.ignoringHeld,
          sneakPressed: kk.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: kk.sneakTogglePressed && !Gk
        }
      }
    }
    var Qm = Gk(12943),
      hm = Gk(12816),
      cm = Gk(12822),
      xm = Gk(12831);
    class Hm {
      constructor(kk) {
        this.bodies = kk, this.gesture = new Wk.b, this.zoomBodies = null
      }
      update(kk, mk, Gk, Qk, hk) {
        if (!hk) return this.release(), kk.wasPressed(mk);
        if (null !== this.zoomBodies) return kk.isHeld(mk) || this.endZoom(), !1;
        const ck = this.gesture.update(kk.wasPressed(mk), kk.isHeld(mk), Gk, Qk);
        return "hold" === ck && kk.isHeld(mk) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === ck
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var kk;
        null === (kk = this.zoomBodies) || void 0 === kk || kk.zoom(!1), this.zoomBodies = null
      }
    }
    var Jm = Gk(12708),
      dm = Gk(12772);
    const Zm = () => Jm.c[(0, dk.i)().tapHoldTime].wheelMs,
      jm = () => ((0, wk.d)(), (0, dm.d)("controllerMenuKey")),
      Mm = (kk, mk, Gk) => new zk((Gk => {
        const Qk = kk.bodies();
        return {
          bodies: Qk,
          press: mk(Qk, Gk)
        }
      }), (kk => {
        let {
          bodies: mk,
          press: Qk
        } = kk;
        Gk(mk, Qk)
      })),
      nm = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      em = kk => {
        const mk = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Gk = nm;
        const ck = new Gm,
          xk = hk.l.subscribe("appManagerUpdated|activeInputDevice", (mk => {
            kk.deviceChanged(mk)
          }));
        let jk = null,
          Mk = 0;
        const ek = () => {
          jk = null, (0, hm.d)(null)
        };
        let Ik = !1;
        const Tk = new Vk,
          vk = kk.look,
          Sk = new Wk.b,
          wk = new Wk.b,
          tk = yk(kk),
          Bk = hk.l.subscribe(Ck.p, (mk => {
            tk.pressPicked(kk.bodies(), mk)
          })),
          Nk = Mm(kk, ((kk, mk) => kk.primaryFireDown(!mk)), ((kk, mk) => {
            kk.primaryFireUp(mk)
          })),
          zk = Mm(kk, (kk => kk.altFireDown()), ((kk, mk) => {
            kk.altFireUp(mk)
          }));
        let Ak = !1,
          dm = -1 / 0,
          em = !1,
          Xm = !1;
        const Um = (0, Kk.c)(Zk.W),
          gm = (0, Kk.c)(Zk.W),
          lm = new Wk.b;
        let pm = !1;
        const qm = new Hm((() => kk.bodies())),
          Cm = () => {
            Um.reset(), gm.reset(), lm.release(), qm.release(), (0, xm.h)(!1), vk.release(), Nk.cancel(), (0, cm.d)(!1), zk.cancel(), tk.release(), Sk.release(), wk.release(), ek()
          },
          om = function() {
            let Qk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Cm(), em = !1, Qk || (Ak = !1, Gk = nm, Object.assign(mk, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), kk.stopMoving())
          };
        let Rm = !1;
        const Pm = function(Qk, xk, Jk) {
            let jk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Yk.g)()) return void(Rm || (Rm = !0, Ak = !1, kk.stopMoving()));
            Rm = !1;
            const Mk = (0, dk.i)(),
              nk = ((kk, mk) => {
                const Gk = (0, Zk.m)(kk, mk),
                  Qk = Math.min(1, Math.hypot(Gk.x, Gk.y));
                return {
                  magnitude: Qk,
                  speed: Math.min(1, Qk / .8),
                  headingOffset: 0 === Qk ? 0 : Math.atan2(Gk.x, -Gk.y),
                  x: Gk.x,
                  y: Gk.y
                }
              })(xk, Mk.moveDeadzone),
              ek = (0, Hk.h)("sprint");
            Gk = ((kk, mk) => {
              let {
                sprintPressed: Gk,
                magnitude: Qk,
                autoSprint: hk,
                nowMs: ck
              } = mk;
              const xk = Gk ? ck : kk.latchedAtMs,
                Hk = (kk => {
                  let {
                    running: mk,
                    magnitude: Gk,
                    sprintPressed: Qk,
                    autoSprint: hk
                  } = kk;
                  return !(Gk < .5) && (!!Qk || !!(hk && Gk >= .9) || mk)
                })({
                  running: kk.running,
                  magnitude: Qk,
                  sprintPressed: ck - xk <= 1e3,
                  autoSprint: hk
                });
              return {
                running: Hk,
                latchedAtMs: Hk ? -1 / 0 : xk
              }
            })(Gk, {
              sprintPressed: Qk.wasPressed(ek),
              magnitude: nk.magnitude,
              autoSprint: Mk.autoSprint,
              nowMs: Jk
            }), mk.running = Gk.running, mk.sprintHeld = Qk.isHeld(ek), mk.x = nk.x, mk.y = nk.y, mk.magnitude = nk.speed, mk.headingOffset = nk.headingOffset, nk.magnitude > 0 && (!Ak || Jk - dm >= 1e3) && (dm = Jk, hk.l.Ij("stickMoved")), Ak = nk.magnitude > 0;
            const Xk = (0, Hk.h)("jump");
            if (mk.jumpHeld = Qk.isHeld(Xk), mk.jumpPressed = Qk.wasPressed(Xk), mk.jumpPressed && kk.bodies().jumpDown(), jk) return void kk.move(mk, null);
            const Uk = (0, Hk.h)("sneak"),
              gk = ck.filter({
                sneakHeld: Qk.isHeld(Uk),
                sneakPressed: Qk.wasPressed(Uk),
                sneakTogglePressed: qm.update(Qk, (0, Hk.h)("sneakToggle"), Jk, Zm(), kk.zoomAllowed())
              }, Jk);
            kk.move(mk, {
              ...gk,
              mode: Mk.sneakMode
            })
          },
          Lm = (kk, mk) => {
            const Gk = (0, Hk.h)("chat");
            if ("off" === (0, dk.i)().quickChat) return void(kk.wasPressed(Gk) && (Jk.d.consumeButton(Gk), hk.l.Ij(fk.c)));
            const Qk = Sk.update(kk.wasPressed(Gk), kk.isHeld(Gk), mk, Zm());
            "tap" === Qk || "hold" === Qk && null === (0, Ok.c)() ? hk.l.Ij(fk.c) : "hold" === Qk && (Jk.d.consumeButton(Gk), hk.l.Ij(qk.n))
          },
          im = (mk, Gk) => {
            ((kk, mk) => {
              const Gk = (0, bk.d)(),
                Qk = (0, Hk.h)("emoteWheel");
              if ("wheel" === (0, dk.i)().emoteButton) return kk.wasPressed(Qk) && (Jk.d.consumeButton(Qk), hk.l.Ij("requestEmoteWheelPadOpen", !0)), (0, bk.d)() !== Gk;
              const ck = wk.update(kk.wasPressed(Qk), kk.isHeld(Qk), mk, Zm());
              return "tap" === ck ? hk.l.Ij("requestEmoteRepeatLast") : "hold" === ck && (Jk.d.consumeButton(Qk), hk.l.Ij("requestEmoteWheelPadOpen", !1)), (0, bk.d)() !== Gk
            })(mk, Gk) || Lm(mk, Gk), mk.wasPressed((0, Hk.h)("inventory")) && (Jk.d.consumeButton((0, Hk.h)("inventory")), (0, Dk.J)(jm(), "inventory", kk.hasFullInventory())), mk.wasPressed((0, Hk.h)("pause")) && (Jk.d.consumeButton((0, Hk.h)("pause")), (0, ak.d)(jm())), mk.wasPressed((0, Hk.h)("leaderboard")) && !(0, Xk.d)() && (Jk.d.consumeButton((0, Hk.h)("leaderboard")), ((kk, mk) => {
              if ("shop" === (0, km.d)()) return hk.l.Ij(mm.l), void(0, Dk.M)(kk, rk.p.SHOP, !0);
              (0, Dk.P)(kk, mk, (0, sk.x)())
            })(jm(), kk.hasLobbyTab()))
          },
          Im = (mk, Gk) => {
            const Qk = kk.bodies();
            ((mk, Gk) => {
              const Qk = (0, Hk.h)("attack"),
                hk = mk.wasPressed(Qk);
              hk && !Nk.isLatched() && (Ik = kk.targetsBlock()), Nk.update(hk, mk.isHeld(Qk), Gk, "toggle" === (0, dk.i)().attackMode), Nk.isLatched() && Ik ? Tk.update(kk.targetsBlock(), Gk) && Nk.unlatch() : Tk.reset(), (0, cm.d)(Nk.isLatched())
            })(mk, Gk), zk.update(mk.wasPressed((0, Hk.h)("use")), mk.isHeld((0, Hk.h)("use")), Gk, !1), Um.update(mk.isHeld((0, Hk.h)("hotbarPrevious")), Gk) && kk.scrollHotbar(-1), gm.update(mk.isHeld((0, Hk.h)("hotbarNext")), Gk) && kk.scrollHotbar(1), ((mk, Gk, Qk) => {
              const hk = (0, Hk.h)("perspective"),
                ck = (0, Hk.h)("pickBlock"),
                xk = kk.pickBlockAllowed();
              (0, xm.h)(xk && !pm && kk.targetsBlock());
              const Jk = () => {
                Gk.pickBlock() && (pm = !0, (0, xm.h)(!1))
              };
              if (!xk || ck !== hk) return lm.release(), mk.wasPressed(hk) && Gk.swapCameraZoom(), void(xk && mk.wasPressed(ck) && Jk());
              const dk = lm.update(mk.wasPressed(ck), mk.isHeld(ck), Qk, Zm());
              "tap" === dk ? Jk() : "hold" === dk && Gk.swapCameraZoom()
            })(mk, Qk, Gk), ((mk, Gk, Qk) => {
              const hk = (0, Hk.h)("drop");
              if (mk.wasPressed(hk)) {
                Gk.dropItem(!1);
                const kk = (0, dk.i)();
                "off" !== kk.buttonRepeat && (jk = Qk, Mk = Jm.c[kk.tapHoldTime].dropStackMs, (0, hm.d)(Mk))
              }
              null !== jk && (!mk.isHeld(hk) || kk.selectedSlotEmpty() ? ek() : Qk - jk >= Mk && (ek(), Gk.dropItem(!0)))
            })(mk, Qk, Gk), tk.update(Qk, mk, Gk, Zm()), im(mk, Gk)
          },
          Tm = Jk.d.register({
            name: "gameplay",
            isActive: () => {
              const mk = Ak && "keyboardMouse" === uk.b.get("activeInputDevice") && !(0, Ek.H)(),
                Gk = (0, Ek.l)() ? [Lk] : [];
              return ((0, Ek.l)() || mk) && (0, pk.i)(Gk) && kk.hasPlayer()
            },
            onFrame: kk => {
              const mk = performance.now(),
                Gk = (0, dk.i)(),
                hk = ((kk, mk) => mk ? {
                  ...kk,
                  isHeld: Gk => Gk !== mk && kk.isHeld(Gk),
                  wasPressed: Gk => Gk !== mk && kk.wasPressed(Gk),
                  wasReleased: Gk => Gk !== mk && kk.wasReleased(Gk),
                  value: Gk => Gk === mk ? 0 : kk.value(Gk)
                } : kk)(kk, ((kk, mk, Gk) => Gk && kk.gyroAiming && "button" === kk.gyroActivation && kk.gyroButton !== mk ? kk.gyroButton : null)(Gk, (0, Hk.h)("pause"), (0, Qk.c)().isSupported())),
                xk = nk(hk, Gk.swapSticks);
              return (0, Ek.l)() ? (em = !1, (0, pk.i)() ? (Xm = !1, vk.update(xk.look, Gk, hk.isHeld((0, Hk.h)("use"))), Pm(hk, xk.move, mk), void Im(hk, mk)) : (Xm || (Xm = !0, ck.lostToPadScreen(), om()), void Lm(hk, mk))) : (em || (Cm(), em = !0), void Pm(hk, xk.move, mk))
            },
            onDeactivate: kk => {
              (0, Ek.l)() && ck.lostToPadScreen(), om(kk)
            },
            onPeekFrame: mk => {
              (0, Ek.l)() && (0, pk.i)(Pk) && kk.hasPlayer() ? Pm(mk, nk(mk, (0, dk.i)().swapSticks).move, performance.now(), !0) : om()
            }
          }),
          Sm = (kk => {
            const mk = [(0, pk.l)(Lk, (() => kk.hasPlayer() && kk.isPlayerDead())), (0, pk.l)("sleeping", (() => ik(Uk.g))), (0, pk.l)("turnstile", (() => ik(lk.g))), (0, pk.l)("videoAd", gk.i), (0, pk.l)("replay", (() => (0, Xk.d)() || kk.isReplayMode())), (0, pk.l)("freeCamera", (() => kk.isFreeCameraOn())), ...Object.entries(Rk).map((kk => {
              let [mk, Gk] = kk;
              return (0, pk.l)(mk, Gk)
            }))];
            return () => {
              for (const kk of mk) kk()
            }
          })(kk),
          um = (() => {
            const kk = hk.l.subscribe(Fk.c, (kk => {
              !kk && (0, Ek.l)() && "inGame" === uk.b.get("gameState") && hk.l.Ij("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              hk.l.unsubscribe(kk)
            }
          })();
        return () => {
          om(), kk.uninstall(), (0, Qm.g)(!1), (0, xm.h)(!1), hk.l.unsubscribe(xk), hk.l.unsubscribe(Bk), Tm(), Sm(), um(), vk.uninstall()
        }
      };
    var Xm = Gk(2600),
      Um = Gk(43969),
      gm = Gk(7791),
      lm = Gk(7773),
      pm = Gk(43971),
      qm = Gk(41787),
      Cm = Gk(7801),
      om = Gk(44048),
      Rm = Gk(4216),
      Pm = Gk(4316);
    const Lm = kk => {
        const mk = Cm.d.indexOf(kk);
        if (mk < 0) throw new Error(`No core action "${kk}"`);
        return mk
      },
      im = Lm("primary-fire"),
      Im = Lm("alt-fire"),
      Tm = Lm("mid-fire"),
      Sm = Lm("jump"),
      um = Lm("ReloadGun"),
      Dm = Lm("SwapCameraZoom"),
      am = Lm("Zoom"),
      wm = Lm("TouchAction1"),
      Em = {
        SpecialAction1: Lm("SpecialAction1"),
        SpecialAction2: Lm("SpecialAction2")
      },
      Ym = (kk, mk) => {
        (0, Rm.k)(gm.T.PadAction, kk, 0, 0, (0, Rm.g)(mk, performance.now()))
      },
      Om = kk => {
        Ym(kk, Um.sd.Down)
      },
      Km = kk => {
        Ym(kk, 0)
      },
      bm = kk => {
        Om(kk), Km(kk)
      },
      tm = () => {
        const kk = (0, qm.i)();
        return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
      },
      Bm = kk => Um.r.playerFlags(kk.api.apiView, 0),
      Nm = kk => null !== kk && Um.r.targetBlockId(kk.api.apiView, 0) !== Um.bd,
      Wm = () => {
        const kk = (0, Qk.c)(),
          mk = new jk;
        let Gk = !1;
        const hk = (kk, mk) => {
            (0, Rm.k)(gm.T.PadLook, Um.yd.Rate, kk, mk, 0)
          },
          ck = () => {
            Gk = !1, mk.reset(), hk(0, 0)
          };
        return {
          update: (Qk, ck, xk) => {
            Gk || (kk.discardPending(), Gk = !0);
            const Hk = Mk(mk, Qk, ck, xk, performance.now());
            hk(Hk.yawRadPerSec, Hk.pitchRadPerSec);
            const Jk = kk.drainLookDelta();
            0 === Jk.mY && 0 === Jk.ZY || (0, Rm.k)(gm.T.PadLook, Um.yd.Gyro, Jk.mY, Jk.ZY, 0)
          },
          release: ck,
          uninstall: ck
        }
      },
      Vm = () => {
        const kk = tm();
        return null !== kk && 0 !== (Bm(kk) & Um.Dd.PadSneakToggled)
      },
      zm = () => {
        const kk = (kk => {
          const mk = kk => function() {
            return (0, om.b)(), kk(...arguments)
          };
          return {
            primaryFireDown: mk((kk => (Ym(im, Um.sd.Down | (kk ? Um.sd.Repeat : 0)), 0))),
            primaryFireUp: mk((() => {
              Km(im)
            })),
            altFireDown: mk((() => (Om(Im), 0))),
            altFireUp: mk((() => {
              Km(Im)
            })),
            jumpDown: mk((() => {
              bm(Sm)
            })),
            specialActionDown: mk((kk => {
              Om(Em[kk])
            })),
            specialActionUp: mk((kk => {
              Km(Em[kk])
            })),
            reloadGun: mk((() => {
              bm(um)
            })),
            dropItem: mk((kk => {
              Ym(Um.vd.Drop, Um.sd.Down | (kk ? Um.sd.Stack : 0))
            })),
            swapCameraZoom: mk((() => {
              bm(Dm)
            })),
            zoom: mk((kk => {
              kk ? Om(am) : Km(am)
            })),
            pickBlock: mk((() => (bm(Tm), Nm(kk()))))
          }
        })(tm);
        let mk = !1,
          Gk = null;
        const Qk = () => {
          var kk;
          null === (kk = Gk) || void 0 === kk || kk(), Gk = null
        };
        return {
          bodies: () => kk,
          look: Wm(),
          move: (kk, Gk) => {
            var hk;
            Qk();
            const {
              bits: ck,
              flips: xk
            } = (kk => {
              if (null === kk) return {
                bits: Um.wd.Peek,
                flips: 0
              };
              const mk = kk.sneakHeld ? Um.wd.SneakHeld : 0;
              return "hold" === kk.mode ? {
                bits: mk | Um.wd.SneakHoldMode,
                flips: kk.sneakTogglePressed ? 1 : 0
              } : {
                bits: mk,
                flips: kk.sneakPressed || kk.sneakTogglePressed ? 1 : 0
              }
            })(Gk);
            null !== (hk = tm()) && void 0 !== hk && hk.padMove(kk.x, kk.y, kk.magnitude, kk.headingOffset, (kk => Um.wd.Active | (kk.jumpHeld ? Um.wd.JumpHeld : 0) | (kk.jumpPressed ? Um.wd.JumpPressed : 0) | (kk.running ? Um.wd.Running : 0) | (kk.sprintHeld ? Um.wd.SprintHeld : 0))(kk) | ck, xk) && (mk = !0), (0, Qm.g)(Vm())
          },
          stopMoving: () => {
            var kk;
            mk && (mk = !(null !== (kk = tm()) && void 0 !== kk && kk.padMove(0, 0, 0, 0, 0, 0)), Qk(), Gk = (0, lm.x)((() => {
              Qk(), (0, Qm.g)(Vm())
            })))
          },
          uninstall: Qk,
          deviceChanged: kk => {
            var Gk;
            "touch" === kk ? ((0, Qm.g)(!1), null !== (Gk = tm()) && void 0 !== Gk && Gk.padMove(0, 0, 0, 0, Um.wd.EndToggle, 0) && (mk = !1)) : "gamepad" === kk && (0, Qm.g)(Vm())
          },
          hasPlayer: () => null !== tm(),
          isPlayerDead: () => {
            var kk;
            return !1 === (null === (kk = tm()) || void 0 === kk ? void 0 : kk.localPlayerAlive())
          },
          isReplayMode: () => {
            const kk = tm();
            return null !== kk && 0 !== (Bm(kk) & Um.Dd.Replay)
          },
          isFreeCameraOn: () => {
            const kk = tm();
            return null !== kk && 0 !== (Bm(kk) & Um.Dd.FreeCam)
          },
          targetsBlock: () => Nm(tm()),
          selectedSlotEmpty: () => {
            var kk;
            return !(null !== (kk = tm()) && void 0 !== kk && kk.items.held())
          },
          pickBlockAllowed: () => !!Xm.c.get("creative") && !!Xm.c.get("canPickBlocks"),
          zoomAllowed: () => !!Xm.c.get("canUseZoomKey"),
          scrollHotbar: kk => {
            Ym(Um.vd.Hotbar, Um.sd.Down | (kk > 0 ? Um.sd.Next : 0))
          },
          hasFullInventory: pm.f,
          hasLobbyTab: () => (0, Pm.c)({
            lobbyLeaderboardInfo: Xm.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Xm.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var kk, mk, Gk, Qk;
            const hk = tm();
            return {
              holdingGun: !1 !== (null === hk || void 0 === hk ? void 0 : hk.localPlayerAlive()) && "Gun" === (null === hk || void 0 === hk || null === (kk = hk.items.held()) || void 0 === kk || null === (mk = kk.typeObj) || void 0 === mk ? void 0 : mk.type),
              customButtons: null !== (Gk = Xm.c.get("customButtons")) && void 0 !== Gk ? Gk : null,
              touchscreenActionButton: null !== (Qk = Xm.c.get("touchscreenActionButton")) && void 0 !== Qk ? Qk : null
            }
          },
          pressTouchButton: kk => {
            kk ? Om(wm) : Km(wm)
          }
        }
      },
      Am = () => {
        const kk = em(zm()),
          mk = (() => {
            let kk = null,
              mk = !1,
              Gk = !1;
            return Jk.d.register({
              name: "wheel",
              isActive: () => null !== Tk(),
              peek: () => {
                const kk = Tk();
                return kk && vk(kk) ? null : {
                  over: "gameplay",
                  stick: (0, dk.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Qk => {
                var hk;
                const ck = Tk();
                if (!ck) return;
                if (null !== (0, pk.e)([...Pk, ...null !== (hk = ck.keptOpenBy) && void 0 !== hk ? hk : []])) return void ck.close();
                const Zk = ck.openButton(),
                  jk = nk(Qk.frame, (0, dk.i)().swapSticks),
                  Mk = vk(ck) ? jk.move : jk.look;
                kk !== ck ? (kk = ck, mk = !Sk(Qk, Zk) || Math.hypot(Mk.x, Mk.y) >= xk.A, Gk = !1) : Gk && (Gk = !1, Sk(Qk, Zk) && (mk = !1)), ck.aim(Mk);
                const ek = (0, Hk.h)("menuConfirm"),
                  Xk = (0, Hk.h)("menuBack");
                return Qk.wasPressed(Xk) ? (Jk.d.consumeButton(Xk), void ck.close()) : Qk.wasPressed(ek) || Qk.wasPressed(Zk) ? (Jk.d.consumeButton(ek), Jk.d.consumeButton(Zk), void ck.commit(!1)) : void(mk && Sk(Qk, Zk) && (mk = !1, ck.commit(!0)))
              },
              onDeactivate: () => {
                Gk = null !== kk && Tk() === kk, Gk || (kk = null, mk = !1)
              }
            })
          })(),
          Gk = null;
        return () => {
          kk(), mk(), null === Gk || void 0 === Gk || Gk()
        }
      }
  },
  44048: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      f: () => ck,
      j: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk) {
      Qk === kk && (Qk = null)
    }

    function xk() {
      var kk;
      null === (kk = Qk) || void 0 === kk || kk()
    }
  },
  43975: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Sk,
      C: () => qk,
      F: () => Ck,
      J: () => Uk,
      L: () => Ik,
      O: () => Dk,
      P: () => ek,
      R: () => Ok,
      V: () => lk,
      Z: () => gk,
      b: () => hk,
      bb: () => pk,
      d: () => wk,
      db: () => Rk,
      g: () => ak,
      i: () => uk,
      j: () => nk,
      k: () => Xk,
      o: () => vk,
      q: () => Yk,
      r: () => Lk,
      u: () => Ek,
      v: () => Tk,
      x: () => ik,
      z: () => Pk
    });
    var Qk = Gk(3876);
    const hk = {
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

    function ck(kk, mk) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => mk(kk))) : kk : Array.from(kk, (kk => mk(kk)))
    }

    function xk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let mk = 0; mk < kk.length; mk++) {
        const Gk = kk.charCodeAt(mk);
        if (Gk >= 55296 && Gk <= 57343) return Jk.decode(Hk.encode(kk))
      }
      return kk
    }
    const Hk = new TextEncoder,
      Jk = new TextDecoder;

    function dk(kk) {
      return kk
    }
    let Zk;

    function jk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [xk(kk.policy), xk(kk.fH)]
    }

    function Mk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [ck(kk.am, dk), ck(kk.IH, dk)]
    }

    function nk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ej), xk(mk.Xj)];
      var mk
    }

    function ek(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.id, mk.accepted];
      var mk
    }

    function Xk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.Am, xk(mk.ym), mk.Fm, xk(mk.sm), mk.QG, mk.hG, mk.lj, xk(mk.pj), xk(mk.qj)];
      var mk
    }

    function Uk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.TH, dk), mk.vH];
      var mk
    }

    function gk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.Zj, (kk => xk(kk))), xk(mk.jj), mk.Mj];
      var mk
    }

    function lk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.DJ, dk), xk(mk.aJ), xk(mk.wJ), mk.EJ];
      var mk
    }

    function pk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.Vk), xk(mk.zk)];
      var mk
    }

    function qk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ij)];
      var mk
    }

    function Ck(kk) {
      return xk(kk)
    }

    function Rk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.rH), xk(mk.sH), xk(mk.policy), xk(mk.fH), ck(mk.kJ, (kk => xk(kk)))];
      var mk
    }

    function Pk(kk) {
      return jk(kk)
    }

    function Lk(kk) {
      return jk(kk)
    }

    function ik(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.Yx)];
      var mk
    }

    function Ik(kk) {
      return kk
    }

    function Tk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ZH), xk(mk.jH)];
      var mk
    }

    function vk(kk) {
      return xk(kk)
    }

    function Sk(kk) {
      return Mk(kk)
    }

    function uk(kk) {
      return Mk(kk)
    }

    function Dk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.nJ)];
      var mk
    }

    function ak(kk) {
      return (Zk ??= (0, Qk.g)().map((kk => kk.name)), Zk).map((mk => {
        return "string" === typeof(Gk = kk[mk]) ? xk(Gk) : ck(Gk, dk);
        var Gk
      }))
    }

    function wk(kk) {
      return xk(kk)
    }

    function Ek(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.YJ), xk(mk.OJ)];
      var mk
    }

    function Yk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.VH), mk.accepted, mk.zH];
      var mk
    }

    function Ok(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.RH, mk.PH, mk.iH];
      var mk
    }
  },
  42663: (kk, mk, Gk) => {
    function Qk(kk) {
      return kk.includes("Leaf Bed")
    }

    function hk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Qk(kk)
    }

    function ck(kk) {
      return kk.includes(" Strongbed")
    }

    function xk(kk) {
      return Qk(kk) || hk(kk) || ck(kk)
    }
    Gk.d(mk, {
      d: () => xk,
      e: () => Qk,
      h: () => ck,
      j: () => hk
    })
  },
  42658: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(42663),
      hk = Gk(9761);
    let ck = null;

    function xk() {
      if (null !== ck) return ck;
      const kk = [],
        mk = [],
        Gk = [],
        xk = [];
      for (const ck of Object.keys(hk.j))(0, Qk.e)(ck) ? kk.push(ck) : (0, Qk.j)(ck) && mk.push(ck), (0, Qk.h)(ck) && Gk.push(ck), (ck.includes(" Bed Head") || ck.includes(" Strongbed Head")) && xk.push(ck);
      return ck = {
        leafBeds: kk,
        woolBeds: mk,
        strongBeds: Gk,
        beds: [...kk, ...mk, ...Gk],
        bedHeads: xk
      }, ck
    }
    const Hk = {
      get leafBeds() {
        return xk().leafBeds
      },
      get woolBeds() {
        return xk().woolBeds
      },
      get strongBeds() {
        return xk().strongBeds
      },
      get beds() {
        return xk().beds
      },
      get bedHeads() {
        return xk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42649: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      d: () => hk,
      h: () => Jk,
      j: () => ck,
      l: () => dk,
      o: () => Qk,
      r: () => Hk
    });
    let Qk = function(kk) {
        return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
      }({}),
      hk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
      }({}),
      ck = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
      }({}),
      xk = function(kk) {
        return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", kk[kk.LIGHT_BLUE = 9] = "LIGHT_BLUE", kk[kk.GREEN = 10] = "GREEN", kk[kk.GRAY = 11] = "GRAY", kk[kk.CYAN = 12] = "CYAN", kk[kk.BROWN = 13] = "BROWN", kk[kk.BLUE = 14] = "BLUE", kk[kk.BLACK = 15] = "BLACK", kk
      }({}),
      Hk = function(kk) {
        return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
      }({}),
      Jk = function(kk) {
        return kk[kk.KART = 0] = "KART", kk[kk.OFF_ROADER = 1] = "OFF_ROADER", kk[kk.CAR = 2] = "CAR", kk[kk.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", kk[kk.ARMORED_CAR = 4] = "ARMORED_CAR", kk[kk.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", kk[kk.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", kk[kk.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", kk
      }({});
    Qk.DEFAULT, Qk.BOAT, hk.SPEED, Qk.GLIDER, ck.DIAMOND, Qk.BALLOON, xk.BLACK, Qk.SLEEPING, Hk.ROTATION_4, Qk.RIDING_MOB, Qk.CAR, Jk.MOONSTONE_MINING_DRILL, Qk.HOVERCRAFT;
    let dk = function(kk) {
      return kk[kk.NORMAL = 0] = "NORMAL", kk[kk.GLIDING = 1] = "GLIDING", kk[kk.FLOATING = 2] = "FLOATING", kk
    }({})
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
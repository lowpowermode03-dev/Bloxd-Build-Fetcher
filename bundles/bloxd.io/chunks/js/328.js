export const id = 328;
export const ids = [328];
export const modules = {
  42693: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Qt,
      i: () => Xt
    });
    var kt = Bt(3885),
      St = Bt(1895),
      Nt = Bt(69),
      gt = Bt(42701),
      Lt = Bt(3850),
      Yt = Bt(1582),
      Dt = Bt(2571),
      dt = Bt(2532),
      xt = Bt(1902),
      nt = Bt(1452),
      Ut = Bt(42705),
      Mt = Bt(1313),
      it = Bt.n(Mt),
      Wt = Bt(1745),
      ft = Bt(1815),
      Kt = Bt(1559),
      Zt = Bt(1338);
    const Xt = "SleepingOverlay";

    function Qt() {
      const {
        t: tt
      } = (0, nt.B)(), [rt, Bt] = (0, Nt.useState)(!1), [Mt, Qt] = (0, Nt.useState)(null), [ht, Ot] = (0, Nt.useState)(1), [jt, Pt] = (0, Nt.useState)(!1), [ct, bt] = (0, Nt.useState)(!1), mt = (0, Nt.useRef)(0), yt = (0, Nt.useRef)(!1), Ft = (0, Nt.useRef)(!1), pt = (0, Nt.useRef)(), st = (0, Nt.useRef)(null);

      function Ct() {
        const tt = null !== Mt && void 0 !== Mt ? Mt : "Rested Speed";
        Dt.gameBridge.send("wakeUp", ct ? tt : null), st.current = null, Bt(!1), Qt(null), Ot(1), Pt(!1), bt(!1)
      }

      function Vt() {
        return !jt && (Ct(), !0)
      }
      return (0, St.e)("PlayerPhysicsTypeUpdate", (tt => {
        tt !== st.current && (st.current = tt, tt === gt.n.SLEEPING ? (Ft.current || (mt.current = Dt.gameBridge.lookup("cameraZoom", null), Ft.current = !0), yt.current = !0, Dt.gameBridge.send("setCameraZoom", 3), Bt(!0), Ot(function() {
          for (const tt of Dt.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ut.c.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
            if (Ut.c.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
            if (Ut.c.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
          }
          return 1
        }())) : (Ft.current = !1, Bt(!1), Qt(null), Ot(1)))
      })), (0, Nt.useEffect)((() => () => {
        (0, Yt.z)(Xt)
      }), []), (0, Nt.useEffect)((() => {
        rt ? (0, Yt.A)(Xt) : ((0, Yt.z)(Xt), yt.current && (Dt.gameBridge.send("setCameraZoom", mt.current), yt.current = !1))
      }), [rt]), (0, Kt.z)("overlay", pt, Vt, rt), (0, Zt.jsx)(kt.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: rt,
        timeout: 300,
        nodeRef: pt,
        unmountOnExit: !0,
        children: (0, Zt.jsx)("div", {
          ref: pt,
          onClick: tt => {
            Vt() && tt.stopPropagation()
          },
          children: (0, Zt.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Zt.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Lt.k.map((rt => (0, Zt.jsxs)(wt, {
                restedEffect: rt,
                kx: Mt,
                setChosenRestedEffect: Qt,
                children: [(0, Zt.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: rt
                    }]
                  }), Lt.h[rt].shortName]
                }), (0, Zt.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: tt(Lt.h[rt].description, {
                    time: Lt.h[rt].effectLevelDurations[ht] / 6e4
                  })
                })]
              }, rt)))
            }), (0, Zt.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Zt.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Zt.jsxs)(xt.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: tt => {
                  ct ? Ct() : (Pt(!0), (0, Wt.kb)((() => {
                    Pt(!1), bt(!0)
                  }), !0)), tt.stopPropagation()
                },
                loading: jt,
                children: [!ct && (0, Zt.jsxs)(Zt.Fragment, {
                  children: [(0, Zt.jsx)(ft.b, {
                    name: "film"
                  }), " ", tt("classicGame:watchAdToGetRestedPerk")]
                }), ct && tt("classicGame:wakeUp")]
              }), (0, Zt.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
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
    const wt = (0, Nt.memo)((function(tt) {
      let {
        children: rt,
        restedEffect: Bt,
        kx: kt,
        setChosenRestedEffect: St
      } = tt;
      return Bt === kt ? (0, Zt.jsx)(xt.l, {
        onClick: tt => {
          tt.stopPropagation()
        },
        children: rt
      }) : (0, Zt.jsx)(xt.j, {
        onClick: tt => {
          St(Bt), tt.stopPropagation()
        },
        children: rt
      })
    }))
  },
  43974: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startWasmPadGameplay: () => Hr
    });
    var kt = Bt(13290);
    var St = Bt(19),
      Nt = Bt(13172),
      gt = Bt(13185),
      Lt = Bt(12521),
      Yt = Bt(12548),
      Dt = Bt(12525),
      dt = Bt(12495);
    class xt {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(tt, rt, Bt) {
        const kt = (0, dt.n)(tt, rt.lookDeadzone);
        if (Math.hypot(kt.x, kt.y) < .9 || Math.abs(kt.x) < Math.abs(kt.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Bt);
        const St = (Nt = rt.lookSensitivityX, Math.min(1, 100 / Nt));
        var Nt;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Bt - this.fullTiltSinceMs - 250 * St) / (200 * St)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const nt = (tt, rt, Bt, kt, St) => {
        let Nt = 1;
        return "boost" === Bt.lookCurve ? Nt = tt.update(rt, Bt, St) : tt.reset(),
          function(tt, rt) {
            let {
              yawBoost: Bt = 1,
              aiming: kt = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const St = (0, dt.k)((0, dt.n)(tt, rt.lookDeadzone), rt.lookCurve),
              Nt = 220 * Math.PI / 180,
              gt = kt ? rt.aimLookSensitivity / 100 : 1,
              Lt = rt.lookSensitivityX / 100 * gt,
              Yt = rt.lookSensitivityY / 100 * gt;
            return {
              yawRadPerSec: St.x * Nt * Lt * Bt * (rt.invertLookX ? -1 : 1),
              pitchRadPerSec: St.y * Nt * .7 * Yt * (rt.invertLookY ? -1 : 1)
            }
          }(rt, Bt, {
            yawBoost: Nt,
            aiming: kt
          })
      },
      Ut = (tt, rt) => rt ? {
        move: tt.rightStick,
        look: tt.leftStick
      } : {
        move: tt.leftStick,
        look: tt.rightStick
      };
    var Mt = Bt(1582),
      it = Bt(6732),
      Wt = Bt(42693),
      ft = Bt(2304),
      Kt = Bt(1446),
      Zt = Bt(12557),
      Xt = Bt(13059),
      Qt = Bt(13202);
    const wt = {
        emoteWheel: Nt.g,
        quickChatWheel: Xt.b,
        actionWheel: Qt.l
      },
      ht = Object.keys(wt),
      Ot = "dead",
      jt = tt => (0, Mt.v)().includes(tt),
      Pt = [{
        isOpen: Nt.k,
        openButton: () => (0, Lt.g)("emoteWheel"),
        aim: tt => {
          St.g.Fx("emoteWheelPadAim", tt)
        },
        commit: tt => {
          St.g.Fx("requestEmoteWheelPadCommit", tt)
        },
        close: () => {
          St.g.Fx("requestEmoteWheelClose")
        }
      }, {
        isOpen: Xt.b,
        openButton: () => (0, Lt.g)("chat"),
        aim: tt => {
          St.g.Fx(Xt.f, tt)
        },
        commit: tt => {
          St.g.Fx(Xt.k, tt)
        },
        close: () => {
          St.g.Fx(Xt.h)
        },
        keptOpenBy: [Ot]
      }, {
        isOpen: Qt.l,
        openButton: () => (0, Lt.g)("actionButton"),
        aim: tt => {
          St.g.Fx(Qt.c, tt)
        },
        commit: tt => {
          St.g.Fx(Qt.g, tt)
        },
        close: () => {
          St.g.Fx(Qt.f)
        }
      }],
      ct = () => {
        var tt;
        return null !== (tt = Pt.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
      },
      bt = tt => (0, Lt.M)(tt.openButton()),
      mt = (tt, rt) => !(0, dt.R)(tt.frame.values, rt);
    var yt = Bt(13),
      Ft = Bt(2127),
      pt = Bt(6743),
      st = Bt(13042),
      Ct = Bt(12552),
      Vt = Bt(1825),
      Tt = Bt(2245),
      ut = Bt(12990),
      Jt = Bt(13199),
      At = Bt(2571),
      qt = Bt(13105),
      zt = Bt(13096),
      lt = Bt(13051);
    class ot {
      constructor() {
        this.lostAtMs = null
      }
      update(tt, rt) {
        return tt ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= rt, rt - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class et {
      constructor(tt, rt) {
        this.press = tt, this.release = rt, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(tt, rt, Bt, kt) {
        if (tt && null === this.downAtMs) return this.downAtMs = Bt, this.latched = kt, void(this.token = this.press(kt));
        null !== this.downAtMs && (this.latched ? tt && this.end() : !rt && Bt - this.downAtMs >= 40 && this.end())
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
        const tt = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(tt)
      }
    }
    const Ht = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      vt = tt => {
        let rt = null;
        const Bt = new lt.e,
          kt = () => {
            rt && (((tt, rt, Bt) => {
              switch (Bt.kind) {
                case "reload":
                  return void rt.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void rt.specialActionUp(Bt.action);
                case "customButton":
                  return void At.gameBridge.send("pressCustomButton", {
                    id: Bt.id,
                    down: !1
                  });
                case "touchButton":
                  tt.pressTouchButton(!1)
              }
            })(tt, rt.bodies, rt.action), rt = null)
          },
          Nt = (Bt, St, Nt, gt) => {
            kt(), rt = {
              action: St,
              bodies: Bt,
              heldBy: Nt,
              atMs: gt
            }, ((tt, rt, Bt) => {
              switch (Bt.kind) {
                case "reload":
                  return rt.reloadGun(), void rt.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void rt.specialActionDown(Bt.action);
                case "customButton":
                  return void At.gameBridge.send("pressCustomButton", {
                    id: Bt.id,
                    down: !0
                  });
                case "touchButton":
                  tt.pressTouchButton(!0)
              }
            })(tt, Bt, St)
          };
        return {
          update: (gt, Dt, xt, nt) => {
            var Ut;
            const Mt = (0, qt.j)(tt.contextActionInputs()),
              it = null !== (Ut = Mt[0]) && void 0 !== Ut ? Ut : Ht;
            (0, zt.c)((0, qt.f)(it) ? it : null);
            const Wt = (0, qt.e)(Mt);
            (0, zt.g)(Wt);
            const ft = (0, Lt.g)("actionButton");
            if (Wt) {
              const tt = Bt.update(Dt.wasPressed(ft), Dt.isHeld(ft), xt, nt);
              "tap" === tt ? Nt(gt, it, [ft], xt) : "hold" === tt && (Yt.c.consumeButton(ft), St.g.Fx(Qt.i, Mt))
            } else Bt.release(), Dt.wasPressed(ft) && Nt(gt, it, [ft], xt);
            rt && xt - rt.atMs >= 40 && !rt.heldBy.some((tt => (0, dt.R)(Dt.frame.values, tt))) && kt()
          },
          pressPicked: (tt, rt) => {
            Nt(tt, rt, [(0, Lt.g)("menuConfirm"), (0, Lt.g)("actionButton")], performance.now())
          },
          release: () => {
            Bt.release(), kt(), (0, zt.c)(null), (0, zt.g)(!1)
          }
        }
      };
    var It = Bt(12490);
    var Gt = Bt(13117),
      Rt = Bt(471),
      Et = Bt(4453),
      tr = Bt(12540),
      rr = Bt(13281);
    class Br {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(tt, rt) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = rt, this.graceEndsMs = rt + 500);
        const Bt = rt < this.graceEndsMs;
        return Bt && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, rt + 300))), tt.sneakHeld ? Bt && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: tt.sneakHeld && !this.ignoringHeld,
          sneakPressed: tt.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: tt.sneakTogglePressed && !Bt
        }
      }
    }
    var kr = Bt(13257),
      Sr = Bt(13125),
      Nr = Bt(13128),
      gr = Bt(13136);
    class Lr {
      constructor(tt) {
        this.bodies = tt, this.gesture = new lt.e, this.zoomBodies = null
      }
      update(tt, rt, Bt, kt, St) {
        if (!St) return this.release(), tt.wasPressed(rt);
        if (null !== this.zoomBodies) return tt.isHeld(rt) || this.endZoom(), !1;
        const Nt = this.gesture.update(tt.wasPressed(rt), tt.isHeld(rt), Bt, kt);
        return "hold" === Nt && tt.isHeld(rt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Nt
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var tt;
        null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
      }
    }
    var Yr = Bt(12996),
      Dr = Bt(13071);
    const dr = () => Yr.c[(0, Dt.e)().tapHoldTime].wheelMs,
      xr = () => ((0, st.e)(), (0, Dr.b)("controllerMenuKey")),
      nr = (tt, rt, Bt) => new et((Bt => {
        const kt = tt.bodies();
        return {
          bodies: kt,
          press: rt(kt, Bt)
        }
      }), (tt => {
        let {
          bodies: rt,
          press: kt
        } = tt;
        Bt(rt, kt)
      })),
      Ur = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Mr = tt => {
        const rt = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Bt = Ur;
        const Nt = new Br,
          gt = St.g.subscribe("appManagerUpdated|activeInputDevice", (rt => {
            tt.deviceChanged(rt)
          }));
        let xt = null,
          nt = 0;
        const Mt = () => {
          xt = null, (0, Sr.e)(null)
        };
        let Pt = !1;
        const ct = new ot,
          bt = tt.look,
          mt = new lt.e,
          st = new lt.e,
          At = vt(tt),
          qt = St.g.subscribe(Qt.k, (rt => {
            At.pressPicked(tt.bodies(), rt)
          })),
          zt = nr(tt, ((tt, rt) => tt.primaryFireDown(!rt)), ((tt, rt) => {
            tt.primaryFireUp(rt)
          })),
          et = nr(tt, (tt => tt.altFireDown()), ((tt, rt) => {
            tt.altFireUp(rt)
          }));
        let Ht = !1,
          Dr = -1 / 0,
          Mr = !1,
          ir = !1;
        const Wr = (0, ut.b)(dt.jb),
          fr = (0, ut.b)(dt.jb),
          Kr = new lt.e;
        let Zr = !1;
        const Xr = new Lr((() => tt.bodies())),
          Qr = () => {
            Wr.reset(), fr.reset(), Kr.release(), Xr.release(), (0, gr.d)(!1), bt.release(), zt.cancel(), (0, Nr.f)(!1), et.cancel(), At.release(), mt.release(), st.release(), Mt()
          },
          wr = function() {
            let kt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Qr(), Mr = !1, kt || (Ht = !1, Bt = Ur, Object.assign(rt, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), tt.stopMoving())
          };
        let hr = !1;
        const Or = function(kt, gt, Yt) {
            let xt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Vt.g)()) return void(hr || (hr = !0, Ht = !1, tt.stopMoving()));
            hr = !1;
            const nt = (0, Dt.e)(),
              Ut = ((tt, rt) => {
                const Bt = (0, dt.n)(tt, rt),
                  kt = Math.min(1, Math.hypot(Bt.x, Bt.y));
                return {
                  magnitude: kt,
                  speed: Math.min(1, kt / .8),
                  headingOffset: 0 === kt ? 0 : Math.atan2(Bt.x, -Bt.y),
                  x: Bt.x,
                  y: Bt.y
                }
              })(gt, nt.moveDeadzone),
              Mt = (0, Lt.g)("sprint");
            Bt = ((tt, rt) => {
              let {
                sprintPressed: Bt,
                magnitude: kt,
                autoSprint: St,
                nowMs: Nt
              } = rt;
              const gt = Bt ? Nt : tt.latchedAtMs,
                Lt = (tt => {
                  let {
                    running: rt,
                    magnitude: Bt,
                    sprintPressed: kt,
                    autoSprint: St
                  } = tt;
                  return !(Bt < .5) && (!!kt || !!(St && Bt >= .9) || rt)
                })({
                  running: tt.running,
                  magnitude: kt,
                  sprintPressed: Nt - gt <= 1e3,
                  autoSprint: St
                });
              return {
                running: Lt,
                latchedAtMs: Lt ? -1 / 0 : gt
              }
            })(Bt, {
              sprintPressed: kt.wasPressed(Mt),
              magnitude: Ut.magnitude,
              autoSprint: nt.autoSprint,
              nowMs: Yt
            }), rt.running = Bt.running, rt.sprintHeld = kt.isHeld(Mt), rt.x = Ut.x, rt.y = Ut.y, rt.magnitude = Ut.speed, rt.headingOffset = Ut.headingOffset, Ut.magnitude > 0 && (!Ht || Yt - Dr >= 1e3) && (Dr = Yt, St.g.Fx("stickMoved")), Ht = Ut.magnitude > 0;
            const it = (0, Lt.g)("jump");
            if (rt.jumpHeld = kt.isHeld(it), rt.jumpPressed = kt.wasPressed(it), rt.jumpPressed && tt.bodies().jumpDown(), xt) return void tt.move(rt, null);
            const Wt = (0, Lt.g)("sneak"),
              ft = Nt.filter({
                sneakHeld: kt.isHeld(Wt),
                sneakPressed: kt.wasPressed(Wt),
                sneakTogglePressed: Xr.update(kt, (0, Lt.g)("sneakToggle"), Yt, dr(), tt.zoomAllowed())
              }, Yt);
            tt.move(rt, {
              ...ft,
              mode: nt.sneakMode
            })
          },
          jr = (tt, rt) => {
            const Bt = (0, Lt.g)("chat");
            if ("off" === (0, Dt.e)().quickChat) return void(tt.wasPressed(Bt) && (Yt.c.consumeButton(Bt), St.g.Fx(Gt.b)));
            const kt = mt.update(tt.wasPressed(Bt), tt.isHeld(Bt), rt, dr());
            "tap" === kt || "hold" === kt && null === (0, Tt.b)() ? St.g.Fx(Gt.b) : "hold" === kt && (Yt.c.consumeButton(Bt), St.g.Fx(Xt.m))
          },
          Pr = (rt, Bt) => {
            ((tt, rt) => {
              const Bt = (0, Jt.b)(),
                kt = (0, Lt.g)("emoteWheel");
              if ("wheel" === (0, Dt.e)().emoteButton) return tt.wasPressed(kt) && (Yt.c.consumeButton(kt), St.g.Fx("requestEmoteWheelPadOpen", !0)), (0, Jt.b)() !== Bt;
              const Nt = st.update(tt.wasPressed(kt), tt.isHeld(kt), rt, dr());
              return "tap" === Nt ? St.g.Fx("requestEmoteRepeatLast") : "hold" === Nt && (Yt.c.consumeButton(kt), St.g.Fx("requestEmoteWheelPadOpen", !1)), (0, Jt.b)() !== Bt
            })(rt, Bt) || jr(rt, Bt), rt.wasPressed((0, Lt.g)("inventory")) && (Yt.c.consumeButton((0, Lt.g)("inventory")), (0, Ft.H)(xr(), "inventory", tt.hasFullInventory())), rt.wasPressed((0, Lt.g)("pause")) && (Yt.c.consumeButton((0, Lt.g)("pause")), (0, pt.g)(xr())), rt.wasPressed((0, Lt.g)("leaderboard")) && !(0, it.e)() && (Yt.c.consumeButton((0, Lt.g)("leaderboard")), ((tt, rt) => {
              if ("shop" === (0, tr.e)()) return St.g.Fx(rr.l), void(0, Ft.O)(tt, Rt.j.SHOP, !0);
              (0, Ft.S)(tt, rt, (0, Et.w)())
            })(xr(), tt.hasLobbyTab()))
          },
          cr = (rt, Bt) => {
            const kt = tt.bodies();
            ((rt, Bt) => {
              const kt = (0, Lt.g)("attack"),
                St = rt.wasPressed(kt);
              St && !zt.isLatched() && (Pt = tt.targetsBlock()), zt.update(St, rt.isHeld(kt), Bt, "toggle" === (0, Dt.e)().attackMode), zt.isLatched() && Pt ? ct.update(tt.targetsBlock(), Bt) && zt.unlatch() : ct.reset(), (0, Nr.f)(zt.isLatched())
            })(rt, Bt), et.update(rt.wasPressed((0, Lt.g)("use")), rt.isHeld((0, Lt.g)("use")), Bt, !1), Wr.update(rt.isHeld((0, Lt.g)("hotbarPrevious")), Bt) && tt.scrollHotbar(-1), fr.update(rt.isHeld((0, Lt.g)("hotbarNext")), Bt) && tt.scrollHotbar(1), ((rt, Bt, kt) => {
              const St = (0, Lt.g)("perspective"),
                Nt = (0, Lt.g)("pickBlock"),
                gt = tt.pickBlockAllowed();
              (0, gr.d)(gt && !Zr && tt.targetsBlock());
              const Yt = () => {
                Bt.pickBlock() && (Zr = !0, (0, gr.d)(!1))
              };
              if (!gt || Nt !== St) return Kr.release(), rt.wasPressed(St) && Bt.swapCameraZoom(), void(gt && rt.wasPressed(Nt) && Yt());
              const Dt = Kr.update(rt.wasPressed(Nt), rt.isHeld(Nt), kt, dr());
              "tap" === Dt ? Yt() : "hold" === Dt && Bt.swapCameraZoom()
            })(rt, kt, Bt), ((rt, Bt, kt) => {
              const St = (0, Lt.g)("drop");
              if (rt.wasPressed(St)) {
                Bt.dropItem(!1);
                const tt = (0, Dt.e)();
                "off" !== tt.buttonRepeat && (xt = kt, nt = Yr.c[tt.tapHoldTime].dropStackMs, (0, Sr.e)(nt))
              }
              null !== xt && (!rt.isHeld(St) || tt.selectedSlotEmpty() ? Mt() : kt - xt >= nt && (Mt(), Bt.dropItem(!0)))
            })(rt, kt, Bt), At.update(kt, rt, Bt, dr()), Pr(rt, Bt)
          },
          br = Yt.c.register({
            name: "gameplay",
            isActive: () => {
              const rt = Ht && "keyboardMouse" === yt.e.get("activeInputDevice") && !(0, Ct.P)(),
                Bt = (0, Ct.n)() ? [Ot] : [];
              return ((0, Ct.n)() || rt) && (0, Zt.g)(Bt) && tt.hasPlayer()
            },
            onFrame: tt => {
              const rt = performance.now(),
                Bt = (0, Dt.e)(),
                St = ((tt, rt) => rt ? {
                  ...tt,
                  isHeld: Bt => Bt !== rt && tt.isHeld(Bt),
                  wasPressed: Bt => Bt !== rt && tt.wasPressed(Bt),
                  wasReleased: Bt => Bt !== rt && tt.wasReleased(Bt),
                  value: Bt => Bt === rt ? 0 : tt.value(Bt)
                } : tt)(tt, ((tt, rt, Bt) => Bt && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== rt ? tt.gyroButton : null)(Bt, (0, Lt.g)("pause"), (0, kt.d)().isSupported())),
                gt = Ut(St, Bt.swapSticks);
              return (0, Ct.n)() ? (Mr = !1, (0, Zt.g)() ? (ir = !1, bt.update(gt.look, Bt, St.isHeld((0, Lt.g)("use"))), Or(St, gt.move, rt), void cr(St, rt)) : (ir || (ir = !0, Nt.lostToPadScreen(), wr()), void jr(St, rt))) : (Mr || (Qr(), Mr = !0), void Or(St, gt.move, rt))
            },
            onDeactivate: tt => {
              (0, Ct.n)() && Nt.lostToPadScreen(), wr(tt)
            },
            onPeekFrame: rt => {
              (0, Ct.n)() && (0, Zt.g)(ht) && tt.hasPlayer() ? Or(rt, Ut(rt, (0, Dt.e)().swapSticks).move, performance.now(), !0) : wr()
            }
          }),
          mr = (tt => {
            const rt = [(0, Zt.o)(Ot, (() => tt.hasPlayer() && tt.isPlayerDead())), (0, Zt.o)("sleeping", (() => jt(Wt.i))), (0, Zt.o)("turnstile", (() => jt(Kt.h))), (0, Zt.o)("videoAd", ft.e), (0, Zt.o)("replay", (() => (0, it.e)() || tt.isReplayMode())), (0, Zt.o)("freeCamera", (() => tt.isFreeCameraOn())), ...Object.entries(wt).map((tt => {
              let [rt, Bt] = tt;
              return (0, Zt.o)(rt, Bt)
            }))];
            return () => {
              for (const tt of rt) tt()
            }
          })(tt),
          yr = (() => {
            const tt = St.g.subscribe(It.c, (tt => {
              !tt && (0, Ct.n)() && "inGame" === yt.e.get("gameState") && St.g.Fx("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              St.g.unsubscribe(tt)
            }
          })();
        return () => {
          wr(), tt.uninstall(), (0, kr.g)(!1), (0, gr.d)(!1), St.g.unsubscribe(gt), St.g.unsubscribe(qt), br(), mr(), yr(), bt.uninstall()
        }
      };
    var ir = Bt(44066),
      Wr = Bt(2600),
      fr = Bt(43977),
      Kr = Bt(8095),
      Zr = Bt(8079),
      Xr = Bt(43982),
      Qr = Bt(41968),
      wr = Bt(8108),
      hr = Bt(44062),
      Or = Bt(4383),
      jr = Bt(4481);
    const Pr = tt => {
        const rt = wr.c.indexOf(tt);
        if (rt < 0) throw new Error(`No core action "${tt}"`);
        return rt
      },
      cr = Pr("primary-fire"),
      br = Pr("alt-fire"),
      mr = Pr("mid-fire"),
      yr = Pr("jump"),
      Fr = Pr("ReloadGun"),
      pr = Pr("SwapCameraZoom"),
      ar = Pr("Zoom"),
      sr = Pr("TouchAction1"),
      Cr = {
        SpecialAction1: Pr("SpecialAction1"),
        SpecialAction2: Pr("SpecialAction2")
      },
      Vr = (tt, rt) => {
        (0, Or.r)(Kr.ab.PadAction, tt, 0, 0, (0, Or.n)(rt, performance.now()))
      },
      Tr = tt => {
        Vr(tt, fr.td.Down)
      },
      ur = tt => {
        Vr(tt, 0)
      },
      Jr = tt => {
        Tr(tt), ur(tt)
      },
      Ar = () => {
        const tt = (0, Qr.l)();
        return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
      },
      qr = tt => fr.u.playerFlags(tt.api.apiView, 0),
      zr = tt => null !== tt && fr.u.targetBlockId(tt.api.apiView, 0) !== fr.cd,
      lr = () => {
        const tt = (0, kt.d)(),
          rt = new xt;
        let Bt = !1;
        const St = (tt, rt) => {
            (0, Or.r)(Kr.ab.PadLook, fr.Bd.Rate, tt, rt, 0)
          },
          Nt = () => {
            Bt = !1, rt.reset(), St(0, 0)
          };
        return {
          update: (kt, Nt, gt) => {
            Bt || (tt.discardPending(), Bt = !0);
            const Lt = nt(rt, kt, Nt, gt, performance.now());
            St(Lt.yawRadPerSec, Lt.pitchRadPerSec);
            const Yt = tt.drainLookDelta();
            0 === Yt.pC && 0 === Yt.uC || (0, Or.r)(Kr.ab.PadLook, fr.Bd.Gyro, Yt.pC, Yt.uC, 0)
          },
          release: Nt,
          uninstall: Nt
        }
      },
      or = () => {
        const tt = Ar();
        return null !== tt && 0 !== (qr(tt) & fr.Hd.PadSneakToggled)
      },
      er = () => {
        const tt = (tt => {
          const rt = tt => function() {
            return (0, hr.d)(), tt(...arguments)
          };
          return {
            primaryFireDown: rt((tt => (Vr(cr, fr.td.Down | (tt ? fr.td.Repeat : 0)), 0))),
            primaryFireUp: rt((() => {
              ur(cr)
            })),
            altFireDown: rt((() => (Tr(br), 0))),
            altFireUp: rt((() => {
              ur(br)
            })),
            jumpDown: rt((() => {
              Jr(yr)
            })),
            specialActionDown: rt((tt => {
              Tr(Cr[tt])
            })),
            specialActionUp: rt((tt => {
              ur(Cr[tt])
            })),
            reloadGun: rt((() => {
              Jr(Fr)
            })),
            dropItem: rt((tt => {
              Vr(fr.ud.Drop, fr.td.Down | (tt ? fr.td.Stack : 0))
            })),
            swapCameraZoom: rt((() => {
              Jr(pr)
            })),
            zoom: rt((tt => {
              tt ? Tr(ar) : ur(ar)
            })),
            pickBlock: rt((() => (Jr(mr), zr(tt()))))
          }
        })(Ar);
        let rt = !1,
          Bt = null;
        const kt = () => {
          var tt;
          null === (tt = Bt) || void 0 === tt || tt(), Bt = null
        };
        return {
          bodies: () => tt,
          look: lr(),
          move: (tt, Bt) => {
            var St;
            kt();
            const {
              bits: Nt,
              flips: gt
            } = (tt => {
              if (null === tt) return {
                bits: fr.yd.Peek,
                flips: 0
              };
              const rt = tt.sneakHeld ? fr.yd.SneakHeld : 0;
              return "hold" === tt.mode ? {
                bits: rt | fr.yd.SneakHoldMode,
                flips: tt.sneakTogglePressed ? 1 : 0
              } : {
                bits: rt,
                flips: tt.sneakPressed || tt.sneakTogglePressed ? 1 : 0
              }
            })(Bt);
            null !== (St = Ar()) && void 0 !== St && St.padMove(tt.x, tt.y, tt.magnitude, tt.headingOffset, (tt => fr.yd.Active | (tt.jumpHeld ? fr.yd.JumpHeld : 0) | (tt.jumpPressed ? fr.yd.JumpPressed : 0) | (tt.running ? fr.yd.Running : 0) | (tt.sprintHeld ? fr.yd.SprintHeld : 0))(tt) | Nt, gt) && (rt = !0), (0, kr.g)(or())
          },
          stopMoving: () => {
            var tt;
            rt && (rt = !(null !== (tt = Ar()) && void 0 !== tt && tt.padMove(0, 0, 0, 0, 0, 0)), kt(), Bt = (0, Zr.u)((() => {
              kt(), (0, kr.g)(or())
            })))
          },
          uninstall: kt,
          deviceChanged: tt => {
            var Bt;
            "touch" === tt ? ((0, kr.g)(!1), null !== (Bt = Ar()) && void 0 !== Bt && Bt.padMove(0, 0, 0, 0, fr.yd.EndToggle, 0) && (rt = !1)) : "gamepad" === tt && (0, kr.g)(or())
          },
          hasPlayer: () => null !== Ar(),
          isPlayerDead: () => {
            var tt;
            return !1 === (null === (tt = Ar()) || void 0 === tt ? void 0 : tt.localPlayerAlive())
          },
          isReplayMode: () => {
            const tt = Ar();
            return null !== tt && 0 !== (qr(tt) & fr.Hd.Replay)
          },
          isFreeCameraOn: () => {
            const tt = Ar();
            return null !== tt && 0 !== (qr(tt) & fr.Hd.FreeCam)
          },
          targetsBlock: () => zr(Ar()),
          selectedSlotEmpty: () => {
            var tt;
            return !(null !== (tt = Ar()) && void 0 !== tt && tt.items.held())
          },
          pickBlockAllowed: () => (0, ir.f)((tt => Wr.c.get(tt))) && !!Wr.c.get("canPickBlocks"),
          zoomAllowed: () => !!Wr.c.get("canUseZoomKey"),
          scrollHotbar: tt => {
            Vr(fr.ud.Hotbar, fr.td.Down | (tt > 0 ? fr.td.Next : 0))
          },
          hasFullInventory: Xr.n,
          hasLobbyTab: () => (0, jr.e)({
            lobbyLeaderboardInfo: Wr.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Wr.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var tt, rt, Bt, kt;
            const St = Ar();
            return {
              holdingGun: !1 !== (null === St || void 0 === St ? void 0 : St.localPlayerAlive()) && "Gun" === (null === St || void 0 === St || null === (tt = St.items.held()) || void 0 === tt || null === (rt = tt.typeObj) || void 0 === rt ? void 0 : rt.type),
              customButtons: null !== (Bt = Wr.c.get("customButtons")) && void 0 !== Bt ? Bt : null,
              touchscreenActionButton: null !== (kt = Wr.c.get("touchscreenActionButton")) && void 0 !== kt ? kt : null
            }
          },
          pressTouchButton: tt => {
            tt ? Tr(sr) : ur(sr)
          }
        }
      },
      Hr = () => {
        const tt = Mr(er()),
          rt = (() => {
            let tt = null,
              rt = !1,
              Bt = !1;
            return Yt.c.register({
              name: "wheel",
              isActive: () => null !== ct(),
              peek: () => {
                const tt = ct();
                return tt && bt(tt) ? null : {
                  over: "gameplay",
                  stick: (0, Dt.e)().swapSticks ? "right" : "left"
                }
              },
              onFrame: kt => {
                var St;
                const Nt = ct();
                if (!Nt) return;
                if (null !== (0, Zt.c)([...ht, ...null !== (St = Nt.keptOpenBy) && void 0 !== St ? St : []])) return void Nt.close();
                const dt = Nt.openButton(),
                  xt = Ut(kt.frame, (0, Dt.e)().swapSticks),
                  nt = bt(Nt) ? xt.move : xt.look;
                tt !== Nt ? (tt = Nt, rt = !mt(kt, dt) || Math.hypot(nt.x, nt.y) >= gt.B, Bt = !1) : Bt && (Bt = !1, mt(kt, dt) && (rt = !1)), Nt.aim(nt);
                const Mt = (0, Lt.g)("menuConfirm"),
                  it = (0, Lt.g)("menuBack");
                return kt.wasPressed(it) ? (Yt.c.consumeButton(it), void Nt.close()) : kt.wasPressed(Mt) || kt.wasPressed(dt) ? (Yt.c.consumeButton(Mt), Yt.c.consumeButton(dt), void Nt.commit(!1)) : void(rt && mt(kt, dt) && (rt = !1, Nt.commit(!0)))
              },
              onDeactivate: () => {
                Bt = null !== tt && ct() === tt, Bt || (tt = null, rt = !1)
              }
            })
          })(),
          Bt = null;
        return () => {
          tt(), rt(), null === Bt || void 0 === Bt || Bt()
        }
      }
  },
  44062: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      h: () => Nt,
      j: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt) {
      kt === tt && (kt = null)
    }

    function gt() {
      var tt;
      null === (tt = kt) || void 0 === tt || tt()
    }
  },
  43985: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => jt,
      E: () => ht,
      I: () => mt,
      M: () => Xt,
      Q: () => Qt,
      U: () => Wt,
      X: () => Pt,
      Y: () => Ft,
      ab: () => Mt,
      e: () => St,
      eb: () => Tt,
      g: () => st,
      gb: () => Kt,
      i: () => pt,
      k: () => yt,
      kb: () => ft,
      m: () => Ut,
      ob: () => Zt,
      q: () => it,
      r: () => bt,
      sb: () => wt,
      t: () => Vt,
      u: () => Ot,
      w: () => Ct,
      z: () => ct
    });
    var kt = Bt(3820);
    const St = {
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

    function Nt(tt, rt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => rt(tt))) : tt : Array.from(tt, (tt => rt(tt)))
    }

    function gt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let rt = 0; rt < tt.length; rt++) {
        const Bt = tt.charCodeAt(rt);
        if (Bt >= 55296 && Bt <= 57343) return Yt.decode(Lt.encode(tt))
      }
      return tt
    }
    const Lt = new TextEncoder,
      Yt = new TextDecoder;

    function Dt(tt) {
      return tt
    }
    let dt;

    function xt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [gt(tt.policy), gt(tt.dD)]
    }

    function nt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Nt(tt.dk, Dt), Nt(tt.BD, Dt)]
    }

    function Ut(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Lx), gt(rt.Yx)];
      var rt
    }

    function Mt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.id, rt.accepted];
      var rt
    }

    function it(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.VB, gt(rt.TB), rt.uB, gt(rt.qB), rt.eB, rt.HB, rt.Wx, gt(rt.Kx), gt(rt.Zx)];
      var rt
    }

    function Wt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.vd, Dt), rt.Id];
      var rt
    }

    function ft(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.SD, (tt => gt(tt))), gt(rt.ND), rt.gD];
      var rt
    }

    function Kt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.Ld, Dt), gt(rt.Yd), gt(rt.Dd), rt.dd];
      var rt
    }

    function Zt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.UB), gt(rt.iB)];
      var rt
    }

    function Xt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Gd)];
      var rt
    }

    function Qt(tt) {
      return gt(tt)
    }

    function wt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Rd), gt(rt.Ed), gt(rt.policy), gt(rt.dD), Nt(rt.Bx, (tt => gt(tt)))];
      var rt
    }

    function ht(tt) {
      return xt(tt)
    }

    function Ot(tt) {
      return xt(tt)
    }

    function jt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.kD)];
      var rt
    }

    function Pt(tt) {
      return tt
    }

    function ct(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.RY), gt(rt.EY)];
      var rt
    }

    function bt(tt) {
      return gt(tt)
    }

    function mt(tt) {
      return nt(tt)
    }

    function yt(tt) {
      return nt(tt)
    }

    function Ft(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.kx)];
      var rt
    }

    function pt(tt) {
      return (dt ??= (0, kt.e)().map((tt => tt.name)), dt).map((rt => {
        return "string" === typeof(Bt = tt[rt]) ? gt(Bt) : Nt(Bt, Dt);
        var Bt
      }))
    }

    function st(tt) {
      return gt(tt)
    }

    function Ct(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.YD), gt(rt.DD)];
      var rt
    }

    function Vt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Dx), rt.accepted, rt.nx];
      var rt
    }

    function Tt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.hd, rt.Od, rt.jd];
      var rt
    }
  },
  44066: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      f: () => St
    });
    const kt = ["creative", "useCreativeInventory"];

    function St(tt) {
      return Boolean(tt("creative")) || Boolean(tt("useCreativeInventory"))
    }
  },
  42714: (tt, rt, Bt) => {
    function kt(tt) {
      return tt.includes("Leaf Bed")
    }

    function St(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !kt(tt)
    }

    function Nt(tt) {
      return tt.includes(" Strongbed")
    }

    function gt(tt) {
      return kt(tt) || St(tt) || Nt(tt)
    }
    Bt.d(rt, {
      c: () => gt,
      e: () => kt,
      i: () => Nt,
      m: () => St
    })
  },
  42705: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(42714),
      St = Bt(9997);
    let Nt = null;

    function gt() {
      if (null !== Nt) return Nt;
      const tt = [],
        rt = [],
        Bt = [],
        gt = [];
      for (const Nt of Object.keys(St.q))(0, kt.e)(Nt) ? tt.push(Nt) : (0, kt.m)(Nt) && rt.push(Nt), (0, kt.i)(Nt) && Bt.push(Nt), (Nt.includes(" Bed Head") || Nt.includes(" Strongbed Head")) && gt.push(Nt);
      return Nt = {
        leafBeds: tt,
        woolBeds: rt,
        strongBeds: Bt,
        beds: [...tt, ...rt, ...Bt],
        bedHeads: gt
      }, Nt
    }
    const Lt = {
      get leafBeds() {
        return gt().leafBeds
      },
      get woolBeds() {
        return gt().woolBeds
      },
      get strongBeds() {
        return gt().strongBeds
      },
      get beds() {
        return gt().beds
      },
      get bedHeads() {
        return gt().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42701: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      f: () => St,
      i: () => Yt,
      j: () => Nt,
      k: () => Dt,
      n: () => kt,
      r: () => Lt
    });
    let kt = function(tt) {
        return tt[tt.DEFAULT = 0] = "DEFAULT", tt[tt.BOAT = 1] = "BOAT", tt[tt.GLIDER = 2] = "GLIDER", tt[tt.BALLOON = 3] = "BALLOON", tt[tt.SLEEPING = 4] = "SLEEPING", tt[tt.RIDING_MOB = 5] = "RIDING_MOB", tt[tt.CAR = 6] = "CAR", tt[tt.HOVERCRAFT = 7] = "HOVERCRAFT", tt
      }({}),
      St = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.OBSIDIAN = 1] = "OBSIDIAN", tt[tt.SPEED = 2] = "SPEED", tt
      }({}),
      Nt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.IRON = 1] = "IRON", tt[tt.GOLD = 2] = "GOLD", tt[tt.DIAMOND = 3] = "DIAMOND", tt
      }({}),
      gt = function(tt) {
        return tt[tt.YELLOW = 0] = "YELLOW", tt[tt.WHITE = 1] = "WHITE", tt[tt.RED = 2] = "RED", tt[tt.PURPLE = 3] = "PURPLE", tt[tt.PINK = 4] = "PINK", tt[tt.ORANGE = 5] = "ORANGE", tt[tt.MAGENTA = 6] = "MAGENTA", tt[tt.LIME = 7] = "LIME", tt[tt.LIGHT_GRAY = 8] = "LIGHT_GRAY", tt[tt.LIGHT_BLUE = 9] = "LIGHT_BLUE", tt[tt.GREEN = 10] = "GREEN", tt[tt.GRAY = 11] = "GRAY", tt[tt.CYAN = 12] = "CYAN", tt[tt.BROWN = 13] = "BROWN", tt[tt.BLUE = 14] = "BLUE", tt[tt.BLACK = 15] = "BLACK", tt
      }({}),
      Lt = function(tt) {
        return tt[tt.ROTATION_1 = 0] = "ROTATION_1", tt[tt.ROTATION_2 = 1] = "ROTATION_2", tt[tt.ROTATION_3 = 2] = "ROTATION_3", tt[tt.ROTATION_4 = 3] = "ROTATION_4", tt
      }({}),
      Yt = function(tt) {
        return tt[tt.KART = 0] = "KART", tt[tt.OFF_ROADER = 1] = "OFF_ROADER", tt[tt.CAR = 2] = "CAR", tt[tt.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", tt[tt.ARMORED_CAR = 4] = "ARMORED_CAR", tt[tt.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", tt[tt.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", tt[tt.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", tt
      }({});
    kt.DEFAULT, kt.BOAT, St.SPEED, kt.GLIDER, Nt.DIAMOND, kt.BALLOON, gt.BLACK, kt.SLEEPING, Lt.ROTATION_4, kt.RIDING_MOB, kt.CAR, Yt.MOONSTONE_MINING_DRILL, kt.HOVERCRAFT;
    let Dt = function(tt) {
      return tt[tt.NORMAL = 0] = "NORMAL", tt[tt.GLIDING = 1] = "GLIDING", tt[tt.FLOATING = 2] = "FLOATING", tt
    }({})
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
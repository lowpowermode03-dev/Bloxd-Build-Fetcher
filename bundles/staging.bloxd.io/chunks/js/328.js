export const id = 328;
export const ids = [328];
export const modules = {
  42599: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Oi,
      h: () => si
    });
    var ei = Ui(4024),
      Ri = Ui(1928),
      Wi = Ui(80),
      mi = Ui(42605),
      li = Ui(3985),
      Gi = Ui(1598),
      Ii = Ui(2616),
      vi = Ui(2579),
      Si = Ui(1939),
      Pi = Ui(1470),
      Di = Ui(42613),
      Zi = Ui(1320),
      Xi = Ui.n(Zi),
      Qi = Ui(1755),
      zi = Ui(1845),
      Yi = Ui(1569),
      di = Ui(1366);
    const si = "SleepingOverlay";

    function Oi() {
      const {
        t: ii
      } = (0, Pi.H)(), [ui, Ui] = (0, Wi.useState)(!1), [Zi, Oi] = (0, Wi.useState)(null), [Ti, qi] = (0, Wi.useState)(1), [gi, ri] = (0, Wi.useState)(!1), [ki, ji] = (0, Wi.useState)(!1), ni = (0, Wi.useRef)(0), Vi = (0, Wi.useRef)(!1), Hi = (0, Wi.useRef)(!1), Ei = (0, Wi.useRef)(), fi = (0, Wi.useRef)(null);

      function Ni() {
        const ii = null !== Zi && void 0 !== Zi ? Zi : "Rested Speed";
        Ii.gameBridge.send("wakeUp", ki ? ii : null), fi.current = null, Ui(!1), Oi(null), qi(1), ri(!1), ji(!1)
      }

      function yi() {
        return !gi && (Ni(), !0)
      }
      return (0, Ri.h)("PlayerPhysicsTypeUpdate", (ii => {
        ii !== fi.current && (fi.current = ii, ii === mi.n.SLEEPING ? (Hi.current || (ni.current = Ii.gameBridge.lookup("cameraZoom", null), Hi.current = !0), Vi.current = !0, Ii.gameBridge.send("setCameraZoom", 3), Ui(!0), qi(function() {
          for (const ii of Ii.gameBridge.lookup("blocksStandingOn", null)) {
            if (Di.c.leafBeds.includes(ii)) return console.log(`Found leaf bed: ${ii}`), 1;
            if (Di.c.woolBeds.includes(ii)) return console.log(`Found woold bed: ${ii}`), 2;
            if (Di.c.strongBeds.includes(ii)) return console.log(`Found strong bed ${ii}`), 3
          }
          return 1
        }())) : (Hi.current = !1, Ui(!1), Oi(null), qi(1)))
      })), (0, Wi.useEffect)((() => () => {
        (0, Gi.y)(si)
      }), []), (0, Wi.useEffect)((() => {
        ui ? (0, Gi.C)(si) : ((0, Gi.y)(si), Vi.current && (Ii.gameBridge.send("setCameraZoom", ni.current), Vi.current = !1))
      }), [ui]), (0, Yi.q)("overlay", Ei, yi, ui), (0, di.jsx)(ei.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: ui,
        timeout: 300,
        nodeRef: Ei,
        unmountOnExit: !0,
        children: (0, di.jsx)("div", {
          ref: Ei,
          onClick: ii => {
            yi() && ii.stopPropagation()
          },
          children: (0, di.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, di.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: li.i.map((ui => (0, di.jsxs)(ti, {
                restedEffect: ui,
                Mv: Zi,
                setChosenRestedEffect: Oi,
                children: [(0, di.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, di.jsx)(vi.b, {
                    text: [{
                      icon: ui
                    }]
                  }), li.e[ui].shortName]
                }), (0, di.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ii(li.e[ui].description, {
                    time: li.e[ui].effectLevelDurations[Ti] / 6e4
                  })
                })]
              }, ui)))
            }), (0, di.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, di.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, di.jsxs)(Si.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ii => {
                  ki ? Ni() : (ri(!0), (0, Qi.fb)((() => {
                    ri(!1), ji(!0)
                  }), !0)), ii.stopPropagation()
                },
                loading: gi,
                children: [!ki && (0, di.jsxs)(di.Fragment, {
                  children: [(0, di.jsx)(zi.e, {
                    name: "film"
                  }), " ", ii("classicGame:watchAdToGetRestedPerk")]
                }), ki && ii("classicGame:wakeUp")]
              }), (0, di.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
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
    const ti = (0, Wi.memo)((function(ii) {
      let {
        children: ui,
        restedEffect: Ui,
        Mv: ei,
        setChosenRestedEffect: Ri
      } = ii;
      return Ui === ei ? (0, di.jsx)(Si.j, {
        onClick: ii => {
          ii.stopPropagation()
        },
        children: ui
      }) : (0, di.jsx)(Si.f, {
        onClick: ii => {
          Ri(Ui), ii.stopPropagation()
        },
        children: ui
      })
    }))
  },
  43917: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startWasmPadGameplay: () => wu
    });
    var ei = Ui(13374);
    var Ri = Ui(31),
      Wi = Ui(13269),
      mi = Ui(13285),
      li = Ui(12587),
      Gi = Ui(12619),
      Ii = Ui(12595),
      vi = Ui(12562);
    class Si {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ii, ui, Ui) {
        const ei = (0, vi.q)(ii, ui.lookDeadzone);
        if (Math.hypot(ei.x, ei.y) < .9 || Math.abs(ei.x) < Math.abs(ei.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ui);
        const Ri = (Wi = ui.lookSensitivityX, Math.min(1, 100 / Wi));
        var Wi;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ui - this.fullTiltSinceMs - 250 * Ri) / (200 * Ri)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Pi = (ii, ui, Ui, ei, Ri) => {
        let Wi = 1;
        return "boost" === Ui.lookCurve ? Wi = ii.update(ui, Ui, Ri) : ii.reset(),
          function(ii, ui) {
            let {
              yawBoost: Ui = 1,
              aiming: ei = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Ri = (0, vi.m)((0, vi.q)(ii, ui.lookDeadzone), ui.lookCurve),
              Wi = 220 * Math.PI / 180,
              mi = ei ? ui.aimLookSensitivity / 100 : 1,
              li = ui.lookSensitivityX / 100 * mi,
              Gi = ui.lookSensitivityY / 100 * mi;
            return {
              yawRadPerSec: Ri.x * Wi * li * Ui * (ui.invertLookX ? -1 : 1),
              pitchRadPerSec: Ri.y * Wi * .7 * Gi * (ui.invertLookY ? -1 : 1)
            }
          }(ui, Ui, {
            yawBoost: Wi,
            aiming: ei
          })
      },
      Di = (ii, ui) => ui ? {
        move: ii.rightStick,
        look: ii.leftStick
      } : {
        move: ii.leftStick,
        look: ii.rightStick
      };
    var Zi = Ui(1598),
      Xi = Ui(6901),
      Qi = Ui(42599),
      zi = Ui(2349),
      Yi = Ui(1466),
      di = Ui(12635),
      si = Ui(13168),
      Oi = Ui(13304);
    const ti = {
        emoteWheel: Wi.g,
        quickChatWheel: si.c,
        actionWheel: Oi.q
      },
      Ti = Object.keys(ti),
      qi = "dead",
      gi = ii => (0, Zi.u)().includes(ii),
      ri = [{
        isOpen: Wi.h,
        openButton: () => (0, li.j)("emoteWheel"),
        aim: ii => {
          Ri.h.dS("emoteWheelPadAim", ii)
        },
        commit: ii => {
          Ri.h.dS("requestEmoteWheelPadCommit", ii)
        },
        close: () => {
          Ri.h.dS("requestEmoteWheelClose")
        }
      }, {
        isOpen: si.c,
        openButton: () => (0, li.j)("chat"),
        aim: ii => {
          Ri.h.dS(si.f, ii)
        },
        commit: ii => {
          Ri.h.dS(si.m, ii)
        },
        close: () => {
          Ri.h.dS(si.j)
        },
        keptOpenBy: [qi]
      }, {
        isOpen: Oi.q,
        openButton: () => (0, li.j)("actionButton"),
        aim: ii => {
          Ri.h.dS(Oi.d, ii)
        },
        commit: ii => {
          Ri.h.dS(Oi.k, ii)
        },
        close: () => {
          Ri.h.dS(Oi.h)
        }
      }],
      ki = () => {
        var ii;
        return null !== (ii = ri.find((ii => ii.isOpen()))) && void 0 !== ii ? ii : null
      },
      ji = ii => (0, li.Q)(ii.openButton()),
      ni = (ii, ui) => !(0, vi.O)(ii.frame.values, ui);
    var Vi = Ui(22),
      Hi = Ui(2190),
      Ei = Ui(6920),
      fi = Ui(13158),
      Ni = Ui(12628),
      yi = Ui(1859),
      Ki = Ui(2307),
      ci = Ui(13110),
      oi = Ui(13300),
      Fi = Ui(2616),
      xi = Ui(13205),
      ai = Ui(13202),
      Ai = Ui(13164);
    class Mi {
      constructor() {
        this.lostAtMs = null
      }
      update(ii, ui) {
        return ii ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ui, ui - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class bi {
      constructor(ii, ui) {
        this.press = ii, this.release = ui, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ii, ui, Ui, ei) {
        if (ii && null === this.downAtMs) return this.downAtMs = Ui, this.latched = ei, void(this.token = this.press(ei));
        null !== this.downAtMs && (this.latched ? ii && this.end() : !ui && Ui - this.downAtMs >= 40 && this.end())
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
        const ii = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ii)
      }
    }
    const Ji = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      wi = ii => {
        let ui = null;
        const Ui = new Ai.c,
          ei = () => {
            ui && (((ii, ui, Ui) => {
              switch (Ui.kind) {
                case "reload":
                  return void ui.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ui.specialActionUp(Ui.action);
                case "customButton":
                  return void Fi.gameBridge.send("pressCustomButton", {
                    id: Ui.id,
                    down: !1
                  });
                case "touchButton":
                  ii.pressTouchButton(!1)
              }
            })(ii, ui.bodies, ui.action), ui = null)
          },
          Wi = (Ui, Ri, Wi, mi) => {
            ei(), ui = {
              action: Ri,
              bodies: Ui,
              heldBy: Wi,
              atMs: mi
            }, ((ii, ui, Ui) => {
              switch (Ui.kind) {
                case "reload":
                  return ui.reloadGun(), void ui.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ui.specialActionDown(Ui.action);
                case "customButton":
                  return void Fi.gameBridge.send("pressCustomButton", {
                    id: Ui.id,
                    down: !0
                  });
                case "touchButton":
                  ii.pressTouchButton(!0)
              }
            })(ii, Ui, Ri)
          };
        return {
          update: (mi, Ii, Si, Pi) => {
            var Di;
            const Zi = (0, xi.m)(ii.contextActionInputs()),
              Xi = null !== (Di = Zi[0]) && void 0 !== Di ? Di : Ji;
            (0, ai.e)((0, xi.g)(Xi) ? Xi : null);
            const Qi = (0, xi.d)(Zi);
            (0, ai.g)(Qi);
            const zi = (0, li.j)("actionButton");
            if (Qi) {
              const ii = Ui.update(Ii.wasPressed(zi), Ii.isHeld(zi), Si, Pi);
              "tap" === ii ? Wi(mi, Xi, [zi], Si) : "hold" === ii && (Gi.e.consumeButton(zi), Ri.h.dS(Oi.m, Zi))
            } else Ui.release(), Ii.wasPressed(zi) && Wi(mi, Xi, [zi], Si);
            ui && Si - ui.atMs >= 40 && !ui.heldBy.some((ii => (0, vi.O)(Ii.frame.values, ii))) && ei()
          },
          pressPicked: (ii, ui) => {
            Wi(ii, ui, [(0, li.j)("menuConfirm"), (0, li.j)("actionButton")], performance.now())
          },
          release: () => {
            Ui.release(), ei(), (0, ai.e)(null), (0, ai.g)(!1)
          }
        }
      };
    var Bi = Ui(12553);
    var Li = Ui(13219),
      Ci = Ui(476),
      iu = Ui(4573),
      uu = Ui(12614),
      Uu = Ui(13367);
    class eu {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ii, ui) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ui, this.graceEndsMs = ui + 500);
        const Ui = ui < this.graceEndsMs;
        return Ui && (ii.sneakPressed || ii.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ui + 300))), ii.sneakHeld ? Ui && ii.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ii.sneakHeld && !this.ignoringHeld,
          sneakPressed: ii.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ii.sneakTogglePressed && !Ui
        }
      }
    }
    var Ru = Ui(13352),
      Wu = Ui(13223),
      mu = Ui(13227),
      lu = Ui(13235);
    class Gu {
      constructor(ii) {
        this.bodies = ii, this.gesture = new Ai.c, this.zoomBodies = null
      }
      update(ii, ui, Ui, ei, Ri) {
        if (!Ri) return this.release(), ii.wasPressed(ui);
        if (null !== this.zoomBodies) return ii.isHeld(ui) || this.endZoom(), !1;
        const Wi = this.gesture.update(ii.wasPressed(ui), ii.isHeld(ui), Ui, ei);
        return "hold" === Wi && ii.isHeld(ui) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Wi
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ii;
        null === (ii = this.zoomBodies) || void 0 === ii || ii.zoom(!1), this.zoomBodies = null
      }
    }
    var Iu = Ui(13115),
      vu = Ui(13180);
    const Su = () => Iu.e[(0, Ii.i)().tapHoldTime].wheelMs,
      Pu = () => ((0, fi.c)(), (0, vu.b)("controllerMenuKey")),
      Du = (ii, ui, Ui) => new bi((Ui => {
        const ei = ii.bodies();
        return {
          bodies: ei,
          press: ui(ei, Ui)
        }
      }), (ii => {
        let {
          bodies: ui,
          press: ei
        } = ii;
        Ui(ui, ei)
      })),
      Zu = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Xu = ii => {
        const ui = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Ui = Zu;
        const Wi = new eu,
          mi = Ri.h.subscribe("appManagerUpdated|activeInputDevice", (ui => {
            ii.deviceChanged(ui)
          }));
        let Si = null,
          Pi = 0;
        const Zi = () => {
          Si = null, (0, Wu.e)(null)
        };
        let ri = !1;
        const ki = new Mi,
          ji = ii.look,
          ni = new Ai.c,
          fi = new Ai.c,
          Fi = wi(ii),
          xi = Ri.h.subscribe(Oi.n, (ui => {
            Fi.pressPicked(ii.bodies(), ui)
          })),
          ai = Du(ii, ((ii, ui) => ii.primaryFireDown(!ui)), ((ii, ui) => {
            ii.primaryFireUp(ui)
          })),
          bi = Du(ii, (ii => ii.altFireDown()), ((ii, ui) => {
            ii.altFireUp(ui)
          }));
        let Ji = !1,
          vu = -1 / 0,
          Xu = !1,
          Qu = !1;
        const zu = (0, ci.d)(vi.hb),
          Yu = (0, ci.d)(vi.hb),
          du = new Ai.c;
        let su = !1;
        const Ou = new Gu((() => ii.bodies())),
          tu = () => {
            zu.reset(), Yu.reset(), du.release(), Ou.release(), (0, lu.f)(!1), ji.release(), ai.cancel(), (0, mu.e)(!1), bi.cancel(), Fi.release(), ni.release(), fi.release(), Zi()
          },
          Tu = function() {
            let ei = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            tu(), Xu = !1, ei || (Ji = !1, Ui = Zu, Object.assign(ui, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ii.stopMoving())
          };
        let qu = !1;
        const hu = function(ei, mi, Gi) {
            let Si = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, yi.i)()) return void(qu || (qu = !0, Ji = !1, ii.stopMoving()));
            qu = !1;
            const Pi = (0, Ii.i)(),
              Di = ((ii, ui) => {
                const Ui = (0, vi.q)(ii, ui),
                  ei = Math.min(1, Math.hypot(Ui.x, Ui.y));
                return {
                  magnitude: ei,
                  speed: Math.min(1, ei / .8),
                  headingOffset: 0 === ei ? 0 : Math.atan2(Ui.x, -Ui.y),
                  x: Ui.x,
                  y: Ui.y
                }
              })(mi, Pi.moveDeadzone),
              Zi = (0, li.j)("sprint");
            Ui = ((ii, ui) => {
              let {
                sprintPressed: Ui,
                magnitude: ei,
                autoSprint: Ri,
                nowMs: Wi
              } = ui;
              const mi = Ui ? Wi : ii.latchedAtMs,
                li = (ii => {
                  let {
                    running: ui,
                    magnitude: Ui,
                    sprintPressed: ei,
                    autoSprint: Ri
                  } = ii;
                  return !(Ui < .5) && (!!ei || !!(Ri && Ui >= .9) || ui)
                })({
                  running: ii.running,
                  magnitude: ei,
                  sprintPressed: Wi - mi <= 1e3,
                  autoSprint: Ri
                });
              return {
                running: li,
                latchedAtMs: li ? -1 / 0 : mi
              }
            })(Ui, {
              sprintPressed: ei.wasPressed(Zi),
              magnitude: Di.magnitude,
              autoSprint: Pi.autoSprint,
              nowMs: Gi
            }), ui.running = Ui.running, ui.sprintHeld = ei.isHeld(Zi), ui.x = Di.x, ui.y = Di.y, ui.magnitude = Di.speed, ui.headingOffset = Di.headingOffset, Di.magnitude > 0 && (!Ji || Gi - vu >= 1e3) && (vu = Gi, Ri.h.dS("stickMoved")), Ji = Di.magnitude > 0;
            const Xi = (0, li.j)("jump");
            if (ui.jumpHeld = ei.isHeld(Xi), ui.jumpPressed = ei.wasPressed(Xi), ui.jumpPressed && ii.bodies().jumpDown(), Si) return void ii.move(ui, null);
            const Qi = (0, li.j)("sneak"),
              zi = Wi.filter({
                sneakHeld: ei.isHeld(Qi),
                sneakPressed: ei.wasPressed(Qi),
                sneakTogglePressed: Ou.update(ei, (0, li.j)("sneakToggle"), Gi, Su(), ii.zoomAllowed())
              }, Gi);
            ii.move(ui, {
              ...zi,
              mode: Pi.sneakMode
            })
          },
          gu = (ii, ui) => {
            const Ui = (0, li.j)("chat");
            if ("off" === (0, Ii.i)().quickChat) return void(ii.wasPressed(Ui) && (Gi.e.consumeButton(Ui), Ri.h.dS(Li.e)));
            const ei = ni.update(ii.wasPressed(Ui), ii.isHeld(Ui), ui, Su());
            "tap" === ei || "hold" === ei && null === (0, Ki.c)() ? Ri.h.dS(Li.e) : "hold" === ei && (Gi.e.consumeButton(Ui), Ri.h.dS(si.o))
          },
          ru = (ui, Ui) => {
            ((ii, ui) => {
              const Ui = (0, oi.b)(),
                ei = (0, li.j)("emoteWheel");
              if ("wheel" === (0, Ii.i)().emoteButton) return ii.wasPressed(ei) && (Gi.e.consumeButton(ei), Ri.h.dS("requestEmoteWheelPadOpen", !0)), (0, oi.b)() !== Ui;
              const Wi = fi.update(ii.wasPressed(ei), ii.isHeld(ei), ui, Su());
              return "tap" === Wi ? Ri.h.dS("requestEmoteRepeatLast") : "hold" === Wi && (Gi.e.consumeButton(ei), Ri.h.dS("requestEmoteWheelPadOpen", !1)), (0, oi.b)() !== Ui
            })(ui, Ui) || gu(ui, Ui), ui.wasPressed((0, li.j)("inventory")) && (Gi.e.consumeButton((0, li.j)("inventory")), (0, Hi.M)(Pu(), "inventory", ii.hasFullInventory())), ui.wasPressed((0, li.j)("pause")) && (Gi.e.consumeButton((0, li.j)("pause")), (0, Ei.f)(Pu())), ui.wasPressed((0, li.j)("leaderboard")) && !(0, Xi.f)() && (Gi.e.consumeButton((0, li.j)("leaderboard")), ((ii, ui) => {
              if ("shop" === (0, uu.e)()) return Ri.h.dS(Uu.m), void(0, Hi.T)(ii, Ci.r.SHOP, !0);
              (0, Hi.W)(ii, ui, (0, iu.p)())
            })(Pu(), ii.hasLobbyTab()))
          },
          ku = (ui, Ui) => {
            const ei = ii.bodies();
            ((ui, Ui) => {
              const ei = (0, li.j)("attack"),
                Ri = ui.wasPressed(ei);
              Ri && !ai.isLatched() && (ri = ii.targetsBlock()), ai.update(Ri, ui.isHeld(ei), Ui, "toggle" === (0, Ii.i)().attackMode), ai.isLatched() && ri ? ki.update(ii.targetsBlock(), Ui) && ai.unlatch() : ki.reset(), (0, mu.e)(ai.isLatched())
            })(ui, Ui), bi.update(ui.wasPressed((0, li.j)("use")), ui.isHeld((0, li.j)("use")), Ui, !1), zu.update(ui.isHeld((0, li.j)("hotbarPrevious")), Ui) && ii.scrollHotbar(-1), Yu.update(ui.isHeld((0, li.j)("hotbarNext")), Ui) && ii.scrollHotbar(1), ((ui, Ui, ei) => {
              const Ri = (0, li.j)("perspective"),
                Wi = (0, li.j)("pickBlock"),
                mi = ii.pickBlockAllowed();
              (0, lu.f)(mi && !su && ii.targetsBlock());
              const Gi = () => {
                Ui.pickBlock() && (su = !0, (0, lu.f)(!1))
              };
              if (!mi || Wi !== Ri) return du.release(), ui.wasPressed(Ri) && Ui.swapCameraZoom(), void(mi && ui.wasPressed(Wi) && Gi());
              const Ii = du.update(ui.wasPressed(Wi), ui.isHeld(Wi), ei, Su());
              "tap" === Ii ? Gi() : "hold" === Ii && Ui.swapCameraZoom()
            })(ui, ei, Ui), ((ui, Ui, ei) => {
              const Ri = (0, li.j)("drop");
              if (ui.wasPressed(Ri)) {
                Ui.dropItem(!1);
                const ii = (0, Ii.i)();
                "off" !== ii.buttonRepeat && (Si = ei, Pi = Iu.e[ii.tapHoldTime].dropStackMs, (0, Wu.e)(Pi))
              }
              null !== Si && (!ui.isHeld(Ri) || ii.selectedSlotEmpty() ? Zi() : ei - Si >= Pi && (Zi(), Ui.dropItem(!0)))
            })(ui, ei, Ui), Fi.update(ei, ui, Ui, Su()), ru(ui, Ui)
          },
          ju = Gi.e.register({
            name: "gameplay",
            isActive: () => {
              const ui = Ji && "keyboardMouse" === Vi.c.get("activeInputDevice") && !(0, Ni.G)(),
                Ui = (0, Ni.l)() ? [qi] : [];
              return ((0, Ni.l)() || ui) && (0, di.c)(Ui) && ii.hasPlayer()
            },
            onFrame: ii => {
              const ui = performance.now(),
                Ui = (0, Ii.i)(),
                Ri = ((ii, ui) => ui ? {
                  ...ii,
                  isHeld: Ui => Ui !== ui && ii.isHeld(Ui),
                  wasPressed: Ui => Ui !== ui && ii.wasPressed(Ui),
                  wasReleased: Ui => Ui !== ui && ii.wasReleased(Ui),
                  value: Ui => Ui === ui ? 0 : ii.value(Ui)
                } : ii)(ii, ((ii, ui, Ui) => Ui && ii.gyroAiming && "button" === ii.gyroActivation && ii.gyroButton !== ui ? ii.gyroButton : null)(Ui, (0, li.j)("pause"), (0, ei.b)().isSupported())),
                mi = Di(Ri, Ui.swapSticks);
              return (0, Ni.l)() ? (Xu = !1, (0, di.c)() ? (Qu = !1, ji.update(mi.look, Ui, Ri.isHeld((0, li.j)("use"))), hu(Ri, mi.move, ui), void ku(Ri, ui)) : (Qu || (Qu = !0, Wi.lostToPadScreen(), Tu()), void gu(Ri, ui))) : (Xu || (tu(), Xu = !0), void hu(Ri, mi.move, ui))
            },
            onDeactivate: ii => {
              (0, Ni.l)() && Wi.lostToPadScreen(), Tu(ii)
            },
            onPeekFrame: ui => {
              (0, Ni.l)() && (0, di.c)(Ti) && ii.hasPlayer() ? hu(ui, Di(ui, (0, Ii.i)().swapSticks).move, performance.now(), !0) : Tu()
            }
          }),
          nu = (ii => {
            const ui = [(0, di.j)(qi, (() => ii.hasPlayer() && ii.isPlayerDead())), (0, di.j)("sleeping", (() => gi(Qi.h))), (0, di.j)("turnstile", (() => gi(Yi.f))), (0, di.j)("videoAd", zi.f), (0, di.j)("replay", (() => (0, Xi.f)() || ii.isReplayMode())), (0, di.j)("freeCamera", (() => ii.isFreeCameraOn())), ...Object.entries(ti).map((ii => {
              let [ui, Ui] = ii;
              return (0, di.j)(ui, Ui)
            }))];
            return () => {
              for (const ii of ui) ii()
            }
          })(ii),
          Vu = (() => {
            const ii = Ri.h.subscribe(Bi.b, (ii => {
              !ii && (0, Ni.l)() && "inGame" === Vi.c.get("gameState") && Ri.h.dS("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Ri.h.unsubscribe(ii)
            }
          })();
        return () => {
          Tu(), ii.uninstall(), (0, Ru.i)(!1), (0, lu.f)(!1), Ri.h.unsubscribe(mi), Ri.h.unsubscribe(xi), ju(), nu(), Vu(), ji.uninstall()
        }
      };
    var Qu = Ui(44001),
      zu = Ui(2633),
      Yu = Ui(43919),
      du = Ui(8128),
      su = Ui(8104),
      Ou = Ui(43924),
      tu = Ui(41913),
      Tu = Ui(8140),
      qu = Ui(43993),
      hu = Ui(4506),
      gu = Ui(4597);
    const ru = ii => {
        const ui = Tu.d.indexOf(ii);
        if (ui < 0) throw new Error(`No core action "${ii}"`);
        return ui
      },
      ku = ru("primary-fire"),
      ju = ru("alt-fire"),
      nu = ru("mid-fire"),
      Vu = ru("jump"),
      Hu = ru("ReloadGun"),
      Eu = ru("SwapCameraZoom"),
      fu = ru("Zoom"),
      Nu = ru("TouchAction1"),
      yu = {
        SpecialAction1: ru("SpecialAction1"),
        SpecialAction2: ru("SpecialAction2")
      },
      Ku = (ii, ui) => {
        (0, hu.n)(du.bb.PadAction, ii, 0, 0, (0, hu.l)(ui, performance.now()))
      },
      cu = ii => {
        Ku(ii, Yu.md.Down)
      },
      ou = ii => {
        Ku(ii, 0)
      },
      Fu = ii => {
        cu(ii), ou(ii)
      },
      xu = () => {
        const ii = (0, tu.k)();
        return null !== ii && void 0 !== ii && ii.isCoreRunning ? ii : null
      },
      au = ii => Yu.v.playerFlags(ii.api.apiView, 0),
      Au = ii => null !== ii && Yu.v.targetBlockId(ii.api.apiView, 0) !== Yu.Wc,
      Mu = () => {
        const ii = (0, ei.b)(),
          ui = new Si;
        let Ui = !1;
        const Ri = (ii, ui) => {
            (0, hu.n)(du.bb.PadLook, Yu.td.Rate, ii, ui, 0)
          },
          Wi = () => {
            Ui = !1, ui.reset(), Ri(0, 0)
          };
        return {
          update: (ei, Wi, mi) => {
            Ui || (ii.discardPending(), Ui = !0);
            const li = Pi(ui, ei, Wi, mi, performance.now());
            Ri(li.yawRadPerSec, li.pitchRadPerSec);
            const Gi = ii.drainLookDelta();
            0 === Gi.Ry && 0 === Gi.Wy || (0, hu.n)(du.bb.PadLook, Yu.td.Gyro, Gi.Ry, Gi.Wy, 0)
          },
          release: Wi,
          uninstall: Wi
        }
      },
      bu = () => {
        const ii = xu();
        return null !== ii && 0 !== (au(ii) & Yu.yd.PadSneakToggled)
      },
      Ju = () => {
        const ii = (ii => {
          const ui = ii => function() {
            return (0, qu.e)(), ii(...arguments)
          };
          return {
            primaryFireDown: ui((ii => (Ku(ku, Yu.md.Down | (ii ? Yu.md.Repeat : 0)), 0))),
            primaryFireUp: ui((() => {
              ou(ku)
            })),
            altFireDown: ui((() => (cu(ju), 0))),
            altFireUp: ui((() => {
              ou(ju)
            })),
            jumpDown: ui((() => {
              Fu(Vu)
            })),
            specialActionDown: ui((ii => {
              cu(yu[ii])
            })),
            specialActionUp: ui((ii => {
              ou(yu[ii])
            })),
            reloadGun: ui((() => {
              Fu(Hu)
            })),
            dropItem: ui((ii => {
              Ku(Yu.pd.Drop, Yu.md.Down | (ii ? Yu.md.Stack : 0))
            })),
            swapCameraZoom: ui((() => {
              Fu(Eu)
            })),
            zoom: ui((ii => {
              ii ? cu(fu) : ou(fu)
            })),
            pickBlock: ui((() => (Fu(nu), Au(ii()))))
          }
        })(xu);
        let ui = !1,
          Ui = null;
        const ei = () => {
          var ii;
          null === (ii = Ui) || void 0 === ii || ii(), Ui = null
        };
        return {
          bodies: () => ii,
          look: Mu(),
          move: (ii, Ui) => {
            var Ri;
            ei();
            const {
              bits: Wi,
              flips: mi
            } = (ii => {
              if (null === ii) return {
                bits: Yu.rd.Peek,
                flips: 0
              };
              const ui = ii.sneakHeld ? Yu.rd.SneakHeld : 0;
              return "hold" === ii.mode ? {
                bits: ui | Yu.rd.SneakHoldMode,
                flips: ii.sneakTogglePressed ? 1 : 0
              } : {
                bits: ui,
                flips: ii.sneakPressed || ii.sneakTogglePressed ? 1 : 0
              }
            })(Ui);
            null !== (Ri = xu()) && void 0 !== Ri && Ri.padMove(ii.x, ii.y, ii.magnitude, ii.headingOffset, (ii => Yu.rd.Active | (ii.jumpHeld ? Yu.rd.JumpHeld : 0) | (ii.jumpPressed ? Yu.rd.JumpPressed : 0) | (ii.running ? Yu.rd.Running : 0) | (ii.sprintHeld ? Yu.rd.SprintHeld : 0))(ii) | Wi, mi) && (ui = !0), (0, Ru.i)(bu())
          },
          stopMoving: () => {
            var ii;
            ui && (ui = !(null !== (ii = xu()) && void 0 !== ii && ii.padMove(0, 0, 0, 0, 0, 0)), ei(), Ui = (0, su.A)((() => {
              ei(), (0, Ru.i)(bu())
            })))
          },
          uninstall: ei,
          deviceChanged: ii => {
            var Ui;
            "touch" === ii ? ((0, Ru.i)(!1), null !== (Ui = xu()) && void 0 !== Ui && Ui.padMove(0, 0, 0, 0, Yu.rd.EndToggle, 0) && (ui = !1)) : "gamepad" === ii && (0, Ru.i)(bu())
          },
          hasPlayer: () => null !== xu(),
          isPlayerDead: () => {
            var ii;
            return !1 === (null === (ii = xu()) || void 0 === ii ? void 0 : ii.localPlayerAlive())
          },
          isReplayMode: () => {
            const ii = xu();
            return null !== ii && 0 !== (au(ii) & Yu.yd.Replay)
          },
          isFreeCameraOn: () => {
            const ii = xu();
            return null !== ii && 0 !== (au(ii) & Yu.yd.FreeCam)
          },
          targetsBlock: () => Au(xu()),
          selectedSlotEmpty: () => {
            var ii;
            return !(null !== (ii = xu()) && void 0 !== ii && ii.items.held())
          },
          pickBlockAllowed: () => (0, Qu.f)((ii => zu.e.get(ii))) && !!zu.e.get("canPickBlocks"),
          zoomAllowed: () => !!zu.e.get("canUseZoomKey"),
          scrollHotbar: ii => {
            Ku(Yu.pd.Hotbar, Yu.md.Down | (ii > 0 ? Yu.md.Next : 0))
          },
          hasFullInventory: Ou.m,
          hasLobbyTab: () => (0, gu.c)({
            lobbyLeaderboardInfo: zu.e.get("lobbyLeaderboardInfo"),
            lobbyManage: zu.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ii, ui, Ui, ei;
            const Ri = xu();
            return {
              holdingGun: !1 !== (null === Ri || void 0 === Ri ? void 0 : Ri.localPlayerAlive()) && "Gun" === (null === Ri || void 0 === Ri || null === (ii = Ri.items.held()) || void 0 === ii || null === (ui = ii.typeObj) || void 0 === ui ? void 0 : ui.type),
              customButtons: null !== (Ui = zu.e.get("customButtons")) && void 0 !== Ui ? Ui : null,
              touchscreenActionButton: null !== (ei = zu.e.get("touchscreenActionButton")) && void 0 !== ei ? ei : null
            }
          },
          pressTouchButton: ii => {
            ii ? cu(Nu) : ou(Nu)
          }
        }
      },
      wu = () => {
        const ii = Xu(Ju()),
          ui = (() => {
            let ii = null,
              ui = !1,
              Ui = !1;
            return Gi.e.register({
              name: "wheel",
              isActive: () => null !== ki(),
              peek: () => {
                const ii = ki();
                return ii && ji(ii) ? null : {
                  over: "gameplay",
                  stick: (0, Ii.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: ei => {
                var Ri;
                const Wi = ki();
                if (!Wi) return;
                if (null !== (0, di.b)([...Ti, ...null !== (Ri = Wi.keptOpenBy) && void 0 !== Ri ? Ri : []])) return void Wi.close();
                const vi = Wi.openButton(),
                  Si = Di(ei.frame, (0, Ii.i)().swapSticks),
                  Pi = ji(Wi) ? Si.move : Si.look;
                ii !== Wi ? (ii = Wi, ui = !ni(ei, vi) || Math.hypot(Pi.x, Pi.y) >= mi.x, Ui = !1) : Ui && (Ui = !1, ni(ei, vi) && (ui = !1)), Wi.aim(Pi);
                const Zi = (0, li.j)("menuConfirm"),
                  Xi = (0, li.j)("menuBack");
                return ei.wasPressed(Xi) ? (Gi.e.consumeButton(Xi), void Wi.close()) : ei.wasPressed(Zi) || ei.wasPressed(vi) ? (Gi.e.consumeButton(Zi), Gi.e.consumeButton(vi), void Wi.commit(!1)) : void(ui && ni(ei, vi) && (ui = !1, Wi.commit(!0)))
              },
              onDeactivate: () => {
                Ui = null !== ii && ki() === ii, Ui || (ii = null, ui = !1)
              }
            })
          })(),
          Ui = null;
        return () => {
          ii(), ui(), null === Ui || void 0 === Ui || Ui()
        }
      }
  },
  43993: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => Wi,
      i: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii) {
      ei === ii && (ei = null)
    }

    function mi() {
      var ii;
      null === (ii = ei) || void 0 === ii || ii()
    }
  },
  43931: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Ni,
      C: () => ki,
      G: () => gi,
      K: () => Ti,
      O: () => ni,
      R: () => si,
      S: () => Oi,
      V: () => Qi,
      Y: () => ri,
      ab: () => Hi,
      e: () => Ri,
      eb: () => Zi,
      g: () => fi,
      hb: () => Ki,
      j: () => Ei,
      lb: () => Yi,
      mb: () => zi,
      n: () => Vi,
      nb: () => di,
      p: () => Di,
      pb: () => ti,
      r: () => Xi,
      t: () => ji,
      v: () => yi,
      z: () => qi
    });
    var ei = Ui(3948);
    const Ri = {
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

    function Wi(ii, ui) {
      return !ArrayBuffer.isView(ii) || ii instanceof DataView ? Array.isArray(ii) ? ii.map((ii => ui(ii))) : ii : Array.from(ii, (ii => ui(ii)))
    }

    function mi(ii) {
      if ("string" !== typeof ii) return ii;
      for (let ui = 0; ui < ii.length; ui++) {
        const Ui = ii.charCodeAt(ui);
        if (Ui >= 55296 && Ui <= 57343) return Gi.decode(li.encode(ii))
      }
      return ii
    }
    const li = new TextEncoder,
      Gi = new TextDecoder;

    function Ii(ii) {
      return ii
    }
    let vi;

    function Si(ii) {
      return null === ii || "object" !== typeof ii ? ii : [mi(ii.policy), mi(ii.GI)]
    }

    function Pi(ii) {
      return null === ii || "object" !== typeof ii ? ii : [Wi(ii.Ue, Ii), Wi(ii.iI, Ii)]
    }

    function Di(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Bv), mi(ui.pv)];
      var ui
    }

    function Zi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.id, ui.accepted];
      var ui
    }

    function Xi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.kU, mi(ui.jU), ui.nU, mi(ui.EU), ui.KU, ui.cU, ui.RS, mi(ui.WS), mi(ui.mS)];
      var ui
    }

    function Qi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.cv, Ii), ui.ov];
      var ui
    }

    function zi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.UI, (ii => mi(ii))), mi(ui.eI), ui.RI];
      var ui
    }

    function Yi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.Uv, Ii), mi(ui.ev), mi(ui.Rv), ui.Wv];
      var ui
    }

    function di(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.lU), mi(ui.GU)];
      var ui
    }

    function si(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Fv)];
      var ui
    }

    function Oi(ii) {
      return mi(ii)
    }

    function ti(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.xv), mi(ui.av), mi(ui.policy), mi(ui.GI), Wi(ui.Av, (ii => mi(ii)))];
      var ui
    }

    function Ti(ii) {
      return Si(ii)
    }

    function qi(ii) {
      return Si(ii)
    }

    function gi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.uI)];
      var ui
    }

    function ri(ii) {
      return ii
    }

    function ki(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.wG), mi(ui.pG)];
      var ui
    }

    function ji(ii) {
      return mi(ii)
    }

    function ni(ii) {
      return Pi(ii)
    }

    function Vi(ii) {
      return Pi(ii)
    }

    function Hi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Mv)];
      var ui
    }

    function Ei(ii) {
      return (vi ??= (0, ei.d)().map((ii => ii.name)), vi).map((ui => {
        return "string" === typeof(Ui = ii[ui]) ? mi(Ui) : Wi(Ui, Ii);
        var Ui
      }))
    }

    function fi(ii) {
      return mi(ii)
    }

    function Ni(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.mI), mi(ui.lI)];
      var ui
    }

    function yi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Lv), ui.accepted, ui.Cv];
      var ui
    }

    function Ki(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.zv, ui.Yv, ui.dv];
      var ui
    }
  },
  44001: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      f: () => Ri
    });
    const ei = ["creative", "useCreativeInventory"];

    function Ri(ii) {
      return Boolean(ii("creative")) || Boolean(ii("useCreativeInventory"))
    }
  },
  42620: (ii, ui, Ui) => {
    function ei(ii) {
      return ii.includes("Leaf Bed")
    }

    function Ri(ii) {
      return / Bed(?: Head)?(?:\||$)/.test(ii) && !ei(ii)
    }

    function Wi(ii) {
      return ii.includes(" Strongbed")
    }

    function mi(ii) {
      return ei(ii) || Ri(ii) || Wi(ii)
    }
    Ui.d(ui, {
      e: () => mi,
      i: () => ei,
      l: () => Wi,
      p: () => Ri
    })
  },
  42613: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(42620),
      Ri = Ui(10003);
    let Wi = null;

    function mi() {
      if (null !== Wi) return Wi;
      const ii = [],
        ui = [],
        Ui = [],
        mi = [];
      for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
      return Wi = {
        leafBeds: ii,
        woolBeds: ui,
        strongBeds: Ui,
        beds: [...ii, ...ui, ...Ui],
        bedHeads: mi
      }, Wi
    }
    const li = {
      get leafBeds() {
        return mi().leafBeds
      },
      get woolBeds() {
        return mi().woolBeds
      },
      get strongBeds() {
        return mi().strongBeds
      },
      get beds() {
        return mi().beds
      },
      get bedHeads() {
        return mi().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42605: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      d: () => Ri,
      e: () => Gi,
      i: () => Wi,
      j: () => Ii,
      n: () => ei,
      o: () => li
    });
    let ei = function(ii) {
        return ii[ii.DEFAULT = 0] = "DEFAULT", ii[ii.BOAT = 1] = "BOAT", ii[ii.GLIDER = 2] = "GLIDER", ii[ii.BALLOON = 3] = "BALLOON", ii[ii.SLEEPING = 4] = "SLEEPING", ii[ii.RIDING_MOB = 5] = "RIDING_MOB", ii[ii.CAR = 6] = "CAR", ii[ii.HOVERCRAFT = 7] = "HOVERCRAFT", ii
      }({}),
      Ri = function(ii) {
        return ii[ii.WOOD = 0] = "WOOD", ii[ii.OBSIDIAN = 1] = "OBSIDIAN", ii[ii.SPEED = 2] = "SPEED", ii
      }({}),
      Wi = function(ii) {
        return ii[ii.WOOD = 0] = "WOOD", ii[ii.IRON = 1] = "IRON", ii[ii.GOLD = 2] = "GOLD", ii[ii.DIAMOND = 3] = "DIAMOND", ii
      }({}),
      mi = function(ii) {
        return ii[ii.YELLOW = 0] = "YELLOW", ii[ii.WHITE = 1] = "WHITE", ii[ii.RED = 2] = "RED", ii[ii.PURPLE = 3] = "PURPLE", ii[ii.PINK = 4] = "PINK", ii[ii.ORANGE = 5] = "ORANGE", ii[ii.MAGENTA = 6] = "MAGENTA", ii[ii.LIME = 7] = "LIME", ii[ii.LIGHT_GRAY = 8] = "LIGHT_GRAY", ii[ii.LIGHT_BLUE = 9] = "LIGHT_BLUE", ii[ii.GREEN = 10] = "GREEN", ii[ii.GRAY = 11] = "GRAY", ii[ii.CYAN = 12] = "CYAN", ii[ii.BROWN = 13] = "BROWN", ii[ii.BLUE = 14] = "BLUE", ii[ii.BLACK = 15] = "BLACK", ii
      }({}),
      li = function(ii) {
        return ii[ii.ROTATION_1 = 0] = "ROTATION_1", ii[ii.ROTATION_2 = 1] = "ROTATION_2", ii[ii.ROTATION_3 = 2] = "ROTATION_3", ii[ii.ROTATION_4 = 3] = "ROTATION_4", ii
      }({}),
      Gi = function(ii) {
        return ii[ii.KART = 0] = "KART", ii[ii.OFF_ROADER = 1] = "OFF_ROADER", ii[ii.CAR = 2] = "CAR", ii[ii.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ii[ii.ARMORED_CAR = 4] = "ARMORED_CAR", ii[ii.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ii[ii.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ii[ii.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ii
      }({});
    ei.DEFAULT, ei.BOAT, Ri.SPEED, ei.GLIDER, Wi.DIAMOND, ei.BALLOON, mi.BLACK, ei.SLEEPING, li.ROTATION_4, ei.RIDING_MOB, ei.CAR, Gi.MOONSTONE_MINING_DRILL, ei.HOVERCRAFT;
    let Ii = function(ii) {
      return ii[ii.NORMAL = 0] = "NORMAL", ii[ii.GLIDING = 1] = "GLIDING", ii[ii.FLOATING = 2] = "FLOATING", ii
    }({})
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
export const id = 335;
export const ids = [335];
export const modules = {
  44990: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      d: () => cU
    });
    const EU = "The world isn't loaded, so no blocks can be seen.",
      cU = "The world isn't loaded, so nothing in it can be seen."
  },
  43628: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU,
      f: () => fU
    });
    var EU = aU(4892),
      cU = aU(2010),
      XU = aU(76),
      dU = aU(43636),
      HU = aU(4818),
      sU = aU(1705),
      hU = aU(2760),
      DU = aU(2716),
      vU = aU(2018),
      AU = aU(1609),
      nU = aU(43639),
      MU = aU(1423),
      KU = aU.n(MU),
      VU = aU(1832),
      bU = aU(28),
      CU = aU(1932),
      rU = aU(1673),
      TU = aU(1455);
    const fU = "SleepingOverlay";

    function WU() {
      const {
        t: UU
      } = (0, AU.J)(), {
        hideAds: pU
      } = (0, bU.o)(["hideAds"]), [aU, MU] = (0, XU.useState)(!1), [WU, lU] = (0, XU.useState)(null), [RU, FU] = (0, XU.useState)(1), [PU, IU] = (0, XU.useState)(!1), [ZU, xU] = (0, XU.useState)(!1), zU = ZU || pU, BU = (0, XU.useRef)(0), uU = (0, XU.useRef)(!1), YU = (0, XU.useRef)(!1), NU = (0, XU.useRef)(), LU = (0, XU.useRef)(null);

      function GU() {
        for (const UU of hU.gameBridge.lookup("blocksStandingOn", null)) {
          if (nU.d.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
          if (nU.d.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
          if (nU.d.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
        }
        return 1
      }

      function SU() {
        const UU = ZU ? "Rested Speed" : null;
        hU.gameBridge.send("wakeUp", zU ? null !== WU && void 0 !== WU ? WU : UU : null), LU.current = null, MU(!1), lU(null), FU(1), IU(!1), xU(!1)
      }

      function iU() {
        return !PU && (SU(), !0)
      }
      return (0, cU.c)("PlayerPhysicsTypeUpdate", (UU => {
        UU !== LU.current && (LU.current = UU, UU === dU.r.SLEEPING ? (YU.current || (BU.current = hU.gameBridge.lookup("cameraZoom", null), YU.current = !0), uU.current = !0, hU.gameBridge.send("setCameraZoom", 3), MU(!0), FU(GU())) : (YU.current = !1, MU(!1), lU(null), FU(1)))
      })), (0, XU.useEffect)((() => () => {
        (0, sU.w)(fU)
      }), []), (0, XU.useEffect)((() => {
        aU ? (0, sU.A)(fU) : ((0, sU.w)(fU), uU.current && (hU.gameBridge.send("setCameraZoom", BU.current), uU.current = !1))
      }), [aU]), (0, rU.x)("overlay", NU, iU, aU), (0, TU.jsx)(EU.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: aU,
        timeout: 300,
        nodeRef: NU,
        unmountOnExit: !0,
        children: (0, TU.jsx)("div", {
          ref: NU,
          "data-click-sound": "off",
          onClick: UU => {
            iU() && UU.stopPropagation()
          },
          children: (0, TU.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [pU && (0, TU.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: UU("classicGame:chooseARestedPerk")
            }), (0, TU.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: HU.f.map((aU => (0, TU.jsxs)(qU, {
                restedEffect: aU,
                ld: WU,
                setChosenRestedEffect: lU,
                canClear: pU,
                children: [(0, TU.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, TU.jsx)(DU.c, {
                    text: [{
                      icon: aU
                    }]
                  }), HU.e[aU].shortName]
                }), (0, TU.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: UU(HU.e[aU].description, {
                    time: HU.e[aU].effectLevelDurations[RU] / 6e4
                  })
                })]
              }, aU)))
            }), (0, TU.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, TU.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, TU.jsxs)(vU.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: UU => {
                  zU ? SU() : (IU(!0), (0, VU.gb)((() => {
                    IU(!1), xU(!0)
                  }), !0)), UU.stopPropagation()
                },
                loading: PU,
                children: [!zU && (0, TU.jsxs)(TU.Fragment, {
                  children: [(0, TU.jsx)(CU.d, {
                    name: "film"
                  }), " ", UU("classicGame:watchAdToGetRestedPerk")]
                }), zU && UU("classicGame:wakeUp")]
              }), (0, TU.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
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
    const qU = (0, XU.memo)((function(UU) {
      let {
        children: pU,
        restedEffect: aU,
        ld: EU,
        setChosenRestedEffect: cU,
        canClear: XU
      } = UU;
      return aU === EU ? (0, TU.jsx)(vU.j, {
        onClick: UU => {
          XU && cU(null), UU.stopPropagation()
        },
        children: pU
      }) : (0, TU.jsx)(vU.e, {
        onClick: UU => {
          cU(aU), UU.stopPropagation()
        },
        children: pU
      })
    }))
  },
  44912: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startWasmPadGameplay: () => ha
    });
    var EU = aU(13978);
    var cU = aU(31),
      XU = aU(13878),
      dU = aU(13888),
      HU = aU(13233),
      sU = aU(13268),
      hU = aU(13248),
      DU = aU(13205);
    const vU = function(UU, pU) {
      let {
        yawBoost: aU = 1,
        aiming: EU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cU = (0, DU.h)((0, DU.l)(UU, pU.lookDeadzone), pU.lookCurve),
        XU = 220 * Math.PI / 180,
        dU = EU ? pU.aimLookSensitivity / 100 : 1,
        HU = pU.lookSensitivityX / 100 * dU,
        sU = pU.lookSensitivityY / 100 * dU;
      return {
        yawRadPerSec: cU.x * XU * HU * aU * (pU.invertLookX ? -1 : 1),
        pitchRadPerSec: cU.y * XU * .7 * sU * (pU.invertLookY ? -1 : 1)
      }
    };
    class AU {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(UU, pU, aU) {
        const EU = (0, DU.l)(UU, pU.lookDeadzone);
        if (Math.hypot(EU.x, EU.y) < .9 || Math.abs(EU.x) < Math.abs(EU.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = aU);
        const cU = (XU = pU.lookSensitivityX, Math.min(1, 100 / XU));
        var XU;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (aU - this.fullTiltSinceMs - 250 * cU) / (200 * cU)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const nU = (UU, pU, aU, EU, cU) => {
        let XU = 1;
        return "boost" === aU.lookCurve ? XU = UU.update(pU, aU, cU) : UU.reset(), vU(pU, aU, {
          yawBoost: XU,
          aiming: EU
        })
      },
      MU = (UU, pU) => pU ? {
        move: UU.rightStick,
        look: UU.leftStick
      } : {
        move: UU.leftStick,
        look: UU.rightStick
      },
      KU = (UU, pU) => {
        const aU = (0, DU.l)(UU, pU),
          EU = Math.min(1, Math.hypot(aU.x, aU.y));
        return {
          magnitude: EU,
          speed: Math.min(1, EU / .8),
          headingOffset: 0 === EU ? 0 : Math.atan2(aU.x, -aU.y),
          x: aU.x,
          y: aU.y
        }
      },
      VU = UU => {
        let {
          running: pU,
          magnitude: aU,
          sprintPressed: EU,
          autoSprint: cU
        } = UU;
        return !(aU < .5) && (!!EU || (!!(cU && aU >= .9) || pU))
      },
      bU = (UU, pU) => {
        let {
          sprintPressed: aU,
          magnitude: EU,
          autoSprint: cU,
          nowMs: XU
        } = pU;
        const dU = aU ? XU : UU.latchedAtMs,
          HU = VU({
            running: UU.running,
            magnitude: EU,
            sprintPressed: XU - dU <= 1e3,
            autoSprint: cU
          });
        return {
          running: HU,
          latchedAtMs: HU ? -1 / 0 : dU
        }
      },
      CU = (UU, pU, aU) => aU && UU.gyroAiming && "button" === UU.gyroActivation && UU.gyroButton !== pU ? UU.gyroButton : null,
      rU = (UU, pU) => pU ? {
        ...UU,
        isHeld: aU => aU !== pU && UU.isHeld(aU),
        wasPressed: aU => aU !== pU && UU.wasPressed(aU),
        wasReleased: aU => aU !== pU && UU.wasReleased(aU),
        value: aU => aU === pU ? 0 : UU.value(aU)
      } : UU;
    var TU = aU(1705),
      fU = aU(7397),
      WU = aU(43628),
      qU = aU(2439),
      lU = aU(1604),
      RU = aU(13280),
      FU = aU(13779),
      PU = aU(13896);
    const IU = {
        emoteWheel: XU.d,
        quickChatWheel: FU.e,
        actionWheel: PU.t
      },
      ZU = Object.keys(IU),
      xU = "dead",
      zU = UU => (0, TU.t)().includes(UU),
      BU = UU => {
        const pU = [(0, RU.f)(xU, (() => UU.hasPlayer() && UU.isPlayerDead())), (0, RU.f)("sleeping", (() => zU(WU.f))), (0, RU.f)("turnstile", (() => zU(lU.g))), (0, RU.f)("videoAd", qU.e), (0, RU.f)("replay", (() => (0, fU.d)() || UU.isReplayMode())), (0, RU.f)("freeCamera", (() => UU.isFreeCameraOn())), ...Object.entries(IU).map((UU => {
          let [pU, aU] = UU;
          return (0, RU.f)(pU, aU)
        }))];
        return () => {
          for (const UU of pU) UU()
        }
      },
      uU = [{
        isOpen: XU.f,
        openButton: () => (0, HU.l)("emoteWheel"),
        aim: UU => {
          cU.n.Ov("emoteWheelPadAim", UU)
        },
        commit: UU => {
          cU.n.Ov("requestEmoteWheelPadCommit", UU)
        },
        close: () => {
          cU.n.Ov("requestEmoteWheelClose")
        }
      }, {
        isOpen: FU.e,
        openButton: () => (0, HU.l)("chat"),
        aim: UU => {
          cU.n.Ov(FU.i, UU)
        },
        commit: UU => {
          cU.n.Ov(FU.k, UU)
        },
        close: () => {
          cU.n.Ov(FU.j)
        },
        keptOpenBy: [xU]
      }, {
        isOpen: PU.t,
        openButton: () => (0, HU.l)("actionButton"),
        aim: UU => {
          cU.n.Ov(PU.d, UU)
        },
        commit: UU => {
          cU.n.Ov(PU.j, UU)
        },
        close: () => {
          cU.n.Ov(PU.f)
        }
      }],
      YU = () => {
        var UU;
        return null !== (UU = uU.find((UU => UU.isOpen()))) && void 0 !== UU ? UU : null
      },
      NU = UU => (0, HU.U)(UU.openButton()),
      LU = (UU, pU) => !(0, DU.H)(UU.frame.values, pU),
      GU = () => {
        let UU = null,
          pU = !1,
          aU = !1;
        return sU.d.register({
          name: "wheel",
          isActive: () => null !== YU(),
          peek: () => {
            const UU = YU();
            return UU && NU(UU) ? null : {
              over: "gameplay",
              stick: (0, hU.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: EU => {
            var cU;
            const XU = YU();
            if (!XU) return;
            if (null !== (0, RU.b)([...ZU, ...null !== (cU = XU.keptOpenBy) && void 0 !== cU ? cU : []])) return void XU.close();
            const DU = XU.openButton(),
              vU = MU(EU.frame, (0, hU.i)().swapSticks),
              AU = NU(XU) ? vU.move : vU.look;
            UU !== XU ? (UU = XU, pU = !LU(EU, DU) || Math.hypot(AU.x, AU.y) >= dU.w, aU = !1) : aU && (aU = !1, LU(EU, DU) && (pU = !1)), XU.aim(AU);
            const nU = (0, HU.l)("menuConfirm"),
              KU = (0, HU.l)("menuBack");
            return EU.wasPressed(KU) ? (sU.d.consumeButton(KU), void XU.close()) : EU.wasPressed(nU) || EU.wasPressed(DU) ? (sU.d.consumeButton(nU), sU.d.consumeButton(DU), void XU.commit(!1)) : void(pU && LU(EU, DU) && (pU = !1, XU.commit(!0)))
          },
          onDeactivate: () => {
            aU = null !== UU && YU() === UU, aU || (UU = null, pU = !1)
          }
        })
      };
    var SU = aU(28),
      iU = aU(2231),
      jU = aU(7449),
      eU = aU(13767),
      QU = aU(13271),
      tU = aU(1944),
      JU = aU(2372),
      yU = aU(13734),
      kU = aU(13894),
      oU = aU(2760),
      gU = aU(13817),
      mU = aU(13808),
      wU = aU(13773);
    class OU {
      constructor() {
        this.lostAtMs = null
      }
      update(UU, pU) {
        return UU ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= pU, pU - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Up {
      constructor(UU, pU) {
        this.press = UU, this.release = pU, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(UU, pU, aU, EU) {
        if (UU && null === this.downAtMs) return this.downAtMs = aU, this.latched = EU, void(this.token = this.press(EU));
        null !== this.downAtMs && (this.latched ? UU && this.end() : !pU && aU - this.downAtMs >= 40 && this.end())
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
        const UU = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(UU)
      }
    }
    const pp = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ap = (UU, pU, aU) => {
        switch (aU.kind) {
          case "reload":
            return pU.reloadGun(), void pU.specialActionDown("SpecialAction1");
          case "specialAction":
            return void pU.specialActionDown(aU.action);
          case "customButton":
            return void oU.gameBridge.send("pressCustomButton", {
              id: aU.id,
              down: !0
            });
          case "touchButton":
            return void UU.pressTouchButton(!0)
        }
      },
      Ep = (UU, pU, aU) => {
        switch (aU.kind) {
          case "reload":
            return void pU.specialActionUp("SpecialAction1");
          case "specialAction":
            return void pU.specialActionUp(aU.action);
          case "customButton":
            return void oU.gameBridge.send("pressCustomButton", {
              id: aU.id,
              down: !1
            });
          case "touchButton":
            return void UU.pressTouchButton(!1)
        }
      },
      cp = UU => {
        let pU = null;
        const aU = new wU.c,
          EU = () => {
            pU && (Ep(UU, pU.bodies, pU.action), pU = null)
          },
          XU = (aU, cU, XU, dU) => {
            EU(), pU = {
              action: cU,
              bodies: aU,
              heldBy: XU,
              atMs: dU
            }, ap(UU, aU, cU)
          };
        return {
          update: (dU, hU, vU, AU) => {
            var nU;
            const MU = (0, gU.k)(UU.contextActionInputs()),
              KU = null !== (nU = MU[0]) && void 0 !== nU ? nU : pp;
            (0, mU.c)((0, gU.f)(KU) ? KU : null);
            const VU = (0, gU.c)(MU);
            (0, mU.f)(VU);
            const bU = (0, HU.l)("actionButton");
            if (VU) {
              const UU = aU.update(hU.wasPressed(bU), hU.isHeld(bU), vU, AU);
              "tap" === UU ? XU(dU, KU, [bU], vU) : "hold" === UU && (sU.d.consumeButton(bU), cU.n.Ov(PU.n, MU))
            } else aU.release(), hU.wasPressed(bU) && XU(dU, KU, [bU], vU);
            pU && vU - pU.atMs >= 40 && !pU.heldBy.some((UU => (0, DU.H)(hU.frame.values, UU))) && EU()
          },
          pressPicked: (UU, pU) => {
            XU(UU, pU, [(0, HU.l)("menuConfirm"), (0, HU.l)("actionButton")], performance.now())
          },
          release: () => {
            aU.release(), EU(), (0, mU.c)(null), (0, mU.f)(!1)
          }
        }
      };
    var Xp = aU(13198);
    const dp = () => {
      const UU = cU.n.subscribe(Xp.b, (UU => {
        !UU && (0, QU.k)() && "inGame" === SU.e.get("gameState") && cU.n.Ov("showBottomMessage", {
          message: [{
            translationKey: "controller:disconnected"
          }],
          timeoutLength: 3e3,
          type: "Warning"
        })
      }));
      return () => {
        cU.n.unsubscribe(UU)
      }
    };
    var Hp = aU(13830),
      sp = aU(467),
      hp = aU(5128),
      Dp = aU(13264),
      vp = aU(13972);
    const Ap = (UU, pU) => {
      if ("shop" === (0, Dp.e)()) return cU.n.Ov(vp.m), void(0, iU.V)(UU, sp.t.SHOP, !0);
      (0, iU.W)(UU, pU, (0, hp.w)())
    };
    class np {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(UU, pU) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = pU, this.graceEndsMs = pU + 500);
        const aU = pU < this.graceEndsMs;
        return aU && (UU.sneakPressed || UU.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, pU + 300))), UU.sneakHeld ? aU && UU.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: UU.sneakHeld && !this.ignoringHeld,
          sneakPressed: UU.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: UU.sneakTogglePressed && !aU
        }
      }
    }
    var Mp = aU(13953),
      Kp = aU(13836),
      Vp = aU(13845),
      bp = aU(13848);
    class Cp {
      constructor(UU) {
        this.bodies = UU, this.gesture = new wU.c, this.zoomBodies = null
      }
      update(UU, pU, aU, EU, cU) {
        if (!cU) return this.release(), UU.wasPressed(pU);
        if (null !== this.zoomBodies) return UU.isHeld(pU) || this.endZoom(), !1;
        const XU = this.gesture.update(UU.wasPressed(pU), UU.isHeld(pU), aU, EU);
        return "hold" === XU && UU.isHeld(pU) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === XU
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var UU;
        null === (UU = this.zoomBodies) || void 0 === UU || UU.zoom(!1), this.zoomBodies = null
      }
    }
    var rp = aU(13740),
      Tp = aU(13787);
    const fp = () => rp.b[(0, hU.i)().tapHoldTime].wheelMs,
      Wp = () => ((0, eU.e)(), (0, Tp.b)("controllerMenuKey")),
      qp = (UU, pU, aU) => new Up((aU => {
        const EU = UU.bodies();
        return {
          bodies: EU,
          press: pU(EU, aU)
        }
      }), (UU => {
        let {
          bodies: pU,
          press: EU
        } = UU;
        aU(pU, EU)
      })),
      lp = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Rp = UU => {
        const pU = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let aU = lp;
        const XU = new np,
          dU = cU.n.subscribe("appManagerUpdated|activeInputDevice", (pU => {
            UU.deviceChanged(pU)
          }));
        let vU = null,
          AU = 0;
        const nU = () => {
          vU = null, (0, Kp.h)(null)
        };
        let VU = !1;
        const TU = new OU,
          WU = UU.look,
          qU = new wU.c,
          lU = new wU.c,
          IU = cp(UU),
          zU = cU.n.subscribe(PU.q, (pU => {
            IU.pressPicked(UU.bodies(), pU)
          })),
          uU = qp(UU, ((UU, pU) => UU.primaryFireDown(!pU)), ((UU, pU) => {
            UU.primaryFireUp(pU)
          })),
          YU = qp(UU, (UU => UU.altFireDown()), ((UU, pU) => {
            UU.altFireUp(pU)
          }));
        let NU = !1,
          LU = -1 / 0,
          GU = !1,
          eU = !1;
        const oU = (0, yU.b)(DU.Y),
          gU = (0, yU.b)(DU.Y),
          mU = new wU.c;
        let Up = !1;
        const pp = new Cp((() => UU.bodies())),
          ap = () => {
            oU.reset(), gU.reset(), mU.release(), pp.release(), (0, bp.f)(!1), WU.release(), uU.cancel(), (0, Vp.e)(!1), YU.cancel(), IU.release(), qU.release(), lU.release(), nU()
          },
          Ep = function() {
            let EU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ap(), GU = !1, EU || (NU = !1, aU = lp, Object.assign(pU, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), UU.stopMoving())
          };
        let Xp = !1;
        const sp = function(EU, dU, sU) {
            let DU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, tU.i)()) return void(Xp || (Xp = !0, NU = !1, UU.stopMoving()));
            Xp = !1;
            const vU = (0, hU.i)(),
              AU = KU(dU, vU.moveDeadzone),
              nU = (0, HU.l)("sprint");
            aU = bU(aU, {
              sprintPressed: EU.wasPressed(nU),
              magnitude: AU.magnitude,
              autoSprint: vU.autoSprint,
              nowMs: sU
            }), pU.running = aU.running, pU.sprintHeld = EU.isHeld(nU), pU.x = AU.x, pU.y = AU.y, pU.magnitude = AU.speed, pU.headingOffset = AU.headingOffset, AU.magnitude > 0 && (!NU || sU - LU >= 1e3) && (LU = sU, cU.n.Ov("stickMoved")), NU = AU.magnitude > 0;
            const MU = (0, HU.l)("jump");
            if (pU.jumpHeld = EU.isHeld(MU), pU.jumpPressed = EU.wasPressed(MU), pU.jumpPressed && UU.bodies().jumpDown(), DU) return void UU.move(pU, null);
            const VU = (0, HU.l)("sneak"),
              CU = XU.filter({
                sneakHeld: EU.isHeld(VU),
                sneakPressed: EU.wasPressed(VU),
                sneakTogglePressed: pp.update(EU, (0, HU.l)("sneakToggle"), sU, fp(), UU.zoomAllowed())
              }, sU);
            UU.move(pU, {
              ...CU,
              mode: vU.sneakMode
            })
          },
          hp = (pU, aU, EU) => {
            const cU = (0, HU.l)("drop");
            if (pU.wasPressed(cU)) {
              aU.dropItem(!1);
              const UU = (0, hU.i)();
              "off" !== UU.buttonRepeat && (vU = EU, AU = rp.b[UU.tapHoldTime].dropStackMs, (0, Kp.h)(AU))
            }
            null !== vU && (!pU.isHeld(cU) || UU.selectedSlotEmpty() ? nU() : EU - vU >= AU && (nU(), aU.dropItem(!0)))
          },
          Dp = (pU, aU, EU) => {
            const cU = (0, HU.l)("perspective"),
              XU = (0, HU.l)("pickBlock"),
              dU = UU.pickBlockAllowed();
            (0, bp.f)(dU && !Up && UU.targetsBlock());
            const sU = () => {
              aU.pickBlock() && (Up = !0, (0, bp.f)(!1))
            };
            if (!dU || XU !== cU) return mU.release(), pU.wasPressed(cU) && aU.swapCameraZoom(), void(dU && pU.wasPressed(XU) && sU());
            const hU = mU.update(pU.wasPressed(XU), pU.isHeld(XU), EU, fp());
            "tap" === hU ? sU() : "hold" === hU && aU.swapCameraZoom()
          },
          vp = (UU, pU) => {
            const aU = (0, HU.l)("chat");
            if ("off" === (0, hU.i)().quickChat) return void(UU.wasPressed(aU) && (sU.d.consumeButton(aU), cU.n.Ov(Hp.c)));
            const EU = qU.update(UU.wasPressed(aU), UU.isHeld(aU), pU, fp());
            "tap" === EU || "hold" === EU && null === (0, JU.c)() ? cU.n.Ov(Hp.c) : "hold" === EU && (sU.d.consumeButton(aU), cU.n.Ov(FU.o))
          },
          Tp = (UU, pU) => {
            const aU = (0, kU.c)(),
              EU = (0, HU.l)("emoteWheel");
            if ("wheel" === (0, hU.i)().emoteButton) return UU.wasPressed(EU) && (sU.d.consumeButton(EU), cU.n.Ov("requestEmoteWheelPadOpen", !0)), (0, kU.c)() !== aU;
            const XU = lU.update(UU.wasPressed(EU), UU.isHeld(EU), pU, fp());
            return "tap" === XU ? cU.n.Ov("requestEmoteRepeatLast") : "hold" === XU && (sU.d.consumeButton(EU), cU.n.Ov("requestEmoteWheelPadOpen", !1)), (0, kU.c)() !== aU
          },
          Rp = (pU, aU) => {
            Tp(pU, aU) || vp(pU, aU), pU.wasPressed((0, HU.l)("inventory")) && (sU.d.consumeButton((0, HU.l)("inventory")), (0, iU.N)(Wp(), "inventory", UU.hasFullInventory())), pU.wasPressed((0, HU.l)("pause")) && (sU.d.consumeButton((0, HU.l)("pause")), (0, jU.i)(Wp())), pU.wasPressed((0, HU.l)("leaderboard")) && !(0, fU.d)() && (sU.d.consumeButton((0, HU.l)("leaderboard")), Ap(Wp(), UU.hasLobbyTab()))
          },
          Fp = (pU, aU) => {
            const EU = (0, HU.l)("attack"),
              cU = pU.wasPressed(EU);
            cU && !uU.isLatched() && (VU = UU.targetsBlock()), uU.update(cU, pU.isHeld(EU), aU, "toggle" === (0, hU.i)().attackMode), uU.isLatched() && VU ? TU.update(UU.targetsBlock(), aU) && uU.unlatch() : TU.reset(), (0, Vp.e)(uU.isLatched())
          },
          Pp = (pU, aU) => {
            const EU = UU.bodies();
            Fp(pU, aU), YU.update(pU.wasPressed((0, HU.l)("use")), pU.isHeld((0, HU.l)("use")), aU, !1), oU.update(pU.isHeld((0, HU.l)("hotbarPrevious")), aU) && UU.scrollHotbar(-1), gU.update(pU.isHeld((0, HU.l)("hotbarNext")), aU) && UU.scrollHotbar(1), Dp(pU, EU, aU), hp(pU, EU, aU), IU.update(EU, pU, aU, fp()), Rp(pU, aU)
          },
          Ip = sU.d.register({
            name: "gameplay",
            isActive: () => {
              const pU = NU && "keyboardMouse" === SU.e.get("activeInputDevice") && !(0, QU.H)(),
                aU = (0, QU.k)() ? [xU] : [];
              return ((0, QU.k)() || pU) && (0, RU.d)(aU) && UU.hasPlayer()
            },
            onFrame: UU => {
              const pU = performance.now(),
                aU = (0, hU.i)(),
                cU = rU(UU, CU(aU, (0, HU.l)("pause"), (0, EU.e)().isSupported())),
                dU = MU(cU, aU.swapSticks);
              return (0, QU.k)() ? (GU = !1, (0, RU.d)() ? (eU = !1, WU.update(dU.look, aU, cU.isHeld((0, HU.l)("use"))), sp(cU, dU.move, pU), void Pp(cU, pU)) : (eU || (eU = !0, XU.lostToPadScreen(), Ep()), void vp(cU, pU))) : (GU || (ap(), GU = !0), void sp(cU, dU.move, pU))
            },
            onDeactivate: UU => {
              (0, QU.k)() && XU.lostToPadScreen(), Ep(UU)
            },
            onPeekFrame: pU => {
              (0, QU.k)() && (0, RU.d)(ZU) && UU.hasPlayer() ? sp(pU, MU(pU, (0, hU.i)().swapSticks).move, performance.now(), !0) : Ep()
            }
          }),
          Zp = BU(UU),
          xp = dp();
        return () => {
          Ep(), UU.uninstall(), (0, Mp.h)(!1), (0, bp.f)(!1), cU.n.unsubscribe(dU), cU.n.unsubscribe(zU), Ip(), Zp(), xp(), WU.uninstall()
        }
      };
    var Fp = aU(45004),
      Pp = aU(2791),
      Ip = aU(44920),
      Zp = aU(8673),
      xp = aU(8660),
      zp = aU(44928),
      Bp = aU(42927),
      Yp = aU(8684),
      Np = aU(45e3),
      Lp = aU(5065),
      Gp = aU(5174);
    const Sp = UU => {
        const pU = Yp.c.indexOf(UU);
        if (pU < 0) throw new Error(`No core action "${UU}"`);
        return pU
      },
      ip = Sp("primary-fire"),
      jp = Sp("alt-fire"),
      ep = Sp("mid-fire"),
      Qp = Sp("jump"),
      tp = Sp("ReloadGun"),
      Jp = Sp("SwapCameraZoom"),
      yp = Sp("Zoom"),
      kp = Sp("TouchAction1"),
      op = {
        SpecialAction1: Sp("SpecialAction1"),
        SpecialAction2: Sp("SpecialAction2")
      },
      gp = (UU, pU) => {
        (0, Lp.s)(Zp.pb.PadAction, UU, 0, 0, (0, Lp.r)(pU, performance.now()))
      },
      mp = UU => {
        gp(UU, Ip.Gd.Down)
      },
      wp = UU => {
        gp(UU, 0)
      },
      Op = UU => {
        mp(UU), wp(UU)
      },
      Ua = () => {
        const UU = (0, Bp.j)();
        return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
      },
      pa = UU => Ip.x.playerFlags(UU.api.apiView, 0),
      aa = UU => null !== UU && Ip.x.targetBlockId(UU.api.apiView, 0) !== Ip.ld,
      Ea = UU => {
        const pU = UU => function() {
          return (0, Np.d)(), UU(...arguments)
        };
        return {
          primaryFireDown: pU((UU => (gp(ip, Ip.Gd.Down | (UU ? Ip.Gd.Repeat : 0)), 0))),
          primaryFireUp: pU((() => {
            wp(ip)
          })),
          altFireDown: pU((() => (mp(jp), 0))),
          altFireUp: pU((() => {
            wp(jp)
          })),
          jumpDown: pU((() => {
            Op(Qp)
          })),
          specialActionDown: pU((UU => {
            mp(op[UU])
          })),
          specialActionUp: pU((UU => {
            wp(op[UU])
          })),
          reloadGun: pU((() => {
            Op(tp)
          })),
          dropItem: pU((UU => {
            gp(Ip.Kd.Drop, Ip.Gd.Down | (UU ? Ip.Gd.Stack : 0))
          })),
          swapCameraZoom: pU((() => {
            Op(Jp)
          })),
          zoom: pU((UU => {
            UU ? mp(yp) : wp(yp)
          })),
          pickBlock: pU((() => (Op(ep), aa(UU()))))
        }
      },
      ca = () => {
        const UU = (0, EU.e)(),
          pU = new AU;
        let aU = !1;
        const cU = (UU, pU) => {
            (0, Lp.s)(Zp.pb.PadLook, Ip.Qd.Rate, UU, pU, 0)
          },
          XU = () => {
            aU = !1, pU.reset(), cU(0, 0)
          };
        return {
          update: (EU, XU, dU) => {
            aU || (UU.discardPending(), aU = !0);
            const HU = nU(pU, EU, XU, dU, performance.now());
            cU(HU.yawRadPerSec, HU.pitchRadPerSec);
            const sU = UU.drainLookDelta();
            0 === sU.HZ && 0 === sU.nZ || (0, Lp.s)(Zp.pb.PadLook, Ip.Qd.Gyro, sU.HZ, sU.nZ, 0)
          },
          release: XU,
          uninstall: XU
        }
      },
      Xa = UU => {
        if (null === UU) return {
          bits: Ip.Od.Peek,
          flips: 0
        };
        const pU = UU.sneakHeld ? Ip.Od.SneakHeld : 0;
        return "hold" === UU.mode ? {
          bits: pU | Ip.Od.SneakHoldMode,
          flips: UU.sneakTogglePressed ? 1 : 0
        } : {
          bits: pU,
          flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
        }
      },
      da = UU => Ip.Od.Active | (UU.jumpHeld ? Ip.Od.JumpHeld : 0) | (UU.jumpPressed ? Ip.Od.JumpPressed : 0) | (UU.running ? Ip.Od.Running : 0) | (UU.sprintHeld ? Ip.Od.SprintHeld : 0),
      Ha = () => {
        const UU = Ua();
        return null !== UU && 0 !== (pa(UU) & Ip.Wd.PadSneakToggled)
      },
      sa = () => {
        const UU = Ea(Ua);
        let pU = !1,
          aU = null;
        const EU = () => {
          var UU;
          null === (UU = aU) || void 0 === UU || UU(), aU = null
        };
        return {
          bodies: () => UU,
          look: ca(),
          move: (UU, aU) => {
            var cU;
            EU();
            const {
              bits: XU,
              flips: dU
            } = Xa(aU);
            null !== (cU = Ua()) && void 0 !== cU && cU.padMove(UU.x, UU.y, UU.magnitude, UU.headingOffset, da(UU) | XU, dU) && (pU = !0), (0, Mp.h)(Ha())
          },
          stopMoving: () => {
            var UU;
            pU && (pU = !(null !== (UU = Ua()) && void 0 !== UU && UU.padMove(0, 0, 0, 0, 0, 0)), EU(), aU = (0, xp.C)((() => {
              EU(), (0, Mp.h)(Ha())
            })))
          },
          uninstall: EU,
          deviceChanged: UU => {
            var aU;
            "touch" === UU ? ((0, Mp.h)(!1), null !== (aU = Ua()) && void 0 !== aU && aU.padMove(0, 0, 0, 0, Ip.Od.EndToggle, 0) && (pU = !1)) : "gamepad" === UU && (0, Mp.h)(Ha())
          },
          hasPlayer: () => null !== Ua(),
          isPlayerDead: () => {
            var UU;
            return !1 === (null === (UU = Ua()) || void 0 === UU ? void 0 : UU.localPlayerAlive())
          },
          isReplayMode: () => {
            const UU = Ua();
            return null !== UU && 0 !== (pa(UU) & Ip.Wd.Replay)
          },
          isFreeCameraOn: () => {
            const UU = Ua();
            return null !== UU && 0 !== (pa(UU) & Ip.Wd.FreeCam)
          },
          targetsBlock: () => aa(Ua()),
          selectedSlotEmpty: () => {
            var UU;
            return !(null !== (UU = Ua()) && void 0 !== UU && UU.items.held())
          },
          pickBlockAllowed: () => (0, Fp.i)((UU => Pp.e.get(UU))) && !!Pp.e.get("canPickBlocks"),
          zoomAllowed: () => !!Pp.e.get("canUseZoomKey"),
          scrollHotbar: UU => {
            gp(Ip.Kd.Hotbar, Ip.Gd.Down | (UU > 0 ? Ip.Gd.Next : 0))
          },
          hasFullInventory: zp.l,
          hasLobbyTab: () => (0, Gp.e)({
            lobbyLeaderboardInfo: Pp.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Pp.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var UU, pU, aU, EU;
            const cU = Ua();
            return {
              holdingGun: !1 !== (null === cU || void 0 === cU ? void 0 : cU.localPlayerAlive()) && "Gun" === (null === cU || void 0 === cU || null === (UU = cU.items.held()) || void 0 === UU || null === (pU = UU.typeObj) || void 0 === pU ? void 0 : pU.type),
              customButtons: null !== (aU = Pp.e.get("customButtons")) && void 0 !== aU ? aU : null,
              touchscreenActionButton: null !== (EU = Pp.e.get("touchscreenActionButton")) && void 0 !== EU ? EU : null
            }
          },
          pressTouchButton: UU => {
            UU ? mp(kp) : wp(kp)
          }
        }
      },
      ha = () => {
        const UU = Rp(sa()),
          pU = GU(),
          aU = null;
        return () => {
          UU(), pU(), null === aU || void 0 === aU || aU()
        }
      }
  },
  44984: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU
    });
    var EU = aU(44990),
      cU = aU(43475);

    function XU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function dU() {}
    const HU = Object.freeze([0, 0, 0]),
      sU = {
        states: {
          health: XU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: XU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: XU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: XU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: XU({}),
          creativeVisibility: XU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: XU(null),
          heldItemAim: XU({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: XU(!1),
          gliderBoostFuel: XU(0),
          flight: XU({
            canFly: !1,
            flying: !1
          }),
          crafting: XU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: XU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: XU({}),
          fullInventory: XU(!1),
          crosshairTarget: XU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: XU(!0),
          freeCamera: XU({
            allowed: !1,
            movesFly: !1
          }),
          replay: XU(null),
          replayEdits: XU(null),
          replayRecorder: XU(cU.e),
          replayVideoExporting: XU(!1)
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
          selectHotbarSlot: dU,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: dU,
          setInventoryOpen: dU,
          changeIronChestPasskey: dU,
          dragReplayCamera: dU,
          applyTemporaryThirdPerson: dU,
          holdEmoteWheel: dU,
          recordFlyingMiddleText: dU,
          focusCrafting: dU,
          craftRecipe: () => ({
            Es: 0,
            Pd: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: dU,
          setShopOpen: dU,
          buyShopItem: dU,
          saveBedwarsQuickBuy: dU,
          setLobbyPromoShown: dU,
          lobbyManage: dU,
          sendChatMessage: () => !1,
          ignorePlayer: dU,
          reportPlayer: dU,
          reportWorldCodeChat: dU,
          requestDiscordReportKey: dU,
          reportLobbyOrGame: dU,
          playEmote: dU,
          updateMyCosmetic: dU,
          writeOnBoard: dU,
          writeBook: dU,
          writeNameTag: dU,
          setCustomLobbyBlock: dU,
          openIronChest: dU,
          sendCodeCollab: dU,
          clickCodeBlock: dU,
          bindCustomButtonKeys: dU,
          pressCustomButton: dU,
          moveReplayFreecam: dU,
          holdReplayFreecamVertical: dU,
          respawn: dU,
          wakeUp: dU,
          requestLeaderboard: dU,
          completeTask: dU,
          setServerCookie: dU,
          achievementRequest: dU,
          answerUiRequest: dU,
          chooseRewardedAd: dU,
          answerCreatorPurchase: dU,
          setCameraZoom: dU,
          setFreeCameraMovesFly: dU,
          setBlockHighlight: dU,
          setCrosshairInteractPrompt: dU,
          setLookSensitivity: dU,
          replayAction: dU,
          setReplayPlaying: dU,
          seekReplay: dU,
          setReplayCameraMode: dU,
          syncReplayCameraMode: dU,
          setReplayCameraKeyframe: dU,
          moveReplayCameraKeyframe: dU,
          deleteReplayCameraKeyframes: dU,
          setReplayPlaybackMark: dU,
          playReplayFromStart: dU,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: dU,
          exportReplayVideo: dU,
          toggleRecording: dU,
          saveClip: dU,
          setReplayViewerOpen: dU
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => EU.c,
          worldCodeAiGameState: () => EU.d
        },
        lookups: {
          localPos: () => HU,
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
  45e3: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      e: () => XU,
      g: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU) {
      EU === UU && (EU = null)
    }

    function dU() {
      var UU;
      null === (UU = EU) || void 0 === UU || UU()
    }
  },
  44930: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => lU,
      B: () => YU,
      F: () => PU,
      H: () => RU,
      L: () => qU,
      O: () => ZU,
      S: () => TU,
      T: () => fU,
      X: () => VU,
      _: () => FU,
      c: () => cU,
      cb: () => zU,
      db: () => MU,
      fb: () => LU,
      g: () => uU,
      gb: () => CU,
      hb: () => bU,
      ib: () => rU,
      j: () => BU,
      jb: () => WU,
      n: () => xU,
      p: () => nU,
      r: () => KU,
      u: () => IU,
      y: () => NU
    });
    var EU = aU(4782);
    const cU = {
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

    function XU(UU, pU) {
      return !ArrayBuffer.isView(UU) || UU instanceof DataView ? Array.isArray(UU) ? UU.map((UU => pU(UU))) : UU : Array.from(UU, (UU => pU(UU)))
    }

    function dU(UU) {
      if ("string" !== typeof UU) return UU;
      for (let pU = 0; pU < UU.length; pU++) {
        const aU = UU.charCodeAt(pU);
        if (aU >= 55296 && aU <= 57343) return sU.decode(HU.encode(UU))
      }
      return UU
    }
    const HU = new TextEncoder,
      sU = new TextDecoder;

    function hU(UU) {
      return UU
    }
    let DU;

    function vU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [dU(UU.policy), dU(UU.WH)]
    }

    function AU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [XU(UU.Md, hU), XU(UU.pH, hU)]
    }

    function nU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.KH), dU(pU.VH)];
      var pU
    }

    function MU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.id, pU.accepted];
      var pU
    }

    function KU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.Pp, dU(pU.Ip), pU.Zp, dU(pU.Bp), pU.Gp, pU.Sp, pU.gv, dU(pU.mv), dU(pU.wv)];
      var pU
    }

    function VU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.TH, hU), pU.fH];
      var pU
    }

    function bU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.hH, (UU => dU(UU))), dU(pU.DH), pU.vH];
      var pU
    }

    function CU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.Ah, hU), dU(pU.nh), dU(pU.Mh), pU.Kh];
      var pU
    }

    function rU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rX), dU(pU.TX)];
      var pU
    }

    function TU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rs)];
      var pU
    }

    function fU(UU) {
      return dU(UU)
    }

    function WU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.qH), dU(pU.lH), dU(pU.policy), dU(pU.WH), XU(pU.RH, (UU => dU(UU)))];
      var pU
    }

    function qU(UU) {
      return vU(UU)
    }

    function lU(UU) {
      return vU(UU)
    }

    function RU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.cs)];
      var pU
    }

    function FU(UU) {
      return UU
    }

    function PU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.Nd), dU(pU.Ld)];
      var pU
    }

    function IU(UU) {
      return dU(UU)
    }

    function ZU(UU) {
      return AU(UU)
    }

    function xU(UU) {
      return AU(UU)
    }

    function zU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.ld)];
      var pU
    }

    function BU(UU) {
      return (DU ??= (0, EU.f)().map((UU => UU.name)), DU).map((pU => {
        return "string" === typeof(aU = UU[pU]) ? dU(aU) : XU(aU, hU);
        var aU
      }))
    }

    function uU(UU) {
      return dU(UU)
    }

    function YU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.ZH), dU(pU.xH)];
      var pU
    }

    function NU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.YH), pU.accepted, pU.NH];
      var pU
    }

    function LU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.wd, pU.Od, pU.UH];
      var pU
    }
  },
  45004: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      i: () => cU
    });
    const EU = ["creative", "useCreativeInventory"];

    function cU(UU) {
      return Boolean(UU("creative")) || Boolean(UU("useCreativeInventory"))
    }
  },
  43643: (UU, pU, aU) => {
    function EU(UU) {
      return UU.includes("Leaf Bed")
    }

    function cU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !EU(UU)
    }

    function XU(UU) {
      return UU.includes(" Strongbed")
    }

    function dU(UU) {
      return EU(UU) || cU(UU) || XU(UU)
    }
    aU.d(pU, {
      b: () => dU,
      e: () => EU,
      g: () => XU,
      h: () => cU
    })
  },
  43639: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(43643),
      cU = aU(10610);
    let XU = null;

    function dU() {
      if (null !== XU) return XU;
      const UU = [],
        pU = [],
        aU = [],
        dU = [];
      for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
      return XU = {
        leafBeds: UU,
        woolBeds: pU,
        strongBeds: aU,
        beds: [...UU, ...pU, ...aU],
        bedHeads: dU
      }, XU
    }
    const HU = {
      get leafBeds() {
        return dU().leafBeds
      },
      get woolBeds() {
        return dU().woolBeds
      },
      get strongBeds() {
        return dU().strongBeds
      },
      get beds() {
        return dU().beds
      },
      get bedHeads() {
        return dU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43636: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => cU,
      k: () => sU,
      m: () => XU,
      o: () => hU,
      r: () => EU,
      u: () => HU
    });
    let EU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      cU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      XU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      dU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      HU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      sU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    EU.DEFAULT, EU.BOAT, cU.SPEED, EU.GLIDER, XU.DIAMOND, EU.BALLOON, dU.BLACK, EU.SLEEPING, HU.ROTATION_4, EU.RIDING_MOB, EU.CAR, sU.MOONSTONE_MINING_DRILL, EU.HOVERCRAFT;
    let hU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);